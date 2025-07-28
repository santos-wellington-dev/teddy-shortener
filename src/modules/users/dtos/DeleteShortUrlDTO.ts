import { z } from 'zod';

import { AbstractDTO } from '@/shared/dtos/AbstractDTO';

const deleteShortUrlSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
});

export class DeleteShortUrlDTO extends AbstractDTO<
  typeof deleteShortUrlSchema
> {
  protected rules() {
    return deleteShortUrlSchema;
  }
}

export type DeleteShortUrl = z.infer<typeof deleteShortUrlSchema>;
