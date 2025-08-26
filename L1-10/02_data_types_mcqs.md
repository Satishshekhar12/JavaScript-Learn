# JavaScript Data Types — 100 MCQs with Answers & Explanations

## Important Notes

- JavaScript has 8 primary data types: Number, String, Boolean, Null, Undefined, Symbol, BigInt, and Object.
- typeof null === "object" is a historical bug; treat `null` as its own primitive value.
- Numbers in JS are double-precision 64-bit floats. Use BigInt for integers outside the safe integer range (|n| > 2^53 - 1).
- NaN and Infinity are of type `number`.
- Strings are immutable sequences of UTF-16 code units.
- `undefined` means a variable has been declared but not given a value.
- `null` represents an intentional absence of value.
- Symbols are unique and useful for non-colliding object keys.
- Arrays, functions, dates, regexes are all objects at the language level.
- `typeof` returns a string representing the type; for functions it returns "function" (a special case).
- Use `Number.isNaN()` and `Number.isFinite()` to check numeric edge cases reliably.

---

## MCQs (100)

1. What is the result of `typeof 42`?
   A) "string"
   B) "number"
   C) "object"
   D) "undefined"

**Answer:** B

**Explanation:** 42 is a numeric literal; `typeof` returns "number".

2. What is the result of `typeof "hello"`?
   A) "string"
   B) "number"
   C) "object"
   D) "boolean"

**Answer:** A

**Explanation:** "hello" is a string primitive.

3. What does `typeof true` return?
   A) "number"
   B) "boolean"
   C) "string"
   D) "object"

**Answer:** B

**Explanation:** `true` is a boolean primitive.

4. What is `typeof null`?
   A) "null"
   B) "object"
   C) "undefined"
   D) "boolean"

**Answer:** B

**Explanation:** Due to a long-standing bug, `typeof null` returns "object".

5. What does `typeof undefined` return?
   A) "null"
   B) "object"
   C) "undefined"
   D) "number"

**Answer:** C

**Explanation:** `undefined` is its own type and `typeof` returns "undefined".

6. What does `typeof NaN` return?
   A) "number"
   B) "NaN"
   C) "undefined"
   D) "object"

**Answer:** A

**Explanation:** NaN is still a numeric value; `typeof NaN` is "number".

7. What does `typeof Infinity` return?
   A) "number"
   B) "Infinity"
   C) "undefined"
   D) "object"

**Answer:** A

**Explanation:** Infinity is part of the Number type.

8. What does `typeof Symbol('id')` return?
   A) "symbol"
   B) "string"
   C) "object"
   D) "undefined"

**Answer:** A

**Explanation:** Symbols are a primitive type introduced in ES6.

9. What does `typeof 10n` return (BigInt literal)?
   A) "bigint"
   B) "number"
   C) "object"
   D) "string"

**Answer:** A

**Explanation:** BigInt literals (ending with `n`) are type "bigint".

10. What is the result of `typeof {}`?
    A) "object"
    B) "array"
    C) "undefined"
    D) "null"

**Answer:** A

**Explanation:** Object literals produce "object".

11. What is `typeof []`?
    A) "object"
    B) "array"
    C) "undefined"
    D) "null"

**Answer:** A

**Explanation:** Arrays are special objects; `typeof` returns "object".

12. What does `typeof function() {}` return?
    A) "function"
    B) "object"
    C) "undefined"
    D) "null"

**Answer:** A

**Explanation:** `typeof` returns "function" for callable functions.

13. What is `typeof new Date()`?
    A) "object"
    B) "date"
    C) "undefined"
    D) "null"

**Answer:** A

**Explanation:** Date instances are objects.

14. `typeof /abc/` returns?
    A) "object"
    B) "regexp"
    C) "undefined"
    D) "null"

**Answer:** A

**Explanation:** Regular expressions are objects.

15. What does `typeof (typeof 5)` evaluate to?
    A) "string"
    B) "number"
    C) "object"
    D) "undefined"

**Answer:** A

**Explanation:** `typeof 5` is "number", and `typeof "number"` is "string".

16. Which of these is NOT a primitive type in JavaScript?
    A) Number
    B) Object
    C) String
    D) Symbol

**Answer:** B

**Explanation:** Object is not a primitive; primitives include Number, String, Boolean, Null, Undefined, Symbol, BigInt.

17. What is returned by `typeof new Number(5)`?
    A) "object"
    B) "number"
    C) "undefined"
    D) "primitive"

**Answer:** A

**Explanation:** `new Number(5)` creates a Number object wrapper, not a primitive.

18. What is the type of `JSON` global object?
    A) "object"
    B) "json"
    C) "undefined"
    D) "string"

**Answer:** A

**Explanation:** `JSON` is a standard built-in object.

19. If a variable is declared but not initialized, what's its value?
    A) null
    B) undefined
    C) 0
    D) ""

**Answer:** B

**Explanation:** Declared but uninitialized variables have the value `undefined`.

20. What does `typeof Math` return?
    A) "object"
    B) "math"
    C) "undefined"
    D) "number"

**Answer:** A

**Explanation:** Math is a built-in object with numeric utilities.

21. Which expression yields `true`?
    A) `typeof null === 'null'`
    B) `typeof null === 'object'`
    C) `null instanceof Object`
    D) `null === undefined`

**Answer:** B

**Explanation:** `typeof null` is "object" (legacy behavior); `null === undefined` is false.

22. What is the result of `typeof (function*(){})` (a generator function)?
    A) "function"
    B) "generator"
    C) "object"
    D) "undefined"

**Answer:** A

**Explanation:** Generators are functions; `typeof` returns "function".

23. For which value does `Number.isNaN(x)` return `true`?
    A) 0
    B) NaN
    C) "NaN"
    D) undefined

**Answer:** B

**Explanation:** `Number.isNaN` correctly identifies the numeric NaN value.

24. Which returns `true` for `Number.isFinite`?
    A) NaN
    B) Infinity
    C) 123
    D) "123"

**Answer:** C

**Explanation:** Only finite numeric primitives return true; strings do not.

25. Which of these is immutable?
    A) Object
    B) Array
    C) String
    D) Function

**Answer:** C

**Explanation:** String primitives are immutable; objects/arrays/functions are mutable.

26. Which is the safest way to check for an array?
    A) `typeof x === 'array'`
    B) `x instanceof Array`
    C) `Array.isArray(x)`
    D) `typeof x === 'object'`

**Answer:** C

**Explanation:** `Array.isArray` reliably checks arrays across frames.

27. How is a Symbol created?
    A) `Symbol()`
    B) `new Symbol()`
    C) `Symbol.new()`
    D) `createSymbol()`

**Answer:** A

**Explanation:** Symbols are created by calling `Symbol()`; `new Symbol()` throws.

28. Which is true about BigInt?
    A) It uses floating-point storage
    B) It represents arbitrarily large integers
    C) It's identical to Number
    D) It cannot be compared to Number

**Answer:** B

**Explanation:** BigInt stores integers beyond Number's safe range.

29. What does `typeof (async function(){})` return?
    A) "async"
    B) "function"
    C) "object"
    D) "undefined"

**Answer:** B

**Explanation:** Async functions are functions; `typeof` returns "function".

30. Which value will `typeof` say is "undefined"?
    A) `null`
    B) `void 0`
    C) `{}`
    D) `[]`

**Answer:** B

**Explanation:** `void 0` evaluates to `undefined`.

31. What is the value of `typeof (1n + 2n)`?
    A) "bigint"
    B) "number"
    C) "object"
    D) "NaN"

**Answer:** A

**Explanation:** BigInt arithmetic returns BigInt.

32. Which causes `typeof` to throw an error?
    A) `typeof undeclaredVar`
    B) `typeof window` (in Node)
    C) `typeof (function(){})`
    D) none of the above

**Answer:** D

**Explanation:** `typeof` never throws for undeclared identifiers; it returns "undefined".

33. What does `typeof (class {})` return?
    A) "function"
    B) "class"
    C) "object"
    D) "undefined"

**Answer:** A

**Explanation:** Classes are special functions; `typeof` returns "function".

34. Which is a primitive wrapper object?
    A) `new String('a')`
    B) `'a'`
    C) `Symbol('a')`
    D) `1n`

**Answer:** A

**Explanation:** `new String('a')` creates a String object wrapper around the primitive.

35. What does `typeof (0/0)` return?
    A) "number"
    B) "NaN"
    C) "undefined"
    D) "object"

**Answer:** A

**Explanation:** `0/0` is NaN and `typeof NaN` is "number".

36. Which is true about `undefined` and `null`?
    A) Both are strictly equal
    B) Both are loosely equal (`==`)
    C) `typeof null` is "null"
    D) They are both objects

**Answer:** B

**Explanation:** `null == undefined` is true, but `null === undefined` is false.

37. Which value is NOT equal to itself?
    A) 0
    B) NaN
    C) null
    D) undefined

**Answer:** B

**Explanation:** NaN is the only value in JS that is not equal to itself.

38. What is `typeof (Symbol.iterator)`?
    A) "symbol"
    B) "function"
    C) "object"
    D) "undefined"

**Answer:** A

**Explanation:** `Symbol.iterator` is a symbol.

39. Which construct produces an object with no prototype?
    A) `Object.create(null)`
    B) `{}`
    C) `new Object()`
    D) `[]`

**Answer:** A

**Explanation:** `Object.create(null)` creates a plain object with no prototype chain.

40. Which is the recommended check for `null`?
    A) `x == null`
    B) `typeof x === 'null'`
    C) `x === null`
    D) `x === undefined`

**Answer:** C

**Explanation:** For strict check use `x === null`.

41. Which returns `true` for `Object.prototype.toString.call([])`?
    A) "[object Array]"
    B) "[object Object]"
    C) "array"
    D) "object"

**Answer:** A

**Explanation:** This technique gives reliable internal [[Class]] strings.

42. Which of these values is falsy?
    A) "false"
    B) 1
    C) 0
    D) "0"

**Answer:** C

**Explanation:** The number 0 is falsy; "false" and "0" are truthy strings.

43. Which is truthy?
    A) `''` (empty string)
    B) `0`
    C) `[]`
    D) `null`

**Answer:** C

**Explanation:** Empty arrays are objects and therefore truthy.

44. What is the type of `arguments` inside a function (non-strict mode)?
    A) "object"
    B) "array"
    C) "arguments"
    D) "undefined"

**Answer:** A

**Explanation:** `arguments` is an object, not a true array.

45. What will `typeof (delete undefined)` return?
    A) "boolean"
    B) "undefined"
    C) "object"
    D) "number"

**Answer:** A

**Explanation:** `delete` returns a boolean; `typeof (delete something)` is "boolean".

46. What does `typeof Symbol('x').toString()` return?
    A) "string"
    B) "symbol"
    C) "object"
    D) "undefined"

**Answer:** A

**Explanation:** `.toString()` returns a string representation.

47. Which of these is a non-enumerable primitive property on functions?
    A) length
    B) prototype
    C) name
    D) arguments

**Answer:** C

**Explanation:** `name` is often non-writable and non-enumerable.

48. Which returns `true` for `Object.is(+0, -0)`?
    A) true
    B) false
    C) throws
    D) undefined

**Answer:** A

**Explanation:** `Object.is(+0, -0)` is true; `===` also considers them equal.

49. What is `Object.is(NaN, NaN)`?
    A) true
    B) false
    C) undefined
    D) throws

**Answer:** A

**Explanation:** `Object.is` treats NaN as equal to NaN, unlike `===`.

50. Which of these is a correct way to get a primitive string from a String object `sObj`?
    A) `sObj.valueOf()`
    B) `String(sObj)`
    C) `sObj + ''`
    D) All of the above

**Answer:** D

**Explanation:** All methods coerce to the primitive string.

51. Which type holds both integer and floating-point numbers?
    A) Number
    B) BigInt
    C) Integer
    D) Float

**Answer:** A

**Explanation:** Number in JS is a double-precision floating type; it stores integers and floats.

52. Which will coerce to number `0`?
    A) `''`
    B) `'0'`
    C) `false`
    D) All of the above

**Answer:** D

**Explanation:** All these values convert to numeric 0 when coerced.

53. What is the result of `typeof (new Map())`?
    A) "object"
    B) "map"
    C) "undefined"
    D) "collection"

**Answer:** A

**Explanation:** `Map` instances are objects.

54. Which returns `true` for plain object check?
    A) `x.constructor === Object`
    B) `Object.prototype.toString.call(x) === '[object Object]'`
    C) `x && typeof x === 'object' && x.constructor === Object`
    D) All of the above

**Answer:** D

**Explanation:** Each method can work; combination is safest across frames.

55. Which primitive cannot be represented as JSON directly?
    A) String
    B) Number
    C) Symbol
    D) Boolean

**Answer:** C

**Explanation:** Symbols are skipped by JSON serialization.

56. What is the type of `Promise.resolve()`?
    A) "object"
    B) "promise"
    C) "function"
    D) "undefined"

**Answer:** A

**Explanation:** Promises are objects.

57. What does `typeof (async () => {})` return?
    A) "function"
    B) "async"
    C) "object"
    D) "undefined"

**Answer:** A

**Explanation:** Async arrow functions are functions.

58. Which returns the primitive boolean from `new Boolean(true)`?
    A) `Boolean(new Boolean(true))`
    B) `new Boolean(true).valueOf()`
    C) `!!new Boolean(true)`
    D) All of the above

**Answer:** D

**Explanation:** All coerce or extract the primitive.

59. What is `typeof (function () {}.prototype)`?
    A) "object"
    B) "function"
    C) "undefined"
    D) "null"

**Answer:** A

**Explanation:** Function prototypes are objects.

60. Which returns `true` if `x` is callable?
    A) `typeof x === 'function'`
    B) `x instanceof Function`
    C) `typeof x === 'object' && typeof x.call === 'function'`
    D) A or B

**Answer:** D

**Explanation:** Both A and B are common checks for callability.

61. Which is the correct representation of a binary literal?
    A) `0b101` B) `101b0` C) `0x101` D) `binary(101)`

**Answer:** A

**Explanation:** `0b` prefix denotes binary in ES6.

62. What does `typeof 0xFF` return?
    A) "number"
    B) "hex"
    C) "object"
    D) "string"

**Answer:** A

**Explanation:** Hex literals are numbers.

63. Which returns `true` for `typeof` on typed arrays (e.g., `new Int8Array()`)?
    A) "object"
    B) "typedarray"
    C) "array"
    D) "number"

**Answer:** A

**Explanation:** Typed arrays are objects.

64. Which method returns the primitive value of a Date object?
    A) `date.valueOf()`
    B) `date.getTime()`
    C) `+date`
    D) All of the above

**Answer:** D

**Explanation:** All return the millisecond timestamp as a Number.

65. What is `typeof (Math.sin)`?
    A) "function"
    B) "number"
    C) "object"
    D) "undefined"

**Answer:** A

**Explanation:** Math.sin is a function.

66. Which statement is true for function parameters not passed in?
    A) They are `null`
    B) They are `undefined`
    C) They are 0
    D) They are empty string

**Answer:** B

**Explanation:** Missing parameters are `undefined`.

67. What is the type returned by `Symbol.for('x')`?
    A) "symbol"
    B) "string"
    C) "object"
    D) "undefined"

**Answer:** A

**Explanation:** `Symbol.for` returns a symbol from the global registry.

68. Which is true about string indexing?
    A) Strings are mutable via index assignment
    B) Indexing returns a 1-length string
    C) Indexing returns a character object
    D) Indexing returns a number

**Answer:** B

**Explanation:** `str[0]` returns a string of length 1; strings are immutable.

69. What happens when you add a string and number: `'5' + 2`?
    A) 7
    B) '52'
    C) NaN
    D) Error

**Answer:** B

**Explanation:** The + operator with a string triggers string concatenation.

70. Which is the correct way to check for `undefined` strictly?
    A) `x == undefined`
    B) `x === undefined`
    C) `typeof x === 'undefined'`
    D) B or C

**Answer:** D

**Explanation:** Both strict equality and `typeof` work; `typeof` is safe for undeclared variables.

71. What is the type of `Object.create(null)`?
    A) "object"
    B) "null"
    C) "undefined"
    D) "function"

**Answer:** A

**Explanation:** It creates an object with no prototype; still an object.

72. Which coercion yields `true`? `[] == false` ?
    A) true
    B) false
    C) throws
    D) undefined

**Answer:** A

**Explanation:** `[]` coerces to '' then to 0; `0 == false` is true.

73. Which returns the string primitive length?
    A) `('abc').length`
    B) `String('abc').length`
    C) `new String('abc').length`
    D) All of the above

**Answer:** D

**Explanation:** All yield 3; `new String` has a length property reflecting the primitive.

74. What's the JSON representation of `undefined` in an object value?
    A) `null`
    B) omitted
    C) `"undefined"`
    D) `0`

**Answer:** B

**Explanation:** `JSON.stringify({a:undefined})` omits the key entirely.

75. Which of these is NOT enumerable by default on plain objects?
    A) properties set normally
    B) properties on the prototype
    C) built-in methods like `toString`
    D) properties defined with `enumerable: false`

**Answer:** C

**Explanation:** Built-in prototype methods are typically non-enumerable.

76. What is `typeof (function(){ return arguments; }())`?
    A) "object"
    B) "array"
    C) "arguments"
    D) "function"

**Answer:** A

**Explanation:** `arguments` object is of type "object".

77. Which operator can test for property existence (including prototype)?
    A) `in`
    B) `hasOwnProperty`
    C) `Object.hasOwn`
    D) `typeof`

**Answer:** A

**Explanation:** `in` checks prototype chain; `hasOwnProperty` checks only own properties.

78. Which yields `true`: `typeof /a/ === 'object'` ?
    A) true
    B) false
    C) depends on engine
    D) undefined

**Answer:** A

**Explanation:** Regex literals are RegExp objects.

79. Which returns the primitive number from a Number object?
    A) `numObj.valueOf()`
    B) `Number(numObj)`
    C) `+numObj`
    D) All of the above

**Answer:** D

**Explanation:** All coerce or extract the primitive number.

80. What is the type of `Reflect` builtin?
    A) "object"
    B) "reflect"
    C) "function"
    D) "undefined"

**Answer:** A

**Explanation:** Reflect is a built-in object providing meta-operations.

81. Which returns `true` for an empty Map size?
    A) `new Map().size === 0`
    B) `Object.keys(new Map()).length === 0`
    C) `new Map() === {}`
    D) `typeof new Map() === 'map'`

**Answer:** A

**Explanation:** Map has a `size` property; other checks are invalid.

82. Which will produce a TypeError?
    A) Accessing a property on `null`
    B) Accessing a property on `undefined`
    C) Both A and B
    D) Neither

**Answer:** C

**Explanation:** Trying to read properties on `null` or `undefined` throws.

83. What is the type of `BigInt.asUintN`?
    A) "function"
    B) "bigint"
    C) "object"
    D) "undefined"

**Answer:** A

**Explanation:** It's a function on the BigInt global.

84. What does `typeof globalThis` return in modern engines?
    A) "object"
    B) "global"
    C) "undefined"
    D) "window"

**Answer:** A

**Explanation:** `globalThis` is the global object; `typeof` returns "object".

85. Which is the correct result: `typeof (Object.getPrototypeOf([]))`?
    A) "object"
    B) "array"
    C) "function"
    D) "undefined"

**Answer:** A

**Explanation:** The prototype is an object.

86. What is the result of `typeof (class{}())` (calling a class)?
    A) throws
    B) "object"
    C) "function"
    D) "undefined"

**Answer:** A

**Explanation:** Classes must be called with `new`; calling them as functions throws a TypeError.

87. What will `typeof (await Promise.resolve(1))` be inside an async function?
    A) "number"
    B) "promise"
    C) "object"
    D) "undefined"

**Answer:** A

**Explanation:** `await Promise.resolve(1)` yields the resolved value 1, a number.

88. Which is true about `Symbol.toStringTag`?
    A) It can change `Object.prototype.toString` output
    B) It's a Symbol
    C) Both
    D) Neither

**Answer:** C

**Explanation:** Defining `Symbol.toStringTag` changes the string tag used by `Object.prototype.toString`.

89. Which method freezes object (makes properties non-writable and non-configurable)?
    A) `Object.freeze(obj)`
    B) `Object.seal(obj)`
    C) `Object.preventExtensions(obj)`
    D) `Object.lock(obj)`

**Answer:** A

**Explanation:** `freeze` makes properties non-writable and non-configurable.

90. What does `typeof (function(){ return; }())` return when the function returns nothing explicitly?
    A) "undefined"
    B) "null"
    C) "void"
    D) "object"

**Answer:** A

**Explanation:** Functions that return nothing return `undefined`.

91. Which of these is NOT serialized by `JSON.stringify`?
    A) Functions
    B) Symbols
    C) `undefined` as object value
    D) All of the above

**Answer:** D

**Explanation:** Functions and symbols are omitted; `undefined` in objects is omitted as well.

92. What does `typeof (function(){ return typeof arguments; }())` return?
    A) "string"
    B) "object"
    C) "arguments"
    D) "undefined"

**Answer:** A

**Explanation:** `typeof arguments` is "object"; then `typeof "object"` is "string".

93. Which is true about primitive wrappers like `new Number(0)`?
    A) They are truthy even if they wrap falsy primitives
    B) They are falsy if the primitive is falsy
    C) They always coerce to false
    D) They are identical to primitives

**Answer:** A

**Explanation:** Object wrappers are objects and therefore truthy.

94. Which of these operations is allowed on BigInt?
    A) Mixing with Number in `+` without conversion
    B) Bitwise operations (e.g. `<<`)
    C) Decimal places
    D) Using `Math` methods

**Answer:** B

**Explanation:** Bitwise-like operations are available; mixing Number and BigInt throws, Math methods expect Number.

95. Which returns `true`: `typeof (function(){}) === 'function'` ?
    A) true
    B) false
    C) depends
    D) undefined

**Answer:** A

**Explanation:** Functions report "function" for `typeof`.

96. What is the result of `typeof /./.test`?
    A) "function"
    B) "object"
    C) "boolean"
    D) "undefined"

**Answer:** A

**Explanation:** `.test` is a function method on RegExp.prototype.

97. Which of these converts to number using unary plus?
    A) `+true`
    B) `+'123'`
    C) `+null`
    D) All of the above

**Answer:** D

**Explanation:** Unary + coerces to Number: +true = 1, +'123' = 123, +null = 0.

98. Which returns the same type as `typeof` for a Symbol?
    A) `Object.prototype.toString.call(Symbol('s'))` contains "Symbol"
    B) `typeof Symbol('s') === 'symbol'`
    C) Both A and B
    D) Neither

**Answer:** C

**Explanation:** Both checks show the value is a Symbol.

99. What will `typeof ([].push)` return?
    A) "function"
    B) "object"
    C) "number"
    D) "undefined"

**Answer:** A

**Explanation:** `push` is a function.

100. Which statement is accurate?
     A) `typeof` is trustworthy for distinguishing primitive vs object in all cases
     B) `typeof` returns precise built-in object names like "array"
     C) `typeof` returns a string, but some values (like null) are historical anomalies
     D) `typeof` throws an error for undeclared variables

**Answer:** C

**Explanation:** `typeof` is useful but has historical behaviors (e.g., `typeof null === 'object'`).

---

## Quick Study Tips

- Memorize the 8 primitive types and the odd `typeof null` behavior.
- Use `Array.isArray`, `Object.prototype.toString.call`, and `typeof` together when needed.
- Prefer primitives over wrapper objects (avoid `new String`, `new Number`).
- Use `Number.isNaN` and `Number.isFinite` for robust numeric checks.

---

_File generated: 100 MCQs + Important Notes about JavaScript data types._
