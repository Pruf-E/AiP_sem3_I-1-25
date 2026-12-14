// ==============================================================================
// ТАЙМЕРЫ
// ==============================================================================

{
	// Задание 1: Запустить регулярный вывод строки "!" в консоль каждые 3 секунды с помощью setInterval.
	setInterval(function() {
		console.log('!');
	}, 3000);
}

{
	// Задание 2: Запустить таймер обратного отсчета от 100 с интервалом в 1 секунду и выводом текущего числа в консоль.
	let i = 100;
	setInterval(function() {
		console.log(i--);
	}, 1000);
}

{
	// Задание 3: Запустить таймер обратного отсчета от 10 до 0 каждую секунду и остановить его через clearInterval при i < 0.
	let i = 10;
	let timerId = setInterval(function() {
		console.log(i--);
		if (i < 0) {
			clearInterval(timerId);
		}
	}, 1000);
}

{
	// Задание 4: Запустить обратный отсчет от 100 каждую секунду по клику на кнопку «Старт» (#start).
	let startBtn = document.querySelector('#start');
	let timerId;
	startBtn.addEventListener('click', function() {
		let i = 100;
		timerId = setInterval(function() {
			console.log(i--);
		}, 1000);
	});
}

{
	// Задание 5: Управлять таймером кнопками «Старт» и «Стоп»: запускать отсчет с блокировкой кнопки старта и останавливать по кнопке стоп с разблокировкой.
	let startBtn = document.querySelector('#start');
	let stopBtn = document.querySelector('#stop');
	let timerId;
	startBtn.addEventListener('click', function() {
		let i = 100;
		timerId = setInterval(function() {
			console.log(i--);
		}, 1000);
		this.disabled = true;
	});
	stopBtn.addEventListener('click', function() {
		clearInterval(timerId);
		startBtn.disabled = false;
	});
}

{
	// Задание 6: Реализовать таймер-счетчик: каждую секунду увеличивать число в абзаце p на 1 с помощью setInterval.
	let p = document.querySelector('p');
	let timerId = setInterval(function() {
		p.textContent = Number(p.textContent) + 1;
	}, 1000);
}

{
	// Задание 7: Реализовать таймер обратного отсчета в абзаце p: каждую секунду уменьшать число на 1 и остановить таймер при достижении 0.
	let p = document.querySelector('p');
	let timerId = setInterval(function() {
		p.textContent = Number(p.textContent) - 1;
		if (Number(p.textContent) <= 0) {
			clearInterval(timerId);
		}
	}, 1000);
}

{
	// Задание 8: Реализовать таймер обратного отсчета в значении инпута input.value с остановкой таймера при значении <= 0.
	let input = document.querySelector('input');
	let timerId = setInterval(function() {
		input.value = Number(input.value) - 1;
		if (Number(input.value) <= 0) {
			clearInterval(timerId);
		}
	}, 1000);
}

{
	// Задание 9: По клику на элемент #elem запустить ежесекундное увеличение значения инпута, сохранив контекст this через переменную self.
	let elem = document.querySelector('#elem');
	elem.addEventListener('click', function() {
		let self = this;
		setInterval(function() {
			self.value = Number(self.value) + 1;
		}, 1000);
	});
}

{
	// Задание 10: Запустить отложенный вывод сообщения в консоль через 10 секунд с помощью setTimeout.
	setTimeout(function() {
		console.log('прошло 10 секунд');
	}, 10000);
}

{
	// Задание 11: Реализовать периодический бесконечный счетчик с помощью рекурсивного вызова setTimeout каждую секунду.
	let i = 0;
	function timer() {
		setTimeout(function() {
			console.log(i++);
			timer();
		}, 1000);
	}
	timer();
}
