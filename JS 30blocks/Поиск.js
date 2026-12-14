

{
	// Задание 1: Вывести первого потомка (firstElementChild), последнего потомка (lastElementChild) и перебрать всех детей (children) элемента #elem.
	let elem = document.querySelector('#elem');
	console.log(elem.firstElementChild);
	console.log(elem.lastElementChild);
	for (let child of elem.children) {
		console.log(child);
	}
}

{
	// Задание 2: Найти и вывести в консоль родительский элемент для элемента #elem с помощью parentElement.
	let elem = document.querySelector('#elem');
	console.log(elem.parentElement);
}

{
	// Задание 3: Найти ближайших предков элемента #elem с помощью closest: ближайший тег "div" и ближайший элемент с классом ".www".
	let elem = document.querySelector('#elem');
	console.log(elem.closest('div'));
	console.log(elem.closest('.www'));
}

{
	// Задание 4: Найти предыдущего соседа (previousElementSibling), следующего соседа (nextElementSibling) и элемент через один от #elem.
	let elem = document.querySelector('#elem');
	console.log(elem.previousElementSibling);
	console.log(elem.nextElementSibling);
	console.log(elem.nextElementSibling ? elem.nextElementSibling.nextElementSibling : null);
}

{
	// Задание 5: Найти элемент по его id с помощью метода document.getElementById("elem").
	let elem = document.getElementById('elem');
	console.log(elem);
}

{
	// Задание 6: Найти все элементы списка по тегу "li" через getElementsByTagName и изменить цвет их текста на красный.
	let elems = document.getElementsByTagName('li');
	for (let elem of elems) {
		elem.style.color = 'red';
	}
}

{
	// Задание 7: Найти все элементы по классу "www" с помощью getElementsByClassName и покрасить их текст в красный цвет.
	let elems = document.getElementsByClassName('www');
	for (let elem of elems) {
		elem.style.color = 'red';
	}
}

{
	// Задание 8: Найти элементы с классом ".www" внутри конкретного родительского элемента #parent с помощью parent.querySelectorAll.
	let parent = document.querySelector('#parent');
	let elems = parent.querySelectorAll('.www');
	console.log(elems);
}
