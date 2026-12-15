# Studio Themes

Twelve workbench and terminal themes for Tunnelde, with eight dark and four light palettes. The first three are Studio originals; the rest adapt the workbench colors of widely used Visual Studio Code themes.

| Theme | Appearance | Palette source |
| --- | --- | --- |
| **Cobalt Dusk** | Dark | Studio original |
| **Cobalt Contrast** | Dark | Studio original |
| **Porcelain** | Light | Studio original |
| **Dark Modern** | Dark | Visual Studio Code default theme |
| **Light Modern** | Light | Visual Studio Code default theme |
| **One Dark Pro** | Dark | One Dark Pro |
| **Dracula** | Dark | Dracula Official |
| **GitHub Dark** | Dark | GitHub Theme |
| **GitHub Light** | Light | GitHub Theme |
| **Catppuccin Mocha** | Dark | Catppuccin for VSCode |
| **Catppuccin Latte** | Light | Catppuccin for VSCode |
| **Tokyo Night** | Dark | Tokyo Night |

Each palette supplies the workbench background, activity bar, sidebar, title bar, tab bar, editor, panel, status bar, terminal background, terminal foreground and terminal cursor. The palettes preserve the source themes' characteristic surfaces and accents while using the bounded eleven-color contract supported by Tunnelde. They do not include source-code token colors or arbitrary CSS.

Install the package from the marketplace, a local folder, or a ZIP archive. Open its plugin details, then select **Apply theme** beside the theme you want. Applying a theme takes effect immediately and replaces your current appearance, accent, and region color overrides; other preferences stay as configured. You can customize individual colors afterward in Settings → Appearance.

This is a pure theme package. It contains no executable entry point, commands, or views and needs no Node runtime or startup step. Installing the package does not change your current theme. Removing it leaves your selected colors in place.

The adapted Visual Studio Code theme palettes are MIT-licensed. Source repositories, pinned revisions, and copyright notices are recorded in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Theme names identify their visual inspiration and do not imply endorsement by the upstream projects.

## Independent development

`npm ci --ignore-scripts` → `npm run build` → `npm run verify` → `npm run package`. Push a matching `vX.Y.Z` tag to publish this plugin independently. The Hub distributes the release URL and SHA-256; it does not build this package.
