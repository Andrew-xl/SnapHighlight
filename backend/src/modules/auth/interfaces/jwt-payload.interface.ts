export interface jwtPayload {
  sub: string; // user id
  email: string;
  iat?: number;
  exp?: number;
}
