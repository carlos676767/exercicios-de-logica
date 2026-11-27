function mxdiflg(a1, a2) {

    return a1.length === 0 || a2.length === 0 ? -1 : (() => {
        let max = 0;

        for (let x of a1) {

            for (let y of a2) {

                let diff = Math.abs(x.length - y.length);

                diff > max ? max = diff : null;
            }
        }

        return max;
    })();
}

const a1 = ["hoqq", "bbllkw"];
const a2 = ["cccooommaaqqoxii", "gggqaffhhh"];

console.log(mxdiflg(a1, a2));