// ==============================================================================
// ЦИКЛЫ
// ==============================================================================

// Задание 1: Перебрать элементы массива с помощью цикла for-of.
let arr = [1, 2, 3, 4, 5];
for (let elem of arr) {
	console.log(elem);
}

// Задание 2: Перебрать ключи и значения объекта с помощью цикла for-in.
let obj = {x: 1, y: 2, z: 3};
for (let key in obj) console.log(key);
for (let key in obj) console.log(obj[key]);

// Задание 3: Вывести числа от 1 до 100 с помощью цикла while.
let i = 1;
while (i <= 100) { console.log(i); i++; }

// Задание 4: Вывести числа от 11 до 33 с помощью цикла while.
let i = 11;
while (i <= 33) { console.log(i); i++; }

// Задание 5: Делить число 100 на 2, пока оно не станет меньше 10, подсчитывая количество итераций.
let num = 100, count = 0;
while (num >= 10) { num /= 2; count++; }
console.log(num, count);

// Задание 6: Умножать число 1 на 3, пока оно не превысит 1000, подсчитывая количество итераций.
let num = 1, count = 0;
while (num <= 1000) { num *= 3; count++; }
console.log(num, count);

// Задание 7: Вывести числа от 1 до 100, от 11 до 33, четные, нечетные и обратный отсчет через цикл for.
for (let i = 1; i <= 100; i++) console.log(i);
for (let i = 11; i <= 33; i++) console.log(i);
for (let i = 0; i <= 100; i += 2) console.log(i);
for (let i = 1; i <= 99; i += 2) console.log(i);
for (let i = 100; i >= 0; i--) console.log(i);

// Задание 8: Перебрать элементы массива в прямом и обратном порядке по индексам.
let arr = ['a', 'b', 'c', 'd', 'e'];
for (let i = 0; i < arr.length; i++) console.log(arr[i]);
for (let i = 1; i < arr.length - 1; i++) console.log(arr[i]);
for (let i = arr.length - 1; i >= 0; i--) console.log(arr[i]);

// Задание 9: Вывести из массива только четные числа и числа в интервале (0, 10).
let arr = [1, 2, 3, 4, 5];
for (let elem of arr) if (elem % 2 === 0) console.log(elem);
for (let elem of arr) if (elem > 0 && elem < 10) console.log(elem);

// Задание 10: Вычислить сумму всех чисел от 1 до 100.
let sum = 0;
for (let i = 1; i <= 100; i++) sum += i;
console.log(sum);

// Задание 11: Вычислить сумму всех четных чисел от 2 до 100.
let sum = 0;
for (let i = 2; i <= 100; i += 2) sum += i;
console.log(sum);

// Задание 12: Вычислить сумму всех нечетных чисел от 1 до 99.
let sum = 0;
for (let i = 1; i <= 99; i += 2) sum += i;
console.log(sum);

// Задание 13: Найти сумму всех элементов массива.
let arr = [1, 2, 3, 4, 5], sum = 0;
for (let elem of arr) sum += elem;
console.log(sum);

// Задание 14: Найти сумму четных элементов массива.
let arr = [1, 2, 3, 4, 5], sum = 0;
for (let elem of arr) if (elem % 2 === 0) sum += elem;
console.log(sum);

// Задание 15: Найти сумму квадратов элементов массива.
let arr = [1, 2, 3, 4, 5], sum = 0;
for (let elem of arr) sum += elem ** 2;
console.log(sum);

// Задание 16: Найти среднее арифметическое элементов массива.
let arr = [1, 2, 3, 4, 5], sum = 0;
for (let elem of arr) sum += elem;
console.log(sum / arr.length);

// Задание 17: Сформировать строку из цифр от 0 до 9.
let str = '';
for (let i = 0; i <= 9; i++) str += i;
console.log(str);

// Задание 18: Сформировать строку из цифр от 1 до 9.
let str = '';
for (let i = 1; i <= 9; i++) str += i;
console.log(str);

// Задание 19: Сформировать строку из цифр от 9 до 1 в обратном порядке.
let str = '';
for (let i = 9; i >= 1; i--) str += i;
console.log(str);

// Задание 20: Сформировать строку '-1-2-3-4-5-6-7-8-9-'.
let str = '-';
for (let i = 1; i <= 9; i++) str += i + '-';
console.log(str);

// Задание 21: Вывести каждую цифру числа 12345.
let num = 12345;
for (let digit of String(num)) console.log(digit);

// Задание 22: Найти сумму цифр числа 12345.
let num = 12345, sum = 0;
for (let d of String(num)) sum += Number(d);
console.log(sum);

// Задание 23: Найти произведение цифр числа 12345.
let num = 12345, prod = 1;
for (let d of String(num)) prod *= Number(d);
console.log(prod);

// Задание 24: Вывести цифры числа 12345 в обратном порядке.
let num = 12345, str = String(num);
for (let i = str.length - 1; i >= 0; i--) console.log(str[i]);

// Задание 25: Найти ноль в массиве и прервать цикл через break.
let arr = [1, 2, 0, 4, 5];
for (let elem of arr) {
	if (elem === 0) { console.log('найден ноль'); break; }
}

// Задание 26: Суммировать элементы массива до первого отрицательного числа (break).
let arr = [1, 2, 3, -4, 5], sum = 0;
for (let elem of arr) {
	if (elem < 0) break;
	sum += elem;
}
console.log(sum);

// Задание 27: Найти индекс первого вхождения числа 3 в массиве.
let arr = [1, 2, 3, 4, 3, 5];
for (let i = 0; i < arr.length; i++) {
	if (arr[i] === 3) { console.log(i); break; }
}

// Задание 28: Определить, сколько первых натуральных чисел нужно сложить, чтобы сумма превысила 100.
let sum = 0, count = 0;
for (let i = 1; ; i++) {
	sum += i;
	count++;
	if (sum > 100) break;
}
console.log(count);

// Задание 29: Вывести таблицу умножения от 1 до 9 с помощью вложенных циклов.
for (let i = 1; i <= 9; i++) {
	for (let j = 1; j <= 9; j++) {
		console.log(`${i} * ${j} = ${i * j}`);
	}
}

// Задание 30: Заполнить массив числами от 1 до 10.
let arr = [];
for (let i = 1; i <= 10; i++) arr.push(i);

// Задание 31: Заполнить массив десятью символами 'x'.
let arr = [];
for (let i = 1; i <= 10; i++) arr.push('x');

// Задание 32: Заполнить массив нечетными числами от 1 до 9.
let arr = [];
for (let i = 1; i <= 10; i++) if (i % 2 !== 0) arr.push(i);

// Задание 33: Возвести каждый элемент массива в квадрат на месте.
let arr = [1, 2, 3, 4, 5];
for (let i = 0; i < arr.length; i++) arr[i] **= 2;

// Задание 34: Уменьшить каждый элемент массива на 1.
let arr = [1, 2, 3, 4, 5];
for (let i = 0; i < arr.length; i++) arr[i] -= 1;

// Задание 35: Увеличить каждый элемент массива на 10.
let arr = [1, 2, 3, 4, 5];
for (let i = 0; i < arr.length; i++) arr[i] += 10;

// Задание 36: Сформировать объект из двух массивов: ключей keys и значений vals.
let keys = ['a', 'b', 'c', 'd', 'e'], vals = [1, 2, 3, 4, 5], obj = {};
for (let i = 0; i < keys.length; i++) obj[keys[i]] = vals[i];

// Задание 37: Возвести значения всех свойств объекта в квадрат, затем увеличить на 1.
let obj = {x: 1, y: 2, z: 3};
for (let key in obj) obj[key] **= 2;
for (let key in obj) obj[key] += 1;

// Задание 38: Проверить с помощью флага, есть ли буква 'c' в массиве.
let arr = ['a', 'b', 'c', 'd', 'e'], flag = false;
for (let elem of arr) {
	if (elem === 'c') { flag = true; break; }
}
console.log(flag ? '+++' : '---');

// Задание 39: Проверить, является ли число простым.
let num = 31, isPrime = true;
for (let i = 2; i < num; i++) {
	if (num % i === 0) { isPrime = false; break; }
}
console.log(isPrime ? 'простое' : 'составное');

// Задание 40: Вывести числа от 0 до 10 и от 10 до 0 в циклах for и while.
for (let i = 0; i <= 10; i++) console.log(i);
for (let i = 10; i >= 0; i--) console.log(i);
let i = 0; while (i <= 10) { console.log(i); i++; }

// Задание 41: Вычислить сумму и произведение чисел от 1 до 10.
let res = 0; for (let i = 1; i <= 10; i++) res += i;
let res = 1; for (let i = 1; i <= 10; i++) res *= i;

// Задание 42: Преобразовать строковые элементы массива в числа и найти их сумму.
let arr = ['1', '2', '3', '4', '5'], sum = 0;
for (let elem of arr) sum += Number(elem);

// Задание 43: Возвести элементы массива в квадрат.
let arr = [1, 2, 3, 4, 5];
for (let i = 0; i < arr.length; i++) arr[i] **= 2;

// Задание 44: Заполнить массив числами от 1 до 5.
let arr = [];
for (let i = 1; i <= 5; i++) arr.push(i);

// Задание 45: Найти сумму всех значений объекта {a: 1, b: 2, c: 3}.
let obj = {a: 1, b: 2, c: 3}, sum = 0;
for (let key in obj) sum += obj[key];

// Задание 46: Вывести числа от 1 до 100, от 100 до 1 и четные числа от 2 до 100.
for (let i = 1; i <= 100; i++) console.log(i);
for (let i = 100; i >= 1; i--) console.log(i);
for (let i = 2; i <= 100; i += 2) console.log(i);

// Задание 47: Заполнить массив десятью 'x' и массив числами от 1 до 10.
let arr = [];
for (let i = 0; i < 10; i++) arr.push('x');
let arr = [];
for (let i = 1; i <= 10; i++) arr.push(i);

// Задание 48: Вывести из массива числа, которые больше 0 и меньше 10.
let arr = [-2, 3, 8, -5, 12];
for (let elem of arr) if (elem > 0 && elem < 10) console.log(elem);

// Задание 49: Проверить наличие числа 5 в массиве.
let arr = [1, 2, 5, 4], hasFive = false;
for (let elem of arr) if (elem === 5) { hasFive = true; break; }

// Задание 50: Найти сумму, сумму квадратов и среднее арифметическое элементов массива.
let arr = [1, 2, 3, 4, 5], sum = 0, sqSum = 0;
for (let elem of arr) { sum += elem; sqSum += elem ** 2; }
let avg = sum / arr.length;

// Задание 51: Вычислить факториал числа 5.
let num = 5, fact = 1;
for (let i = 1; i <= num; i++) fact *= i;

// Задание 52: Заполнить массив числами от 10 до 1 в порядке убывания.
let arr = [];
for (let i = 10; i >= 1; i--) arr.push(i);

// Задание 53: Найти сумму только положительных элементов массива.
let arr = [-1, 2, -3, 4, 5], posSum = 0;
for (let elem of arr) if (elem > 0) posSum += elem;

// Задание 54: Вывести числа из массива, которые начинаются на цифры 1, 2 или 5.
let arr = [10, 20, 30, 50, 235, 3000];
for (let elem of arr) {
	let s = String(elem)[0];
	if (s === '1' || s === '2' || s === '5') console.log(elem);
}

// Задание 55: Вывести элементы массива в обратном порядке.
let arr = [1, 2, 3, 4, 5];
for (let i = arr.length - 1; i >= 0; i--) console.log(arr[i]);

// Задание 56: Вывести элементы массива, значение которых совпадает с их порядковым индексом.
let arr = [0, 2, 2, 3, 7];
for (let i = 0; i < arr.length; i++) if (arr[i] === i) console.log(arr[i]);

// Задание 57: Вывести дни недели, оборачивая выходные ('сб', 'вс') в тег <b>.
let days = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
for (let day of days) {
	if (day === 'сб' || day === 'вс') console.log(`<b>${day}</b>`);
	else console.log(day);
}

// Задание 58: Увеличить зарплату каждого сотрудника в объекте на 10%.
let obj = { employee1: 100, employee2: 200, employee3: 300 };
for (let key in obj) obj[key] *= 1.1;

// Задание 59: Создать объект, где ключами будут элементы arr1, а значениями — элементы arr2.
let arr1 = [1, 2, 3, 4, 5], arr2 = [6, 7, 8, 9, 10], resObj = {};
for (let i = 0; i < arr1.length; i++) resObj[arr1[i]] = arr2[i];

// Задание 60: Найти сумму всех ключей объекта.
let obj = {1: 6, 2: 7, 3: 8, 4: 9, 5: 10}, keySum = 0;
for (let key in obj) keySum += Number(key);

// Задание 61: Записать ключи объекта в один массив, а значения — в другой.
let obj = {'a': 1, 'b': 2, 'c': 3, 'd': 4, 'e': 5};
let keysArr = [], valsArr = [];
for (let key in obj) { keysArr.push(key); valsArr.push(obj[key]); }

// Задание 62: Создать объект из массива строк, где значениями будут их порядковые номера (от 1).
let arr = ['a', 'b', 'c', 'd', 'e'], resObj = {};
for (let i = 0; i < arr.length; i++) resObj[arr[i]] = i + 1;
