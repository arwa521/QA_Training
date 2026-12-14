const { randomUUID } = require('crypto');

function createCheckoutData() {
  const id = randomUUID().slice(0, 8);

  return {
    firstName: `User${id}`,
    lastName: `Test${id}`,
    postalCode: `10${Math.floor(100 + Math.random() * 900)}`
  };
}

module.exports = { createCheckoutData };