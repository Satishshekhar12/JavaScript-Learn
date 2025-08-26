/*
	JavaScript Scope — Theory (short)

	1) What is scope?
		 - Scope determines the visibility and lifetime of variables and functions.

	2) Types of scope
		 - Global scope: variables declared in the global context are available everywhere.
		 - Function (local) scope: `var`, parameters and function declarations inside a function are local to that function.
		 - Block scope: `let` and `const` create variables limited to the enclosing block (if, for, { } ).

	3) Lexical scope
		 - JavaScript uses lexical (static) scoping: where a function is defined determines which variables it can access.

	4) Hoisting & TDZ
		 - Declarations are processed before execution: `var` declarations are hoisted and initialized to `undefined`.
		 - `let` and `const` are hoisted but are uninitialized until their declaration is evaluated (Temporal Dead Zone) — accessing them earlier causes a ReferenceError.
		 - Function declarations are hoisted with their function value available before the line where they appear.

	5) Closures
		 - A closure is a function that remembers its lexical environment. It can access outer-scope variables even after the outer function has returned.

	6) Best practices (short)
		 - Prefer `let`/`const` to avoid accidental globals and `var` scoping pitfalls.
		 - Minimize use of globals. Use modules/IIFE to avoid polluting global scope.
		 - Use closures intentionally for encapsulation (private state).

*/

// =========================
// Examples — run these to observe behavior
// =========================

// 1) Global vs function scope
function scopeExample() {
	var a = "varA";
	let b = "letB";
	const c = "constC";
	console.log("inside scopeExample ->", a, b, c);
}
scopeExample();
console.log("outside typeof a ->", typeof a); // undefined (a is not global)
try {
	console.log("outside b ->", b);
} catch (err) {
	console.log("outside b ->", err.name + ": " + err.message);
}

// 2) Block scope with let/const vs var
if (true) {
	var v = "I am var";
	let l = "I am let";
}
console.log("v (var) is accessible outside block ->", v);
try {
	console.log("l (let) outside block ->", l);
} catch (e) {
	console.log("l (let) outside block ->", e.name);
}

// 3) Hoisting differences
console.log("\n-- Hoisting examples --");
console.log("hoistedVar before declaration ->", typeof hoistedVar); // 'undefined'
var hoistedVar = 10;
try {
	console.log("hoistedLet before declaration ->", hoistedLet); // ReferenceError (TDZ)
} catch (e) {
	console.log("hoistedLet before declaration ->", e.name + ": " + e.message);
}
let hoistedLet = 20;

// 4) Closure example
function makeAdder(n) {
	return function (x) {
		return x + n; // remembers n
	};
}
const add5 = makeAdder(5);
console.log("\nadd5(3) via closure ->", add5(3)); // 8

// 5) Lexical scope example
const globalMsg = "global";
function outer() {
	const outerMsg = "outer";
	function inner() {
		console.log("\nlexical scope ->", globalMsg, outerMsg);
	}
	inner();
}
outer();

// 6) IIFE to avoid global pollution
(function () {
	var tmp = "temporary";
	console.log("\nIIFE tmp ->", tmp);
})();
try {
	console.log("tmp outside IIFE ->", tmp);
} catch (e) {
	console.log("tmp outside IIFE ->", e.name);
}

// 7) Common loop + closure gotcha
console.log("\nloop closure with var (expected surprising results)");
for (var i = 0; i < 3; i++) {
	setTimeout(function () {
		console.log("var i ->", i);
	}, 50);
}
// Fix with let
for (let j = 0; j < 3; j++) {
	setTimeout(function () {
		console.log("let j ->", j);
	}, 80);
}

// 8) Avoid accidental globals
function accidentalGlobal() {
	nonDeclared = "oops"; // creates global in non-strict mode
}
accidentalGlobal();
console.log(
	"\naccidental global ->",
	typeof nonDeclared === "undefined" ? "not set" : nonDeclared
);

// Cleanup accidental global to avoid polluting environment if needed
try {
	delete nonDeclared;
} catch (e) {
	/* ignore in strict contexts */
}

// Small exercises (try by uncommenting):
// 1) Predict the output of the hoisting section before running.
// 2) Rewrite the loop-closure example using an IIFE (pre-ES6 fix) to capture the loop variable.
// 3) Create a factory function that uses closure to hold private state and exposes read/update functions.

// End of scope examples
