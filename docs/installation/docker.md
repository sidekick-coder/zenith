# Docker

Zenith is docker friendly, you can run it in a container for production environments


```yml
services:
    app:
        image: sidekickcoder/zenith:latest
        ports:
            - 3000:3000
        volumes:
            # persistent data volume
            - .volumes/app/data:/app/data
```
