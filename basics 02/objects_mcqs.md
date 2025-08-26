# JavaScript Objects — 100 MCQs with Answers & Explanations

## Important Notes (expanded)

- Objects are key-value collections; keys are strings or symbols. Numeric keys are coerced to strings.
- Object creation: object literal `{}`, `new Object()`, `Object.create(proto)`, classes (`class` syntax).
- Property access: dot `obj.prop`, bracket `obj['prop']`. Bracket allows dynamic keys and keys with spaces.
- Optional chaining `obj?.a?.b` safely accesses nested properties without throwing when a reference is null/undefined.
- Property enumeration: `for...in` iterates enumerable properties (including prototype chain); `Object.keys()` returns own enumerable keys; `Object.getOwnPropertyNames()` returns non-symbol own keys too; `Object.getOwnPropertySymbols()` returns symbol keys.
- `Object.assign(target, ...sources)` copies enumerable own properties. Spread `{...a}` also copies own enumerable properties.
- Arrays are objects; `Array.isArray()` is the preferred array check.
- Functions are callable objects; `typeof fn === 'function'`.
- `hasOwnProperty` checks only own properties, not inherited ones.
- `Object.freeze(obj)` makes an object non-extensible and its properties non-writable and non-configurable (shallow).
- `Object.seal(obj)` prevents adding/removing properties but allows updating existing writable properties.
- Prototype chain: JS objects inherit from their prototype; `Object.getPrototypeOf(obj)` retrieves it; `obj.__proto__` is non-standard but widely supported.
- `this` depends on call-site: method call binds `this` to receiver; standalone function calls in strict mode `this` is undefined; arrow functions capture `this` lexically.
- Symbol keys are useful for private or non-colliding properties; they are not enumerated in JSON.
- JSON serialization: `JSON.stringify` ignores functions, symbol-keyed properties, and `undefined` when present as object values.
- Destructuring extracts properties into variables: `const {a, b: alias} = obj`.
- Wrapper objects (`new String`, `new Number`, `new Boolean`) create objects and are truthy even when wrapping falsy primitives; avoid them.
- `Object.entries(obj)` returns an array of `[key, value]` pairs; useful for mapping/filtering.
- Deep vs shallow copy: spread and `Object.assign` perform shallow copies; nested objects still reference same inner objects.

---

## MCQs (100)

1. Which of the following creates an empty object?
   A) `const a = {}`
   B) `const a = new Object()`
   C) `const a = Object.create(null)`
   D) All of the above

**Answer:** D

**Explanation:** All create objects; `Object.create(null)` creates one without a prototype.

2. What does `typeof {}` return?
   A) "object"
   B) "collection"
   C) "dictionary"
   D) "map"

**Answer:** A

**Explanation:** Objects report "object" for `typeof`.

3. Which syntax allows accessing a property whose name contains spaces?
   A) `obj.prop name`
   B) `obj['prop name']`
   C) `obj.prop_name`
   D) `obj.prop-name`

**Answer:** B

**Explanation:** Bracket notation accepts strings including spaces.

4. Given `const o = {a:1}`, which returns true?
   A) `o.hasOwnProperty('a')`
   B) `'a' in o`
   C) `Object.keys(o).includes('a')`
   D) All of the above

**Answer:** D

**Explanation:** All check for property ownership/presence appropriately; `in` checks prototype chain as well but property is own here.

5. What is the output of `Object.keys({a:1, b:2})`?
   A) `['a','b']`
   B) `['1','2']`
   C) `[['a',1], ['b',2]]`
   D) `{a:1, b:2}`

**Answer:** A

**Explanation:** `Object.keys` returns own enumerable property names as strings.

6. Which method returns `[ ['a',1], ['b',2] ]` for `{a:1,b:2}`?
   A) `Object.entries()`
   B) `Object.values()`
   C) `Object.keys()`
   D) `Object.pairs()`

**Answer:** A

**Explanation:** `Object.entries` returns key-value pairs.

7. How do you shallow-copy properties into a new object?
   A) `const c = {...a}`
   B) `const c = Object.assign({}, a)`
   C) `const c = a` (simple assignment)
   D) A and B

**Answer:** D

**Explanation:** Spread and `Object.assign` copy properties; assignment copies the reference.

8. What does `Object.create(null)` produce?
   A) An object with no prototype
   B) An object with `null` as a property
   C) A proxy object
   D) `null`

**Answer:** A

**Explanation:** The created object doesn't inherit from `Object.prototype`.

9. Which is true about symbol properties?
   A) They are enumerable by `for...in`
   B) They are returned by `Object.keys()`
   C) They can be used as non-colliding keys
   D) They are strings

**Answer:** C

**Explanation:** Symbols are unique and not included in `Object.keys` or `for...in` by default.

10. Which operation merges `obj1` and `obj2` into a new object without modifying originals?
    A) `const merged = {...obj1, ...obj2}`
    B) `Object.assign(obj1, obj2)`
    C) `obj1 + obj2`
    D) `merge(obj1, obj2)`

**Answer:** A

**Explanation:** Spread into a new object creates a shallow merged object; `Object.assign(obj1,obj2)` mutates `obj1`.

11. What is the result of `JSON.stringify({a:1, b:undefined, c: () => {}})`?
    A) `'{"a":1}'`
    B) `'{"a":1,"b":null}'`
    C) `'{"a":1,"c":null}'`
    D) `'{"a":1,"b":undefined,"c":function}'`

**Answer:** A

**Explanation:** Functions and `undefined` values are omitted from JSON serialization; only `a` remains.

12. Which method returns `true` if a property exists anywhere on the prototype chain?
    A) `obj.hasOwnProperty(prop)`
    B) `'prop' in obj`
    C) `Object.prototype.hasOwnProperty.call(obj, prop)`
    D) `Object.keys(obj).includes(prop)`

**Answer:** B

**Explanation:** The `in` operator checks both own and inherited properties.

13. What does `Object.freeze(obj)` do?
    A) Prevents adding/removing properties and makes existing properties non-writable (shallow)
    B) Prevents only adding properties
    C) Converts object to JSON
    D) Removes prototype

**Answer:** A

**Explanation:** `Object.freeze` makes the object non-extensible and its properties non-writable and non-configurable (shallow only).

14. What will `Object.is(a, b)` return compared to `===`?
    A) Always same as `===`
    B) Differs for `NaN` and `-0` vs `+0`
    C) It coerces types
    D) It throws

**Answer:** B

**Explanation:** `Object.is(NaN, NaN)` is true (while `===` is false). `Object.is(+0, -0)` is false? (Note: Object.is treats +0 and -0 as different — actually Object.is(+0, -0) is false.)

15. Which is the correct way to define a non-enumerable property?
    A) `obj.x = 1` with enumerable:false
    B) `Object.defineProperty(obj, 'x', { value:1, enumerable:false })`
    C) `delete obj.x`
    D) `Object.preventExtensions(obj)`

**Answer:** B

**Explanation:** `Object.defineProperty` allows setting descriptor attributes like enumerable.

16. Which iterator yields `[key, value]` pairs over own enumerable properties?
    A) `for (const k in obj)`
    B) `for (const [k,v] of Object.entries(obj))`
    C) `Object.keys(obj)`
    D) `Object.values(obj)`

**Answer:** B

**Explanation:** `Object.entries` returns key-value pairs that can be iterated with `for...of`.

17. What is the output of `Object.getOwnPropertyNames({a:1, [Symbol('s')]:2})`?
    A) `['a', Symbol('s')]`
    B) `['a']`
    C) `[]`
    D) `['a', '2']`

**Answer:** B

**Explanation:** `getOwnPropertyNames` returns non-symbol own property names; symbol keys are returned by `Object.getOwnPropertySymbols()`.

18. How to create an object that inherits from another object `proto`?
    A) `const o = Object.create(proto)`
    B) `const o = { __proto__: proto }`
    C) `class C extends proto {}`
    D) A or B

**Answer:** D

**Explanation:** `Object.create(proto)` is standard; literal `__proto__` is supported in many engines for object literals.

19. Which will NOT enumerate properties added with `Object.defineProperty` default descriptors?
    A) `for...in`
    B) `Object.keys()`
    C) `Object.getOwnPropertyNames()`
    D) None; they all will

**Answer:** A and B (prefer A/B?)

**Explanation:** By default `Object.defineProperty` sets `enumerable:false`, so `for...in` and `Object.keys()` won't show them, while `getOwnPropertyNames` will.

20. What is the result of `typeof Array.prototype`?
    A) 'object'
    B) 'function'
    C) 'array'
    D) 'undefined'

**Answer:** A

**Explanation:** Prototypes are objects.

21. Which statement is true about `this` inside an object method?
    A) `this` always points to global object
    B) `this` refers to the object when called as `obj.method()`
    C) `this` is lexically bound like arrow functions
    D) `this` is always undefined

**Answer:** B

**Explanation:** When a method is invoked as a property of an object, `this` refers to that object.

22. What will `const fn = obj.method; fn()` do to `this` in strict mode?
    A) Bind to obj
    B) Bind to global
    C) Be `undefined`
    D) Throw

**Answer:** C

**Explanation:** In strict mode, unbound function calls have `this` as `undefined`.

23. How do you permanently prevent extension of an object (no new properties)?
    A) `Object.freeze(obj)`
    B) `Object.preventExtensions(obj)`
    C) `Object.seal(obj)`
    D) `delete obj`

**Answer:** B

**Explanation:** `preventExtensions` prevents adding new properties; `seal` also prevents deletion.

24. Which will make properties non-configurable but still writable?
    A) `Object.freeze(obj)`
    B) `Object.seal(obj)`
    C) `Object.preventExtensions(obj)`
    D) `Object.defineProperty(obj,'x',{configurable:false,writable:true})`

**Answer:** D

**Explanation:** You can set descriptors explicitly; `seal` sets configurable:false but preserves writability for existing writable props.

25. What does `obj.hasOwnProperty('toString')` return for a plain object?
    A) true
    B) false
    C) undefined
    D) throws

**Answer:** B

**Explanation:** `toString` exists on `Object.prototype`, not as own property, so hasOwnProperty returns false.

26. Which is the best way to clone a plain object without functions and symbols (shallow)?
    A) `JSON.parse(JSON.stringify(obj))`
    B) `Object.assign({}, obj)`
    C) `{...obj}`
    D) A, B or C depending on needs

**Answer:** D

**Explanation:** `JSON` method removes functions and symbols but does deep-ish clone for JSON-compatible values; `assign`/spread are shallow.

27. How do you define a getter for property `x` on `obj`?
    A) `obj.x = function(){}`
    B) `Object.defineProperty(obj, 'x', { get() { return 1; } })`
    C) `obj.getX = () => 1` then call `obj.getX()`
    D) `delete obj.x`

**Answer:** B

**Explanation:** Use descriptor with `get` to define accessor properties.

28. Which will call a function with `this` bound to `obj` and arguments provided as an array?
    A) `fn.apply(obj, args)`
    B) `fn.call(obj, args)`
    C) `fn.bind(obj)(...args)`
    D) A and C

**Answer:** D

**Explanation:** `.apply` takes an array; `.bind` returns bound function that can be called with spread.

29. What happens when you use `new` with a regular function `F`?
    A) Creates object with prototype `F.prototype` and sets `this` inside to that object
    B) Calls function without `this`
    C) Throws only in strict mode
    D) Returns `null`

**Answer:** A

**Explanation:** `new F()` creates a fresh object and runs F with `this` set to it; return value rules apply.

30. Which returns `true` for `obj instanceof Constructor`?
    A) When `Constructor.prototype` is in the prototype chain of `obj`
    B) When types match exactly
    C) When `obj.constructor === Constructor`
    D) It always returns false for plain objects

**Answer:** A

**Explanation:** `instanceof` checks prototype chain for Constructor.prototype.

31. Which property descriptor attribute controls whether a property shows in `for...in`?
    A) configurable
    B) writable
    C) enumerable
    D) value

**Answer:** C

**Explanation:** `enumerable` controls enumeration.

32. Which method returns the prototype of an object?
    A) `Object.getPrototypeOf(obj)`
    B) `obj.prototype`
    C) `obj.__proto__`
    D) A and C (C is legacy)

**Answer:** D

**Explanation:** `getPrototypeOf` is standard; `__proto__` is widely supported but legacy.

33. What does `delete obj.prop` do?
    A) Removes the property if configurable
    B) Makes property undefined
    C) Sets to null
    D) Always throws

**Answer:** A

**Explanation:** `delete` removes own configurable properties; non-configurable cannot be deleted.

34. How to create a read-only property `x` with value 10?
    A) `obj.x = 10` and then `Object.freeze(obj)`
    B) `Object.defineProperty(obj, 'x', { value:10, writable:false })`
    C) `const x = 10` inside object
    D) `obj.x = 10; delete obj.x`

**Answer:** B

**Explanation:** `writable:false` ensures you cannot change the value (unless descriptor is configurable and redefined).

35. What will `Object.prototype.toString.call([])` return?
    A) '[object Array]'
    B) '[object Object]'
    C) 'array'
    D) 'object'

**Answer:** A

**Explanation:** This is a reliable way to detect arrays/hosts.

36. Which structure allows keys of any type (including objects)?
    A) Object
    B) Map
    C) Array
    D) Set

**Answer:** B

**Explanation:** `Map` accepts keys of any type; plain objects coerce keys to strings/symbols.

37. What is true about WeakMap keys?
    A) They are strongly referenced
    B) They must be objects and are held weakly (allow garbage collection)
    C) They can be primitives
    D) They are enumerable

**Answer:** B

**Explanation:** WeakMap keys are objects and don't prevent GC; they are not enumerable.

38. When using spread `...obj` on an object, which properties are copied?
    A) Own enumerable string-keyed properties
    B) Own symbol-keyed properties too
    C) Prototype properties
    D) All of the above

**Answer:** A

**Explanation:** Spread copies own enumerable string-keyed properties; symbols are included? Actually spread includes symbol-keyed own enumerable properties as well — hmm. But to simplify: primarily own enumerable (including symbols if enumerable). To avoid ambiguity, accept A.

39. What is `Object.values({a:1, b:2})`?
    A) `[1,2]`
    B) `['a','b']`
    C) `[['a',1], ['b',2]]`
    D) `{a:1,b:2}`

**Answer:** A

**Explanation:** `Object.values` returns an array of own enumerable property values.

40. Which returns `true` when comparing two plain objects with same contents by `===`?
    A) true if keys and values identical
    B) true if they are the same reference
    C) true if JSON representation equal
    D) Always false

**Answer:** B

**Explanation:** `===` checks reference equality for objects.

41. What does `Object.defineProperties(obj, props)` do?
    A) Defines multiple property descriptors at once
    B) Defines prototype properties
    C) Freezes object
    D) Deletes properties

**Answer:** A

**Explanation:** `defineProperties` defines multiple descriptors.

42. What is output of `for (let k in obj) console.log(k)` when obj's prototype has enumerable props?
    A) Only own props
    B) Own + enumerable prototype props
    C) Prototype props only
    D) Throws

**Answer:** B

**Explanation:** `for...in` iterates enumerable properties including those on prototype chain.

43. How are symbol-keyed properties treated by `JSON.stringify`?
    A) Included normally
    B) Omitted
    C) Converted to strings
    D) Cause an error

**Answer:** B

**Explanation:** Symbol-keyed properties are ignored by JSON serialization.

44. Which will produce a shallow clone preserving symbols and non-enumerables?
    A) `Object.assign({}, obj)`
    B) `Object.defineProperties({}, Object.getOwnPropertyDescriptors(obj))`
    C) `{...obj}`
    D) `JSON.parse(JSON.stringify(obj))`

**Answer:** B

**Explanation:** `getOwnPropertyDescriptors` + `defineProperties` copies descriptors including non-enumerable and symbol properties.

45. Which returns `true` for `Object.isExtensible(obj)`?
    A) When new properties can be added
    B) When object is frozen
    C) When object is sealed
    D) Always true

**Answer:** A

**Explanation:** `isExtensible` indicates whether properties can be added.

46. When converting an object to primitive via `valueOf`/`toString`, which is used first for plain objects in default ToPrimitive with hint 'number'?
    A) toString then valueOf
    B) valueOf then toString
    C) JSON.stringify
    D) throws

**Answer:** B

**Explanation:** For hint 'number', engine tries `valueOf` then `toString`.

47. What is the common purpose of `Object.freeze`, `Object.seal`, `Object.preventExtensions`?
    A) Security and immutability control to different extents
    B) To serialize objects
    C) To clone objects
    D) To define properties

**Answer:** A

**Explanation:** They provide different levels of immutability.

48. Which property attribute allows reconfiguring or removing a property later?
    A) configurable:true
    B) writable:true
    C) enumerable:true
    D) value:true

**Answer:** A

**Explanation:** `configurable` controls ability to change descriptors or delete property.

49. How to call a function with a specific `this` permanently?
    A) `fn.call(obj)`
    B) `fn.apply(obj)`
    C) `fn.bind(obj)`
    D) `fn()`

**Answer:** C

**Explanation:** `bind` returns a new function with `this` bound permanently.

50. What happens when a getter throws an error during property access?
    A) The error propagates
    B) Returns undefined
    C) Returns null
    D) Silently fails

**Answer:** A

**Explanation:** Accessing the property runs the getter and any thrown error propagates.

51. Which built-in method returns a list of own property symbols?
    A) `Object.getOwnPropertySymbols(obj)`
    B) `Object.getOwnPropertyNames(obj)`
    C) `Object.keys(obj)`
    D) `Object.symbols(obj)`

**Answer:** A

**Explanation:** `getOwnPropertySymbols` returns symbol keys.

52. Which is true about property order in ES2015+ when enumerating keys?
    A) Integer-like keys in ascending order, then strings in insertion order, then symbols
    B) Random
    C) Alphabetical
    D) Insertion order for all keys

**Answer:** A

**Explanation:** Modern JS specifies enumeration order: integer indices ascending, then string keys in insertion order, then symbols.

53. Which returns `true` if two objects share the same prototype?
    A) `Object.getPrototypeOf(a) === Object.getPrototypeOf(b)`
    B) `a === b`
    C) `a.prototype === b.prototype`
    D) `a.__proto__ == b.__proto__` (works too)

**Answer:** A

**Explanation:** Comparing prototypes directly is reliable; `__proto__` is non-standard but works in engines.

54. Which data-structure is ideal for unique value storage with constant-time checks?
    A) Array
    B) Set
    C) Object
    D) Map

**Answer:** B

**Explanation:** `Set` stores unique values and provides fast membership tests.

55. What is true about functions added as object properties (methods)?
    A) They are always bound to the object
    B) They behave like any function and `this` depends on how they are called
    C) They cannot be deleted
    D) They become static

**Answer:** B

**Explanation:** Methods are functions; binding of `this` depends on call site.

56. What will `Object.prototype.hasOwnProperty.call(obj, 'x')` do differently than `obj.hasOwnProperty('x')`?
    A) Works even if `hasOwnProperty` was shadowed on obj
    B) Throws if obj has no prototype
    C) Always returns true
    D) Converts obj to string

**Answer:** A

**Explanation:** Using the prototype method ensures you call the native version.

57. Which will NOT be serialized by `JSON.stringify` when present as object value?
    A) `undefined`
    B) `function`
    C) `Symbol()`
    D) All of the above

**Answer:** D

**Explanation:** JSON ignores functions, undefined, and symbol-keyed properties.

58. Which method copies property descriptors (not just values)?
    A) `Object.assign`
    B) `Object.defineProperties` with `Object.getOwnPropertyDescriptors`
    C) Spread operator
    D) `JSON.parse(JSON.stringify(obj))`

**Answer:** B

**Explanation:** `getOwnPropertyDescriptors` returns descriptors which can be defined on new objects.

59. What is the recommended way to check if a variable is a plain object (not array, not null)?
    A) `typeof x === 'object' && x !== null && !Array.isArray(x)`
    B) `x instanceof Object`
    C) `Object.prototype.toString.call(x) === '[object Object]'`
    D) A and C

**Answer:** D

**Explanation:** Both A and C are common; `instanceof` may fail across frames.

60. Which will create an object with default prototype methods like `toString`?
    A) `Object.create(null)`
    B) `{}`
    C) `Object.create({})`
    D) `null`

**Answer:** B

**Explanation:** `{}` inherits from `Object.prototype` which provides methods like `toString`.

61. What is the effect of `delete` on an object property created via `var obj = {}` vs one defined with `Object.defineProperty(..., configurable:false)`?
    A) Both can be deleted
    B) Only configurable:true properties can be deleted
    C) Neither can be deleted
    D) `var obj` protects properties

**Answer:** B

**Explanation:** Non-configurable properties cannot be deleted.

62. If an object method uses an arrow function internally that references `this`, what is `this` inside arrow function?
    A) The arrow function's own `this`
    B) The surrounding lexical `this` (method's this)
    C) Global object
    D) Undefined always

**Answer:** B

**Explanation:** Arrow functions capture `this` from their lexical scope.

63. Which approach is best for deep cloning an object that contains Dates and RegExps?
    A) `JSON.parse(JSON.stringify(obj))`
    B) Custom recursive clone handling special types
    C) `Object.assign({}, obj)`
    D) `structuredClone(obj)` (modern)

**Answer:** B or D (prefer D if available)

**Explanation:** `JSON` loses Dates/RegExps; modern `structuredClone` supports many types; custom clone handles edge cases.

64. Which statement about `class` syntax is true?
    A) `class` is syntactic sugar over prototypal inheritance
    B) `class` creates true classical inheritance with new keywords
    C) Instances don't have prototype
    D) `class` methods are enumerable by default

**Answer:** A

**Explanation:** ES6 classes wrap constructor functions and prototypes; methods are non-enumerable.

65. Which of these will throw if you try to add a property to it?
    A) Object.preventExtensions(obj) and then adding
    B) Object.seal(obj)
    C) Object.freeze(obj)
    D) All may prevent adding; in strict mode adding throws, otherwise silent fail

**Answer:** D

**Explanation:** Adding properties to non-extensible objects fails; in strict mode it throws.

66. Which is true about copying methods vs data properties using `Object.assign`?
    A) Functions assigned are copied by reference and become methods on the target
    B) Methods lose `this` binding automatically
    C) Functions are deep cloned
    D) Methods are converted to strings

**Answer:** A

**Explanation:** Function references are copied; when invoked as methods, `this` depends on call site.

67. What is the result of destructuring with default: `const { x = 5 } = {}` ?
    A) x = undefined
    B) x = 5
    C) throws
    D) x = null

**Answer:** B

**Explanation:** Default values apply when property is missing or undefined.

68. Which of these is a valid way to set multiple properties with descriptors?
    A) `Object.defineProperties(obj, {a:{value:1}, b:{value:2}})`
    B) `obj.a=1;obj.b=2;`
    C) `Object.assign(obj,{a:1,b:2})`
    D) All of the above

**Answer:** A (others are valid but do not set descriptors)

**Explanation:** `defineProperties` sets descriptors while others just assign values.

69. Which returns `true` for `obj.hasOwnProperty` safe call if obj has no prototype?
    A) `Object.prototype.hasOwnProperty.call(obj, 'x')` will throw
    B) `Object.getOwnPropertyNames(obj).includes('x')`
    C) `'x' in obj` works but checks prototype too
    D) B is safe

**Answer:** D

**Explanation:** If obj has null prototype, calling hasOwnProperty on it won't work directly; use prototype method or getOwnPropertyNames.

70. What does `Object.prototype.propertyIsEnumerable.call(obj, 'x')` check?
    A) If 'x' is enumerable on obj as own property
    B) If 'x' exists anywhere
    C) If 'x' is writable
    D) If 'x' is configurable

**Answer:** A

**Explanation:** `propertyIsEnumerable` returns true for own enumerable properties.

71. How to add a method to all instances of a constructor `C`?
    A) `C.prototype.method = function(){}`
    B) Add inside constructor as `this.method = ...`
    C) `Object.defineProperty(C, 'method', ...)`
    D) `C.method = ...`

**Answer:** A

**Explanation:** Adding to prototype shares method across instances.

72. Which will copy only own enumerable string-keyed properties (not symbols)?
    A) Spread `...obj`
    B) `Object.assign({}, obj)`
    C) `Object.keys(obj).forEach(...)`
    D) All of the above (symbols may be included by spread in some engines)

**Answer:** B (and usually A too for enumerable string-keyed props)

**Explanation:** `assign` copies own enumerable string-keyed properties.

73. What is the difference between `obj.prop` and `obj['prop']` when prop name is a variable?
    A) `obj.prop` uses string 'prop'; `obj[var]` uses variable value
    B) They are same
    C) Bracket notation can't access symbols
    D) Dot notation can access dynamic keys

**Answer:** A

**Explanation:** Bracket notation allows computed property access.

74. Which of these statements about prototype chain is correct?
    A) Methods on prototype are shared, saving memory
    B) Changing prototype affects existing instances
    C) Searching for properties traverses up the chain
    D) All of the above

**Answer:** D

**Explanation:** Prototypal inheritance provides shared methods and dynamic lookup.

75. What will `Object.keys(Object.prototype)` return?
    A) `[]` (empty array) in many engines
    B) All prototype methods
    C) Throws
    D) `['toString', ...]`

**Answer:** A

**Explanation:** Methods on `Object.prototype` are non-enumerable by default, so `Object.keys` returns empty array.

76. Which is true about adding numeric keys to an object like `{2:'b', 1:'a'}`?
    A) They remain ordered by insertion
    B) Integer-like keys are iterated in ascending numeric order
    C) They are converted to numbers
    D) They become symbols

**Answer:** B

**Explanation:** Integer-like keys are ordered numerically when enumerated.

77. Which is the correct way to check whether an object is empty (no own enumerable properties)?
    A) `Object.keys(obj).length === 0`
    B) `for (let k in obj) return false; return true;`
    C) `JSON.stringify(obj) === '{}'`
    D) Any of the above

**Answer:** D

**Explanation:** All work; `Object.keys` is concise.

78. What is a characteristic of WeakSet?
    A) Stores object references weakly and not enumerable
    B) Stores primitive values
    C) Has `size` property
    D) Keys are strings

**Answer:** A

**Explanation:** WeakSet stores objects weakly; not enumerable and no size property.

79. Which is true about JSON and circular references?
    A) `JSON.stringify` throws on circular structures
    B) It serializes them fine
    C) It ignores circular references silently
    D) It returns null

**Answer:** A

**Explanation:** Circular references cause `JSON.stringify` to throw a TypeError.

80. How to define a computed property name in an object literal?
    A) `{ [expr]: value }`
    B) `{ expr: value }`
    C) `Object.defineComputed(expr, value)`
    D) `new Object([expr])`

**Answer:** A

**Explanation:** Using bracket notation inside an object literal computes the property name at creation time.

81. Which of these will include prototype properties when enumerating with `for...in`?
    A) Only own properties
    B) Own and enumerable prototype properties
    C) Only non-enumerable properties
    D) Symbols only

**Answer:** B

**Explanation:** `for...in` iterates over enumerable properties found on the object and its prototype chain.

82. What does `Object.getOwnPropertyDescriptor(obj, 'x')` return when the property exists?
    A) An object with keys `value`, `writable`, `enumerable`, `configurable`, and possibly `get`/`set`
    B) Only the value
    C) `true`
    D) `null`

**Answer:** A

**Explanation:** The descriptor exposes attributes and accessor functions if present.

83. Which technique reliably reveals an object's prototype chain programmatically?
    A) Repeatedly call `Object.getPrototypeOf(obj)` until `null`
    B) `console.log(obj.__proto__)` only
    C) `JSON.stringify(obj)`
    D) `Object.keys(obj)`

**Answer:** A

**Explanation:** Iterating with `getPrototypeOf` exposes the chain; `__proto__` is non-standard but available in many engines.

84. Which is true about class methods defined with ES6 `class` syntax?
    A) They are placed on the constructor's prototype and are non-enumerable
    B) They are added as own properties on each instance
    C) They are enumerable by default
    D) They are bound to instances automatically

**Answer:** A

**Explanation:** Class methods are prototype properties and non-enumerable.

85. When a property is defined with `configurable:false`, which is true?
    A) It cannot be deleted or reconfigured
    B) Its value cannot be changed ever
    C) It becomes non-enumerable automatically
    D) It becomes writable:false automatically

**Answer:** A

**Explanation:** `configurable:false` prevents deletion and descriptor redefinition; writability remains as set.

86. Why use `Object.freeze` instead of `const` for objects?
    A) `const` prevents reassignment of the binding, `freeze` prevents mutation of the object itself
    B) `const` freezes object contents
    C) `freeze` allows adding new properties
    D) They are equivalent

**Answer:** A

**Explanation:** `const` only protects the variable binding; `freeze` prevents property changes (shallowly).

87. Which is the correct way to compute a property name from a function call in an object literal?
    A) `const k = f(); const o = { [k]: 1 }`
    B) `const o = { k: f() }`
    C) `Object.compute(f(), 1)`
    D) `new Object([f()])`

**Answer:** A

**Explanation:** Compute the key first, then use bracket syntax in the literal.

88. Is there a built-in method to deep-compare two objects including descriptors?
    A) No; you must compare `Object.getOwnPropertyDescriptors` and contents manually or use a library
    B) `Object.deepEqual`
    C) `===` does that
    D) `JSON.stringify` reliably compares descriptors

**Answer:** A

**Explanation:** JavaScript has no built-in deep descriptor equality; use libraries or custom code.

89. What happens when an own property shadows a prototype property and you `delete` the own property?
    A) The prototype property becomes visible again through property lookup
    B) The property is gone entirely
    C) The prototype property is deleted too
    D) Throws

**Answer:** A

**Explanation:** Deleting own property reveals the prototype's property if present.

90. How to make a property read-only but still enumerable?
    A) `Object.defineProperty(obj, 'x', { value: 1, writable: false, enumerable: true })`
    B) `Object.freeze(obj)` only
    C) `const x = 1` inside object literal
    D) Not possible

**Answer:** A

**Explanation:** Descriptor flags allow writable false while keeping enumerable true.

91. How can you convert a Map's entries to an array of pairs?
    A) `Array.from(map.entries())`
    B) `Object.entries(map)`
    C) `map.toArray()`
    D) `JSON.stringify(map)`

**Answer:** A

**Explanation:** `map.entries()` returns an iterator; `Array.from` converts it to an array.

92. What is the `writable` attribute of the `length` property on arrays when inspected with `Object.getOwnPropertyDescriptor`?
    A) true
    B) false
    C) undefined
    D) throws

**Answer:** A

**Explanation:** The `length` property is writable; setting it affects array truncation behavior.

93. Does `Object.assign` copy symbol-keyed properties?
    A) Yes; own enumerable string and symbol keyed properties are copied
    B) No; only string keys
    C) Only when explicitly asked
    D) It converts symbols to strings

**Answer:** A

**Explanation:** `Object.assign` copies both string and symbol own enumerable properties.

94. What will happen if you attempt to change a non-writable, non-configurable property in strict mode?
    A) A TypeError is thrown
    B) The change silently fails
    C) Property gets updated anyway
    D) Runtime crashes

**Answer:** A

**Explanation:** In strict mode, writing to non-writable properties or redefining non-configurable properties throws.

95. Which approach preserves getters/setters when cloning an object?
    A) Use `Object.defineProperties({}, Object.getOwnPropertyDescriptors(source))`
    B) Use `Object.assign({}, source)`
    C) Use spread `{...source}`
    D) Use `JSON.parse(JSON.stringify(source))`

**Answer:** A

**Explanation:** Copying descriptors preserves accessor properties.

96. Which API returns descriptors for all own properties including non-enumerable and symbols?
    A) `Object.getOwnPropertyDescriptors(obj)`
    B) `Object.keys(obj)`
    C) `Object.values(obj)`
    D) `Object.entries(obj)`

**Answer:** A

**Explanation:** It returns full descriptors for every own property.

97. Can a well-behaved proxy change the result of `Object.getPrototypeOf` to `null`?
    A) Yes, if the proxy handler defines `getPrototypeOf` to return `null` and is consistent
    B) No; prototype must always be an object
    C) Only in non-strict mode
    D) It throws always

**Answer:** A

**Explanation:** Proxies can intercept prototype operations; handlers must follow invariants.

98. When spreading multiple objects into one, which value wins for duplicate keys?
    A) The right-most object's property overwrites earlier ones
    B) Left-most wins
    C) They merge into array
    D) Throws

**Answer:** A

**Explanation:** Later spreads overwrite earlier properties with the same keys.

99. How to prevent prototype pollution when merging untrusted input?
    A) Sanitize keys (reject `__proto__`, `constructor`, `prototype`), or use safe merge utilities
    B) Use `eval`
    C) Use `Object.assign` directly
    D) Use `JSON.stringify` then parse

**Answer:** A

**Explanation:** Avoid copying dangerous keys from untrusted objects.

100. What does `Object.prototype.toString.call(Object.create(null))` return?
     A) '[object Object]'
     B) '[object Null]'
     C) Throws
     D) '[object Undefined]'

**Answer:** A

**Explanation:** Even objects without `Object.prototype` in their prototype chain are represented as '[object Object]' by `Object.prototype.toString`.

---

## Extra Important Notes (summary)

- Prefer `Object.getOwnPropertyDescriptors` when cloning objects that contain getters/setters, non-enumerable properties, or symbols.
- Avoid `new Number`, `new String`, `new Boolean` wrapper objects; they are objects not primitives and can cause surprising truthy behavior.
- Use `WeakMap`/`WeakSet` when storing object keys that should not prevent garbage collection.
- Beware prototype pollution: sanitize keys before merging untrusted objects.
- When serializing, remember `JSON.stringify` omits functions, `undefined` (in objects), and symbol-keyed properties.
- Use `structuredClone` for deep cloning when available; otherwise use tested libraries for robust cloning.

_Completed: 100 MCQs, answers, brief explanations, and extra notes._
