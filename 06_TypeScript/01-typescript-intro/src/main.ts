import './style.css';
import type { Drink } from './types';

export const drinkName: string = 'Apfelschorle';
const price: number = 3;
const isAvailable: boolean = true;

const quantity = 2;
console.log(drinkName, price, isAvailable, quantity);

function calcaluteTotal(unitPrice: number, amount: number): number {
  return unitPrice + amount;
}

function printTotal(total: number): void {
  console.log('Gesamtpreis', total);
}

const total = calcaluteTotal(price, quantity);
printTotal(total);

const drinkNames: string[] = [drinkName, 'Cola'];
const prices: number[] = [price, 3];
const menuEntry: [string, number, number] = [drinkName, price, 3];

console.log(drinkNames, prices, menuEntry);

const drink: {
  readonly id: number;
  name: string;
  price: number;
  isAvailable: boolean;
  description?: string;
} = {
  id: 1,
  name: drinkName,
  price,
  isAvailable,
  description: 'Test',
};

console.log(drink);

const Sprite: Drink = {
  id: 2,
  name: 'Sprite',
  price: 3,
  isAvailable: true,
  description: 'Grün',
};

console.log(Sprite);
