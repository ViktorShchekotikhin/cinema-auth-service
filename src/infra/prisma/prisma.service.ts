import {
	Injectable,
	Logger,
	OnModuleDestroy,
	OnModuleInit
} from '@nestjs/common'
import { PrismaPg } from '@prisma/adapter-pg'

import { PrismaClient } from '../../../prisma/generated/client'

@Injectable()
export class PrismaService
	extends PrismaClient
	implements OnModuleInit, OnModuleDestroy
{
	private readonly logger = new Logger(PrismaService.name)

	constructor() {
		const adapter = new PrismaPg(process.env.POSTGRES_URI)
		super({ adapter })
	}

	public async onModuleInit() {
		const start = Date.now()
		this.logger.log('Connecting to the database...')
		try {
			await this.$connect()
			const duration = Date.now() - start
			this.logger.log(`Connected to the database in ${duration}ms`)
		} catch (error) {
			this.logger.error(
				'Failed to connect to the database',
				error instanceof Error ? error.stack : ''
			)
			throw error
		}
	}

	public async onModuleDestroy() {
		this.logger.log('Disconnecting from the database...')
		try {
			await this.$disconnect()
			this.logger.log('Disconnected from the database')
		} catch (error) {
			this.logger.error(
				'Failed to disconnect from the database',
				error instanceof Error ? error.stack : ''
			)
			throw error
		}
	}
}
