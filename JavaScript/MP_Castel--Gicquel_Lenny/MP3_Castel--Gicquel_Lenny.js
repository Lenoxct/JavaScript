function pourboire(montant_commande, pourcentage_pourboire, condition){
    if (condition){
        return ("La commande est de : "+montant_commande+" euros.\nLe pourboire est de : "+ 0.1 * montant_commande +" euros.");
    }
    else{
        return ("Le pourboire est de : "+ 0.1 * montant_commande +" euros.");
    }
}

console.log(pourboire(100, 10, true));