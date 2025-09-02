// สร้างตัวแปร Variable
const myName = 'Keetapat';
let height = 175;
let isMale = false;
let city = null;
let bugNumber = 10n;

console.log(myName, height, isMale, city, bugNumber);

// สร้างobject สร้างด้วย{}
const person = {
    name: 'keetapat',
    height: 175,
    city: 'Bangkok',
};

console.log(person);

// ตึงค่าของ object มาอย่างใดอย่างหนึ่ง
console.log(person.name);

// เปลี่ยนค่าหรือเพิ่มค่าใหม่ใน object
person.name = 'thongin';
// add
person.weight = 40;

console.log(person);




// สร้างarray สร้างด้วย[]
const number = [5, 10, 15, 20, 25];
console.log(number)

// ตึงค่าของ array มาอย่างใดอย่างหนึ่ง
console.log(number[2]);
// เพิ่มค่าตัวหลังในกับarray ด้วย.push
number.push(30);
console.log(number);
// ลบค่าด้านหลัง .pop
number.pop();
console.log(number);
// เพิ่มค่าด้านหน้า .unshift
number.unshift(1);
console.log(number);
// ลบค่าด้านหน้า .shift
number.shift();
console.log(number);
