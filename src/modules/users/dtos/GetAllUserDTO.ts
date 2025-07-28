import { z } from 'zod';

import { AbstractDTO } from '@/shared/dtos/AbstractDTO';

const getAllUserSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  size: z.coerce.number().min(1).default(10),
  filter: z
    .object({
      name: z.string().optional(),
      email: z.string().optional(),
    })
    .optional(),
});

export class GetAllUserDTO extends AbstractDTO<typeof getAllUserSchema> {
  protected rules() {
    return getAllUserSchema;
  }
}

export type GetAllUser = z.infer<typeof getAllUserSchema>;
