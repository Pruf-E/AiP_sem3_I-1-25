// ==============================================================================
// МАНИПУЛИРОВАНИЕ ЭЛЕМЕНТАМИ
// ==============================================================================

{
	// Задание 1: Создать новый элемент li с текстом "пункт" с помощью createElement и добавить его в конец списка ol через appendChild.
	let ol = document.querySelector('ol');
	let li = document.createElement('li');
	li.textContent = 'пункт';
	ol.appendChild(li);
}

{
	// Задание 2: По клику на кнопку динамически создавать элемент li с текстом "пункт" и добавлять его в список ol.
	let button = document.querySelector('button');
	let ol = document.querySelector('ol');
	button.addEventListener('click', function() {
		let li = document.createElement('li');
		li.textContent = 'пункт';
		ol.appendChild(li);
	});
}

{
	// Задание 3: Создать элемент li с текстом "кликни", привязать к нему обработчик клика (добавление "!") и добавить в список ol.
	let ol = document.querySelector('ol');
	let li = document.createElement('li');
	li.textContent = 'кликни';
	li.addEventListener('click', function() {
		this.textContent += '!';
	});
	ol.appendChild(li);
}

{
	// Задание 4: С помощью цикла for создать и добавить в список ol 10 элементов li с текстом от 1 до 10.
	let ol = document.querySelector('ol');
	for (let i = 1; i <= 10; i++) {
		let li = document.createElement('li');
		li.textContent = i;
		ol.appendChild(li);
	}
}

{
	// Задание 5: По клику на кнопку #btn удалить элемент #elem со страницы с помощью метода remove().
	let parent = document.querySelector('#parent');
	let elem = document.querySelector('#elem');
	let btn = document.querySelector('#btn');
	btn.addEventListener('click', function() {
		elem.remove();
	});
}

{
	// Задание 6: Реализовать делегирование событий: при клике на любой пункт списка li удалять его с помощью event.target.remove().
	let list = document.querySelector('ul');
	list.addEventListener('click', function(event) {
		if (event.target.tagName === 'LI') {
			event.target.remove();
		}
	});
}

{
	// Задание 7: Вставить элемент "start" в самое начало списка ol с помощью prepend() и элемент "finish" в конец списка с помощью append().
	let ol = document.querySelector('ol');
	let startLi = document.createElement('li');
	startLi.textContent = 'start';
	ol.prepend(startLi);
	let finishLi = document.createElement('li');
	finishLi.textContent = 'finish';
	ol.append(finishLi);
}

{
	// Задание 8: Вставить новый элемент newLi перед элементом #elem внутри родительского элемента #parent с помощью insertBefore().
	let parent = document.querySelector('#parent');
	let elem = document.querySelector('#elem');
	let newLi = document.createElement('li');
	newLi.textContent = 'new';
	parent.insertBefore(newLi, elem);
}

{
	// Задание 9: Вставить HTML-строки в четыре позиции относительно #elem с помощью insertAdjacentHTML: beforebegin, afterend, afterbegin, beforeend.
	let elem = document.querySelector('#elem');
	elem.insertAdjacentHTML('beforebegin', '<span>beforebegin</span>');
	elem.insertAdjacentHTML('afterend', '<span>afterend</span>');
	elem.insertAdjacentHTML('afterbegin', '<span>afterbegin</span>');
	elem.insertAdjacentHTML('beforeend', '<span>beforeend</span>');
}

{
	// Задание 10: Склонировать элемент #elem вместе со всеми его потомками с помощью cloneNode(true) и добавить копию в #parent.
	let parent = document.querySelector('#parent');
	let elem = document.querySelector('#elem');
	let clone = elem.cloneNode(true);
	parent.appendChild(clone);
}

{
	// Задание 11: Проверить соответствие элемента #elem CSS-селектору "p.www" с помощью метода matches() и вывести результат в консоль.
	let elem = document.querySelector('#elem');
	console.log(elem.matches('p.www'));
}

{
	// Задание 12: Проверить, содержит ли родительский элемент #parent внутри себя элемент #child, с помощью метода contains().
	let parent = document.querySelector('#parent');
	let child = document.querySelector('#child');
	console.log(parent.contains(child));
}
