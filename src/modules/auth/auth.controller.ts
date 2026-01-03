import { Controller } from '@nestjs/common'
import { GrpcMethod } from '@nestjs/microservices'
import type {
	SendOtpRequest,
	SendOtpResponse
} from '@shchekotikhincinema/contracts/gen/auth'

import { AuthService } from './auth.service'

@Controller()
export class AuthController {
	constructor(private readonly authService: AuthService) {}

	@GrpcMethod('AuthService', 'SendOtp')
	public async sendOtp(data: SendOtpRequest): Promise<SendOtpResponse> {
		console.log('Received SendOtp request:', data)
		return { ok: true }
	}
}
