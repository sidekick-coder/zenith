# Development

To start developing zenith plugins you first need to decide what kind of plugin you want to create, there are basically 3 types of plugins:


## Feature plugins 

These are plugins that add one or more features to the zenith and expose methods for other plugins to use

They can be used alone or as dependencies for other plugins.

An example is [zenith-plugin-desing](https://github.com/sidekick-coder/zenith-plugin-design) that adds a design system to zenith.

It exposes a facade to manage design systems, tokens, colors, pallets, fonts, etc... 

And it is used by [zenith-plugin-admin](https://github.com/sidekick-coder/zenith-plugin-admin) and [zenith-plugin-jukebox](https://github.com/sidekick-coder/zenith-plugin-jukebox) to add theming capabilities to their ui elements.

Examples: 

- [zenith-plugin-storage](https://github.com/sidekick-coder/zenith-plugin-storage) adds a storage service to zenith
- [zenith-plugin-design](https://github.com/sidekick-coder/zenith-plugin-design) add design system management to zenith
- [zenith-plugin-localization](https://github.com/sidekick-coder/zenith-plugin-localization) adds localization support to zenith
- [zenith-plugin-mail](https://github.com/sidekick-coder/zenith-plugin-mail) adds a mail service to zenith
- [zenith-plugin-queue](https://github.com/sidekick-coder/zenith-plugin-queue) adds a queue service the zenith
- [zenith-plugin-scheduler](https://github.com/sidekick-coder/zenith-plugin-scheduler) adds a scheduler service to zenith
- [zenith-plugin-authentication](https://github.com/sidekick-coder/zenith-plugin-authentication) adds an authentication service to zenith
- [zenith-plugin-authorization](https://github.com/sidekick-coder/zenith-plugin-authorization) adds access control and permissions to zenith
- etc...

## Extension plugins 

These are plugins that extend the functionality of other plugins.

And of course they depend on the plugin they are extending, so they can't be used alone.

An example is [zenith-plugin-tokens](https://github.com/sidekick-coder/zenith-plugin-tokens) that adds a database table tokens to be used with [zenith-plugin-authentication](https://github.com/sidekick-coder/zenith-plugin-tokens)

## Platform plugins

These are big guys that add a whole new set of features to the platform.

They normally combine feature and extension plugins to create a whole platform inside zenith to manage a specific type of app, like a blog, an ecommerce, a payments system, etc...

One example is [zenith-plugin-admin](https://github.com/sidekick-coder/zenith-plugin-admin) plugin that adds the admin dashboard to zenith and expose facades to add new menu items

Examples:

- [zenith-plugin-admin](https://github.com/sidekick-coder/zenith-plugin-admin) adds an admin dashboard to zenith
- [zenith-plugin-jukebox](https://github.com/sidekick-coder/zenith-plugin-jukebox) adds a music player platform to zenith
