const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const secretNumber = Math.floor(Math.random() * 101);
console.log('Загадано число в диапазоне от 0 до 100');

rl.on('line', (input) => {
  const guess = parseInt(input, 10);
  
  if (isNaN(guess)) {
    console.log('Пожалуйста, введите корректное число');
    return;
  }
  
  if (guess < secretNumber) {
    console.log('Больше');
  } else if (guess > secretNumber) {
    console.log('Меньше');
  } else {
    console.log(`Отгадано число ${secretNumber}`);
    rl.close();
  }
});
