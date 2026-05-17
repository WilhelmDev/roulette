import { PRIZES } from "../constants/prizes";

export function getRandomPrize() {
  const randomIndex = Math.floor(Math.random() * PRIZES.length);
  return PRIZES[randomIndex];
}

export function calculateSpinAnimation(prizeIndex: number) {
  const totalPrizes = PRIZES.length;
  const prizeAngle = (360 / totalPrizes) * prizeIndex;
  // Rotate to put the prize at the top (270 degrees rotation + calculated angle)
  const rotation = 360 * 3 + (prizeAngle - 90);
  return rotation;
}
