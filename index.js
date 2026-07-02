// Задача 2. Подсветка параграфа
// В HTML есть параграф и кнопка:

// <p id="text">Я важный текст</p>
// <button id="highlightBtn">Подсветить</button>
// 
// Задание:
// При клике на кнопку параграф должен получать класс highlight (фон становится жёлтым).
// При повторном клике класс должен убираться.
// Кнопка туда-сюда переключает подсветку.

const textEl = document.getElementById("text");
const btnEl = document.getElementById("highlightBtn");

btnEl.addEventListener('click', function(){
    if (textEl.classList.contains("highlight")){
        textEl.classList.remove("highlight");
      
    } else {
         textEl.classList.add("highlight");
    } 
});

