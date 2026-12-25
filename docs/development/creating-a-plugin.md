# Creating a plugin

## Starter template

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

## Plugin id

Plugins are required to have a unique id, whe recomend to use ulid, you can generate a new ulid with the following command

```sh
npx zenith utils:ulid 
````

With the id ready you only need add it to the `zenith.config.yml`


```yaml
id: "01KRKSDD5BFHDMCKKD2C53DGBA" # unique plugin id
name: "My Plugin" 
...
```
With everything set up you can now run the plugin with the following command

```sh
npm run dev  # alias to npx zenith serve
```

## Executing zenith commands 

To execute zenith commands you can use `npx`

```sh
npx zenith route:list # list all routes
```

zenith-kit package will automatically map to zenith

Your custom commands will also be available this way

```sh
npx zenith my-command # run my custom command
```

## Building for production 
To build the plugin for production you can use the following command

```sh
npm run build # alias to npx zkit build
```

## Notes

- `config` folder is stored the zenith config files
- `storage` folder is zenith storage folder
- `src` folder that is loaded in development
- `dist` folder that is loaded in production
