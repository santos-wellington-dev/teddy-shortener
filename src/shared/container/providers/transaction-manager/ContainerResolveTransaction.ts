import {
  Lifecycle,
  inject,
  injectable,
  container as containerTsyringe,
  type InjectionToken,
} from 'tsyringe';

import { TransactionManager } from './TransactionManager';
import { AbstractUseCase } from './AbstractUseCase';

import { Constructor } from '@/shared/util/types/ConstructorType';

@injectable()
class ContainerResolveTransaction<T extends AbstractUseCase> {
  constructor(
    protected transactionManager: TransactionManager,

    @inject('InjectDynamicToken')
    private token: T,
  ) {}

  public execute(...data: Parameters<T['execute']>) {
    return this.transactionManager.runInsideATransaction(() =>
      this.token.execute(...data),
    );
  }
}

export const container = {
  resolveWithTransaction: <T extends AbstractUseCase>(
    token: Constructor<T>,
  ) => {
    containerTsyringe.register('InjectDynamicToken', token, {
      lifecycle: Lifecycle.ResolutionScoped,
    });

    return containerTsyringe.resolve<ContainerResolveTransaction<T>>(
      ContainerResolveTransaction,
    );
  },
  resolve: <T>(token: InjectionToken<T>) => containerTsyringe.resolve<T>(token),
};
