import * as vscode from 'vscode';
import { Snippet } from '../../data/pythonSnippets';

/**
 * Élément racine de l'arborescence : un thème (ex: "Pandas", "Polars").
 * Contient des CategoryItem.
 */
export class ThemeItem extends vscode.TreeItem {
    constructor(
        public readonly label: string,
        public readonly snippetCount: number,
        expanded: boolean = false
    ) {
        super(
            label,
            expanded
                ? vscode.TreeItemCollapsibleState.Expanded
                : vscode.TreeItemCollapsibleState.Collapsed
        );
        this.description = `${snippetCount} snippet${snippetCount > 1 ? 's' : ''}`;
        this.iconPath = new vscode.ThemeIcon('symbol-namespace');
        this.contextValue = 'theme';
        this.tooltip = `${label} — ${this.description}`;
    }
}

/**
 * Élément intermédiaire : une catégorie au sein d'un thème
 * (ex: "1. Chargement & Export"). Contient des SnippetItem.
 */
export class CategoryItem extends vscode.TreeItem {
    constructor(
        public readonly label: string,
        public readonly theme: string,
        public readonly snippetCount: number,
        expanded: boolean = false
    ) {
        super(
            label,
            expanded
                ? vscode.TreeItemCollapsibleState.Expanded
                : vscode.TreeItemCollapsibleState.Collapsed
        );
        this.description = `${snippetCount} snippet${snippetCount > 1 ? 's' : ''}`;
        this.iconPath = new vscode.ThemeIcon('symbol-class');
        this.contextValue = 'category';
        this.tooltip = `${theme} › ${label}`;
    }
}

/**
 * Feuille de l'arborescence : un snippet individuel.
 * Au clic, déclenche `memocode.previewSnippet` qui ouvre le PreviewPanel.
 */
export class SnippetItem extends vscode.TreeItem {
    constructor(public readonly snippet: Snippet) {
        super(snippet.title, vscode.TreeItemCollapsibleState.None);
        this.description = snippet.level;
        this.tooltip = snippet.description || snippet.title;
        this.iconPath = new vscode.ThemeIcon('symbol-method');
        // contextValue 'snippet' → utilisé par "menus.view/item/context"
        // pour afficher le bouton inline d'insertion
        this.contextValue = 'snippet';
        this.command = {
            command: 'memocode.previewSnippet',
            title: 'Preview',
            arguments: [snippet],
        };
    }
}
