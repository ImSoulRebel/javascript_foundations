
// const array = new Array(100);

const array = [1, 2, 3, 4,];

// El [.push] modifica el espacio original del objeto array
let referencedArray = array;
referencedArray.push(5);
// Manera correcta 
let clonedArray = [...array, 5];
// Nuevo espacio en referencia 
const mappedArray = array.map(function (number) {
    return number * 2;
});

console.log(array);
console.log(referencedArray);
console.log(clonedArray);
console.log(mappedArray);