# ALAB 317.1.1 — Working with TypeScript

**Version:** 1.0 | **Date:** 06/09/23

---

## Table of Contents

- [Introduction](#introduction)
- [Objectives](#objectives)
- [Resources](#resources)
- [Submission](#submission)
- [Part 1: Converting JavaScript to TypeScript](#part-1-converting-javascript-to-typescript)
- [Part 2: Fixing Existing Errors](#part-2-fixing-existing-errors)
- [Part 3: Creating a Generic Class](#part-3-creating-a-generic-class)
- [Part 4: Testing](#part-4-testing)
- [Part 5: Conclusion](#part-5-conclusion)

---

## Introduction

This lab works through a series of TypeScript problems to build a program that includes classes, unions, literal types, generics, and more. The goal is to familiarize you with basic TypeScript syntax and techniques while highlighting the similarities between TypeScript and standard JavaScript — giving you the confidence to use TypeScript in future projects.

---

## Objectives

- Convert an existing JavaScript file into TypeScript
- Fix existing but unidentified bugs using TypeScript's editor integration
- Write TypeScript from scratch, including:
  - Classes (with Generics)
  - Methods and Functions
  - Variables
- Test TypeScript code through simple implementations and console logging

---

## Resources

This lab uses **CodeSandbox**. If you need a refresher, visit the reference guide for instructions on:

- Creating an Account
- Making a Sandbox
- Navigating a Sandbox
- Submitting a Sandbox link to Canvas

---

## Submission

Submit your completed lab using the **Start Assignment** button on the assignment page in Canvas.

---

## Part 1: Converting JavaScript to TypeScript

You will start with a pre-configured CodeSandbox containing a single JavaScript file: `index.js`.

**Steps:**

1. Rename `index.js` to `index.ts` TypeScript is already installed and configured in the sandbox, so this is all that's needed
2. In `index.html`, update the script reference from `index.js` to `index.ts`
3. Add the following comment at the top of `index.ts` to enable error checking:

```ts
// @ts-check
```

---

## Part 2: Fixing Existing Errors

With error checking enabled, fix all errors in the base file by adding type annotations or correcting syntax.

**Within the `Vehicle` class:**

- Add appropriate types for all current properties and method parameters
- For the `status` property, use a **union of literals**:

```ts
status: "started" | "stopped";
```

**Additional fixes:**

- Adjust the `Car` and `MotorCycle` classes as needed based on TypeScript errors
- Change the `printStatus` function to accept a parameter of type `Vehicle`:

```ts
function printStatus(vehicle: Vehicle): void { ... }
```

- Fix any errors that surface from this type check
- Fix errors in the output statements below the function definitions

> TypeScript has now revealed errors that existed in the original code and allowed them to be fixed before runtime — with minimal additional code.

---

## Part 3: Creating a Generic Class

Create a new class called `NCycle` after the existing code.

**Setup:**

- Copy the existing `Vehicle` class as a starting point
- Modify `NCycle` to accept a **generic type** `T`
- Allow `make` and `model` to be either type `T` or an array of type `T`
- Adjust constructor parameters accordingly

**Implement a `print` method:**

- Returns `void`
- Accepts a single `number` parameter (optional or defaulted to `0`)
- Uses type guards to log the following:

| Condition | Output |
|-----------|--------|
| `make` and `model` are **not** arrays | `"This is a <make> <model> NCycle."` |
| Both are arrays **and** the index exists in each | `"This NCycle has a <make> <model> at <parameter>."` |
| Neither condition is true | `"This NCycle was not created properly."` |

**Implement a `printAll` method:**

- Returns `void`, no parameters
- Logs the same statements as `print` but iterates over all matching pairs in the `make` and `model` arrays

---

## Part 4: Testing

Test your code using the block below and compare with your own expected output:

```ts
// Rudimentary testing — not part of the assignment

const testCycle1 = new NCycle<number>(1, 2, 3);
testCycle1.print();
testCycle1.printAll();

const testCycle2 = new NCycle<string>("This", "That", 4);
testCycle2.print();
testCycle2.printAll();

const testCycle3 = new NCycle<string>("Make", 10, 4);
testCycle3.print(4);
testCycle3.printAll();

const makes4 = ["Volkswagen", "Tesla", "Audi"];
const models4 = ["Passat", "Model X", "A4"];
const testCycle4 = new NCycle<string[]>(makes4, models4, 4);
testCycle4.print(2);
testCycle4.printAll();

const makes5 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const models5 = [1, 1, 2, 3, 5];
const testCycle5 = new NCycle<number[]>(makes5, models5, 0);
testCycle5.print(7);
testCycle5.printAll();

function add(x: number, y: number): number {
  return x + y;
}

add(testCycle1.make, testCycle5.model[1]);
// Error expected here:
add(testCycle2.make, testCycle4.model[1]);
```

---

## Part 5: Conclusion

With your code tested, submit the link to your CodeSandbox according to the submission instructions above.

This code serves no immediate practical purpose, but demonstrates how straightforward it is to write TypeScript almost as simple as writing JavaScript. More importantly, this exercise highlights the power of TypeScript's editor integration and its ability to catch potential bugs **before** they reach runtime.

Without extensive testing, bugs in JavaScript code stay hidden until they cause problems. With TypeScript, well-structured code and type safety allow you to preempt those bugs early.
