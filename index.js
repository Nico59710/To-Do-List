// ligne a mettre dans chjaques fichiers JS au début
//cette ligne permet de verifier que mes éléments DOM soient bien chargés

document.addEventListener("DOMContentLoaded", function () {
    //récupération d'un element DOM(HTML) par son ID 
    const addTask = document.getElementById("add-task");
    const libelleTask = document.getElementById("libelle-task")
    const tasks = document.getElementById("tasks")

    //met le curseur de l'utilisateur automatiquement dans l'input à son arrivé sur la page 
    libelleTask.focus()

    //Ecoute de l'evenement d'envoie sur ma variable addTask qui contient mon formulaire
    //e => récupère l'evenement qui se produit 
    addTask.addEventListener("submit", function (e) {
        //Bloque le rafraichissmeent de la page 
        e.preventDefault();

        //libelleTask.value => input.value pour recuperer la valeur d'un input HTML
        console.log(libelleTask.value);

        //document.creatElement(balise) qui crée l'element HTML en JS 
        //ici création de <li></li>
        let li = document.createElement("li");

        //création d'une div pour la checkbox et la corbeille.
        let div = document.createElement("div");

        //création de la checkbox
        let checkbox = document.createElement("input")
        checkbox.type = "checkbox"

        //ecouter un changement de valeur sur ma checkbox 
        checkbox.addEventListener("change", function () {
            if (checkbox.checked == true) {
                //Ici on ajoute la classe finished à mon <li>
                li.className = "finished"
            } else {
                //ici on supprime la class finished de mon <li>
                li.className = ""
            }
        })
        //<i class="fa-thin fa-trash-can" style="color: #ea0606;"></i>
        let deleteIcon = document.createElement("i");
        deleteIcon.classList.add("fa-solid")
        deleteIcon.classList.add("fa-trash-can")
        deleteIcon.style.color = "#ea0606";

        //ecoute de l'evenement "click" sur mon element deletIcon
        deleteIcon.addEventListener("click", function () {
            //Supprime le <li> de mon HTML avec la fonction remove
            li.remove();
        })

        //le inner text vient mettre du texte entre les chevrons <li> ICI </li>
        li.innerText = libelleTask.value

        //ajout de la checkbox à ma <div>
        div.appendChild(checkbox);

        //Ajout de l'icon trash à ma <div>
        div.appendChild(deleteIcon);

        //ajoute la <div> qui comprend checkbox et deletIcon à mon <li>
        li.appendChild(div);

        //à partir d'ici, mon <li> est crée mais n'est pas ajouté à mon HTML.
        //Donc je vais ajouter ce <li> à mon <ul> grace à la fonction appendChild():
        //appendChild => je lui ajoute comme enfant le <li> que je viens de créer entre perenthese 
        tasks.appendChild(li)

        //remet l'input à une valeur vide 
        libelleTask.value = ""
    })
})