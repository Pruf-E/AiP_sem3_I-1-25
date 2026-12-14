
{
	// Задание 1: Задать размеры (ширину 100px, высоту 100px) и черную границу (border 1px solid black) элементу #elem через свойство style.
	let elem = document.querySelector('#elem');
	elem.style.width = '100px';
	elem.style.height = '100px';
	elem.style.border = '1px solid black';
}

{
	// Задание 2: Установить красный цвет фона элементу #elem через свойство style.backgroundColor в camelCase.
	let elem = document.querySelector('#elem');
	elem.style.backgroundColor = 'red';
}

{
	// Задание 3: Установить свойство float для элемента #elem через свойство style.cssFloat в значение "right".
	let elem = document.querySelector('#elem');
	elem.style.cssFloat = 'right';
}

{
	// Задание 4: Управлять CSS-классом "colored" элемента #elem с помощью трех кнопок: добавить (add), удалить (remove) и переключить (toggle).
	let elem = document.querySelector('#elem');
	let btnAdd = document.querySelector('#btnAdd');
	let btnRemove = document.querySelector('#btnRemove');
	let btnToggle = document.querySelector('#btnToggle');
	btnAdd.addEventListener('click', () => elem.classList.add('colored'));
	btnRemove.addEventListener('click', () => elem.classList.remove('colored'));
	btnToggle.addEventListener('click', () => elem.classList.toggle('colored'));
}
