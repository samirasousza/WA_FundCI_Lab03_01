import hello from "./hello_world";

describe("hello_world", () => {
  it("should return hello world", () => {
    expect(hello()).toBe("Hello world!");
  });
});
