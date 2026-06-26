import { calculateKnown } from "./calculateKnown";
import { guess } from "./guess";
import { knownToScore } from "./knownToScore";

export function calculateWordScore(
  words: string[],
  word: string,
  known: { green: string[]; yellow: string[] },
): number {
  let totalScore = 0;

  for (const answer of words) {
    const feedback = guess(word, answer);

    const newKnown = calculateKnown({ feedback, word, known });

    const score = knownToScore(newKnown);

    totalScore += score; 
  }

  return totalScore;
}
