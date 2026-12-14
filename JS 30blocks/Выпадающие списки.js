

{
	// Задание 1: По клику на кнопку получить выбранное значение выпадающего списка select.value и вывести его в абзац p.
	let select = document.querySelector('select');
	let p = document.querySelector('p');
	let btn = document.querySelector('button');
	btn.addEventListener('click', () => {
		p.textContent = select.value;
	});
}

{
	// Задание 2: По событию change выпадающего списка годов проверять, является ли выбранный год високосным, и выводить результат в консоль.
	let select = document.querySelector('#yearSelect');
	select.addEventListener('change', function() {
		let year = Number(this.value);
		let isLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
		console.log(isLeap ? 'високосный' : 'не високосный');
	});
}

{
	// Задание 3: Автоматически выбрать в выпадающем списке текущий месяц с помощью свойства selectedIndex и new Date().getMonth().
	let select = document.querySelector('#monthSelect');
	let currentMonth = new Date().getMonth();
	select.selectedIndex = currentMonth;
}

{
	// Задание 4: При потере фокуса инпутом выбрать пункт списка с введенным порядковым номером через select.selectedIndex.
	let inp = document.querySelector('#inp');
	let select = document.querySelector('#sel');
	inp.addEventListener('blur', function() {
		select.selectedIndex = Number(this.value);
	});
}

{
	// Задание 5: Автоматически выбрать в выпадающем списке текущий день недели через select.selectedIndex (с учетом сдвига воскресенья).
	let select = document.querySelector('#daySelect');
	let currentDay = new Date().getDay();
	select.selectedIndex = currentDay === 0 ? 6 : currentDay - 1;
}

{
	// Задание 6: Перебрать все пункты выпадающего списка (select.options) и добавить их value к их отображаемому тексту option.text.
	let select = document.querySelector('select');
	for (let option of select.options) {
		option.text += ' ' + option.value;
	}
}

{
	// Задание 7: Перебрать пункты списка: добавить "!" к тексту выбранного пункта (option.selected) и "?" к тексту невыбранных.
	let select = document.querySelector('select');
	for (let option of select.options) {
		if (option.selected) {
			option.text += '!';
		} else {
			option.text += '?';
		}
	}
}

{
	// Задание 8: По клику на кнопку выбрать последний пункт выпадающего списка (select.selectedIndex = select.options.length - 1).
	let select = document.querySelector('select');
	let btn = document.querySelector('button');
	btn.addEventListener('click', () => {
		select.selectedIndex = select.options.length - 1;
	});
}

{
	// Задание 9: По клику на кнопку вывести текст выбранного пункта списка в консоль и добавить к нему восклицательный знак "!".
	let select = document.querySelector('select');
	let btn = document.querySelector('button');
	btn.addEventListener('click', () => {
		console.log(select.options[select.selectedIndex].text);
		select.options[select.selectedIndex].text += '!';
	});
}
