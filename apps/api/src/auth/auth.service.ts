import { UnauthorizedException, Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcryptjs";
import { PrismaService } from "../prisma/prisma.service";
import { RequestUser } from "../common/interfaces/request-user.interface";
import { LoginDto } from "./dto/login.dto";
import { RefreshTokenDto } from "./dto/refresh-token.dto";

type AuthTokenPayload = {
  sub: string;
  organizationId: string;
  email: string;
  role: string;
  name?: string;
  tokenType: "access" | "refresh";
};

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
      select: {
        id: true,
        organizationId: true,
        email: true,
        role: true,
        passwordHash: true,
        profile: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException("Invalid credentials");
    }

    return this.createAuthResponse({
      sub: user.id,
      organizationId: user.organizationId,
      email: user.email,
      role: user.role,
      name: this.readProfileName(user.profile),
    });
  }

  logout() {
    return {
      success: true,
    };
  }

  async refresh(dto: RefreshTokenDto) {
    try {
      const payload = await this.jwtService.verifyAsync<AuthTokenPayload>(
        dto.refreshToken,
      );

      if (payload.tokenType !== "refresh") {
        throw new UnauthorizedException("Invalid refresh token");
      }

      return this.createAuthResponse({
        sub: payload.sub,
        organizationId: payload.organizationId,
        email: payload.email,
        role: payload.role,
        name: payload.name,
      });
    } catch {
      throw new UnauthorizedException("Invalid refresh token");
    }
  }

  me(user?: RequestUser) {
    return {
      user: user ?? null,
    };
  }

  private createAuthResponse(payload: Omit<AuthTokenPayload, "tokenType">) {
    const accessToken = this.jwtService.sign({
      ...payload,
      tokenType: "access",
    });
    const refreshToken = this.jwtService.sign({
      ...payload,
      tokenType: "refresh",
    });

    return {
      accessToken,
      refreshToken,
      tokenType: "Bearer",
      user: {
        id: payload.sub,
        organizationId: payload.organizationId,
        email: payload.email,
        role: payload.role,
        name: payload.name ?? null,
      },
    };
  }

  private readProfileName(profile: unknown): string | undefined {
    if (!profile || typeof profile !== "object") {
      return undefined;
    }

    const candidate = (profile as { name?: unknown }).name;
    return typeof candidate === "string" ? candidate : undefined;
  }
}
