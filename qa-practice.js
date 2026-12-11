const assert = require("assert");

// بيانات المستخدم الصحيحة
const validUser = {
  username: "arwa",
  password: "123456"
};

// حالات الاختبار
const testCases = [
  {
    name: "Correct Login",
    username: "arwa",
    password: "123456",
    expected: "Login Success"
  },
  {
    name: "Wrong Password",
    username: "arwa",
    password: "999999",
    expected: "Invalid Password"
  },
  {
    name: "Empty Fields",
    username: "",
    password: "",
    expected: "Required Fields"
  },
  {
    name: "Server Failure",
    username: "arwa",
    password: "123456",
    serverDown: true,
    expectedError: "Server Error"
  }
];
function login(username, password, serverDown = false) {
  return new Promise((resolve, reject) => {

    if (serverDown) {
      reject(new Error("Server Error"));
      return;
    }

    if (!username || !password) {
      resolve("Required Fields");
      return;
    }

    if (
      username === validUser.username &&
      password === validUser.password
    ) {
      resolve("Login Success");
      return;
    }

    resolve("Invalid Password");
  });
}
let passed = 0;
let failed = 0;

async function runTests() {
  for (const test of testCases) {
    try {
      const actual = await login(
        test.username,
        test.password,
        test.serverDown
      );

      if (test.expectedError) {
        throw new Error("Expected an error, but login succeeded");
      }

      assert.strictEqual(actual, test.expected);

      console.log("PASS:", test.name);
      passed++;

    } catch (error) {
      if (
        test.expectedError &&
        error.message === test.expectedError
      ) {
        console.log("PASS:", test.name);
        passed++;
      } else {
        console.log("FAIL:", test.name);
        console.log("Reason:", error.message);
        failed++;
      }
    }
  }

  console.log("----------------");
  console.log("Passed:", passed);
  console.log("Failed:", failed);
}

runTests();