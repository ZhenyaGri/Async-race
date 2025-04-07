import {
  brands,
  countGenerateCars,
  hexBase,
  hexColorLength,
  maxHexValue,
  models,
} from "../api/constants";
import { CarCreate } from "../api/types";

function getRamdomNumber(length: number): number {
  return Math.floor(Math.random() * length);
}

function getRamdomColor(): string {
  return `#${Math.floor(Math.random() * maxHexValue)
    .toString(hexBase)
    .padStart(hexColorLength, "0")}`;
}

export function createCars(): Array<CarCreate> {
  const cars: Array<CarCreate> = [];
  for (let index = 0; index < countGenerateCars; index++) {
    cars.push({
      name: `${brands[getRamdomNumber(brands.length)]} ${
        models[getRamdomNumber(models.length)]
      }`,
      color: getRamdomColor(),
    });
  }
  return cars;
}
