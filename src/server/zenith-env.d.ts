export { } 

declare module '@sidekick-coder/zenith-kit/server' {
    interface MiddlewareContract {
        authorize(payload: {
            action: string
            subject: string
            conditions?: Record<string, any>
        }): Promise<boolean>
    }
}
