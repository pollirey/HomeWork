// Задача 3. Кнопка меняет сама себя
// В HTML есть кнопка:

// <button id="magicBtn">Не нажата</button>
// Задание:
// При клике на кнопку её текст меняется на «Нажата», а цвет фона становится зелёным.
// При повторном клике всё возвращается обратно: текст «Не нажата», цвет как был (серый по умолчанию).

// Что использовать: addEventListener, if/else, textContent, style.backgroundColor.

const button = document.getElementById('magicBtn');
button.classList.add('.color');
let textContent = "Не нажата";

button.addEventListener("click" , function() {
    if (button.classList.contains("color")){
        button.classList.remove("color");
        textContent = "Не нажата";
        button.textContent = textContent;
      
    } else {
         button.classList.add('color')
         textContent = "Нажата";
         button.textContent = textContent;
    } 
});
