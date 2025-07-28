export class ColumnLowercaseTransformer {
  to(value: string): string {
    return typeof value === 'string' ? value.toLowerCase() : value;
  }

  from(value: string): string {
    return value;
  }
}
