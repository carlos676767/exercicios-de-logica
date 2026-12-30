var greet = function (name) {

    if (name === name.toUpperCase()) {
        return `Hello ${name[0] + name.slice(1).toLowerCase()}!`;
    }

    if (name[0] === name[0].toUpperCase()) {
        return `Hello ${name[0] + name.slice(1).toLowerCase()}!`;
    }

    return `Hello ${name[0].toUpperCase() + name.slice(1).toLowerCase()}!`;




};