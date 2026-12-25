# Events

App events are handle by `emmitter` service. 

The service allow to emit and listen to events throughout the application.

```ts 
import { emmitter } from '@sidekick-coder/zenith/server';

emmitter.on('user:created', ({ user }) => {
    console.log('New user created:', user);
});
```

## Listening to events 

To listen to an event, use the `emmitter.on(eventName, handler)` method. The `handler` function will receive the payload of the event as an argument.

```ts
emmitter.on('order:placed', ({ orderId, userId }) => {
    console.log(`Order ${orderId} placed by user ${userId}`);
});
```

## Emitting events 
To emit an event, use the `emmitter.emit(eventName, payload)` method. The `payload` can be any data you want to pass to the listeners.

```ts
emmitter.emit('user:created', { user: { id: 1, name: 'Alice' } });
```

## Defining listeners

`defineListener(eventName, listener, options?)` 

This is a util to help create a listener with a type-safe event name and payload.

> This util only returns a listener function, it does not register it. You need to register it with `emmitter.on` or `emmitter.addSource`.


```ts
import path from 'node:path';
import { defineListener } from '@sidekick-coder/zenith-kit/server';

const definition = defineListener('router:registered', ({ router }) => {
    // type-safe access to router instance
});
```

For direct registration, pass the returned listener to `emmitter.on`:

```ts
import { emmitter } from '@sidekick-coder/zenith-kit/server';
import { defineListener } from '@sidekick-coder/zenith-kit/server';

const def = defineListener("user:created", ({ user }) => {
    console.log('New user created:', user);
});

emmitter.on(def.event, def.listener, def.options);
```

## Event sources

`emmitter.addSource(source)`

Sources are simple a collection of files to automatically register event listeners

This is useful for plugins to organize their event listeners in a single folder and register them all at once.

### Server

On the server, pass the source directory to `addSource`. 

```ts
import path from 'node:path';
import { emmitter } from '@sidekick-coder/zenith-kit/server';

await emmitter.addSource({
    id: 'myplugin',
    directory: path.resolve(import.meta.dirname, 'events'),
});
```

### Client

On the client, pass the result of `import.meta.glob` as `files`.

```ts
import { emmitter } from '@sidekick-coder/zenith-kit/client';

await emmitter.addSource({
    id: 'myplugin',
    files: import.meta.glob('./events/*.ts'),
});
```

## EventContract 

This interface is used to extend and declare emmitted events and their payload types

Plugins can extend this interface to declare their own events and payload types, allowing for type-safe event handling throughout their code.


### Server 

To use it in server side you just need to create a `zenith-env.d.ts` file in your plugin source code and extend the `EventContract` interface.

```ts
export {}

// src/server/zenith-env.d.ts
declare module '@sidekick-coder/zenith/server' {
    export interface EventContract {
        'order:placed': { orderId: number; userId: number };
    }
}
```

### Client

For client side is the same, just create a `zenith-env.d.ts` file in your plugin source code and extend the `EventContract` interface.

```ts
export {}

// src/client/zenith-env.ts
declare module '@sidekick-coder/zenith/client' {
    export interface EventContract {
        'cart:item:added': { itemId: number};
    }
}
```
