const nom = "gervais";
console.log(nom); 
let age = 18;
console.log(age);

if (age < 13) {
    console.log("Accès interdit aux moins de 13 ans");
} else if (age < 18) {
    console.log("Vous pouvez accéder à la section ado");
} else {
    console.log("Bienvenue dans l'espace adulte");
}

for (let i = 1; i <= 10; i++) {
    let resultat = 7 * i;
    console.log(`7 x ${i} = ${resultat}`);
}

function saluer(nom) {
    console.log("bonjour," + nom + "!"+"Comment vas-tu ?");

}