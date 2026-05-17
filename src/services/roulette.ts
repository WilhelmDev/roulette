import { PRIZES } from "../constants/prizes";

export function getRandomPrize() {
  const randomIndex = Math.floor(Math.random() * PRIZES.length);
  return PRIZES[randomIndex];
}

// Returns the degrees to ADD to currentRotation so the pointer lands on prizeIndex.
// The pointer sits at 0° (top). After rotating clockwise by R degrees, the top of
// the wheel shows whatever was originally at angle (360 - R%360).
// So we need: (360 - newR%360) = prizeCenter → newR%360 = 360 - prizeCenter.
export function calculateSpinAnimation(prizeIndex: number, currentRotation: number) {
  const sliceAngle = 360 / PRIZES.length;
  const prizeCenter = prizeIndex * sliceAngle + sliceAngle / 2;
  const targetMod = (360 - prizeCenter + 360) % 360;
  const currentMod = ((currentRotation % 360) + 360) % 360;
  const diff = (targetMod - currentMod + 360) % 360;
  // Always spin at least 3 full rotations for a satisfying animation
  return (diff === 0 ? 360 : diff) + 1080;
}
