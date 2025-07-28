import type { NextFunction, Request, Response } from 'express';

import { verifyToken } from '../../../../modules/authentication/useCases/manageToken';
import { logger } from '../../../container/providers/logger';

export async function optionalAuth(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  const authHeader = request.headers.authorization;

  if (!authHeader) {
    return next();
  }

  const [, token] = authHeader.split(' ');

  try {
    const { sub } = verifyToken(token);

    response.locals = {
      userId: sub,
    };
  } catch (error) {
    logger.warn('Token Inválido no optionalAuth', error);
  }

  return next();
}
