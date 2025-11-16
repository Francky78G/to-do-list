
// on recupere les boutons
let btnAjouter = document.querySelector(".btnAjouter");
let champs = document.querySelector(".champs");
let list = document.querySelector(".list");
let btnClearAll = document.querySelector(".btnClearAll");
let taches = JSON.parse(localStorage.getItem("taches")) || [];



// pour chaque tache on fait
taches.forEach(tache => {

  let li = document.createElement("li")
  let btnSupprimer = document.createElement("button")

  li.textContent = tache
  btnSupprimer.textContent = "❌"

  li.appendChild(btnSupprimer)
  list.appendChild(li);
 


  
  btnSupprimer.addEventListener("click", ()=>{
    const index = taches.indexOf(tache)

    taches.splice(index,1)
    localStorage.setItem("taches", JSON.stringify(taches));
    list.removeChild(li)
  })

  
});


// quand on appuie sur ajouter
btnAjouter.addEventListener("click", (e)=>{
  e.preventDefault()

  //on recupere la valeur du champs
  let nouvelleTache = champs.value
  if (nouvelleTache === ""){
    return
  }

  // si tache existe deja on alerte l utilisateur
  if(taches.includes(nouvelleTache)){
    alert("Cette tache existe deja")
    return
  }

  // si 10 tache ou + on alerte
  if(taches.length >= 10){
    alert("Vous avez atteint la limite de 10 taches")
    return
  }

  // on ajoute des taches au tableau
  taches.push(nouvelleTache)

  // on sauvegarde les infos dans le tableau
  localStorage.setItem("taches", JSON.stringify(taches));

  // appel de la fonction
  ajouterTache(nouvelleTache);

})


// on supprime toutes les taches
btnClearAll.addEventListener("click", () => {
  // si vide on alerte l utilisateur
  if (taches.length === 0) {
    alert("La liste est déjà vide");
    champs.value = ""
    return;
  }
  // sinon on vide tout le tableau
  taches = [];
  localStorage.removeItem("taches");
  list.innerHTML = "";
});




// fonction ajouter Tache
function ajouterTache(tache) {
  let li = document.createElement("li")
  let btnSupprimer = document.createElement("button")

  li.textContent = tache
  btnSupprimer.textContent = "❌"

  li.appendChild(btnSupprimer);
  list.appendChild(li);

  champs.value = ""
  // on supprime une tache au clique
  btnSupprimer.addEventListener("click", ()=>{
    const index = taches.indexOf(tache)

    // efface la tache et met le tableau a jour
    taches.splice(index,1)
    localStorage.setItem("taches", JSON.stringify(taches));

    list.removeChild(li)
  })

  // on supprime toutes les taches au clique
  btnClearAll.addEventListener("click", ()=>{
    // on initialise le tableau a 0
    taches = []
    // sauvegarde de nouveau le tableau dans le local storage
    localStorage.removeItem("taches");
    list.innerHTML = "";
  })

}