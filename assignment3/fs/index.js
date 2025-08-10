const fs = require('fs');
const fetch = require('node-fetch');

fs.writeFileSync('assignment.txt', 'This is an assignment file.');
fs.writeFile('assignment.txt', 'This is an assignment file.', (err) => {
  if (err) throw err;
  console.log('File written asynchronously.');
});

const dataSync = fs.readFileSync('assignment.txt', 'utf8');
console.log('Sync Read:', dataSync);

fs.readFile('assignment.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log('Async Read:', data);
});

const dateTime = new Date().toString();
fs.appendFile('assignment.txt', `\n${dateTime}`, (err) => {
  if (err) throw err;
  console.log('Appended.');
});

fs.copyFile('assignment.txt', 'copy_assignment.txt', (err) => {
  if (err) throw err;
  console.log('File copied.');

  fs.unlink('copy_assignment.txt', (err) => {
    if (err) throw err;
    console.log('Deleted.');
  });
});

function calculate(a, b, callback) {
  return callback(a, b);
}
const addition = calculate(10, 5, (x, y) => x + y);
console.log(addition);

const multiply = calculate(10, 5, (x, y) => x * y);
console.log(multiply);

function toUpperCase(str, callback) {
  return callback(str);
}
const upper = toUpperCase("hello world", s => s.toUpperCase());
console.log('Uppercase:', upper);

function isEven(num) {
  return new Promise((resolve, reject) => {
    if (num % 2 === 0) resolve("Even number.");
    else reject("Odd number.");
  });
}
isEven(4).then(console.log).catch(console.error);
isEven(7).then(console.log).catch(console.error);

async function fetchPosts() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await res.json();
    console.log('\nFirst 5 post titles:');
    posts.slice(0, 5).forEach(post => console.log('-', post.title));
  } catch (err) {
    console.error('API Fetch Error:', err);
  }
}
fetchPosts();