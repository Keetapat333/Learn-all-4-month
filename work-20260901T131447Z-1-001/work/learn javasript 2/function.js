function calculateVat(money, vat) {
    return (money * vat) / 100;
}

const totalvat = calculateVat(1200, 7);
console.log(totalvat);

const vatt = calculateVat(1000, 10);
console.log(vatt);