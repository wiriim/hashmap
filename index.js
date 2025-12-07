import { HashMap } from "./HashMap.js";

const hashMap = new HashMap();

hashMap.set('apple', 'red');
hashMap.set('banana', 'yellow');
hashMap.set('carrot', 'orange');
hashMap.set('dog', 'brown');
hashMap.set('elephant', 'gray');
hashMap.set('frog', 'green');
hashMap.set('grape', 'purple');
hashMap.set('hat', 'black');
hashMap.set('ice cream', 'white');
hashMap.set('jacket', 'blue');
hashMap.set('kite', 'pink');
hashMap.set('lion', 'golden');

console.log("Capacity: " + hashMap.capacity);
console.log("Length: " + hashMap.length());
console.log(hashMap.entries());

console.log('inserting... & updating... & removing...');
hashMap.set('moon', 'silver');
hashMap.set('kite', 'PINK');
hashMap.set('lion', 'GOLDEN');
// console.log(hashMap.remove('lion'));
console.log("Capacity: " + hashMap.capacity);
console.log("Length: " + hashMap.length());
console.log(hashMap.entries());
console.log(hashMap.has('lion'));
console.log(hashMap.has('horse'));
console.log(hashMap.keys());
console.log(hashMap.values());


console.log(hashMap.get('lion'));

console.log("clearing...");
hashMap.clear();
console.log(hashMap.entries());

