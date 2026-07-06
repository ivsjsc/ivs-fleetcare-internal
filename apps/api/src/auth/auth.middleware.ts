import { Injectable, NestMiddleware } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { UserRole } from "@fleetcare/types";
import { PrismaService } from "../prisma/prisma.service";
import { RequestWithUser } from "../common/interfaces/request-with-user.interface";
import type { Request, Response } from "express";

type JwtPayload = {
  sub: string;
  organizationId: string;
  email: string;
  role: string;
  name?: string;
  tokenType?: "access" | "refresh";
};

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async use(req: Request, _res: Response, next: (error?: unknown) => void) {
    const request = req as RequestWithUser & Request;
    const token = this.extractBearerToken(request.headers.authorization);

    if (!token) {
      next();
      return;
    }

    try {
      const payload = await this.jwtService.verifyAsync<JwtPayload>(token);
      const user = await this.prisma.user.findUnique({
        where: { id: payload.sub },
        select: {
          id: true,
          organizationId: true,
          email: true,
          role: true,
          profile: true,
        },
      });

      if (user) {
        request.user = {
          id: user.id,
          organizationId: user.organizationId,
          email: user.email,
          role: user.role as UserRole,
          name: this.readProfileName(user.profile) ?? payload.name,
        };
      }
    } catch {
      // Ignore invalid tokens and continue as anonymous.
    }

    next();
  }

  private extractBearerToken(header?: string | null): string | undefined {
    if (!header?.startsWith("Bearer ")) {
      return undefined;
    }

    return header.slice("Bearer ".length).trim();
  }

  private readProfileName(profile: unknown): string | undefined {
    if (!profile || typeof profile !== "object") {
      return undefined;
    }

    const candidate = (profile as { name?: unknown }).name;
    return typeof candidate === "string" ? candidate : undefined;
  }
}
