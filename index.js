// Задача 4. Удаление элементов
// Цель: Найти и удалить элемент.

// В HTML есть:

// html
// <div id="wrapper">
//     <p>Оставить</p>
//     <p id="removeMe">Удалить меня</p>
//     <p>Оставить</p>
// </div>
// Найдите элемент с id="removeMe" и удалите его из DOM.

const removeMe = document.getElementById('removeMe');

removeMe.remove('removeMe');
