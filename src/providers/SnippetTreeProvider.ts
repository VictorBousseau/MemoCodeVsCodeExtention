import * as vscode from 'vscode';
import { pythonSnippets, Snippet } from '../../data/pythonSnippets';
import { ThemeItem, CategoryItem, SnippetItem } from '../models/TreeItems';

type TreeNode = ThemeItem | CategoryItem | SnippetItem;

/**
 * Fournit l'arborescence Theme → Category → Snippet à la TreeView native VSCode.
 * Supporte un filtre de recherche qui :
 *  - masque thèmes/catégories sans résultat
 *  - déplie automatiquement tous les nœuds restants
 */
export class SnippetTreeProvider implements vscode.TreeDataProvider<TreeNode> {
    private _onDidChangeTreeData = new vscode.EventEmitter<TreeNode | undefined | void>();
    public readonly onDidChangeTreeData = this._onDidChangeTreeData.event;

    private searchQuery: string = '';
    private allSnippets: Snippet[] = pythonSnippets;

    /** Met à jour la requête de recherche et redessine l'arbre. */
    public search(query: string): void {
        this.searchQuery = (query ?? '').trim();
        this._onDidChangeTreeData.fire();
    }

    /** Réinitialise le filtre. */
    public clearSearch(): void {
        this.search('');
    }

    /** Snippets qui matchent la recherche (ou tous si vide). */
    private filteredSnippets(): Snippet[] {
        if (!this.searchQuery) {
            return this.allSnippets;
        }
        const q = this.searchQuery.toLowerCase();
        return this.allSnippets.filter((s) => {
            const hay = [
                s.title,
                s.description,
                s.theme,
                s.category,
                s.level,
                ...(s.tags ?? []),
            ]
                .join(' ')
                .toLowerCase();
            return hay.includes(q);
        });
    }

    public getTreeItem(element: TreeNode): vscode.TreeItem {
        return element;
    }

    public getChildren(element?: TreeNode): vscode.ProviderResult<TreeNode[]> {
        const filtered = this.filteredSnippets();
        const isSearching = this.searchQuery.length > 0;

        // --- Niveau racine : liste des thèmes ---
        if (!element) {
            const byTheme = new Map<string, number>();
            for (const sn of filtered) {
                byTheme.set(sn.theme, (byTheme.get(sn.theme) ?? 0) + 1);
            }
            // Préserve l'ordre d'apparition initial des thèmes
            const orderedThemes: string[] = [];
            const seen = new Set<string>();
            for (const sn of this.allSnippets) {
                if (!seen.has(sn.theme)) {
                    seen.add(sn.theme);
                    orderedThemes.push(sn.theme);
                }
            }
            return orderedThemes
                .filter((t) => byTheme.has(t))
                .map((t) => new ThemeItem(t, byTheme.get(t)!, isSearching));
        }

        // --- Niveau thème : liste des catégories ---
        if (element instanceof ThemeItem) {
            const themeSnippets = filtered.filter((s) => s.theme === element.label);
            const byCat = new Map<string, number>();
            for (const sn of themeSnippets) {
                byCat.set(sn.category, (byCat.get(sn.category) ?? 0) + 1);
            }
            const orderedCats: string[] = [];
            const seen = new Set<string>();
            for (const sn of this.allSnippets) {
                if (sn.theme !== element.label) continue;
                if (!seen.has(sn.category)) {
                    seen.add(sn.category);
                    orderedCats.push(sn.category);
                }
            }
            return orderedCats
                .filter((c) => byCat.has(c))
                .map(
                    (c) => new CategoryItem(c, element.label, byCat.get(c)!, isSearching)
                );
        }

        // --- Niveau catégorie : liste des snippets ---
        if (element instanceof CategoryItem) {
            return filtered
                .filter((s) => s.theme === element.theme && s.category === element.label)
                .map((s) => new SnippetItem(s));
        }

        // SnippetItem n'a pas d'enfants
        return [];
    }
}
