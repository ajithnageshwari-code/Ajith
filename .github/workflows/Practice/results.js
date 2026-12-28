const results = ["pass", "fail", "pass", "pass", "fail"];

const passed = results.filter(r => r === "pass").length;
const failed = results.length - passed;

console.log(`Passed: ${passed}, Failed: ${failed}`);