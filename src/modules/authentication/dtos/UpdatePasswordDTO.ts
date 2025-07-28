import { z } from 'zod';

import { AbstractDTO } from '@/shared/dtos/AbstractDTO';
import { passwordSchema } from '@/shared/infra/http/validators/passwordSchema';

const updatePasswordSchema = passwordSchema({
  oldPassword: z.string(),
  userId: z.string(),
});

export class UpdatePasswordDTO extends AbstractDTO<
  typeof updatePasswordSchema
> {
  protected rules() {
    return updatePasswordSchema;
  }
}

export type UpdatePassword = z.infer<typeof updatePasswordSchema>;
