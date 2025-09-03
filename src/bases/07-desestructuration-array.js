const sayayins = ["Goku", "Vegeta", "Trunks"];
const [, , p3] = sayayins;
console.log(p3);

const returnSayayin = () => {
    return ["Goten", 123];
}

const [sayayin, power] = returnSayayin();
console.log(sayayin, power);

const sayayinState = (value) => {
    return [value, () => { console.log('Hello World') }];
}

const [name, setConquer] = sayayinState("Broli");
console.log(name);
setConquer();

