// AUTO-GÉNÉRÉ depuis src/data/pythonContent.js — ne pas éditer à la main.
// Régénérer avec : node scripts/extract-snippets.mjs

export interface Snippet {
    id: string;
    title: string;
    description: string;
    level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
    tags: string[];
    theme: string;
    category: string;
    code: string;
}

export const pythonSnippets: Snippet[] = [
    {
        "id": "read_csv",
        "title": "Lire un CSV",
        "description": "Chargement classique et options utiles.",
        "level": "beginner",
        "tags": [
            "csv",
            "io",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "1. Chargement & Export",
        "code": "import pandas as pd\n\n# Chargement simple\ndf = pd.read_csv('data.csv')\n\n# Avec chemin relatif\ndf = pd.read_csv('./data/mon_fichier.csv')\n\n# Options courantes\ndf = pd.read_csv('data.csv', \n    sep=';',              # Séparateur\n    index_col=0,          # Colonne d'index\n    parse_dates=['date']  # Parsing des dates\n)\n\n# Quand l'en-tête n'est pas la première ligne\n# header=2 signifie que la 3ème ligne (index 2) contient les noms de colonnes\ndata_insee = pd.read_csv('./data/Export_insee.csv', sep=';', header=2)"
    },
    {
        "id": "read_excel",
        "title": "Lire un Excel",
        "description": "Chargement depuis un fichier Excel.",
        "level": "beginner",
        "tags": [
            "excel",
            "io",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "1. Chargement & Export",
        "code": "# Lire une feuille spécifique\ndf = pd.read_excel('data.xlsx', sheet_name='Feuille1')\n\n# Lire toutes les feuilles (retourne un dictionnaire)\ndfs = pd.read_excel('data.xlsx', sheet_name=None)"
    },
    {
        "id": "export",
        "title": "Exporter des données",
        "description": "Sauvegarder en CSV, Excel ou Pickle.",
        "level": "beginner",
        "tags": [
            "csv",
            "excel",
            "pickle",
            "io",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "1. Chargement & Export",
        "code": "# CSV (sans l'index)\ndf.to_csv('output.csv', index=False)\n\n# Excel\ndf.to_excel('output.xlsx', sheet_name='Resultats', index=False)\n\n# Pickle (format binaire rapide pour Python)\ndf.to_pickle('data.pkl')"
    },
    {
        "id": "export_parquet",
        "title": "Exporter en Parquet",
        "description": "Format colonnaire optimisé pour les grands volumes de données.",
        "level": "intermediate",
        "tags": [
            "parquet",
            "io",
            "pandas",
            "big-data"
        ],
        "theme": "Pandas",
        "category": "1. Chargement & Export",
        "code": "# Exporter en Parquet (format colonnaire performant)\n# Avantages : compression efficace, lecture rapide, compatible Spark/Dask\ndf.to_parquet('output.parquet', index=False)\n\n# Avec compression (gzip, snappy, brotli)\ndf.to_parquet('output.parquet', compression='snappy')\n\n# Lire un fichier Parquet\ndf = pd.read_parquet('data.parquet')\n\n# Lire uniquement certaines colonnes (optimisation mémoire)\ndf = pd.read_parquet('data.parquet', columns=['col1', 'col2'])"
    },
    {
        "id": "overview",
        "title": "Aperçu Global",
        "description": "Premières commandes à lancer.",
        "level": "beginner",
        "tags": [
            "eda",
            "exploration",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "2. Découverte (EDA)",
        "code": "# Début et fin\ndf.head()  # 5 premières lignes\ndf.tail()  # 5 dernières lignes\n\n# Infos techniques (types, mémoire, non-null)\ndf.info()\n\n# Dimensions (lignes, colonnes)\nprint(df.shape)\n\n# Liste des colonnes (utile pour copier-coller)\nprint(df.columns.tolist())"
    },
    {
        "id": "stats",
        "title": "Statistiques & Valeurs",
        "description": "Comprendre la distribution des données.",
        "level": "beginner",
        "tags": [
            "eda",
            "statistics",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "2. Découverte (EDA)",
        "code": "# Résumé statistique (numérique)\ndf.describe()\n\n# Compter les occurrences (catégoriel)\ndf['categorie'].value_counts()\n\n# Valeurs uniques\nuniques = df['categorie'].unique()\nnb_uniques = df['categorie'].nunique() # Nombre de valeurs distinctes\n\n# Types et Mémoire\nprint(df.dtypes)        # Types des colonnes\nprint(df.memory_usage()) # Mémoire utilisée par colonne\n\n# Statistiques spécifiques\nprint(df['age'].mean())     # Moyenne\nprint(df['age'].median())   # Médiane\nprint(df['age'].std())      # Écart-type (Standard Deviation)\nprint(df['age'].var())      # Variance\nprint(df['age'].min())      # Minimum\nprint(df['age'].max())      # Maximum\nprint(df['age'].quantile([0.25, 0.75])) # Quartiles"
    },
    {
        "id": "display_unique_values",
        "title": "Afficher les valeurs distinctes",
        "description": "Lister toutes les valeurs uniques d'une colonne.",
        "level": "beginner",
        "tags": [
            "eda",
            "unique",
            "distinct",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "2. Découverte (EDA)",
        "code": "# Toutes les valeurs distinctes d'une colonne (array NumPy)\nprint(df['colonne'].unique())\n\n# Nombre de valeurs distinctes\nprint(df['colonne'].nunique())\n\n# Valeurs distinctes avec leur fréquence (trié par fréquence)\nprint(df['colonne'].value_counts())\n\n# Afficher TOUTES les valeurs distinctes (même si très nombreuses)\npd.set_option('display.max_rows', None)\nprint(df['colonne'].value_counts())\npd.reset_option('display.max_rows')\n\n# En liste Python (utile pour itérer)\nvaleurs = df['colonne'].unique().tolist()\nprint(valeurs)"
    },
    {
        "id": "rename",
        "title": "Renommer",
        "description": "Changer le nom des colonnes.",
        "level": "intermediate",
        "tags": [
            "cleaning",
            "columns",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "3. Nettoyage",
        "code": "df = df.rename(columns={\n    'old_name': 'new_name',\n    'Date de Naissance': 'date_naissance'\n})"
    },
    {
        "id": "types",
        "title": "Changer les Types",
        "description": "Conversion explicite des types.",
        "level": "intermediate",
        "tags": [
            "cleaning",
            "types",
            "conversion",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "3. Nettoyage",
        "code": "# Vers numérique\ndf['prix'] = pd.to_numeric(df['prix'], errors='coerce')\n\n# Vers datetime\ndf['date'] = pd.to_datetime(df['date'])\n\n# Vers catégorie (optimisation mémoire)\ndf['statut'] = df['statut'].astype('category')\n\n# Vers texte (string/object)\ndf['nom'] = df['nom'].astype(str)"
    },
    {
        "id": "missing",
        "title": "Valeurs Manquantes",
        "description": "Gestion des NaN.",
        "level": "intermediate",
        "tags": [
            "cleaning",
            "nan"
        ],
        "theme": "Pandas",
        "category": "3. Nettoyage",
        "code": "# Voir les manquants\nprint(df.isna().sum())\n\n# Supprimer les lignes avec manquants\ndf_clean = df.dropna()\n\n# Remplacer les manquants\ndf_filled = df.fillna({\n    'score': 0,\n    'commentaire': 'Aucun'\n})\n\n# Remplacer par la médiane (pour les numériques)\ndf['age'] = df['age'].fillna(df['age'].median())"
    },
    {
        "id": "duplicates",
        "title": "Doublons",
        "description": "Gestion des lignes dupliquées.",
        "level": "beginner",
        "tags": [
            "cleaning",
            "duplicates",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "3. Nettoyage",
        "code": "# Supprimer les doublons\ndf = df.drop_duplicates()\n\n# Supprimer les doublons sur une colonne spécifique\ndf = df.drop_duplicates(subset=['id_client'], keep='last')"
    },
    {
        "id": "strings",
        "title": "Manipulation de Texte",
        "description": "Nettoyage via l'accesseur .str",
        "level": "beginner",
        "tags": [
            "cleaning",
            "text",
            "string",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "3. Nettoyage",
        "code": "# Tout en minuscules\ndf['ville'] = df['ville'].str.lower()\n\n# Contient un texte\nparis_df = df[df['ville'].str.contains('paris', na=False)]\n\n# Remplacer des caractères\ndf['prix'] = df['prix'].str.replace('€', '').astype(float)\n\n# Splitter une colonne\ndf[['prenom', 'nom']] = df['nom_complet'].str.split(' ', expand=True)"
    },
    {
        "id": "columns_select",
        "title": "Sélection de Colonnes",
        "description": "Garder uniquement ce qui est utile.",
        "level": "beginner",
        "tags": [
            "subsetting",
            "columns",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "4. Sélection & Filtrage",
        "code": "# Liste de colonnes\nsubset = df[['nom', 'age', 'ville']]\n\n# Exclure des colonnes\ndf = df.drop(columns=['id_interne', 'temp'])"
    },
    {
        "id": "query",
        "title": "Filtrage avec .query()",
        "description": "Syntaxe lisible pour filtrer.",
        "level": "intermediate",
        "tags": [
            "subsetting",
            "filter",
            "query",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "4. Sélection & Filtrage",
        "code": "# Filtrage simple\ndf_adultes = df.query(\"age >= 18\")\n\n# Conditions multiples (and / or)\n# Note : on utilise \"and\"/\"or\" dans query, pas \"&\"/\"|\"\ndf_cible = df.query(\"age > 25 and (ville == 'Paris' or salaire > 50000)\")\n\n# Utiliser une variable externe avec @\nmin_score = 80\ndf_top = df.query(\"score >= @min_score\")"
    },
    {
        "id": "loc",
        "title": "Filtrage classique (.loc)",
        "description": "Filtrage par masque booléen.",
        "level": "intermediate",
        "tags": [
            "subsetting",
            "filter",
            "loc",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "4. Sélection & Filtrage",
        "code": "# Masque booléen\nmask = (df['age'] > 25) & (df['ville'] == 'Paris')\ndf_filtered = df.loc[mask]"
    },
    {
        "id": "iloc_basics",
        "title": "Sélection par Position (.iloc)",
        "description": "Sélectionner par index (numéro de ligne/colonne).",
        "level": "beginner",
        "tags": [
            "subsetting",
            "iloc",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "4. Sélection & Filtrage",
        "code": "# | Ce que tu veux faire    | Code avec iloc              |\n# | ----------------------- | ----------------------------- |\n# | Ligne par position      | df.iloc[i]                  |\n# | Colonnes par position   | df.iloc[:, j]               |\n# | Plage de lignes         | df.iloc[i:j]                |\n# | Ligne x colonne         | df.iloc[i, j]               |\n# | Indexer avec des listes | df.iloc[[i1, i2], [j1, j2]] |\n\n# 1ère ligne\nfirst_row = df.iloc[0]\n\n# 3 premières lignes\nfirst_three = df.iloc[:3]\n\n# Toutes les lignes, 2ème colonne\ncol_2 = df.iloc[:, 1]\n\n# Valeur précise (ligne 0, colonne 2)\nval = df.iloc[0, 2]"
    },
    {
        "id": "apply",
        "title": "Apply & Map",
        "description": "Appliquer des fonctions personnalisées.",
        "level": "intermediate",
        "tags": [
            "transformation",
            "apply",
            "map",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "5. Transformation",
        "code": "# Appliquer une fonction sur une colonne\ndf['nom_long'] = df['nom'].apply(len)\n\n# Avec une lambda\ndf['prix_ttc'] = df['prix_ht'].apply(lambda x: x * 1.2)\n\n# Mapper des valeurs\nmapping = {'H': 'Homme', 'F': 'Femme'}\ndf['genre_label'] = df['genre'].map(mapping)"
    },
    {
        "id": "groupby",
        "title": "Agrégation (GroupBy)",
        "description": "Calculs par groupes.",
        "level": "intermediate",
        "tags": [
            "transformation",
            "groupby",
            "aggregation",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "5. Transformation",
        "code": "# Moyenne par groupe\ndf.groupby('ville')['salaire'].mean()\n\n# Plusieurs métriques\ndf.groupby('ville').agg({\n    'salaire': 'mean',\n    'age': ['min', 'max'],\n    'id': 'count'\n})"
    },
    {
        "id": "merge_diff_cols",
        "title": "Fusion (Merge) - Colonnes Différentes",
        "description": "Jointure sur des colonnes avec des noms différents.",
        "level": "intermediate",
        "tags": [
            "transformation",
            "merge",
            "join",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "5. Transformation",
        "code": "# Situation courante : Les deux tables n'ont pas le même nom de colonne pour la clé\n# Ex: Table A a 'identifiant_princ_pp', Table B a 'identifiant_pp'\n\nfusion = pd.merge(\n    Souscription_individuelle_selec, \n    Interactions, \n    left_on='identifiant_princ_pp',   # Colonne dans la table de gauche\n    right_on='identifiant_pp',        # Colonne dans la table de droite\n    how='left'                        # Type de jointure (left, right, inner, outer)\n)\n\n# Résultat : Les deux colonnes seront présentes dans le résultat\n# Vous pouvez ensuite supprimer la colonne redondante si besoin :\nfusion = fusion.drop(columns=['identifiant_pp'])"
    },
    {
        "id": "merge_multi_cols",
        "title": "Fusion (Merge) - Clés Multiples",
        "description": "Jointure sur plusieurs colonnes.",
        "level": "intermediate",
        "tags": [
            "transformation",
            "merge",
            "join",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "5. Transformation",
        "code": "# Jointure sur plusieurs colonnes (Clé composite)\n# Utile quand une seule colonne ne suffit pas à identifier une ligne unique\n\nSouscription_individuelle_selec = pd.merge(\n    Souscription_individuelle_selec,    # Gauche\n    df_referentiel,                     # Droite (votre calendrier généré plus tôt)\n    left_on=['date_creation_propo_F_date', 'departement_pp_princ'], # Clés Gauche\n    right_on=['date', 'departement'],   # Clés Droite\n    how='left'\n)"
    },
    {
        "id": "pivot",
        "title": "Pivot Table",
        "description": "Tableaux croisés dynamiques.",
        "level": "intermediate",
        "tags": [
            "transformation",
            "pivot",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "5. Transformation",
        "code": "pivot = df.pivot_table(\n    values='ventes',\n    index='date',\n    columns='region',\n    aggfunc='sum',\n    fill_value=0\n)"
    },
    {
        "id": "sorting",
        "title": "Tri (Sort)",
        "description": "Trier les données.",
        "level": "beginner",
        "tags": [
            "transformation",
            "sort",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "5. Transformation",
        "code": "# Trier par plusieurs colonnes\n# D'abord par Ville (A-Z), puis par Age (Décroissant)\ndf = df.sort_values(by = ['ville', 'age'], ascending = [True, False])\n\n# Trier par Index(remettre les lignes dans l'ordre original)\n                                df = df.sort_index()"
    },
    {
        "id": "reset_index",
        "title": "Reset Index",
        "description": "Réinitialiser l'index (souvent après un filtre ou un tri).",
        "level": "beginner",
        "tags": [
            "transformation",
            "index",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "5. Transformation",
        "code": "# Cas d'usage classique :\n# Après un filtrage, les index sont \"troués\" (ex: 1, 5, 8...).\n# reset_index() recrée un index propre(0, 1, 2...).\n\n# drop = True : Ne garde pas l'ancien index comme colonne (le supprime).\n# inplace = True : Modifie le DataFrame directement(pas besoin de df = ...)\ndf.reset_index(drop = True, inplace = True)\n\n# Sans drop = True, l'ancien index devient une colonne nommée \"index\"."
    },
    {
        "id": "create_col_condition",
        "title": "Création de Colonne (Condition)",
        "description": "Créer une colonne booléenne basée sur une condition.",
        "level": "beginner",
        "tags": [
            "transformation",
            "columns",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "5. Transformation",
        "code": "# Création d'une nouvelle colonne 'Propo_gagné'\n# Elle contiendra True si 'statut_production' vaut 'Gagné', sinon False\nSouscription_individuelle_selec['Propo_gagné'] = (Souscription_individuelle_selec['statut_production'] == 'Gagné')"
    },
    {
        "id": "date_decomposition_basic",
        "title": "Décomposition de Dates (Basic)",
        "description": "Transformer une liste de dates en Année/Mois/Jour.",
        "level": "intermediate",
        "tags": [
            "time-series",
            "feature-engineering",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "6. Feature Engineering Temporel",
        "code": "# 1. Liste de vos colonnes dates\ncols_dates = ['date_creation_propo', 'date_remise_propo'] # Ajoutez vos autres dates ici\n\n# 2. Boucle pour transformer chaque date en chiffres\nfor col in cols_dates:\n    # On vérifie que c'est bien une date\n    Souscription_individuelle_epargne[col] = pd.to_datetime(Souscription_individuelle_epargne[col], errors='coerce')\n    \n    # On crée de nouvelles colonnes numériques\n    Souscription_individuelle_epargne[f'{col}_year'] = Souscription_individuelle_epargne[col].dt.year\n    Souscription_individuelle_epargne[f'{col}_month'] = Souscription_individuelle_epargne[col].dt.month\n    Souscription_individuelle_epargne[f'{col}_dayofweek'] = Souscription_individuelle_epargne[col].dt.dayofweek # 0=Lundi, 6=Dimanche\n    \n    # On remplit les vides (si une date manque) par -1 ou 0\n    Souscription_individuelle_epargne[f'{col}_year'] = Souscription_individuelle_epargne[f'{col}_year'].fillna(-1)\n    Souscription_individuelle_epargne[f'{col}_month'] = Souscription_individuelle_epargne[f'{col}_month'].fillna(-1)\n    Souscription_individuelle_epargne[f'{col}_dayofweek'] = Souscription_individuelle_epargne[f'{col}_dayofweek'].fillna(-1)\n\n# 3. IMPORTANT : On supprime les colonnes dates originales\n# (L'algo plantera si on les laisse)\nSouscription_individuelle_epargne = Souscription_individuelle_epargne.drop(columns=cols_dates)"
    },
    {
        "id": "date_feature_engineering_advanced",
        "title": "Feature Engineering Temporel Avancé",
        "description": "Créer des features puissantes pour le Machine Learning.",
        "level": "advanced",
        "tags": [
            "time-series",
            "feature-engineering",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "6. Feature Engineering Temporel",
        "code": "import pandas as pd\nimport numpy as np\n\n# --- 1. Création d'un Dataset Exemple (Série Temporelle) ---\n# On simule 1 an de ventes quotidiennes\ndates = pd.date_range(start = '2024-01-01', periods = 365, freq = 'D')\ndf = pd.DataFrame({\n            'date': dates,\n            'ventes': np.random.randint(50, 200, size = 365) # Ventes aléatoires\n        })\n\nprint(\"--- Données Brutes ---\")\nprint(df.head())\n\n# --- 2. Encodage Cyclique(Sin/ Cos) ---\n# Indispensable pour capturer la saisonnalité(Hiver -> Printemps -> ...)\ndf['month'] = df['date'].dt.month\ndf['day_of_week'] = df['date'].dt.dayofweek\n\ndef encode_cyclical(df, col, max_val):\n    # On normalise entre 0 et 2pi, puis on prend sin et cos\n    df[col + '_sin'] = np.sin(2 * np.pi * df[col] / max_val)\n    df[col + '_cos'] = np.cos(2 * np.pi * df[col] / max_val)\n    return df\n\n# Mois: Cycle de 12\ndf = encode_cyclical(df, 'month', 12)\n# Jour de la semaine: Cycle de 7(0 = Lundi, 6 = Dimanche)\ndf = encode_cyclical(df, 'day_of_week', 7)\n\n# -- - 3. Lags(Décalages Temporels)-- -\n# \"La valeur d'hier aide à prédire aujourd'hui\"\n# Attention: Cela crée des NaN au début(qu'il faudra gérer)\ndf['ventes_lag_1'] = df['ventes'].shift(1) # Ventes de la veille(J - 1)\ndf['ventes_lag_7'] = df['ventes'].shift(7) # Ventes de la semaine dernière(J - 7)\n\n# -- - 4. Fenêtres Glissantes(Rolling Windows)-- -\n# Capter la tendance locale(lisser le bruit)\n# Moyenne mobile sur 7 jours\ndf['ventes_rolling_mean_7'] = df['ventes'].rolling(window = 7).mean()\n# Écart - type sur 7 jours(Volatilité)\ndf['ventes_rolling_std_7'] = df['ventes'].rolling(window = 7).std()\n\n# -- - 5. Temps Écoulé(Time Deltas)-- -\n# Utile pour modéliser l'usure, l'ancienneté, ou l'effet \"depuis le dernier événement\"\n# Ex: Jours depuis le début de l'année (Tendance globale)\nref_date = pd.Timestamp('2024-01-01')\ndf['jours_depuis_debut'] = (df['date'] - ref_date).dt.days\n\n# -- - 6. Nettoyage Final-- -\n# Les Lags et Rolling créent des NaN au début.\n# Option A : Supprimer les lignes(on perd les 7 premiers jours)\ndf_clean = df.dropna()\n\n# Option B : Remplir(ex: avec 0 ou la moyenne), mais attention au Data Leakage!\n# df_clean = df.fillna(0)\n\nprint(\"\\n--- Dataset Enrichi (Feature Engineering) ---\")\ncols_to_show = ['date', 'month_sin', 'month_cos', 'ventes', 'ventes_lag_1', 'ventes_rolling_mean_7']\nprint(df_clean[cols_to_show].tail())"
    },
    {
        "id": "time_correlation_yoy",
        "title": "Corrélation Année N / N-1",
        "description": "Utiliser l'historique de l'année précédente comme feature.",
        "level": "advanced",
        "tags": [
            "time-series",
            "correlation",
            "feature-engineering",
            "pandas"
        ],
        "theme": "Pandas",
        "category": "6. Feature Engineering Temporel",
        "code": "import numpy as np\nimport pandas as pd\n\n# 1. Configuration\ndf_model = df.copy() # Votre DataFrame principal\ncols_dates = ['date_creation', 'date_validation'] # Vos colonnes dates\ntarget_col = 'target_value' # La valeur à prédire (ex: Ventes, Conversion...)\nref_year = 2024 # L'année de référence (N-1) pour construire l'historique\n\n# === TRAITEMENT DES DATES & CYCLICITÉ ===\nfor col in cols_dates:\n    # Conversion\n    df_model[col] = pd.to_datetime(df_model[col], errors='coerce')\n    \n    # Encodage cyclique (Jour de l'année)\n    # Permet au modèle de comprendre que le 31 déc est proche du 1er jan\n    day_of_year = df_model[col].dt.dayofyear\n    df_model[f'{col}_sin'] = np.sin(2 * np.pi * day_of_year / 365.25)\n    df_model[f'{col}_cos'] = np.cos(2 * np.pi * day_of_year / 365.25)\n\n# === FEATURE : DÉLAI ===\n# Temps écoulé entre les deux dates\ndf_model['delai_jours'] = (df_model[cols_dates[1]] - df_model[cols_dates[0]]).dt.days\ndf_model['delai_jours'] = df_model['delai_jours'].fillna(-1)\n\n# === CORRÉLATION SEMAINE PAR SEMAINE (HISTORIQUE) ===\n# On veut associer à chaque semaine de l'année en cours, \n# la moyenne de la cible de la MÊME SEMAINE de l'année précédente.\n\n# 1. Création des clés de jointure\ndf_model['semaine'] = df_model[cols_dates[0]].dt.isocalendar().week\ndf_model['annee'] = df_model[cols_dates[0]].dt.year\n\n# 2. Construction du Référentiel (Année N-1 uniquement)\nref_data = df.copy()\nref_data[cols_dates[0]] = pd.to_datetime(ref_data[cols_dates[0]], errors='coerce')\nref_data['annee'] = ref_data[cols_dates[0]].dt.year\nref_data['semaine'] = ref_data[cols_dates[0]].dt.isocalendar().week\n\n# On ne garde que l'année de référence pour avoir un historique \"clos\" et statique\n# On fait la moyenne par semaine\nhistory_stats = ref_data[ref_data['annee'] == ref_year].groupby('semaine')[target_col].mean().rename('target_N_minus_1')\n\n# 3. Fusion (Merge) : On injecte l'historique dans le dataset actuel\ndf_model = df_model.merge(history_stats, on='semaine', how='left')\n\n# 4. Gestion des semaines manquantes (Cold Start)\n# Si une semaine n'existait pas l'an dernier, on met la moyenne globale de l'année N-1\nglobal_mean_N_1 = ref_data[ref_data['annee'] == ref_year][target_col].mean()\ndf_model['target_N_minus_1'] = df_model['target_N_minus_1'].fillna(global_mean_N_1)\n\n# === FILTRAGE TEMPOREL ===\n# Exemple : On garde l'année N-1 complète + l'année N jusqu'à un cutoff\n# (Pour éviter le Data Leakage si on est en train d'entraîner)\ndate_cutoff = df_model[cols_dates[0]].max() - pd.Timedelta(days=30)\nif not df_model.empty:\n    df_model = df_model[df_model[cols_dates[0]] < date_cutoff]\n\n# Nettoyage technique\ndf_model = df_model.drop(columns=cols_dates + ['semaine', 'annee'], errors='ignore')\n\nprint(f\"✅ Features générées : {[c for c in df_model.columns if 'sin' in c or 'cos' in c or 'target' in c]}\")"
    },
    {
        "id": "histplot",
        "title": "Histogramme",
        "description": "Distribution numérique (kde=True pour la densité).",
        "level": "intermediate",
        "tags": [
            "viz",
            "seaborn",
            "matplotlib"
        ],
        "theme": "Visualisation",
        "category": "1. Analyse Univariée",
        "code": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\n# Histogramme avec courbe de densité(KDE)\n# kde = True : ajoute la courbe de densité lissée\n# bins = 30 : définit le nombre de barres\nsns.histplot(data = df, x = 'colonne_numerique', kde = True, bins = 30)\nplt.title('Distribution de la variable numérique')\nplt.show()"
    },
    {
        "id": "boxplot",
        "title": "Boxplot",
        "description": "Détection d'outliers et quartiles.",
        "level": "intermediate",
        "tags": [
            "viz",
            "seaborn",
            "outliers"
        ],
        "theme": "Visualisation",
        "category": "1. Analyse Univariée",
        "code": "# Boîte à moustaches(Boxplot)\n# Permet de voir la médiane, les quartiles et les outliers(points)\n# x: la variable numérique à analyser\nsns.boxplot(data = df, x = 'colonne_numerique')\nplt.title('Détection des outliers')\nplt.show()"
    },
    {
        "id": "countplot",
        "title": "Countplot",
        "description": "Fréquence des catégories.",
        "level": "beginner",
        "tags": [
            "viz",
            "seaborn",
            "categorical"
        ],
        "theme": "Visualisation",
        "category": "1. Analyse Univariée",
        "code": "# Diagramme en barres pour variables catégorielles\n# Compte automatiquement le nombre d'occurrences de chaque catégorie\n# order: permet de trier les barres(ici par fréquence décroissante)\nsns.countplot(\n                                data = df,\n                                x = 'colonne_categorie',\n                                order = df['colonne_categorie'].value_counts().index\n                            )\nplt.title('Fréquence par catégorie')\nplt.show()"
    },
    {
        "id": "boxplot_bivariate",
        "title": "Boxplot Bivarié",
        "description": "Distribution d'une variable numérique par catégorie.",
        "level": "intermediate",
        "tags": [
            "viz",
            "seaborn",
            "bivariate"
        ],
        "theme": "Visualisation",
        "category": "2. Analyse Bivariée",
        "code": "# Boxplot Bivarié\n# x: Variable Catégorielle(Groupes)\n# y: Variable Numérique(Mesure)\nsns.boxplot(data = df, x = 'categorie', y = 'montant')\nplt.title('Distribution du Montant par Catégorie')\nplt.show()"
    },
    {
        "id": "scatterplot",
        "title": "Scatter Plot",
        "description": "Relation numérique vs numérique.",
        "level": "intermediate",
        "tags": [
            "viz",
            "seaborn",
            "correlation"
        ],
        "theme": "Visualisation",
        "category": "2. Analyse Bivariée",
        "code": "# Nuage de points(Scatter Plot)\n# Idéal pour voir la corrélation entre deux variables numériques\n# hue: colore les points selon une variable catégorielle\n# alpha: transparence des points(utile si beaucoup de données)\nsns.scatterplot(\n                                data = df,\n                                x = 'col_num_1',\n                                y = 'col_num_2',\n                                hue = 'categorie',\n                                alpha = 0.7\n                            )\nplt.title('Relation entre deux variables numériques')\nplt.show()"
    },
    {
        "id": "lineplot",
        "title": "Line Plot",
        "description": "Séries temporelles.",
        "level": "beginner",
        "tags": [
            "viz",
            "seaborn",
            "time-series"
        ],
        "theme": "Visualisation",
        "category": "2. Analyse Bivariée",
        "code": "# Graphique linéaire(Line Plot)\n# Parfait pour les séries temporelles ou l'évolution continue\n# ci = None : désactive l'intervalle de confiance (zone ombrée) pour alléger\nsns.lineplot(data = df, x = 'date', y = 'valeur', ci = None)\nplt.title('Évolution temporelle')\nplt.show()"
    },
    {
        "id": "barplot",
        "title": "Bar Plot",
        "description": "Comparaison numérique par catégorie.",
        "level": "beginner",
        "tags": [
            "viz",
            "seaborn",
            "comparison"
        ],
        "theme": "Visualisation",
        "category": "2. Analyse Bivariée",
        "code": "# Bar Plot(Comparaison de moyennes)\n# Affiche la moyenne(par défaut) d'une variable numérique par catégorie\n# La petite barre noire au sommet est l'intervalle de confiance (erreur)\nsns.barplot(data = df, x = 'categorie', y = 'valeur_numerique')\nplt.title('Moyenne par catégorie')\nplt.show()"
    },
    {
        "id": "heatmap",
        "title": "Heatmap de Corrélation",
        "description": "Matrice de corrélation.",
        "level": "advanced",
        "tags": [
            "viz",
            "seaborn",
            "correlation",
            "heatmap"
        ],
        "theme": "Visualisation",
        "category": "3. Multivariée & Corrélations",
        "code": "# Heatmap de Corrélation\n# 1. Calculer la matrice de corrélation\ncorr = df.corr()\n\n# 2. Afficher la heatmap\n# annot = True : affiche les valeurs dans les cases\n# cmap = 'coolwarm' : dégradé bleu(négatif) -> rouge(positif)\n# fmt = '.2f' : formatage à 2 décimales\nplt.figure(figsize = (10, 8))\nsns.heatmap(corr, annot = True, cmap = 'coolwarm', fmt = '.2f')\nplt.title('Matrice de Corrélation')\nplt.show()"
    },
    {
        "id": "pairplot",
        "title": "Pairplot",
        "description": "Vue d'ensemble des relations.",
        "level": "advanced",
        "tags": [
            "viz",
            "seaborn",
            "multivariate"
        ],
        "theme": "Visualisation",
        "category": "3. Multivariée & Corrélations",
        "code": "# Pairplot(Grille de graphiques)\n# Affiche les relations bivariées pour toutes les paires de variables\n# Diagonale: distribution univariée(histogramme / KDE)\n# hue: sépare les groupes par couleur\nsns.pairplot(df, hue = 'target_variable')\nplt.show()"
    },
    {
        "id": "msno_matrix",
        "title": "Matrice de Manque",
        "description": "Localiser les données manquantes.",
        "level": "beginner",
        "tags": [
            "viz",
            "missingno",
            "quality"
        ],
        "theme": "Visualisation",
        "category": "4. Qualité des Données",
        "code": "import missingno as msno\n\n# Matrice de visualisation des manquants\n# Les lignes blanches représentent les valeurs manquantes\n# Utile pour voir si les manques sont corrélés entre colonnes\nmsno.matrix(df)\nplt.show()"
    },
    {
        "id": "msno_bar",
        "title": "Barplot des Manquants",
        "description": "Quantité de manquants par colonne.",
        "level": "beginner",
        "tags": [
            "viz",
            "missingno",
            "quality"
        ],
        "theme": "Visualisation",
        "category": "4. Qualité des Données",
        "code": "# Barplot des données présentes\n# Affiche le nombre de valeurs non - nulles par colonne\n# Permet d'identifier rapidement les colonnes très vides\nmsno.bar(df)\nplt.show()"
    },
    {
        "id": "subplots_concept-1-concept-plt-subplots",
        "title": "Grille de Graphiques (Subplots) — 1. Concept : plt.subplots",
        "description": "Afficher plusieurs graphiques côte à côte.",
        "level": "advanced",
        "tags": [
            "viz",
            "matplotlib",
            "dashboard"
        ],
        "theme": "Visualisation",
        "category": "5. Dashboard & Corrélations",
        "code": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\n# Créer une grille 1 ligne x 2 colonnes\nfig, axes = plt.subplots(1, 2, figsize=(15, 6))\n\n# Graphique 1 (à gauche) -> axes[0]\nsns.boxplot(data=df, x='statut_production', y='age', ax=axes[0])\naxes[0].set_title(\"Distribution de l'Âge\")\n\n# Graphique 2 (à droite) -> axes[1]\nsns.countplot(data=df, x='statut_production', ax=axes[1])\naxes[1].set_title(\"Volume par Statut\")\n\nplt.tight_layout() # Ajuste les marges automatiquement\nplt.show()"
    },
    {
        "id": "subplots_concept-2-boucle-automatique",
        "title": "Grille de Graphiques (Subplots) — 2. Boucle Automatique",
        "description": "Afficher plusieurs graphiques côte à côte.",
        "level": "advanced",
        "tags": [
            "viz",
            "matplotlib",
            "dashboard"
        ],
        "theme": "Visualisation",
        "category": "5. Dashboard & Corrélations",
        "code": "cols_to_plot = ['nb_email_30j', 'nb_rdv_30j', 'nb_appels_30j']\n\n# Grille de 1 ligne x 3 colonnes\nfig, axes = plt.subplots(1, 3, figsize=(18, 5))\n\nfor idx, col in enumerate(cols_to_plot):\n    # On dessine sur l'axe correspondant à l'index (0, 1, 2)\n    sns.histplot(data=df, x=col, ax=axes[idx], kde=True)\n    axes[idx].set_title(f\"Distribution : {col}\")\n\nplt.tight_layout()\nplt.show()"
    },
    {
        "id": "correlation_heatmap-1-calcul-filtrage",
        "title": "Matrice de Corrélation — 1. Calcul & Filtrage",
        "description": "Heatmap avancée et Top Corrélations.",
        "level": "advanced",
        "tags": [
            "viz",
            "statistics",
            "seaborn"
        ],
        "theme": "Visualisation",
        "category": "5. Dashboard & Corrélations",
        "code": "# Sélection semi-automatique des numériques\nnumeric_cols = df.select_dtypes(include=['float64', 'int64']).columns\n\n# Optionnel : Ajoutez manuellement d'autres colonnes spécifiques\ntarget_cols = ['age', 'revunu_moyen', 'score_appetence']\nfinal_cols = [c for c in numeric_cols if c in target_cols] # ou tout garder\n\n# Calcul de la matrice (Carrée)\ncorr_matrix = df[numeric_cols].corr()"
    },
    {
        "id": "correlation_heatmap-2-heatmap-pro",
        "title": "Matrice de Corrélation — 2. Heatmap Pro",
        "description": "Heatmap avancée et Top Corrélations.",
        "level": "advanced",
        "tags": [
            "viz",
            "statistics",
            "seaborn"
        ],
        "theme": "Visualisation",
        "category": "5. Dashboard & Corrélations",
        "code": "plt.figure(figsize=(12, 10))\n\n# mask : Pour cacher la moitié haute (redondante)\nmask = np.triu(np.ones_like(corr_matrix, dtype=bool))\n\nsns.heatmap(\n    corr_matrix,\n    mask=mask,\n    annot=True,       # Affiche les valeurs\n    fmt=\".2f\",        # 2 chiffres après la virgule\n    cmap='coolwarm',  # Bleu (neg) -> Rouge (pos)\n    vmax=1, vmin=-1,  # Bornes fixes pour que le blanc soit bien 0\n    center=0,\n    square=True,\n    linewidths=.5,\n    cbar_kws={\"shrink\": .5} # Barre de légende plus petite\n)\nplt.title(\"Matrice de Corrélation\")\nplt.show()"
    },
    {
        "id": "correlation_heatmap-3-top-correlations",
        "title": "Matrice de Corrélation — 3. Top Corrélations",
        "description": "Heatmap avancée et Top Corrélations.",
        "level": "advanced",
        "tags": [
            "viz",
            "statistics",
            "seaborn"
        ],
        "theme": "Visualisation",
        "category": "5. Dashboard & Corrélations",
        "code": "# On \"déplie\" la matrice (unstack) et on trie\ncorr_pairs = corr_matrix.unstack()\nsorted_pairs = corr_pairs.sort_values(kind=\"quicksort\", ascending=False)\n\n# On filtre les auto-corrélations (valeur 1.0 sur la diagonale)\nstrong_pairs = sorted_pairs[sorted_pairs != 1.0]\n\n# Afficher les 10 plus fortes (positives ou négatives)\nprint(strong_pairs.head(10))"
    },
    {
        "id": "categorical_impact-1-crosstab-taux",
        "title": "Impact Business (Barplots) — 1. Crosstab & Taux",
        "description": "Analyser des taux de conversion par catégorie.",
        "level": "advanced",
        "tags": [
            "viz",
            "business",
            "categorical"
        ],
        "theme": "Visualisation",
        "category": "5. Dashboard & Corrélations",
        "code": "# Tableau croisé : Lignes=Region, Colonnes=Vente (0/1)\n# normalize='index' : Chaque ligne somme à 100%\ncross = pd.crosstab(df['region'], df['vente'], normalize='index') * 100\n\n# Plot Stacked (Empilé)\ncross.plot(kind='bar', stacked=True, figsize=(10, 6), color=['tomato', 'mediumseagreen'])\nplt.title(\"Taux de Vente par Région\")\nplt.ylabel(\"Proportion (%)\")\nplt.legend(title='Vente', loc='upper right')\nplt.show()"
    },
    {
        "id": "categorical_impact-2-dashboard-multi-flags",
        "title": "Impact Business (Barplots) — 2. Dashboard Multi-Flags",
        "description": "Analyser des taux de conversion par catégorie.",
        "level": "advanced",
        "tags": [
            "viz",
            "business",
            "categorical"
        ],
        "theme": "Visualisation",
        "category": "5. Dashboard & Corrélations",
        "code": "flags = ['flag_email', 'flag_sms', 'flag_app', 'flag_premium']\ntarget = 'statut_vente'\n\n# Grille automatique (2 lignes, 2 colonnes)\nfig, axes = plt.subplots(2, 2, figsize=(15, 10))\nfig.suptitle('Impact des Canaux sur la Vente', fontsize=16)\n\nfor idx, col in enumerate(flags):\n    row, c = divmod(idx, 2) # Calcul magique des indices (ligne, col)\n    \n    # Crosstab rapide\n    ct = pd.crosstab(df[col], df[target], normalize='index') * 100\n    \n    # Plot sur l'axe spécifique\n    ct.plot(kind='bar', stacked=True, ax=axes[row, c], legend=False)\n    axes[row, c].set_title(col)\n    axes[row, c].set_xlabel('')\n\n# Une seule légende pour tout le monde\nhandles, labels = axes[0,0].get_legend_handles_labels()\nfig.legend(handles, labels, title='Vente', loc='upper right')\nplt.tight_layout()\nplt.show()"
    },
    {
        "id": "make_pipeline",
        "title": "Créer un Pipeline",
        "description": "Exemple simple avec make_pipeline.",
        "level": "advanced",
        "tags": [
            "ml",
            "pipeline",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "0. Pipelines & Workflow",
        "code": "from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\n# 1. Séparer les données\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=42)\n\n# 2. Créer le Pipeline\n# Le pipeline va d'abord mettre les données à l'échelle (StandardScaler)\n# Puis entraîner le modèle (LogisticRegression)\npipe = make_pipeline(\n    StandardScaler(),\n    LogisticRegression()\n)\n\n# 3. Entraîner tout le flux en une ligne\npipe.fit(X_train, y_train)\n\n# 4. Prédire (le scaling est appliqué automatiquement !)\ny_pred = pipe.predict(X_test)"
    },
    {
        "id": "train_test_split",
        "title": "Séparation Train / Test",
        "description": "Diviser les données pour évaluer le modèle.",
        "level": "intermediate",
        "tags": [
            "ml",
            "preprocessing",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "1. Préparation (Preprocessing)",
        "code": "import numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nimport seaborn as sns\nfrom sklearn.model_selection import train_test_split\n\nfrom sklearn.model_selection import train_test_split\n\n# X : Features (Variables explicatives)\n# y : Target (Variable cible)\n\n# stratify=y : Indispensable pour la Classification !\n# Assure que la proportion des classes est conservée dans le Train et le Test.\n# Ex: Si y a 10% de \"Fraude\", y_train et y_test auront aussi 10% de \"Fraude\".\n\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, \n    test_size=0.2, \n    random_state=42,\n    stratify=y  # À retirer pour une Régression\n)"
    },
    {
        "id": "encoding",
        "title": "Encodage Catégoriel",
        "description": "Transformer le texte en nombres.",
        "level": "intermediate",
        "tags": [
            "ml",
            "preprocessing",
            "encoding",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "1. Préparation (Preprocessing)",
        "code": "import pandas as pd\nfrom sklearn.preprocessing import OneHotEncoder\n\n# --- Exemple Avant / Après ---\n# Avant : Colonne 'Couleur' -> ['Rouge', 'Bleu', 'Rouge']\n# Après (OneHot) : \n#    Couleur_Bleu : [0, 1, 0]\n#    Couleur_Rouge : [1, 0, 1]\n\n# 1. Approche rapide (Pandas get_dummies)\nX_encoded = pd.get_dummies(X, drop_first=True)\n\n# 2. Approche Robuste (Scikit-Learn OneHotEncoder)\n# drop='first' : Évite la colinéarité (Dummy Variable Trap)\nencoder = OneHotEncoder(drop='first', sparse_output=False)\nX_encoded_array = encoder.fit_transform(X[['categorie']])"
    },
    {
        "id": "scaling",
        "title": "Mise à l'échelle (Scaling)",
        "description": "Standardiser les variables numériques.",
        "level": "intermediate",
        "tags": [
            "ml",
            "preprocessing",
            "scaling",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "1. Préparation (Preprocessing)",
        "code": "from sklearn.preprocessing import StandardScaler\n\n# --- Exemple Avant / Après ---\n# Avant : Age [20, 60], Salaire [2000, 5000] -> Échelles très différentes\n# Après : Age [-1.2, 1.5], Salaire [-0.8, 1.1] -> Centré sur 0, écart-type de 1\n\nscaler = StandardScaler()\n\n# Fit uniquement sur le Train pour éviter la fuite de données (Data Leakage)\nX_train_scaled = scaler.fit_transform(X_train)\n\n# Transform uniquement sur le Test\nX_test_scaled = scaler.transform(X_test)"
    },
    {
        "id": "pca-1-fit-transform",
        "title": "ACP (Réduction de Dimension) — 1. Fit & Transform",
        "description": "Analyse en Composantes Principales.",
        "level": "advanced",
        "tags": [
            "ml",
            "preprocessing",
            "pca",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "1. Préparation (Preprocessing)",
        "code": "from sklearn.decomposition import PCA\nfrom sklearn.preprocessing import StandardScaler\nimport pandas as pd\n\n# 1. Standardiser (Indispensable)\nscaler = StandardScaler()\nX_scaled = scaler.fit_transform(X)\n\n# 2. Définir l'ACP\n# On garde 2 axes pour la visualisation 2D\npca = PCA(n_components=2) \n\n# 3. Fit & Transform\nX_pca = pca.fit_transform(X_scaled)\n\nprint(f\"Forme originale : {X_scaled.shape}\")\nprint(f\"Forme réduite : {X_pca.shape}\")"
    },
    {
        "id": "pca-2-variance-expliquee-scree-plot",
        "title": "ACP (Réduction de Dimension) — 2. Variance Expliquée (Scree Plot)",
        "description": "Analyse en Composantes Principales.",
        "level": "advanced",
        "tags": [
            "ml",
            "preprocessing",
            "pca",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "1. Préparation (Preprocessing)",
        "code": "import matplotlib.pyplot as plt\nimport numpy as np\n\n# Pour cet exemple, on refit une PCA complète\npca_full = PCA().fit(X_scaled)\n\n# Variance expliquée par chaque axe\nexplained_var = pca_full.explained_variance_ratio_\ncumulative_var = np.cumsum(explained_var)\n\nplt.figure(figsize=(10, 5))\nplt.plot(range(1, len(explained_var) + 1), cumulative_var, marker='o', linestyle='--')\nplt.axhline(y=0.95, color='r', linestyle=':', label='95% Variance')\nplt.xlabel('Nombre de Composantes')\nplt.ylabel('Variance Cumulée')\nplt.title('Scree Plot : Choisir le nombre de dimensions')\nplt.legend()\nplt.grid()\nplt.show()"
    },
    {
        "id": "pca-3-visualisation-2d",
        "title": "ACP (Réduction de Dimension) — 3. Visualisation 2D",
        "description": "Analyse en Composantes Principales.",
        "level": "advanced",
        "tags": [
            "ml",
            "preprocessing",
            "pca",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "1. Préparation (Preprocessing)",
        "code": "import seaborn as sns\n\n# Création d'un DataFrame pour la visu\ndf_pca = pd.DataFrame(data=X_pca, columns=['PC1', 'PC2'])\ndf_pca['Target'] = y.values # On rajoute la cible pour la couleur\n\nplt.figure(figsize=(10, 8))\nsns.scatterplot(\n    data=df_pca, x='PC1', y='PC2', \n    hue='Target', \n    palette='viridis', \n    alpha=0.7\n)\nplt.title(f\"Projection ACP (Var expliquée : {sum(pca.explained_variance_ratio_):.2%})\")\nplt.xlabel(f\"PC1 ({pca.explained_variance_ratio_[0]:.2%})\")\nplt.ylabel(f\"PC2 ({pca.explained_variance_ratio_[1]:.2%})\")\nplt.show()"
    },
    {
        "id": "pca-4-cercle-des-correlations",
        "title": "ACP (Réduction de Dimension) — 4. Cercle des Corrélations",
        "description": "Analyse en Composantes Principales.",
        "level": "advanced",
        "tags": [
            "ml",
            "preprocessing",
            "pca",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "1. Préparation (Preprocessing)",
        "code": "import numpy as np\n\n# Coordonnées des variables (Composantes)\n# shape : (n_features, n_components)\ncomponents = pca.components_.T \nfeatures = X.columns\n\nplt.figure(figsize=(8, 8))\nplt.circle((0,0), 1, color='gray', fill=False, linestyle='--')\n\n# Pour chaque feature, on trace une flèche\nfor i, feature in enumerate(features):\n    x_coord = components[i, 0] # Contribution à PC1\n    y_coord = components[i, 1] # Contribution à PC2\n    \n    plt.arrow(0, 0, x_coord, y_coord, head_width=0.05, head_length=0.05, fc='r', ec='r')\n    plt.text(x_coord * 1.15, y_coord * 1.15, feature, color='r')\n\nplt.xlim(-1.1, 1.1)\nplt.ylim(-1.1, 1.1)\nplt.axhline(0, color='k', linestyle='-')\nplt.axvline(0, color='k', linestyle='-')\nplt.title(\"Cercle des Corrélations\")\nplt.grid()\nplt.show()"
    },
    {
        "id": "pca-5-modelisation-post-acp",
        "title": "ACP (Réduction de Dimension) — 5. Modélisation Post-ACP",
        "description": "Analyse en Composantes Principales.",
        "level": "advanced",
        "tags": [
            "ml",
            "preprocessing",
            "pca",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "1. Préparation (Preprocessing)",
        "code": "from sklearn.linear_model import LogisticRegression\n\n# On entraîne sur les données RÉDUITES\nclf = LogisticRegression()\nclf.fit(X_pca, y)\n\nprint(f\"Score sur données réduites : {clf.score(X_pca, y):.3f}\")\n\n# (Optionnel) Tracer la frontière de décision en 2D..."
    },
    {
        "id": "imbalanced_data-1-le-probleme-80-20",
        "title": "Données Déséquilibrées — 1. Le Problème (80/20)",
        "description": "Gérer les classes 80/20 (Poids, Resampling).",
        "level": "advanced",
        "tags": [
            "preprocessing",
            "imbalanced",
            "sampling"
        ],
        "theme": "Modélisation & AI",
        "category": "1. Préparation (Preprocessing)",
        "code": "from sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import classification_report\n\n# 1. Sans gestion du déséquilibre\nclf_bad = LogisticRegression()\n# clf_bad.fit(X, y) -> Risque de tout prédire en \"Classe Majoritaire\"\n\n# 2. Avec class_weight='balanced'\n# Le modèle ajuste automatiquement les pénalités\n# Poids = n_samples / (n_classes * np.bincount(y))\nclf_balanced = LogisticRegression(class_weight='balanced')\nclf_balanced.fit(X_train, y_train)\n\nprint(\"-- Rapport avec Poids Équilibrés --\")\n# On devrait voir un meilleur Rappel (Recall) pour la classe 1\nprint(classification_report(y_test, clf_balanced.predict(X_test)))"
    },
    {
        "id": "imbalanced_data-2-re-sampling-upsampling",
        "title": "Données Déséquilibrées — 2. Re-sampling (Upsampling)",
        "description": "Gérer les classes 80/20 (Poids, Resampling).",
        "level": "advanced",
        "tags": [
            "preprocessing",
            "imbalanced",
            "sampling"
        ],
        "theme": "Modélisation & AI",
        "category": "1. Préparation (Preprocessing)",
        "code": "from sklearn.utils import resample\nimport pandas as pd\n\n# Supposons qu'on a un DataFrame df avec une colonne 'target'\n# Séparer les classes\ndf_maj = df[df.target == 0]\ndf_min = df[df.target == 1]\n\n# Upsampling de la classe minoritaire\ndf_min_upsampled = resample(\n    df_min, \n    replace=True,     # On autorise la duplication\n    n_samples=len(df_maj), # On vise la même taille que la classe majoritaire\n    random_state=42\n)\n\n# Combiner\ndf_balanced = pd.concat([df_maj, df_min_upsampled])\n\nprint(f\"Avant : {df.target.value_counts()}\")\nprint(f\"Après : {df_balanced.target.value_counts()}\") \n# Maintenant c'est 50/50 !"
    },
    {
        "id": "logistic_regression-1-parametres-complets",
        "title": "Régression Logistique — 1. Paramètres Complets",
        "description": "Malgré son nom, c'est un classifieur !",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "linear",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\n# C : Inverse de la régularisation (Plus C est petit, plus on régularise/simplifie)\n# penalty : 'l2' (Ridge - defaut), 'l1' (Lasso - selection de variables), 'elasticnet'\n# solver : 'liblinear' (petits datasets), 'saga' (gros datasets + elasticnet)\nlog_reg = make_pipeline(\n    StandardScaler(),\n    LogisticRegression(\n        C=1.0,               # Défaut. Essayer 0.1, 0.01 pour régulariser fort\n        penalty='l2',\n        solver='lbfgs',      # Bon standard\n        class_weight='balanced', # Si déséquilibre\n        random_state=42,\n        max_iter=1000        # Augmenter si le modèle ne converge pas\n    )\n)\nlog_reg.fit(X_train, y_train)"
    },
    {
        "id": "logistic_regression-2-grid-search",
        "title": "Régression Logistique — 2. Grid Search",
        "description": "Malgré son nom, c'est un classifieur !",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "linear",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.model_selection import GridSearchCV\n\nparam_grid = {\n    'logisticregression__C': [0.01, 0.1, 1, 10, 100],\n    'logisticregression__penalty': ['l2']\n    # Note: Pour tester L1, il faut changer le solver (ex: 'liblinear' ou 'saga')\n}\n\ngrid = GridSearchCV(\n    log_reg,\n    param_grid,\n    cv=5,\n    scoring='f1_macro',\n    n_jobs=-1\n)\ngrid.fit(X_train, y_train)\n\nprint(f\"Meilleurs Params : {grid.best_params_}\")"
    },
    {
        "id": "logistic_regression-3-feature-importance-coef",
        "title": "Régression Logistique — 3. Feature Importance (Coef)",
        "description": "Malgré son nom, c'est un classifieur !",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "linear",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "import pandas as pd\nimport matplotlib.pyplot as plt\n\nmodel = grid.best_estimator_.named_steps['logisticregression']\ncoeffs = pd.Series(model.coef_[0], index=X_train.columns)\n\n# Classement par amplitude absolue\nimportance = coeffs.abs().sort_values(ascending=False)\n\nplt.figure(figsize=(10, 6))\ncoeffs.loc[importance.index].plot(kind='barh')\nplt.title(\"Importance des Coefficients (LogReg)\")\nplt.axvline(x=0, color='.5')\nplt.show()"
    },
    {
        "id": "logistic_regression-4-shap-linearexplainer",
        "title": "Régression Logistique — 4. SHAP (LinearExplainer)",
        "description": "Malgré son nom, c'est un classifieur !",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "linear",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "import shap\n\nmodel = grid.best_estimator_.named_steps['logisticregression']\nX_train_scaled = grid.best_estimator_.named_steps['standardscaler'].transform(X_train)\nX_test_scaled = grid.best_estimator_.named_steps['standardscaler'].transform(X_test)\n\nexplainer = shap.LinearExplainer(model, X_train_scaled)\nshap_values = explainer.shap_values(X_test_scaled)\n\nshap.summary_plot(shap_values, X_test_scaled, feature_names=X_test.columns)"
    },
    {
        "id": "logistic_regression-5-probabilites",
        "title": "Régression Logistique — 5. Probabilités",
        "description": "Malgré son nom, c'est un classifieur !",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "linear",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "# predict_proba renvoie une matrice (N_samples, N_classes)\n# Pour une classification binaire, c'est souvent [Prob_Classe_0, Prob_Classe_1]\n\nprobs = grid.best_estimator_.predict_proba(X_test)\nprobs_classe_1 = probs[:, 1]\n\nprint(\"--- Probabilités LogReg (Classe 1) ---\")\nprint(probs_classe_1[:5])"
    },
    {
        "id": "knn-1-parametres-complets",
        "title": "K-Nearest Neighbors (KNN) — 1. Paramètres Complets",
        "description": "\"Dis-moi qui sont tes voisins...\"",
        "level": "beginner",
        "tags": [
            "ml",
            "classification",
            "neighbors",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\n# n_neighbors (k) : Nombre de voisins. Impair de préférence pour éviter les égalités.\n# weights : 'uniform' (défaut) ou 'distance' (les voisins proches comptent plus).\n# metric : 'minkowski' (défaut, euclidien si p=2), 'manhattan' (p=1).\nknn_pipe = make_pipeline(\n    StandardScaler(),\n    KNeighborsClassifier(\n        n_neighbors=5,\n        weights='uniform',\n        metric='minkowski',\n        p=2,\n        n_jobs=-1\n    )\n)\nknn_pipe.fit(X_train, y_train)"
    },
    {
        "id": "knn-2-grid-search",
        "title": "K-Nearest Neighbors (KNN) — 2. Grid Search",
        "description": "\"Dis-moi qui sont tes voisins...\"",
        "level": "beginner",
        "tags": [
            "ml",
            "classification",
            "neighbors",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.model_selection import GridSearchCV\n\nparam_grid = {\n    'kneighborsclassifier__n_neighbors': [3, 5, 7, 9, 11],\n    'kneighborsclassifier__weights': ['uniform', 'distance'],\n    'kneighborsclassifier__p': [1, 2] # 1=Manhattan, 2=Euclidien\n}\n\ngrid = GridSearchCV(\n    knn_pipe,\n    param_grid,\n    cv=5,\n    scoring='accuracy',\n    n_jobs=-1\n)\ngrid.fit(X_train, y_train)\n\nprint(f\"Meilleur K : {grid.best_params_}\")"
    },
    {
        "id": "knn-3-feature-importance-permutation",
        "title": "K-Nearest Neighbors (KNN) — 3. Feature Importance (Permutation)",
        "description": "\"Dis-moi qui sont tes voisins...\"",
        "level": "beginner",
        "tags": [
            "ml",
            "classification",
            "neighbors",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.inspection import permutation_importance\n\nresult = permutation_importance(\n    grid.best_estimator_, X_test, y_test, n_repeats=10, random_state=42\n)\n\n# Voir le snippet SVM pour le code d'affichage complet (Boxplot)"
    },
    {
        "id": "knn-4-shap-kernelexplainer",
        "title": "K-Nearest Neighbors (KNN) — 4. SHAP (KernelExplainer)",
        "description": "\"Dis-moi qui sont tes voisins...\"",
        "level": "beginner",
        "tags": [
            "ml",
            "classification",
            "neighbors",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "import shap\n\n# On utilise un résumé (kmeans) pour le background\nX_summary = shap.kmeans(X_train, 10)\nmodel_knn = grid.best_estimator_.named_steps['kneighborsclassifier']\n\n# Fonction de prédiction proba (attention aux pipelines, il faut passer les données scalées)\n# Ici on simplifie en passant le pipeline entier si compatible, sinon manuellement\nexplainer = shap.KernelExplainer(grid.best_estimator_.predict_proba, X_summary)\n\nshap_values = explainer.shap_values(X_test.iloc[:50]) # Sur un petit échantillon\nshap.summary_plot(shap_values[1], X_test.iloc[:50])"
    },
    {
        "id": "knn-5-probabilites",
        "title": "K-Nearest Neighbors (KNN) — 5. Probabilités",
        "description": "\"Dis-moi qui sont tes voisins...\"",
        "level": "beginner",
        "tags": [
            "ml",
            "classification",
            "neighbors",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "probs = grid.best_estimator_.predict_proba(X_test)\nprobs_classe_1 = probs[:, 1]\n\nprint(\"--- Probabilités KNN (Classe 1) ---\")\nprint(probs_classe_1[:5])"
    },
    {
        "id": "naive_bayes-1-parametres-complets",
        "title": "Naïve Bayes — 1. Paramètres Complets",
        "description": "Probabilités & Théorème de Bayes.",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "probabilistic",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.naive_bayes import GaussianNB, MultinomialNB\nfrom sklearn.preprocessing import PowerTransformer\n\n# GaussianNB n'a pas vraiment d'hyperparamètres majeurs.\n# var_smoothing : Ajoute de la stabilité (valeur minuscule par défaut 1e-9)\nnb_model = GaussianNB(var_smoothing=1e-9)\n\n# Astuce : GaussianNB aime les courbes en cloche.\n# PowerTransformer (Yeo-Johnson) peut aider à normaliser les features \"tordues\".\nfrom sklearn.pipeline import make_pipeline\npipe_nb = make_pipeline(PowerTransformer(), GaussianNB())\n\npipe_nb.fit(X_train, y_train)"
    },
    {
        "id": "naive_bayes-2-grid-search",
        "title": "Naïve Bayes — 2. Grid Search",
        "description": "Probabilités & Théorème de Bayes.",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "probabilistic",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "import numpy as np\nfrom sklearn.model_selection import GridSearchCV\n\n# Exemple pour GaussianNB\nparam_grid = {\n    'gaussiannb__var_smoothing': np.logspace(0, -9, num=10)\n}\n\ngrid = GridSearchCV(pipe_nb, param_grid, cv=5)\ngrid.fit(X_train, y_train)"
    },
    {
        "id": "naive_bayes-3-feature-importance",
        "title": "Naïve Bayes — 3. Feature Importance",
        "description": "Probabilités & Théorème de Bayes.",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "probabilistic",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "# Voir snippet SVM"
    },
    {
        "id": "naive_bayes-4-shap-kernelexplainer",
        "title": "Naïve Bayes — 4. SHAP (KernelExplainer)",
        "description": "Probabilités & Théorème de Bayes.",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "probabilistic",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "import shap\n# KernelExplainer requis.\n# Naive Bayes est très rapide, donc SHAP est raisonnablement rapide aussi."
    },
    {
        "id": "naive_bayes-5-probabilites",
        "title": "Naïve Bayes — 5. Probabilités",
        "description": "Probabilités & Théorème de Bayes.",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "probabilistic",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "probs = pipe_nb.predict_proba(X_test) # ou grid.best_estimator_\nprobs_classe_1 = probs[:, 1]\n\nprint(\"--- Probabilités Naive Bayes (Classe 1) ---\")\nprint(probs_classe_1[:5])"
    },
    {
        "id": "decision_tree-1-parametres-complets",
        "title": "Arbre de Décision — 1. Paramètres Complets",
        "description": "Diviser pour mieux régner.",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "tree",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.tree import DecisionTreeClassifier\nimport pandas as pd\n\n# class_weight='balanced' : Indispensable si vos classes sont déséquilibrées (ex: 90% vs 10%)\n# ccp_alpha : Paramètre de post-élagage (pruning) pour réduire le sur-apprentissage\ntree_full = DecisionTreeClassifier(\n    criterion='gini',           # 'gini' ou 'entropy'\n    splitter='best',            # 'best' pour le meilleur split, 'random' pour de l'aléatoire\n    max_depth=None,             # Profondeur max (None = jusqu'à pureté, attention overfitting)\n    min_samples_split=2,        # Minimum d'échantillons pour diviser un noeud\n    min_samples_leaf=1,         # Minimum d'échantillons dans une feuille (fin de branche)\n    max_features=None,          # Nombre de features à considérer pour un split ('sqrt', 'log2')\n    random_state=42,            # Pour la reproductibilité\n    max_leaf_nodes=None,        # Nombre maximum de feuilles\n    min_impurity_decrease=0.0,  # Seuil de gain d'impureté pour splitter\n    class_weight='balanced',    # Ajuste les poids inversement prop. aux fréquences des classes\n    ccp_alpha=0.0               # Complexité pour le pruning (>= 0.0)\n)\ntree_full.fit(X_train, y_train)"
    },
    {
        "id": "decision_tree-2-grid-search-optimisation",
        "title": "Arbre de Décision — 2. Grid Search (Optimisation)",
        "description": "Diviser pour mieux régner.",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "tree",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.model_selection import GridSearchCV\n\n# Dictionnaire des paramètres à tester\nparam_grid = {\n    'criterion': ['gini', 'entropy'],\n    'max_depth': [5, 10, 20, None],\n    'min_samples_leaf': [1, 5, 10],\n    'class_weight': [None, 'balanced'],\n    'ccp_alpha': [0.0, 0.01, 0.1]\n}\n\n# cv=5 : Stratified K-Fold à 5 volets ( Validation Croisée )\n# scoring='f1_macro' : Métrique à optimiser (ici F1 Score moyen)\ngrid = GridSearchCV(\n    DecisionTreeClassifier(random_state=42), \n    param_grid, \n    cv=5, \n    scoring='f1_macro', \n    n_jobs=-1  # Utilise tous les coeurs du CPU\n)\ngrid.fit(X_train, y_train)\n\nprint(f\"Meilleurs paramètres : {grid.best_params_}\")\nprint(f\"Meilleur score : {grid.best_score_}\")\n\n# Récupérer le meilleur modèle ré-entraîné sur tout le train set\nbest_model = grid.best_estimator_"
    },
    {
        "id": "decision_tree-3-feature-importance-global",
        "title": "Arbre de Décision — 3. Feature Importance (Global)",
        "description": "Diviser pour mieux régner.",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "tree",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "import pandas as pd\nimport matplotlib.pyplot as plt\nimport seaborn as sns\n\n# A. Depuis l'arbre standard (défini à l'étape 1)\n# tree_full.feature_importances_ contient les importances\nimp_standard = pd.Series(\n    tree_full.feature_importances_, \n    index=X.columns\n).sort_values(ascending=False)\n\nprint(\"--- Importance (Arbre Standard) ---\")\nprint(imp_standard.head(5))\n\n# B. Depuis le Grid Search (on accède au meilleur modèle via .best_estimator_)\nbest_model = grid.best_estimator_\nimportances = best_model.feature_importances_\n\n# Création d'une Série Pandas pour manipulation facile\nfeat_imp = pd.Series(importances, index=X.columns).sort_values(ascending=False)\n\nprint(\"\\n--- Importance (Best Model GridSearch) ---\")\nprint(feat_imp.head(10))\n\n# Visualisation (Best Model)\nplt.figure(figsize=(10, 6))\nsns.barplot(x=feat_imp.head(15), y=feat_imp.head(15).index)\nplt.title(\"Importance des Variables (Gini Importance)\")\nplt.show()"
    },
    {
        "id": "decision_tree-4-shap-values-local-global",
        "title": "Arbre de Décision — 4. SHAP Values (Local & Global)",
        "description": "Diviser pour mieux régner.",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "tree",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "import shap\n\n# 1. Initialiser l'explainer (Pour les arbres : TreeExplainer)\n# Accepte: Decision Trees, Random Forests, XGBoost, LightGBM...\nexplainer = shap.TreeExplainer(best_model)\n\n# 2. Calculer les valeurs SHAP (c'est parfois long !)\nshap_values = explainer.shap_values(X_test)\n\n# --- Visualisation 1 : Global (Beeswarm Plot) ---\n# Le graphique le plus riche : montre l'importance ET la direction de l'effet\n# (Note: shap_values[1] car on regarde la classe 1, ex: Fraude/Achat)\nshap.summary_plot(shap_values[1], X_test)\n\n# --- Visualisation 2 : Global (Bar Plot) ---\n# Équivalent \"buxus\" à feature_importances_, mais plus fiable\n# shap.summary_plot(shap_values[1], X_test, plot_type=\"bar\")\n\n# --- Visualisation 3 : Local (Force Plot) ---\n# Expliquer UNE prédiction spécifique (ex: le premier client du test set)\nshap.initjs() # Nécessaire dans un notebook\nshap.force_plot(\n    explainer.expected_value[1], \n    shap_values[1][0,:], \n    X_test.iloc[0,:]\n)"
    },
    {
        "id": "decision_tree-5-visualisation-probabilites",
        "title": "Arbre de Décision — 5. Visualisation & Probabilités",
        "description": "Diviser pour mieux régner.",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "tree",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.tree import plot_tree\nimport matplotlib.pyplot as plt\n\n# 1. Visualiser l'arbre (Top 3 niveaux pour lisibilité)\nplt.figure(figsize=(20, 10))\nplot_tree(\n    best_model, \n    max_depth=3, \n    feature_names=X_test.columns, \n    class_names=['Sain', 'Fraude'], # Adapter selon vos classes\n    filled=True, \n    rounded=True, \n    fontsize=10\n)\nplt.title(\"Arbre de Décision (Top 3 Niveaux)\")\nplt.show()\n\n# 2. Obtenir les Probabilités\n# predict() -> [0, 1, 0...]\n# predict_proba() -> [[0.9, 0.1], [0.2, 0.8]...]\nprobs = best_model.predict_proba(X_test)\n\n# Probabilité d'être classe 1 (ex: Fraude)\nprobs_classe_1 = probs[:, 1]\n\nprint(\"--- Premières Probabilités ---\")\nprint(probs_classe_1[:5])"
    },
    {
        "id": "random_forest-1-parametres-complets",
        "title": "Random Forest — 1. Paramètres Complets",
        "description": "Forêt Aléatoire (Ensemble de Bagging).",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "forest",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.ensemble import RandomForestClassifier\nimport pandas as pd\n\n# n_estimators=100 : Nombre d'arbres (plus = mieux, mais plus lent)\n# bootstrap=True : Chaque arbre voit un échantillon différent (avec remise)\n# oob_score=True : Utilise les données non-vues (Out-Of-Bag) pour valider\nrf_full = RandomForestClassifier(\n    n_estimators=100,        \n    criterion='gini',\n    max_depth=None,          # Laisser pousser les arbres (le bagging gère le sur-apprentissage)\n    min_samples_split=2,\n    min_samples_leaf=1,\n    max_features='sqrt',     # nb features testées par split = racine carrée du total (Standard RF)\n    bootstrap=True,\n    oob_score=True,          # Métrique de validation \"gratuite\" interne\n    n_jobs=-1,               # Paralléliser sur tous les coeurs CPU\n    random_state=42,\n    class_weight='balanced'\n)\nrf_full.fit(X_train, y_train)\n\nprint(f\"OOB Score (Validation Interne) : {rf_full.oob_score_:.4f}\")"
    },
    {
        "id": "random_forest-2-grid-search-optimisation",
        "title": "Random Forest — 2. Grid Search (Optimisation)",
        "description": "Forêt Aléatoire (Ensemble de Bagging).",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "forest",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.model_selection import GridSearchCV\n\n# Pour RF, on tune surtout le nombre d'arbres et leur profondeur\nparam_grid = {\n    'n_estimators': [100, 200],      # Nombre d'arbres\n    'max_depth': [10, 20, None],     # Profondeur max\n    'min_samples_leaf': [1, 2, 4],   # Régularisation des feuilles\n    'max_features': ['sqrt', 'log2'] # Diversité des arbres\n}\n\ngrid = GridSearchCV(\n    RandomForestClassifier(random_state=42, n_jobs=-1),\n    param_grid,\n    cv=3,                   # 3 folds suffisent souvent pour gagner du temps\n    scoring='f1_macro',\n    n_jobs=-1\n)\ngrid.fit(X_train, y_train)\n\nprint(f\"Meilleurs Params : {grid.best_params_}\")\nprint(f\"Meilleur Score : {grid.best_score_}\")\n\nbest_rf = grid.best_estimator_"
    },
    {
        "id": "random_forest-3-feature-importance",
        "title": "Random Forest — 3. Feature Importance",
        "description": "Forêt Aléatoire (Ensemble de Bagging).",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "forest",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "import pandas as pd\nimport matplotlib.pyplot as plt\nimport seaborn as sns\n\n# A. Depuis le modèle complet (Step 1)\nimp_full = pd.Series(rf_full.feature_importances_, index=X.columns).sort_values(ascending=False)\n\n# B. Depuis le meilleur modèle du Grid Search\nimportances = best_rf.feature_importances_\nfeat_imp = pd.Series(importances, index=X.columns).sort_values(ascending=False)\n\nprint(\"--- Top 5 Variables (Best Model) ---\")\nprint(feat_imp.head(5))\n\n# Visualisation\nplt.figure(figsize=(10, 6))\nsns.barplot(x=feat_imp.head(15), y=feat_imp.head(15).index, palette=\"viridis\")\nplt.title(\"Feature Importance (Random Forest - MDI)\")\nplt.show()"
    },
    {
        "id": "random_forest-4-shap-values-attention-temps-calcul",
        "title": "Random Forest — 4. SHAP Values (Attention Temps Calcul)",
        "description": "Forêt Aléatoire (Ensemble de Bagging).",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "forest",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "import shap\n\n# 1. Initialiser l'explainer\n# (Gère automatiquement l'ensemble des arbres via tree_limit ou interne)\nexplainer = shap.TreeExplainer(best_rf)\n\n# 2. Calculer les SHAP Values\n# check_additivity=False : Parfois nécessaire pour les algo approximatifs ou complexes\nshap_values = explainer.shap_values(X_test, check_additivity=False)\n\n# --- Visualisation : Beeswarm ---\n# shap_values[1] pour la classe positive\nshap.summary_plot(shap_values[1], X_test)\n\n# --- Visualisation : Force Plot (Local) ---\nshap.initjs()\nshap.force_plot(\n    explainer.expected_value[1], \n    shap_values[1][0,:], \n    X_test.iloc[0,:]\n)"
    },
    {
        "id": "random_forest-5-probabilites",
        "title": "Random Forest — 5. Probabilités",
        "description": "Forêt Aléatoire (Ensemble de Bagging).",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "forest",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "probs = best_rf.predict_proba(X_test)\nprobs_classe_1 = probs[:, 1]\n\nprint(\"--- Probabilités Random Forest (Classe 1) ---\")\nprint(probs_classe_1[:5])"
    },
    {
        "id": "svm-1-parametres-complets",
        "title": "SVM (Séparateur à Vaste Marge) — 1. Paramètres Complets",
        "description": "Maximiser la marge entre les classes.",
        "level": "advanced",
        "tags": [
            "ml",
            "classification",
            "svm",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.svm import SVC\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\n# C : Régularisation (C petit = Marge large/Plus d'erreurs tolérées, C grand = Marge étroite/Overfitting)\n# kernel : 'linear', 'poly', 'rbf' (Radial Basis Function - le plus courant), 'sigmoid'\n# gamma : Coefficient pour 'rbf'/'poly'. 'scale' (défaut) est souvent bon.\n# probability=True : Nécessaire si vous voulez predict_proba() ou du SHAP précis (mais ralentit)\nsvm_full = make_pipeline(\n    StandardScaler(),\n    SVC(\n        C=1.0, \n        kernel='rbf', \n        gamma='scale', \n        probability=True, \n        random_state=42,\n        class_weight='balanced'\n    )\n)\nsvm_full.fit(X_train, y_train)"
    },
    {
        "id": "svm-2-grid-search",
        "title": "SVM (Séparateur à Vaste Marge) — 2. Grid Search",
        "description": "Maximiser la marge entre les classes.",
        "level": "advanced",
        "tags": [
            "ml",
            "classification",
            "svm",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.model_selection import GridSearchCV\n\n# Note : On tune le SVC à l'intérieur du pipeline (d'où le \"svc__\" préfixe)\nparam_grid = {\n    'svc__C': [0.1, 1, 10, 100],\n    'svc__kernel': ['linear', 'rbf'],\n    'svc__gamma': ['scale', 'auto', 0.1, 0.01]\n}\n\ngrid = GridSearchCV(\n    svm_full, \n    param_grid, \n    cv=3, \n    scoring='f1_macro', \n    n_jobs=-1\n)\ngrid.fit(X_train, y_train)\n\nprint(f\"Meilleurs Params : {grid.best_params_}\")\nbest_svm = grid.best_estimator_"
    },
    {
        "id": "svm-3-feature-importance-permutation",
        "title": "SVM (Séparateur à Vaste Marge) — 3. Feature Importance (Permutation)",
        "description": "Maximiser la marge entre les classes.",
        "level": "advanced",
        "tags": [
            "ml",
            "classification",
            "svm",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.inspection import permutation_importance\nimport matplotlib.pyplot as plt\n\n# Calcul de l'importance par permutation (Modèle agnostique)\n# n_repeats=10 : On mélange 10 fois chaque variable pour être sûr\nperm_importance = permutation_importance(\n    best_svm, X_test, y_test, n_repeats=10, random_state=42\n)\n\n# Organisation des données\nsorted_idx = perm_importance.importances_mean.argsort()\n\nplt.figure(figsize=(10, 6))\nplt.boxplot(\n    perm_importance.importances[sorted_idx].T,\n    vert=False,\n    labels=X_test.columns[sorted_idx]\n)\nplt.title(\"Permutation Importance (Test Set)\")\nplt.show()"
    },
    {
        "id": "svm-4-shap-kernelexplainer",
        "title": "SVM (Séparateur à Vaste Marge) — 4. SHAP (KernelExplainer)",
        "description": "Maximiser la marge entre les classes.",
        "level": "advanced",
        "tags": [
            "ml",
            "classification",
            "svm",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "import shap\n\n# On utilise le modèle interne du pipeline (best_svm.steps[1][1] ou best_svm.named_steps['svc'])\n\nmodel_svc = best_svm.named_steps['svc']\n\n# Le KernelExplainer a besoin de données de référence pour comparer (Background)\n# On prend un résumé (KMeans) ou un échantillon (sample) du train set pour aller plus vite\nX_train_summary = shap.kmeans(X_train, 10) \n\n# Le modèle doit prédire des probabilités (probability=True)\nexplainer = shap.KernelExplainer(model_svc.predict_proba, X_train_summary)\n\n# Calcul (peut être long !)\nshap_values = explainer.shap_values(X_test)\n\n# Visualisation (Classe 1)\nshap.summary_plot(shap_values[1], X_test)"
    },
    {
        "id": "svm-5-probabilites",
        "title": "SVM (Séparateur à Vaste Marge) — 5. Probabilités",
        "description": "Maximiser la marge entre les classes.",
        "level": "advanced",
        "tags": [
            "ml",
            "classification",
            "svm",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "probs = best_svm.predict_proba(X_test)\nprobs_classe_1 = probs[:, 1]\n\nprint(\"--- Probabilités SVM (Classe 1) ---\")\nprint(probs_classe_1[:5])"
    },
    {
        "id": "perceptron-1-parametres-complets",
        "title": "Perceptron — 1. Paramètres Complets",
        "description": "L'ancêtre des réseaux de neurones (Linéaire).",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "linear",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.linear_model import Perceptron\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\n# penalty : 'l2' (Ridge), 'l1' (Lasso), ou 'elasticnet' pour régulariser\n# alpha : force de la régularisation\n# max_iter : nombre de passes sur les données\n# tol : seuil d'arrêt si l'erreur ne diminue plus\nperc_full = make_pipeline(\n    StandardScaler(),\n    Perceptron(\n        penalty='l2',        \n        alpha=0.0001,\n        max_iter=1000,\n        tol=1e-3,\n        random_state=42,\n        class_weight='balanced',\n        eta0=1.0             # Learning rate initial\n    )\n)\nperc_full.fit(X_train, y_train)"
    },
    {
        "id": "perceptron-2-grid-search",
        "title": "Perceptron — 2. Grid Search",
        "description": "L'ancêtre des réseaux de neurones (Linéaire).",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "linear",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.model_selection import GridSearchCV\n\nparam_grid = {\n    'perceptron__penalty': ['l2', 'l1', 'elasticnet', None],\n    'perceptron__alpha': [0.0001, 0.001, 0.01, 0.1],\n    'perceptron__max_iter': [1000, 2000]\n}\n\ngrid = GridSearchCV(\n    perc_full,\n    param_grid,\n    cv=5,\n    scoring='f1_macro',\n    n_jobs=-1\n)\ngrid.fit(X_train, y_train)\n\nprint(f\"Meilleurs Params : {grid.best_params_}\")\nbest_perc = grid.best_estimator_"
    },
    {
        "id": "perceptron-3-feature-importance-poids",
        "title": "Perceptron — 3. Feature Importance (Poids)",
        "description": "L'ancêtre des réseaux de neurones (Linéaire).",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "linear",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "import pandas as pd\nimport matplotlib.pyplot as plt\n\n# Accès au modèle dans le pipeline\nmodel = best_perc.named_steps['perceptron']\n\n# Les coefficients sont dans model.coef_\n# (Pour une classification binaire, coef_ est de forme [1, n_features])\ncoeffs = pd.Series(model.coef_[0], index=X_train.columns)\n\n# Importance = Valeur absolue (magnitude de l'impact)\nimportance = coeffs.abs().sort_values(ascending=False)\n\nprint(importance.head(5))\n\n# Visualisation (avec le signe pour voir la direction)\nplt.figure(figsize=(10, 6))\ncoeffs.sort_values().plot(kind='barh')\nplt.title(\"Poids des Coefficients (Signe = Direction)\")\nplt.show()"
    },
    {
        "id": "perceptron-4-shap-linearexplainer",
        "title": "Perceptron — 4. SHAP (LinearExplainer)",
        "description": "L'ancêtre des réseaux de neurones (Linéaire).",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "linear",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "import shap\n\n# Modèle linéaire + Données Standardisées\nmodel = best_perc.named_steps['perceptron']\nX_test_scaled = best_perc.named_steps['standardscaler'].transform(X_test)\n\n# LinearExplainer est optimisé pour ces modèles\nexplainer = shap.LinearExplainer(model, X_train_scaled) # X_train_scaled si possible pour background\n\nshap_values = explainer.shap_values(X_test_scaled)\n\n# Beeswarm\nshap.summary_plot(shap_values, X_test_scaled, feature_names=X_test.columns)"
    },
    {
        "id": "perceptron-5-probabilites-note",
        "title": "Perceptron — 5. Probabilités (Note)",
        "description": "L'ancêtre des réseaux de neurones (Linéaire).",
        "level": "intermediate",
        "tags": [
            "ml",
            "classification",
            "linear",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "# Pas de predict_proba() sur Perceptron standard sauf si calibré\n# On regarde la distance signée (plus c'est grand, plus c'est confiant)\nscores = best_perc.decision_function(X_test)\n\nprint(\"--- Scores de Décision (Distance) ---\")\nprint(scores[:5])"
    },
    {
        "id": "xgboost-1-parametres-complets",
        "title": "XGBoost (Gradient Boosting) — 1. Paramètres Complets",
        "description": "La star des compétitions Kaggle.",
        "level": "advanced",
        "tags": [
            "ml",
            "classification",
            "boosting",
            "xgboost"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from xgboost import XGBClassifier\nimport pandas as pd\n\n# n_estimators : Nombre de boosts (arbres)\n# learning_rate (eta) : Réduit l'impact de chaque arbre (éviter overfitting)\n# max_depth : Profondeur des arbres (souvent faible pour le boosting, ex: 3-6)\n# subsample : % de lignes utilisées pour chaque arbre\n# colsample_bytree : % de colonnes utilisées pour chaque arbre\n# scale_pos_weight : Pour gérer le déséquilibre de classes (sum(neg) / sum(pos))\nxgb_full = XGBClassifier(\n    n_estimators=1000,\n    learning_rate=0.05,\n    max_depth=5,\n    subsample=0.8,\n    colsample_bytree=0.8,\n    gamma=0,                # Réduction min de perte pour partitionner\n    reg_alpha=0,            # Régularisation L1\n    reg_lambda=1,           # Régularisation L2\n    objective='binary:logistic',\n    eval_metric='logloss',\n    early_stopping_rounds=50, # Arrête si le score validation ne monte plus\n    n_jobs=-1,\n    random_state=42,\n    scale_pos_weight=1      # Augmenter si classe 1 minoritaire\n)\n\n# Important : XGBoost a besoin d'un set de validation pour l'early_stopping\nxgb_full.fit(\n    X_train, y_train, \n    eval_set=[(X_test, y_test)], \n    verbose=False\n)"
    },
    {
        "id": "xgboost-2-grid-search-optimisation",
        "title": "XGBoost (Gradient Boosting) — 2. Grid Search (Optimisation)",
        "description": "La star des compétitions Kaggle.",
        "level": "advanced",
        "tags": [
            "ml",
            "classification",
            "boosting",
            "xgboost"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.model_selection import GridSearchCV\n\n# Paramètres à tuner en priorité\nparam_grid = {\n    'n_estimators': [100, 500],\n    'learning_rate': [0.01, 0.1],\n    'max_depth': [3, 5, 7],\n    'subsample': [0.8, 1.0],\n    'colsample_bytree': [0.8, 1.0]\n}\n\n# Note : On désactive early_stopping_rounds ici pour simplifier scikit-learn grid search\n# ou on le passe dans fit_params si nécessaire via le pipeline\nxgb_grid = GridSearchCV(\n    XGBClassifier(random_state=42, n_jobs=-1, use_label_encoder=False, eval_metric='logloss'),\n    param_grid,\n    cv=3,\n    scoring='f1_macro',\n    n_jobs=-1\n)\nxgb_grid.fit(X_train, y_train)\n\nprint(f\"Meilleurs Params : {xgb_grid.best_params_}\")\nbest_xgb = xgb_grid.best_estimator_"
    },
    {
        "id": "xgboost-3-feature-importance",
        "title": "XGBoost (Gradient Boosting) — 3. Feature Importance",
        "description": "La star des compétitions Kaggle.",
        "level": "advanced",
        "tags": [
            "ml",
            "classification",
            "boosting",
            "xgboost"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "import xgboost as xgb\nimport matplotlib.pyplot as plt\n\n# A. Via l'API Plotting de XGBoost (Très pratique)\n# importance_type='gain' (qualité) ou 'weight' (fréquence)\nxgb.plot_importance(best_xgb, importance_type='gain', max_num_features=10, height=0.5)\nplt.title(\"XGBoost Feature Importance (Gain)\")\nplt.show()\n\n# B. Via Pandas\nimp_gain = best_xgb.get_booster().get_score(importance_type='gain')\ndf_imp = pd.Series(imp_gain).sort_values(ascending=False)\nprint(df_imp.head(5))"
    },
    {
        "id": "xgboost-4-shap-values",
        "title": "XGBoost (Gradient Boosting) — 4. SHAP Values",
        "description": "La star des compétitions Kaggle.",
        "level": "advanced",
        "tags": [
            "ml",
            "classification",
            "boosting",
            "xgboost"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "import shap\n\n# 1. Explainer\nexplainer = shap.TreeExplainer(best_xgb)\n\n# 2. SHAP Values\nshap_values = explainer.shap_values(X_test)\n\n# 3. Visualisation\n# Summary Plot\nshap.summary_plot(shap_values, X_test)"
    },
    {
        "id": "xgboost-5-visualisation-probabilites",
        "title": "XGBoost (Gradient Boosting) — 5. Visualisation & Probabilités",
        "description": "La star des compétitions Kaggle.",
        "level": "advanced",
        "tags": [
            "ml",
            "classification",
            "boosting",
            "xgboost"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "import xgboost as xgb\nimport matplotlib.pyplot as plt\n\n# 1. Visualiser le premier arbre du boosting\n# num_trees=0 (Le premier arbre), 1, 2...\nplt.figure(figsize=(20, 10))\nxgb.plot_tree(best_xgb, num_trees=0, rankdir='LR') # LR = Left-Right\nplt.title(\"Premier Arbre du XGBoost\")\nplt.show()\n\n# 2. Probabilités\nprobs = best_xgb.predict_proba(X_test)\nprobs_classe_1 = probs[:, 1]\n\nprint(\"--- Score de Confiance (Probabilités) ---\")\nprint(probs_classe_1[:5])"
    },
    {
        "id": "lightgbm-1-parametres-differences",
        "title": "LightGBM (Microsoft) — 1. Paramètres & Différences",
        "description": "Plus rapide et léger que XGBoost.",
        "level": "advanced",
        "tags": [
            "ml",
            "classification",
            "boosting",
            "lightgbm"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from lightgbm import LGBMClassifier\nimport pandas as pd\n\n# num_leaves : Paramètre PRINCIPAL (contrôle la complexité). ~ 2^max_depth.\n# max_depth : À limiter pour éviter l'overfitting (-1 = illimité).\n# learning_rate : Comme XGBoost.\n# min_child_samples : Minimum de data dans une feuille (pour éviter d'isoler des points uniques).\nlgbm = LGBMClassifier(\n    num_leaves=31,          # Standard par défaut\n    max_depth=-1,\n    learning_rate=0.05,\n    n_estimators=1000,\n    subsample=0.8,          # = bagging_fraction\n    colsample_bytree=0.8,   # = feature_fraction\n    random_state=42,\n    n_jobs=-1,\n    class_weight='balanced'\n)\n\n# Note: early_stopping_rounds est géré différemment selon version sklearn API\nlgbm.fit(\n    X_train, y_train,\n    eval_set=[(X_test, y_test)],\n    eval_metric='logloss'\n)"
    },
    {
        "id": "lightgbm-2-grid-search",
        "title": "LightGBM (Microsoft) — 2. Grid Search",
        "description": "Plus rapide et léger que XGBoost.",
        "level": "advanced",
        "tags": [
            "ml",
            "classification",
            "boosting",
            "lightgbm"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "from sklearn.model_selection import GridSearchCV\n\n# LightGBM est très sensible à num_leaves et min_child_samples\nparam_grid = {\n    'num_leaves': [20, 31, 50],\n    'max_depth': [-1, 10, 20],\n    'learning_rate': [0.01, 0.05, 0.1],\n    'min_child_samples': [20, 50]\n}\n\ngrid = GridSearchCV(\n    LGBMClassifier(random_state=42, n_jobs=-1),\n    param_grid,\n    cv=3,\n    scoring='f1_macro'\n)\ngrid.fit(X_train, y_train)\n\nprint(f\"Meilleurs Params : {grid.best_params_}\")\nbest_lgbm = grid.best_estimator_"
    },
    {
        "id": "lightgbm-3-feature-importance-split-vs-gain",
        "title": "LightGBM (Microsoft) — 3. Feature Importance (Split vs Gain)",
        "description": "Plus rapide et léger que XGBoost.",
        "level": "advanced",
        "tags": [
            "ml",
            "classification",
            "boosting",
            "lightgbm"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "import lightgbm as lgb\nimport matplotlib.pyplot as plt\n\n# Plot importance (par défaut split)\nlgb.plot_importance(best_lgbm, importance_type='split', title='Feature Importance (Split)', max_num_features=10)\nplt.show()\n\n# Plot importance (Gain)\nlgb.plot_importance(best_lgbm, importance_type='gain', title='Feature Importance (Gain)', max_num_features=10)\nplt.show()"
    },
    {
        "id": "lightgbm-4-shap-treeexplainer",
        "title": "LightGBM (Microsoft) — 4. SHAP (TreeExplainer)",
        "description": "Plus rapide et léger que XGBoost.",
        "level": "advanced",
        "tags": [
            "ml",
            "classification",
            "boosting",
            "lightgbm"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "import shap\n\nexplainer = shap.TreeExplainer(best_lgbm)\nshap_values = explainer.shap_values(X_test)\n\n# Attention : Pour la classification binaire, shap_values peut être une liste [class0, class1]\n# ou un tableau unique selon la version. Vérifiez la shape.\nif isinstance(shap_values, list):\n    vals = shap_values[1]\nelse:\n    vals = shap_values\n\nshap.summary_plot(vals, X_test)"
    },
    {
        "id": "lightgbm-5-probabilites",
        "title": "LightGBM (Microsoft) — 5. Probabilités",
        "description": "Plus rapide et léger que XGBoost.",
        "level": "advanced",
        "tags": [
            "ml",
            "classification",
            "boosting",
            "lightgbm"
        ],
        "theme": "Modélisation & AI",
        "category": "2. Classification Supervisée",
        "code": "probs = best_lgbm.predict_proba(X_test)\nprobs_classe_1 = probs[:, 1]\n\nprint(\"--- Probabilités LightGBM (Classe 1) ---\")\nprint(probs_classe_1[:5])"
    },
    {
        "id": "kmeans-1-parametres-algo",
        "title": "K-Means (K-Moyennes) — 1. Paramètres & Algo",
        "description": "Partitionnement itératif (Centroids).",
        "level": "advanced",
        "tags": [
            "ml",
            "clustering",
            "kmeans",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "3. Classification Non Supervisée",
        "code": "from sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\n\n# StandardScaler est vital pour les distances euclidiennes\nscaler = StandardScaler()\nX_scaled = scaler.fit_transform(X)\n\n# n_init='auto' (ou 10) : Lance l'algo 10 fois et garde le meilleur résultat\nkmeans = KMeans(\n    n_clusters=3, \n    init='k-means++', \n    n_init=10, \n    random_state=42\n)\nkmeans.fit(X_scaled)\n\n# Les labels (0, 1, 2...) pour chaque point\nlabels = kmeans.labels_\n# Les coordonnées des centres\ncenters = kmeans.cluster_centers_"
    },
    {
        "id": "kmeans-2-trouver-k-elbow",
        "title": "K-Means (K-Moyennes) — 2. Trouver K (Elbow)",
        "description": "Partitionnement itératif (Centroids).",
        "level": "advanced",
        "tags": [
            "ml",
            "clustering",
            "kmeans",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "3. Classification Non Supervisée",
        "code": "import matplotlib.pyplot as plt\n\ninertias = []\nK_range = range(1, 10)\n\nfor k in K_range:\n    model = KMeans(n_clusters=k, n_init=10, random_state=42)\n    model.fit(X_scaled)\n    inertias.append(model.inertia_)\n\nplt.figure(figsize=(8, 5))\nplt.plot(K_range, inertias, 'bo-')\nplt.xlabel('Nombre de Clusters K')\nplt.ylabel('Inertie (Distances au carré)')\nplt.title('Méthode du Coude (Elbow Method)')\nplt.show()"
    },
    {
        "id": "kmeans-3-silhouette-score",
        "title": "K-Means (K-Moyennes) — 3. Silhouette Score",
        "description": "Partitionnement itératif (Centroids).",
        "level": "advanced",
        "tags": [
            "ml",
            "clustering",
            "kmeans",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "3. Classification Non Supervisée",
        "code": "from sklearn.metrics import silhouette_score\n\n# On calcule le score pour le K choisi (ex: 3)\nscore = silhouette_score(X_scaled, kmeans.labels_)\nprint(f\"Silhouette Score (K=3) : {score:.3f}\")"
    },
    {
        "id": "kmeans-4-visualisation",
        "title": "K-Means (K-Moyennes) — 4. Visualisation",
        "description": "Partitionnement itératif (Centroids).",
        "level": "advanced",
        "tags": [
            "ml",
            "clustering",
            "kmeans",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "3. Classification Non Supervisée",
        "code": "import seaborn as sns\n\n# On projette en 2D (si on a plus de 2 features, faire une PCA avant est mieux)\n# Ici on suppose X a 2 colonnes pour l'exemple simple\nX_df = pd.DataFrame(X_scaled, columns=['F1', 'F2'])\nX_df['Cluster'] = kmeans.labels_\n\nplt.figure(figsize=(10, 6))\nsns.scatterplot(data=X_df, x='F1', y='F2', hue='Cluster', palette='viridis')\n# Afficher les centres\nplt.scatter(centers[:, 0], centers[:, 1], c='red', s=200, marker='X', label='Centroids')\nplt.legend()\nplt.title(\"Visualisation K-Means\")\nplt.show()"
    },
    {
        "id": "cah-1-parametres-linkage",
        "title": "Classification Hiérarchique (CAH) — 1. Paramètres & Linkage",
        "description": "Arbre de regroupement (Dendrogramme).",
        "level": "advanced",
        "tags": [
            "ml",
            "clustering",
            "hierarchical",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "3. Classification Non Supervisée",
        "code": "from sklearn.cluster import AgglomerativeClustering\n\n# affinity='euclidean' (ou 'manhattan', 'cosine' si linkage!='ward')\ncah = AgglomerativeClustering(\n    n_clusters=3, \n    metric='euclidean', # Remplace 'affinity' dans les versions récentes\n    linkage='ward'\n)\nlabels = cah.fit_predict(X_scaled)"
    },
    {
        "id": "cah-2-dendrogramme",
        "title": "Classification Hiérarchique (CAH) — 2. Dendrogramme",
        "description": "Arbre de regroupement (Dendrogramme).",
        "level": "advanced",
        "tags": [
            "ml",
            "clustering",
            "hierarchical",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "3. Classification Non Supervisée",
        "code": "import scipy.cluster.hierarchy as sch\nimport matplotlib.pyplot as plt\n\nplt.figure(figsize=(12, 6))\n# 'ward' minimise la variance intra-cluster\ndendrogram = sch.dendrogram(sch.linkage(X_scaled, method='ward'))\nplt.title('Dendrogramme')\nplt.xlabel('Points')\nplt.ylabel('Distance euclidienne')\nplt.axhline(y=10, color='r', linestyle='--') # Exemple de ligne de coupe\nplt.show()"
    },
    {
        "id": "cah-3-clusters-vs-kmeans",
        "title": "Classification Hiérarchique (CAH) — 3. Clusters vs KMeans",
        "description": "Arbre de regroupement (Dendrogramme).",
        "level": "advanced",
        "tags": [
            "ml",
            "clustering",
            "hierarchical",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "3. Classification Non Supervisée",
        "code": "# Pas de code spécifique, cf visualisation précédente"
    },
    {
        "id": "dbscan-1-parametres-algo",
        "title": "DBSCAN (Densité) — 1. Paramètres & Algo",
        "description": "Idéal pour le bruit et les formes complexes.",
        "level": "advanced",
        "tags": [
            "ml",
            "clustering",
            "dbscan",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "3. Classification Non Supervisée",
        "code": "from sklearn.cluster import DBSCAN\nfrom sklearn.neighbors import NearestNeighbors\nimport matplotlib.pyplot as plt\n\n# eps est CRITIQUE. S'il est mal choisi -> Tout en bruit (-1) ou 1 seul cluster.\n# min_samples : Souvent 2 * nb_features\ndb = DBSCAN(eps=0.5, min_samples=5)\n\n# Adapter aux données scalées !\nlabels = db.fit_predict(X_scaled)\n\n# Compter les clusters (le bruit est -1)\nn_clusters = len(set(labels)) - (1 if -1 in labels else 0)\nn_noise = list(labels).count(-1)\n\nprint(f\"Clusters: {n_clusters}, Bruit: {n_noise}\")"
    },
    {
        "id": "dbscan-2-trouver-epsilon-k-dist",
        "title": "DBSCAN (Densité) — 2. Trouver Epsilon (K-Dist)",
        "description": "Idéal pour le bruit et les formes complexes.",
        "level": "advanced",
        "tags": [
            "ml",
            "clustering",
            "dbscan",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "3. Classification Non Supervisée",
        "code": "import numpy as np\n\n# On prend k = min_samples\nneighbors = NearestNeighbors(n_neighbors=5)\nneighbors_fit = neighbors.fit(X_scaled)\ndistances, indices = neighbors_fit.kneighbors(X_scaled)\n\n# On trie les distances (colonne des 5èmes voisins)\ndistances = np.sort(distances[:, 4], axis=0)\n\nplt.figure(figsize=(10, 5))\nplt.plot(distances)\nplt.title(\"K-Distance Graph (Chercher le coude pour eps)\")\nplt.xlabel(\"Points triés par distance\")\nplt.ylabel(\"Epsilon (Distance au 5ème voisin)\")\nplt.grid()\nplt.show()"
    },
    {
        "id": "dbscan-3-visualisation",
        "title": "DBSCAN (Densité) — 3. Visualisation",
        "description": "Idéal pour le bruit et les formes complexes.",
        "level": "advanced",
        "tags": [
            "ml",
            "clustering",
            "dbscan",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "3. Classification Non Supervisée",
        "code": "import seaborn as sns\n\n# On visualise (le bruit est souvent en couleur distincte ou noir)\nX_df = pd.DataFrame(X_scaled, columns=['F1', 'F2'])\nX_df['Cluster'] = labels\n\nplt.figure(figsize=(10, 6))\n# Palette qualitative + couleur sombre pour -1 si possible\nsns.scatterplot(data=X_df, x='F1', y='F2', hue='Cluster', palette='tab10', style=(labels == -1))\nplt.title(f\"DBSCAN : {n_clusters} Clusters + Bruit\")\nplt.show()"
    },
    {
        "id": "kohonen-1-parametres-concept",
        "title": "Réseau de Kohonen (SOM) — 1. Paramètres & Concept",
        "description": "Carte Auto-Organisatrice (MiniSom).",
        "level": "expert",
        "tags": [
            "ml",
            "clustering",
            "som",
            "neural-network"
        ],
        "theme": "Modélisation & AI",
        "category": "3. Classification Non Supervisée",
        "code": "# pip install minisom\nfrom minisom import MiniSom\n\n# Grille de 10x10 neurones\n# input_len = nombre de features (colonnes) de X\nsom = MiniSom(x=10, y=10, input_len=X.shape[1], sigma=1.0, learning_rate=0.5)\n\n# Initialisation aléatoire\nsom.random_weights_init(X_scaled)\n\n# Entraînement (1000 itérations)\nprint(\"Training...\")\nsom.train_random(X_scaled, 1000)"
    },
    {
        "id": "kohonen-2-visualisation-u-matrix",
        "title": "Réseau de Kohonen (SOM) — 2. Visualisation (U-Matrix)",
        "description": "Carte Auto-Organisatrice (MiniSom).",
        "level": "expert",
        "tags": [
            "ml",
            "clustering",
            "som",
            "neural-network"
        ],
        "theme": "Modélisation & AI",
        "category": "3. Classification Non Supervisée",
        "code": "from pylab import bone, pcolor, colorbar, plot, show\n\nplt.figure(figsize=(10, 10))\nbone() # Fond blanc/gris\npcolor(som.distance_map().T) # U-Matrix transposée\ncolorbar() # Légende des distances\n\n# On peut ajouter les points par dessus pour voir où ils tombent\n# markers = ['o', 's'], colors = ['r', 'g'] (si on a des labels y pour vérifier)\nplt.title('Self-Organizing Map (U-Matrix)')\nshow()"
    },
    {
        "id": "kohonen-3-winning-node",
        "title": "Réseau de Kohonen (SOM) — 3. Winning Node",
        "description": "Carte Auto-Organisatrice (MiniSom).",
        "level": "expert",
        "tags": [
            "ml",
            "clustering",
            "som",
            "neural-network"
        ],
        "theme": "Modélisation & AI",
        "category": "3. Classification Non Supervisée",
        "code": "# Trouver les coordonnées du neurone gagnant pour la première donnée\nw_x, w_y = som.winner(X_scaled[0])\nprint(f\"La donnée 0 est mappée sur le neurone : ({w_x}, {w_y})\")"
    },
    {
        "id": "metrics",
        "title": "Métriques de Base",
        "description": "Classification Report et Erreurs.",
        "level": "advanced",
        "tags": [
            "ml",
            "metrics",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "5. Évaluation & Interprétabilité",
        "code": "from sklearn.metrics import classification_report, mean_squared_error, r2_score\n\n# --- Pour la Classification ---\n# Affiche Précision, Rappel, F1-Score pour chaque classe\nprint(classification_report(y_test, predictions))\n\n# --- Pour la Régression ---\nrmse = mean_squared_error(y_test, predictions, squared=False)\nr2 = r2_score(y_test, predictions)\n\nprint(f\"RMSE: {rmse}\") # Erreur moyenne (dans l'unité de la cible)\nprint(f\"R2: {r2}\")     # Qualité de l'ajustement (proche de 1 = parfait)"
    },
    {
        "id": "confusion_matrix-1-comprendre-la-matrice",
        "title": "Matrice de Confusion — 1. Comprendre la Matrice",
        "description": "Visualiser les erreurs (TP et FP).",
        "level": "advanced",
        "tags": [
            "ml",
            "metrics",
            "viz",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "5. Évaluation & Interprétabilité",
        "code": "from sklearn.metrics import ConfusionMatrixDisplay\nimport matplotlib.pyplot as plt\n\n# Affiche la matrice de confusion\n# Permet de voir où le modèle se trompe (Faux Positifs vs Faux Négatifs)\nConfusionMatrixDisplay.from_estimator(model, X_test, y_test, cmap='Blues')\nplt.title(\"Matrice de Confusion\")\nplt.show()"
    },
    {
        "id": "roc_curve-1-concept-tpr-vs-fpr",
        "title": "Courbe ROC & AUC — 1. Concept : TPR vs FPR",
        "description": "Comprendre la performance binaire.",
        "level": "advanced",
        "tags": [
            "ml",
            "metrics",
            "viz",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "5. Évaluation & Interprétabilité",
        "code": "from sklearn.metrics import RocCurveDisplay\nimport matplotlib.pyplot as plt\n\n# Affiche la courbe ROC\n# Le modèle doit passer par .decision_function() ou .predict_proba()\nRocCurveDisplay.from_estimator(model, X_test, y_test)\n\n# La ligne rouge représente le hasard (AUC = 0.5)\nplt.plot([0, 1], [0, 1], 'r--', label='Hasard (Pile ou Face)')\nplt.title(\"Courbe ROC : Plus c'est bombé, mieux c'est !\")\nplt.legend()\nplt.show()"
    },
    {
        "id": "roc_curve-2-interpretation-auc",
        "title": "Courbe ROC & AUC — 2. Interprétation AUC",
        "description": "Comprendre la performance binaire.",
        "level": "advanced",
        "tags": [
            "ml",
            "metrics",
            "viz",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "5. Évaluation & Interprétabilité",
        "code": "from sklearn.metrics import roc_auc_score\n\n# Calcul du score brut\n# Attention : on passe les PROBABILITÉS (colonne 1), pas les classes (0/1)\ny_prob = model.predict_proba(X_test)[:, 1]\n\nauc = roc_auc_score(y_test, y_prob)\nprint(f\"Score AUC : {auc:.3f}\")\n\nif auc > 0.9:\n    print(\"Excellent modèle (ou fuite de données ?)\")\nelif auc > 0.7:\n    print(\"Bon modèle.\")\nelse:\n    print(\"Modèle peu performant.\")"
    },
    {
        "id": "feature_importance",
        "title": "Importance des Variables",
        "description": "Type : Arbres (Random Forest, XGBoost...)\n                            Visuel : Quelles variables pèsent le plus ?",
        "level": "advanced",
        "tags": [
            "ml",
            "metrics",
            "viz",
            "sklearn"
        ],
        "theme": "Modélisation & AI",
        "category": "5. Évaluation & Interprétabilité",
        "code": "import seaborn as sns\nimport pandas as pd\n\n# Récupérer l'importance des features\nimportances = model.feature_importances_\nfeature_names = X.columns\n\n# Créer un DataFrame pour le plot\ndf_imp = pd.DataFrame({'feature': feature_names, 'importance': importances})\ndf_imp = df_imp.sort_values('importance', ascending=False)\n\n# Afficher le Barplot\nplt.figure(figsize=(10, 6))\nsns.barplot(data=df_imp, x='importance', y='feature')\nplt.title(\"Importance des Variables (Feature Importance)\")\nplt.show()"
    },
    {
        "id": "regression_metrics_details-2-code-scikit-learn",
        "title": "Métriques de Régression — 2. Code Scikit-Learn",
        "description": "MAE, MSE, RMSE, R2.",
        "level": "advanced",
        "tags": [
            "ml",
            "metrics",
            "regression"
        ],
        "theme": "Modélisation & AI",
        "category": "5. Évaluation & Interprétabilité",
        "code": "from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score\nimport numpy as np\n\n# Exemple de calcul\ny_true = [100, 200, 300]\ny_pred = [110, 190, 320]\n\nmae = mean_absolute_error(y_true, y_pred)\nmse = mean_squared_error(y_true, y_pred)\nrmse = np.sqrt(mse) # ou squared=False dans les versions récentes de sklearn\nr2 = r2_score(y_true, y_pred)\n\nprint(f\"MAE  : {mae:.2f}\")\nprint(f\"RMSE : {rmse:.2f}\")\nprint(f\"R2   : {r2:.4f}\")"
    },
    {
        "id": "bias_variance-2-learning-curve",
        "title": "Biais vs Variance — 2. Learning Curve",
        "description": "Le compromis fondamental du ML.",
        "level": "expert",
        "tags": [
            "ml",
            "theory",
            "bias-variance"
        ],
        "theme": "Modélisation & AI",
        "category": "5. Évaluation & Interprétabilité",
        "code": "import numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.model_selection import learning_curve\nfrom sklearn.tree import DecisionTreeClassifier\n\n# Visualiser la courbe d'apprentissage (Learning Curve)\n# Permet de diagnostiquer Biais vs Variance\n# (Note: X et y doivent être définis)\ntrain_sizes, train_scores, test_scores = learning_curve(\n    DecisionTreeClassifier(max_depth=5), # Essayer max_depth=1 (Biais) vs 20 (Variance)\n    X, y, \n    cv=5, \n    scoring='accuracy',\n    n_jobs=-1,\n    train_sizes=np.linspace(0.1, 1.0, 5)\n)\n\n# Moyennes et écarts-types\ntrain_mean = np.mean(train_scores, axis=1)\ntest_mean = np.mean(test_scores, axis=1)\n\nplt.figure(figsize=(8, 5))\nplt.plot(train_sizes, train_mean, 'o-', color=\"r\", label=\"Score Train\")\nplt.plot(train_sizes, test_mean, 'o-', color=\"g\", label=\"Score Validation\")\nplt.title(\"Courbe d'Apprentissage (Learning Curve)\")\nplt.xlabel(\"Taille du Dataset\")\nplt.ylabel(\"Accuracy\")\nplt.legend(loc=\"best\")\nplt.grid()\nplt.show()"
    },
    {
        "id": "ols_formula",
        "title": "OLS (Formule)",
        "description": "Syntaxe style R (plus simple).",
        "level": "intermediate",
        "tags": [
            "ml",
            "regression",
            "statsmodels"
        ],
        "theme": "Modélisation & AI",
        "category": "6. Régression (OLS)",
        "code": "import statsmodels.api as sm\nimport statsmodels.formula.api as smf\n\n# Fit du modèle (y ~ x1 + x2)\nmodel = smf.ols('ventes ~ pub_tv + pub_radio', data=df).fit()\n\n# Résumé complet (R-squared, p-values...)\nprint(model.summary())"
    },
    {
        "id": "ols_arrays",
        "title": "OLS (Arrays)",
        "description": "Avec X et y (comme Scikit-Learn).",
        "level": "intermediate",
        "tags": [
            "ml",
            "regression",
            "statsmodels"
        ],
        "theme": "Modélisation & AI",
        "category": "6. Régression (OLS)",
        "code": "# Il faut ajouter une constante (intercept) manuellement !\nX = sm.add_constant(X)\n\nmodel = sm.OLS(y, X).fit()\nprint(model.summary())"
    },
    {
        "id": "sequential",
        "title": "L'Architecture (Sequential)",
        "description": "Empiler des couches comme des Lego.",
        "level": "advanced",
        "tags": [
            "dl",
            "keras",
            "model",
            "tensorflow"
        ],
        "theme": "Modélisation & AI",
        "category": "7. TensorFlow",
        "code": "import tensorflow as tf\nfrom tensorflow.keras import layers, models\n\n# Création d'un modèle vide\nmodel = models.Sequential()\n\n# Ajout de couches (Layers)\n# Dense = Couche entièrement connectée (chaque neurone est relié à tous les précédents)\nmodel.add(layers.Dense(64, activation='relu', input_shape=(10,))) # 10 features en entrée\nmodel.add(layers.Dense(32, activation='relu'))\nmodel.add(layers.Dense(1, activation='linear')) # Sortie (1 valeur pour une régression)"
    },
    {
        "id": "compile",
        "title": "Compilation",
        "description": "Définir comment le modèle apprend.",
        "level": "advanced",
        "tags": [
            "dl",
            "keras",
            "compile",
            "tensorflow"
        ],
        "theme": "Modélisation & AI",
        "category": "7. TensorFlow",
        "code": "model.compile(\n    optimizer='adam',      # L'algorithme d'optimisation (Adam est le standard actuel)\n    loss='mse',            # La fonction de perte (MSE pour régression, Crossentropy pour classification)\n    metrics=['mae']        # Métriques à suivre (Mean Absolute Error)\n)"
    },
    {
        "id": "fit",
        "title": "Entraîner le modèle (Fit)",
        "description": "Epochs et Batch Size.",
        "level": "advanced",
        "tags": [
            "dl",
            "keras",
            "training",
            "tensorflow"
        ],
        "theme": "Modélisation & AI",
        "category": "7. TensorFlow",
        "code": "history = model.fit(\n    X_train, y_train,\n    epochs=50,             # Nombre de fois que le modèle voit TOUTES les données\n    batch_size=32,         # Nombre d'exemples traités avant de mettre à jour les poids\n    validation_split=0.2,  # 20% des données gardées pour valider pendant l'entraînement\n    verbose=1\n)"
    },
    {
        "id": "overfitting",
        "title": "Éviter le Sur-apprentissage",
        "description": "Early Stopping et Dropout.",
        "level": "advanced",
        "tags": [
            "dl",
            "keras",
            "regularization",
            "tensorflow"
        ],
        "theme": "Modélisation & AI",
        "category": "7. TensorFlow",
        "code": "from tensorflow.keras.callbacks import EarlyStopping\n\n# Arrêter si la validation ne s'améliore plus après 5 epochs\nearly_stop = EarlyStopping(monitor='val_loss', patience=5)\n\nmodel.fit(\n    X_train, y_train,\n    epochs=100,\n    callbacks=[early_stop]\n)"
    },
    {
        "id": "full_regression",
        "title": "Régression (Prix Immo)",
        "description": "Prédire une valeur continue.",
        "level": "advanced",
        "tags": [
            "dl",
            "keras",
            "regression",
            "tensorflow"
        ],
        "theme": "Modélisation & AI",
        "category": "7. TensorFlow",
        "code": "import tensorflow as tf\nfrom tensorflow.keras import layers, models\n\n# 1. Architecture\nmodel = models.Sequential([\n    layers.Dense(64, activation='relu', input_shape=(X_train.shape[1],)),\n    layers.Dense(32, activation='relu'),\n    layers.Dense(1) # Pas d'activation pour une régression (ou linear)\n])\n\n# 2. Compilation\nmodel.compile(optimizer='adam', loss='mse', metrics=['mae'])\n\n# 3. Entraînement\nhistory = model.fit(X_train, y_train, epochs=50, validation_split=0.2)\n\n# 4. Prédiction\npredictions = model.predict(X_test)"
    },
    {
        "id": "torch_tensors",
        "title": "Tenseurs & GPU",
        "description": "Création et déplacement sur GPU.",
        "level": "advanced",
        "tags": [
            "dl",
            "pytorch",
            "tensors",
            "gpu"
        ],
        "theme": "Modélisation & AI",
        "category": "8. PyTorch",
        "code": "import torch\n\n# 1. Création\nx = torch.tensor([[1, 2], [3, 4]])\ny = torch.rand(2, 2) # Aléatoire\n\n# 2. Opérations (Comme Numpy)\nz = x + y\nprint(z)\n\n# 3. GPU (CUDA)\nif torch.cuda.is_available():\n    device = torch.device(\"cuda\")\n    x_gpu = x.to(device) # Déplacer vers le GPU\n    print(\"Sur GPU !\")"
    },
    {
        "id": "torch_autograd",
        "title": "Autograd (Gradients)",
        "description": "Différentiation automatique.",
        "level": "advanced",
        "tags": [
            "dl",
            "pytorch",
            "autograd"
        ],
        "theme": "Modélisation & AI",
        "category": "8. PyTorch",
        "code": "# requires_grad=True : PyTorch va suivre toutes les opérations sur ce tenseur\nw = torch.tensor([1.0], requires_grad=True)\nb = torch.tensor([2.0], requires_grad=True)\nx = torch.tensor([3.0])\n\n# Forward pass\ny = w * x + b\n\n# Backward pass (Calcul des gradients)\ny.backward()\n\n# Gradients (dy/dw = x = 3)\nprint(w.grad) # tensor([3.])"
    },
    {
        "id": "torch_model",
        "title": "Modèle (nn.Module)",
        "description": "Définir une architecture.",
        "level": "advanced",
        "tags": [
            "dl",
            "pytorch",
            "model",
            "class"
        ],
        "theme": "Modélisation & AI",
        "category": "8. PyTorch",
        "code": "import torch.nn as nn\n\nclass SimpleNet(nn.Module):\n    def __init__(self):\n        super().__init__()\n        # Définition des couches\n        self.fc1 = nn.Linear(10, 5) # 10 entrées -> 5 cachés\n        self.relu = nn.ReLU()\n        self.fc2 = nn.Linear(5, 1)  # 5 cachés -> 1 sortie\n\n    def forward(self, x):\n        # Définition du passage des données\n        x = self.fc1(x)\n        x = self.relu(x)\n        x = self.fc2(x)\n        return x\n\nmodel = SimpleNet()"
    },
    {
        "id": "torch_training",
        "title": "Boucle d'Entraînement",
        "description": "Le coeur de PyTorch.",
        "level": "advanced",
        "tags": [
            "dl",
            "pytorch",
            "training",
            "loop"
        ],
        "theme": "Modélisation & AI",
        "category": "8. PyTorch",
        "code": "import torch.optim as optim\n\n# 1. Setup\ncriterion = nn.MSELoss() # Fonction de perte\noptimizer = optim.Adam(model.parameters(), lr=0.01)\n\n# 2. Boucle\nfor epoch in range(100):\n    # A. Remise à zéro des gradients\n    optimizer.zero_grad()\n    \n    # B. Forward (Prédiction)\n    outputs = model(X_train_tensor)\n    \n    # C. Loss (Erreur)\n    loss = criterion(outputs, y_train_tensor)\n    \n    # D. Backward (Calcul des gradients)\n    loss.backward()\n    \n    # E. Update (Mise à jour des poids)\n    optimizer.step()\n    \n    if epoch % 10 == 0:\n        print(f\"Epoch {epoch}, Loss: {loss.item()}\")"
    },
    {
        "id": "math_lib",
        "title": "Mathématiques (math)",
        "description": "Fonctions mathématiques de base.",
        "level": "beginner",
        "tags": [
            "basics",
            "math",
            "stdlib"
        ],
        "theme": "Langage & Outils",
        "category": "1. Modules Standards",
        "code": "import math\n\n# Constantes\nprint(math.pi)  # 3.14159...\nprint(math.e)   # 2.71828...\n\n# Fonctions usuelles\nprint(math.sqrt(16))    # 4.0 (Racine carrée)\nprint(math.ceil(4.2))   # 5 (Arrondi supérieur)\nprint(math.floor(4.8))  # 4 (Arrondi inférieur)\nprint(math.factorial(5)) # 120 (5!)"
    },
    {
        "id": "random_lib",
        "title": "Aléatoire (random)",
        "description": "Générer des nombres et choix aléatoires.",
        "level": "beginner",
        "tags": [
            "basics",
            "random",
            "stdlib"
        ],
        "theme": "Langage & Outils",
        "category": "1. Modules Standards",
        "code": "import random\n\n# Fixer la graine (pour la reproductibilité)\nrandom.seed(42)\n\n# Nombres\nprint(random.random())          # Float entre 0.0 et 1.0\nprint(random.randint(1, 10))    # Entier entre 1 et 10 (inclus)\nprint(random.uniform(1.5, 5.5)) # Float entre 1.5 et 5.5\n\n# Séquences\nfruits = [\"pomme\", \"banane\", \"cerise\"]\nprint(random.choice(fruits))    # Un élément au hasard\nrandom.shuffle(fruits)          # Mélanger la liste sur place\nprint(fruits)\n\n# Échantillon (sans remise)\nprint(random.sample(range(100), 5))"
    },
    {
        "id": "datetime_lib",
        "title": "Dates & Heures (datetime)",
        "description": "Manipuler le temps.",
        "level": "beginner",
        "tags": [
            "basics",
            "datetime",
            "stdlib"
        ],
        "theme": "Langage & Outils",
        "category": "1. Modules Standards",
        "code": "from datetime import datetime, date, timedelta\n\n# 1. Création\nnow = datetime.now()\ntoday = date.today()\nprint(f\"Maintenant : {now}\")\nprint(f\"Aujourd'hui : {today}\")\n\ndt = datetime(2023, 12, 25, 10, 30) # Noël\n\n# 2. Accès aux composants\nprint(f\"Année : {now.year}, Mois : {now.month}, Jour : {now.day}\")\n\n# 3. Formatage (Date -> String)\nprint(now.strftime(\"%d/%m/%Y %H:%M\")) # \"25/12/2023 10:30\"\n\n# 4. Parsing (String -> Date)\ndate_obj = datetime.strptime(\"2023-01-01\", \"%Y-%m-%d\")\n\n# 5. Arithmétique (timedelta)\ndemain = now + timedelta(days=1)\ndiff = datetime(2024, 1, 1) - datetime(2023, 1, 1)\nprint(f\"Jours de différence : {diff.days}\")"
    },
    {
        "id": "dateutil_lib",
        "title": "Calculs Avancés (dateutil)",
        "description": "Gérer les mois et années (relativedelta).",
        "level": "intermediate",
        "tags": [
            "basics",
            "datetime",
            "dateutil"
        ],
        "theme": "Langage & Outils",
        "category": "1. Modules Standards",
        "code": "from datetime import datetime\nfrom dateutil.relativedelta import relativedelta\n\nnow = datetime.now()\n\n# 1. Ajouter des mois ou des années\nnext_month = now + relativedelta(months = 1)\nprint(f\"Mois prochain : {next_month}\")\n\n# 2. Aller au dernier jour du mois\nend_of_month = now + relativedelta(day = 31)\nprint(f\"Fin du mois : {end_of_month}\")\n\n# 3. Calculer l'âge précis\nbirth_date = datetime(1990, 5, 15)\nage = relativedelta(now, birth_date)\nprint(f\"Âge : {age.years} ans, {age.months} mois et {age.days} jours\")"
    },
    {
        "id": "os_sys_lib",
        "title": "Système (os, sys)",
        "description": "Interagir avec l'OS et le système de fichiers.",
        "level": "beginner",
        "tags": [
            "basics",
            "os",
            "sys",
            "stdlib"
        ],
        "theme": "Langage & Outils",
        "category": "1. Modules Standards",
        "code": "import os\nimport sys\n\n# --- OS(Operating System)-- -\n# Chemin actuel\nprint(os.getcwd())\n\n# Lister les fichiers\n# print(os.listdir('.'))\n\n# Construire des chemins(Compatible Windows/ Mac / Linux)\n        path = os.path.join(\"dossier\", \"sous_dossier\", \"fichier.txt\")\n\n# Vérifier si un fichier existe\nif os.path.exists(\"data.csv\"):\n    print(\"Fichier trouvé !\")\n\n# --- SYS(System)-- -\n# Arguments de la ligne de commande\n# print(sys.argv)\n\n# Chemin de recherche des modules\n# print(sys.path)\n\n# Quitter le script\n# sys.exit(0)"
    },
    {
        "id": "collections_lib",
        "title": "Collections Utiles",
        "description": "Counter et defaultdict.",
        "level": "intermediate",
        "tags": [
            "basics",
            "collections",
            "stdlib"
        ],
        "theme": "Langage & Outils",
        "category": "1. Modules Standards",
        "code": "from collections import Counter, defaultdict\n\n# --- Counter-- -\n# Compte les occurrences automatiquement\nliste =['a', 'b', 'a', 'c', 'b', 'a']\ncompteur = Counter(liste)\nprint(compteur) # Counter({ 'a': 3, 'b': 2, 'c': 1 })\nprint(compteur.most_common(1)) # [('a', 3)]\n\n# --- DefaultDict-- -\n# Dictionnaire avec valeur par défaut(évite les KeyError)\nd = defaultdict(int) # Valeur par défaut: 0\nd['a'] += 1\nprint(d['a']) # 1\nprint(d['z']) # 0(créé automatiquement)"
    },
    {
        "id": "loops",
        "title": "Boucles For & While",
        "description": "Itérer sur des séquences ou tant qu'une condition est vraie.",
        "level": "beginner",
        "tags": [
            "basics",
            "control-flow",
            "loops"
        ],
        "theme": "Langage & Outils",
        "category": "2. Contrôle de Flux",
        "code": "import math\nimport random\nimport datetime\nimport os\nimport sys\n\n# Boucle FOR(Itération définie)\nfruits =[\"pomme\", \"banane\", \"cerise\"]\nfor fruit in fruits:\n    print(f\"J'aime la {fruit}\")\n\n# Avec range()\nfor i in range(5): # 0 à 4\n    print(i)\n\n# Boucle WHILE(Itération indéfinie)\ncompteur = 0\nwhile compteur < 5:\n    print(compteur)\n    compteur += 1"
    },
    {
        "id": "conditions",
        "title": "Conditions (If/Elif/Else)",
        "description": "Exécuter du code selon des critères.",
        "level": "beginner",
        "tags": [
            "basics",
            "control-flow",
            "conditions"
        ],
        "theme": "Langage & Outils",
        "category": "2. Contrôle de Flux",
        "code": "age = 20\n\nif age < 18:\n    print(\"Mineur\")\nelif age == 18:\n    print(\"Tout juste majeur\")\nelse:\nprint(\"Majeur\")\n\n# Opérateur ternaire(One - liner)\nstatut = \"Majeur\" if age >= 18 else \"Mineur\""
    },
    {
        "id": "break_continue",
        "title": "Break & Continue",
        "description": "Contrôler l'exécution dans les boucles.",
        "level": "intermediate",
        "tags": [
            "basics",
            "control-flow",
            "loops"
        ],
        "theme": "Langage & Outils",
        "category": "2. Contrôle de Flux",
        "code": "for i in range(10):\n    if i == 3:\n        continue # Passe à l'itération suivante (saute 3)\nif i == 8:\n    break # Arrête complètement la boucle\nprint(i)"
    },
    {
        "id": "def_function",
        "title": "Définition (def)",
        "description": "Créer une fonction simple avec paramètres.",
        "level": "beginner",
        "tags": [
            "basics",
            "functions",
            "syntax"
        ],
        "theme": "Langage & Outils",
        "category": "3. Fonctions",
        "code": "def saluer(nom, message = \"Bonjour\"):\n\"\"\"\n    Affiche un message de salutation.\n    message est un paramètre optionnel(valeur par défaut).\n    \"\"\"\nreturn f\"{message}, {nom} !\"\n\nprint(saluer(\"Alice\"))\nprint(saluer(\"Bob\", \"Salut\"))"
    },
    {
        "id": "args_kwargs",
        "title": "Args & Kwargs",
        "description": "Fonctions avec un nombre variable d'arguments.",
        "level": "intermediate",
        "tags": [
            "basics",
            "functions",
            "arguments"
        ],
        "theme": "Langage & Outils",
        "category": "3. Fonctions",
        "code": "def somme_tout(* args):\n    # args est un tuple\nreturn sum(args)\n\nprint(somme_tout(1, 2, 3, 4)) # 10\n\ndef afficher_infos(** kwargs):\n    # kwargs est un dictionnaire\nfor cle, valeur in kwargs.items():\n    print(f\"{cle}: {valeur}\")\n\nafficher_infos(nom = \"Alice\", age = 30, ville = \"Paris\")"
    },
    {
        "id": "lambda",
        "title": "Fonctions Lambda",
        "description": "Fonctions anonymes en une ligne.",
        "level": "intermediate",
        "tags": [
            "basics",
            "functions",
            "lambda"
        ],
        "theme": "Langage & Outils",
        "category": "3. Fonctions",
        "code": "# Syntaxe: lambda arguments: expression\ncarre = lambda x: x ** 2\n\nprint(carre(5)) # 25\n\n# Souvent utilisé avec map() ou filter()\nnombres = [1, 2, 3, 4]\npairs = list(filter(lambda x: x % 2 == 0, nombres)) #[2, 4]"
    },
    {
        "id": "lists",
        "title": "Listes (List)",
        "description": "Collection ordonnée et modifiable.",
        "level": "beginner",
        "tags": [
            "basics",
            "data-structures",
            "list"
        ],
        "theme": "Langage & Outils",
        "category": "4. Structures de Données",
        "code": "ma_liste = [1, 2, 3]\n\n# Ajout\nma_liste.append(4) #[1, 2, 3, 4]\n\n# Slicing(Découpage)\nprint(ma_liste[1: 3]) #[2, 3](Indice de début inclus, fin exclu)\n\n# List Comprehension(Puissant!)\ncarres = [x ** 2 for x in range(5)] #[0, 1, 4, 9, 16]"
    },
    {
        "id": "dicts",
        "title": "Dictionnaires (Dict)",
        "description": "Paires Clé-Valeur.",
        "level": "beginner",
        "tags": [
            "basics",
            "data-structures",
            "dict"
        ],
        "theme": "Langage & Outils",
        "category": "4. Structures de Données",
        "code": "mon_dict = { \"nom\": \"Alice\", \"age\": 25 }\n\n# Accès sécurisé(évite l'erreur si la clé n'existe pas)\nprint(mon_dict.get(\"ville\", \"Inconnu\"))\n\n# Parcourir\nfor cle, valeur in mon_dict.items():\n    print(f\"{cle} -> {valeur}\")"
    },
    {
        "id": "sets",
        "title": "Ensembles (Set)",
        "description": "Collection non-ordonnée d'éléments UNIQUES.",
        "level": "intermediate",
        "tags": [
            "basics",
            "data-structures",
            "set"
        ],
        "theme": "Langage & Outils",
        "category": "4. Structures de Données",
        "code": "nombres = [1, 2, 2, 3, 3, 3]\nuniques = set(nombres) # { 1, 2, 3 }\n\n# Opérations ensemblistes\na = { 1, 2, 3}\nb = { 3, 4, 5}\n\nprint(a.intersection(b)) # { 3 }\nprint(a.union(b)) # { 1, 2, 3, 4, 5 } "
    },
    {
        "id": "try_except",
        "title": "Bloc Try / Except",
        "description": "Gérer les exceptions pour éviter que le programme plante.",
        "level": "beginner",
        "tags": [
            "basics",
            "error-handling",
            "exceptions"
        ],
        "theme": "Langage & Outils",
        "category": "5. Gestion d'Erreurs",
        "code": "try:\nresultat = 10 / 0\nexcept ZeroDivisionError:\nprint(\"Erreur : Division par zéro impossible !\")\nexcept Exception as e:\nprint(f\"Une autre erreur est survenue : {e}\")\nelse:\nprint(\"Tout s'est bien passé (si pas d'erreur)\")\nfinally:\nprint(\"S'exécute toujours (utile pour fermer un fichier/connexion)\")"
    },
    {
        "id": "f_strings_basic",
        "title": "Bases des f-strings",
        "description": "Insérer des variables directement dans les chaînes.",
        "level": "beginner",
        "tags": [
            "basics",
            "string",
            "formatting"
        ],
        "theme": "Langage & Outils",
        "category": "6. Formatage de Chaînes (f-strings)",
        "code": "from pprint import pprint\n\nnom = \"Alice\"\nage = 30\n\n# Avant(vieux)\nprint(\"Bonjour \" + nom + \", tu as \" + str(age) + \" ans.\")\n\n# Avec f - string(moderne)\nprint(f\"Bonjour {nom}, tu as {age} ans.\")"
    },
    {
        "id": "f_strings_advanced",
        "title": "Formatage Avancé",
        "description": "Arrondis, dates, alignement.",
        "level": "intermediate",
        "tags": [
            "basics",
            "string",
            "formatting"
        ],
        "theme": "Langage & Outils",
        "category": "6. Formatage de Chaînes (f-strings)",
        "code": "prix = 19.9999\npourcentage = 0.1234\n\n# Arrondir à 2 décimales\nprint(f\"Prix : {prix:.2f}€\") # 20.00€\n\n# Afficher en pourcentage\nprint(f\"Taux : {pourcentage:.1%}\") # 12.3 %\n\n# Debug facile(affiche nom_variable = valeur)\nx = 10\nprint(f\"{x=}\") # x = 10"
    },
    {
        "id": "docstrings",
        "title": "Docstrings (\"\"\"...\"\"\")",
        "description": "Documenter vos fonctions pour les autres (et vous-même).",
        "level": "beginner",
        "tags": [
            "basics",
            "documentation",
            "comments"
        ],
        "theme": "Langage & Outils",
        "category": "7. Documentation",
        "code": "def calcul_complexe(x, y):\n\"\"\"\n    Effectue un calcul complexe entre x et y.\n\n    Args:\nx(int): Le premier nombre.\n    y(int): Le deuxième nombre.\n\n        Returns:\nint: Le résultat du calcul.\n    \"\"\"\nreturn x * y + 10\n\n# Accéder à la doc\nhelp(calcul_complexe)"
    },
    {
        "id": "unpacking",
        "title": "Unpacking (Déballage)",
        "description": "Assigner plusieurs variables en une ligne.",
        "level": "beginner",
        "tags": [
            "basics",
            "pythonic",
            "syntax"
        ],
        "theme": "Langage & Outils",
        "category": "8. Astuces \"Pythoniques\"",
        "code": "coords = (10, 20)\nx, y = coords # x = 10, y = 20\n\n# Échanger deux variables sans variable temporaire\na = 5\nb = 10\na, b = b, a # a = 10, b = 5"
    },
    {
        "id": "enumerate",
        "title": "Enumerate",
        "description": "Avoir l'index ET la valeur dans une boucle.",
        "level": "beginner",
        "tags": [
            "basics",
            "pythonic",
            "loops"
        ],
        "theme": "Langage & Outils",
        "category": "8. Astuces \"Pythoniques\"",
        "code": "fruits = [\"pomme\", \"banane\", \"cerise\"]\n\n# Pas terrible:\n# for i in range(len(fruits)):\n#     print(i, fruits[i])\n\n# Pythonique:\nfor i, fruit in enumerate(fruits):\n    print(f\"{i}: {fruit}\")"
    },
    {
        "id": "zip",
        "title": "Zip",
        "description": "Boucler sur deux listes en parallèle.",
        "level": "beginner",
        "tags": [
            "basics",
            "pythonic",
            "loops"
        ],
        "theme": "Langage & Outils",
        "category": "8. Astuces \"Pythoniques\"",
        "code": "noms = [\"Alice\", \"Bob\"]\nages = [25, 30]\n\nfor nom, age in zip(noms, ages):\n    print(f\"{nom} a {age} ans\")"
    },
    {
        "id": "timeit",
        "title": "Mesurer le temps (%timeit)",
        "description": "Chronometrer une ligne de code.",
        "level": "intermediate",
        "tags": [
            "tools",
            "jupyter",
            "performance"
        ],
        "theme": "Langage & Outils",
        "category": "9. Jupyter & Notebooks",
        "code": "# Mesure le temps d'exécution moyen (lance la commande plusieurs fois)\n    % timeit[x ** 2 for x in range(1000)]\n\n# Pour une cellule entière:\n# %% timeit"
    },
    {
        "id": "autoreload",
        "title": "Rechargement Auto (%autoreload)",
        "description": "Plus besoin de redémarrer le kernel quand on modifie un module externe.",
        "level": "intermediate",
        "tags": [
            "tools",
            "jupyter",
            "productivity"
        ],
        "theme": "Langage & Outils",
        "category": "9. Jupyter & Notebooks",
        "code": "# À mettre au début du notebook\n    % load_ext autoreload\n        % autoreload 2\n\nimport mon_module_perso\n# Si vous modifiez mon_module_perso.py, les changements sont pris en compte immédiatement!"
    },
    {
        "id": "remove_accents",
        "title": "Supprimer les Accents",
        "description": "Supprimer les accents d'une chaîne de caractères.",
        "level": "intermediate",
        "tags": [
            "string",
            "text",
            "unicode"
        ],
        "theme": "Langage & Outils",
        "category": "10. Exemples",
        "code": "import unicodedata\n\ndef remove_accents(text):\n    \"\"\"\n    Supprime les accents d'une chaîne de caractères.\n    \n    Args:\n        text (str): Le texte à traiter.\n    \n    Returns:\n        str: Le texte sans accents.\n    \"\"\"\n    # Normalise en NFD (décompose les caractères accentués)\n    text_nfd = unicodedata.normalize('NFD', text)\n    # Filtre les caractères de combinaison (accents)\n    return ''.join(char for char in text_nfd if unicodedata.category(char) != 'Mn')\n\n# Exemple\nprint(remove_accents(\"Éléphant\"))  # \"Elephant\"\nprint(remove_accents(\"Café crème\"))  # \"Cafe creme\""
    },
    {
        "id": "remove_duplicates_preserve_order",
        "title": "Supprimer Doublons (Ordre Préservé)",
        "description": "Supprimer les doublons en gardant l'ordre d'apparition.",
        "level": "intermediate",
        "tags": [
            "list",
            "collections",
            "duplicates"
        ],
        "theme": "Langage & Outils",
        "category": "10. Exemples",
        "code": "def remove_duplicates_preserve_order(items):\n    \"\"\"\n    Supprime les doublons d'une liste en préservant l'ordre.\n    \n    Args:\n        items (list): La liste à traiter.\n    \n    Returns:\n        list: Liste sans doublons.\n    \"\"\"\n    seen = set()\n    result = []\n    for item in items:\n        if item not in seen:\n            seen.add(item)\n            result.append(item)\n    return result\n\n# Exemple\nnombres = [1, 2, 2, 3, 1, 4, 3, 5]\nprint(remove_duplicates_preserve_order(nombres))  # [1, 2, 3, 4, 5]"
    },
    {
        "id": "find_common_elements",
        "title": "Éléments Communs",
        "description": "Trouver les éléments communs entre plusieurs listes.",
        "level": "beginner",
        "tags": [
            "list",
            "set",
            "intersection"
        ],
        "theme": "Langage & Outils",
        "category": "10. Exemples",
        "code": "def find_common_elements(*lists):\n    \"\"\"\n    Trouve les éléments communs à toutes les listes.\n    \n    Args:\n        *lists: Nombre variable de listes.\n    \n    Returns:\n        set: Ensemble des éléments communs.\n    \"\"\"\n    if not lists:\n        return set()\n    \n    # Commence avec la première liste convertie en set\n    common = set(lists[0])\n    \n    # Intersection avec chaque liste suivante\n    for lst in lists[1:]:\n        common &= set(lst)\n    \n    return common\n\n# Exemple\nliste1 = [1, 2, 3, 4, 5]\nliste2 = [3, 4, 5, 6, 7]\nliste3 = [4, 5, 6, 8]\nprint(find_common_elements(liste1, liste2, liste3))  # {4, 5}"
    },
    {
        "id": "days_between_dates",
        "title": "Jours Entre Deux Dates",
        "description": "Calculer le nombre de jours entre deux dates.",
        "level": "beginner",
        "tags": [
            "datetime",
            "dates",
            "calculation"
        ],
        "theme": "Langage & Outils",
        "category": "10. Exemples",
        "code": "from datetime import datetime\n\ndef days_between_dates(date1, date2):\n    \"\"\"\n    Calcule le nombre de jours entre deux dates.\n    \n    Args:\n        date1 (str ou datetime): Première date.\n        date2 (str ou datetime): Deuxième date.\n    \n    Returns:\n        int: Nombre de jours (absolu).\n    \"\"\"\n    # Convertir en datetime si nécessaire\n    if isinstance(date1, str):\n        date1 = datetime.strptime(date1, \"%Y-%m-%d\")\n    if isinstance(date2, str):\n        date2 = datetime.strptime(date2, \"%Y-%m-%d\")\n    \n    return abs((date2 - date1).days)\n\n# Exemple\nprint(days_between_dates(\"2024-01-01\", \"2024-12-31\"))  # 365\nprint(days_between_dates(datetime(2024, 1, 1), datetime(2024, 1, 15)))  # 14"
    },
    {
        "id": "is_weekend",
        "title": "Vérifier Weekend",
        "description": "Vérifier si une date est un weekend.",
        "level": "beginner",
        "tags": [
            "datetime",
            "dates",
            "validation"
        ],
        "theme": "Langage & Outils",
        "category": "10. Exemples",
        "code": "from datetime import datetime\n\ndef is_weekend(date):\n    \"\"\"\n    Vérifie si une date tombe un weekend (samedi ou dimanche).\n    \n    Args:\n        date (str ou datetime): La date à vérifier.\n    \n    Returns:\n        bool: True si weekend, False sinon.\n    \"\"\"\n    if isinstance(date, str):\n        date = datetime.strptime(date, \"%Y-%m-%d\")\n    \n    # weekday(): 0=Lundi, ..., 5=Samedi, 6=Dimanche\n    return date.weekday() >= 5\n\n# Exemple\nprint(is_weekend(\"2024-12-07\"))  # Samedi -> True\nprint(is_weekend(\"2024-12-09\"))  # Lundi -> False"
    },
    {
        "id": "get_next_business_day",
        "title": "Prochain Jour Ouvrable",
        "description": "Obtenir le prochain jour ouvrable (lundi-vendredi).",
        "level": "intermediate",
        "tags": [
            "datetime",
            "dates",
            "business"
        ],
        "theme": "Langage & Outils",
        "category": "10. Exemples",
        "code": "from datetime import datetime, timedelta\n\ndef get_next_business_day(date=None):\n    \"\"\"\n    Obtient le prochain jour ouvrable.\n    \n    Args:\n        date (datetime, optional): Date de départ. Par défaut aujourd'hui.\n    \n    Returns:\n        datetime: Prochain jour ouvrable.\n    \"\"\"\n    if date is None:\n        date = datetime.now()\n    \n    # Ajouter 1 jour\n    next_day = date + timedelta(days=1)\n    \n    # Si c'est samedi (5) ou dimanche (6), sauter au lundi\n    while next_day.weekday() >= 5:\n        next_day += timedelta(days=1)\n    \n    return next_day\n\n# Exemple\nvendredi = datetime(2024, 12, 6)  # Vendredi\nprint(get_next_business_day(vendredi))  # Lundi 2024-12-09"
    },
    {
        "id": "format_relative_time",
        "title": "Temps Relatif",
        "description": "Formater un temps relatif (\"il y a 2 heures\").",
        "level": "intermediate",
        "tags": [
            "datetime",
            "formatting",
            "humanize"
        ],
        "theme": "Langage & Outils",
        "category": "10. Exemples",
        "code": "from datetime import datetime, timedelta\n\ndef format_relative_time(date):\n    \"\"\"\n    Formate une date en temps relatif.\n    \n    Args:\n        date (datetime): La date à formater.\n    \n    Returns:\n        str: Temps relatif (ex: \"il y a 2 heures\").\n    \"\"\"\n    now = datetime.now()\n    diff = now - date\n    \n    seconds = diff.total_seconds()\n    \n    if seconds < 60:\n        return \"à l'instant\"\n    elif seconds < 3600:\n        minutes = int(seconds / 60)\n        return f\"il y a {minutes} minute{'s' if minutes > 1 else ''}\"\n    elif seconds < 86400:\n        hours = int(seconds / 3600)\n        return f\"il y a {hours} heure{'s' if hours > 1 else ''}\"\n    elif seconds < 604800:\n        days = int(seconds / 86400)\n        return f\"il y a {days} jour{'s' if days > 1 else ''}\"\n    else:\n        return date.strftime(\"%d/%m/%Y\")\n\n# Exemple\nprint(format_relative_time(datetime.now() - timedelta(minutes=30)))  # \"il y a 30 minutes\"\nprint(format_relative_time(datetime.now() - timedelta(hours=3)))  # \"il y a 3 heures\""
    },
    {
        "id": "is_valid_email",
        "title": "Valider Email",
        "description": "Valider une adresse email (regex simple).",
        "level": "intermediate",
        "tags": [
            "validation",
            "regex",
            "email"
        ],
        "theme": "Langage & Outils",
        "category": "10. Exemples",
        "code": "import re\n\ndef is_valid_email(email):\n    \"\"\"\n    Valide une adresse email avec une regex simple.\n    \n    Args:\n        email (str): L'adresse email à valider.\n    \n    Returns:\n        bool: True si valide, False sinon.\n    \"\"\"\n    # Regex simple pour email\n    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'\n    return re.match(pattern, email) is not None\n\n# Exemple\nprint(is_valid_email(\"user@example.com\"))  # True\nprint(is_valid_email(\"invalid.email\"))  # False\nprint(is_valid_email(\"test@domain\"))  # False"
    },
    {
        "id": "is_valid_phone",
        "title": "Valider Téléphone",
        "description": "Valider un numéro de téléphone français.",
        "level": "intermediate",
        "tags": [
            "validation",
            "regex",
            "phone"
        ],
        "theme": "Langage & Outils",
        "category": "10. Exemples",
        "code": "import re\n\ndef is_valid_phone(phone):\n    \"\"\"\n    Valide un numéro de téléphone français.\n    \n    Args:\n        phone (str): Le numéro à valider.\n    \n    Returns:\n        bool: True si valide, False sinon.\n    \"\"\"\n    # Regex pour numéros français (format 06/07 ou 01-05 + 8 chiffres)\n    pattern = r'^0[1-7]([\\s.-]?\\d{2}){4}$'\n    return re.match(pattern, phone) is not None\n\n# Exemple\nprint(is_valid_phone(\"06 12 34 56 78\"))  # True\nprint(is_valid_phone(\"01.23.45.67.89\"))  # True\nprint(is_valid_phone(\"0612345678\"))  # True\nprint(is_valid_phone(\"1234567890\"))  # False"
    },
    {
        "id": "check_password_strength",
        "title": "Force Mot de Passe",
        "description": "Évaluer la force d'un mot de passe.",
        "level": "intermediate",
        "tags": [
            "validation",
            "security",
            "password"
        ],
        "theme": "Langage & Outils",
        "category": "10. Exemples",
        "code": "import re\n\ndef check_password_strength(password):\n    \"\"\"\n    Évalue la force d'un mot de passe.\n    \n    Args:\n        password (str): Le mot de passe à évaluer.\n    \n    Returns:\n        dict: Score et critères (longueur, majuscules, chiffres, symboles).\n    \"\"\"\n    score = 0\n    feedback = []\n    \n    if len(password) >= 8:\n        score += 1\n    else:\n        feedback.append(\"Au moins 8 caractères requis\")\n    \n    if re.search(r'[A-Z]', password):\n        score += 1\n    else:\n        feedback.append(\"Ajouter des majuscules\")\n    \n    if re.search(r'[a-z]', password):\n        score += 1\n    else:\n        feedback.append(\"Ajouter des minuscules\")\n    \n    if re.search(r'\\d', password):\n        score += 1\n    else:\n        feedback.append(\"Ajouter des chiffres\")\n    \n    if re.search(r'[!@#$%^&*(),.?\":{}|<>]', password):\n        score += 1\n    else:\n        feedback.append(\"Ajouter des symboles\")\n    \n    strength = [\"Très faible\", \"Faible\", \"Moyen\", \"Fort\", \"Très fort\"][min(score, 4)]\n    \n    return {\"score\": score, \"strength\": strength, \"feedback\": feedback}\n\n# Exemple\nprint(check_password_strength(\"motdepasse\"))  # Faible\nprint(check_password_strength(\"MotDePasse123!\"))  # Très fort"
    },
    {
        "id": "calculate_percentage",
        "title": "Calculer Pourcentage",
        "description": "Calculer un pourcentage avec gestion des erreurs.",
        "level": "beginner",
        "tags": [
            "math",
            "calculation",
            "percentage"
        ],
        "theme": "Langage & Outils",
        "category": "10. Exemples",
        "code": "def calculate_percentage(part, total, decimals=2):\n    \"\"\"\n    Calcule un pourcentage.\n    \n    Args:\n        part (float): La partie.\n        total (float): Le total.\n        decimals (int): Nombre de décimales.\n    \n    Returns:\n        float: Le pourcentage ou 0 si total est 0.\n    \"\"\"\n    if total == 0:\n        return 0.0\n    \n    return round((part / total) * 100, decimals)\n\n# Exemple\nprint(calculate_percentage(25, 100))  # 25.0\nprint(calculate_percentage(3, 7, 1))  # 42.9\nprint(calculate_percentage(10, 0))  # 0.0 (évite division par zéro)"
    },
    {
        "id": "round_to_nearest",
        "title": "Arrondir au Plus Proche",
        "description": "Arrondir à la valeur la plus proche (5, 10, etc.).",
        "level": "beginner",
        "tags": [
            "math",
            "rounding",
            "calculation"
        ],
        "theme": "Langage & Outils",
        "category": "10. Exemples",
        "code": "def round_to_nearest(value, base):\n    \"\"\"\n    Arrondit une valeur au multiple le plus proche.\n    \n    Args:\n        value (float): La valeur à arrondir.\n        base (int): Le multiple (ex: 5, 10, 100).\n    \n    Returns:\n        int: Valeur arrondie.\n    \"\"\"\n    return int(base * round(value / base))\n\n# Exemple\nprint(round_to_nearest(23, 5))  # 25\nprint(round_to_nearest(127, 10))  # 130\nprint(round_to_nearest(1234, 100))  # 1200"
    },
    {
        "id": "clamp",
        "title": "Limiter Valeur (Clamp)",
        "description": "Limiter une valeur entre min et max.",
        "level": "beginner",
        "tags": [
            "math",
            "constraint",
            "range"
        ],
        "theme": "Langage & Outils",
        "category": "10. Exemples",
        "code": "def clamp(value, min_val, max_val):\n    \"\"\"\n    Limite une valeur entre min et max.\n    \n    Args:\n        value: La valeur à limiter.\n        min_val: Valeur minimale.\n        max_val: Valeur maximale.\n    \n    Returns:\n        La valeur limitée.\n    \"\"\"\n    return max(min_val, min(value, max_val))\n\n# Exemple\nprint(clamp(5, 0, 10))  # 5\nprint(clamp(-5, 0, 10))  # 0\nprint(clamp(15, 0, 10))  # 10"
    },
    {
        "id": "calculate_average",
        "title": "Moyenne Sécurisée",
        "description": "Calculer une moyenne avec gestion des erreurs.",
        "level": "beginner",
        "tags": [
            "math",
            "statistics",
            "average"
        ],
        "theme": "Langage & Outils",
        "category": "10. Exemples",
        "code": "def calculate_average(numbers):\n    \"\"\"\n    Calcule la moyenne d'une liste de nombres.\n    \n    Args:\n        numbers (list): Liste de nombres.\n    \n    Returns:\n        float: La moyenne ou None si liste vide.\n    \"\"\"\n    if not numbers:\n        return None\n    \n    # Filtrer les valeurs non numériques\n    valid_numbers = [n for n in numbers if isinstance(n, (int, float))]\n    \n    if not valid_numbers:\n        return None\n    \n    return sum(valid_numbers) / len(valid_numbers)\n\n# Exemple\nprint(calculate_average([10, 20, 30]))  # 20.0\nprint(calculate_average([]))  # None\nprint(calculate_average([5, \"texte\", 15]))  # 10.0 (ignore \"texte\")"
    },
    {
        "id": "retry_on_failure",
        "title": "Décorateur Retry",
        "description": "Décorateur pour réessayer une fonction en cas d'échec.",
        "level": "advanced",
        "tags": [
            "decorator",
            "error-handling",
            "retry"
        ],
        "theme": "Langage & Outils",
        "category": "10. Exemples",
        "code": "import time\nfrom functools import wraps\n\ndef retry_on_failure(max_attempts=3, delay=1):\n    \"\"\"\n    Décorateur pour réessayer une fonction en cas d'échec.\n    \n    Args:\n        max_attempts (int): Nombre maximum de tentatives.\n        delay (int): Délai entre les tentatives (secondes).\n    \"\"\"\n    def decorator(func):\n        @wraps(func)\n        def wrapper(*args, **kwargs):\n            last_exception = None\n            \n            for attempt in range(1, max_attempts + 1):\n                try:\n                    return func(*args, **kwargs)\n                except Exception as e:\n                    last_exception = e\n                    print(f\"Tentative {attempt}/{max_attempts} échouée: {e}\")\n                    \n                    if attempt < max_attempts:\n                        time.sleep(delay)\n            \n            print(f\"Échec après {max_attempts} tentatives\")\n            raise last_exception\n        \n        return wrapper\n    return decorator\n\n# Exemple\n@retry_on_failure(max_attempts=3, delay=2)\ndef fonction_instable():\n    import random\n    if random.random() < 0.7:\n        raise ValueError(\"Erreur aléatoire\")\n    return \"Succès !\"\n\n# fonction_instable()  # Réessaiera jusqu'à 3 fois"
    },
    {
        "id": "generate_random_string",
        "title": "Chaîne Aléatoire Sécurisée",
        "description": "Générer une chaîne aléatoire sécurisée.",
        "level": "intermediate",
        "tags": [
            "random",
            "security",
            "string"
        ],
        "theme": "Langage & Outils",
        "category": "10. Exemples",
        "code": "import secrets\nimport string\n\ndef generate_random_string(length=16, use_digits=True, use_punctuation=False):\n    \"\"\"\n    Génère une chaîne aléatoire sécurisée.\n    \n    Args:\n        length (int): Longueur de la chaîne.\n        use_digits (bool): Inclure des chiffres.\n        use_punctuation (bool): Inclure des symboles.\n    \n    Returns:\n        str: Chaîne aléatoire.\n    \"\"\"\n    alphabet = string.ascii_letters  # a-z, A-Z\n    \n    if use_digits:\n        alphabet += string.digits  # 0-9\n    \n    if use_punctuation:\n        alphabet += string.punctuation  # !@#$...\n    \n    return ''.join(secrets.choice(alphabet) for _ in range(length))\n\n# Exemple\nprint(generate_random_string())  # \"aB3xY9mK2pL7qN4t\"\nprint(generate_random_string(8, use_punctuation=True))  # \"aB3!x@9m\""
    },
    {
        "id": "celsius_to_fahrenheit",
        "title": "Conversion Température",
        "description": "Convertir Celsius en Fahrenheit et vice-versa.",
        "level": "beginner",
        "tags": [
            "conversion",
            "temperature",
            "math"
        ],
        "theme": "Langage & Outils",
        "category": "10. Exemples",
        "code": "def celsius_to_fahrenheit(celsius):\n    \"\"\"\n    Convertit des degrés Celsius en Fahrenheit.\n    \n    Args:\n        celsius (float): Température en Celsius.\n    \n    Returns:\n        float: Température en Fahrenheit.\n    \"\"\"\n    return (celsius * 9/5) + 32\n\ndef fahrenheit_to_celsius(fahrenheit):\n    \"\"\"\n    Convertit des degrés Fahrenheit en Celsius.\n    \n    Args:\n        fahrenheit (float): Température en Fahrenheit.\n    \n    Returns:\n        float: Température en Celsius.\n    \"\"\"\n    return (fahrenheit - 32) * 5/9\n\n# Exemple\nprint(celsius_to_fahrenheit(0))  # 32.0\nprint(celsius_to_fahrenheit(100))  # 212.0\nprint(fahrenheit_to_celsius(32))  # 0.0\nprint(fahrenheit_to_celsius(98.6))  # 37.0"
    },
    {
        "id": "create_array",
        "title": "Création",
        "description": "Différentes façons de créer des arrays.",
        "level": "beginner",
        "tags": [
            "numpy",
            "array",
            "creation"
        ],
        "theme": "Langage & Outils",
        "category": "11. Tableaux (Arrays)",
        "code": "import numpy as np\n\n# À partir d'une liste\narr = np.array([1, 2, 3])\n\n# Zéros et Uns\nzeros = np.zeros((3, 3)) # Matrice 3x3 de 0\nones = np.ones((2, 4))   # Matrice 2x4 de 1\n\n# Séquences\nrange_arr = np.arange(0, 10, 2) #[0, 2, 4, 6, 8]\nlinspace_arr = np.linspace(0, 1, 5) # 5 points entre 0 et 1"
    },
    {
        "id": "reshape",
        "title": "Dimensions & Reshape",
        "description": "Changer la forme des données.",
        "level": "beginner",
        "tags": [
            "numpy",
            "array",
            "manipulation"
        ],
        "theme": "Langage & Outils",
        "category": "11. Tableaux (Arrays)",
        "code": "arr = np.arange(12) #[0..11]\n\n# Changer en matrice 3x4\nmat = arr.reshape(3, 4)\n\n# Aplatir(Flatten)\nflat = mat.flatten()"
    },
    {
        "id": "basic_math",
        "title": "Calculs de base",
        "description": "Opérations élément par élément.",
        "level": "beginner",
        "tags": [
            "numpy",
            "math",
            "operations"
        ],
        "theme": "Langage & Outils",
        "category": "12. Opérations Mathématiques",
        "code": "a = np.array([1, 2, 3])\nb = np.array([10, 20, 30])\n\nprint(a + b) #[11, 22, 33]\nprint(a * 2) #[2, 4, 6]\nprint(a ** 2) #[1, 4, 9]"
    },
    {
        "id": "stats_np",
        "title": "Statistiques",
        "description": "Moyenne, écart-type, etc.",
        "level": "beginner",
        "tags": [
            "numpy",
            "statistics",
            "math"
        ],
        "theme": "Langage & Outils",
        "category": "12. Opérations Mathématiques",
        "code": "arr = np.array([1, 2, 3, 4, 5])\n\nprint(np.mean(arr))  # Moyenne\nprint(np.std(arr))   # Écart - type\nprint(np.median(arr)) # Médiane\nprint(np.max(arr))    # Maximum"
    },
    {
        "id": "pl_read_scan",
        "title": "Read vs Scan (Lazy)",
        "description": "La différence fondamentale.",
        "level": "intermediate",
        "tags": [
            "polars",
            "io",
            "lazy"
        ],
        "theme": "Polars",
        "category": "2. Chargement & Export (I/O)",
        "code": "import polars as pl\n\n# 1. Mode Eager (Classique, comme Pandas)\n# Charge TOUT en mémoire immédiatement.\ndf = pl.read_csv(\"data.csv\") \n# ↑ Retourne directement un DataFrame\n\n# 2. Mode Lazy (Recommandé pour gros fichiers)\n# Ne charge RIEN. Crée un plan d'exécution.\n# Permet de traiter des fichiers plus gros que la RAM.\nq = pl.scan_csv(\"data.csv\")\n# ↑ Retourne un LazyFrame (pas encore de données en mémoire)\n\n# IMPORTANT : q.collect() MATÉRIALISE le LazyFrame en DataFrame\n# C'est SEULEMENT à ce moment que les données sont chargées en mémoire\ndf = q.collect()  # ← Maintenant df est un vrai DataFrame avec les données\n\n# 💡 Bonne pratique : Enchaînez toutes vos transformations AVANT collect()\n# Polars optimisera automatiquement l'ensemble des opérations\nresult = (\n    pl.scan_csv(\"data.csv\")\n    .filter(pl.col(\"age\") > 18)\n    .select([\"nom\", \"ville\"])\n    .collect()  # ← collect() toujours à la FIN\n)\n\n# Pour voir le plan d'exécution optimisé (avant collect) :\n# q.explain()"
    },
    {
        "id": "pl_parquet",
        "title": "Parquet (Format Roi)",
        "description": "Le format natif idéal pour Polars.",
        "level": "intermediate",
        "tags": [
            "polars",
            "io",
            "parquet"
        ],
        "theme": "Polars",
        "category": "2. Chargement & Export (I/O)",
        "code": "# Lecture\ndf = pl.read_parquet(\"data.parquet\")\nq = pl.scan_parquet(\"data.parquet\")\n\n# Écriture\n# Polars est extrêmement rapide pour écrire du Parquet\ndf.write_parquet(\"output.parquet\", compression = \"snappy\")"
    },
    {
        "id": "pl_glimpse",
        "title": "Glimpse & Schema",
        "description": "Aperçu dense des données.",
        "level": "intermediate",
        "tags": [
            "polars",
            "eda",
            "exploration"
        ],
        "theme": "Polars",
        "category": "3. Découverte (EDA)",
        "code": "# Aperçu des premières / dernières lignes\nprint(df.head())\nprint(df.tail())\n\n# Glimpse(Inspiré de R) : Affiche type + premières valeurs de chaque colonne\nprint(df.glimpse())\n\n# Schéma(Types de données)\nprint(df.schema)"
    },
    {
        "id": "pl_describe",
        "title": "Describe",
        "description": "Statistiques descriptives.",
        "level": "intermediate",
        "tags": [
            "polars",
            "eda",
            "statistics"
        ],
        "theme": "Polars",
        "category": "3. Découverte (EDA)",
        "code": "# Statistiques sommaires\nprint(df.describe())\n\n# Compter les valeurs uniques(Value Counts)\nprint(df[\"categorie\"].value_counts())"
    },
    {
        "id": "pl_select",
        "title": "Select (Colonnes)",
        "description": "Choisir et transformer des colonnes.",
        "level": "intermediate",
        "tags": [
            "polars",
            "subsetting",
            "columns"
        ],
        "theme": "Polars",
        "category": "4. Sélection & Filtrage",
        "code": "# Sélection simple\ndf.select([\"nom\", \"age\"])\n\n# Sélection avec Expressions(Puissant!)\n# pl.col(\"x\") est la base de tout en Polars\ndf.select([\n    pl.col(\"nom\"),\n    pl.col(\"age\"),\n    (pl.col(\"salaire\") * 1.2).alias(\"salaire_augmente\"), # Calcul à la volée\n    pl.col(\"ville\").str.to_uppercase() # Manipulation de string\n])\n\n# Sélection par type\ndf.select(pl.col(pl.Int64))"
    },
    {
        "id": "pl_filter",
        "title": "Filter (Lignes)",
        "description": "Filtrer les données.",
        "level": "intermediate",
        "tags": [
            "polars",
            "subsetting",
            "filter"
        ],
        "theme": "Polars",
        "category": "4. Sélection & Filtrage",
        "code": "# Filtrage simple\ndf.filter(pl.col(\"age\") > 18)\n\n# Conditions multiples(& = ET, | = OU)\ndf.filter(\n    (pl.col(\"age\") > 18) &\n    (pl.col(\"ville\") == \"Paris\")\n)\n\n# Filtrer sur une liste(is_in)\nvilles_cibles = [\"Paris\", \"Lyon\"]\ndf.filter(pl.col(\"ville\").is_in(villes_cibles))"
    },
    {
        "id": "pl_with_columns",
        "title": "With Columns (Ajout)",
        "description": "Ajouter ou modifier des colonnes.",
        "level": "intermediate",
        "tags": [
            "polars",
            "transformation",
            "columns"
        ],
        "theme": "Polars",
        "category": "4. Sélection & Filtrage",
        "code": "# Pandas: df['new'] = ...\n# Polars: .with_columns()\n\ndf = df.with_columns([\n    (pl.col(\"prix\") * 0.2).alias(\"tva\"),\n    (pl.col(\"prix\") * 1.2).alias(\"prix_ttc\"),\n    pl.lit(\"En stock\").alias(\"statut\") # Valeur littérale(constante)\n])"
    },
    {
        "id": "pl_groupby",
        "title": "GroupBy & Agg",
        "description": "Agrégations performantes.",
        "level": "intermediate",
        "tags": [
            "polars",
            "transformation",
            "groupby"
        ],
        "theme": "Polars",
        "category": "5. Transformation",
        "code": "# Syntaxe: group_by -> agg\ndf.group_by(\"ville\").agg([\n    pl.col(\"salaire\").mean().alias(\"salaire_moyen\"),\n    pl.col(\"salaire\").max().alias(\"salaire_max\"),\n    pl.len().alias(\"nb_habitants\") # pl.len() = count\n])\n\n# Note: group_by(avec underscore) est la nouvelle syntaxe(vs groupby)"
    },
    {
        "id": "pl_window",
        "title": "Window Functions (Over)",
        "description": "Calculs par groupe sans réduire le nombre de lignes.",
        "level": "intermediate",
        "tags": [
            "polars",
            "transformation",
            "window"
        ],
        "theme": "Polars",
        "category": "5. Transformation",
        "code": "# Ajouter la moyenne de la ville à chaque habitant\n# Pandas: transform()\n# Polars: .over()\n\ndf.with_columns([\n    pl.col(\"salaire\").mean().over(\"ville\").alias(\"moyenne_ville\")\n])"
    },
    {
        "id": "pl_join",
        "title": "Join (Jointures)",
        "description": "Fusionner des DataFrames.",
        "level": "intermediate",
        "tags": [
            "polars",
            "combine",
            "join"
        ],
        "theme": "Polars",
        "category": "6. Combinaison",
        "code": "# Join\n# how: 'inner', 'left', 'outer', 'cross', 'semi', 'anti'\ndf_merged = df_clients.join(df_commandes, on = \"client_id\", how = \"left\")\n\n# Anti Join(Lignes de A qui ne sont PAS dans B)\n# Très pratique pour trouver les \"non-matchs\"\ndf_non_trouve = df_clients.join(df_commandes, on = \"client_id\", how = \"anti\")"
    },
    {
        "id": "pl_concat",
        "title": "Concat",
        "description": "Empiler des données.",
        "level": "intermediate",
        "tags": [
            "polars",
            "combine",
            "concat"
        ],
        "theme": "Polars",
        "category": "6. Combinaison",
        "code": "# Vertical(Lignes)\npl.concat([df1, df2], how = \"vertical\")\n\n# Horizontal(Colonnes)\npl.concat([df1, df2], how = \"horizontal\")"
    },
    {
        "id": "pl_lazy_flow",
        "title": "Le Flux Lazy Complet",
        "description": "L'exemple canonique d'optimisation.",
        "level": "advanced",
        "tags": [
            "polars",
            "advanced",
            "lazy"
        ],
        "theme": "Polars",
        "category": "7. Polars Avancé",
        "code": "q = (\n    pl.scan_csv(\"data.csv\")\n        .filter(pl.col(\"date\") > \"2023-01-01\")\n        .group_by(\"categorie\")\n        .agg(pl.col(\"montant\").sum())\n        .sort(\"montant\", descending = True)\n)\n\n# Voir le plan optimisé\nprint(q.explain())\n\n# Exécuter\ndf_result = q.collect()"
    },
    {
        "id": "pl_streaming",
        "title": "Streaming (Out-of-Core)",
        "description": "Traiter des données plus grosses que la RAM.",
        "level": "advanced",
        "tags": [
            "polars",
            "advanced",
            "streaming"
        ],
        "theme": "Polars",
        "category": "7. Polars Avancé",
        "code": "# Si le dataset est trop gros pour la RAM,\n# Polars peut le traiter par morceaux(chunks).\n\n    q = pl.scan_csv(\"big_data.csv\")\n\n# streaming = True active le moteur de streaming\ndf_result = q.collect(streaming = True)"
    },
    {
        "id": "pl_sql",
        "title": "SQL Context",
        "description": "Utiliser du SQL sur des DataFrames Polars.",
        "level": "advanced",
        "tags": [
            "polars",
            "advanced",
            "sql"
        ],
        "theme": "Polars",
        "category": "7. Polars Avancé",
        "code": "ctx = pl.SQLContext()\nctx.register(\"clients\", df_clients)\nctx.register(\"ventes\", df_ventes)\n\nresult = ctx.execute(\"\"\"\n    SELECT c.nom, SUM(v.montant) as total\n    FROM clients c\n    LEFT JOIN ventes v ON c.id = v.client_id\n    GROUP BY c.nom\n    ORDER BY total DESC\n\"\"\")\n\nprint(result.collect())"
    },
    {
        "id": "table_report",
        "title": "TableReport",
        "description": "Génère un rapport HTML interactif complet.",
        "level": "intermediate",
        "tags": [
            "skrub",
            "eda",
            "report"
        ],
        "theme": "Skrub",
        "category": "2. Reporting Interactif",
        "code": "from skrub import TableReport\nimport pandas as pd\n\n# Affiche un rapport interactif directement dans le notebook\n# - Détection automatique des types\n# - Histogrammes et distributions\n# - Valeurs manquantes et corrélations\nTableReport(df)"
    },
    {
        "id": "table_vectorizer",
        "title": "TableVectorizer",
        "description": "Transforme tout un DataFrame en nombres pour le ML.",
        "level": "intermediate",
        "tags": [
            "skrub",
            "preprocessing",
            "sklearn"
        ],
        "theme": "Skrub",
        "category": "3. Preprocessing Automatique",
        "code": "from skrub import TableVectorizer\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.ensemble import RandomForestClassifier\n\n# TableVectorizer remplace ColumnTransformer + OneHotEncoder + StandardScaler\n# Il détecte les types et applique la meilleure transformation :\n# - Dates -> Année, Mois, Jour...\n# - Catégories -> OneHot ou GapEncoder (si beaucoup de catégories)\n# - Nombres -> Pas de changement (ou scaling)\n\npipeline = make_pipeline(\n    TableVectorizer(),\n    RandomForestClassifier()\n)\n\npipeline.fit(X_train, y_train)"
    },
    {
        "id": "minhash_encoder",
        "title": "MinHashEncoder",
        "description": "Pour les catégories avec beaucoup de valeurs uniques ou des fautes.",
        "level": "advanced",
        "tags": [
            "skrub",
            "encoding",
            "text"
        ],
        "theme": "Skrub",
        "category": "4. Encoders Avancés",
        "code": "from skrub import MinHashEncoder\n\n# Idéal pour : Noms, Adresses, Descriptions courtes\n# Transforme les chaînes en vecteurs basés sur les n-grams.\n# Résistant aux fautes de frappe (\"Paris\" vs \"Pariis\").\n\nencoder = MinHashEncoder(n_components=30)\nX_encoded = encoder.fit_transform(X[['ville']])"
    },
    {
        "id": "gap_encoder",
        "title": "GapEncoder",
        "description": "Topic Modeling pour colonnes textuelles.",
        "level": "advanced",
        "tags": [
            "skrub",
            "encoding",
            "topics"
        ],
        "theme": "Skrub",
        "category": "4. Encoders Avancés",
        "code": "from skrub import GapEncoder\n\n# Trouve des \"sujets\" latents dans le texte.\n# Utile pour des descriptions de produits, commentaires...\n# Interprétable : on peut voir les mots-clés de chaque topic.\n\nencoder = GapEncoder(n_components=10)\nX_topics = encoder.fit_transform(X[['description']])"
    },
    {
        "id": "joiner",
        "title": "Joiner (Fuzzy Join)",
        "description": "Joindre deux tables même si les clés ne correspondent pas exactement.",
        "level": "advanced",
        "tags": [
            "skrub",
            "join",
            "fuzzy"
        ],
        "theme": "Skrub",
        "category": "5. Jointures Floues & Agrégations",
        "code": "from skrub import Joiner\n\n# Jointure floue (basée sur la similarité de texte)\n# Ex: Joindre \"Coca-Cola\" avec \"Coca Cola Inc.\"\njoiner = Joiner(\n    aux_table=df_info_entreprises, \n    main_key='nom_entreprise', \n    aux_key='nom_societe',\n    match_score=0.8 # Seuil de similarité\n)\n\ndf_enrichi = joiner.fit_transform(df_main)"
    },
    {
        "id": "aggregator",
        "title": "Aggregator",
        "description": "Agréger une table secondaire avant jointure.",
        "level": "advanced",
        "tags": [
            "skrub",
            "aggregation",
            "relational"
        ],
        "theme": "Skrub",
        "category": "5. Jointures Floues & Agrégations",
        "code": "from skrub import Aggregator\n\n# Résume une table liée (ex: commandes) pour la joindre à la table principale (ex: clients)\n# Calcule automatiquement : min, max, sum, mean... pour les colonnes numériques\nagg = Aggregator(\n    main_key='client_id', \n    cols_to_summarize=['montant', 'date']\n)\n\ndf_resumed = agg.fit_transform(df_commandes)"
    },
    {
        "id": "venv",
        "title": "Venv (Standard)",
        "description": "Créer et activer un environnement virtuel.",
        "level": "intermediate",
        "tags": [
            "engineering",
            "env",
            "venv"
        ],
        "theme": "Engineering & Web",
        "category": "1. Environnement Virtuel",
        "code": "import pytest\n\n# 1. Créer l'environnement (dans le dossier du projet)\npython -m venv .venv\n\n# 2. Activer l'environnement\n# Windows :\n.venv\\Scripts\\activate\n# Mac/Linux :\nsource .venv/bin/activate\n\n# 3. Installer des paquets\npip install pandas\n\n# 4. Sauvegarder les dépendances\npip freeze > requirements.txt"
    },
    {
        "id": "pytest_basic",
        "title": "Premier Test avec Pytest",
        "description": "Simple, lisible et puissant.",
        "level": "intermediate",
        "tags": [
            "engineering",
            "testing",
            "pytest"
        ],
        "theme": "Engineering & Web",
        "category": "2. Tests Unitaires (Pytest)",
        "code": "# fichier: test_calcul.py\n\ndef addition(a, b):\n    return a + b\n\ndef test_addition():\n    assert addition(2, 3) == 5\n    assert addition(-1, 1) == 0\n\n# Lancer les tests dans le terminal :\n# pytest"
    },
    {
        "id": "pytest_fixtures",
        "title": "Fixtures (Setup/Teardown)",
        "description": "Préparer des données avant chaque test.",
        "level": "intermediate",
        "tags": [
            "engineering",
            "testing",
            "pytest"
        ],
        "theme": "Engineering & Web",
        "category": "2. Tests Unitaires (Pytest)",
        "code": "import pytest\n\n@pytest.fixture\ndef sample_data():\n    # Setup : Ce code s'exécute avant le test\n    data = {\"id\": 1, \"name\": \"Test\"}\n    return data\n\ndef test_data_name(sample_data):\n    # Le test reçoit le résultat de la fixture\n    assert sample_data[\"name\"] == \"Test\""
    },
    {
        "id": "pytest_parametrize",
        "title": "Parametrize (Le Super-Pouvoir)",
        "description": "Tester 10 cas sans copier-coller 10 fois le code.",
        "level": "intermediate",
        "tags": [
            "engineering",
            "testing",
            "pytest"
        ],
        "theme": "Engineering & Web",
        "category": "2. Tests Unitaires (Pytest)",
        "code": "import pytest\n\ndef classer_age(age):\n    if age < 18: return \"Enfant\"\n    elif age < 65: return \"Adulte\"\n    else: return \"Senior\"\n\n# On définit nos cas de test : (Entrée, Sortie Attendue)\n@pytest.mark.parametrize(\"age_input, expected_label\", [\n    (10, \"Enfant\"),  # Cas 1\n    (30, \"Adulte\"),  # Cas 2\n    (70, \"Senior\"),  # Cas 3\n    (17, \"Enfant\"),  # Cas Limite\n    (18, \"Adulte\"),  # Cas Limite\n])\ndef test_classer_age(age_input, expected_label):\n    # Ce test sera lancé 5 fois avec des valeurs différentes\n    assert classer_age(age_input) == expected_label"
    },
    {
        "id": "logging_practice",
        "title": "Mise en place Complète",
        "description": "Le code prêt à l'emploi.",
        "level": "intermediate",
        "tags": [
            "engineering",
            "logging",
            "implementation"
        ],
        "theme": "Engineering & Web",
        "category": "3. Logging (vs Print)",
        "code": "import logging\n\n# 1. Configuration (À faire une seule fois au début)\nlogging.basicConfig(\n    filename='mon_app.log',       # Fichier de sortie\n    level=logging.INFO,           # Niveau minimum (DEBUG < INFO < WARNING < ERROR)\n    format='%(asctime)s - %(levelname)s - %(message)s' # Format : Date - Niveau - Message\n)\n\ndef division(a, b):\n    logging.info(f\"Tentative de division : {a} / {b}\")\n    try:\n        result = a / b\n        logging.info(f\"Succès : {result}\")\n        return result\n    except ZeroDivisionError:\n        logging.error(\"Erreur : Division par zéro détectée !\")\n        return None\n\n# Test\ndivision(10, 2) # Écrira INFO dans le fichier\ndivision(5, 0)  # Écrira ERROR dans le fichier"
    },
    {
        "id": "vectorization",
        "title": "Vectorisation vs Boucles",
        "description": "Pourquoi il ne faut JAMAIS boucler sur un DataFrame.",
        "level": "intermediate",
        "tags": [
            "engineering",
            "performance",
            "optimization"
        ],
        "theme": "Engineering & Web",
        "category": "4. Optimisation & Performance",
        "code": "import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({'a': range(1000000), 'b': range(1000000)})\n\n# ❌ LENT (Boucle for)\n# for i in range(len(df)):\n#     df.loc[i, 'c'] = df.loc[i, 'a'] + df.loc[i, 'b']\n\n# ✅ RAPIDE (Vectorisation)\ndf['c'] = df['a'] + df['b']\n\n# ✅ ENCORE PLUS RAPIDE (Numpy)\ndf['c'] = df['a'].values + df['b'].values"
    },
    {
        "id": "requests_basic",
        "title": "Requêtes HTTP (Requests)",
        "description": "GET et POST simples.",
        "level": "intermediate",
        "tags": [
            "web",
            "requests",
            "http"
        ],
        "theme": "Engineering & Web",
        "category": "5. APIs & Web",
        "code": "import requests\n\n# --- GET (Récupérer) ---\nresponse = requests.get('https://api.github.com/users/octocat')\n\nif response.status_code == 200:\n    data = response.json() # Convertir JSON -> Dict Python\n    print(f\"User: {data['login']}\")\nelse:\n    print(\"Erreur !\")\n\n# --- POST (Envoyer) ---\npayload = {'key': 'value'}\nr = requests.post('https://httpbin.org/post', json=payload)\nprint(r.json())"
    },
    {
        "id": "requests_session",
        "title": "Requests Session (Le Navigateur)",
        "description": "Garder la connexion et les cookies.",
        "level": "intermediate",
        "tags": [
            "web",
            "requests",
            "http"
        ],
        "theme": "Engineering & Web",
        "category": "5. APIs & Web",
        "code": "import requests\n\n# Création de la session (Ouverture du navigateur)\nwith requests.Session() as s:\n    # 1. Configuration Commune (ex: Token d'authentification)\n    # Ces headers seront envoyés pour TOUTES les requêtes de la session\n    s.headers.update({'Authorization': 'Bearer MON_SUPER_TOKEN'})\n    \n    # 2. Premier appel (ex: Login ou Récupération profil)\n    # La connexion TCP est ouverte et gardée au chaud (Keep-Alive)\n    r1 = s.get('https://api.example.com/me')\n    \n    # 3. Deuxième appel\n    # Plus rapide car on réutilise la même connexion !"
    },
    {
        "id": "fastapi_basic",
        "title": "API avec FastAPI (GET)",
        "description": "Créer une API moderne et rapide.",
        "level": "intermediate",
        "tags": [
            "web",
            "fastapi",
            "api"
        ],
        "theme": "Engineering & Web",
        "category": "5. APIs & Web",
        "code": "from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get(\"/\")\ndef read_root():\n    return {\"Hello\": \"World\"}\n\n@app.get(\"/items/{item_id}\")\ndef read_item(item_id: int, q: str = None):\n    return {\"item_id\": item_id, \"q\": q}\n\n# Lancer le serveur :\n# uvicorn main:app --reload"
    },
    {
        "id": "fastapi_post",
        "title": "API avec FastAPI (POST)",
        "description": "Recevoir des données validées (Pydantic).",
        "level": "intermediate",
        "tags": [
            "web",
            "fastapi",
            "api",
            "pydantic"
        ],
        "theme": "Engineering & Web",
        "category": "5. APIs & Web",
        "code": "from pydantic import BaseModel\n\nclass Item(BaseModel):\n    name: str\n    price: float\n    is_offer: bool = None\n\n@app.post(\"/items/\")\ndef create_item(item: Item):\n    # item est déjà validé et converti en objet Python !\n    return {\"item_name\": item.name, \"item_price\": item.price}"
    },
    {
        "id": "pydantic_io",
        "title": "Entrée / Sortie (La Douane)",
        "description": "Nettoyage automatique des données sales.",
        "level": "intermediate",
        "tags": [
            "data-quality",
            "pydantic",
            "validation"
        ],
        "theme": "Engineering & Web",
        "category": "6. Qualité des Données (Pydantic)",
        "code": "from pydantic import BaseModel, EmailStr, ValidationError\n\n# 1. Le Modèle (Le Douanier)\nclass User(BaseModel):\n    id: int\n    name: str\n    email: EmailStr\n    is_active: bool = True # Valeur par défaut\n\n# 2. Données \"Sales\" (Entrée)\n# Notez : 'id' est un str, 'is_active' est manquant\ninput_data = {\n    \"id\": \"123\", \n    \"name\": \"Alice\",\n    \"email\": \"alice@example.com\"\n}\n\ntry:\n    # 3. Nettoyage & Validation\n    user = User(**input_data)\n    \n    # 4. Données Propres (Sortie)\n    print(f\"ID (int): {user.id} - Type: {type(user.id)}\") \n    # -> ID (int): 123 - Type: <class 'int'>\n    \n    print(user.model_dump())\n    # -> {'id': 123, 'name': 'Alice', 'email': 'alice@example.com', 'is_active': True}\n\nexcept ValidationError as e:\n    print(\"Douane : Données refusées !\")\n    print(e)"
    },
    {
        "id": "bn_install",
        "title": "Installation de pgmpy",
        "description": "Installer la bibliothèque pour les modèles graphiques probabilistes.",
        "level": "beginner",
        "tags": [
            "pgmpy",
            "installation",
            "bayesian"
        ],
        "theme": "Réseaux Bayésiens",
        "category": "1. Fondamentaux",
        "code": "# Installation de pgmpy\n# pip install pgmpy\n\n# Imports de base\nfrom pgmpy.models import BayesianNetwork\nfrom pgmpy.factors.discrete import TabularCPD\nfrom pgmpy.inference import VariableElimination\n\n# Vérification de l'installation\nimport pgmpy\nprint(f\"pgmpy version: {pgmpy.__version__}\")"
    },
    {
        "id": "bn_create_dag",
        "title": "Créer un DAG (Graphe Orienté Acyclique)",
        "description": "Définir la structure du réseau bayésien.",
        "level": "intermediate",
        "tags": [
            "dag",
            "structure",
            "bayesian",
            "pgmpy"
        ],
        "theme": "Réseaux Bayésiens",
        "category": "1. Fondamentaux",
        "code": "from pgmpy.models import BayesianNetwork\n\n# Définition de la structure du réseau\n# Format : liste de tuples (Parent, Enfant)\nmodel = BayesianNetwork([\n    ('Cambriolage', 'Alarme'),\n    ('Tremblement', 'Alarme'),\n    ('Alarme', 'JeanAppelle'),\n    ('Alarme', 'MarieAppelle')\n])\n\n# Afficher les nœuds\nprint(\"Nœuds:\", model.nodes())\n# ['Cambriolage', 'Tremblement', 'Alarme', 'JeanAppelle', 'MarieAppelle']\n\n# Afficher les arêtes\nprint(\"Arêtes:\", model.edges())\n\n# Parents d'un nœud\nprint(\"Parents de Alarme:\", model.get_parents('Alarme'))\n# ['Cambriolage', 'Tremblement']\n\n# Enfants d'un nœud\nprint(\"Enfants de Alarme:\", model.get_children('Alarme'))\n# ['JeanAppelle', 'MarieAppelle']"
    },
    {
        "id": "bn_cpd",
        "title": "Tables de Probabilités Conditionnelles (CPT)",
        "description": "Définir les probabilités P(Enfant | Parents).",
        "level": "intermediate",
        "tags": [
            "cpd",
            "cpt",
            "probability",
            "bayesian",
            "pgmpy"
        ],
        "theme": "Réseaux Bayésiens",
        "category": "1. Fondamentaux",
        "code": "from pgmpy.factors.discrete import TabularCPD\n\n# === CPT pour nœuds SANS parents (prior) ===\ncpd_cambriolage = TabularCPD(\n    variable='Cambriolage',\n    variable_card=2,  # 2 états : [Non, Oui]\n    values=[[0.999], [0.001]]  # P(Non)=0.999, P(Oui)=0.001\n)\n\ncpd_tremblement = TabularCPD(\n    variable='Tremblement',\n    variable_card=2,\n    values=[[0.998], [0.002]]\n)\n\n# === CPT pour nœud AVEC parents ===\n# P(Alarme | Cambriolage, Tremblement)\n# Colonnes = combinaisons des parents\ncpd_alarme = TabularCPD(\n    variable='Alarme',\n    variable_card=2,\n    values=[\n        # P(Alarme=Non | ...)\n        [0.999, 0.71, 0.06, 0.05],\n        # P(Alarme=Oui | ...)\n        [0.001, 0.29, 0.94, 0.95]\n    ],\n    evidence=['Cambriolage', 'Tremblement'],\n    evidence_card=[2, 2]\n)\n# Ordre des colonnes : (C=0,T=0), (C=0,T=1), (C=1,T=0), (C=1,T=1)\n\ncpd_jean = TabularCPD(\n    variable='JeanAppelle',\n    variable_card=2,\n    values=[[0.95, 0.10], [0.05, 0.90]],\n    evidence=['Alarme'],\n    evidence_card=[2]\n)\n\ncpd_marie = TabularCPD(\n    variable='MarieAppelle',\n    variable_card=2,\n    values=[[0.99, 0.30], [0.01, 0.70]],\n    evidence=['Alarme'],\n    evidence_card=[2]\n)\n\n# Ajouter les CPT au modèle\nmodel.add_cpds(cpd_cambriolage, cpd_tremblement, cpd_alarme, cpd_jean, cpd_marie)\n\n# Vérifier la cohérence du modèle\nprint(\"Modèle valide:\", model.check_model())  # True"
    },
    {
        "id": "bn_view_cpd",
        "title": "Afficher une CPT",
        "description": "Visualiser les tables de probabilités.",
        "level": "beginner",
        "tags": [
            "cpd",
            "display",
            "bayesian",
            "pgmpy"
        ],
        "theme": "Réseaux Bayésiens",
        "category": "1. Fondamentaux",
        "code": "# Afficher une CPT spécifique\nprint(model.get_cpds('Alarme'))\n\n# Sortie :\n# +------------+---------------+---------------+---------------+---------------+\n# | Cambriolage| Cambriolage_0 | Cambriolage_0 | Cambriolage_1 | Cambriolage_1 |\n# | Tremblement| Tremblement_0 | Tremblement_1 | Tremblement_0 | Tremblement_1 |\n# +------------+---------------+---------------+---------------+---------------+\n# | Alarme_0   | 0.999         | 0.71          | 0.06          | 0.05          |\n# | Alarme_1   | 0.001         | 0.29          | 0.94          | 0.95          |\n# +------------+---------------+---------------+---------------+---------------+\n\n# Afficher toutes les CPT\nfor cpd in model.get_cpds():\n    print(f\"\\n=== {cpd.variable} ===\")\n    print(cpd)"
    },
    {
        "id": "bn_variable_elimination",
        "title": "Inférence Exacte (Variable Elimination)",
        "description": "Calculer P(Query | Evidence) de manière exacte.",
        "level": "intermediate",
        "tags": [
            "inference",
            "query",
            "bayesian",
            "pgmpy"
        ],
        "theme": "Réseaux Bayésiens",
        "category": "2. Inférence",
        "code": "from pgmpy.inference import VariableElimination\n\n# Créer l'objet d'inférence\ninfer = VariableElimination(model)\n\n# === Query simple ===\n# P(Cambriolage | JeanAppelle=Oui)\nresult = infer.query(\n    variables=['Cambriolage'],\n    evidence={'JeanAppelle': 1}  # 1 = Oui\n)\nprint(result)\n# +---------------+---------------------+\n# | Cambriolage   |   phi(Cambriolage)  |\n# +===============+=====================+\n# | Cambriolage_0 |              0.9844 |\n# | Cambriolage_1 |              0.0156 |\n# +---------------+---------------------+\n\n# === Query avec plusieurs évidences ===\n# P(Cambriolage | JeanAppelle=Oui, MarieAppelle=Oui)\nresult = infer.query(\n    variables=['Cambriolage'],\n    evidence={'JeanAppelle': 1, 'MarieAppelle': 1}\n)\nprint(result)\n# La probabilité de cambriolage augmente !\n\n# === Probabilité jointe ===\n# P(Cambriolage, Tremblement | Alarme=Oui)\nresult = infer.query(\n    variables=['Cambriolage', 'Tremblement'],\n    evidence={'Alarme': 1}\n)\nprint(result)"
    },
    {
        "id": "bn_map_query",
        "title": "MAP Query (Most Probable Explanation)",
        "description": "Trouver l'état le plus probable des variables.",
        "level": "advanced",
        "tags": [
            "map",
            "mpe",
            "inference",
            "bayesian",
            "pgmpy"
        ],
        "theme": "Réseaux Bayésiens",
        "category": "2. Inférence",
        "code": "# MAP = Maximum A Posteriori\n# Trouve l'état le plus probable des variables query\n\n# Quel est l'état le plus probable de Cambriolage et Tremblement\n# sachant que Jean ET Marie ont appelé ?\nmap_result = infer.map_query(\n    variables=['Cambriolage', 'Tremblement'],\n    evidence={'JeanAppelle': 1, 'MarieAppelle': 1}\n)\nprint(\"État le plus probable:\", map_result)\n# {'Cambriolage': 1, 'Tremblement': 0}\n# Interprétation : Probablement un cambriolage, pas un tremblement\n\n# Sans évidence : état a priori le plus probable\nprior_map = infer.map_query(variables=['Cambriolage', 'Alarme'])\nprint(\"A priori:\", prior_map)\n# {'Cambriolage': 0, 'Alarme': 0} - Pas de cambriolage, pas d'alarme"
    },
    {
        "id": "bn_sampling",
        "title": "Inférence Approchée (Échantillonnage)",
        "description": "Monte Carlo sampling pour les grands réseaux.",
        "level": "advanced",
        "tags": [
            "sampling",
            "monte-carlo",
            "bayesian",
            "pgmpy"
        ],
        "theme": "Réseaux Bayésiens",
        "category": "2. Inférence",
        "code": "from pgmpy.sampling import BayesianModelSampling\n\n# Créer le sampler\nsampler = BayesianModelSampling(model)\n\n# === Forward Sampling ===\n# Générer des échantillons selon la distribution jointe\nsamples = sampler.forward_sample(size=1000)\nprint(samples.head())\n#    Cambriolage  Tremblement  Alarme  JeanAppelle  MarieAppelle\n# 0            0            0       0            0             0\n# 1            0            0       0            0             0\n# ...\n\n# Estimer P(Cambriolage=1)\np_cambriolage = samples['Cambriolage'].mean()\nprint(f\"P(Cambriolage) ≈ {p_cambriolage:.4f}\")\n\n# === Rejection Sampling ===\n# Échantillonnage conditionnel (garde seulement les échantillons compatibles)\nsamples_given = sampler.rejection_sample(\n    size=1000,\n    evidence=[('JeanAppelle', 1)]\n)\np_camb_given_jean = samples_given['Cambriolage'].mean()\nprint(f\"P(Cambriolage | JeanAppelle=Oui) ≈ {p_camb_given_jean:.4f}\")"
    },
    {
        "id": "bn_param_learning",
        "title": "Apprentissage des Paramètres (MLE)",
        "description": "Estimer les CPT à partir de données.",
        "level": "advanced",
        "tags": [
            "learning",
            "mle",
            "parameters",
            "bayesian",
            "pgmpy"
        ],
        "theme": "Réseaux Bayésiens",
        "category": "3. Apprentissage",
        "code": "import pandas as pd\nfrom pgmpy.models import BayesianNetwork\nfrom pgmpy.estimators import MaximumLikelihoodEstimator, BayesianEstimator\n\n# === Données d'entraînement ===\ndata = pd.DataFrame({\n    'Pluie':    [1, 1, 0, 0, 1, 0, 1, 0, 0, 1],\n    'Arroseur': [0, 1, 1, 0, 0, 1, 0, 1, 0, 0],\n    'Mouillé':  [1, 1, 1, 0, 1, 1, 1, 1, 0, 1]\n})\n\n# === Définir la structure (DAG connu) ===\nmodel = BayesianNetwork([\n    ('Pluie', 'Mouillé'),\n    ('Arroseur', 'Mouillé')\n])\n\n# === MLE : Maximum Likelihood Estimation ===\nmodel.fit(data, estimator=MaximumLikelihoodEstimator)\nprint(\"=== CPT apprise par MLE ===\")\nprint(model.get_cpds('Mouillé'))\n\n# === Bayesian Estimation (avec prior) ===\n# Utile quand on a peu de données\nmodel_bayes = BayesianNetwork([\n    ('Pluie', 'Mouillé'),\n    ('Arroseur', 'Mouillé')\n])\nmodel_bayes.fit(\n    data, \n    estimator=BayesianEstimator,\n    prior_type='BDeu',  # Prior de Bayesian Dirichlet equivalent uniform\n    equivalent_sample_size=10  # Force du prior\n)\nprint(\"\\n=== CPT apprise par Bayesian Estimation ===\")\nprint(model_bayes.get_cpds('Mouillé'))"
    },
    {
        "id": "bn_structure_learning",
        "title": "Apprentissage de Structure",
        "description": "Découvrir le DAG optimal à partir des données.",
        "level": "advanced",
        "tags": [
            "learning",
            "structure",
            "hill-climbing",
            "bayesian",
            "pgmpy"
        ],
        "theme": "Réseaux Bayésiens",
        "category": "3. Apprentissage",
        "code": "import pandas as pd\nfrom pgmpy.estimators import HillClimbSearch, BicScore, K2Score\n\n# === Données ===\ndata = pd.DataFrame({\n    'A': [0, 1, 1, 0, 1, 0, 1, 1, 0, 0],\n    'B': [0, 1, 1, 0, 1, 1, 1, 1, 0, 0],\n    'C': [0, 1, 1, 0, 1, 1, 1, 1, 0, 1]\n})\n\n# === Hill Climbing avec score BIC ===\nhc = HillClimbSearch(data)\nbest_model = hc.estimate(scoring_method=BicScore(data))\n\nprint(\"Structure découverte:\")\nprint(\"Arêtes:\", best_model.edges())\n\n# === Créer le modèle complet ===\nfrom pgmpy.models import BayesianNetwork\nfrom pgmpy.estimators import MaximumLikelihoodEstimator\n\nmodel = BayesianNetwork(best_model.edges())\nmodel.fit(data, estimator=MaximumLikelihoodEstimator)\n\nprint(\"\\n=== Modèle appris ===\")\nfor cpd in model.get_cpds():\n    print(f\"\\n{cpd.variable}:\")\n    print(cpd)"
    },
    {
        "id": "bn_independence",
        "title": "Tests d'Indépendance (d-séparation)",
        "description": "Vérifier les indépendances conditionnelles.",
        "level": "advanced",
        "tags": [
            "d-separation",
            "independence",
            "bayesian",
            "pgmpy"
        ],
        "theme": "Réseaux Bayésiens",
        "category": "3. Apprentissage",
        "code": "# La d-séparation permet de vérifier quelles variables sont\n# conditionnellement indépendantes dans le graphe\n\n# Dans notre réseau Alarme :\n# Cambriolage ⊥ Tremblement (indépendants a priori)\n# Cambriolage ⊥ Tremblement | Alarme ? (depends on d-separation)\n\n# Vérifier l'indépendance conditionnelle\nfrom pgmpy.models import BayesianNetwork\n\nmodel = BayesianNetwork([\n    ('Cambriolage', 'Alarme'),\n    ('Tremblement', 'Alarme'),\n    ('Alarme', 'JeanAppelle'),\n    ('Alarme', 'MarieAppelle')\n])\n\n# Est-ce que Cambriolage est indépendant de Tremblement ?\n# (sans observation)\nindependencies = model.get_independencies()\nprint(\"Indépendances du modèle:\")\nprint(independencies)\n\n# D-séparation : X et Y sont-ils indépendants sachant Z ?\n# Syntaxe: is_d_separated(X, Y, Z)\nprint(\"\\nCambriolage ⊥ Tremblement ?\", \n      model.is_d_separated('Cambriolage', 'Tremblement', {}))\n# True : marginalement indépendants\n\nprint(\"Cambriolage ⊥ Tremblement | Alarme ?\", \n      model.is_d_separated('Cambriolage', 'Tremblement', {'Alarme'}))\n# False : conditionnellement dépendants (explaining away)"
    }
];
