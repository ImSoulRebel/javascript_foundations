// Funciones en JS
function welcome(name) {
    return `Hola, ${name}`;
}

// De esta manera no podemos sobreescribir la función
const bestWayWelcome = function (name) {
    return `Hola, ${name}`;
};

// Funcion de flecha 
const lambdaWelcome = (name) => {
    return `Hola, ${name}`;
};

const lambdaWelcome2 = (name) => `Hola, ${name}`;

const lambdaObject = (name) => ({
    uid: 'ABC12345',
    name: name,
});


console.log(welcome("Goku"));
console.log(bestWayWelcome("Vegeta"));
console.log(lambdaWelcome("Piccolo"));
console.log(lambdaWelcome2("Freezer"));
console.log(lambdaObject("Cell"));