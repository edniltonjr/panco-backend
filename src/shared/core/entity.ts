import { randomUUID } from 'crypto';

export abstract class Entity<T> {
  protected readonly _id: string;
  public readonly props: T;

  protected constructor(props: T, id?: string) {
    this.props = props;
    this._id = id ?? randomUUID();
  }

  public get id(): string {
    return this._id;
  }
}
