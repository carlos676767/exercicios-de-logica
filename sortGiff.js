function sortGiftCode(code) {
    const arr = []
    let nuevoAbecedario = ``

    for (let i = 0; i < 26; i++) {
        arr.push(String.fromCharCode(i + 97))
    }

    for (const letra of arr) {
        for (const caracter of code) {
            if (caracter === letra) {
                nuevoAbecedario += letra
            }
        }
    }

    return nuevoAbecedario
}

console.log(sortGiftCode("pqksuvy")) 
console.log(sortGiftCode("cba"))     


console.log(sortGiftCode("abcdef"));
