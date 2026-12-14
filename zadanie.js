let n = Number(prompt("Podaj liczbę n:"));
let bin = "";

if (n === 0) {
    bin = "0";
} else {
    while (n > 0) {
        const a = n % 2;
        n = Math.floor(n / 2);
        bin = a.toString() + bin;
    }
}

alert("Wynik binarny: " + bin);