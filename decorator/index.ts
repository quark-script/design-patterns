import { SimpleCoffee } from "./SimpleCoffee.ts";
import { MilkDecorator } from "./MilkDecorator";
import { SugarDecorator } from "./SugarDecorator";
import { Coffee } from "./Coffee";

let coffee: Coffee = new SimpleCoffee();
coffee = new MilkDecorator(coffee);
coffee = new SugarDecorator(coffee);

console.log(coffee.description()); // Simple coffee, milk, sugar
console.log(coffee.cost());        // 130
