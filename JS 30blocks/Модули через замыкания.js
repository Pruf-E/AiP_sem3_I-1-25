// ==============================================================================
// МОДУЛИ ЧЕРЕЗ ЗАМЫКАНИЯ
// ==============================================================================

{
	// Задание 1: Реализовать модуль с помощью самовызывающейся функции (IIFE) и экспортировать выбранные переменные и функции в window.
	;(function() {
		let str1 = 'переменная модуля';
		let str2 = 'переменная модуля';
		let str3 = 'переменная модуля';
		function func1() { console.log(str1); }
		function func2() { console.log(str2); }
		function func3() { console.log(str3); }
		window.str1 = str1;
		window.func1 = func1;
		window.func2 = func2;
	})();
}

{
	// Задание 2: Оформить модуль через IIFE и экспортировать публичный интерфейс наружу в виде единого объекта window.myModule.
	;(function() {
		let str1 = 'module variable';
		let str2 = 'module variable';
		let str3 = 'module variable';
		function func1() { console.log(str1); }
		function func2() { console.log(str2); }
		function func3() { console.log(str3); }
		window.myModule = {
			str1: str1,
			func1: func1,
			func2: func2
		};
	})();
}

{
	// Задание 3: Создать библиотечный модуль myLib через IIFE, который возвращает объект с публичными функциями sum и avg.
	let myLib = (function() {
		function sum(arr) {
			let s = 0;
			for (let elem of arr) s += elem;
			return s;
		}
		function avg(arr) {
			return sum(arr) / arr.length;
		}
		return {
			sum: sum,
			avg: avg
		};
	})();
	console.log(myLib.avg([1, 2, 3, 4, 5]));
}
