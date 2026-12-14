
{
	// Задание 1: При потере фокуса многострочным полем textarea записать введенный в него текст в абзац p.
	let textarea = document.querySelector('textarea');
	let p = document.querySelector('p');
	textarea.addEventListener('blur', function() {
		p.textContent = this.value;
	});
}

{
	// Задание 2: Управлять блокировкой инпута #inp: заблокировать (disabled = true), разблокировать (disabled = false) и проверить состояние.
	let input = document.querySelector('#inp');
	let btn1 = document.querySelector('#btn1');
	let btn2 = document.querySelector('#btn2');
	let btnCheck = document.querySelector('#btnCheck');
	btn1.addEventListener('click', () => { input.disabled = true; });
	btn2.addEventListener('click', () => { input.disabled = false; });
	btnCheck.addEventListener('click', () => { console.log(input.disabled); });
}
 
{
	// Задание 3: Управлять состоянием чекбокса кнопками (checked = true/false) и выводить статус ("отмечен" / "не отмечен") в абзац #p.
	let checkbox = document.querySelector('#ch');
	let btn1 = document.querySelector('#btn1');
	let btn2 = document.querySelector('#btn2');
	let btnCheck = document.querySelector('#btnCheck');
	let p = document.querySelector('#p');
	btn1.addEventListener('click', () => { checkbox.checked = true; });
	btn2.addEventListener('click', () => { checkbox.checked = false; });
	btnCheck.addEventListener('click', () => {
		p.textContent = checkbox.checked ? 'отмечен' : 'не отмечен';
	});
}

{
	// Задание 4: Переключать состояние чекбокса на противоположное (!checkbox.checked) по клику на кнопку #btn.
	let checkbox = document.querySelector('#ch');
	let btn = document.querySelector('#btn');
	btn.addEventListener('click', () => {
		checkbox.checked = !checkbox.checked;
	});
}

{
	// Задание 5: По клику на кнопку #btn найти отмеченную радиокнопку (radio.checked) из группы и вывести ее value в абзац #p.
	let radios = document.querySelectorAll('input[type="radio"]');
	let btn = document.querySelector('#btn');
	let p = document.querySelector('#p');
	btn.addEventListener('click', () => {
		for (let radio of radios) {
			if (radio.checked) {
				p.textContent = radio.value;
				break;
			}
		}
	});
}

{
	// Задание 6: По событию change у текстового инпута выводить его новое значение в абзац p.
	let input = document.querySelector('#inp');
	let p = document.querySelector('#p');
	input.addEventListener('change', function() {
		p.textContent = this.value;
	});
}

{
	// Задание 7: По событию change у чекбокса выводить его текущее состояние (true или false) в консоль.
	let checkbox = document.querySelector('#ch');
	checkbox.addEventListener('change', function() {
		console.log(this.checked);
	});
}

{
	// Задание 8: По событию change валидировать длину текста инпута: если меньше 5 символов — зеленая рамка, иначе — красная.
	let input = document.querySelector('#inp');
	input.addEventListener('change', function() {
		if (this.value.length < 5) {
			this.style.border = '2px solid green';
		} else {
			this.style.border = '2px solid red';
		}
	});
}

{
	// Задание 9: По событию input отслеживать ввод символов в реальном времени и вывести сообщение при достижении 5 символов.
	let input = document.querySelector('#inp');
	input.addEventListener('input', function() {
		if (this.value.length >= 5) {
			console.log('достигнуто 5 символов');
		}
	});
}

{
	// Задание 10: По событию input выводить в абзац число оставшихся символов до лимита в 5 или величину превышения лимита.
	let input = document.querySelector('#inp');
	let p = document.querySelector('#p');
	input.addEventListener('input', function() {
		let left = 5 - this.value.length;
		if (left >= 0) {
			p.textContent = `осталось ${left}`;
		} else {
			p.textContent = `превышено на ${Math.abs(left)}`;
		}
	});
}

{
	// Задание 11: По событию input автоматически переводить фокус на следующий инпут #inp2, когда в #inp1 введено 2 символа.
	let inp1 = document.querySelector('#inp1');
	let inp2 = document.querySelector('#inp2');
	inp1.addEventListener('input', function() {
		if (this.value.length === 2) {
			inp2.focus();
		}
	});
}
