
{
	// Задание 1: Получить элемент с id="elem" с помощью document.querySelector и вывести его в консоль.
	let elem = document.querySelector('#elem');
	console.log(elem);
}

{
	// Задание 2: Получить элементы по CSS-селекторам ("#block p", ".block p", ".www") и вывести их в консоль.
	let elem1 = document.querySelector('#block p');
	let elem2 = document.querySelector('.block p');
	let elem3 = document.querySelector('.www');
	console.log(elem1, elem2, elem3);
}

{
	// Задание 3: Привязать обработчики клика к трем кнопкам (#button1, #button2, #button3), выводящие в консоль "1", "2" и "3".
	let button1 = document.querySelector('#button1');
	button1.addEventListener('click', function() {
		console.log('1');
	});
	let button2 = document.querySelector('#button2');
	button2.addEventListener('click', function() {
		console.log('2');
	});
	let button3 = document.querySelector('#button3');
	button3.addEventListener('click', function() {
		console.log('3');
	});
}

{
	// Задание 4: Привязать к одной кнопке (#button) две разные функции-обработчика события клика (func1 и func2).
	let button = document.querySelector('#button');
	function func1() { console.log('1'); }
	function func2() { console.log('2'); }
	button.addEventListener('click', func1);
	button.addEventListener('click', func2);
}

{
	// Задание 5: Навесить обработчики наведения курсора мыши (mouseover) и ухода курсора (mouseout) на кнопку #button.
	let button = document.querySelector('#button');
	button.addEventListener('mouseover', function() { console.log('hover'); });
	button.addEventListener('mouseout', function() { console.log('out'); });
}

{
	// Задание 6: По клику на кнопку #button вывести текущий текст элемента #elem и изменить его на "новое значение".
	let button = document.querySelector('#button');
	let elem = document.querySelector('#elem');
	button.addEventListener('click', function() {
		console.log(elem.textContent);
		elem.textContent = 'новое значение';
	});
}

{
	// Задание 7: По клику на кнопку сложить числа из элементов #elem1 и #elem2 и записать сумму в элемент #res.
	let button = document.querySelector('#button');
	let elem1 = document.querySelector('#elem1');
	let elem2 = document.querySelector('#elem2');
	let res = document.querySelector('#res');
	button.addEventListener('click', function() {
		res.textContent = Number(elem1.textContent) + Number(elem2.textContent);
	});
}

{
	// Задание 8: По клику на кнопку вывести HTML-код элемента #elem в консоль и обернуть его содержимое в тег <b> через innerHTML.
	let button = document.querySelector('#button');
	let elem = document.querySelector('#elem');
	button.addEventListener('click', function() {
		console.log(elem.innerHTML);
		elem.innerHTML = '<b>' + elem.innerHTML + '</b>';
	});
}

{
	// Задание 9: По клику на кнопку вывести текущий тип инпута #elem в консоль и изменить его на "submit".
	let button = document.querySelector('#button');
	let elem = document.querySelector('#elem');
	button.addEventListener('click', function() {
		console.log(elem.type);
		elem.type = 'submit';
	});
}

{
	// Задание 10: По клику на кнопку дописать в конец текста ссылки #link ее адрес (href) в круглых скобках.
	let button = document.querySelector('#button');
	let link = document.querySelector('#link');
	button.addEventListener('click', function() {
		link.textContent = link.textContent + ' (' + link.href + ')';
	});
}

{
	// Задание 11: По клику на кнопку изменить адрес изображения #img (атрибут src) на "new.jpg".
	let button = document.querySelector('#button');
	let img = document.querySelector('#img');
	button.addEventListener('click', function() {
		img.src = 'new.jpg';
	});
}

{
	// Задание 12: По клику на кнопку записать значение из инпута #input в абзац #p, а значение инпута изменить на "hello".
	let button = document.querySelector('#button');
	let input = document.querySelector('#input');
	let p = document.querySelector('#p');
	button.addEventListener('click', function() {
		p.textContent = input.value;
		input.value = 'hello';
	});
}

{
	// Задание 13: При фокусе на инпуте #input установить его значение в "1", а при потере фокуса (blur) — в "2".
	let input = document.querySelector('#input');
	input.addEventListener('focus', function() {
		input.value = '1';
	});
	input.addEventListener('blur', function() {
		input.value = '2';
	});
}

{
	// Задание 14: По клику на кнопку вывести состояние блокировки инпута (disabled) и затем заблокировать его (disabled = true).
	let button = document.querySelector('#button');
	let input = document.querySelector('#input');
	button.addEventListener('click', function() {
		console.log(input.disabled);
		input.disabled = true;
	});
}

{
	// Задание 15: Использовать ключевое слово this в обработчиках focus и blur для изменения текста инпута на "focused" и "blurred".
	let input = document.querySelector('#input');
	input.addEventListener('focus', function() {
		this.value = 'focused';
	});
	input.addEventListener('blur', function() {
		this.value = 'blurred';
	});
}

{
	// Задание 16: Использовать одну функцию с ключевым словом this для двух абзацев (#p1, #p2), добавляя "!" к тексту кликнутого абзаца.
	let p1 = document.querySelector('#p1');
	let p2 = document.querySelector('#p2');
	function func() {
		this.textContent = this.textContent + '!';
	}
	p1.addEventListener('click', func);
	p2.addEventListener('click', func);
}

{
	// Задание 17: Получить группу абзацев через querySelectorAll и по клику на кнопку изменить текст каждого абзаца на "text".
	let elems = document.querySelectorAll('p');
	let button = document.querySelector('#button');
	button.addEventListener('click', function() {
		for (let elem of elems) {
			elem.textContent = 'text';
		}
	});
}

{
	// Задание 18: В цикле привязать событие клика ко всем абзацам p, добавляя "!" к концу текста каждого абзаца при нажатии (через this).
	let elems = document.querySelectorAll('p');
	for (let elem of elems) {
		elem.addEventListener('click', function() {
			this.textContent = this.textContent + '!';
		});
	}
}

{
	// Задание 19: Отвязать обработчик события клика от кнопки с помощью removeEventListener после первого нажатия.
	let button = document.querySelector('#button');
	function func() {
		console.log('!');
		button.removeEventListener('click', func);
	}
	button.addEventListener('click', func);
}

{
	// Задание 20: По клику на ссылку один раз дописать ее href в конец текста и отвязать обработчик с помощью removeEventListener.
	let link = document.querySelector('#link');
	function func() {
		this.textContent = this.textContent + ' (' + this.href + ')';
		this.removeEventListener('click', func);
	}
	link.addEventListener('click', func);
}

{
	// Задание 21: Реализовать счетчик кликов по кнопке: увеличивать число на 1 при каждом клике, а по достижении 10 отвязать обработчик.
	let button = document.querySelector('#button');
	function func() {
		let count = Number(this.textContent);
		this.textContent = count + 1;
		if (count + 1 >= 10) {
			this.removeEventListener('click', func);
		}
	}
	button.addEventListener('click', func);
}

{
	// Задание 22: Перебрать все абзацы p в цикле for-of и добавить восклицательный знак "!" в конец текста каждого из них.
	let elems = document.querySelectorAll('p');
	for (let elem of elems) {
		elem.textContent = elem.textContent + '!';
	}
}

{
	// Задание 23: Привязать обработчик клика ко всем абзацам p в цикле: по клику увеличивать число в тексте абзаца на 1.
	let elems = document.querySelectorAll('p');
	for (let elem of elems) {
		elem.addEventListener('click', function() {
			this.textContent = Number(this.textContent) + 1;
		});
	}
}

{
	// Задание 24: По клику на кнопку обернуть текст абзаца p в тег <b> с помощью innerHTML.
	let button = document.querySelector('button');
	let p = document.querySelector('p');
	button.addEventListener('click', function() {
		p.innerHTML = '<b>' + p.innerHTML + '</b>';
	});
}

{
	// Задание 25: По клику на кнопку вычислить сумму чисел, содержащихся в текстовом содержимом всех абзацев p, и вывести ее в консоль.
	let button = document.querySelector('button');
	let elems = document.querySelectorAll('p');
	button.addEventListener('click', function() {
		let sum = 0;
		for (let elem of elems) {
			sum += Number(elem.textContent);
		}
		console.log(sum);
	});
}

{
	// Задание 26: При потере фокуса инпутом #inp дописать введенный в него текст в конец содержимого абзаца #p.
	let inp = document.querySelector('#inp');
	let p = document.querySelector('#p');
	inp.addEventListener('blur', function() {
		p.textContent += this.value;
	});
}

{
	// Задание 27: По клику на кнопку #btn просуммировать числовые значения из группы инпутов и вывести результат в абзац #p.
	let inputs = document.querySelectorAll('input');
	let p = document.querySelector('#p');
	let button = document.querySelector('#btn');
	button.addEventListener('click', function() {
		let sum = 0;
		for (let input of inputs) {
			sum += Number(input.value);
		}
		p.textContent = sum;
	});
}

{
	// Задание 28: При потере фокуса инпутом #inp найти сумму цифр введенного числа и вывести полученную сумму в консоль.
	let inp = document.querySelector('#inp');
	inp.addEventListener('blur', function() {
		let sum = 0;
		for (let digit of this.value) {
			sum += Number(digit);
		}
		console.log(sum);
	});
}

{
	// Задание 29: При потере фокуса инпутом вычислить среднее арифметическое чисел, введенных через запятую, и вывести в консоль.
	let inp = document.querySelector('#inp');
	inp.addEventListener('blur', function() {
		let arr = this.value.split(',');
		let sum = 0;
		for (let num of arr) {
			sum += Number(num.trim());
		}
		console.log(sum / arr.length);
	});
}

{
	// Задание 30: При потере фокуса инпутом #inp1 с ФИО разделить строку по пробелам и распределить фамилию, имя и отчество по инпутам #inp2, #inp3, #inp4.
	let inp1 = document.querySelector('#inp1');
	let inp2 = document.querySelector('#inp2');
	let inp3 = document.querySelector('#inp3');
	let inp4 = document.querySelector('#inp4');
	inp1.addEventListener('blur', function() {
		let parts = this.value.split(' ');
		inp2.value = parts[0] || '';
		inp3.value = parts[1] || '';
		inp4.value = parts[2] || '';
	});
}

{
	// Задание 31: При потере фокуса инпутом перевести первую букву каждого введенного слова в верхний регистр (сделать заглавной).
	let inp = document.querySelector('#inp');
	inp.addEventListener('blur', function() {
		let parts = this.value.split(' ');
		this.value = parts.map(word => word ? word[0].toUpperCase() + word.slice(1) : '').join(' ');
	});
}

{
	// Задание 32: При потере фокуса инпутом посчитать количество введенных слов и вывести полученное число в консоль.
	let inp = document.querySelector('#inp');
	inp.addEventListener('blur', function() {
		let words = this.value.trim().split(/\s+/);
		console.log(words.length);
	});
}

{
	// Задание 33: При потере фокуса инпутом преобразовать дату из формата "дд.мм.гггг" в формат "гггг-мм-дд".
	let inp = document.querySelector('#inp');
	inp.addEventListener('blur', function() {
		this.value = this.value.split('.').reverse().join('-');
	});
}

{
	// Задание 34: По клику на кнопку #btn проверить, является ли введенное в инпут слово палиндромом (вывести true или false).
	let inp = document.querySelector('#inp');
	let btn = document.querySelector('#btn');
	btn.addEventListener('click', function() {
		let rev = inp.value.split('').reverse().join('');
		console.log(inp.value === rev);
	});
}

{
	// Задание 35: При потере фокуса инпутом проверить, содержит ли введенная строка цифру "3", и вывести true или false в консоль.
	let inp = document.querySelector('#inp');
	inp.addEventListener('blur', function() {
		console.log(this.value.includes('3'));
	});
}

{
	// Задание 36: По клику на кнопку #btn добавить в конец текста каждого абзаца p его порядковый номер через пробел.
	let paragraphs = document.querySelectorAll('p');
	let btn = document.querySelector('#btn');
	btn.addEventListener('click', function() {
		paragraphs.forEach((p, index) => {
			p.textContent += ' ' + (index + 1);
		});
	});
}

{
	// Задание 37: Добавить в конец текста каждой ссылки a на странице ее адрес href в круглых скобках.
	let links = document.querySelectorAll('a');
	links.forEach(link => {
		link.textContent += ` (${link.href})`;
	});
}

{
	// Задание 38: Для каждой ссылки a, чей адрес начинается с "http://", добавить в конец стрелку &rarr; через innerHTML.
	let links = document.querySelectorAll('a');
	links.forEach(link => {
		if (link.href.startsWith('http://')) {
			link.innerHTML += ' &rarr;';
		}
	});
}

{
	// Задание 39: При клике на любой абзац p возвести содержащееся в нем число в квадрат и обновить текст абзаца.
	let paragraphs = document.querySelectorAll('p');
	paragraphs.forEach(p => {
		p.addEventListener('click', function() {
			this.textContent = Number(this.textContent) ** 2;
		});
	});
}

{
	// Задание 40: При потере фокуса инпутом с датой вида "дд.мм.гггг" определить день недели и вывести его сокращенное название в консоль.
	let inp = document.querySelector('#inp');
	inp.addEventListener('blur', function() {
		let [day, month, year] = this.value.split('.');
		let date = new Date(year, month - 1, day);
		let days = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
		console.log(days[date.getDay()]);
	});
}

{
	// Задание 41: Реализовать счетчик в инпуте с кнопками: кнопка #plus увеличивает значение на 1, а #minus уменьшает на 1 (но не меньше 0).
	let inp = document.querySelector('#inp');
	let btnPlus = document.querySelector('#plus');
	let btnMinus = document.querySelector('#minus');
	btnPlus.addEventListener('click', () => {
		inp.value = Number(inp.value) + 1;
	});
	btnMinus.addEventListener('click', () => {
		let val = Number(inp.value);
		if (val > 0) inp.value = val - 1;
	});
}

{
	// Задание 42: Считать общее количество кликов по абзацам p и выводить актуальное значение счетчика в инпут #inp.
	let inp = document.querySelector('#inp');
	let paragraphs = document.querySelectorAll('p');
	let count = 0;
	paragraphs.forEach(p => {
		p.addEventListener('click', () => {
			count++;
			inp.value = count;
		});
	});
}

{
	// Задание 43: Для всех блоков div обрезать текст до 10 символов и добавить "...", если исходная длина текста превышает 10 символов.
	let divs = document.querySelectorAll('div');
	divs.forEach(div => {
		if (div.textContent.length > 10) {
			div.textContent = div.textContent.slice(0, 10) + '...';
		}
	});
}

{
	// Задание 44: По клику на кнопку сгенерировать случайную строку из 8 букв и цифр и записать ее в инпут #inp.
	let inp = document.querySelector('#inp');
	let btn = document.querySelector('#btn');
	btn.addEventListener('click', () => {
		let chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
		let res = '';
		for (let i = 0; i < 8; i++) {
			res += chars[Math.floor(Math.random() * chars.length)];
		}
		inp.value = res;
	});
}

{
	// Задание 45: По клику на кнопку случайно перемешать символы строки, введенной в инпут #inp.
	let inp = document.querySelector('#inp');
	let btn = document.querySelector('#btn');
	btn.addEventListener('click', () => {
		inp.value = inp.value.split('').sort(() => Math.random() - 0.5).join('');
	});
}

{
	// Задание 46: По клику на кнопку перевести температуру из градусов Фаренгейта в градусы Цельсия по формуле и вывести в абзац #p.
	let inp = document.querySelector('#inp');
	let btn = document.querySelector('#btn');
	let p = document.querySelector('#p');
	btn.addEventListener('click', () => {
		let f = Number(inp.value);
		p.textContent = (5 / 9) * (f - 32);
	});
}

{
	// Задание 47: По клику на кнопку вычислить факториал числа из инпута #inp и вывести результат в абзац #p.
	let inp = document.querySelector('#inp');
	let btn = document.querySelector('#btn');
	let p = document.querySelector('#p');
	btn.addEventListener('click', () => {
		let n = Number(inp.value);
		let fact = 1;
		for (let i = 1; i <= n; i++) fact *= i;
		p.textContent = fact;
	});
}

{
	// Задание 48: По клику на кнопку найти корни квадратного уравнения по коэффициентам a, b, c из инпутов и вывести результат в абзац #p.
	let aInp = document.querySelector('#a');
	let bInp = document.querySelector('#b');
	let cInp = document.querySelector('#c');
	let btn = document.querySelector('#btn');
	let p = document.querySelector('#p');
	btn.addEventListener('click', () => {
		let a = Number(aInp.value);
		let b = Number(bInp.value);
		let c = Number(cInp.value);
		let d = b * b - 4 * a * c;
		if (d < 0) {
			p.textContent = 'корней нет';
		} else if (d === 0) {
			p.textContent = -b / (2 * a);
		} else {
			let x1 = (-b + Math.sqrt(d)) / (2 * a);
			let x2 = (-b - Math.sqrt(d)) / (2 * a);
			p.textContent = `x1 = ${x1}, x2 = ${x2}`;
		}
	});
}
