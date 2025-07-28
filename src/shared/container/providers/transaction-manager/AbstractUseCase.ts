export abstract class AbstractUseCase {
  public abstract execute(...data: unknown[]): Promise<unknown>;
}
