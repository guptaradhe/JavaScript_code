// data hiding using clouser

function createAcc(bal) {
  let balance = bal;
  return {
    depsitBal(amount) {
      balance += amount;
    },
    getBal() {
      return balance;
    },
  };
}

const account = createAcc(1000);
account.depsitBal(500);
console.log(account.getBal());

//_balance outside se access nahi ho sakta
//Closure se data hide ho gaya

// using Private Fields
// Modern JS me # use karke private variable bana sakte hain.
class BankAccount {
  #balance;

  constructor(balance) {
    this.#balance = balance;
  }

  deposit(amount) {
    this.#balance += amount;
  }

  getBalance() {
    return this.#balance;
  }
}

const acc = new BankAccount(1000);

acc.deposit(500);
console.log(acc.getBalance()); // 1500

// console.log(acc.#balance); ❌ Error

//Data Hiding = Keeping the internal state private so it cannot
//  be accessed or modified directly from outside the class.