import { CoffeeDecorator } from "./CoffeeDecorator";

export class SugarDecorator extends CoffeeDecorator {
  cost(): number {
    return this.coffee.cost() + 10;
  }

  description(): string {
    return this.coffee.description() + ", sugar";
  }
}
