// ==============================================================================
// УСЛОВИЯ
// ==============================================================================

// Задание 1: Проверить, больше ли test числа 10.
if (test > 10) console.log('+++'); else console.log('---');

// Задание 2: Проверить, меньше ли test числа 10.
if (test < 10) console.log('+++'); else console.log('---');

// Задание 3: Проверить, больше или равно ли test числу 10.
if (test >= 10) console.log('+++'); else console.log('---');

// Задание 4: Проверить, меньше или равно ли test числу 10.
if (test <= 10) console.log('+++'); else console.log('---');

// Задание 5: Проверить, равно ли test числу 10 (нестрогое равенство).
if (test == 10) console.log('+++'); else console.log('---');

// Задание 6: Проверить, не равно ли test числу 10.
if (test != 10) console.log('+++'); else console.log('---');

// Задание 7: Сравнить две переменные test1 и test2 и вывести, какая из них больше или равны ли они.
if (test1 > test2) {
	console.log('test1 больше test2');
} else if (test2 > test1) {
	console.log('test2 больше test1');
} else {
	console.log('равны');
}

// Задание 8: Проверить равенство переменных test1 и test2.
if (test1 == test2) console.log('равны'); else console.log('не равны');

// Задание 9: Сравнить две строки на равенство.
let test1 = 'abc', test2 = 'abc';
if (test1 == test2) console.log('+++'); else console.log('---');

// Задание 10: Сравнить строку '123' и число 123 с помощью нестрогого равенства ==.
let test1 = '123', test2 = 123;
if (test1 == test2) console.log('+++'); else console.log('---');

// Задание 11: Сравнить значения и типы с помощью == и ===.
'3' == '3';   
'3' === '3';  
3 == '3';     
3 === '3';    
3 === 3;      

// Задание 12: Сравнить значения и типы с помощью != и !==.
'3' != '3';   
'3' !== '3';  
3 != '3';     
3 !== '3';    
3 !== 2;      

// Задание 13: Проверить, попадает ли num в интервал (0, 5) с помощью логического И (&&).
if (num > 0 && num < 5) console.log('+++');

// Задание 14: Проверить, попадает ли num в диапазон [10, 20].
if (num >= 10 && num <= 20) console.log('+++');

// Задание 15: Проверить одновременное выполнение условий num1 <= 1 и num2 >= 3.
if (num1 <= 1 && num2 >= 3) console.log('+++');

// Задание 16: Проверить условие логического ИЛИ (||) для разных пар чисел num1 и num2.
num1 = -10, num2 = -10; (num1 >= 0 || num2 >= 0); 
num1 = 0,   num2 = 0;   (num1 >= 0 || num2 >= 0); 
num1 = 0,   num2 = 5;   (num1 >= 0 || num2 >= 0); 
num1 = 5,   num2 = 5;   (num1 >= 0 || num2 >= 0); 
num1 = -5,  num2 = 15;  (num1 >= 0 || num2 >= 0); 

// Задание 17: Проверить равенство num 0, 1 или 2 с помощью логического ИЛИ (||).
num = 1; (num == 0 || num == 1); 
num = 2; (num == 0 || num == 1); 
num = 2; (num == 0 || num == 1 || num == 2); 

// Задание 18: Комбинирование логических операторов && и || со скобками.
if ((num > 5 && num < 10) || num == 20) console.log('+++');
if (num > 5 || (num > 0 && num < 3)) console.log('+++');
if (num == 9 || (num > 10 && num < 20) || (num > 20 && num < 30)) console.log('+++');

// Задание 19: Инверсия условия с помощью логического НЕ (!).
if (!(num1 >= 0 || num2 <= 10)) console.log('+++');

// Задание 20: Явная и сокращенная проверка булевых значений в условии if.
if (test === true) console.log('+++');
if (test === false) console.log('+++');
if (test) console.log('+++'); else console.log('---');
if (!test) console.log('+++'); else console.log('---');

// Задание 21: Комбинирование булевых переменных с операторами &&, || и !.
if (test1 && test2) console.log('+++');
if (test1 && !test2) console.log('+++');
if (!test1 && !test2) console.log('+++');
if (test1 && test2) console.log('+++');
if (test1 && test2 && test3) console.log('+++');
if (test1 || test2 && test3) console.log('+++');
if (test1 || !test2 && !test3) console.log('+++');

// Задание 22: Определить декаду месяца по номеру дня (1-я, 2-я или 3-я декада).
let day = 15;
if (day <= 10) {
	console.log('1 декада');
} else if (day <= 20) {
	console.log('2 декада');
} else {
	console.log('3 декада');
}

// Задание 23: Определить декаду месяца с проверкой корректности числа (от 1 до 31).
let day = 35;
if (day >= 1 && day <= 10) {
	console.log('1 декада');
} else if (day >= 11 && day <= 20) {
	console.log('2 декада');
} else if (day >= 21 && day <= 31) {
	console.log('3 декада');
} else {
	console.log('ошибка');
}

// Задание 24: Для двузначного числа проверить, является ли сумма его цифр однозначной или двузначной.
let num = 45;
if (num >= 10 && num <= 99) {
	let digits = String(num);
	let sum = Number(digits[0]) + Number(digits[1]);
	if (sum <= 9) console.log('сумма однозначна'); else console.log('сумма двухзначна');
}

// Задание 25: Использование конструкции switch-case для выбора языка.
let lang = 'ru';
switch (lang) {
	case 'ru': console.log('rus'); break;
	case 'en': console.log('eng'); break;
	case 'de': console.log('deu'); break;
	default: console.log('language not supported'); break;
}

// Задание 26: Использование тернарного оператора ? : для присвоения значения.
let num = 1;
let res = num >= 0 ? '1' : '2';

// Задание 27: Сравнение результатов арифметических выражений.
let a = 2 * (3 - 1), b = 6 - 2; console.log(a == b);
let a = 5 * (7 - 4), b = 1 + 2 + 7; console.log(a > b);
let a = 2 ** 4, b = 4 ** 2; console.log(a != b);

// Задание 28: Проверка возраста пользователя через диалоговое окно confirm.
let isAdult = confirm('Вам уже есть 18 лет?');
if (isAdult) alert('Доступ разрешен'); else alert('Доступ запрещен');

// Задание 29: Определение совершеннолетия (переменная adult) по возрасту age.
let age = 17, adult;
if (age >= 18) adult = true; else adult = false;
console.log(adult);

// Задание 30: Классификация возраста (меньше 18, от 18 до 23, больше 23) с вложенным if.
let age = 17, res;
if (age >= 18) {
	if (age <= 23) res = 'от 18 до 23'; else res = 'больше 23';
} else {
	res = 'меньше 18';
}
console.log(res);

// Задание 31: Определить, в какую треть часа попадает заданное количество минут.
let min = 25;
if (min >= 0 && min <= 19) {
	console.log('1 треть');
} else if (min >= 20 && min <= 39) {
	console.log('2 треть');
} else if (min >= 40 && min <= 59) {
	console.log('3 треть');
}

// Задание 32: Проверить, что в массиве ровно 3 элемента, и вывести их сумму.
let arr = [1, 2, 3];
if (arr.length === 3) console.log(arr[0] + arr[1] + arr[2]);

// Задание 33: Проверить первый и последний символы строки.
let str = 'apple';
if (str[0] === 'a') console.log('+++');
if (str[str.length - 1] === 'x') console.log('+++');
if (str[0] === 'a' || str[0] === 'b') console.log('+++');

// Задание 34: Проверить, заканчивается ли число на цифру 0.
let num = 120, str = String(num);
if (str[str.length - 1] === '0') console.log('+++');

// Задание 35: Проверить четность числа по последней цифре.
let num = 48, last = String(num).slice(-1);
if (last === '0' || last === '2' || last === '4' || last === '6' || last === '8') {
	console.log('четное');
} else {
	console.log('нечетное');
}

// Задание 36: Проверить четность числа и делимость на 3 через остаток от деления (%).
if (num % 2 === 0) console.log('четное'); else console.log('нечетное');
if (num % 3 === 0) console.log('делится на 3'); else console.log('не делится');

// Задание 37: Сложить две строковые цифры как числа и проверить, равна ли сумма 3.
let num1 = '1', num2 = '2';
if (Number(num1) + Number(num2) === 3) console.log('+++'); else console.log('---');

// Задание 38: Проверить, начинается ли число с цифры 1.
let num = 123;
if (String(num)[0] === '1') console.log('+++'); else console.log('---');

// Задание 39: Проверить, является ли число двузначным.
let num = 12;
if (String(num).length === 2) console.log('+++'); else console.log('---');

// Задание 40: Сравнить сумму первых трех цифр и последних трех цифр шестизначной строки.
let num = '123033';
let sum1 = Number(num[0]) + Number(num[1]) + Number(num[2]);
let sum2 = Number(num[3]) + Number(num[4]) + Number(num[5]);
if (sum1 == sum2) console.log('суммы равны'); else console.log('не равны');

// Задание 41: Определить время года по номеру месяца.
let month = 5;
if (month === 12 || month === 1 || month === 2) console.log('зима');
else if (month >= 3 && month <= 5) console.log('весна');
else if (month >= 6 && month <= 8) console.log('лето');
else if (month >= 9 && month <= 11) console.log('осень');

// Задание 42: Проверить, что первый символ строки 'abcde' равен 'a'.
let str = 'abcde';
if (str[0] === 'a') console.log('+++');

// Задание 43: Проверить, начинается ли число с цифр 1, 2 или 3.
let num = 12345, first = String(num)[0];
if (first === '1' || first === '2' || first === '3') console.log('+++');

// Задание 44: Найти сумму цифр трехзначного числа.
let num = 357, s = String(num);
console.log(Number(s[0]) + Number(s[1]) + Number(s[2]));

// Задание 45: Проверить равенство сумм первых трех и последних трех цифр числа ("счастливый билет").
let num = 123321, s = String(num);
if (Number(s[0]) + Number(s[1]) + Number(s[2]) === Number(s[3]) + Number(s[4]) + Number(s[5])) {
	console.log('суммы равны');
} else {
	console.log('суммы не равны');
}
