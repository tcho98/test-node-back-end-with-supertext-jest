const express = require("express");
const app = express();

app.use(express.json());

/* Endpoint 1 */
app.get("/", (req, res) => {
  res.status(200).json({ greeting: "Hello World!" });
});

/* Endpoint 2 — GET via query: /isPalindrome?string=neuquen */
app.get("/isPalindrome", (req, res) => {
  const string = (req.query.string ?? "").toString();
  let left = 0,
    right = string.length - 1,
    result = true;

  while (left < right && result) {
    if (string[left] === string[right]) {
      left++;
      right--;
    } else {
      result = false;
    }
  }
  res.status(200).json({ result });
});

/* Endpoint 3 — GET via query: /twoSum?nums=[3,2,4]&target=6 */
app.get("/twoSum", (req, res) => {
  let nums = [];
  try {
    nums = JSON.parse(req.query.nums || "[]");
  } catch {
    return res.status(400).json({ error: "nums must be a JSON array string" });
  }

  const target = Number(req.query.target);
  if (!Array.isArray(nums) || Number.isNaN(target)) {
    return res.status(400).json({ error: "invalid query params" });
  }

  const seen = new Set(); // <-- progressif, pas tous les nums d’un coup
  for (const n of nums) {
    const need = target - n;
    if (seen.has(need)) {
      // l’ordre attendu par tes tests: [courant, complément]
      return res.status(200).json({ result: [n, need] });
    }
    seen.add(n);
  }
  return res.status(200).json({ result: false });
});

module.exports = app;
