// ==============================================================================
// РЕКУРСИЯ
// ==============================================================================

{
	// Задание 1: Вывести все элементы массива в консоль с помощью рекурсивной функции printArr.
	let arr = [1, 2, 3, 4, 5];
	function printArr(arr) {
		console.log(arr[0]);
		arr.splice(0, 1);
		if (arr.length > 0) {
			printArr(arr);
		}
	}
	printArr([...arr]);
}

{
	// Задание 2: Найти сумму квадратов элементов массива с помощью рекурсивной функции getSumOfSquares.
	let arr = [1, 2, 3, 4, 5];
	function getSumOfSquares(arr) {
		let sum = arr[0] ** 2;
		if (arr.length > 1) {
			sum += getSumOfSquares(arr.slice(1));
		}
		return sum;
	}
	console.log(getSumOfSquares(arr));
}

{
	// Задание 3: Вывести все примитивные значения из многоуровневого вложенного объекта с помощью рекурсии.
	let obj = {a: 1, b: {c: 2, d: 3, e: 4}, f: {g: 5, j: 6, k: {l: 7, m: {n: 8, o: 9}}}};
	function printObj(obj) {
		for (let key in obj) {
			if (typeof obj[key] === 'object' && obj[key] !== null) {
				printObj(obj[key]);
			} else {
				console.log(obj[key]);
			}
		}
	}
	printObj(obj);
}

{
	// Задание 4: Преобразовать многомерный массив произвольной вложенности в плоский одномерный массив (flatten) с помощью рекурсии.
	let arr = [1, [2, 7, 8], [3, 4, [5, [6, 7]]]];
	function flatten(arr) {
		let res = [];
		for (let elem of arr) {
			if (Array.isArray(elem)) {
				res = res.concat(flatten(elem));
			} else {
				res.push(elem);
			}
		}
		return res;
	}
	console.log(flatten(arr));
}

{
	// Задание 5: Найти сумму всех чисел во вложенном объекте любой глубины с помощью рекурсии.
	let obj = {a: 1, b: {c: 2, d: 3, e: 4}, f: {g: 5, j: 6, k: {l: 7, m: {n: 8, o: 9}}}};
	function sumObj(obj) {
		let sum = 0;
		for (let key in obj) {
			if (typeof obj[key] === 'object' && obj[key] !== null) {
				sum += sumObj(obj[key]);
			} else {
				sum += obj[key];
			}
		}
		return sum;
	}
	console.log(sumObj(obj));
}

{
	// Задание 6: Склеить все строки из многомерного массива произвольной вложенности в одну строку с помощью рекурсии.
	let arr = ['a', ['b', 'c', 'd'], ['e', 'f', ['g', ['j', 'k']]]];
	function concatStrings(arr) {
		let str = '';
		for (let elem of arr) {
			if (Array.isArray(elem)) {
				str += concatStrings(elem);
			} else {
				str += elem;
			}
		}
		return str;
	}
	console.log(concatStrings(arr));
}

{
	// Задание 7: Возвести все числовые элементы многомерного массива в квадрат на месте с помощью рекурсии.
	let arr = [1, [2, 7, 8], [3, 4, [5, [6, 7]]]];
	function squareElements(arr) {
		for (let i = 0; i < arr.length; i++) {
			if (Array.isArray(arr[i])) {
				squareElements(arr[i]);
			} else {
				arr[i] = arr[i] ** 2;
			}
		}
		return arr;
	}
	console.log(squareElements(arr));
}
