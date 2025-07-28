import type { NextFunction, Request, Response } from 'express';

import { logger } from '../container/providers/logger';

import AppError from './appError';
import { ValidationError } from './validationError';

export function ErrorRequestHandler(
  error: Error,
  _request: Request,
  response: Response,
  _next: NextFunction,
): void {
  if (error instanceof AppError) {
    response.status(error.statusCode).json({
      message: error.message,
      status: error.status,
      statusCode: error.statusCode,
    });
    return;
  }

  if (error instanceof ValidationError) {
    response.status(error.statusCode).json({
      message: error.message,
      error: error.issues,
    });
    return;
  }

  logger.error('Internal Server Error', error);

  response.status(500).json({
    message: 'Internal Server Error',
    status: 'error',
    type: 'unknown',
    statusCode: 500,
  });
}
