import type { NextFunction, Request, Response } from 'express';

import Unauthorized from '../../../errors/unauthorized';
import { verifyToken } from '../../../../modules/authentication/useCases/manageToken';
import { logger } from '../../../container/providers/logger';

export async function isAuth(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  await isAuthValidation(request, response);
  return next();
}

export async function isAuthValidation(request: Request, response: Response) {
  const authHeader = request.headers.authorization;

  if (!authHeader) {
    throw new Unauthorized('O Token está faltando');
  }

  const [, token] = authHeader.split(' ');

  try {
    const { sub } = verifyToken(token);

    response.locals = {
      userId: sub,
    };
  } catch (error) {
    logger.error('Token Inválido', error);
    throw new Unauthorized('Token Inválido');
  }
}
