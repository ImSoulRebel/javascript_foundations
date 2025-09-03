
const person = {
    name: 'Tony',
    surName: 'Stark',
    age: 45,
    address: {
        city: 'New York',
        zip: 28300,
        lat: 14.3456,
        lng: 34.4567,
    },
};
// {} Para obtener el nombre del objeto en cosnola
console.log({ person });

console.table(person);

// Referencia al espacio ya creado para [person] en memoria modificando sus datos [No aceptado]
const referencedPerson = person;
// En su defecto usar  operador Spread [...] extra cada propiedad y las aplica al nuevo objeto
const clonedPerson = { ...person };

console.log(referencedPerson);
console.log(clonedPerson);