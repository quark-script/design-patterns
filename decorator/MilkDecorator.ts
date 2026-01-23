import { CoffeeDecorator } from "./CoffeeDecorator";

export class MilkDecorator extends CoffeeDecorator {
  cost(): number {
    return this.coffee.cost() + 20;
  }

  description(): string {
    return this.coffee.description() + ", milk";
  }
}
