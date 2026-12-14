// ==============================================================================
// ДЕСТРУКТУРИЗАЦИЯ
// ==============================================================================

{
	// Задание 1: Деструктурировать массив данных сотрудника в отдельные переменные (name, surname, department, position, salary).
	let arr = ['Иван', 'Иванов', 'отдел разработки', 'программист', 2000];
	let [name, surname, department, position, salary] = arr;
	console.log(name, surname, department, position, salary);
}

{
	// Задание 2: Деструктурировать массив, возвращаемый из функции func().
	function func() {
		return ['Иван', 'Иванов', 'отдел разработки', 'программист', 2000];
	}
	let [name, surname, department, position, salary] = func();
	console.log(name, surname, department, position, salary);
}

{
	// Задание 3: Пропустить первые два элемента массива при деструктуризации и получить department и position.
	let arr = ['Иван', 'Иванов', 'отдел разработки', 'программист', 2000];
	let [, , department, position] = arr;
	console.log(department, position);
}

{
	// Задание 4: Деструктурировать массив с использованием rest-оператора (...info) для сбора оставшихся элементов.
	let arr = ['Иван', 'Иванов', 'отдел разработки', 'программист', 2000];
	let [name, surname, ...info] = arr;
	console.log(name, surname, info);
}

{
	// Задание 5: Задать значение по умолчанию ("джуниор") при деструктуризации массива, если элемент отсутствует.
	let arr = ['Иван', 'Иванов', 'отдел разработки'];
	let [name, surname, department, position = 'джуниор'] = arr;
	console.log(position);
}

{
	// Задание 6: Деструктурировать объект options в переменные color, width, height.
	let options = {
		color: 'red',
		width: 400,
		height: 500
	};
	let {color, width, height} = options;
	console.log(color, width, height);
}

{
	// Задание 7: Деструктурировать объект options с переименованием переменных (color: c, width: w, height: h).
	let options = {
		color: 'red',
		width: 400,
		height: 500
	};
	let {color: c, width: w, height: h} = options;
	console.log(c, w, h);
}

{
	// Задание 8: Задать значение по умолчанию ("black") при деструктуризации отсутствующего свойства объекта.
	let options = {
		width: 400,
		height: 500
	};
	let {color = 'black', width, height} = options;
	console.log(color);
}

{
	// Задание 9: Выполнить деструктуризацию массива непосредственно в параметрах функции func.
	function func([name, surname, department, position, salary]) {
		console.log(name, surname, department, position, salary);
	}
	func(['Иван', 'Иванов', 'отдел разработки', 'программист', 2000]);
}

{
	// Задание 10: Выполнить деструктуризацию массива с rest-параметром (...info) в параметрах функции.
	function func([name, surname, ...info]) {
		console.log(name, surname, info);
	}
	func(['Иван', 'Иванов', 'отдел разработки', 'программист', 2000]);
}

{
	// Задание 11: Использовать значение по умолчанию при деструктуризации массива в параметрах функции.
	function func([name, surname, department, position = 'джуниор']) {
		console.log(position);
	}
	func(['Иван', 'Иванов', 'отдел разработки']);
}

{
	// Задание 12: Выполнить деструктуризацию объекта непосредственно в параметрах функции func.
	function func({color, width, height}) {
		console.log(color, width, height);
	}
	func({color: 'red', width: 400, height: 500});
}

{
	// Задание 13: Использовать значение по умолчанию (color = "black") при деструктуризации объекта в параметрах функции.
	function func({color = 'black', width, height}) {
		console.log(color, width, height);
	}
	func({width: 400, height: 500});
}

{
	// Задание 14: Выполнить базовую деструктуризацию числового массива [1, 2, 3].
	let arr = [1, 2, 3];
	let [a, b, c] = arr;
	console.log(a, b, c);
}

{
	// Задание 15: Выполнить базовую деструктуризацию объекта {a: 1, b: 2, c: 3}.
	let obj = {a: 1, b: 2, c: 3};
	let {a, b, c} = obj;
	console.log(a, b, c);
}

{
	// Задание 16: Деструктурировать объект со значением по умолчанию для отсутствующего свойства c = 3.
	let obj = {a: 1, b: 2};
	let {a, b, c = 3} = obj;
	console.log(c);
}
