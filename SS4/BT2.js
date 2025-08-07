var scores = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];
var toalScore = 0;
for (var i = 0; i < scores.length; i++) {
    toalScore += scores[i];
}
var Avg = toalScore / scores.length;
console.log("Average score: ".concat(Avg.toFixed(2)));
