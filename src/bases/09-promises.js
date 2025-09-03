import { getHeroesByID } from "./bases/08-import-export"

const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        const heroe = getHeroesByID(2);
        resolve(heroe);
        reject('No se pudo encontrar el heroe');
    }, 2000);
});

promise.then((heroe) => {
    console.log('heroe', heroe);
}).catch(err => console.warn(err));

const getHeroeByIdAsync = (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const heroe = getHeroesByID(id);
            if (heroe) {
                resolve(heroe);
            } else {
                reject('No se pudo encontrar el heroe');
            }
        }, 2000);
    });
}
getHeroeByIdAsync(10).then(console.log).catch(console.warn);

