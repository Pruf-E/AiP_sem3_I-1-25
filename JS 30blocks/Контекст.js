// ==============================================================================
// КОНТЕКСТ
// ==============================================================================

{
	// Задание 1: Сохранить контекст this во внешнюю переменную self, чтобы получить доступ к значению инпута во вложенной функции square.
	let elem = document.querySelector('#elem');
	elem.addEventListener('blur', function() {
		let self = this;
		function square() {
			return self.value * self.value;
		}
		console.log(square());
	});
}

{
	// Задание 2: Передать контекст this во вложенную функцию square в качестве явного аргумента param.
	let elem = document.querySelector('#elem');
	elem.addEventListener('blur', function() {
		function square(param) {
			return param.value * param.value;
		}
		console.log(square(this));
	});
}

{
	// Задание 3: Использовать стрелочную функцию для вложенной функции square, чтобы автоматически унаследовать внешний контекст this.
	let elem = document.querySelector('#elem');
	elem.addEventListener('blur', function() {
		let square = () => {
			return this.value * this.value;
		};
		console.log(square());
	});
}

{
	// Задание 4: Вызвать функцию func с принудительно установленным контекстом elem с помощью метода call.
	let elem = document.querySelector('#elem');
	function func() {
		console.log(this.value);
	}
	func.call(elem);
}

{
	// Задание 5: Вызвать функцию с привязкой контекста elem и передачей аргументов через запятую с помощью метода call.
	let elem = document.querySelector('#elem');
	function func(surname, name) {
		console.log(this.value + ', ' + name + ' ' + surname);
	}
	func.call(elem, 'Иванов', 'Иван');
}

{
	// Задание 6: Вызвать функцию с привязкой контекста elem и передачей аргументов в виде массива с помощью метода apply.
	let elem = document.querySelector('#elem');
	function func(surname, name) {
		console.log(this.value + ', ' + name + ' ' + surname);
	}
	func.apply(elem, ['Иванов', 'Иван']);
}

{
	// Задание 7: Привязать контекст элемента elem к функции с помощью метода bind и затем вызвать полученную функцию boundFunc.
	let elem = document.querySelector('#elem');
	function func(name, surname) {
		console.log(this.value + ', ' + name + ' ' + surname);
	}
	let boundFunc = func.bind(elem);
	boundFunc('Иван', 'Иванов');
}
