import { z } from 'zod';

import { AbstractDTO } from '@/shared/dtos/AbstractDTO';

const updateShortUrlSchema = z.object({
  id: z.string().uuid(),
  originalUrl: z.string().url('URL deve ser válida'),
  userId: z.string().uuid(),
});

export class UpdateShortUrlDTO extends AbstractDTO<
  typeof updateShortUrlSchema
> {
  protected rules() {
    return updateShortUrlSchema;
  }
}

export type UpdateShortUrl = z.infer<typeof updateShortUrlSchema>;
