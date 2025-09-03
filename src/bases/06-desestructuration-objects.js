//Desestructuracion 
// Asignación desestrucutrante 
// https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment

const person = {
    name: 'Tony',
    age: 45,
    alterEgo: 'IronMan',
    latlng: {
        lat: 14.12332,
        lng: -12.34234,
    }
}

const { name, age } = person;
const { alterEgo: heroe } = person;

console.log(name);
console.log(age);
console.log(heroe);

const returnPerson = ({ name, age, alterEgo, friend = 'DefaultValue', latlng: { lat, lng } }) => {
    console.log(name, age, alterEgo
        , friend, lat, lng);
}

returnPerson(person);
