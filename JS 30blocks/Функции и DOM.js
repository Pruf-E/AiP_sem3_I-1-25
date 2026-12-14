// ==============================================================================
// ФУНКЦИИ И DOM
// ==============================================================================

{
	// Задание 1: Создать функцию setText(elem, text), устанавливающую переданный текст в качестве textContent элемента.
	function setText(elem, text) {
		elem.textContent = text;
	}
	setText(document.querySelector('#elem'), 'новое');
}

{
	// Задание 2: Создать функцию setAttr(elem, name, value), устанавливающую указанный атрибут и его значение для DOM-элемента.
	function setAttr(elem, name, value) {
		elem.setAttribute(name, value);
	}
	setAttr(document.querySelector('#elem'), 'title', 'tooltip');
}

{
	// Задание 3: Создать функцию appendText(elem, text), добавляющую текст в конец содержимого элемента, и применить ее ко всем абзацам p.
	function appendText(elem, text) {
		elem.textContent += text;
	}
	let paragraphs = document.querySelectorAll('p');
	for (let p of paragraphs) {
		appendText(p, '!');
	}
}

{
	// Задание 4: Создать функцию setValue(input, val), устанавливающую переданное значение в свойство value для указанного инпута.
	function setValue(input, val) {
		input.value = val;
	}
	setValue(document.querySelector('input'), 'test');
}

{
	// Задание 5: Создать функцию appendElem(parent, text), создающую элемент li с заданным текстом и вставляющую его в родительский элемент parent.
	function appendElem(parent, text) {
		let li = document.createElement('li');
		li.textContent = text;
		parent.appendChild(li);
	}
	appendElem(document.querySelector('ul'), 'new item');
}

{
	// Задание 6: Создать функцию createTable(rows, cols, parent), которая генерирует таблицу заданного размера и вставляет ее в parent.
	function createTable(rows, cols, parent) {
		let table = document.createElement('table');
		for (let i = 0; i < rows; i++) {
			let tr = document.createElement('tr');
			for (let j = 0; j < cols; j++) {
				let td = document.createElement('td');
				tr.appendChild(td);
			}
			table.appendChild(tr);
		}
		parent.appendChild(table);
	}
	createTable(3, 4, document.body);
}

{
	// Задание 7: Создать функцию createTable(rows, cols), которая создает таблицу заданного размера и возвращает созданный DOM-элемент через return.
	function createTable(rows, cols) {
		let table = document.createElement('table');
		for (let i = 0; i < rows; i++) {
			let tr = document.createElement('tr');
			for (let j = 0; j < cols; j++) {
				let td = document.createElement('td');
				tr.appendChild(td);
			}
			table.appendChild(tr);
		}
		return table;
	}
	document.body.appendChild(createTable(3, 4));
}

{
	// Задание 8: Создать функцию createTableByArr(arr), которая строит таблицу на основе двумерного массива данных и возвращает готовый DOM-элемент.
	function createTableByArr(arr) {
		let table = document.createElement('table');
		for (let sub of arr) {
			let tr = document.createElement('tr');
			for (let elem of sub) {
				let td = document.createElement('td');
				td.textContent = elem;
				tr.appendChild(td);
			}
			table.appendChild(tr);
		}
		return table;
	}
	document.body.appendChild(createTableByArr([[1, 2], [3, 4]]));
}
