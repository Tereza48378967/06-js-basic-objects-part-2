/**
 * Task 6.1: Створити та повернути об'єкт лічильника зі станом та методами (використовуйте `this`):
 * - властивість `value`, початкове значення якої дорівнює `initialValue` (за замовчуванням 0)
 * - метод `increment()`, який збільшує `this.value` на 1 і повертає нове значення
 * - метод `decrement()`, який зменшує `this.value` на 1 і повертає нове значення
 * - метод `reset()`, який скидає `this.value` до початкового `initialValue` і повертає його
 * @param {number} [initialValue=0]
 * @returns {Object} Example: const c = createCounter(5); c.increment() -> 6; c.reset() -> 5
 */
function createCounter(initialValue = 0) {
  return {
    value: initialValue,
    increment() {
      this.value += 1;
      return this.value;
    },
    decrement() {
      this.value -= 1;
      return this.value;
    },
    reset() {
      this.value = initialValue;
      return this.value;
    }
  };
}

/**
 * Task 6.2: Додати до переданого об'єкта `user` (який має властивості `firstName` та `lastName`)
 * метод `getFullName()`, який за допомогою `this` повертає рядок у форматі `"firstName lastName"`.
 * Повернути оновлений об'єкт `user`.
 * @param {Object} user
 * @returns {Object} Example: ({ firstName: "Taras", lastName: "Shevchenko" }) -> user.getFullName() === "Taras Shevchenko"
 */
function attachFullNameMethod(user) {
  user.getFullName = function () {
    return `${this.firstName} ${this.lastName}`;
  };
  return user;
}

/**
 * Task 6.3: Створити об'єкт банківського рахунку з властивостями та методами (використовуйте `this`):
 * - `owner`: ім'я власника рахунку
 * - `balance`: початковий баланс (`initialBalance`, за замовчуванням 0)
 * - метод `deposit(amount)`: додає `amount` до `this.balance` і повертає новий баланс
 * - метод `withdraw(amount)`: якщо `amount <= this.balance`, знімає кошти і повертає новий баланс;
 *   якщо коштів недостатньо (`amount > this.balance`), баланс не змінює і повертає рядок "Insufficient funds"
 * @param {string} owner
 * @param {number} [initialBalance=0]
 * @returns {Object}
 */
function createBankAccount(owner, initialBalance = 0) {
  return {
    owner,
    balance: initialBalance,
    deposit(amount) {
      this.balance += amount;
      return this.balance;
    },
    withdraw(amount) {
      if (amount <= this.balance) {
        this.balance -= amount;
        return this.balance;
      }
      return "Insufficient funds";
    }
  };
}

/**
 * Task 6.4: Повернути масив усіх ключів (назв властивостей) переданого об'єкта `obj`
 * за допомогою `Object.keys()`.
 * @param {Object} obj
 * @returns {string[]} Example: ({ name: "Kyiv", population: 2950000 }) -> ["name", "population"]
 */
function getPropertyNames(obj) {
  return Object.keys(obj);
}

/**
 * Task 6.5: Повернути кількість власних властивостей (ключів) у переданому об'єкті `obj`.
 * @param {Object} obj
 * @returns {number} Example: ({ a: 1, b: 2, c: 3 }) -> 3; ({}) -> 0
 */
function countProperties(obj) {
  return Object.keys(obj).length;
}

/**
 * Task 6.6: Перебрати всі властивості об'єкта `obj` (через `for...in` або `Object.values()`)
 * та знайти суму всіх числових значень (ігноруючи рядки, булеві значення, null, NaN тощо).
 * Якщо числових значень немає, повернути 0.
 * @param {Object} obj
 * @returns {number} Example: ({ a: 10, b: "hello", c: 25, d: true }) -> 35
 */
function sumNumericValues(obj) {
  let sum = 0;
  for (const value of Object.values(obj)) {
    if (typeof value === "number" && !Number.isNaN(value)) {
      sum += value;
    }
  }
  return sum;
}

/**
 * Task 6.7: Перетворити пари ключ-значення об'єкта `obj` (за допомогою `Object.entries()`)
 * у масив рядків формату `"key: value"`.
 * @param {Object} obj
 * @returns {string[]} Example: ({ brand: "Apple", year: 2024 }) -> ["brand: Apple", "year: 2024"]
 */
function formatObjectEntries(obj) {
  return Object.entries(obj).map(([key, value]) => `${key}: ${value}`);
}

/**
 * Task 6.8: Знайти та повернути перший ключ в об'єкті `obj`, значення якого строго дорівнює (`===`) `targetValue`.
 * Якщо такого значення в об'єкті немає, повернути `null`.
 * @param {Object} obj
 * @param {*} targetValue
 * @returns {string|null} Example: ({ ua: 380, pl: 48, de: 49 }, 48) -> "pl"
 */
function findKeyByValue(obj, targetValue) {
  for (const [key, value] of Object.entries(obj)) {
    if (value === targetValue) {
      return key;
    }
  }
  return null;
}

/**
 * Task 6.9: За допомогою циклу `for...in` змінити переданий об'єкт `obj` (за посиланням):
 * помножити всі його числові властивості (крім `NaN`) на число `multiplier`.
 * Інші властивості (рядки, булеві значення тощо) залишити без змін. Повернути об'єкт `obj`.
 * @param {Object} obj
 * @param {number} multiplier
 * @returns {Object} Example: ({ width: 100, height: 200, title: "Menu" }, 2) -> { width: 200, height: 400, title: "Menu" }
 */
function multiplyNumericProperties(obj, multiplier) {
  for (const key in obj) {
    if (typeof obj[key] === "number" && !Number.isNaN(obj[key])) {
      obj[key] *= multiplier;
    }
  }
  return obj;
}

/**
 * Task 6.10: Створити та повернути НОВИЙ об'єкт, який містить лише ті властивості з `obj`,
 * значення яких є числами (тип `'number'` і не `NaN`). Початковий об'єкт `obj` не змінювати.
 * @param {Object} obj
 * @returns {Object} Example: ({ a: 10, b: "text", c: 20, d: false }) -> { a: 10, c: 20 }
 */
function filterNumericProperties(obj) {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === "number" && !Number.isNaN(value)) {
      result[key] = value;
    }
  }
  return result;
}

module.exports = {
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
};