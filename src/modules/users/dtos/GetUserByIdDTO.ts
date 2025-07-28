import { z } from 'zod';

import { AbstractDTO } from '@/shared/dtos/AbstractDTO';

const getUserByIdSchema = z.object({
  id: z.string().uuid(),
});

export class GetUserByIdDTO extends AbstractDTO<typeof getUserByIdSchema> {
  protected rules() {
    return getUserByIdSchema;
  }
}

export type GetUserById = z.infer<typeof getUserByIdSchema>;
