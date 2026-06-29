// Задача 2. Смена класса
// Цель: Добавить и удалить класс у элемента.

// В HTML есть <p class="text">Какой-то текст</p>.

// Найдите этот параграф.

// Добавьте ему класс "highlight".

// Удалите у него класс "text".

const newClass = document.querySelector(".text");
newClass.classList.add('highlight');
newClass.classList.remove('text');


