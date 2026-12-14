// ==============================================================================
// ПОЛЬЗОВАТЕЛЬСКИЕ ФУНКЦИИ
// ==============================================================================

{
	// Задание 1: Создать функцию showName, выводящую имя в консоль.
	function showName() {
		console.log('Иван');
	}
	showName();
}

{
	// Задание 2: Создать функцию showSum, вычисляющую сумму чисел от 1 до 100.
	function showSum() {
		let sum = 0;
		for (let i = 1; i <= 100; i++) {
			sum += i;
		}
		console.log(sum);
	}
	showSum();
}

{
	// Задание 3: Создать функцию cube, выводящую куб переданного числа.
	function cube(num) {
		console.log(num ** 3);
	}
	cube(3);
}

{
	// Задание 4: Создать функцию checkSign, проверяющую знак числа ("+++" или "---").
	function checkSign(num) {
		if (num >= 0) {
			console.log('+++');
		} else {
			console.log('---');
		}
	}
	checkSign(5);
}

{
	// Задание 5: Создать функцию sumThree, выводящую сумму трех переданных чисел.
	function sumThree(a, b, c) {
		console.log(a + b + c);
	}
	sumThree(1, 2, 3);
}

{
	// Задание 6: Передать три переменные в качестве аргументов функции.
	function func(a, b, c) {
		console.log(a + b + c);
	}
	let param1 = 1, param2 = 2, param3 = 3;
	func(param1, param2, param3);
}

{
	// Задание 7: Использовать параметр по умолчанию (num = 5) для возведения числа в квадрат.
	function func(num = 5) {
		console.log(num * num);
	}
	func(2);
	func(3);
	func();
}

{
	// Задание 8: Использовать параметры по умолчанию (num1 = 0, num2 = 0) для сложения.
	function func(num1 = 0, num2 = 0) {
		console.log(num1 + num2);
	}
	func(2, 3);
	func(3);
	func();
}

{
	// Задание 9: Создать функцию cube, возвращающую куб числа через return.
	function cube(num) {
		return num ** 3;
	}
	let res = cube(3);
	console.log(res);
}

{
	// Задание 10: Создать функцию getSqrt и сложить результаты вызовов getSqrt(3) + getSqrt(4).
	function getSqrt(num) {
		return Math.sqrt(num);
	}
	let res = getSqrt(3) + getSqrt(4);
	console.log(res);
}

{
	// Задание 11: Комбинировать вызовы функций sqrt и round для округления корня из 2 до 3 знаков.
	function sqrt(num) {
		return Math.sqrt(num);
	}
	function round(num) {
		return num.toFixed(3);
	}
	console.log(round(sqrt(2)));
}

{
	// Задание 12: Вычислить округленную сумму корней из 2, 3 и 4 с помощью функций sqrt, sum и round.
	function sqrt(num) {
		return Math.sqrt(num);
	}
	function sum(a, b, c) {
		return a + b + c;
	}
	function round(num) {
		return num.toFixed(3);
	}
	console.log(round(sum(sqrt(2), sqrt(3), sqrt(4))));
}

{
	// Задание 13: Демонстрация порядка объявления функций: вызов цепочки функций round, sum, sqrt.
	function round(num) {
		return num.toFixed(3);
	}
	function sum(a, b, c) {
		return a + b + c;
	}
	function sqrt(num) {
		return Math.sqrt(num);
	}
	console.log(round(sum(sqrt(2), sqrt(3), sqrt(4))));
}

{
	// Задание 14: Демонстрация досрочного выхода из функции после первого оператора return.
	function func(num) {
		return num;
		let res = num ** 2;
		return res;
	}
	console.log(func(3));
}

{
	// Задание 15: Использование нескольких операторов return в ветвлении if-else.
	function func(num) {
		if (num <= 0) {
			return Math.abs(num);
		} else {
			return num ** 2;
		}
	}
	console.log(func(10));
	console.log(func(-5));
}

{
	// Задание 16: Упрощенный выход через return без ветки else.
	function func(num) {
		if (num <= 0) {
			return Math.abs(num);
		}
		return num ** 2;
	}
	console.log(func(10));
	console.log(func(-5));
}

{
	// Задание 17: Демонстрация ошибки: return внутри цикла завершает работу функции на первой итерации.
	function func(num) {
		let sum = 0;
		for (let i = 1; i <= num; i++) {
			sum += i;
			return sum;
		}
	}
	console.log(func(5));
}

{
	// Задание 18: Подсчитать количество делений числа на 2 до тех пор, пока оно не станет меньше 10.
	function countDivs(num) {
		let count = 0;
		while (num >= 10) {
			num /= 2;
			count++;
		}
		return count;
	}
	console.log(countDivs(100));
}

{
	// Задание 19: Условное вычисление произведения или разности двух чисел в зависимости от их знаков.
	function func(num1, num2) {
		if (num1 > 0 && num2 > 0) {
			return num1 * num2;
		}
		return num1 - num2;
	}
	console.log(func(3, 4));
}

{
	// Задание 20: Написать функцию isAllEven для проверки, все ли элементы массива четные.
	function isAllEven(arr) {
		for (let elem of arr) {
			if (elem % 2 !== 0) {
				return false;
			}
		}
		return true;
	}
	console.log(isAllEven([2, 4, 6]));
}

{
	// Задание 21: Написать функцию isAllDigitsOdd для проверки, все ли цифры числа нечетные.
	function isAllDigitsOdd(num) {
		let str = String(num);
		for (let digit of str) {
			if (Number(digit) % 2 === 0) {
				return false;
			}
		}
		return true;
	}
	console.log(isAllDigitsOdd(1357));
}

{
	// Задание 22: Написать функцию hasTwoIdentical для проверки наличия двух одинаковых элементов подряд.
	function hasTwoIdentical(arr) {
		for (let i = 0; i < arr.length - 1; i++) {
			if (arr[i] === arr[i + 1]) {
				return true;
			}
		}
		return false;
	}
	console.log(hasTwoIdentical([1, 2, 2, 3]));
}

{
	// Задание 23: Упрощенная запись булевой функции проверки равенства a == b.
	function func(a, b) {
		return a == b;
	}
}

{
	// Задание 24: Упрощенная запись булевой функции проверки неравенства a != b.
	function func(a, b) {
		return a != b;
	}
}

{
	// Задание 25: Упрощенная запись булевой функции проверки условия a + b >= 10.
	function func(a, b) {
		return a + b >= 10;
	}
}

{
	// Задание 26: Упрощенная запись булевой функции проверки неотрицательности числа.
	function func(num) {
		return num >= 0;
	}
}

{
	// Задание 27: Написать функцию sum для подсчета суммы элементов массива.
	function sum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
	console.log(sum([1, 2, 3]));
}

{
	// Задание 28: Использовать вспомогательную функцию getSum для вычисления отношения сумм двух массивов.
	function getSum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
	function func(arr1, arr2) {
		return getSum(arr1) / getSum(arr2);
	}
	console.log(func([1, 2, 3], [4, 5, 6]));
}

{
	// Задание 29: Определить вспомогательную функцию getSum для суммирования элементов массива.
	function getSum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
}

{
	// Задание 30: Объявить две функции func1 и func2 и сложить их возвращаемые значения.
	function func1() {
		return 3;
	}
	function func2() {
		return 5;
	}
	console.log(func1() + func2());
}

{
	// Задание 31: Вычислить сумму элементов массива [1, 2, 3, 4, 5] с помощью функции sum.
	function sum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
	console.log(sum([1, 2, 3, 4, 5]));
}

{
	// Задание 32: Написать функцию, выводящую сумму элементов переданного массива в консоль.
	let arr = [1, 2, 3, 4, 5];
	function func(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		console.log(res);
	}
	func(arr);
}

{
	// Задание 33: Сохранить сумму результатов вызова func1() и func2() в переменную res.
	function func1() {
		return 3;
	}
	function func2() {
		return 5;
	}
	let res = func1() + func2();
	console.log(res);
}

{
	// Задание 34: Сохранить результат работы функции sum в переменную result и вывести в консоль.
	function sum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
	let result = sum([1, 2, 3, 4, 5]);
	console.log(result);
}

{
	// Задание 35: Сохранить результат работы функции sum в переменную res и вывести в консоль.
	function sum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
	let res = sum([1, 2, 3, 4, 5]);
	console.log(res);
}

{
	// Задание 36: Написать функцию addZero для добавления ведущего нуля к однозначным числам.
	function addZero(num) {
		if (num <= 9) {
			return '0' + num;
		}
		return String(num);
	}
	console.log(addZero(5));
}

{
	// Задание 37: Вычислить сумму элементов массива через getSum и вывести результат.
	let arr = [1, 2, 3, 4, 5];
	function getSum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
	let sumVal = getSum(arr);
	console.log(sumVal);
}

{
	// Задание 38: Написать функцию getDigitsSum для вычисления суммы цифр переданного числа.
	let num = 12345;
	function getDigitsSum(num) {
		let arr = String(num).split('');
		let sum = 0;
		for (let elem of arr) {
			sum += Number(elem);
		}
		return sum;
	}
	let res = getDigitsSum(num);
	console.log(res);
}

{
	// Задание 39: Написать функцию isPrime для проверки числа на простоту.
	function isPrime(num) {
		if (num <= 1) return false;
		for (let i = 2; i < num; i++) {
			if (num % i === 0) {
				return false;
			}
		}
		return true;
	}
	console.log(isPrime(13));
}

{
	// Задание 40: Написать функцию getDivisors для получения массива всех делителей числа.
	function getDivisors(num) {
		let arr = [];
		for (let i = 1; i <= num; i++) {
			if (num % i === 0) {
				arr.push(i);
			}
		}
		return arr;
	}
	console.log(getDivisors(12));
}

{
	// Задание 41: Написать функцию getCommonDivisors для поиска общих делителей двух чисел.
	function getCommonDivisors(a, b) {
		let arr = [];
		let min = Math.min(a, b);
		for (let i = 1; i <= min; i++) {
			if (a % i === 0 && b % i === 0) {
				arr.push(i);
			}
		}
		return arr;
	}
	console.log(getCommonDivisors(12, 18));
}

{
	// Задание 42: Написать функцию getDigitsSum для суммирования цифр числа через цикл for-of.
	function getDigitsSum(num) {
		let sum = 0;
		for (let d of String(num)) {
			sum += Number(d);
		}
		return sum;
	}
	console.log(getDigitsSum(1234));
}

{
	// Задание 43: Написать функцию getDayWord, возвращающую название текущего дня недели.
	function getDayWord() {
		let days = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
		return days[new Date().getDay()];
	}
	console.log(getDayWord());
}

{
	// Задание 44: Написать функцию getDateDayWord, возвращающую день недели для заданной строки даты.
	function getDateDayWord(dateStr) {
		let days = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
		return days[new Date(dateStr).getDay()];
	}
	console.log(getDateDayWord('2025-12-31'));
}

{
	// Задание 45: Написать функцию secondsToDays для перевода секунд в сутки.
	function secondsToDays(sec) {
		return sec / 86400;
	}
	console.log(secondsToDays(172800));
}

{
	// Задание 46: Написать функцию isLeapYear для проверки високосного года.
	function isLeapYear(year) {
		return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
	}
	console.log(isLeapYear(2024));
}

{
	// Задание 47: Написать функцию isPrime для проверки простоты числа 17.
	function isPrime(num) {
		if (num <= 1) return false;
		for (let i = 2; i < num; i++) {
			if (num % i === 0) return false;
		}
		return true;
	}
	console.log(isPrime(17));
}
