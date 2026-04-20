var buildings = {
  T: { time: 5, earn: 1500 },
  P: { time: 4, earn: 1000 },
  C: { time: 10, earn: 2000 }
};

function bestEarningsForCombo(sequence, n) {
  var best = 0;
  var permutations = getPermutations(sequence);

  for (var i = 0; i < permutations.length; i++) {
    var perm = permutations[i];
    var elapsed = 0;
    var earnings = 0;

    for (var j = 0; j < perm.length; j++) {
      elapsed += buildings[perm[j]].time;
      earnings += buildings[perm[j]].earn * (n - elapsed);
    }

    if (earnings > best) best = earnings;
  }

  return best;
}

function getPermutations(arr) {
  if (arr.length <= 1) return [arr.slice()];

  var seen = {};
  var result = [];

  for (var i = 0; i < arr.length; i++) {
    var current = arr[i];
    var rest = arr.slice(0, i).concat(arr.slice(i + 1));
    var perms = getPermutations(rest);

    for (var j = 0; j < perms.length; j++) {
      var perm = [current].concat(perms[j]);
      var key = perm.join(',');
      if (!seen[key]) {
        seen[key] = true;
        result.push(perm);
      }
    }
  }

  return result;
}

function solve(n) {
  var maxT = Math.floor(n / buildings.T.time);
  var maxP = Math.floor(n / buildings.P.time);
  var maxC = Math.floor(n / buildings.C.time);

  var bestEarnings = 0;
  var solutions = [];

  for (var t = 0; t <= maxT; t++) {
    for (var p = 0; p <= maxP; p++) {
      for (var c = 0; c <= maxC; c++) {
        if (t === 0 && p === 0 && c === 0) continue;

        var totalTime = t * buildings.T.time + p * buildings.P.time + c * buildings.C.time;
        if (totalTime > n) continue;

        var sequence = [];
        for (var i = 0; i < t; i++) sequence.push('T');
        for (var i = 0; i < p; i++) sequence.push('P');
        for (var i = 0; i < c; i++) sequence.push('C');

        var earned = bestEarningsForCombo(sequence, n);

        if (earned > bestEarnings) {
          bestEarnings = earned;
          solutions = [{ t: t, p: p, c: c }];
        } else if (earned === bestEarnings) {
          solutions.push({ t: t, p: p, c: c });
        }
      }
    }
  }

  return { earnings: bestEarnings, solutions: solutions };
}

function run(n) {
  var result = solve(n);
  console.log('Earnings: $' + result.earnings);
  console.log('Solutions:');
  for (var i = 0; i < result.solutions.length; i++) {
    var s = result.solutions[i];
    console.log((i + 1) + '. T: ' + s.t + ' P: ' + s.p + ' C: ' + s.c);
  }
}

// test cases
console.log('--- n = 7 ---');
run(7);

console.log('--- n = 8 ---');
run(8);

console.log('--- n = 13 ---');
run(13);