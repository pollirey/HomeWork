// Задача 3. Создание элементов
// Цель: Создать новые элементы и добавить их в DOM.

// В HTML есть пустой <div id="container"></div>.

// Создайте три новых параграфа (<p>).

// Каждому параграфу задайте текст: "Параграф 1", "Параграф 2", "Параграф 3".

// Добавьте все созданные параграфы внутрь container.


const container = document.getElementById('container');

const newParagraph = document.createElement('newParagraph');

newParagraph.innerHTML = 
`<p>Параграф 1</p> 
 <p>Параграф 2</p> 
 <p>Параграф 3</p>`;

 container.appendChild(newParagraph);
