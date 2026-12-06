import { CliCommand, repositories } from '@sidekick-coder/zenith-kit/server'

const command = new CliCommand('user:verify')
    .need('db')
    .helpGroup('user')
    .description('verify a user by email or username and password')
    .requiredOption('-i, --id <id>', 'user id')
    .action(async (options: { id: number }) => {
        let user = await repositories.users.findByIdOrFail(Number(options.id))

        user = await repositories.users.verify(user)
        
        command.object(user)
    })

export default command
