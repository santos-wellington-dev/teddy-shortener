import { z } from 'zod';

import { AbstractDTO } from '@/shared/dtos/AbstractDTO';

const getAllShortUrlsByUserSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  size: z.coerce.number().min(1).default(10),
  userId: z.string(),
  filter: z
    .object({
      code: z.string().optional(),
      originalUrl: z.string().optional(),
      shortUrl: z.string().optional(),
    })
    .optional(),
});

export class GetAllShortUrlsByUserDTO extends AbstractDTO<
  typeof getAllShortUrlsByUserSchema
> {
  protected rules() {
    return getAllShortUrlsByUserSchema;
  }
}

export type GetAllShortUrlsByUser = z.infer<typeof getAllShortUrlsByUserSchema>;
