# Router

## File patterns

Route paths are generated from route file names. Use `router.addFile()` to
register an individual server route and verify how its file name maps to a URL.

### Server

The server removes the TypeScript or JavaScript extension and converts
bracketed parameters into route parameters:

| File | Request method | Route |
| --- | --- | --- |
| `index.ts` | `GET` | `/` |
| `users.ts` | `GET` | `/users` |
| `users.post.ts` | `POST` | `/users` |
| `users/[id].ts` | `GET` | `/users/:id` |
| `users/[id].put.ts` | `PUT` | `/users/:id` |
| `users/[id].patch.ts` | `PATCH` | `/users/:id` |
| `users/[id].delete.ts` | `DELETE` | `/users/:id` |
| `users/[id].update.ts` | `PUT` and `PATCH` | `/users/:id` |
| `files/[...path].ts` | `GET` | `/files/*path` |

```ts
import path from 'node:path';

router.addFile(path.resolve(import.meta.dirname, 'api/users.post.ts'), {
    prefix: '/api',
    source: 'myplugin',
});
```

This registers `POST /api/users`. The other methods use the suffixes shown in
the table; `.update` registers both `PUT` and `PATCH` for the same route.

### Client

Client page paths are generated from the keys returned by
`import.meta.glob`. The `.vue` extension is removed, `[id]` becomes `:id`, and
`index.vue` represents the parent path:

| File | Route |
| --- | --- |
| `pages/index.vue` | `/` |
| `pages/queue.vue` | `/queue` |
| `pages/playlists/[id].vue` | `/playlists/:id` |

Register an individual page with `router.addFile()`:

```ts
router.addFile('../pages/playlists/[id].vue', component, {
    prefix: '/jukebox',
    layout: 'jukebox',
});
```

## Route sources

`router.addSource(source)`

Sources are a collection of route files that are automatically registered by
the router.

This is useful for plugins to organize their server API routes and client pages
in separate folders.

### Server

On the server, pass the route directory, a source id, and an optional prefix to
`addSource`.

```ts
import path from 'node:path';

router.addSource({
    id: 'myplugin',
    directory: path.resolve(import.meta.dirname, '..', 'api'),
    prefix: '/api/myplugin',
});
```

The router scans the directory and registers the route modules under the
specified prefix.

### Client

On the client, pass the Vue page modules from `import.meta.glob` as `files`.
Use `strip` to remove path segments, `prefix` to mount the pages below a
common path, and `layout` to set the layout metadata.

```ts
import type { DefineComponent } from 'vue';

router.addSource({
    files: import.meta.glob<DefineComponent>('../pages/**/*.vue'),
    strip: ['pages'],
    prefix: '/myplugin',
    layout: 'myplugin',
});
```

The Jukebox plugin uses this source to register its pages below `/myplugin`.

