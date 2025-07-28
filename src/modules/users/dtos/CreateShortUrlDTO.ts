import { z } from 'zod';

import { AbstractDTO } from '@/shared/dtos/AbstractDTO';

const createShortUrlSchema = z.object({
  originalUrl: z.string().url().trim().min(1).nonempty(),
  userId: z.string().uuid().optional(),
});

export class CreateShortUrlDTO extends AbstractDTO<
  typeof createShortUrlSchema
> {
  protected rules() {
    return createShortUrlSchema;
  }
}

export type CreateShortUrl = z.infer<typeof createShortUrlSchema>;
