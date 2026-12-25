# Deploy

Build instructions are covered in the [Build](./build) guide. In production,
Zenith loads plugins from their `dist` directories instead of their source
directories.

## Prepare a plugin

A distributable plugin must have a branch containing its production `dist`
folder. The release script prepares this branch from a clean build:

```sh
node bin/release.ts
```

This script copy your plugin repository to a temporary directory, generate a production build, update/create the `release` branch and merge branch changes back to the source repository.

Existing release files are replaced by the new build, but the branch itself and its Git history are preserved. 

Each run adds a new release commit, so previous versions remain available, this allows to roll back to a previous version if needed
and create a nice version history for the plugin.

```sh
# Release versions use the plugin package version and the source Git hash:
v0.1.0-1934fdc
v0.1.0-7ac42e1
v0.2.0-c91d8f4
```

The resulting branch contains the current version's build artifacts with the
plugin metadata:

```text
plugin/
├── dist/
│   ├── server/
│   ├── client-node/
│   └── client-browser/
├── package.json
└── zenith.config.yml
```

## Distribute a plugin

### Remote repository

Push the `release` branch to any Git remote. The plugin can be installed from
that repository and branch, as long as it contains the built `dist` folder.

```sh
git push origin release
```

### Bundle file

For distribution without a remote repository, create a Git bundle containing
the repository refs:

```sh
node bin/bundle.ts
```

This script simple run `git bundle` under the hood that 
is a navite git command to create a single file containing a git repository history and refs.

The file is saved in a `out` folder and the bundle can be copied and installed wherever the plugin is deployed. 

```sh
# bundle file is created in the plugin root directory
out/plugin-v0.1.0-1934fdc.bundle
````
