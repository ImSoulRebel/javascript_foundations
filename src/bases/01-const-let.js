
// Variables y Constantes


const name = 'Piwaka';
const surname = 'Waka';

let diceValue = 5;
diceValue = 4;
// La palabra reservada [var] no debe usarse
if (true) {
    // Scope variable
    const name = 'WakaPi';
    console.log(name);
}

console.log(name, surname, diceValue);