import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Request,
  UseGuards,
  UsePipes,
} from '@nestjs/common';

import { RbacGuard } from '@modules/rbac/application/guards/rbac.guard';
import { AuthGuard } from '@modules/auth/application/guards/auth.guard';
import { UserAuthenticateUseCase } from '@modules/auth/application/useCases/user-authenticate/user-authenticate.use-case';
import {
  SignInDto,
  SignInSchema,
} from '@modules/auth/application/useCases/user-authenticate/user-authenticate.dto';
import { I18nZodValidationPipe } from '@shared/infra/http/pipes/i18nzod-validation.pipe';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import {
  ForgotPasswordDto,
  ForgotPasswordSchema,
} from '@modules/auth/application/useCases/forgot-password/forgot-password.dto';
import { ForgotPasswordUseCase } from '@modules/auth/application/useCases/forgot-password/forgot-password.use-case';
import {
  ValidateTokenDto,
  ValidateTokenSchema,
} from '@modules/auth/application/useCases/validate-token/validate-token.dto';
import { ValidateTokenUseCase } from '@modules/auth/application/useCases/validate-token/validate-token.use-case';
import {
  ResetPasswordDto,
  ResetPasswordSchema,
} from '@modules/auth/application/useCases/reset-password/reset-password.dto';
import { ResetPasswordUseCase } from '@modules/auth/application/useCases/reset-password/reset-password.use-case';
import { UserProfileUseCase } from '@modules/auth/application/useCases/user-profile/user-profile.use-case';

class MeResponseDto {
  id: string;
  email: string;
  name: string;
  roles: string[];
}

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private userAuthenticateUseCase: UserAuthenticateUseCase,
    private forgotPasswordUseCase: ForgotPasswordUseCase,
    private validateTokenUseCase: ValidateTokenUseCase,
    private resetPasswordUseCase: ResetPasswordUseCase,
    private userProfileUseCase: UserProfileUseCase,
  ) {}

  @Post('signin')
  @UsePipes(I18nZodValidationPipe(SignInSchema))
  async signin(@Body() body: SignInDto) {
    return this.userAuthenticateUseCase.signin(body);
  }

  @UseGuards(AuthGuard, RbacGuard)
  @Get('me')
  @ApiBearerAuth()
  @ApiOkResponse({
    description: 'Usuário autenticado com dados completos',
    type: MeResponseDto,
  })
  async me(@Request() request) {
    return this.userProfileUseCase.execute(request.user.id);
  }

  @Post('forgot-password')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Solicitar código de redefinição de senha' })
  @ApiResponse({
    status: 204,
    description:
      'Se o e-mail existir na base, um código de redefinição será enviado.',
  })
  async forgotPassword(
    @Body(I18nZodValidationPipe(ForgotPasswordSchema))
    body: ForgotPasswordDto,
  ): Promise<void> {
    return this.forgotPasswordUseCase.execute(body.email);
  }

  @Post('validate-code')
  @ApiOperation({ summary: 'Validar código de redefinição de senha' })
  @ApiResponse({ status: 200, description: 'Código válido.' })
  @ApiResponse({ status: 401, description: 'Código inválido ou expirado.' })
  async validateCode(
    @Body(I18nZodValidationPipe(ValidateTokenSchema))
    body: ValidateTokenDto,
  ) {
    return this.validateTokenUseCase.execute(body.token);
  }

  @Post('reset-password')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Redefinir a senha com um código válido' })
  @ApiResponse({ status: 204, description: 'Senha alterada com sucesso.' })
  @ApiResponse({ status: 401, description: 'Código inválido ou expirado.' })
  async resetPassword(
    @Body(I18nZodValidationPipe(ResetPasswordSchema))
    body: ResetPasswordDto,
  ): Promise<void> {
    return this.resetPasswordUseCase.execute(body);
  }
}
