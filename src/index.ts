import { guess } from "./guess";
import { answerWords, validWords } from "./words";

import * as readline from "node:readline";
import { stdin as input, stdout as output } from "node:process";
import { filterWords } from "./filterWords";
import { calculateBestWordScore } from "./calculateBestWordScore";
import { calculateKnown } from "./calculateKnown";

const rl = readline.createInterface({ input, output });
const words = [...validWords, ...answerWords].flat();

function getUserInput(prompt: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(prompt, (answer) => {
      resolve(answer);
    });
  });
}

async function main() {
  let nextWord: string;
  let candidates = answerWords;
  let steps = 0;
  let feedback: string = "";
  let known: { green: string[]; yellow: string[] } = { green: [], yellow: [] };

  while (feedback !== "ggggg") {
    console.log("\n---\n");

    nextWord = calculateBestWordScore(words, candidates, true, known);

    console.log(`Next: ${nextWord}`);

    nextWord =
      (await getUserInput(
        "Enter the next word to guess (Enter nothing to select the best one): ",
      )) || nextWord;

    feedback = await getUserInput(
      "Enter the feedback (g=green, y=yellow, w=white): ",
    );

    // Validate feedback
    if (!new RegExp(`^[gyw]{${nextWord.length}}$`).test(feedback)) {
      console.log(
        `Invalid feedback format. Please enter a string of ${nextWord.length} characters using only 'g', 'y', or 'w'.`,
      );
      continue;
    }

    steps++;

    candidates = filterWords(candidates, nextWord, feedback);

    known = calculateKnown({feedback, word: nextWord, known});
  }
}

function test() {
  const iterations = 100;

  let data: { [key: string]: number } = { fail: 0 };

  const turns = 8;

  for (let i = 0; i < iterations; i++) {
    process.stdout.write(
      `\r${i + 1}/${iterations} (${(((i + 1) / iterations) * 100).toFixed(2)}%)`,
    );

    const answer = answerWords[Math.floor(Math.random() * answerWords.length)]!;

    let candidates = answerWords;
    let steps = 0;
    let feedback: string = "";
    const winPattern = "g".repeat(answer.length);

    while (feedback !== winPattern) {
      const nextWord =
        steps === 0
          ? "soare"
          : calculateBestWordScore(words, candidates, false);

      feedback = guess(nextWord, answer);

      steps++;

      candidates = filterWords(candidates, nextWord, feedback);

      if (steps > turns) {
        break;
      }
    }

    if (steps <= turns) {
      if (!data[steps]) {
        data[steps] = 0;
      }
      data[steps]!++;
    } else {
      data["fail"]!++;
    }
  }

  console.log("\n\nResults:");

  for (let t = 1; t <= turns; t++) {
    if (data[t] === undefined) {
      data[t] = 0;
    }

    console.log(
      `${t}   `,
      drawBlock(20, data[t]! / iterations),
      `${data[t]}/${iterations}`,
      `${((data[t]! / iterations) * 100).toFixed(2)}%`,
    );
  }
  console.log(
    "fail",
    drawBlock(20, data["fail"]! / iterations),
    `${data["fail"]}/${iterations}`,
    `${((data["fail"]! / iterations) * 100).toFixed(2)}%`,
  );
}

function drawBlock(width: number, value: number) {
  const chars = [
    { char: "█", value: 1 },
    { char: "▉", value: 7 / 8 },
    { char: "▊", value: 1 / 3 },
    { char: "▋", value: 5 / 8 },
    { char: "▌", value: 1 / 2 },
    { char: "▍", value: 3 / 8 },
    { char: "▎", value: 1 / 4 },
    { char: "▏", value: 1 / 8 },
    { char: " ", value: 0 },
  ];

  const blocks = width * value;

  let result = "";

  const fullBlocks = Math.floor(blocks);
  for (let i = 0; i < fullBlocks; i++) {
    result += "█";
  }

  const remainder = blocks - fullBlocks;
  let closestBlock = chars[chars.length - 1]!;
  let minDistance = Math.abs(remainder - closestBlock.value);

  for (const block of chars) {
    const distance = Math.abs(remainder - block.value);
    if (distance < minDistance) {
      minDistance = distance;
      closestBlock = block;
    }
  }

  result += closestBlock.char;

  while (result.length < width) {
    result += " ";
  }

  return result;
}

main();
// test();