import { z } from 'zod';

import { AbstractDTO } from '@/shared/dtos/AbstractDTO';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
  test: z.string().optional(),
});

export class LoginDTO extends AbstractDTO<typeof loginSchema> {
  protected rules() {
    return loginSchema;
  }
}

export type LoginData = z.infer<typeof loginSchema>;
