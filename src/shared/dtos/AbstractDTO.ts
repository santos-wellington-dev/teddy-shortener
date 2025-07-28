import { type ZodType, ZodError, z } from 'zod';

import AppError from '../errors/appError';
import { logger } from '../container/providers/logger';
import { ValidationError } from '../errors/validationError';

import { ZodErrorMap } from './CustomErrorMap';

/**
 * @class AbstractDTO
 * @description Este modelo permite reaproveitarmos as validações dos dados
 * que serão transitados durante as operações.
 */
export abstract class AbstractDTO<Schema extends ZodType> {
  protected zodErrorMap: ZodErrorMap;
  protected data: z.infer<Schema>;

  public constructor(
    data: Record<string, unknown>,
    protected path: Array<Exclude<keyof z.infer<Schema>, symbol>> = [],
  ) {
    this.path = path;
    this.zodErrorMap = new ZodErrorMap();
    this.validate(data);
  }

  protected abstract rules(): Schema;

  public getAll(): z.infer<Schema> {
    return this.data;
  }

  public get<K extends keyof z.infer<Schema>>(key: K) {
    return this.data[key];
  }

  private validate(data: unknown) {
    try {
      this.data = this.rules().parse(data, {
        errorMap: this.zodErrorMap.errorMap.bind(this.zodErrorMap),
        path: this.path,
      });
    } catch (error) {
      if (error instanceof ZodError) {
        const [firstIssue] = error.issues;
        const message = firstIssue.message;
        logger.error('Validation failed: ' + message);

        throw new ValidationError(error);
      }

      logger.error(
        error instanceof Error ? error.message : 'Unknown validation error',
      );
      throw new AppError('Internal Server Error', 500);
    }
  }
}
