// ==============================================================================
// ЗАМЫКАНИЯ
// ==============================================================================

{
	// Задание 1: Создать функцию с замыканием, которая при каждом вызове выводит и увеличивает внутреннюю переменную num начиная с 1.
	function test() {
		let num = 1;
		return function() {
			console.log(num);
			num++;
		};
	}
	let func = test();
	func();
	func();
}

{
	// Задание 2: Создать функцию с замыканием, которая при каждом вызове выводит и уменьшает внутреннюю переменную num начиная с 10.
	function test() {
		let num = 10;
		return function() {
			console.log(num);
			num--;
		};
	}
	let func = test();
	func();
	func();
}

{
	// Задание 3: Модифицировать счетчик на замыкании так, чтобы при достижении отрицательного значения выводилось сообщение "отсчет окончен".
	function test() {
		let num = 10;
		return function() {
			if (num >= 0) {
				console.log(num);
				num--;
			} else {
				console.log('отсчет окончен');
			}
		};
	}
	let func = test();
	for (let i = 0; i < 12; i++) func();
}

{
	// Задание 4: Реализовать функцию createCounter() с замыканием, возвращающую функцию-счетчик, увеличивающую и возвращающую значение count.
	function createCounter() {
		let count = 0;
		return function() {
			return ++count;
		};
	}
	let counter = createCounter();
	console.log(counter());
	console.log(counter());
}
