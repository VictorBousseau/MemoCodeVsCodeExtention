import * as vscode from 'vscode';
import { pythonSnippets, Snippet } from '../data/pythonSnippets';
import { SnippetTreeProvider } from './providers/SnippetTreeProvider';
import { SnippetItem } from './models/TreeItems';
import { PreviewPanel } from './panels/PreviewPanel';

interface SnippetQuickPickItem extends vscode.QuickPickItem {
    snippet: Snippet;
}

export function activate(context: vscode.ExtensionContext): void {
    // 1) TreeDataProvider et TreeView native
    const treeProvider = new SnippetTreeProvider();
    const treeView = vscode.window.createTreeView('memocodeSnippets', {
        treeDataProvider: treeProvider,
        showCollapseAll: true,
    });
    context.subscriptions.push(treeView);

    // 2) Commande "Preview" : déclenchée au clic sur un SnippetItem
    context.subscriptions.push(
        vscode.commands.registerCommand(
            'memocode.previewSnippet',
            (snippet: Snippet) => {
                if (snippet) {
                    PreviewPanel.createOrShow(context.extensionUri, snippet);
                }
            }
        )
    );

    // 3) Commande "Insert" : multi-source (PreviewPanel webview, action inline
    //    sur un SnippetItem, ou palette de commandes).
    context.subscriptions.push(
        vscode.commands.registerCommand(
            'memocode.insertSnippet',
            async (arg?: unknown) => {
                let code: string | undefined;

                if (typeof arg === 'string') {
                    // Appelé depuis le webview du PreviewPanel
                    code = arg;
                } else if (arg instanceof SnippetItem) {
                    // Appelé via action inline sur un nœud de l'arbre
                    code = arg.snippet.code;
                } else {
                    // Appelé depuis la palette sans argument → QuickPick
                    const items: SnippetQuickPickItem[] = pythonSnippets.map((sn) => ({
                        label: sn.title,
                        description: `${sn.theme} › ${sn.category}`,
                        detail: `${sn.tags.join(', ')} · ${sn.level}`,
                        snippet: sn,
                    }));
                    const picked = await vscode.window.showQuickPick(items, {
                        placeHolder: 'Sélectionner un snippet à insérer…',
                        matchOnDescription: true,
                        matchOnDetail: true,
                    });
                    if (!picked) {
                        return;
                    }
                    code = picked.snippet.code;
                }

                const editor = vscode.window.activeTextEditor;
                if (!editor) {
                    vscode.window.showInformationMessage(
                        'MemoCode : ouvrez un fichier Python pour insérer un snippet.'
                    );
                    return;
                }
                if (typeof code !== 'string') {
                    return;
                }
                await editor.edit((editBuilder) => {
                    editBuilder.insert(editor.selection.active, code as string);
                });
            }
        )
    );

    // 4) Commande "Search" : ouvre un InputBox et filtre l'arbre.
    //    Apparaît dans la barre de titre de la TreeView (icône loupe).
    context.subscriptions.push(
        vscode.commands.registerCommand('memocode.search', async () => {
            const query = await vscode.window.showInputBox({
                placeHolder: 'Rechercher un snippet Python...',
                prompt: 'Filtrer par mot-clé, tag ou thème (vide = tout afficher)',
                value: '',
            });
            if (query !== undefined) {
                treeProvider.search(query);
                if (query) {
                    treeView.message = `Filtre : "${query}" — cliquez sur 🔍 pour effacer.`;
                } else {
                    treeView.message = undefined;
                }
            }
        })
    );

    // 5) Petite commande utilitaire : effacer le filtre
    context.subscriptions.push(
        vscode.commands.registerCommand('memocode.clearSearch', () => {
            treeProvider.clearSearch();
            treeView.message = undefined;
        })
    );
}

export function deactivate(): void {
    // rien à nettoyer
}
