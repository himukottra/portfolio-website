# Al-Amin Hossain Imon — Personal Portfolio

A simple, text-first personal portfolio built with plain HTML, CSS, and JavaScript. It is designed for GitHub Pages and does not require Node.js, React, or a build step.

## Preview locally

1. Open this folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

You can also open `index.html` directly in a browser, although Live Server is more convenient while editing.

## Add your photograph

Place a portrait image in the `assets` folder and name it `profile-photo.jpg`:

```text
assets/
  favicon.svg
  profile-photo.jpg
```

The image will appear in the introduction. If you use a different filename, update `photoUrl` in `data.js`.

## Update your information

Edit `data.js` to update:

- `profile`: name, location, introduction, contact links, CV, and photo path.
- `projects`: add, remove, or edit project entries.
- `research`: update the research introduction, topics, and research entries.

For each project, `codeUrl` and `projectUrl` are optional. For each research entry, `paperUrl` and `codeUrl` are optional. Leave a value as an empty string (`""`) to hide that link.

## Publish with GitHub Pages

1. Create a public repository named `YOUR-USERNAME.github.io`.
2. Upload the contents of this folder to the repository root. `index.html` must be at the root, not inside another nested folder.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then save.
6. Your website will be available at `https://YOUR-USERNAME.github.io/` after GitHub Pages finishes deploying.

## Updating later

Edit `data.js` locally and commit/push the change to GitHub, or edit `data.js` directly in the GitHub repository. GitHub Pages will publish the update automatically.
