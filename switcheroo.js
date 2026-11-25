function switcheroo(x) {

    return x.split(``).map((ac) => {

        return ac == 'a' ? 'b' : ac == 'b' ? 'a' : 'c';
    }).join(``)
}


console.log(switcheroo('aabacbaa'));