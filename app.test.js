const request = require("supertest");
const app = require("./app");

const agent = request(app);

afterAll(() => {
  // rien à fermer car on ne fait pas app.listen en test
});

test('GET "/" returns greeting', async () => {
  const res = await agent.get("/");
  expect(res.status).toBe(200);
  expect(res.type).toEqual(expect.stringContaining("json"));
  expect(res.body).toEqual({ greeting: "Hello World!" });
});

describe("/isPalindrome", () => {
  test('GET "/isPalindrome" neuquen returns true', async () => {
    const res = await agent.get("/isPalindrome").query({ string: "neuquen" });
    expect(res.status).toBe(200);
    expect(res.type).toEqual(expect.stringContaining("json"));
    expect(res.body).toEqual({ result: true });
  });

  test('GET "/isPalindrome" bariloche returns false', async () => {
    const res = await agent.get("/isPalindrome").query({ string: "bariloche" });
    expect(res.status).toBe(200);
    expect(res.type).toEqual(expect.stringContaining("json"));
    expect(res.body).toEqual({ result: false });
  });
});

describe("/twoSum", () => {
  test('GET "/twoSum" [2,7,11,15], 9 returns [7, 2]', async () => {
    const res = await agent
      .get("/twoSum")
      .query({ nums: "[2,7,11,15]", target: "9" });
    expect(res.status).toBe(200);
    expect(res.type).toEqual(expect.stringContaining("json"));
    expect(res.body).toEqual({ result: [7, 2] });
  });

  test('GET "/twoSum" [3,2,4], 6 returns [4, 2]', async () => {
    const res = await agent
      .get("/twoSum")
      .query({ nums: "[3,2,4]", target: "6" });
    expect(res.status).toBe(200);
    expect(res.type).toEqual(expect.stringContaining("json"));
    expect(res.body).toEqual({ result: [4, 2] });
  });

  test('GET "/twoSum" [3,2,4], 10 returns false', async () => {
    const res = await agent
      .get("/twoSum")
      .query({ nums: "[3,2,4]", target: "10" });
    expect(res.status).toBe(200);
    expect(res.type).toEqual(expect.stringContaining("json"));
    expect(res.body).toEqual({ result: false });
  });
});
