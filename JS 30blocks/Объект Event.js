// ==============================================================================
// ОБЪЕКТ EVENT
// ==============================================================================

{
	// Задание 1: Получить объект события event в качестве параметра функции-обработчика клика и вывести его в консоль.
	let elem = document.querySelector('#elem');
	elem.addEventListener('click', function(event) {
		console.log(event);
	});
}

{
	// Задание 2: По событию mousemove отслеживать движение мыши по элементу #elem и выводить текущие координаты (clientX и clientY).
	let elem = document.querySelector('#elem');
	elem.addEventListener('mousemove', function(event) {
		elem.innerHTML = event.clientX + ' : ' + event.clientY;
	});
}

{
	// Задание 3: Получить и вывести в консоль тип сработавшего события с помощью свойства event.type.
	let elem = document.querySelector('#elem');
	elem.addEventListener('click', function(event) {
		console.log(event.type);
	});
}

{
	// Задание 4: Определить и вывести в консоль целевой элемент, на котором непосредственно возникло событие (event.target).
	let elem = document.querySelector('#elem');
	elem.addEventListener('click', function(event) {
		console.log(event.target);
	});
}

{
	// Задание 5: По событию keydown в инпуте выводить в консоль символ нажатой клавиши (event.key) и ее код (event.code).
	let input = document.querySelector('input');
	input.addEventListener('keydown', function(event) {
		console.log(event.key, event.code);
	});
}

{
	// Задание 6: По клику на элемент проверить, была ли зажата клавиша Ctrl (event.ctrlKey), Alt (event.altKey) или Shift (event.shiftKey).
	let elem = document.querySelector('#elem');
	elem.addEventListener('click', function(event) {
		if (event.ctrlKey) {
			console.log('нажат Ctrl');
		}
		if (event.altKey) {
			console.log('нажат Alt');
		}
		if (event.shiftKey) {
			console.log('нажат Shift');
		}
	});
}

{
	// Задание 7: Отменить стандартное действие браузера (переход по ссылке a) при клике с помощью event.preventDefault().
	let link = document.querySelector('a');
	link.addEventListener('click', function(event) {
		event.preventDefault();
		console.log('переход отменен');
	});
}

{
	// Задание 8: Остановить всплытие события (event bubbling) на элементе #elem3 с помощью вызова event.stopPropagation().
	let elem1 = document.querySelector('#elem1');
	let elem2 = document.querySelector('#elem2');
	let elem3 = document.querySelector('#elem3');
	elem1.addEventListener('click', function() { console.log('зеленый'); });
	elem2.addEventListener('click', function() { console.log('голубой'); });
	elem3.addEventListener('click', function(event) {
		event.stopPropagation();
		console.log('красный');
	});
}

{
	// Задание 9: Реализовать делегирование событий: по клику на пункт li внутри списка ul добавлять "!" к тексту (проверка event.target.tagName).
	let list = document.querySelector('ul');
	list.addEventListener('click', function(event) {
		if (event.target.tagName === 'LI') {
			event.target.textContent += '!';
		}
	});
}

{
	// Задание 10: Делегирование событий: при клике внутри списка ul найти ближайший элемент li через closest("li") и добавить в него тег <i>!</i>.
	let list = document.querySelector('ul');
	list.addEventListener('click', function(event) {
		let li = event.target.closest('li');
		if (li) {
			li.innerHTML += '<i>!</i>';
		}
	});
}
