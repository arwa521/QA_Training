const { randomUUID } = require('crypto');

function createUser() {
  return {
    username: `user_${randomUUID()}`,
    password: 'Test123!'
  };
}

module.exports = { createUser };