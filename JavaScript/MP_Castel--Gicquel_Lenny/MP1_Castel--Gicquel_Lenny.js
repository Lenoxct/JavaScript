var var_a_fusionner = "Que faut-il dire ? ";
var paragraphe = document.getElementById("paragraphe"); 
affichage = paragraphe.innerText; // Le texte est : Bonjour à tous
var fusion = var_a_fusionner + affichage;

console.log(fusion);

//Afficher fusion dans le HTML
paragraphe.innerHTML = fusion;

