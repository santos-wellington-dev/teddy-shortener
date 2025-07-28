import { z } from 'zod';

import { AbstractDTO } from '@/shared/dtos/AbstractDTO';

const registerUrlAccessSchema = z.object({
  code: z.string().min(1, 'Código é obrigatório'),
  ipAddress: z.string().min(1, 'IP é obrigatório'),
  clientAgent: z.string().min(1, 'User-Agent é obrigatório'),
});

export class RegisterUrlAccessDTO extends AbstractDTO<
  typeof registerUrlAccessSchema
> {
  protected rules() {
    return registerUrlAccessSchema;
  }
}

export type RegisterUrlAccess = z.infer<typeof registerUrlAccessSchema>;
