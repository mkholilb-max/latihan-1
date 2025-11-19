function sapa(nama) {
    const sambut = "Halo," + " " + nama;
    return sambut;
}; 
console.log (sapa("kalian"));

for (let i = 1; i <= 5; i++) {
    let baris = "";
    for (let a = 1; a <= i; a++) {
    baris += a;
    }
    console.log(baris);
}

function genap(angka) {
    if (angka % 2 === 0) {
        console.log("Genap")
    }else{
        console.log("Ganjil")
    }
}
console.log(genap(2))
console.log(genap(1))

