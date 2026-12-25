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

## EventContract 

This interface is used to extend and declare emmitted events and their payload types

Plugins can extend this interface to declare their own events and payload types, allowing for type-safe event handling throughout their code.

To use it you just need to create a `zenith-env.d.ts` file in your plugin source code and extend the `EventContract` interface.

```ts
export {}

// src/server/zenith-env.d.ts
declare module '@sidekick-coder/zenith/server' {
    export interface EventContract {
        'order:placed': { orderId: number; userId: number };
    }
}
```

For client side you just use the client side context

```ts
export {}

// src/client/zenith-env.ts
declare module '@sidekick-coder/zenith/client' {
    export interface EventContract {
        'order:placed': { orderId: number; userId: number };
    }
}
```
