import { z } from 'zod';

import { AbstractDTO } from '@/shared/dtos/AbstractDTO';

const updateUserSchema = z.object({
  id: z.string().uuid(),
  name: z.string().trim().min(1),
  email: z.string().email(),
});

export class UpdateUserDTO extends AbstractDTO<typeof updateUserSchema> {
  protected rules() {
    return updateUserSchema;
  }
}

export type UpdateUser = z.infer<typeof updateUserSchema>;
