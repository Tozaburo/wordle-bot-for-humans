export function calculateKnown({
  feedback,
  word,
  known,
}: {
  feedback: string;
  word: string;
  known: { green: string[]; yellow: string[] };
}): { green: string[]; yellow: string[] } {
  const newKnown = { ...known };
  const greenIndexes = feedback
    .split("")
    .reduce<number[]>((result, value, index) => {
      if (value === "g") {
        result.push(index);
      }

      return result;
    }, []);
  const yellowIndexes = feedback
    .split("")
    .reduce<number[]>((result, value, index) => {
      if (value === "y") {
        result.push(index);
      }

      return result;
    }, []);
  newKnown.green = [...newKnown.green, ...greenIndexes.map((i) => word[i]!)];
  newKnown.yellow = [...newKnown.yellow, ...yellowIndexes.map((i) => word[i]!)];

  return newKnown;
}
