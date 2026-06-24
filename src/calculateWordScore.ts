import { guess } from "./guess";

export function calculateWordScore(words: string[], word: string): number {
  let totalScore = 0;

  for (const answer of words) {
    const result = guess(word, answer);

    const splitted = result.split("");

    const score =
      splitted.filter((item) => item === "g").length * 5 +
      splitted.filter((item) => item === "y").length * 1;

    totalScore += score;
  }

  return totalScore;
}
