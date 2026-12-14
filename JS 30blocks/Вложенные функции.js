// ==============================================================================
// ВЛОЖЕННЫЕ ФУНКЦИИ И КОЛЛБЭКИ
// ==============================================================================

{
	// Задание 1: Передать анонимную функцию-коллбэк в функцию test и вывести результат ее выполнения.
	function test(func) {
		console.log(func());
	}
	test(function() { return 1; });
}

{
	// Задание 2: Передать две функции f1 и f2 в функцию test и вывести сумму результатов их вызовов.
	function test(func1, func2) {
		console.log(func1() + func2());
	}
	function f1() { return 2; }
	function f2() { return 3; }
	test(f1, f2);
}

{
	// Задание 3: Передать коллбэк в функцию test, которая вызывает его с аргументами 2 и 3.
	function test(func) {
		console.log(func(2, 3));
	}
	test(function(a, b) { return a + b; });
}

{
	// Задание 4: Передать число и функцию-коллбэк в test, чтобы возвести число в куб через коллбэк.
	function test(num, func) {
		console.log(func(num));
	}
	test(3, function(n) { return n ** 3; });
}

{
	// Задание 5: Написать функцию test(arr, func), применяющую переданный коллбэк к каждому элементу массива на месте.
	function test(arr, func) {
		for (let i = 0; i < arr.length; i++) {
			arr[i] = func(arr[i]);
		}
		return arr;
	}
	console.log(test([1, 2, 3], function(n) { return n ** 2; }));
}

{
	// Задание 6: Объявить вспомогательные вложенные функции square и cube внутри функции func и вычислить сумму square(a) + cube(b).
	function func(a, b) {
		function square(n) {
			return n * n;
		}
		function cube(n) {
			return n ** 3;
		}
		return square(a) + cube(b);
	}
	console.log(func(2, 3));
}

{
	// Задание 7: Реализовать функцию func1, возвращающую другую функцию, и вызвать результат цепочкой func1()().
	function func1() {
		return function() {
			return 1;
		};
	}
	console.log(func1()());
}

{
	// Задание 8: Реализовать пятиуровневую цепочку возвращаемых функций, возвращающую "!", и вызвать ее.
	function func() {
		return function() {
			return function() {
				return function() {
					return function() {
						return '!';
					};
				};
			};
		};
	}
	console.log(func()()()()());
}

{
	// Задание 9: Реализовать каррированную функцию сложения трех чисел func(a)(b)(c).
	function func(a) {
		return function(b) {
			return function(c) {
				return a + b + c;
			};
		};
	}
	console.log(func(2)(3)(4));
}

{
	// Задание 10: Реализовать каррированную функцию накопления аргументов в массив до вызова без параметров func(2)(3)(4)(5)().
	function func(a) {
		let arr = [a];
		return function inner(b) {
			if (b !== undefined) {
				arr.push(b);
				return inner;
			}
			return arr;
		};
	}
	console.log(func(2)(3)(4)(5)());
}

{
	// Задание 11: Написать собственную реализацию функции each(arr, callback) и применить ее для удвоения чисел, переворота строк и капитализации.
	function each(arr, callback) {
		let res = [];
		for (let elem of arr) {
			res.push(callback(elem));
		}
		return res;
	}
	console.log(each([1, 2, 3], function(n) { return n * 2; }));
	console.log(each(['abc', 'def'], function(s) { return s.split('').reverse().join(''); }));
	console.log(each(['abc', 'def'], function(s) { return s[0].toUpperCase() + s.slice(1); }));
}

{
	// Задание 12: Передать именованную функцию cube в качестве коллбэка в функцию each.
	function cube(n) {
		return n ** 3;
	}
	function each(arr, callback) {
		let res = [];
		for (let elem of arr) {
			res.push(callback(elem));
		}
		return res;
	}
	console.log(each([1, 2, 3], cube));
}

{
	// Задание 13: Написать собственную реализацию функции filter(arr, callback) для фильтрации положительных чисел.
	function filter(arr, callback) {
		let res = [];
		for (let elem of arr) {
			if (callback(elem)) {
				res.push(elem);
			}
		}
		return res;
	}
	let result = filter([1, 2, 3, 4, 5], elem => elem > 0);
	console.log(result);
}
