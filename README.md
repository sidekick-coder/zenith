# Zenith

A plugin based Typescript engine to create apps.

📖 **[Documentation](https://zenith-docs.sidekick-coder.com)**

![Zenith](./screenshots/themes.png)

## Roadmap

- bug: error when list versions when branch don't exist
- bug: when enable plugin and plugin throws an error, the whole app crashes, maybe is better to just disable the plugin and log the error
- bug: all routes are root when using route:listing
- bug: when usign config var templates("${{ data_path }}"), in runtime the variable is not replaced, and also in forms it should the template not the value
- bug: when plugin dont have a .git repo the app crashes

- refactor: remove old mixins
- refactor: remove unecessary entities
- refactor: remove old drive files
- refactor: for plugins use npm package version + git commit hash as identifier, this is better for ui and validation 

- idea: abstract drive as a plugin or abstract amazon s3 implementations as a plugin
- idea: abstract dashboard as a plugin
- idea: install themes and also allow configure themes from the admin dashboard
- idea: generic component registry (to use to customize front-end pages like add tabs, add buttons, add sections, etc)
- idea: remove config s3, it was not very useful, the idea was not needed filesystem, but since the app will always needs plugin files this feature was not worth it for the maintenance cost
- idea: kill dark theme toggle, since this can be already achieved via themes
- idea: for marketplace items is better not to depend on branches, maybe would be better to list all branches when browsing
