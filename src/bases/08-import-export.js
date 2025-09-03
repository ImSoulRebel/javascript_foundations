import heroes, { owners } from './data/heroes';

// defautlExport
// import heroes from './bases/data/heroes';

console.log(owners);


export const getHeroesByID = (id) => heroes.find((heroe) => heroe.id === id);
console.log(getHeroesByID(2));

export const getHeroesByOwner = (owner) => heroes.filter((heroe) => heroe.owner === owner);
console.log(getHeroesByOwner('DC'));
