/*
JavaScript Execution Context — Notes, Examples, and MCQs

Important concepts:
- Global Execution Context: created when script first runs. Holds global object and outer lexical environment.
- Function Execution Context: created on each function call. Contains Local memory (variables, parameters), Scope chain, and `this` binding.
- Lexical Environment: the environment record + reference to outer lexical environment (used for closures).
- Hoisting: variable and function declarations are moved to top of their scope. `var` is hoisted and initialized to `undefined`; `let`/`const` are hoisted but not initialized (TDZ).
- Call stack: execution contexts are pushed/popped as functions are called/returned.
- Closures: functions retain access to the lexical environment where they were created, even after the outer function returns.
- Event loop / microtask vs macrotask: microtasks (Promises) run after current stack but before next macrotask (setTimeout).

Examples (safe to run):
*/
// 1) Hoisting example
function hoistExample() {
	console.log(a); // undefined (var is hoisted)
	// console.log(b); // ReferenceError if uncommented (let/const in TDZ)
	var a = 1;
	let b = 2;
	console.log(a); // 1
}
hoistExample();

// 2) Closure example
function outer() {
	const secret = 42;
	return function inner() {
		return secret; // inner closes over secret
	};
}
const getSecret = outer();
console.log(getSecret()); // 42

// 3) Call stack example
function a() {
	b();
	console.log("a");
}
function b() {
	c();
	console.log("b");
}
function c() {
	console.log("c");
}
a(); // Outputs: c b a (call stack LIFO)

// 4) Microtask vs Macrotask
console.log("script start");
setTimeout(() => console.log("macrotask"), 0);
Promise.resolve().then(() => console.log("microtask"));
console.log("script end");
// Typical output: script start, script end, microtask, macrotask

// -------------------
// MCQs about Execution Context (30)
// -------------------
/*
1) What is created when a function is invoked?
A) A new execution context
B) A new global object
C) A new prototype
D) A new module

Answer: A
Explanation: Each function call creates its own execution context on the call stack.

2) Which statement about hoisting is correct?
A) `var` declarations are hoisted and initialized to `undefined`.
B) `let` and `const` are hoisted and immediately initialized.
C) Function declarations are not hoisted.
D) Hoisting moves assignments as well as declarations.

Answer: A
Explanation: `var` is hoisted and set to undefined; `let`/`const` are hoisted but in TDZ until initialized.

3) What does TDZ stand for?
A) Temporal Dead Zone
B) Temporary Declaration Zone
C) Type Declaration Zone
D) Time Delay Zone

Answer: A
Explanation: TDZ is the period between entering scope and variable initialization for `let`/`const`.

4) Which structure manages execution contexts in JS?
A) Event loop
B) Call stack
C) Heap
D) Queue

Answer: B
Explanation: The call stack pushes execution contexts as functions are called.

5) Which of these is part of an execution context?
A) Variable environment
B) Scope chain
C) `this` binding
D) All of the above

Answer: D
Explanation: Execution context includes variable environment, lexical/scope chain and `this`.

6) What is a closure?
A) A function bundled with its lexical environment
B) A function with no parameters
C) A function that runs immediately
D) A function that cannot access outer variables

Answer: A
Explanation: Closures allow inner functions to access outer scope variables after outer returns.

7) When does the global execution context get created?
A) On first function call
B) When script first loads
C) When `window.onload` fires
D) When module imports resolve

Answer: B
Explanation: Global execution context is created before code execution begins.

8) Which is true about `arguments` object and arrow functions?
A) Arrow functions have their own `arguments` object
B) Arrow functions inherit `arguments` from parent scope
C) `arguments` is always undefined
D) Arrow functions throw when `arguments` is used

Answer: B
Explanation: Arrow functions do not have their own `arguments`.

example -> function normalFunc() { console.log(arguments); }
normalFunc(1, 2, 3); // [1, 2, 3]

9) Which runs earlier: microtask or macrotask?
A) Macrotask
B) Microtask
C) They run in parallel
D) Neither

Answer: B
Explanation: Microtasks (Promises) run before macrotasks like setTimeout after current stack.

10) Which will cause a ReferenceError due to TDZ?
{
	// let x = x;
}
Answer: Using a `let` variable before initialization triggers TDZ ReferenceError.

11) Which of the following is hoisted with its value?
A) Function declaration
B) `var` assignment
C) `let` declaration
D) `const` declaration

Answer: A
Explanation: Function declarations are hoisted with their function object; `var` only hoists declaration not assignment.

12) What is the scope chain used for?
A) Resolving variable references
B) Managing `this`
C) Scheduling tasks
D) Garbage collection

Answer: A
Explanation: Scope chain determines how identifiers are looked up through nested lexical environments.

13) Which environment stores objects and functions allocated at runtime?
A) Stack
B) Heap
C) Register
D) Queue

Answer: B
Explanation: Objects and functions are stored on the heap; the call stack holds references.

14) Which statement about `this` in function invocation is correct in strict mode?
A) `this` is the global object
B) `this` is `undefined`
C) `this` is always bound to function
D) `this` equals arguments

Answer: B
Explanation: In strict mode, unbound function calls set `this` to undefined.

15) Which of these can create closures?
A) Returning an inner function
B) Passing a function as callback
C) Assigning a function to a variable that references outer vars
D) All of the above

Answer: D
Explanation: All create closures when referencing outer lexical bindings.

16) Where is the lexical environment of a function created?
A) At call time
B) At creation time (when function is defined)
C) At program end
D) Never

Answer: B
Explanation: Lexical environment is tied to where the function is defined.

17) What happens to local variables when a function returns and nothing keeps references?
A) They remain forever
B) They become garbage collectible
C) They move to global scope
D) They throw errors

Answer: B
Explanation: When no references remain, variables are eligible for GC.

18) What does `async` function return when called?
A) A generator
B) A Promise
C) Undefined
D) A function

Answer: B
Explanation: Async functions return Promises.

19) Which of the following is NOT part of execution context creation phase?
A) Creation of variable object (or lexical environment)
B) Creation of scope chain
C) `this` binding
D) Event loop setup

Answer: D
Explanation: Event loop is separate runtime machinery.

20) What will be the output order for microtask vs macrotask example above?
Answer: script start, script end, microtask, macrotask

21) Which of these statements about hoisting of classes is correct?
A) Class declarations are hoisted and initialised like function declarations
B) Classes are hoisted but in TDZ like `let`/`const`
C) Classes are not hoisted at all
D) Classes are assigned to global object

Answer: B
Explanation: Class declarations are hoisted but are in TDZ until evaluation.

22) What is the lexical scope of a function declared inside a block with `let` outside that block?
A) The function's scope includes only the block if declared inside block
B) The function ignores block scope
C) The function is global
D) The function cannot be declared inside block

Answer: A
Explanation: Block-scoped declarations have scope limited to the block.

23) Which of these best describes the creation phase of execution context for functions?
A) Allocate memory for variables and functions, hoist declarations
B) Execute lines of code
C) Clean up memory
D) None

Answer: A
Explanation: Creation phase sets up memory for declarations before execution phase runs.

24) Which is true about tail-call optimization in JS engines?
A) It is widely guaranteed by spec and engines
B) It is optional and not reliably available
C) It breaks closures
D) It is deprecated

Answer: B
Explanation: TCO is not reliably available across engines.

25) Which of the following demonstrates closure memory safety concern (potential memory leak)?
Answer: Keeping large objects referenced inside closure prevents GC until closure is released.

26) What provides the link between nested lexical environments?
A) Scope chain
B) Prototype chain
C) Call stack
D) Heap

Answer: A
Explanation: Scope chain provides lexical outer references.

27) Which is true about function declarations inside blocks (ES6)?
A) Their behaviour depends on strict vs non-strict and engine; prefer function expressions for block-scoped behavior
B) They are always global
C) They cannot be used
D) They hoist to top-level always

Answer: A
Explanation: Block-level function declarations have historically inconsistent semantics; use expressions for clarity.

28) What does the call stack do when an exception is thrown and not caught in current context?
A) Pops contexts until there is a catch handler or top-level reached and crash
B) Pushes new context
C) Continues execution normally
D) Converts to promise

Answer: A
Explanation: Uncaught exceptions unwind the stack searching for handlers.

29) Which of these is true about global variables created without `var`/`let`/`const` in non-strict mode?
A) They become properties of the global object
B) They are block-scoped
C) They are in TDZ
D) They throw ReferenceError

Answer: A
Explanation: Implicit globals become properties on global object (avoid this pattern).

30) Which of following is true regarding optimization and execution contexts?
A) Creating many closures can increase memory usage but is often acceptable; be mindful of large retained data
B) Closures never affect performance
C) Execution contexts are free of cost
D) All functions are inlined by engines

Answer: A
Explanation: Closures retain references; memory/perf tradeoffs exist.

*/
