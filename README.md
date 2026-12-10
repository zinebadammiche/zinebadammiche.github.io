# Zineb Adammiche — Portfolio (React + TypeScript)

## Publication sur GitHub Pages

1. Sauvegarder l'ancien `index.html` si nécessaire. Extraire l'archive. À la racine du repository `zinebadammiche.github.io`, déposer `index.html`, `package.json`, `tsconfig.json`, `.gitignore`, `src/`, `public/` et `.github/` (pas le dossier parent). Remplacer l'ancien index.html.
2. Conserver `assets/profile.jpg` et `assets/cv.pdf` déjà présents. Le workflow les copie vers `public/assets/` pendant le build. Pour les futures mises à jour, préférer `public/assets/profile.jpg` et `public/assets/cv.pdf`. Utiliser la photo originale en haute résolution, non recadrée. L'image du CV envoyée en capture n'est pas utilisée.
3. Le dossier `.github` est parfois caché : vérifier dans GitHub que `.github/workflows/deploy.yml` existe. Sinon créer ce fichier via Add file > Create new file et copier le contenu de `deploy.yml` de l'archive.
4. Settings > Pages > Build and deployment > Source : **GitHub Actions** (plus Deploy from a branch).
5. Dans Actions, ouvrir « Deploy portfolio to GitHub Pages », vérifier le dernier run ou cliquer Run workflow si nécessaire. Le site sera à https://zinebadammiche.github.io quand le déploiement réussira.

## Développement local

Installer Node.js 22 (22.12 ou supérieur), ouvrir un terminal à la racine, puis :

```sh
npm install
npm run dev
```

Pour tester localement avec la photo et le CV, les placer dans `public/assets/`. Pour préparer la version de production : `npm run build`, puis `npm run preview`.

## Modifier le contenu

- `src/data.ts` : projets, expériences, publications, certificats, compétences et formation. Ajouter un `link` / `linkLabel` à un projet, ou `url` à un certificat quand le lien réel est disponible.
- `src/main.tsx` : structure et composants React.
- `src/styles.css` : mise en page, couleurs, photo (`object-fit: contain`), responsive, thèmes.
- Les projets sont des fiches descriptives, pas des dépôts sources. Ajouter les liens GitHub publics après vérification et autorisation de publication des projets de stage. Les certificats Udemy et Oracle reprennent les intitulés connus ; confirmer les noms officiels. Le parcours Redis for AI n'est pas ajouté comme acquis.

## Vérification

La syntaxe des fichiers TypeScript a été vérifiée avec le compilateur local. La compilation complète et les tests navigateur nécessitent les dépendances npm, indisponibles dans l'environnement de création (accès au registre npm bloqué). Le workflow GitHub Actions effectue la vérification TypeScript et la compilation réelle avant publication.
