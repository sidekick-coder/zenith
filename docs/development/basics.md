# Basics

Plugins are the main way to extend Zenith's functionality. They can add new features, modify existing behavior, and integrate with external services.

## Entrypoint

Plugins have one entrypoint for `server` side and `client` side.

They are located in `src/server/index.ts` and `src/client/index.ts` respectively and are called when the plugin is enabled.

In the entrypoint files is where you can register your plugin's event sources, migrations, routes, and repositories, etc....

But Since Zenith is heavly based on dependency injection, not everything will be available when the entrypoint is called

For example when the entrypoint is called there is still no database, router, etc...

So it always recommended to work with events, since those will be guaranteed to be called when the dependencies are ready to use.

```ts
export default definePlugin(async () => {
    emmitter.on('database:ready', ({ database }) => {
        // database is safe to use
    })
});
```

### Server

The server entrypoint runs in Node.js and can use server-only APIs such as
filesystem paths, database services, and server event sources.

```ts
// src/server/index.ts
import path from 'node:path';
import { definePlugin } from '@sidekick-coder/zenith-kit/shared';
import { emmitter } from '@sidekick-coder/zenith-kit/server';

export default definePlugin(async () => {
    await emmitter.addSource({
        id: 'myplugin',
        directory: path.resolve(import.meta.dirname, 'events'),
    });
});
```

Use `import.meta.dirname` to resolve files relative to the server entrypoint.
The server source loader reads modules from the filesystem at runtime.

### Client

The client entrypoint runs in the browser bundle. It should use client-safe
imports and Vite's `import.meta.glob` for loading source modules.

```ts
// src/client/index.ts
import { definePlugin } from '@sidekick-coder/zenith-kit/shared';
import { emmitter } from '@sidekick-coder/zenith-kit/client';

export default definePlugin(async () => {
    await emmitter.addSource({
        id: 'myplugin',
        files: import.meta.glob('./events/*.ts'),
    });
});
```

The client source loader receives the modules included in the bundle, so server
modules and Node-only APIs must not be imported from this entrypoint.

Keep server-only and client-only code in their respective directories. Shared
types and utilities can be imported from a common `shared` directory when they
do not depend on a runtime-specific API.

## Versioning

Plugins are distributed as Git repositories.

The repository contains the plugin metadata and the built `dist` directory used
by Zenith in production.

The selected branch or commit identifies the plugin version.

Installing a plugin clones its repository:

```sh
git clone --branch release https://example.com/myplugin.git plugins/myplugin
```

Updating an installed plugin fetches new commits from the remote repository:

```sh
git -C plugins/myplugin fetch origin
git -C plugins/myplugin switch release
git -C plugins/myplugin pull --ff-only
```

Because versions are Git commits, the plugin can be pinned to a specific
commit when a stable deployment is required.

Fetching updates the local repository history without changing the checked-out
version until the desired branch or commit is selected.
