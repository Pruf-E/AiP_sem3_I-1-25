// ==============================================================================
// СТАНДАРТНЫЕ МЕТОДЫ JS
// ==============================================================================

{
	// Задание 1: Возвести 2 в 10-ю степень с помощью Math.pow.
	console.log(Math.pow(2, 10));
}

{
	// Задание 2: Найти квадратный корень из 245 с помощью Math.sqrt.
	console.log(Math.sqrt(245));
}

{
	// Задание 3: Найти квадратный корень из суммы кубов элементов массива.
	let arr = [4, 2, 5, 19, 13, 0, 10];
	let sum = 0;
	for (let elem of arr) {
		sum += Math.pow(elem, 3);
	}
	console.log(Math.sqrt(sum));
}

{
	// Задание 4: Найти квадратный корень из 379 и округлить его до целого, десятых и сотых.
	let val = Math.sqrt(379);
	console.log(Math.round(val));
	console.log(val.toFixed(1));
	console.log(val.toFixed(2));
}

{
	// Задание 5: Найти корень из 587 и сохранить результаты округления floor и ceil в объект.
	let val = Math.sqrt(587);
	let obj = {
		'floor': Math.floor(val),
		'ceil': Math.ceil(val)
	};
	console.log(obj);
}

{
	// Задание 6: Найти максимальное и минимальное значения из набора чисел с помощью Math.max и Math.min.
	console.log(Math.max(4, -2, 5, 19, -130, 0, 10));
	console.log(Math.min(4, -2, 5, 19, -130, 0, 10));
}

{
	// Задание 7: Написать функцию getRandomInt(min, max) для генерации случайного целого числа в диапазоне.
	function getRandomInt(min, max) {
		return Math.floor(Math.random() * (max - min + 1)) + min;
	}
	console.log(getRandomInt(1, 100));
}

{
	// Задание 8: Заполнить массив 10 случайными целыми числами от 1 до 100.
	let arr = [];
	for (let i = 0; i < 10; i++) {
		arr.push(Math.floor(Math.random() * 100) + 1);
	}
	console.log(arr);
}

{
	// Задание 9: Найти модуль разности двух чисел a и b с помощью Math.abs.
	let a = 10, b = 25;
	console.log(Math.abs(a - b));
}

{
	// Задание 10: Преобразовать строку "js" в верхний регистр (toUpperCase).
	let str = 'js';
	console.log(str.toUpperCase());
}

{
	// Задание 11: Преобразовать строку "JS" в нижний регистр (toLowerCase).
	let str = 'JS';
	console.log(str.toLowerCase());
}

{
	// Задание 12: Вырезать подстроки из строки с помощью методов substr, substring и slice.
	let str = 'i study javascript';
	console.log(str.substr(2, 5), str.substr(8));
	console.log(str.substring(2, 7), str.substring(8));
	console.log(str.slice(2, 7), str.slice(8));
}

{
	// Задание 13: Проверить, начинается ли строка с "http://" (startsWith).
	let str = 'http://example.com';
	console.log(str.startsWith('http://'));
}

{
	// Задание 14: Проверить, заканчивается ли строка на ".html" (endsWith).
	let str = 'index.html';
	console.log(str.endsWith('.html'));
}

{
	// Задание 15: Заменить все дефисы на точки в строке "1-2-3-4-5" (replaceAll).
	let str = '1-2-3-4-5';
	console.log(str.replaceAll('-', '.'));
}

{
	// Задание 16: Разбить строку "1-2-3-4-5" в массив по разделителю "-" (split).
	let str = '1-2-3-4-5';
	let arr = str.split('-');
	console.log(arr);
}

{
	// Задание 17: Разбить строку "12345" на массив отдельных символов (split).
	let str = '12345';
	let arr = str.split('');
	console.log(arr);
}

{
	// Задание 18: Объединить массив [1, 2, 3, 4, 5] в строку с разделителем "-" (join).
	let arr = [1, 2, 3, 4, 5];
	console.log(arr.join('-'));
}

{
	// Задание 19: Вывести первый элемент массива.
	let arr = [1, 2, 3];
	console.log(arr[0]);
}

{
	// Задание 20: Вывести последний элемент массива.
	let arr = [1, 2, 3];
	console.log(arr[arr.length - 1]);
}

{
	// Задание 21: Добавить элементы 4, 5, 6 в конец массива (push).
	let arr = [1, 2, 3];
	arr.push(4, 5, 6);
	console.log(arr);
}

{
	// Задание 22: Добавить элементы 4, 5, 6 в начало массива (unshift).
	let arr = [1, 2, 3];
	arr.unshift(4, 5, 6);
	console.log(arr);
}

{
	// Задание 23: Получить подмассив первых трех элементов с помощью slice.
	let arr = [1, 2, 3, 4, 5];
	let sub = arr.slice(0, 3);
	console.log(sub);
}

{
	// Задание 24: Получить подмассив последних элементов начиная с индекса 3 с помощью slice.
	let arr = [1, 2, 3, 4, 5];
	let sub = arr.slice(3);
	console.log(sub);
}

{
	// Задание 25: Удалить 2 элемента начиная с индекса 1 из массива с помощью splice.
	let arr = [1, 2, 3, 4, 5];
	arr.splice(1, 2);
	console.log(arr);
}

{
	// Задание 26: Вставить элементы "a", "b", "c" в середину массива с помощью splice.
	let arr = [1, 2, 3, 4, 5];
	arr.splice(3, 0, 'a', 'b', 'c');
	console.log(arr);
}

{
	// Задание 27: Вставить элементы в разные позиции массива с помощью нескольких вызовов splice.
	let arr = [1, 2, 3, 4, 5];
	arr.splice(1, 0, 'a', 'b');
	arr.splice(6, 0, 'c');
	arr.splice(arr.length, 0, 'e');
	console.log(arr);
}

{
	// Задание 28: Проверить наличие числа 3 в массиве с помощью метода includes.
	let arr = [1, 2, 3, 4, 5];
	console.log(arr.includes(3));
}

{
	// Задание 29: Получить массив ключей объекта с помощью Object.keys.
	let obj = {a: 1, b: 2, c: 3};
	console.log(Object.keys(obj));
}

{
	// Задание 30: Найти сумму цифр числа 12345, преобразовав его в строку и массив (вариант 1).
	let num = 12345;
	let arr = String(num).split('');
	let sum = 0;
	for (let digit of arr) {
		sum += Number(digit);
	}
	console.log(sum);
}

{
	// Задание 31: Найти сумму цифр числа 12345, преобразовав его в строку и массив (вариант 2).
	let num = 12345;
	let arr = String(num).split('');
	let sum = 0;
	for (let digit of arr) {
		sum += Number(digit);
	}
	console.log(sum);
}

{
	// Задание 32: Найти сумму цифр числа 12345, преобразовав его в строку и массив (вариант 3).
	let num = 12345;
	let arr = String(num).split('');
	let sum = 0;
	for (let digit of arr) {
		sum += Number(digit);
	}
	console.log(sum);
}

{
	// Задание 33: Найти сумму цифр числа 12345, преобразовав его в строку и массив (вариант 4).
	let num = 12345;
	let arr = String(num).split('');
	let sum = 0;
	for (let digit of arr) {
		sum += Number(digit);
	}
	console.log(sum);
}

{
	// Задание 34: Найти произведение цифр числа 12345, преобразовав его в строку и массив.
	let num = 12345;
	let arr = String(num).split('');
	let prod = 1;
	for (let digit of arr) {
		prod *= Number(digit);
	}
	console.log(prod);
}
