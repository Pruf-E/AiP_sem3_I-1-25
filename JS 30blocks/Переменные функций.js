// ==============================================================================
// ОБЛАСТЬ ВИДИМОСТИ И ПЕРЕМЕННЫЕ В ФУНКЦИЯХ
// ==============================================================================

{
	// Задание 1: Чтение внешней переменной num внутри функции.
	let num = 1;
	function func() {
		console.log(num);
	}
	func();
}

{
	// Задание 2: Изменение внешней переменной num до вызова функции.
	let num = 1;
	function func() {
		console.log(num);
	}
	num = 2;
	func();
}

{
	// Задание 3: Объявление внешней переменной num с присваиванием значений между вызовами функции.
	function func() {
		console.log(num);
	}
	let num;
	num = 1;
	func();
	num = 2;
	func();
}

{
	// Задание 4: Возврат локальной переменной num из функции (вариант 1).
	function func() {
		let num = 5;
		return num;
	}
	console.log(func());
}

{
	// Задание 5: Возврат локальной переменной num из функции (вариант 2).
	function func() {
		let num = 5;
		return num;
	}
	console.log(func());
}

{
	// Задание 6: Перекрытие внешней переменной одноименной локальной переменной внутри функции.
	let num = 1;
	function func() {
		let num = 2;
		console.log(num);
	}
	func();
	console.log(num);
}

{
	// Задание 7: Локальная переменная внутри функции не изменяет внешнюю переменную num.
	let num = 1;
	function func() {
		let num = 2;
	}
	func();
	console.log(num);
}

{
	// Задание 8: Изменение внешней переменной num внутри функции без объявления let.
	let num = 1;
	function func() {
		num = 2;
	}
	func();
	console.log(num);
}

{
	// Задание 9: Вывод внешней переменной до вызова функции, которая ее изменяет.
	let num = 1;
	function func() {
		num = 2;
	}
	console.log(num);
	func();
}

{
	// Задание 10: Локальное объявление let num = 2 не влияет на внешнюю переменную после вызова.
	let num = 1;
	function func() {
		let num = 2;
	}
	func();
	console.log(num);
}

{
	// Задание 11: Вывод внешней переменной до вызова функции с локальной переменной.
	let num = 1;
	function func() {
		let num = 2;
	}
	console.log(num);
	func();
}

{
	// Задание 12: Инкремент внешней переменной num при каждом вызове функции.
	let num = 1;
	function func() {
		num++;
	}
	func();
	func();
	func();
	console.log(num);
}

{
	// Задание 13: Присваивание значения внешней переменной, объявленной после определения функции.
	function func() {
		num = 2;
	}
	let num = 1;
	func();
	console.log(num);
}

{
	// Задание 14: Инкремент внешней переменной, объявленной после определения функции.
	function func() {
		num++;
	}
	let num = 1;
	func();
	console.log(num);
}

{
	// Задание 15: Изменение внешней переменной без начального значения внутри функции.
	function func() {
		num = 2;
	}
	let num;
	num = 1;
	func();
	console.log(num);
}

{
	// Задание 16: Изменение параметра функции не меняет переданную внешнюю переменную (передача по значению).
	function func(num) {
		num = 2;
	}
	let num = 1;
	func(num);
	console.log(num);
}

{
	// Задание 17: Изменение внешней переменной при отсутствии параметра у функции.
	function func() {
		num = 2;
	}
	let num = 1;
	func();
	console.log(num);
}

{
	// Задание 18: Локальная переменная с тем же именем не меняет внешнюю переменную.
	function func() {
		let num = 2;
	}
	let num = 1;
	func();
	console.log(num);
}

{
	// Задание 19: Передача внешней переменной в качестве аргумента функции.
	let num = 1;
	function func(num) {
		console.log(num);
	}
	func(num);
}

{
	// Задание 20: Изменение параметра с тем же именем не влияет на внешнюю переменную.
	let num = 1;
	function func(num) {
		num = 2;
	}
	func(num);
	console.log(num);
}

{
	// Задание 21: Передача копии значения через промежуточную переменную a.
	let num = 1;
	function func(num) {
		num = 2;
	}
	let a = num;
	func(a);
	console.log(num);
}

{
	// Задание 22: Изолированность параметра num от внешней переменной (пример 1).
	function func(num) {
		num = 2;
	}
	let num = 1;
	func(num);
	console.log(num);
}

{
	// Задание 23: Изолированность параметра num от внешней переменной (пример 2).
	function func(num) {
		num = 2;
	}
	let num = 1;
	func(num);
	console.log(num);
}

{
	// Задание 24: Изолированность параметра num от внешней переменной (пример 3).
	function func(num) {
		num = 2;
	}
	let num = 1;
	func(num);
	console.log(num);
}

{
	// Задание 25: Изолированность параметра num от внешней переменной (пример 4).
	function func(num) {
		num = 2;
	}
	let num = 1;
	func(num);
	console.log(num);
}

{
	// Задание 26: Изменение свойства объекта внутри функции мутирует исходный объект (передача по ссылке).
	function func(obj) {
		obj.a = '!';
	}
	let obj = {a: 1, b: 2, c: 3};
	func(obj);
	console.log(obj);
}

{
	// Задание 27: Передача примитивного свойства объекта по значению не изменяет исходный объект.
	function func(arg) {
		arg = '!';
	}
	let obj = {a: 1, b: 2, c: 3};
	func(obj.a);
	console.log(obj);
}

{
	// Задание 28: Переназначение ссылки параметра obj внутри функции не влияет на внешний объект.
	function func(obj) {
		obj = '!';
	}
	let obj = {a: 1, b: 2, c: 3};
	func(obj);
	console.log(obj);
}

{
	// Задание 29: Вызов мутирующего метода splice на массиве внутри функции изменяет исходный массив.
	function func(arr) {
		arr.splice(1, 1);
	}
	let arr = [1, 2, 3];
	func(arr);
	console.log(arr);
}

{
	// Задание 30: Вызов немутирующего метода slice на массиве внутри функции не изменяет исходный массив.
	function func(arr) {
		arr.slice(1, 1);
	}
	let arr = [1, 2, 3];
	func(arr);
	console.log(arr);
}

{
	// Задание 31: Присваивание ссылки на массив новой переменной newArr и изменение элемента мутирует исходный массив.
	function func(arr) {
		let newArr = arr;
		newArr[0] = '!';
	}
	let arr = [1, 2, 3];
	func(arr);
	console.log(arr);
}
