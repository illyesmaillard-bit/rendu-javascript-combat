const combattant1 = {
  nom: "AlexandusMaximus",
  pv: 160,
  attaque: 15,
  precision: 0.6,
};

const combattant2 = {
  nom: "Olympus",
  pv: 180,
  attaque: 27,
  precision: 0.3,
};

function verifierPrecision(combattant) {
  return Math.random() < combattant.precision;
}

function attaquer(attaquant, defenseur) {
  if (verifierPrecision(attaquant)) {
    defenseur.pv -= attaquant.attaque;
    console.log(`${attaquant.nom} touche ${defenseur.nom} (-${attaquant.attaque} PV)`);
  } else {
    console.log(`${attaquant.nom} rate son attaque`);
  }
}

let tour = 1;
console.log(" Début du combat !");

while (combattant1.pv > 0 && combattant2.pv > 0) {
  console.log(`--- Tour ${tour} ---`);

  attaquer(combattant1, combattant2);
  console.log(`${combattant2.nom} : ${combattant2.pv} PV`);

  if (combattant2.pv <= 0) break;

  attaquer(combattant2, combattant1);
  console.log(`${combattant1.nom} : ${combattant1.pv} PV`);

  tour++;
}

if (combattant1.pv > 0) {
  console.log(` ${combattant1.nom} gagne le combat !`);
} else {
  console.log(` ${combattant2.nom} gagne le combat !`);
}


