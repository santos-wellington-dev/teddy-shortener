import { sign, verify } from 'jsonwebtoken';

import { environment } from '../../../shared/container/providers/environment/env';

interface CreateTokenParams {
  email: string;
  name: string;
  sub: string;
}

export interface DecodedToken {
  email: string;
  name: string;
  sub: string;
  iat: number;
  exp: number;
}

export function createToken(parameters: CreateTokenParams) {
  return sign(parameters, environment.APP_SECRET ?? '', {
    expiresIn: '1d',
  });
}

export function verifyToken(token: string) {
  return verify(token, environment.APP_SECRET ?? '') as DecodedToken;
}
