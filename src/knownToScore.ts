export function knownToScore(known: {
  green: string[];
  yellow: string[];
}): number {
  const greenScore = known.green.length * 5;
  const yellowScore = known.yellow.length * 1;

  return greenScore + yellowScore;
}
