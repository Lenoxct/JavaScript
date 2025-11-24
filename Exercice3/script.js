// NE JOUEZ PAS TROP VITE, LE JEU RISQUE DE NE PAS BIEN FONCTIONNER


//Fonction pour retourner les cartes
var tableau_cartes_retournees = [];
var audio = new Audio("ding.mp3");
var success = new Audio("success.mp3");
var a_gagne = 0;
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

function changement_image(id){
    var image_a_changer = document.getElementById(id); //On va attribuer la balise avec l'id "id", passé en paramètre de la fonction.
    var recuperation_numero_image = image_a_changer.id.split("_")[0]; //On récupère l'id, puis on récupére seulement le début, par exemple : Premiere. Si j'ai mis [0] c'est parce que le .split renvoie un tableau, et le premier élément de ce tableau est le mot que je cherche à garder.

    image_a_changer.setAttribute("src", recuperation_numero_image+"_image.png"); //changement d'image, en concaténant "recuperation_numero_image", à "_image.png"
    var image_retournee = recuperation_numero_image+"_image.png";
    tableau_cartes_retournees.push(image_retournee);
    tableau_cartes_retournees.push(id);    
    test_cartes();
}


//Fonction pour remettre les cartes au dos
async function changement_image_dos(tableau_cartes_retournees){
    await sleep(1000);
    while (tableau_cartes_retournees.length != 0){
        if (tableau_cartes_retournees[1].search("bis") == true){
            var image_a_changer = document.getElementById(tableau_cartes_retournees[1]);
            
            image_a_changer.setAttribute("src", "image_dos_carte.png"); //changement d'image, en concaténant "recuperation_numero_image", à "_image.png"
        }
        else{
            var image_a_changer = document.getElementById(tableau_cartes_retournees[1]);
            image_a_changer.setAttribute("src", "image_dos_carte.png"); //changement d'image, en concaténant "recuperation_numero_image", à "_image.png"
        }
        tableau_cartes_retournees.shift(0);
        tableau_cartes_retournees.shift(1);
    }
    
}

 async function test_cartes(){
    if (tableau_cartes_retournees.length < 3){
        return;
    }
    else if (tableau_cartes_retournees[0] != tableau_cartes_retournees[2]){
        changement_image_dos(tableau_cartes_retournees);
    }
    else if (tableau_cartes_retournees[1] != tableau_cartes_retournees[3]){
        tableau_cartes_retournees = [];
        audio.play();
        a_gagne += 1;
        if (a_gagne == 6){
            success.play();
            await sleep(100);
            alert("Vous avez gagné ! Bravo !");
        }
    }
    else{
        tableau_cartes_retournees.pop();
        tableau_cartes_retournees.pop();
    }

}