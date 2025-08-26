# JavaScript Functions — 70 MCQs with Answers & Explanations

## Important Notes (core)

- Function declaration: `function fn(){}`. Declarations are hoisted (available before their definition in code).
- Function expression: `const fn = function(){}` or `let fn = function(){}`; not hoisted in the same way as declarations.
- Arrow functions: `const fn = (a) => a + 1`. Arrow functions have lexical `this`, no `arguments` object, and cannot be used as constructors.
- IIFE (Immediately Invoked Function Expression): `(function(){ /*...*/ })()` or `(()=>{})()` — useful to avoid polluting global scope.
- `this` binding depends on call site: method call (`obj.fn()`): `this` -> obj; plain function call -> `undefined` (strict mode) or global (non-strict); `bind`, `call`, `apply` set `this` explicitly.
- `new` operator: creates an object, sets its prototype to `Fn.prototype`, binds `this` inside the constructor, and returns the object unless constructor returns an object explicitly.
- `arguments` object: available in non-arrow functions, array-like but not a real array (use rest `...args` or `Array.from(arguments)` to convert).
- Rest parameters: `function f(...args){}` collect remaining args into an array. Spread `...` expands arrays into calls or literals.
- Default parameters: `function f(a=1) {}` assign default values when undefined.
- Closures: a function remembers the environment where it was created; use closures for data privacy and factories.
- Higher-order functions: functions that take functions as arguments or return functions (e.g., `map`, `filter`, function factories).
- Pure functions: same output for same input, no side effects — easier to test.
- Side effects: modifying global state, DOM, or arguments — not pure.
- Hoisting: function declarations and variable declarations move to top of scope; `let`/`const` are hoisted but uninitialized (TDZ).
- Execution context: when function executes, an execution context is created with lexical environment and `this` binding.
- Tail call optimization: not broadly supported in JS engines; avoid relying on it.
- Debounce/throttle: common function patterns for rate-limiting calls.

---

## MCQs (70)

1. Which creates a function declaration that is hoisted?
   A) `const f = () => {}`
   B) `function f() {}`
   C) `let f = function(){}`
   D) `var f = () => {}`

**Answer:** B

**Explanation:** Function declarations are hoisted; function expressions and arrow functions assigned to variables are not available before execution line.

2. Which of these has lexical `this`?
   A) Function declaration
   B) Function expression
   C) Arrow function
   D) Method shorthand

**Answer:** C

**Explanation:** Arrow functions inherit `this` from their defining scope; regular functions get `this` from call site.

3. Which will create a new object when called with `new`?
   A) Arrow function
   B) Function declaration
   C) Bound function returned by `bind` (when used with `new`)
   D) Methods created with object literal shorthand

**Answer:** B

**Explanation:** Only regular functions can be constructors with `new`; arrow functions cannot be used as constructors.

4. What does `fn.call(obj, a, b)` do?
   A) Calls `fn` asynchronously
   B) Calls `fn` with `this` set to `obj` and arguments `a`, `b`
   C) Binds `fn` permanently to `obj`
   D) Returns a bound function

**Answer:** B

**Explanation:** `call` invokes the function with explicit `this` and argument list.

5. Which returns an array of additional arguments passed to a function?
   A) `arguments` object
   B) `...args` rest parameter
   C) `Array.prototype.slice(arguments)`
   D) All of the above (A is array-like)

**Answer:** D

**Explanation:** `arguments` is array-like, `...args` is an actual array; you can convert `arguments` to array with `Array.from` or `slice`.

6. What happens if a function doesn't explicitly return a value?
   A) It returns `null`
   B) It returns `undefined`
   C) It throws an error
   D) It returns 0

**Answer:** B

**Explanation:** JS functions return `undefined` by default.

7. Which is true about arrow functions and `arguments`?
   A) `arguments` works inside arrow functions
   B) Arrow functions have their own `arguments`
   C) Arrow functions do not have `arguments`; they inherit from parent scope
   D) Arrow functions throw if `arguments` is used

**Answer:** C

**Explanation:** Arrow functions lack their own `arguments` object and will reference the parent's `arguments` if used.

8. How do you create an IIFE?
   A) `function(){ }()`
   B) `(function(){ })()`
   C) `function f() { f() }`
   D) `() => { }()`

**Answer:** B

**Explanation:** Wrapping the function expression and invoking it immediately creates an IIFE; arrow IIFE requires parentheses: `(()=>{})()`.

9. What does `fn.bind(obj)` return?
   A) Calls fn with obj
   B) A new function with `this` permanently bound to obj
   C) Undefined
   D) Throws

**Answer:** B

**Explanation:** `bind` returns a new function with a bound `this` and optional initial args.

10. Which of these is NOT true about function hoisting?
    A) Function declarations are hoisted
    B) Function expressions assigned to `var` are hoisted as undefined variables
    C) `let`/`const` assigned functions are available before their line
    D) Variable declarations (not initializations) are hoisted

**Answer:** C

**Explanation:** `let`/`const` are hoisted but in temporal dead zone until initialization.

11. Which is true about the `arguments` object?
    A) It is a real array
    B) It is array-like and has `length`
    C) It has array methods like `map` by default
    D) It is available in arrow functions

**Answer:** B

**Explanation:** `arguments` is array-like but lacks Array prototype methods.

12. Which is the preferred way to accept variable number of arguments as an array?
    A) `arguments`
    B) `...args` (rest parameters)
    C) `Array.prototype.slice.call(arguments)`
    D) `arguments.toArray()`

**Answer:** B

**Explanation:** Rest parameters are clearer and return a real array.

13. What will be logged by this code?

```js
function f() {
	console.log(this);
}
const o = { m: f };
o.m();
```

A) Global object
B) `undefined`
C) `o`
D) Error

**Answer:** C

**Explanation:** Method invocation sets `this` to receiver (`o`).

14. Which will throw when invoked?
    A) `const f = () => {}; new f();`
    B) `function F(){}; new F();`
    C) `Array();`
    D) `Math();`

**Answer:** A

**Explanation:** Arrow functions cannot be used as constructors with `new`.

15. Which is true about default parameters?
    A) They run at parse time
    B) They are evaluated at call time
    C) They can't reference earlier parameters
    D) They make function non-optimizable

**Answer:** B

**Explanation:** Default param expressions are evaluated for each call when the argument is `undefined`.

16. Which technique creates a closure?
    A) Returning an inner function that references outer variables
    B) Using `this` inside function
    C) Using `new` operator
    D) Using `call`/`apply`

**Answer:** A

**Explanation:** Closures are formed when inner functions reference variables from outer lexical scope.

17. What's the difference between `function f(){}` and `const f = function(){}` in hoisting?
    A) None
    B) The first is hoisted entirely; the second hoists the variable but not the function value
    C) The second is hoisted fully
    D) Both are not hoisted

**Answer:** B

**Explanation:** Declarations are hoisted with their definition; function expressions hoist the variable declaration only (undefined until assignment).

18. Which of the following is a higher-order function?
    A) A function that returns another function
    B) A function that takes a function as argument
    C) A function that does both
    D) All of the above

**Answer:** D

**Explanation:** Higher-order functions accept or return functions.

19. How do you create a function that remembers an internal counter across calls?
    A) Use global variable
    B) Use closure with private variable returned by inner function
    C) Use `this` only
    D) Use `arguments`

**Answer:** B

**Explanation:** Closures allow maintaining private state without polluting globals.

20. Which code ensures a function runs only once (subsequent calls no-op)?
    A) Use `fn.called = true` inside fn and check
    B) Wrap fn in a closure and track called flag
    C) Use `bind`
    D) Both A and B (B preferred)

**Answer:** D

**Explanation:** A works but pollutes fn; wrapping in closure keeps flag private.

21. What does `Function.prototype.apply` do differently from `call`?
    A) Nothing
    B) `apply` accepts arguments as an array-like object
    C) `call` accepts an array of args
    D) `apply` binds permanently

**Answer:** B

**Explanation:** `apply` takes an array/array-like for arguments; `call` takes arguments list.

22. Which returns a named function expression that is useful for recursion but doesn't pollute outer scope?
    A) `const f = function n(){ if(...) n() }`
    B) `function n(){}`
    C) `const n = () => { n() }`
    D) `var n = function(){}`

**Answer:** A

**Explanation:** Named function expressions allow internal recursion using the inner name; outer binding unaffected.

23. Which of these is a pure function?
    A) `function add(a,b){ return a+b }`
    B) Function that logs to console and returns value
    C) Function that mutates passed object
    D) Function that reads random value

**Answer:** A

**Explanation:** Pure functions depend only on inputs and produce no side effects.

24. What's the effect of `() => ({})` vs `() => {}`?
    A) First returns an empty object; second is empty function
    B) Both same
    C) Second returns object implicitly
    D) First throws

**Answer:** A

**Explanation:** Parentheses in arrow function allow returning an object literal implicitly.

25. How do you convert `arguments` to a real array?
    A) `Array.from(arguments)`
    B) `[].slice.call(arguments)`
    C) `[...arguments]` (only in ES6 environments where arguments is iterable)
    D) All of the above (C works in modern engines)

**Answer:** D

**Explanation:** Convert using `Array.from`, `slice.call`, or spread if supported.

26. Which is true about function parameters defaulting to earlier parameters?
    A) `function f(a=1,b=a){}` is allowed and `b` uses the value of `a`
    B) You cannot reference earlier params
    C) Defaults are evaluated before earlier params
    D) It throws a SyntaxError

**Answer:** A

**Explanation:** Later defaults can reference earlier parameters.

27. Which of these yields true for `typeof function(){}`?
    A) 'object'
    B) 'function'
    C) 'callable'
    D) 'method'

**Answer:** B

**Explanation:** `typeof` returns 'function' for functions.

28. Which statement about tail recursion in JS is safe to rely on across engines?
    A) It's widely implemented and safe
    B) It's not consistently implemented; avoid relying on it
    C) It doubles memory usage
    D) It prevents closures

**Answer:** B

**Explanation:** Tail-call optimization is not guaranteed across environments.

29. What is a common use case for `bind` besides setting `this`?
    A) Partial application (preset leading arguments)
    B) Async scheduling
    C) Throwing errors
    D) None

**Answer:** A

**Explanation:** `bind` can preset arguments creating partially applied functions.

30. Which will create a function that returns another function which adds `n`?
    A) `function makeAdder(n){ return function(x){ return x + n } }`
    B) `const makeAdder = n => x => x + n`
    C) Both A and B
    D) Neither

**Answer:** C

**Explanation:** Both forms create closures capturing `n`.

31. Which is true about function expressions declared with `var`?
    A) They are hoisted and initialized to `undefined` until assignment
    B) They are hoisted with value
    C) They behave like function declarations
    D) They are block-scoped

**Answer:** A

**Explanation:** `var` declarations are hoisted and initialized to `undefined`.

32. What does `new Function('a','b','return a+b')` do?
    A) Create a function from string (Function constructor)
    B) Throws
    C) Creates a closure to current scope
    D) Is identical to arrow functions

**Answer:** A

**Explanation:** Function constructor compiles a function but does not close over local scope (global only).

33. Which has better lexical scoping for `this` inside nested callbacks?
    A) Passing `self = this` to closure
    B) Use arrow functions for inner callbacks
    C) Use `.bind(this)` on callback
    D) Any of the above

**Answer:** D

**Explanation:** All are common patterns; arrow functions are concise.

34. What will `typeof (function*(){})` return?
    A) 'generator'
    B) 'function'
    C) 'object'
    D) 'generatorfunction'

**Answer:** B

**Explanation:** `typeof` returns 'function' for generator functions.

35. Which mechanism prevents global scope pollution when loading scripts?
    A) Wrapping code in IIFE
    B) Declaring variables with `var` globally
    C) Using global variables sparsely
    D) Using `alert`

**Answer:** A

**Explanation:** IIFE confines variables to local scope.

36. Which is true about function constructors and prototypes?
    A) Shared methods should be placed on `Constructor.prototype`
    B) Methods defined inside constructor are shared
    C) Prototype methods are not callable on instances
    D) Prototypes are unrelated to constructors

**Answer:** A

**Explanation:** Placing methods on prototype shares them among instances.

37. What is the result of invoking a named function expression's name from outside?
    A) It's accessible as outer binding
    B) It's undefined outside the function's body
    C) It throws a ReferenceError
    D) It creates a global variable

**Answer:** B

**Explanation:** Named function expression's name is local to the function only.

38. Which is true about `async function` compared with regular function?
    A) Always returns a Promise
    B) Returns value directly
    C) Cannot use `await`
    D) Is the same as generator

**Answer:** A

**Explanation:** `async` functions always return a Promise resolving to the returned value.

39. Which will cause a function's `this` to be permanently set regardless of later calls?
    A) `fn.bind(obj)` and using that bound function
    B) `fn.call(obj)`
    C) `fn.apply(obj)`
    D) `fn()`

**Answer:** A

**Explanation:** `bind` returns a new function with `this` permanently bound; `call`/`apply` are one-time invocations.

40. Which of these is NOT a best practice for functions?
    A) Keep them small and focused
    B) Avoid side effects when possible
    C) Use global variables heavily for state
    D) Prefer pure functions for predictability

**Answer:** C

**Explanation:** Heavy global state increases coupling and bugs.

41. What happens when you pass fewer arguments than parameters?
    A) Missing parameters are `null`
    B) Missing parameters are `undefined`
    C) Function throws
    D) Parameter values wrap around

**Answer:** B

**Explanation:** Missing params receive `undefined`, defaults apply if provided.

42. What does `function f(){ return arguments.length } f(1,2,3)` return?
    A) 0
    B) 3
    C) undefined
    D) throws

**Answer:** B

**Explanation:** `arguments.length` reflects number of arguments passed.

43. Which operator can expand an array into function arguments?
    A) Spread `...`
    B) Rest `...`
    C) Multiply `*`
    D) Spread only in array literals

**Answer:** A

**Explanation:** Spread `...arr` expands elements into individual args in function calls.

44. Which of these allows default value expressions to use earlier parameters?
    A) `function f(a=1,b=a+1){}`
    B) `function f(a=1,b=a+1,c=b+1){}`
    C) Both A and B
    D) None

**Answer:** C

**Explanation:** Later defaults can refer to earlier parameters.

45. What technique helps avoid callback hell?
    A) Promises/async-await
    B) Deeply nested callbacks
    C) setTimeout recursion
    D) Global arrays

**Answer:** A

**Explanation:** Promises and async/await flatten asynchronous control flow.

46. Which of these is true about function purity?
    A) Pure functions depend only on inputs and have no side effects
    B) Pure functions can mutate global state
    C) Pure functions are slower always
    D) Pure functions are not testable

**Answer:** A

**Explanation:** Purity aids testability and predictability.

47. What is the result of `typeof (async function(){})`?
    A) 'asyncfunction'
    B) 'function'
    C) 'object'
    D) 'promise'

**Answer:** B

**Explanation:** `typeof` returns 'function' for async functions.

48. Which method schedules a function to run after the current call stack completes but before repaint?
    A) `setTimeout(fn,0)`
    B) `Promise.resolve().then(fn)`
    C) `requestAnimationFrame(fn)`
    D) `setImmediate(fn)` (Node)

**Answer:** B

**Explanation:** Microtasks (Promises) run after current stack but before macrotasks like setTimeout; timing nuance varies.

49. Which of these will create a new `this` binding when called?
    A) Arrow function inside method
    B) Regular function called as method
    C) Bound function
    D) None

**Answer:** B

**Explanation:** Regular function invoked as method gets new `this`; arrow function uses lexical `this`.

50. What is function currying?
    A) Transforming a function with multiple arguments into a sequence of functions each with a single argument
    B) Adding default parameters
    C) Binding `this`
    D) Memoization

**Answer:** A

**Explanation:** Currying decomposes multi-arg functions into unary functions returning functions.

51. Which will memoize a pure function effectively?
    A) Cache results keyed by arguments
    B) Rely on global variables
    C) Mutate input objects
    D) Use random seeds

**Answer:** A

**Explanation:** Memoization stores input->output mapping to avoid recomputation.

52. What will `(() => this)()` return at top-level in Node strict mode?
    A) Global object
    B) `undefined`
    C) `this` lexically from module (module.exports) — in Node modules top-level `this` is {}
    D) throws

**Answer:** C

**Explanation:** In Node modules, top-level `this` is module.exports (object), arrow functions capture surrounding `this`.

53. Which of these will allow a function to be invoked with an array of arguments as if separate parameters?
    A) `fn.apply(null, arr)`
    B) `fn(...arr)`
    C) Both A and B
    D) Neither

**Answer:** C

**Explanation:** Both `apply` and spread syntax expand arrays into argument lists.

54. Which is true about generator functions `function*`?
    A) They return a generator object (iterable)
    B) They are executed fully on call
    C) `yield` cannot be used inside
    D) They are arrow functions

**Answer:** A

**Explanation:** Generator functions return an iterator and execution pauses at `yield`.

55. How can you ensure a method's `this` is the instance when passing it as callback?
    A) Use `instance.method.bind(instance)`
    B) Use arrow function wrapper `() => instance.method()`
    C) Use class field arrow methods (in modern JS)
    D) Any of the above

**Answer:** D

**Explanation:** Binding, wrapper, or arrow class fields are common solutions.

56. Which is a good reason to use named functions instead of anonymous ones?
    A) Easier debugging (stack traces)
    B) No reason
    C) Slower code
    D) Cannot be used as callbacks

**Answer:** A

**Explanation:** Named functions appear in stack traces and aid debugging.

57. Which returns true: `function f(a){ return typeof a === 'function' }` when passing `()=>{}`?
    A) true
    B) false
    C) undefined
    D) throws

**Answer:** A

**Explanation:** `typeof` returns 'function' for functions, including arrow functions.

58. What is a safe way to create private variables per instance in constructor functions?
    A) Use local variables inside constructor and privileged methods that close over them
    B) Put variables on prototype
    C) Use global variables
    D) Use `this` only

**Answer:** A

**Explanation:** Closures inside constructor can create private instance data.

59. When converting callback-based APIs to Promises, which pattern is common?
    A) Wrap the callback invocation in new Promise and call `resolve`/`reject`
    B) Use `async` and return value directly
    C) Throw inside callback
    D) Use `setTimeout`

**Answer:** A

**Explanation:** Promisify wraps callback style into Promise by resolving/rejecting in the callback.

60. Which of these is true about functions created with `Function` constructor?
    A) They do not close over local scope (they execute in global scope)
    B) They are faster
    C) They capture closures like normal functions
    D) They are same as eval

**Answer:** A

**Explanation:** `Function` constructor creates functions that only have access to global scope, not lexical scope.

61. Which is a reason to use `async/await` over raw Promises?
    A) Syntactic clarity and linear code style
    B) Better performance
    C) Fewer microtasks
    D) No need for error handling

**Answer:** A

**Explanation:** `async/await` makes asynchronous code read like synchronous code; error handling still needed.

62. Which will throw a TypeError: `class C { constructor(){ } static m(){} } new C().m()` ?
    A) No, works
    B) Yes, because static methods are not on instances
    C) Yes, because classes cannot have static methods
    D) Only in strict mode

**Answer:** B

**Explanation:** Static methods exist on constructor, not on instance prototype.

63. What is a common pitfall when using default params and `arguments`?
    A) `arguments` won't reflect defaulted parameters if they are omitted
    B) `arguments` always shows default values
    C) `arguments` is forbidden with defaults
    D) Defaults convert arguments to arrays

**Answer:** A

**Explanation:** If parameter uses default, `arguments` may not match parameter values in non-strict mode differences; prefer rest.

64. Which of these will preserve `this` when assigning method reference to a variable in class fields?
    A) Defining method as arrow function in class field (experimental / stage features)
    B) Using `.bind(this)` in constructor
    C) Both A and B
    D) None

**Answer:** C

**Explanation:** Arrow class fields and binding in constructor are ways to preserve `this`.

65. Which of these converts a synchronous function to asynchronous returning a Promise?
    A) `async function f(){ return 1 }`
    B) Wrapping result in `Promise.resolve` or returning new Promise
    C) Both A and B
    D) Neither

**Answer:** C

**Explanation:** `async` returns a Promise; manually returning Promise also makes it asynchronous-like.

66. Which tool helps to measure and guarantee function memoization correctness when inputs are objects?
    A) Use stable serialization of arguments as cache key (e.g., JSON.stringify for simple cases)
    B) Use object references directly (works only for same reference)
    C) Use WeakMap keyed by argument tuples
    D) Any of the above depending on requirements

**Answer:** D

**Explanation:** Approach depends on whether inputs are primitive or reference and on identity vs deep equality.

67. What is the behavior of `this` inside a function in strict mode when called without a receiver?
    A) `this` is `undefined`
    B) `this` is global object
    C) `this` throws
    D) `this` is null

**Answer:** A

**Explanation:** Strict mode leaves `this` undefined for plain calls.

68. Which of these will create a method on prototype using ES6 class syntax?
    A) `class A { m(){} }`
    B) `class A { constructor() { this.m = function(){} } }`
    C) Both
    D) Neither

**Answer:** A

**Explanation:** Class methods are placed on the prototype automatically.

69. What is the purpose of a named IIFE like `(function init(){ /*...*/ })()`?
    A) Self-documenting and allows internal recursion; name is local
    B) Exposes name globally
    C) Prevents hoisting
    D) None

**Answer:** A

**Explanation:** Named IIFE gives local name for recursion/debugging without polluting outer scope.

70. Which pattern helps prevent long call stacks for recursive async tasks?
    A) Use tail recursion (not reliable)
    B) Convert recursion to iterative loop or use setImmediate / nextTick / queueMicrotask to break the stack
    C) Use new Function
    D) Use global variables

**Answer:** B

**Explanation:** Breaking recursion with async scheduling or iterative algorithms avoids deep stacks.

---

## Quick Study Tips (functions)

- Prefer small, single-purpose functions; use higher-order functions for composition.
- Use rest parameters and spread for cleaner variadic handling.
- Use arrow functions for concise callbacks and when lexical `this` is desired; avoid for methods or constructors.
- Use closures for encapsulation and private state; avoid unnecessary global state.
- For async code prefer Promises / async-await; promisify older callback APIs when needed.

_File generated: 70 MCQs + Important Notes about JavaScript functions._
