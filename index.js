// Задача 1. Счётчик лайков
// В HTML есть кнопка-сердечко и счётчик:

// <button id="likeBtn">❤️</button>
// <span id="likeCount">0</span>
// Задание:
// При каждом клике на кнопку число внутри <span> должно увеличиваться на 1.
// Что использовать: addEventListener, переменная-счётчик, textContent.

const button = document.getElementById('likeBtn');
const like = document.getElementById('likeCount');
let textContent = 0;

button.addEventListener('click', function() {
 textContent++;
 like.textContent = textContent;
})

 
