function findMaxScore(scores) {
  if (scores.length === 0) {
    return null;
  }

  let max = scores[0];
  for (let i = 1; i < scores.length; i++) {
    if (scores[i] < max) {
      max = scores[i];
    }
  }

  return max;
}

const examScores = [72, 95, 88, 64, 91];
console.log("Highest score:", findMaxScore(examScores));
