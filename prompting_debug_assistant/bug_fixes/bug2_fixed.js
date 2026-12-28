const assert = require("assert");

function findMaxScore(scores) {
  if (scores.length === 0) {
    return null;
  }

  let max = scores[0];
  for (let i = 1; i < scores.length; i++) {
    if (scores[i] > max) {
      max = scores[i];
    }
  }

  return max;
}

const examScores = [72, 95, 88, 64, 91];
console.log("Highest score:", findMaxScore(examScores));

assert.strictEqual(findMaxScore(examScores), 95);
assert.strictEqual(findMaxScore([]), null);
assert.strictEqual(findMaxScore([-10, -3, -25]), -3);
console.log("All bug2 tests passed!");
