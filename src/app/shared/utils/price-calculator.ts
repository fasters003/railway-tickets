import { WagonType } from '../types/railway.types';

export function calculateTicketPrice(
  basePrice: number,
  wagonType: WagonType,
  hasBaggage: boolean = false,
  isChild: boolean = false
): number {
  let multiplier = 1;

  if (wagonType === WagonType.Coupe) {
    multiplier = 1.8;
  } else if (wagonType === WagonType.SV) {
    multiplier = 3.2;
  }

  let total = basePrice * multiplier;

  if (isChild) {
    total = total * 0.5; // Скидка 50% на детский билет
  }

  if (hasBaggage) {
    total += 450; // Доплата за багаж
  }

  return Math.round(total);
}

export const getAverageDuration = (durations: number[]): number => {
  if (durations.length === 0) {
    return 0;
  }
  const sum = durations.reduce((acc, current) => acc + current, 0);
  return Math.round(sum / durations.length);
};
