
const name = 'Peter';
const surName = 'Parker';

// const fullName = name + ' ' + surName;
const fullName = `${name} ${surName}`;

console.log(fullName);

function getWelcome(name) {
    return 'Hello ' + name;
}

console.log(`This is a template text: ${getWelcome(name)}`);