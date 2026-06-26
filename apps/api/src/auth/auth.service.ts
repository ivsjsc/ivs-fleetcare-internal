import { Injectable } from "@nestjs/common";
import { RequestUser } from "../common/interfaces/request-user.interface";
import { LoginDto } from "./dto/login.dto";
import { RefreshTokenDto } from "./dto/refresh-token.dto";

@Injectable()
export class AuthService {
  login(dto: LoginDto) {
    return {
      endpoint: "auth.login",
      email: dto.email,
      implemented: false,
    };
  }

  logout() {
    return {
      endpoint: "auth.logout",
      implemented: false,
    };
  }

  refresh(dto: RefreshTokenDto) {
    return {
      endpoint: "auth.refresh",
      hasRefreshToken: Boolean(dto.refreshToken),
      implemented: false,
    };
  }

  me(user?: RequestUser) {
    return {
      endpoint: "auth.me",
      user: user ?? null,
      implemented: false,
    };
  }
}
