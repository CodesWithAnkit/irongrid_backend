import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Response, Request } from 'express';
import { ConfigService } from '@nestjs/config';
import { AuthGuard } from '@nestjs/passport';
import { ApiCookieAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService, private readonly config: ConfigService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() body: LoginDto, @Res({ passthrough: true }) res: Response) {
    const { user, tokens } = await this.authService.login(body.email, body.password);

    const isProd = this.config.get<string>('NODE_ENV') === 'production';
    const configuredDomain = this.config.get<string>('COOKIE_DOMAIN');
    const sameSite: 'lax' | 'strict' | 'none' = isProd ? 'none' : 'lax';
    const baseCookie = {
      httpOnly: true,
      secure: isProd,
      sameSite,
      path: '/',
    } as const;

    const withDomain = (opts: any) =>
      configuredDomain && configuredDomain !== 'localhost' ? { ...opts, domain: configuredDomain } : opts;

    res.cookie('accessToken', tokens.accessToken, withDomain({ ...baseCookie, maxAge: 15 * 60 * 1000 }));
    res.cookie('refreshToken', tokens.refreshToken, withDomain({ ...baseCookie, maxAge: 7 * 24 * 60 * 60 * 1000 }));

    return { user };
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  async logout(@Res({ passthrough: true }) res: Response) {
    const isProd = this.config.get<string>('NODE_ENV') === 'production';
    const configuredDomain = this.config.get<string>('COOKIE_DOMAIN');
    const sameSite: 'lax' | 'strict' | 'none' = isProd ? 'none' : 'lax';
    const baseCookie = { httpOnly: true, sameSite, path: '/' } as const;
    const withDomain = (opts: any) =>
      configuredDomain && configuredDomain !== 'localhost' ? { ...opts, domain: configuredDomain } : opts;

    res.clearCookie('accessToken', withDomain(baseCookie));
    res.clearCookie('refreshToken', withDomain(baseCookie));
    return { ok: true };
  }

  @Post('refresh')
  @UseGuards(AuthGuard('jwt-refresh'))
  @HttpCode(HttpStatus.OK)
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const payload = (req as any).user as { sub: number; email: string };
    const tokens = this.authService.issueTokens(payload.sub, payload.email);

    const isProd = this.config.get<string>('NODE_ENV') === 'production';
    const configuredDomain = this.config.get<string>('COOKIE_DOMAIN');
    const sameSite: 'lax' | 'strict' | 'none' = isProd ? 'none' : 'lax';
    const baseCookie = {
      httpOnly: true,
      secure: isProd,
      sameSite,
      path: '/',
    } as const;
    const withDomain = (opts: any) =>
      configuredDomain && configuredDomain !== 'localhost' ? { ...opts, domain: configuredDomain } : opts;

    res.cookie('accessToken', tokens.accessToken, withDomain({ ...baseCookie, maxAge: 15 * 60 * 1000 }));
    res.cookie('refreshToken', tokens.refreshToken, withDomain({ ...baseCookie, maxAge: 7 * 24 * 60 * 60 * 1000 }));

    return { ok: true };
  }

  @Get('me')
  @ApiCookieAuth('accessToken')
  @UseGuards(AuthGuard('jwt'))
  async me(@Req() req: Request) {
    const payload = (req as any).user as { sub: number };
    return this.authService.getProfile(payload.sub);
  }
}
