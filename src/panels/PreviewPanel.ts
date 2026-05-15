import * as vscode from 'vscode';
import { Snippet } from '../../data/pythonSnippets';

/**
 * Panneau de prévisualisation singleton : un seul WebviewPanel à la fois.
 * Si déjà ouvert, on réutilise l'instance et on met à jour le contenu.
 */
export class PreviewPanel {
    public static currentPanel: PreviewPanel | undefined;
    public static readonly viewType = 'memocodePreview';

    private readonly _panel: vscode.WebviewPanel;
    private _disposables: vscode.Disposable[] = [];
    private _currentSnippet: Snippet | undefined;

    public static createOrShow(extensionUri: vscode.Uri, snippet: Snippet): void {
        const column = vscode.ViewColumn.Beside;

        if (PreviewPanel.currentPanel) {
            PreviewPanel.currentPanel._panel.reveal(column, true);
            PreviewPanel.currentPanel._update(snippet);
            return;
        }

        const panel = vscode.window.createWebviewPanel(
            PreviewPanel.viewType,
            `MemoCode — ${snippet.title}`,
            { viewColumn: column, preserveFocus: true },
            {
                enableScripts: true,
                retainContextWhenHidden: true,
                localResourceRoots: [extensionUri],
            }
        );

        PreviewPanel.currentPanel = new PreviewPanel(panel, extensionUri, snippet);
    }

    private constructor(panel: vscode.WebviewPanel, _extensionUri: vscode.Uri, snippet: Snippet) {
        this._panel = panel;
        this._update(snippet);

        this._panel.onDidDispose(() => this.dispose(), null, this._disposables);

        this._panel.webview.onDidReceiveMessage(
            async (message) => {
                const code = this._currentSnippet?.code ?? '';
                switch (message.command) {
                    case 'copy':
                        await vscode.env.clipboard.writeText(code);
                        vscode.window.showInformationMessage('Snippet copié dans le presse-papier.');
                        return;
                    case 'insert':
                        await vscode.commands.executeCommand('memocode.insertSnippet', code);
                        return;
                }
            },
            null,
            this._disposables
        );
    }

    private _update(snippet: Snippet): void {
        this._currentSnippet = snippet;
        this._panel.title = `MemoCode — ${snippet.title}`;
        this._panel.webview.html = this._getHtml(snippet);
    }

    public dispose(): void {
        PreviewPanel.currentPanel = undefined;
        this._panel.dispose();
        while (this._disposables.length) {
            const d = this._disposables.pop();
            if (d) {
                d.dispose();
            }
        }
    }

    private _getHtml(snippet: Snippet): string {
        const nonce = makeNonce();
        const csp = `default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-${nonce}';`;
        const safeSnippet = JSON.stringify(snippet)
            .replace(/</g, '\\u003c')
            .replace(/>/g, '\\u003e')
            .replace(/&/g, '\\u0026');

        return /* html */ `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="Content-Security-Policy" content="${csp}">
    <title>${escapeHtml(snippet.title)}</title>
    <style>${PREVIEW_CSS}</style>
</head>
<body>
    <div class="container">
        <header>
            <div class="meta-row">
                <span id="meta" class="meta"></span>
                <span id="level-badge" class="level-badge"></span>
            </div>
            <h1 id="title"></h1>
            <p id="description" class="description"></p>
            <div id="tags" class="tags"></div>
            <div class="actions">
                <button id="copy-btn" class="btn btn-primary">
                    <svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <rect x="5" y="5" width="9" height="9" rx="1.5"/>
                        <path d="M3 11V3a1 1 0 0 1 1-1h7"/>
                    </svg>
                    Copier le code
                </button>
                <button id="insert-btn" class="btn">
                    <svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M8 3v9"/>
                        <path d="m4 8 4 4 4-4"/>
                        <path d="M3 14h10"/>
                    </svg>
                    Insérer dans l'éditeur
                </button>
            </div>
        </header>
        <main>
            <div class="code-card">
                <div class="code-header">
                    <span class="code-lang">
                        <span class="code-dot"></span>
                        python
                    </span>
                    <button id="code-copy-btn" class="code-copy" title="Copier">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <rect x="5" y="5" width="9" height="9" rx="1.5"/>
                            <path d="M3 11V3a1 1 0 0 1 1-1h7"/>
                        </svg>
                    </button>
                </div>
                <pre><code id="code"></code></pre>
            </div>
        </main>
    </div>
    <script nonce="${nonce}">
        const vscode = acquireVsCodeApi();
        const snippet = JSON.parse(${JSON.stringify(safeSnippet)});

        ${HIGHLIGHTER_JS}

        function render() {
            document.getElementById('title').textContent = snippet.title;
            document.getElementById('meta').textContent = snippet.theme + ' › ' + snippet.category;
            const levelEl = document.getElementById('level-badge');
            levelEl.textContent = snippet.level;
            levelEl.dataset.level = snippet.level;
            document.getElementById('description').textContent = snippet.description || '';
            const tagsEl = document.getElementById('tags');
            tagsEl.innerHTML = '';
            (snippet.tags || []).forEach(t => {
                const span = document.createElement('span');
                span.className = 'badge';
                span.textContent = '#' + t;
                tagsEl.appendChild(span);
            });
            document.getElementById('code').innerHTML = highlightPython(snippet.code || '');
        }

        function flashCopy(btn) {
            btn.classList.add('copied');
            setTimeout(() => btn.classList.remove('copied'), 900);
        }

        document.getElementById('copy-btn').addEventListener('click', (e) => {
            vscode.postMessage({ command: 'copy' });
            flashCopy(e.currentTarget);
        });
        document.getElementById('insert-btn').addEventListener('click', () => {
            vscode.postMessage({ command: 'insert' });
        });
        document.getElementById('code-copy-btn').addEventListener('click', (e) => {
            vscode.postMessage({ command: 'copy' });
            flashCopy(e.currentTarget);
        });

        render();
    </script>
</body>
</html>`;
    }
}

// ============================================================
// Helpers (partagés)
// ============================================================

export function makeNonce(): string {
    let text = '';
    const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (let i = 0; i < 32; i++) {
        text += possible.charAt(Math.floor(Math.random() * possible.length));
    }
    return text;
}

export function escapeHtml(s: string): string {
    return s
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// ============================================================
// Coloration syntaxique Python (inline, sans dépendance)
// Tokenizer en une passe via alternation de regex.
// ============================================================

export const HIGHLIGHTER_JS = `
const PY_KEYWORDS = ['import','from','as','def','class','return','if','elif','else','for','while','in','not','and','or','is','None','True','False','with','try','except','finally','raise','lambda','yield','pass','break','continue','global','nonlocal','self','await','async'];
const PY_BUILTINS = ['print','len','range','int','float','str','list','dict','tuple','set','bool','type','isinstance','enumerate','zip','map','filter','sum','min','max','abs','round','open','input','sorted','reversed','any','all'];
function escapeHtmlClient(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function highlightPython(code) {
    const escaped = escapeHtmlClient(code);
    const kw = '\\\\b(' + PY_KEYWORDS.join('|') + ')\\\\b';
    const bi = '\\\\b(' + PY_BUILTINS.join('|') + ')\\\\b';
    const regex = new RegExp(
        '(#[^\\\\n]*)' +
        '|("""[\\\\s\\\\S]*?"""|\\'\\'\\'[\\\\s\\\\S]*?\\'\\'\\'|"(?:\\\\\\\\.|[^"\\\\\\\\\\\\n])*"|\\'(?:\\\\\\\\.|[^\\'\\\\\\\\\\\\n])*\\')' +
        '|\\\\b(\\\\d+\\\\.?\\\\d*)\\\\b' +
        '|' + kw +
        '|' + bi,
        'g'
    );
    return escaped.replace(regex, function(m, comment, string, number, keyword, builtin) {
        if (comment) return '<span class="tok-comment">' + comment + '</span>';
        if (string) return '<span class="tok-string">' + string + '</span>';
        if (number) return '<span class="tok-number">' + number + '</span>';
        if (keyword) return '<span class="tok-keyword">' + keyword + '</span>';
        if (builtin) return '<span class="tok-builtin">' + builtin + '</span>';
        return m;
    });
}
`;

const PREVIEW_CSS = `
* { box-sizing: border-box; }

body {
    margin: 0;
    padding: 0;
    font-family: var(--vscode-font-family);
    font-size: var(--vscode-font-size);
    color: var(--vscode-foreground);
    background: var(--vscode-editor-background);
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}

.container {
    max-width: 1080px;
    margin: 0 auto;
    padding: 32px 36px 48px;
}

/* ========== Header ========== */
header {
    position: relative;
    padding: 4px 0 26px;
    margin-bottom: 28px;
}
header::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg,
        rgba(139, 92, 246, 0.35) 0%,
        rgba(59, 130, 246, 0.25) 30%,
        var(--vscode-panel-border, rgba(128, 128, 128, 0.15)) 60%,
        transparent 100%);
}

.meta-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
}

.meta {
    color: var(--vscode-descriptionForeground);
    font-size: 0.78em;
    font-weight: 500;
    letter-spacing: 0.04em;
    text-transform: uppercase;
}

/* Niveau : pastille colorée selon difficulté */
.level-badge {
    display: inline-flex;
    align-items: center;
    padding: 2px 9px;
    border-radius: 999px;
    font-size: 0.7em;
    font-weight: 600;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    border: 1px solid currentColor;
    background: transparent;
}
.level-badge[data-level="beginner"]     { color: #10b981; }
.level-badge[data-level="intermediate"] { color: #3b82f6; }
.level-badge[data-level="advanced"]     { color: #f59e0b; }
.level-badge[data-level="expert"]       { color: #ef4444; }

h1 {
    font-size: 1.85em;
    font-weight: 650;
    margin: 0 0 12px;
    letter-spacing: -0.02em;
    line-height: 1.25;
    color: var(--vscode-foreground);
}

.description {
    margin: 0 0 20px;
    font-size: 0.96em;
    opacity: 0.82;
    max-width: 72ch;
    line-height: 1.6;
}

/* ========== Tags (style outline minimaliste) ========== */
.tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 0;
}
.badge {
    background: transparent;
    color: var(--vscode-descriptionForeground);
    padding: 2px 9px;
    border-radius: 4px;
    font-size: 0.78em;
    font-weight: 500;
    border: 1px solid var(--vscode-panel-border, rgba(128, 128, 128, 0.25));
    transition: border-color 150ms ease, color 150ms ease, background 150ms ease;
}
.badge:hover {
    color: var(--vscode-foreground);
    border-color: rgba(139, 92, 246, 0.5);
    background: rgba(139, 92, 246, 0.06);
}

/* ========== Boutons d'action ========== */
.actions {
    margin-top: 24px;
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
}
.btn {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    background: var(--vscode-button-secondaryBackground);
    color: var(--vscode-button-secondaryForeground);
    border: 1px solid transparent;
    padding: 8px 16px;
    border-radius: 6px;
    cursor: pointer;
    font-family: inherit;
    font-size: 0.88em;
    font-weight: 500;
    transition: background 150ms ease, transform 100ms ease, box-shadow 150ms ease;
}
.btn:hover {
    background: var(--vscode-button-secondaryHoverBackground);
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.10);
}
.btn:active { transform: translateY(0); box-shadow: none; }
.btn-primary {
    background: var(--vscode-button-background);
    color: var(--vscode-button-foreground);
}
.btn-primary:hover { background: var(--vscode-button-hoverBackground); }

.btn.copied {
    background: rgba(16, 185, 129, 0.15) !important;
    color: #10b981 !important;
}

.btn-icon {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
}

/* ========== Code card (avec barre d'en-tête) ========== */
main { margin-top: 4px; }

.code-card {
    border: 1px solid var(--vscode-panel-border, rgba(128, 128, 128, 0.2));
    border-radius: 10px;
    overflow: hidden;
    background: var(--vscode-editor-background);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 12px rgba(0, 0, 0, 0.03);
    transition: box-shadow 200ms ease, border-color 200ms ease;
}
.code-card:hover {
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06), 0 6px 18px rgba(0, 0, 0, 0.05);
}

/* Light : ombre plus marquée pour faire flotter la card sur fond clair */
body.vscode-light .code-card {
    border-color: rgba(15, 23, 42, 0.10);
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 14px rgba(15, 23, 42, 0.05);
}

body.vscode-high-contrast .code-card {
    border-width: 2px;
    border-color: var(--vscode-contrastBorder);
}

.code-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 14px;
    background: linear-gradient(180deg,
        rgba(139, 92, 246, 0.04) 0%,
        rgba(139, 92, 246, 0.02) 100%);
    border-bottom: 1px solid var(--vscode-panel-border, rgba(128, 128, 128, 0.15));
}
body.vscode-light .code-header {
    background: linear-gradient(180deg, rgba(99, 102, 241, 0.05) 0%, rgba(99, 102, 241, 0.02) 100%);
    border-bottom-color: rgba(15, 23, 42, 0.06);
}

.code-lang {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 0.75em;
    font-weight: 600;
    color: var(--vscode-descriptionForeground);
    letter-spacing: 0.06em;
    text-transform: uppercase;
}
.code-dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: linear-gradient(135deg, #8b5cf6, #3b82f6);
    box-shadow: 0 0 6px rgba(139, 92, 246, 0.4);
}

.code-copy {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    border: none;
    border-radius: 5px;
    background: transparent;
    color: var(--vscode-descriptionForeground);
    cursor: pointer;
    transition: background 150ms ease, color 150ms ease;
}
.code-copy svg { width: 13px; height: 13px; }
.code-copy:hover {
    background: rgba(139, 92, 246, 0.10);
    color: var(--vscode-foreground);
}
.code-copy.copied {
    background: rgba(16, 185, 129, 0.15);
    color: #10b981;
}

pre {
    background: transparent;
    padding: 18px 20px;
    overflow-x: auto;
    margin: 0;
}

code {
    font-family: var(--vscode-editor-font-family, 'Cascadia Code', 'JetBrains Mono', 'Fira Code', Consolas, monospace);
    font-size: var(--vscode-editor-font-size, 13.5px);
    color: var(--vscode-editor-foreground);
    white-space: pre;
    background: transparent !important;
    line-height: 1.6;
}

/* ========== Coloration syntaxique — Dark+ ========== */
.tok-keyword  { color: #C586C0; }
.tok-string   { color: #CE9178; }
.tok-comment  { color: #6A9955; font-style: italic; }
.tok-number   { color: #B5CEA8; }
.tok-builtin  { color: #4EC9B0; }

/* Light+ */
body.vscode-light .tok-keyword { color: #AF00DB; }
body.vscode-light .tok-string  { color: #A31515; }
body.vscode-light .tok-comment { color: #008000; }
body.vscode-light .tok-number  { color: #098658; }
body.vscode-light .tok-builtin { color: #267F99; }

/* High-contrast */
body.vscode-high-contrast .tok-keyword { color: #569CD6; }
body.vscode-high-contrast .tok-string  { color: #CE9178; }
body.vscode-high-contrast .tok-comment { color: #6A9955; }

/* ========== Scrollbar ========== */
pre::-webkit-scrollbar { height: 8px; }
pre::-webkit-scrollbar-track { background: transparent; }
pre::-webkit-scrollbar-thumb {
    background: var(--vscode-scrollbarSlider-background);
    border-radius: 4px;
}
pre::-webkit-scrollbar-thumb:hover { background: var(--vscode-scrollbarSlider-hoverBackground); }
`;
