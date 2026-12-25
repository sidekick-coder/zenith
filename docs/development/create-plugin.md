# Creating a plugin

To start creating a plugin you can start by cloning the [plugin starter repository](https://github.com/sidekick-coder/zenith-plugin-starter)

```sh
git clone \
    https://github.com/sidekick-coder/zenith-plugin-starter \
    my-plugin
``` 

Install the dependencies

```sh
npm install
```

Then generate an `ulid` id for the plugin

```sh
npx zenith utils:ulid 
````

Put the output on id property in `zenith.config.yml`


```yaml
id: "01KRKSDD5BFHDMCKKD2C53DGBA" # unique plugin id
name: "My Plugin" 
...
```

`Optionally` you can set env vars to add other plugins and/or watch directories

This allows you to work with multiple plugins at the same time, and also watch for changes in other directories

```sh
ZENITH_SERVER_WATCH=src/server:src/shared
ZENITH_PLUGIN=../zenith-plugin-admin:../zenith-plugin-design
```

Then you can start the development server with the following command

```sh
npm run dev  # alias to npx zenith-server
```

You can already open the zenith in your browser at `http://localhost:3000` and make the setup normally

After the setup then you can navigate to your plugin details page and enable the plugin development mode, then enable the plugin.

After server restart plugin will be loaded in development mode, and you can start developing your plugin.
