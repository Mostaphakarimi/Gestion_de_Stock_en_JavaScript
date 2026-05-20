const prompt = require('prompt-sync')({ sigint: true });

var list = [];

function ajouter() {

    var id = Number(prompt("donner ID : "));
    var nom = prompt("donner nom produit : ");
    var prix = Number(prompt("donner prix : "));
    var quantite = Number(prompt("donner quantite : "));

    var produit = {
        id: id,
        nom: nom,
        prix: prix,
        quantite: quantite
    };

    list.push(produit);

    console.log("Produit ajoute !");
}

function afficher() {

    if (list.length === 0) {
        console.log("Aucun produit");
    } else {

        for (var i = 0; i < list.length; i++) {

            console.log("ID :", list[i].id);
            console.log("Nom :", list[i].nom);
            console.log("Prix :", list[i].prix);
            console.log("Quantite :", list[i].quantite);
            console.log("----------------");
        }
    }
}

function modifier() {

    var idRecherche = Number(prompt("Entrer ID pour modifier : "));

    for (var i = 0; i < list.length; i++) {

        if (list[i].id === idRecherche) {

            list[i].nom = prompt("Nouveau nom : ");
            list[i].prix = Number(prompt("Nouveau prix : "));
            list[i].quantite = Number(prompt("Nouvelle quantite : "));

            console.log("Produit modifie !");
            return;
        }
    }

    console.log("Produit introuvable");
}

function rechercher() {

    var idRecherche = Number(prompt("Entrer ID : "));

    for (var i = 0; i < list.length; i++) {

        if (list[i].id === idRecherche) {

            console.log(list[i]);
            return;
        }
    }

    console.log("Produit non trouve");
}

function supprimer() {

    var idSupprimer = Number(prompt("Entrer ID pour supprimer : "));

    for (var i = 0; i < list.length; i++) {

        if (list[i].id === idSupprimer) {

            list.splice(i, 1);

            console.log("Produit supprime !");
            return;
        }
    }

    console.log("Produit introuvable");
}

while (true) {

    var choix = prompt(
        "1-Ajouter 2-Afficher 3-Modifier 4-Supprimer 5-Rechercher 6-Quitter : "
    );

    switch (choix) {

        case "1":
            ajouter();
            break;

        case "2":
            afficher();
            break;

        case "3":
            modifier();
            break;

        case "4":
            supprimer();
            break;

        case "5":
            rechercher();
            break;

        case "6":
            console.log("Au revoir");
            process.exit();

        default:
            console.log("Choix invalide");
    }
}