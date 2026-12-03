# Zenith

A plugin based Typescript engine to create apps.

📖 **[Documentation](https://zenith-docs.sidekick-coder.com)**

![Zenith](./screenshots/themes.png)

## Roadmap

- bug: error when list versions when branch don't exist
- bug: when enable plugin and plugin throws an error, the whole app crashes, maybe is better to just disable the plugin and log the error

- refactor: remove old mixins
- refactor: remove unecessary entities

- idea: abstract drive as a plugin or abstract amazon s3 implementations as a plugin
- idea: abstract dashboard as a plugin
- idea: install themes and also allow configure themes from the admin dashboard
- idea: generic component registry (to use to customize front-end pages like add tabs, add buttons, add sections, etc)
- idea: remove config s3, it was not very useful, the idea was not needed filesystem, but since the app will always needs plugin files this feature was not worth it for the maintenance cost
- idea: kill dark theme toggle, since this can be already achieved via themes
