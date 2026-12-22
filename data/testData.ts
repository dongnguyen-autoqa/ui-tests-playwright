// Test data shared by the tests. Change values here, not in the tests.
// saucedemo.com publishes these demo credentials on its login page;
// in a real project the password would come from an environment variable.

export const users = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
};

export const products = {
  backpack: { id: 'sauce-labs-backpack', name: 'Sauce Labs Backpack' },
};

export const messages = {
  lockedOut: 'Sorry, this user has been locked out.',
};
