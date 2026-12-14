// ==============================================================================
// ПРАКТИКА
// ==============================================================================

{
	// Задание 1: Сформировать список ul из массива строк ["a", "b", "c", "d", "e"], создавая элементы li в цикле for-of.
	let arr = ['a', 'b', 'c', 'd', 'e'];
	let ul = document.querySelector('ul');
	for (let elem of arr) {
		let li = document.createElement('li');
		li.textContent = elem;
		ul.appendChild(li);
	}
}

{
	// Задание 2: Создать список ul из массива [1, 2, 3] и привязать к каждому элементу li обработчик клика, добавляющий "!" в конец текста.
	let ul = document.querySelector('ul');
	let arr = [1, 2, 3];
	for (let elem of arr) {
		let li = document.createElement('li');
		li.textContent = elem;
		li.addEventListener('click', function() {
			this.textContent += '!';
		});
		ul.appendChild(li);
	}
}

{
	// Задание 3: Сгенерировать таблицу 5x5 с помощью вложенных циклов, заполнив каждую ячейку td символом "x".
	let table = document.querySelector('table');
	for (let i = 0; i < 5; i++) {
		let tr = document.createElement('tr');
		for (let j = 0; j < 5; j++) {
			let td = document.createElement('td');
			td.textContent = 'x';
			tr.appendChild(td);
		}
		table.appendChild(tr);
	}
}

{
	// Задание 4: Сгенерировать таблицу 3x3, заполнив ее ячейки числами от 1 до 9 по порядку с помощью сквозного счетчика k.
	let table = document.querySelector('table');
	let k = 1;
	for (let i = 0; i < 3; i++) {
		let tr = document.createElement('tr');
		for (let j = 0; j < 3; j++) {
			let td = document.createElement('td');
			td.textContent = k++;
			tr.appendChild(td);
		}
		table.appendChild(tr);
	}
}

{
	// Задание 5: Построить HTML-таблицу на основе двумерного массива чисел [[1, 2, 3], [4, 5, 6], [7, 8, 9]].
	let arr = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
	let table = document.querySelector('table');
	for (let sub of arr) {
		let tr = document.createElement('tr');
		for (let elem of sub) {
			let td = document.createElement('td');
			td.textContent = elem;
			tr.appendChild(td);
		}
		table.appendChild(tr);
	}
}

{
	// Задание 6: Построить таблицу table на основе массива объектов сотрудников, создавая строки tr и ячейки td со значениями (name, age, salary).
	let employees = [
		{name: 'employee1', age: 30, salary: 400},
		{name: 'employee2', age: 31, salary: 500},
		{name: 'employee3', age: 32, salary: 600}
	];
	let table = document.querySelector('table');
	for (let emp of employees) {
		let tr = document.createElement('tr');
		for (let key in emp) {
			let td = document.createElement('td');
			td.textContent = emp[key];
			tr.appendChild(td);
		}
		table.appendChild(tr);
	}
}

{
	// Задание 7: Реализовать редактирование текста ячейки таблицы: по клику на td заменять текст на инпут, а при потере фокуса сохранять новое значение.
	let table = document.querySelector('table');
	table.addEventListener('click', function(e) {
		let td = e.target.closest('td');
		if (td && !td.querySelector('input')) {
			let input = document.createElement('input');
			input.value = td.textContent;
			td.textContent = '';
			td.appendChild(input);
			input.focus();
			input.addEventListener('blur', function() {
				td.textContent = this.value;
			});
		}
	});
}

{
	// Задание 8: Добавить в каждый абзац p ссылку «удалить», клик по которой удаляет этот абзац из DOM-дерева.
	let paragraphs = document.querySelectorAll('p');
	paragraphs.forEach(p => {
		let a = document.createElement('a');
		a.href = '#';
		a.textContent = ' удалить';
		a.addEventListener('click', function(e) {
			e.preventDefault();
			p.remove();
		});
		p.appendChild(a);
	});
}

{
	// Задание 9: Добавить в каждую строку таблицы tr ячейку со ссылкой «удалить», которая при клике удаляет соответствующую строку tr.
	let table = document.querySelector('table');
	let rows = table.querySelectorAll('tr');
	rows.forEach(tr => {
		let td = document.createElement('td');
		let a = document.createElement('a');
		a.href = '#';
		a.textContent = 'удалить';
		a.addEventListener('click', function(e) {
			e.preventDefault();
			tr.remove();
		});
		td.appendChild(a);
		tr.appendChild(td);
	});
}

{
	// Задание 10: Реализовать редактирование текста абзаца p: по клику создавать инпут с текущим текстом, а при blur сохранять значение обратно в абзац.
	let p = document.querySelector('p');
	p.addEventListener('click', function() {
		let input = document.createElement('input');
		input.value = this.textContent;
		this.textContent = '';
		this.appendChild(input);
		input.focus();
		input.addEventListener('blur', () => {
			p.textContent = input.value;
		});
	});
}

{
	// Задание 11: Добавить в каждый абзац p ссылку «перечеркнуть», которая при нажатии делает текст абзаца перечеркнутым (line-through).
	let paragraphs = document.querySelectorAll('p');
	paragraphs.forEach(p => {
		let a = document.createElement('a');
		a.href = '#';
		a.textContent = ' перечеркнуть';
		a.addEventListener('click', function(e) {
			e.preventDefault();
			p.style.textDecoration = 'line-through';
		});
		p.appendChild(a);
	});
}

{
	// Задание 12: Реализовать скрытие и показ элемента #elem по клику на кнопку с помощью переключения CSS-класса "hidden" (classList.toggle).
	let elem = document.querySelector('#elem');
	let btn = document.querySelector('button');
	btn.addEventListener('click', function() {
		elem.classList.toggle('hidden');
	});
}

{
	// Задание 13: Реализовать подсветку активного пункта списка: по клику на li переключать класс "active" через делегирование событий и closest.
	let list = document.querySelector('ul');
	list.addEventListener('click', function(e) {
		let li = e.target.closest('li');
		if (li) {
			li.classList.toggle('active');
		}
	});
}
