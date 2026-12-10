export class Storage<T> {
  private items: T[] = [];

  public addItem(item: T): void {
    this.items.push(item);
  }

  public getItem(index: number): T {
    if (index < 0 || index >= this.items.length) {
      throw new RangeError(`Index ${index} is out of bounds.`);
    }
    return this.items[index];
  }

  public getAllItems(): T[] {
    return [...this.items];
  }
}