
{
	// Задание 1: Сравнить свойства узлов (lastChild, nextSibling, previousSibling) со свойствами элементов (lastElementChild, nextElementSibling, previousElementSibling).
	let elem = document.querySelector('#elem');
	console.log(elem.lastChild, elem.lastElementChild);
	console.log(elem.nextSibling, elem.nextElementSibling);
	console.log(elem.previousSibling, elem.previousElementSibling);
}

{
	// Задание 2: Перебрать все дочерние узлы (включая текстовые узлы и комментарии) элемента #elem через childNodes.
	let elem = document.querySelector('#elem');
	for (let node of elem.childNodes) {
		console.log(node);
	}
}

{
	// Задание 3: Вывести имя каждого дочернего узла элемента #elem в консоль с помощью свойства nodeName.
	let elem = document.querySelector('#elem');
	for (let node of elem.childNodes) {
		console.log(node.nodeName);
	}
}

{
	// Задание 4: Вывести числовой тип каждого дочернего узла элемента #elem в консоль с помощью свойства nodeType.
	let elem = document.querySelector('#elem');
	for (let node of elem.childNodes) {
		console.log(node.nodeType);
	}
}

{
	// Задание 5: Вывести текстовое содержимое (textContent) каждого дочернего узла элемента #elem в консоль.
	let elem = document.querySelector('#elem');
	for (let node of elem.childNodes) {
		console.log(node.textContent);
	}
}

{
	// Задание 6: Вывести текстовое содержимое только для текстовых узлов (nodeType === 3) и комментариев (nodeType === 8).
	let elem = document.querySelector('#elem');
	for (let node of elem.childNodes) {
		if (node.nodeType === 3 || node.nodeType === 8) {
			console.log(node.textContent);
		}
	}
}

{
	// Задание 7: Вывести текстовое содержимое только для текстовых узлов (nodeType === 3) элемента #elem.
	let elem = document.querySelector('#elem');
	for (let node of elem.childNodes) {
		if (node.nodeType === 3) {
			console.log(node.textContent);
		}
	}
}

{
	// Задание 8: Добавить числовой тип узла (nodeType) в конец текстового содержимого каждого дочернего узла элемента #elem.
	let elem = document.querySelector('#elem');
	for (let node of elem.childNodes) {
		node.textContent += node.nodeType;
	}
}
