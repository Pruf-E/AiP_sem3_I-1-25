// ==============================================================================
// ТИПЫ ФУНКЦИЙ
// ==============================================================================

{
	// Задание 1: Вывести исходный код функции func в консоль без ее вызова (передав без круглых скобок).
	function func() {
		return '!';
	}
	console.log(func);
}

{
	// Задание 2: Вызвать функцию, вывести ее код, а затем перезаписать переменную функции числом 123.
	function func() {
		return 'hello';
	}
	console.log(func());
	console.log(func);
	func = 123;
	console.log(func);
}

{
	// Задание 3: Скопировать функцию func1 в переменную func2 и сложить результаты их вызовов.
	function func1() {
		return 3;
	}
	let func2 = func1;
	console.log(func1() + func2());
}

{
	// Задание 4: Создать функциональное выражение (Function Expression) и вывести результат его вызова.
	let func = function() {
		return 1;
	};
	console.log(func());
}

{
	// Задание 5: Создать Function Expression, присвоить его второй переменной func2 и вызвать через нее.
	let func1 = function() {
		return 'test';
	};
	let func2 = func1;
	console.log(func2());
}

{
	// Задание 6: Продемонстрировать всплытие (hoisting) Function Declaration, вызвав функцию до ее объявления.
	func();
	function func() {
		console.log('declaration');
	}
}

{
	// Задание 7: Создать и вызвать функциональное выражение (Function Expression) после его объявления.
	let func = function() {
		console.log('expression');
	};
	func();
}

{
	// Задание 8: Создать простое функциональное выражение, выводящее "!", и вызвать его.
	let func = function() {
		console.log('!');
	};
	func();
}

{
	// Задание 9: Создать именованное функциональное выражение (Named Function Expression) и вызвать его по имени переменной.
	let test = function func() {
		console.log('named expression');
	};
	test();
}

{
	// Задание 10: Поместить три анонимные функции в массив, вызвать их по индексам, сложить результаты и перебрать в цикле.
	let arr = [
		function() { return 1; },
		function() { return 2; },
		function() { return 3; }
	];
	console.log(arr[2]());
	console.log(arr[0]() + arr[1]() + arr[2]());
	for (let f of arr) {
		console.log(f());
	}
}

{
	// Задание 11: Поместить три функции как методы объекта, сложить результаты их вызовов и перебрать через for-in.
	let obj = {
		func1: function() { return 1; },
		func2: function() { return 2; },
		func3: function() { return 3; }
	};
	console.log(obj.func1() + obj.func2() + obj.func3());
	for (let key in obj) {
		console.log(obj[key]());
	}
}

{
	// Задание 12: Создать объект math с методами sum, square и cube для вычисления суммы, суммы квадратов и суммы кубов элементов массива.
	let math = {
		sum: function(arr) {
			let s = 0;
			for (let elem of arr) s += elem;
			return s;
		},
		square: function(arr) {
			let s = 0;
			for (let elem of arr) s += elem ** 2;
			return s;
		},
		cube: function(arr) {
			let s = 0;
			for (let elem of arr) s += elem ** 3;
			return s;
		}
	};
	console.log(math.sum([1, 2, 3]));
	console.log(math.square([1, 2, 3]));
	console.log(math.cube([1, 2, 3]));
}
