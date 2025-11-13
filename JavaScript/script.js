function nbr_mystere(){
    var nbr_a_deviner = Math.floor(Math.random() * 100);
    console.log(nbr_a_deviner);
    do{
        var nbr_entre = parseInt(prompt("Devinez le nombre : "));
        if (nbr_entre > nbr_a_deviner){
            alert("C'est plus petit !");
            continue;
        }
        else if (nbr_entre < nbr_a_deviner){
            alert("C'est plus grand !");
            continue;
        }
    }while (nbr_entre != nbr_a_deviner);
    alert("Vous avez trouvé ! Le nombre était bien : "+ nbr_a_deviner);
    return;
}

nbr_mystere();
