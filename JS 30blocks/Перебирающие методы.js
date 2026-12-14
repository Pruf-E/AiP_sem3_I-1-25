// ==============================================================================
// ПЕРЕБИРАЮЩИЕ МЕТОДЫ МАССИВОВ
// ==============================================================================

{
	// Задание 1: С помощью метода map получить новый массив, содержащий квадратные корни элементов исходного массива.
	let arr = [1, 2, 3, 4, 5];
	let res = arr.map(elem => Math.sqrt(elem));
	console.log(res);
}

{
	// Задание 2: С помощью метода map добавить восклицательный знак "!" в конец каждой строки массива.
	let arr = ['a', 'b', 'c'];
	let res = arr.map(elem => elem + '!');
	console.log(res);
}

{
	// Задание 3: С помощью метода map перевернуть каждую строку в массиве задом наперед.
	let arr = ['abc', 'def'];
	let res = arr.map(elem => elem.split('').reverse().join(''));
	console.log(res);
}

{
	// Задание 4: С помощью метода map преобразовать массив строк из цифр в двумерный массив чисел.
	let arr = ['123', '456'];
	let res = arr.map(elem => elem.split('').map(Number));
	console.log(res);
}

{
	// Задание 5: С помощью метода map умножить каждый элемент массива на его порядковый индекс.
	let arr = [1, 2, 3, 4, 5];
	let res = arr.map((elem, index) => elem * index);
	console.log(res);
}

{
	// Задание 6: С помощью метода forEach вычислить сумму квадратов всех элементов массива.
	let arr = [1, 2, 3, 4, 5];
	let sum = 0;
	arr.forEach(elem => {
		sum += elem ** 2;
	});
	console.log(sum);
}

{
	// Задание 7: С помощью метода filter отфильтровать массив, оставив только положительные числа.
	let arr = [-1, 2, -3, 4, -5];
	let res = arr.filter(elem => elem > 0);
	console.log(res);
}

{
	// Задание 8: С помощью метода filter отфильтровать массив, оставив только отрицательные числа.
	let arr = [-1, 2, -3, 4, -5];
	let res = arr.filter(elem => elem < 0);
	console.log(res);
}

{
	// Задание 9: С помощью метода filter оставить в массиве только числа строго больше 0 и меньше 10.
	let arr = [-1, 2, 5, 12, 10, 0];
	let res = arr.filter(elem => elem > 0 && elem < 10);
	console.log(res);
}

{
	// Задание 10: С помощью метода filter оставить в массиве только строки длиной более 5 символов.
	let arr = ['hello', 'world', 'javascript', 'js'];
	let res = arr.filter(elem => elem.length > 5);
	console.log(res);
}

{
	// Задание 11: С помощью метода filter выбрать из массива элементы, стоящие на четных индексах.
	let arr = [1, 2, 3, 4, 5, 6];
	let res = arr.filter((elem, index) => index % 2 === 0);
	console.log(res);
}

{
	// Задание 12: С помощью метода filter удалить из массива все вложенные массивы (проверка !Array.isArray).
	let arr = [1, 2, [3, 4], 5, [6, 7]];
	let res = arr.filter(elem => !Array.isArray(elem));
	console.log(res);
}

{
	// Задание 13: С помощью метода every проверить, что все элементы массива больше нуля.
	let arr = [1, 2, 3, 4, 5];
	let res = arr.every(elem => elem > 0);
	console.log(res);
}

{
	// Задание 14: С помощью метода every проверить, что произведение каждого элемента на его индекс меньше 30.
	let arr = [1, 2, 3, 4, 5];
	let res = arr.every((elem, index) => elem * index < 30);
	console.log(res);
}

{
	// Задание 15: С помощью метода some проверить, есть ли в массиве хотя бы одно положительное число.
	let arr = [-1, -2, 3, -4];
	let res = arr.some(elem => elem > 0);
	console.log(res);
}

{
	// Задание 16: С помощью метода some проверить, есть ли элемент, произведение которого на его индекс больше 30.
	let arr = [1, 2, 3, 4, 5];
	let res = arr.some((elem, index) => elem * index > 30);
	console.log(res);
}
