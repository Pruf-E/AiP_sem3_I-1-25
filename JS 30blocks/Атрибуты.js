
{
	// Задание 1: Получить значения атрибутов "value" и "class" у элемента #elem с помощью getAttribute и вывести их в консоль.
	let elem = document.querySelector('#elem');
	console.log(elem.getAttribute('value'));
	console.log(elem.getAttribute('class'));
}

{
	// Задание 2: Установить новые значения атрибутам "value" и "class" у элемента #elem с помощью setAttribute.
	let elem = document.querySelector('#elem');
	elem.setAttribute('value', 'text');
	elem.setAttribute('class', 'valid');
}

{
	// Задание 3: Удалить атрибут "value" у элемента #elem с помощью removeAttribute.
	let elem = document.querySelector('#elem');
	elem.removeAttribute('value');
}

{
	// Задание 4: Проверить наличие атрибута "value" у элемента #elem с помощью hasAttribute и вывести результат в консоль.
	let elem = document.querySelector('#elem');
	console.log(elem.hasAttribute('value'));
}

{
	// Задание 5: По клику на элемент #elem добавить к его тексту значение data-атрибута data-text через dataset.text.
	let elem = document.querySelector('#elem');
	elem.addEventListener('click', function() {
		this.textContent += this.dataset.text;
	});
}

{
	// Задание 6: Привязать обработчик клика ко всем div: по клику дописывать в конец текста блока значение из dataset.num.
	let divs = document.querySelectorAll('div');
	divs.forEach(div => {
		div.addEventListener('click', function() {
			this.textContent += this.dataset.num;
		});
	});
}

{
	// Задание 7: Реализовать счетчик кликов по кнопке #btn с сохранением и инкрементом значения в data-атрибуте data-count.
	let button = document.querySelector('#btn');
	button.addEventListener('click', function() {
		this.dataset.count = Number(this.dataset.count || 0) + 1;
	});
}

{
	// Задание 8: При потере фокуса инпутом проверить, совпадает ли длина введенного текста с data-length; если нет — вывести сообщение.
	let input = document.querySelector('#inp');
	input.addEventListener('blur', function() {
		if (this.value.length !== Number(this.dataset.length)) {
			console.log('не совпадает');
		}
	});
}

{
	// Задание 9: При потере фокуса инпутом проверить, попадает ли длина текста в диапазон между data-min и data-max.
	let input = document.querySelector('#inp');
	input.addEventListener('blur', function() {
		let len = this.value.length;
		let min = Number(this.dataset.min);
		let max = Number(this.dataset.max);
		if (len < min || len > max) {
			console.log('ошибка длины');
		}
	});
}

{
	// Задание 10: Получить значение data-атрибута из нескольких слов data-product-price через camelCase (dataset.productPrice).
	let elem = document.querySelector('#elem');
	console.log(elem.dataset.productPrice);
}

{
	// Задание 11: Получить количество CSS-классов элемента через classList.length и перебрать все классы в цикле for-of.
	let elem = document.querySelector('#elem');
	let length = elem.classList.length;
	let classes = elem.classList;
	for (let c of classes) {
		console.log(c);
	}
}

{
	// Задание 12: Добавить CSS-класс "xxx" элементу #elem с помощью метода classList.add.
	let elem = document.querySelector('#elem');
	elem.classList.add('xxx');
}

{
	// Задание 13: Удалить сразу несколько CSS-классов ("www", "zzz") у элемента #elem с помощью classList.remove.
	let elem = document.querySelector('#elem');
	elem.classList.remove('www', 'zzz');
}

{
	// Задание 14: Проверить наличие CSS-класса "ggg" у элемента #elem с помощью classList.contains и вывести true или false.
	let elem = document.querySelector('#elem');
	console.log(elem.classList.contains('ggg'));
}

{
	// Задание 15: Переключить наличие CSS-класса "www" у элемента #elem с помощью метода classList.toggle.
	let elem = document.querySelector('#elem');
	elem.classList.toggle('www');
}
