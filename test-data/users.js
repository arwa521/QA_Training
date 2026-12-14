const users = {
    standard: {
      username: 'standard_user',
      password: 'secret_sauce'
    },
  
    locked: {
      username: 'locked_out_user',
      password: 'secret_sauce'
    },
  
    invalid: {
      username: 'standard_user',
      password: 'wrong_password'
    },
    invalidCases: [
        {
          name: 'Wrong password',
          username: 'standard_user',
          password: 'wrong_password',
          expectedMessage: 'Epic sadface: Username and password do not match any user in this service'
        },
        {
          name: 'Locked user',
          username: 'locked_out_user',
          password: 'secret_sauce',
          expectedMessage: 'Epic sadface: Sorry, this user has been locked out.'
        }
      ]
  };
  
  module.exports = users;