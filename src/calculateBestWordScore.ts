import { calculateWordScore } from "./calculateWordScore";

export function calculateBestWordScore(
  words: string[],
  candidates: string[],
  showProgress: boolean = false,
): string {
  let bestWord = "";
  let bestScore = -1;

  let i = 0;
  for (const word of words) {
    const score = calculateWordScore(candidates, word);

    i++;
    if (showProgress) {
      process.stdout.write(
        `\rProgress: ${i}/${words.length} (${((i / words.length) * 100).toFixed(2)}%) - Current Best: ${bestWord} (${bestScore.toFixed(4)})`,
      );
    }

    if (score > bestScore) {
      bestScore = score;
      bestWord = word;
    }
  }

  return bestWord;
}
