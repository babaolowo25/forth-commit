'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

/////////////////////////////////////////////////
// Data
const account1 = {
  owner: 'hassan bibire',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
  type: 'premium',

  movementsDates: [
    '2019-11-18T21:31:17.178Z',
    '2019-12-23T07:42:02.383Z',
    '2020-01-28T09:15:04.904Z',
    '2020-04-01T10:17:24.185Z',
    '2020-05-08T14:11:59.604Z',
    '2020-07-26T17:01:17.194Z',
    '2020-07-28T23:36:17.929Z',
    '2025-09-08T10:51:36.790Z',
  ],
  currency: 'EUR',
  locale: 'pt-PT',
};

const account2 = {
  owner: 'makinde tajudeen',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
  type: 'standard',

  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-01-25T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
    '2020-04-10T14:43:26.374Z',
    '2020-06-25T18:49:59.371Z',
    '2020-07-26T12:01:20.894Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};

const account3 = {
  owner: 'sulaimon emmanuel ',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
  type: 'premium',
};

const account4 = {
  owner: 'ayilara mujab',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
  type: 'basic',
};

const accounts = [account1, account2, account3, account4];

/////////////////////////////////////////////////
// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

const formatMovementDate = function (date, locale) {
  const calcDaypassed = (day1, day2) =>
    Math.round(Math.abs((day1 - day2) / (1000 * 60 * 60 * 24)));
  const daypassed = calcDaypassed(new Date(), date);

  if (daypassed === 0) return 'today';
  if (daypassed === 1) return 'yesterday';
  if (daypassed <= 7) return `${daypassed} days ago`;

  // const day = `${date.getDate()}`.padStart(2, 0);
  // const month = `${date.getMonth() + 1}`.padStart(2, 0);
  // const year = date.getFullYear();

  // return `${day}/${month}/${year}`;
  return new Intl.DateTimeFormat(locale).format(date);
};
// formarting movement andd balance
const formatcur = function (value, locale, currency) {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    useGrouping: true,
  }).format(value);
};
// working on transactions and sort
const displayMovement = function (acc, sort = false) {
  containerMovements.innerHTML = '';
  const sortmoveandDate = acc.movements.map((mov, i) => ({
    movement: mov,
    movementDate: acc.movementsDates[i],
  }));

  if (sort) {
    sortmoveandDate.sort((a, b) => a.movement - b.movement);
  }
  // const movs = sort
  //   ? acc.movements.slice().sort((a, b) => a - b)
  //   : acc.movements;
  // instead of using (textcontent='')us this. it will clear all the element in that container
  sortmoveandDate.forEach(function (obj, i) {
    const { movement, movementDate } = obj;
    const type = movement > 0 ? 'deposit' : 'withdrawal';

    // adding date
    const mov = formatcur(movement, acc.locale, acc.currency);
    const date = new Date(movementDate);
    const displayDate = formatMovementDate(date);
    const html = `  
        <div class="movements__row">
          <div class="movements__type movements__type--${type}">${
      i + 1
    } ${type}</div>
     <div class="movements__date">${displayDate}</div>
          <div class="movements__value">${mov}</div>
        </div>
        
      `;
    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};
let sorted = false;
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  // displayMovement(currenAccount.movements, !sorted);(mistake)
  //(fix)
  displayMovement(currenAccount, !sorted);
  sorted = !sorted;
});

// working on balance
const calcDisplayBalance = function (acc) {
  acc.balance = acc.movements.reduce(function (acc, mov) {
    return acc + mov;
  }, 0);
  labelBalance.textContent = formatcur(acc.balance, acc.locale, acc.currency);
};

// comput money in , out and interest
const calcDisplaSummary = function (acc) {
  const moneyIn = acc.movements
    .filter(mov => mov > 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumIn.textContent = `${moneyIn.toFixed(2)}€`;
  // out money
  const out = acc.movements
    .filter(mov => mov < 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumOut.textContent = `${Math.abs(out.toFixed(2))}€`;
  /// interest
  const interest = acc.movements
    .filter(mov => mov > 0)
    .map(mov => (mov * acc.interestRate) / 100)
    .filter((mov, i, arr) => {
      return mov >= 1;
    })
    .reduce((acc, int) => acc + int, 0);
  labelSumInterest.textContent = `${interest.toFixed(2)}€`;
};

// creating user name
const creatuserName = function (accs) {
  accs.forEach(function (acc) {
    acc.UserName = acc.owner
      .toLowerCase()
      .split(' ')
      .map(name => name[0])
      .join('');
  });
};

creatuserName(accounts);

//// UI update(show new balace ,new movement and new summary)
const UIupdate = function (acc) {
  // display movement
  displayMovement(acc);
  // display balance
  calcDisplayBalance(acc);

  // display summary
  calcDisplaSummary(acc);
};

const startLogOutTimer = function () {
  const tick = function () {
    const min = String(Math.trunc(time / 60)).padStart(2, 0);
    const sec = String(time % 60).padStart(2, 0);

    // In each call, print the remaining time to UI
    labelTimer.textContent = `${min}:${sec}`;

    // When 0 seconds, stop timer and log out user
    if (time === 0) {
      clearInterval(timer);
      labelWelcome.textContent = 'Log in to get started';
      containerApp.style.opacity = 0;
    }

    // Decrease 1s
    time--;
  };

  // Set time to 5 minutes
  let time = 120;

  // Call the timer every second
  tick();
  const timer = setInterval(tick, 1000);

  return timer;
};

const Option = {
  hour: 'numeric',
  Minute: 'numeric',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  weekday: 'long',
};
let currenAccount, timer;

// // fake current account
// currenAccount = account1;
// UIupdate(currenAccount);
// containerApp.style.opacity = 100;
const date = new Date();
labelDate.textContent = new Intl.DateTimeFormat(
  currenAccount.locale,
  Option
).format(date);

//day/month/year
// implementing login
btnLogin.addEventListener('click', function (r) {
  r.preventDefault();
  currenAccount = accounts.find(
    acc => acc.UserName === inputLoginUsername.value
    // my own
    //&&
    // acc.pin === Number(inputLoginPin.value)
  );
  // my teacher
  if (currenAccount?.pin === Number(inputLoginPin.value)) {
    // display UI AND welcome message
    labelWelcome.textContent = `Welcome back,${
      currenAccount.owner.split(' ')[0]
    }`;
    containerApp.style.opacity = 100;
    // const date = new Date();
    // const year = date.getFullYear();
    // const month = `${date.getMonth()}`.padStart(2, 0);
    // const day = `${date.getDate()}`.padStart(2, 0);
    // const hour = `${date.getHours()}`.padStart(2, 0);
    // const Minutes = `${date.getMinutes()}`.padStart(2, 0);
    // labelDate.textContent = `${day}/${month}/${year},${hour}:${Minutes},${
    //   hour >= 12 ? 'PM' : 'AM'
    // }`;
    // clear input feild
    inputLoginPin.value = inputLoginUsername.value = '';
    inputLoginPin.blur();
    inputLoginUsername.blur();
    //  timer start
    if (timer) clearInterval(timer);
    timer = startLogOutTimer();
    //  update uI
    UIupdate(currenAccount);
  }
});
/// implementing loan
btnLoan.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Math.floor(inputLoanAmount.value);
  if (amount > 0 && currenAccount.movements.some(mov => mov >= amount * 0.1)) {
    setTimeout(() => {
      //add movement
      currenAccount.movements.push(amount);
      //add date
      currenAccount.movementsDates.push(new Date().toISOString());
      // update the UI
      UIupdate(currenAccount);
      clearInterval(timer);
      timer = startLogOutTimer();
    }, 4000);
  }
  inputLoanAmount.value = '';
  inputLoanAmount.blur();
});
btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Number(inputTransferAmount.value);
  const recieverAcc = accounts.find(
    acc => acc.UserName === inputTransferTo.value
  );
  inputTransferAmount.value = inputTransferTo.value = '';
  inputTransferAmount.blur();
  inputTransferTo.blur();

  if (
    amount > 0 &&
    recieverAcc &&
    currenAccount.balance >= amount &&
    recieverAcc?.UserName !== recieverAcc
  ) {
    recieverAcc.movements.push(+amount);
    currenAccount.movements.push(-amount);
    // add date
    currenAccount.movementsDates.push(new Date().toISOString());
    // update the UI
    UIupdate(currenAccount);
    // reset timer
    clearInterval(timer);
    timer = startLogOutTimer();
  }
});
// IMPLEMENTING LOG OUT BY USING (FINDINDEX METHOD())
btnClose.addEventListener('click', function (e) {
  e.preventDefault();
  if (
    inputCloseUsername.value === currenAccount.UserName &&
    Number(inputClosePin.value) === currenAccount.pin
  ) {
    const index = accounts.findIndex(
      acc => acc.UserName === currenAccount.UserName
    );
    console.log(index);
    //// deleting the current account
    accounts.splice(index, 1);
    // hide UI
    containerApp.style.opacity = 0;
  }
  /// clearing input field
  inputCloseUsername.value = inputClosePin = '';
});
// implementing timer

////////////////////////////////////////////////////////////////////////////////////////////////////////////
// LECTURES

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300]; /*

/////////////////////////////////////////////////
/*

// Simple Array Methods(no need of callback funtion)
let arr = ['a', 'b', 'c', 'd', 'e'];
// SLICE
console.log(arr.slice(2));
console.log(arr.slice(2, 4));
console.log(arr.slice(-2));
console.log(arr.slice(-1));
console.log(arr.slice(1, -2));
console.log(arr.slice());
// using spread
console.log([...arr]);
// // SPLICE(mutaite the original array)
// console.log(arr.splice(2));
// console.log(arr);
arr.splice(-1);
console.log(arr);
arr.splice(1, 2);
console.log(arr);

// REVERSE(mutaite the original array)
arr = ['a', 'b', 'c', 'd', 'e'];
const arr2 = [...arr, 'j', 'k', 'l', 'm'];
console.log(arr2.reverse());
console.log(arr2);

// CONCAT
const letters = arr.concat(arr2);
console.log(letters);
// using spread
console.log([...arr, ...arr2]);

// JOIN
console.log(letters.join(' -'));
*/ /*
/*
// The new at Method
const aarr = [23, 11, 64];
console.log(aarr[0]);
// or
console.log(aarr.at(0));

// getting last array element
console.log(aarr[aarr.length - 1]);
console.log(aarr.at(-1));
console.log(aarr.slice(-1)[0]);

//FLAT ()(for flating nested array in to one single array)
const nestedarray = [[1, 2, 3], 44, 5, [5, 6, 7], [13, 14, 8, 9]];
console.log(nestedarray.flat());
///if nested is deep
const deepnestedarray = [1, [[23], 4], 2, [[7]]];
console.log(deepnestedarray.flat(2));
const overallmovement = accounts
  .map(acc => acc.movements)
  .flat()
  .reduce((acc, mov) => acc + mov, 0);
console.log(overallmovement);

///////////////////////////////////////
/*
// Looping Arrays: forEach(for of loop is similar to forEach loop)
(they need callback function)
const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];
for (const [i, mov] of movements.entries()) {
  mov > 0
    ? console.log(`movement ${i + 1}: you deposited ${mov}`)
    : console.log(`movement ${i + 1}: you withdraw ${Math.abs(mov)}`);
}
console.log('------- for each------');
movements.forEach(function (mov, i, arr) {
  mov > 0
    ? console.log(`movement ${i + 1}: you deposited ${mov}`)
    : console.log(`movement ${i + 1}: you withdraw ${Math.abs(mov)}`);
});*/ /*
///////////////////////////////////////
// forEach With Maps and Sets
// Map
/*
const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);
currencies.forEach(function (value, key, map) {
  console.log(`${key}:${value}`);
});
//set
const currenciesUnique = new Set(['USD', 'GBP', 'USD', 'EURO', 'EURO']);
console.log(currenciesUnique);
currenciesUnique.forEach(function (value, _, set) {
  console.log(`${value}:${value}`);
});
*/
/*
Julia and Kate are doing a study on dogs. So each of them asked 5 dog owners about their dog's age, and stored the data into an array (one array for each). For now, they are just interested in knowing whether a dog is an adult or a puppy. A dog is an adult if it is at least 3 years old, and it's a puppy if it's less than 3 years old.

Create a function 'checkDogs', which accepts 2 arrays of dog's ages ('dogsJulia' and 'dogsKate'), and does the following things:

1. Julia found out that the owners of the FIRST and the LAST TWO dogs actually have cats, not dogs! So create a shallow copy of Julia's array, and remove the cat ages from that copied array (because it's a bad practice to mutate function parameters)
2. Create an array with both Julia's (corrected) and Kate's data
3. For each remaining dog, log to the console whether it's an adult ("Dog number 1 is an adult, and is 5 years old") or a puppy ("Dog number 2 is still a puppy 🐶")
4. Run the function for both test datasets

HINT: Use tools from all lectures in this section so far 😉

TEST DATA 1: Julia's data [3, 5, 2, 12, 7], Kate's data [4, 1, 15, 8, 3]
TEST DATA 2: Julia's data [9, 16, 6, 8, 3], Kate's data [10, 5, 6, 1, 4]

GOOD LUCK 😀*/
/*
console.log(`++++++ MY OWN ++++++`);
const checkDogs1 = function (dogsJulia, dogsKate) {
  const Julia = [...dogsJulia];
  console.log(Julia.splice(0, 1));
  console.log(Julia.splice(-2));
  const dogs = [...Julia, ...dogsKate];
  console.log(dogs);
  dogs.forEach(function (dog, i) {
    dog >= 3
      ? console.log(`Dog number ${i} is an adult, and is ${dog} years old 🐕`)
      : console.log(`Dog number ${i} is still a puppy 🐶 `);
  });
};
checkDogs1([3, 5, 2, 12, 7], [4, 1, 15, 8, 3]);
checkDogs1([9, 16, 6, 8, 3], [10, 5, 6, 1, 4]);
console.log(`---- MY TEACHER----`);

const checkDogs = function (dogsJulia, dogsKate) {
  const dogsJuliaCorrected = dogsJulia.slice();
  dogsJuliaCorrected.splice(0, 1);
  dogsJuliaCorrected.splice(-2);
  // dogsJulia.slice(1, 3);
  const dogs = dogsJuliaCorrected.concat(dogsKate);
  console.log(dogs);

  dogs.forEach(function (dog, i) {
    if (dog >= 3) {
      console.log(`Dog number ${i + 1} is an adult, and is ${dog} years old`);
    } else {
      console.log(`Dog number ${i + 1} is still a puppy 🐶`);
    }
  });
};
// checkDogs([3, 5, 2, 12, 7], [4, 1, 15, 8, 3]);
checkDogs([9, 16, 6, 8, 3], [10, 5, 6, 1, 4]);*/

// (ARRAY LOOPS)
// Array method with data transformation and has callback function like (map,filter,reduce)
// the one that  create new array is [map,filter]
// the Map
/*
const EURtoUsd = 1.1;
const movementtoUsd = movements.map(function (movement) {
  return movement * EURtoUsd;
});

console.log(movements);
console.log(movementtoUsd);
const movementusd = [];
for (const movement of movements) movementusd.push(movement * EURtoUsd);
console.log(movementusd);
const movementsusdarrow = movements.map(move => move * EURtoUsd);
console.log(movementsusdarrow);

const movementsdescription = movements.map(
  (mov, i, arr) =>
    `movement ${i + 1}: you ${mov > 0 ? 'deposit' : 'withdraw'} ${Math.abs(
      mov
    )}`
);
console.log(movementsdescription);

// as a reference
// const movementsdescription2 = movements.map((mov, i, arr) => {
//   if (mov > 0) {
//     return `movement ${i + 1}: you deposited ${mov}`;
//   } else {
//     return `movement ${i + 1}: you withdraw ${Math.abs(mov)}`;
//   }
// });
// console.log(movementsdescription);*/

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//FILTER  METHOD
// filter method(return callback function)
/*
const movement = [...movements];
console.log(movement);
const deposited = movement.filter(function (mov,i,arr) {
  return mov > 0;
});
console.log(deposited);
// using for of loop
const fordeposit = [];
for (const move of movement)
  if (move > 0) {
    fordeposit.push(move);
  }
console.log(fordeposit);

const withdrawal = movement.filter(function (mov) {
  return mov < 0;
});
console.log(withdrawal);
*/

///reduce(this has  four parameters . first one is accumulator,array element ,index and whole array) the different from all three method(to boiled down array in to single value)

// const balance = movements.reduce(function (acc, cur, i, arr) {
//   console.log(`iteration ${i} :${acc}`);
//   return acc + cur;
// }, 0);
// console.log(balance);
/*

const balance = movements.reduce((acc, cur, i, arr) => acc + cur, 0);
console.log(balance);
//using for of loop
let balance2 = 0;
for (const mov of movements) balance2 += mov;
console.log(balance2);
// maximuim value
const max = movements.reduce(function (acc, cur) {
  if (acc > cur) {
    return acc;
  } else {
    return cur;
  }
}, movements[0]);
console.log(max);*/

///////////////////////////////////////
// Coding Challenge #2

/* 
Let's go back to Julia and Kate's study about dogs. This time, they want to convert dog ages to human ages and calculate the average age of the dogs in their study.

Create a function 'calcAverageHumanAge', which accepts an arrays of dog's ages ('ages'), and does the following things in order:

1. Calculate the dog age in human years using the following formula: if the dog is <= 2 years old, humanAge = 2 * dogAge. If the dog is > 2 years old, humanAge = 16 + dogAge * 4.
2. Exclude all dogs that are less than 18 human years old (which is the same as keeping dogs that are at least 18 years old)
3. Calculate the average human age of all adult dogs (you should already know from other challenges how we calculate averages 😉)
4. Run the function for both test datasets

TEST DATA 1: [5, 2, 4, 1, 15, 8, 3]
TEST DATA 2: [16, 6, 10, 5, 6, 1, 4]

GOOD LUCK 😀


const calcAverageHumanAge = function (ages) {
  const humanAge = ages.map(function (age, i, arr) {
    return age <= 2 ? 2 * age : 16 + age * 4;
  });
  const adults = humanAge.filter((adult, i, arr) => adult >= 18);
  console.log(humanAge);
  console.log(adults);
  // const averages = adults.reduce((acc, avs) => acc + avs, 0) / adults.length;
  // you can do it liike this
  const averages = adults.reduce(
    (acc, avs, i, arr) => acc + avs / arr.length,
    0
  );
  return averages;
};
const av1 = calcAverageHumanAge([5, 2, 4, 1, 15, 8, 3]);
const av2 = calcAverageHumanAge([16, 6, 10, 5, 6, 1, 4]);
console.log(av1, av2);*/
/*


// magic of chaining method
const EURtoUsd = 1.1;
const totalDepositTousd = movements
  .filter(mov => mov > 0)
  .map(mov => mov * EURtoUsd)
  .reduce((acc, mov) => acc + mov);
console.log(totalDepositTousd);

///////////////////////////////////////
// Coding Challenge #3

/* 
Rewrite the 'calcAverageHumanAge' function from the previous challenge, but this time as an arrow function, and using chaining!

TEST DATA 1: [5, 2, 4, 1, 15, 8, 3]
TEST DATA 2: [16, 6, 10, 5, 6, 1, 4]

GOOD LUCK 😀

const calcAverageHumanAge = ages => {
  const humanAge = ages
    .map(age => {
      return age <= 2 ? 2 * age : 16 + age * 4;
    })
    .filter((dog, i, arr) => dog >= 18)
    .reduce((acc, avs, i, arr) => acc + avs / arr.length, 0);
  return humanAge;
};
const av1 = calcAverageHumanAge([5, 2, 4, 1, 15, 8, 3]);
const av2 = calcAverageHumanAge([16, 6, 10, 5, 6, 1, 4]);
console.log(av1, av2);*/
///////////////////////////////////////////////////////////////////
/*


/// FIND METHOD
const firstWithdraw = movements.find(mov => mov < 0);
console.log(firstWithdraw);
const firstAccount = accounts.find(first => (first.owner = 'jessical Davis'));
console.log(firstAccount);
// CLASS-WORK
//  using for of loop
console.log('---- for of loop----'.toLocaleUpperCase());
for (const mov of accounts) {
  // mov.owner === 'jessical Davis' ? console.log(mov) : console.log('not');
  if (mov.owner === 'jessical Davis') console.log(mov);
}*/

/// //////////////////////////////////////////////FINDINDEX ()
///   find,findindex,findlast ,finlastindex
/*
console.log(movements);
//findlast 
const lastwithdrawal = movements.findLast(mov => mov < 0);
console.log(lastwithdrawal);

('your latest  large movement was x  movement ago');
//finlastindex
const latestlargemovementindex = movements.findLastIndex(
  mov => Math.abs(mov) > 1000
);
console.log(latestlargemovementindex);
console.log(
  `your latest  large movement was ${
    movements.length - latestlargemovementindex
  }  movement ago`
);*/
///\\\\\\\\\\\\\\\\\\\\\\\///////////////////////// SOME AND EVERY(it based on CONDITION)
/*
console.log(movements.includes(-130));
console.log(movements.some(mov => mov === -130));


/// some method(if one of the element passed the condition)
const anydeposit = movements.some(mov => mov > 0);
console.log(anydeposit);


// every method(if every element of an arrayy passed the condition)
const alldeposit = movements.every(mov => mov > 0);
console.log(alldeposit);
console.log(accounts[3].movements.every(mov => mov > 0));



// seperate callback (by dry method)
// dont repeat yourself principle
const deposite = mov => mov > 0;
console.log(account3.movements.some(deposite));
console.log(account1.movements.filter(deposite));
console.log(account2.movements.every(deposite));*/

///////// FLAT MAP METOD(combination of flat and map method)
/*
const overallmovement2 = accounts
  .flatMap(acc => acc.movements)
  .reduce((acc, mov) => acc + mov, 0);
console.log(overallmovement2);*/

///////////////////////////////////////
// Coding Challenge #4

/*
This time, Julia and Kate are studying the activity levels of different dog breeds.

YOUR TASKS:
1. Store the the average weight of a "Husky" in a variable "huskyWeight"
2. Find the name of the only breed that likes both "running" and "fetch" ("dogBothActivities" variable)
3. Create an array "allActivities" of all the activities of all the dog breeds
4. Create an array "uniqueActivities" that contains only the unique activities (no activity repetitions). HINT: Use a technique with a special data structure that we studied a few sections ago.
5. Many dog breeds like to swim. What other activities do these dogs like? Store all the OTHER activities these breeds like to do, in a unique array called "swimmingAdjacent".
6. Do all the breeds have an average weight of 10kg or more? Log to the console whether "true" or "false".
7. Are there any breeds that are "active"? "Active" means that the dog has 3 or more activities. Log to the console whether "true" or "false".

BONUS: What's the average weight of the heaviest breed that likes to fetch? HINT: Use the "Math.max" method along with the ... operator.

TEST DATA:


const breeds = [
  {
    breed: 'German Shepherd',
    averageWeight: 32,
    activities: ['fetch', 'swimming'],
  },
  {
    breed: 'Dalmatian',
    averageWeight: 24,
    activities: ['running', 'fetch', 'agility'],
  },
  {
    breed: 'Labrador',
    averageWeight: 28,
    activities: ['swimming', 'fetch'],
  },
  {
    breed: 'Beagle',
    averageWeight: 12,
    activities: ['digging', 'fetch'],
  },
  {
    breed: 'Husky',
    averageWeight: 26,
    activities: ['running', 'agility', 'swimming'],
  },
  {
    breed: 'Bulldog',
    averageWeight: 36,
    activities: ['sleeping'],
  },
  {
    breed: 'Poodle',
    averageWeight: 18,
    activities: ['agility', 'fetch'],
  },
];
//1.
const huskyWeight = breeds.find(name => name.breed === 'Husky').averageWeight;
console.log(huskyWeight);
//2.
const dogBothActivities = breeds.find(
  breed =>
    breed.activities.includes('running') && breed.activities.includes('fetch')
).breed;
console.log(dogBothActivities);
//  3
// const allActivities = breeds.map(breed => breed.activities).flat();
// console.log(allActivities);
const allActivities = breeds.flatMap(breed => breed.activities);
console.log(allActivities);
//4;
const uniqueActivities = [...new Set(allActivities)];
console.log(uniqueActivities);
//5
// Many dog breeds like to swim. What other activities do these dogs like? Store all the OTHER activities these breeds like to do, in a unique array called "swimmingAdjacent".
const swimmingAdjacent = [
  ...new Set(
    breeds
      .filter(breed => breed.activities.includes('swimming'))
      .flatMap(activity => activity.activities)
      .filter(activity => activity !== 'swimming')
  ),
];
console.log(swimmingAdjacent);
//6
const check = breeds.every(breed => breed.averageWeight >= 10);
console.log(check);
// 7
const active = breeds.some(breed => (breed.activities.length = 3));
console.log(active);
// bonus

// BONUS:'What's the average weight of the heaviest breed that likes to fetch? HINT: Use the "Math.max" method along with the ... operator.

const heavy = breeds
  .filter(breed => breed.activities.includes('fetch'))
  .map(avs => avs.averageWeight);
const heaviest = Math.max(...heavy);

console.log(heaviest);
//as a reference
/*
const animal = ['hen', 'dog', 'elephant', 'goat'];
console.log(animal.filter(ani => ani !== 'hen'));
*/
/*
///.........SORT METHOD()............///
//(It rearrange the first occurrence of element of an array ,mutate the orginal array)
// in string
const owners = ['Makinde', 'Alabede', 'Ayilara', 'Boluwatife', 'Johnson'];
console.log(owners.sort());
// in number
console.log(movements);
// not this (in number we need  a callback function)
console.log(movements.sort());
const sort = movements.sort((a, b) => a - b);
console.log(sort);*/

/*
// ARRAY GROUPING(USED TO GROUP ELEMENT OF AN ARRAY BASED ON CONDITION)
// POV:it has two parameter(array that we want to group second the callback function.(no index,no array))
console.log(movements);
const groupedMovement = Object.groupBy(movements, mov =>
  mov > 0 ? 'deposit' : 'withdraw'
);
console.log(groupedMovement);

//practice
const groupByActivity = Object.groupBy(accounts, acc => {
  const length = acc.movements.length;
  if (length >= 8) return 'very active';
  if (length >= 5) return 'active';
  if (length >= 3) return 'moderate';
  return 'inactive';
});
console.log(groupByActivity);
const groupAccountByType = Object.groupBy(accounts, acc => acc.type);
console.log(groupAccountByType);
console.log('-----OR------');
const groupAccountByType2 = Object.groupBy(accounts, ({ type }) => type);
console.log(groupAccountByType2);
// revision on object desructure
/*
const UserName = {
  name1: 'makinde',
  class1: 'jss3',
};
const { name1, class1 } = UserName;
console.log(name1, class1);
*/
/*
///////////////////////////////////////////////////////////////// MORE WAYS OF CREATING and filling array
const arr = [1, 2, 3, 4, 5, 6, 7, 8];
console.log(new Array(1, 2, 3, 4, 5, 6, 7, 8));

// EMPTY ARRAY + FILL METHOD
const x = new Array(7);
console.log(x);

x.fill(1);
console.log(x);
/// fill created array .
//pov:first argument is what u want to put in mannualy crated array,second argument where it gonna start in the array third argument is stoping position
//example:

x.fill(7, 2, 5);
console.log(x);

arr.fill(23, 2, 6); //(mutate the array)
console.log(arr);

//ARRAY.FROM METHOD(acces to index and current element)
const z = Array.from({ length: 7 }, () => 1);
console.log(z);
const y = Array.from({ length: 16 }, (_, i) => i + 1);
console.log(y);

/// how convert nobelist to an array (by using Array .from
labelBalance.addEventListener('click', function () {
  const movementUI = Array.from(
    document.querySelectorAll('.movements__value'),
    el => Number(el.textContent.replace('€', ''))
  );
  console.log(movementUI);
});
*/
/*
// if we dont want to mutate the original array
//like:splice,reversed and sort that mutate the original array
//use:TOSPLICE,TOREVERSED AND TOSORTED
console.log(movements);
const movementTOsplice = movements.toSpliced(1, 4);
console.log(movementTOsplice); //not mutate
console.log(movements);
const movementReversed = movements.toReversed();
console.log(movementReversed); //not mutate
console.log(movements);
console.log(movements);
const movementTosorted = movements.toSorted((a, b) => a - b);

console.log(movementTosorted); //not mutate
console.log(movements);
////////////////////////////
// to change the element of an array but we dont want to mutate it
// example:
// movements[1] = 20000;
// console.log(movements);
// use WITH METHOD(to change the element of an array)
const movementWith = movements.with(3, 7500);
console.log(movementWith);
console.log(movements.slice(2, 6));
console.log(movements);*/
/*
/// ARRAY METHOD IN PRACTICE
//1.
const bankDepositSum = accounts
  .flatMap(acc => acc.movements)
  .filter(mov => mov > 0)
  .reduce((acc, mov) => acc + mov, 0);
console.log(bankDepositSum);
//2.
const numberDeposite1000 = accounts
  .flatMap(acc => acc.movements)
  .filter(acc => acc >= 1000).length;
console.log(numberDeposite1000);
//2(using reduce method)
const numberDeposite10002 = accounts
  .flatMap(acc => acc.movements)
  .reduce((count, cur) => (cur >= 1000 ? ++count : count), 0);
console.log(numberDeposite10002);
/*
// note
//previx ++ operator
let x = 10;
console.log(x++); //(return the old value of x)
console.log(++x);
console.log(x);
*/
/*
//3(power of reduce)
const { deposit, withdraw } = accounts
  .flatMap(acc => acc.movements)
  .reduce(
    (sum, cur) => {
      //   cur > 0 ? (sum.deposit += cur) : (sum.withdraw += cur);
      sum[cur > 0 ? 'deposit' : 'withdraw'] += cur;
      return sum;
    },
    { deposit: 0, withdraw: 0 }
  );
console.log(deposit, withdraw);
// 4
const convertTittleCase = function (Tittle) {
  const capitalized = function (cap) {
    return cap[0].toUpperCase() + cap.slice(1);
  };
  const exception = ['a', 'an', 'the', 'but', 'and', 'or', 'on', 'in', 'with'];
  const TittleCase = Tittle.toLowerCase()
    .split(' ')
    .map(word => (exception.includes(word) ? word : capitalized(word)))
    .join(' ');
  return capitalized(TittleCase);
};
console.log(convertTittleCase('this is a nice tittle'));
console.log(convertTittleCase('this is a Long tittle but is not too long'));
console.log(convertTittleCase('and here is a another tittle with an Example'));*/

///////////////////////////////////////
// Coding Challenge #5

/* 
Julia and Kate are still studying dogs. This time they are want to figure out if the dogs in their are eating too much or too little food.

- Formula for calculating recommended food portion: recommendedFood = weight ** 0.75 * 28. (The result is in grams of food, and the weight needs to be in kg)
- Eating too much means the dog's current food portion is larger than the recommended portion, and eating too little is the opposite.
- Eating an okay amount means the dog's current food portion is within a range 10% above and below the recommended portion (see hint).

YOUR TASKS:
1. Loop over the array containing dog objects, and for each dog, calculate the recommended food portion (recFood) and add it to the object as a new property. Do NOT create a new array, simply loop over the array (We never did this before, so think about how you can do this without creating a new array).
2. Find Sarah's dog and log to the console whether it's eating too much or too little. HINT: Some dogs have multiple users, so you first need to find Sarah in the owners array, and so this one is a bit tricky (on purpose) 🤓
3. Create an array containing all owners of dogs who eat too much (ownersTooMuch) and an array with all owners of dogs who eat too little (ownersTooLittle).
4. Log a string to the console for each array created in 3., like this: "Matilda and Alice and Bob's dogs eat too much!" and "Sarah and John and Michael's dogs eat too little!"
5. Log to the console whether there is ANY dog eating EXACTLY the amount of food that is recommended (just true or false)
6. Log to the console whether ALL of the dogs are eating an OKAY amount of food (just true or false)
7. Create an array containing the dogs that are eating an OKAY amount of food (try to reuse the condition used in 6.)
8. Group the dogs into the following 3 groups: 'exact', 'too-much' and 'too-little', based on whether they are eating too much, too little or the exact amount of food, based on the recommended food portion.
9. Group the dogs by the number of owners they have
10. Sort the dogs array by recommended food portion in an ascending order. Make sure to NOT mutate the original array!

HINT 1: Use many different tools to solve these challenges, you can use the summary lecture to choose between them 😉
HINT 2: Being within a range 10% above and below the recommended portion means: current > (recommended * 0.90) && current < (recommended * 1.10). Basically, the current portion should be between 90% and 110% of the recommended portion.

TEST DATA:
*/
/*
const dogs = [
  { weight: 22, curFood: 250, owners: ['Alice', 'Bob'] },
  { weight: 8, curFood: 200, owners: ['Matilda'] },
  { weight: 13, curFood: 275, owners: ['Sarah', 'John', 'Leo'] },
  { weight: 18, curFood: 244, owners: ['Joe'] },
  { weight: 32, curFood: 340, owners: ['Michael'] },
];
// 1.
dogs.forEach(dog => (dog.recFood = Math.floor(dog.weight ** 0.75 * 28)));
console.log(dogs);
// 2
const dogSarah = dogs.find(dog => dog.owners.includes('Sarah'));
console.log(
  `Sarah's dog is eating too ${
    dogSarah.curFood > dogSarah.recFood ? 'much' : 'little'
  }`
);
//3.
const ownersTooMuch = dogs
  .filter(dog => dog.curFood > dog.recFood)
  .flatMap(dog => dog.owners);
console.log(ownersTooMuch);
//3.
const ownersTooLittle = dogs
  .filter(dog => dog.curFood < dog.recFood)
  .flatMap(dog => dog.owners);
console.log(ownersTooLittle);
//4
console.log(
  `${ownersTooMuch
    .join(' and ')
    .replace('and', ',')
    .replace('and', ',')} dog are eating much food`
);
console.log(
  `${ownersTooLittle
    .join(' and ')
    .replace('and', ',')} dog are eating little food`
);
//5
console.log(dogs.some(dog => dog.curFood === dog.recFood));
// (drying method)
const checkDogsEating = dog =>
  dog.curFood < dog.recFood * 1.1 && dog.curFood > dog.recFood * 0.9;
//6
console.log(dogs.every(checkDogsEating));
//7
const dogOk = dogs.filter(
  // dog => dog.curFood < dog.recFood * 1.1 && dog.curFood > dog.recFood * 0.9
  checkDogsEating
);
//8
console.log(dogOk);
const groupByFood = Object.groupBy(dogs, dog => {
  if (dog.curFood === dog.recFood) {
    return 'exact';
  } else if (dog.curFood > dog.recFood) {
    return 'too-much';
  } else {
    return 'too-little';
  }
});
console.log(groupByFood);
// 9
const groupByOwnersNum = Object.groupBy(dogs, dog => dog.owners.length);
console.log(groupByOwnersNum);
//10.
const recFoodSort = dogs.map(dog => dog.recFood).sort((a, b) => a - b);
console.log(recFoodSort);*/
/*
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//   ----SECTION 12----

// working with the number
console.log(23 === 23.0);
console.log(0.1 + 0.2);
// convertion of number to string
console.log(Number('23'));
console.log(+'23');
//pasrsing(removing number from string)
console.log(Number.parseInt('10px')); //(removing integer)
console.log(Number.parseFloat('2.7px')); //(removing floating number)
// check weather number is NAN
console.log(Number.isNaN(20));
console.log(Number.isNaN('20'));
console.log(Number.isNaN(+'20px'));
console.log(Number.isNaN(20 / 0));
// second way of checking wherther number is a number or not(good way)
console.log(Number.isFinite(20));
console.log(Number.isFinite('20'));
console.log(Number.isFinite(+'20px'));
console.log(Number.isFinite(20 / 0));

//  checking wherther number is a integer or not
console.log(Number.isInteger(20));
console.log(Number.isInteger(20.0));
console.log(Number.isInteger(20.4));
console.log(Number.isInteger(20 / 0));*/
/*
/////square root
console.log(Math.sqrt(36));
console.log(Math.cbrt(27));
console.log(36 ** (1 / 2));
console.log(8 ** (1 / 3));
console.log(Math.max(25, 30, 54, 50, 3, 4, 5, 5));
console.log(Math.max(5, 18, '23', 4, 56, '76'));
console.log(Math.max(13, '23px'));
console.log(Math.min(25, 30, 54, 50, 3, 4, 5, 5, 1));
// area of a circle
console.log(Math.PI * Number.parseFloat('10px') ** 2);
console.log(Math.trunc(Math.random() * 6) + 1);
/// power of math.random
const randomInt = function (min, max) {
  return Math.trunc(Math.random() * (max - min)) + min;
};
console.log(randomInt(20, 10));
console.log(randomInt(2, 10));
//rounding integer
console.log(Math.trunc(33.3));
console.log(Math.round(23.3));
console.log(Math.round(23.7));
console.log(Math.ceil(23.3));
console.log(Math.ceil(23.9));
console.log(Math.floor(23.9));
console.log(Math.floor('23.9'));
console.log(Math.trunc(-23.4));
console.log(Math.floor(-34.8));

console.log((23.5).toFixed(0));
console.log((2.5).toFixed(3));
console.log((2.345).toFixed(2));
console.log(+(2.345).toFixed(2));
console.log(+(200000).toFixed(2));*/
/*

/// REMINDER OPERATOR
console.log(10 % 3);
console.log(10 / 3);
console.log(6 % 2);
console.log(6 / 2);
console.log(10 % 5);
console.log(10 / 5);
console.log(7 % 3);
//// check wheather  number is even or odd
const isEven = n => n % 2 === 0;
console.log(isEven(4));
console.log(isEven(5));
console.log(isEven(7));
console.log(isEven(14));
console.log(isEven(64));
/*
/// converting nobelist to an array
labelBalance.addEventListener('click', function () {
  [...document.querySelectorAll('.movements__row')].forEach((mov, i) => {
    // 0,2,4,,6,8,10
    if (i % 2 === 0) {
      mov.style.backgroundColor = 'orangered';
    }
    if (i % 3 === 0) {
      mov.style.backgroundColor = 'blue';
    }
  });
});
*/
/// NUMERIC SEPERATOR
// 287,460,000,000
/*
const diameter = 287_000_000; //(two seperator is not allow in the same place
console.log(diameter);

const price = 345_99;
console.log(price);

const transferFee1 = 15_00;
const transferFee2 = 1_500;

const PI = 3.1415;
console.log(PI);

console.log(Number('230_000')); //(not allowed)
console.log(parseInt('230_000')); //(alllowed)

*/
/*
///////////////////////////////////////
// Working with BigInt
console.log(2 ** 53 - 1);
console.log(Number.MAX_SAFE_INTEGER);
console.log(2 ** 53 + 1);
console.log(2 ** 53 + 2);
console.log(2 ** 53 + 3);
console.log(2 ** 53 + 4);

console.log(4838430248342043823408394839483204n);
console.log(BigInt(48384302));

// Operations
console.log(10000n + 10000n);
console.log(36286372637263726376237263726372632n * 10000000n);
// console.log(Math.sqrt(16n));

const huge = 20289830237283728378237n;
const num = 23;
console.log(huge * BigInt(num));

// Exceptions
console.log(20n > 15);
console.log(20n === 20);
console.log(typeof 20n);
console.log(20n == '20');

console.log(huge + ' is REALLY big!!!');

// Divisions
console.log(11n / 3n);
console.log(10 / 3);*/

//////////////////////////////////////////////////////////////////----WORKING WITH DATE-----
// create date
// to get the recent date
/*
const now = new Date();
console.log(now);
//
console.log(new Date('february 25 2009 18:05:43'));
console.log(new Date('february 25 2009 18:05:43'));
// passed date as number of seconds
console.log(new Date(account1.movementsDates[0]));

console.log(new Date(0));
console.log(new Date(3 * 24 * 60 * 60 * 1000));*/
/*
const future = new Date(2037, 10, 19, 15, 23);
console.log(future);
console.log(future.getFullYear());
console.log(future.getMonth());
console.log(future.getDate());
console.log(future.getDay());
console.log(future.getHours());
console.log(future.getMinutes());
console.log(future.getSeconds());
console.log(future.toISOString());
console.log(future.getTime());
console.log(new Date(2142253380000));
console.log(Date.now());
future.setFullYear(2040);
console.log(future);*/
/*
const future = new Date(2037, 10, 19, 15, 23);
console.log(future.getTime());
console.log(+future);
const daypassed = function (day1, day2) {
  return Math.abs((day1 - day2) / (1000 * 60 * 60 * 24));
};
const day1 = daypassed(new Date(2037, 3, 4), new Date(2037, 3, 14));
console.log(day1);

*/
/*
const Option2 = {
  style: 'currency',
  unit: 'celsius',
  currency: 'EUR',
  useGrouping: false,
};
const number = 32456789.22;
console.log('Us  :', new Intl.NumberFormat('en-US', Option2).format(number));
console.log('Uk  :', new Intl.NumberFormat('en-Uk', Option2).format(number));
console.log(
  'syrial  :',
  new Intl.NumberFormat('ar-SY', Option2).format(number)
);
console.log('Gamany :', new Intl.NumberFormat('de-DE', Option2).format(number));
console.log(
  'on you computer :',
  new Intl.NumberFormat(navigator.language, Option2).format(number)
);
//timer(2)
//1(setTimeout)
setTimeout(() => {
  console.log('am here');
}, 3000);
//2(setInterval)
let count = 200;
const time = setInterval(() => {
  const min = `${Math.trunc(count / 60)}`.padStart(2, 0);
  const sec = `${count % 60}`.padStart(2, 0);
  count++;
  console.log(`${`${Math.trunc(min / 60)}`.padStart(2, 0)}:${min}:${sec} AM`);
});*/
// another
/*
const now = new Date();
setInterval(function () {
  console.log(now);
}, 2000);
/// challenge
setInterval(() => {
  console.log(`${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`);
}, 1000);
// setInterval(function () {
//   console.clear();
// }, 8000);
*/
