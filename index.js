

// const date = new Date();
// console.log(date);

// const birthDate = new Date(2026, 11, 18);
// console.log(`Мой день рождения в этом году: ${birthDate.getDate()}.${birthDate.getMonth()+1}.${birthDate.getFullYear()}`);

// const today = new Date();
// const newYear = new Date(2027, 0 , 1);
// let diff = newYear - today;
// let dateLeft = Math.ceil(diff/(1000*60*60*24));
// console.log(`До нового года осталось: ${dateLeft} дней`);

// let days = ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"];
// let dayName = days[today.getDay()];
// console.log(`Сегодня: ${dayName}`);


// let today = new Date();
// let weekAgo = new Date(today - 7 * 24 * 60 * 60 * 1000);
// let day = weekAgo.getDate();
// let month = weekAgo.getMonth() + 1;
// let year = weekAgo.getFullYear();

// console.log(`${day}.${month}.${year}`);

// let today = new Date();
// let weekAgo = new Date(today - 7 * 24 * 60 * 60 * 1000);

// let day = weekAgo.getDate();
// let month = weekAgo.getMonth() + 1;
// let year = weekAgo.getFullYear();

// console.log(`${day}.${month}.${year}`);

// Задача 1. «Сколько мне дней?»
// Создай дату своего рождения (любую). Посчитай, сколько всего дней ты прожил(а) с момента рождения до сегодняшнего дня.
let birthDate =  new Date(1999 , 11 , 18);
let today = new Date();
let ageNow = today.getTime() - birthDate.getTime();
let days = Math.floor(ageNow / (24 * 60 * 60 * 1000));
console.log("Я прожила " + days + " дней");


