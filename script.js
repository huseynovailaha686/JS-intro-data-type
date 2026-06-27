const ad = "Aysel";
const telebedir = true;
const yas = 20;

console.log(ad);
console.log(telebedir);
console.log(yas);




console.log(typeof ad);        // "string"
console.log(typeof telebedir); // "boolean"
console.log(typeof yas);       // "number"




const a = 15;
const b = 4;

console.log(a + b); // Cəm: 19
console.log(a - b); // Fərq: 11
console.log(a * b); // Hasil: 60
console.log(a / b); // Bölmə: 3.75
console.log(a % b); // Qalıq: 3 (15-i 4-ə böləndə qalıq 3 qalır)




let say = 10;
console.log(say % 2); // Nəticə: 0 (çünki 10 cüt ədəddir)

let say2 = 11;
console.log(say2 % 2); // Nəticə: 1 (çünki 11 tək ədəddir)






const adadi = "Aysel";
const seher = "Bakı";

console.log(`Mənim adım ${ad}-dir və ${seher}da yaşayıram.`);






console.log("Mənim adım " + ad + "-dir və " + seher + "da yaşayıram.");






let x;
console.log(typeof x); // "undefined"

let y = null;
console.log(typeof y); // "object"