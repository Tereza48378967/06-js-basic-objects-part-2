const {
  createCounter,
  attachFullNameMethod,
  createBankAccount,
  getPropertyNames,
  countProperties,
  sumNumericValues,
  formatObjectEntries,
  findKeyByValue,
  multiplyNumericProperties,
  filterNumericProperties
} = require('../src/script');

describe('Task 6.1: createCounter', () => {
  test('initializes counter with provided initialValue', () => {
    const counter = createCounter(10);
    expect(counter.value).toBe(10);
  });

  test('defaults initialValue to 0 when no argument is provided', () => {
    const counter = createCounter();
    expect(counter.value).toBe(0);
  });

  test('increment() increases value by 1 and returns updated value', () => {
    const counter = createCounter(5);
    expect(counter.increment()).toBe(6);
    expect(counter.value).toBe(6);
  });

  test('decrement() decreases value by 1 and returns updated value', () => {
    const counter = createCounter(5);
    expect(counter.decrement()).toBe(4);
    expect(counter.value).toBe(4);
  });

  test('reset() restores value back to initialValue and returns it', () => {
    const counter = createCounter(7);
    counter.increment();
    counter.increment();
    expect(counter.reset()).toBe(7);
    expect(counter.value).toBe(7);
  });

  test('reset() restores value back to 0 when initialized without arguments', () => {
    const counter = createCounter();
    counter.decrement();
    expect(counter.reset()).toBe(0);
    expect(counter.value).toBe(0);
  });
});

describe('Task 6.2: attachFullNameMethod', () => {
  test('attaches getFullName method that returns "firstName lastName"', () => {
    const user = { firstName: 'Taras', lastName: 'Shevchenko' };
    attachFullNameMethod(user);
    expect(user.getFullName()).toBe('Taras Shevchenko');
  });

  test('uses "this" dynamically so changes to firstName/lastName are reflected', () => {
    const user = { firstName: 'Lesya', lastName: 'Kosach' };
    attachFullNameMethod(user);
    user.lastName = 'Ukrainka';
    expect(user.getFullName()).toBe('Lesya Ukrainka');
  });

  test('returns the same user object reference', () => {
    const user = { firstName: 'Ivan', lastName: 'Franko' };
    const result = attachFullNameMethod(user);
    expect(result).toBe(user);
  });
});

describe('Task 6.3: createBankAccount', () => {
  test('creates account with owner and provided initialBalance', () => {
    const acc = createBankAccount('Olena', 500);
    expect(acc.owner).toBe('Olena');
    expect(acc.balance).toBe(500);
  });

  test('defaults balance to 0 when initialBalance is omitted', () => {
    const acc = createBankAccount('Taras');
    expect(acc.balance).toBe(0);
  });

  test('deposit() adds amount to balance and returns new balance', () => {
    const acc = createBankAccount('Olena', 100);
    expect(acc.deposit(250)).toBe(350);
    expect(acc.balance).toBe(350);
  });

  test('withdraw() subtracts amount when funds are sufficient and returns new balance', () => {
    const acc = createBankAccount('Olena', 300);
    expect(acc.withdraw(120)).toBe(180);
    expect(acc.balance).toBe(180);
  });

  test('withdraw() allows withdrawing exact full balance down to 0', () => {
    const acc = createBankAccount('Olena', 200);
    expect(acc.withdraw(200)).toBe(0);
    expect(acc.balance).toBe(0);
  });

  test('withdraw() returns "Insufficient funds" and keeps balance unchanged when amount exceeds balance', () => {
    const acc = createBankAccount('Olena', 100);
    expect(acc.withdraw(150)).toBe('Insufficient funds');
    expect(acc.balance).toBe(100);
  });
});

describe('Task 6.4: getPropertyNames', () => {
  test('returns an array of all keys in the object', () => {
    const city = { name: 'Kyiv', country: 'Ukraine', population: 2950000 };
    expect(getPropertyNames(city)).toEqual(['name', 'country', 'population']);
  });

  test('returns an empty array for an empty object', () => {
    expect(getPropertyNames({})).toEqual([]);
  });
});

describe('Task 6.5: countProperties', () => {
  test('returns the number of properties in a non-empty object', () => {
    expect(countProperties({ a: 1, b: 2, c: 3 })).toBe(3);
  });

  test('counts properties even if their values are undefined or null', () => {
    expect(countProperties({ a: undefined, b: null, c: false })).toBe(3);
  });

  test('returns 0 for an empty object', () => {
    expect(countProperties({})).toBe(0);
  });
});

describe('Task 6.6: sumNumericValues', () => {
  test('sums only numeric values in a mixed-type object', () => {
    const data = { a: 10, b: 'hello', c: 25, d: true };
    expect(sumNumericValues(data)).toBe(35);
  });

  test('sums negative and floating-point numbers accurately', () => {
    const prices = { item1: 15.5, item2: -5.5, label: 'discount' };
    expect(sumNumericValues(prices)).toBe(10);
  });

  test('ignores numeric strings, NaN, and null values', () => {
    const tricky = { valid: 50, strNum: '100', invalidNum: NaN, empty: null };
    expect(sumNumericValues(tricky)).toBe(50);
  });

  test('returns 0 when there are no numeric properties', () => {
    expect(sumNumericValues({ name: 'Test', active: false })).toBe(0);
  });

  test('returns 0 for an empty object', () => {
    expect(sumNumericValues({})).toBe(0);
  });
});

describe('Task 6.7: formatObjectEntries', () => {
  test('formats object key-value pairs into "key: value" strings', () => {
    const device = { brand: 'Apple', year: 2024 };
    expect(formatObjectEntries(device)).toEqual(['brand: Apple', 'year: 2024']);
  });

  test('formats falsy values like 0 and false properly', () => {
    const state = { score: 0, isOver: false };
    expect(formatObjectEntries(state)).toEqual(['score: 0', 'isOver: false']);
  });

  test('returns an empty array for an empty object', () => {
    expect(formatObjectEntries({})).toEqual([]);
  });
});

describe('Task 6.8: findKeyByValue', () => {
  test('returns the key matching the targetValue', () => {
    const codes = { ua: 380, pl: 48, de: 49 };
    expect(findKeyByValue(codes, 48)).toBe('pl');
  });

  test('returns the first matching key when duplicate values exist', () => {
    const scores = { alice: 100, bob: 100, charlie: 85 };
    expect(findKeyByValue(scores, 100)).toBe('alice');
  });

  test('uses strict equality (===) and does not coerce types', () => {
    const mixed = { strFive: '5', numFive: 5, boolFalse: false, numZero: 0 };
    expect(findKeyByValue(mixed, 5)).toBe('numFive');
    expect(findKeyByValue(mixed, 0)).toBe('numZero');
  });

  test('returns null when targetValue is not found', () => {
    const codes = { ua: 380, pl: 48 };
    expect(findKeyByValue(codes, 999)).toBeNull();
  });

  test('returns null for an empty object', () => {
    expect(findKeyByValue({}, 'anything')).toBeNull();
  });
});

describe('Task 6.9: multiplyNumericProperties', () => {
  test('multiplies numeric properties by multiplier and leaves non-numbers unchanged', () => {
    const menu = { width: 100, height: 200, title: 'Main Menu', active: true };
    expect(multiplyNumericProperties(menu, 2)).toEqual({
      width: 200,
      height: 400,
      title: 'Main Menu',
      active: true
    });
  });

  test('ignores NaN values and does not turn them into something else', () => {
    const data = { count: 4, broken: NaN };
    const result = multiplyNumericProperties(data, 3);
    expect(result.count).toBe(12);
    expect(Number.isNaN(result.broken)).toBe(true);
  });

  test('mutates and returns the exact same object reference', () => {
    const obj = { a: 5, b: 10 };
    const result = multiplyNumericProperties(obj, 10);
    expect(result).toBe(obj);
  });
});

describe('Task 6.10: filterNumericProperties', () => {
  test('returns a new object containing only numeric properties', () => {
    const mixed = { a: 10, b: 'text', c: 20, d: false, e: null };
    expect(filterNumericProperties(mixed)).toEqual({ a: 10, c: 20 });
  });

  test('excludes NaN values from the returned object', () => {
    const data = { valid: 42, invalid: NaN, label: 'score' };
    expect(filterNumericProperties(data)).toEqual({ valid: 42 });
  });

  test('does NOT mutate the original object', () => {
    const original = { a: 1, b: 'remove me' };
    filterNumericProperties(original);
    expect(original).toEqual({ a: 1, b: 'remove me' });
  });

  test('returns an empty object when no numeric properties exist', () => {
    expect(filterNumericProperties({ name: 'JS', isFun: true })).toEqual({});
  });
});
