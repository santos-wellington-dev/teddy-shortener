import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';

import { logger } from '../../../container/providers/logger';

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const requestId = uuidv4();
  const start = process.hrtime();

  res.on('finish', () => {
    const diff = process.hrtime(start);
    const responseTimeMs = (diff[0] * 1e3 + diff[1] / 1e6).toFixed(2);

    logger.info(
      `[${requestId}] ${req.method} ${req.originalUrl} - Status: ${res.statusCode} - Time: ${responseTimeMs}ms`,
    );
  });

  next();
}
