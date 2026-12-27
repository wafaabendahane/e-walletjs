 let mdp=document.querySelector("#mdp");
 let confirmation=document.querySelector("#confirmation"); 
 let nomcmplet=document.querySelector("#nom");
 let email=document.querySelector("#email"); 
 let dateNaissance = document.querySelector("#date-naissance");
let telephone = document.querySelector("#telephone");
let adresse = document.querySelector("#adresse");
let cin = document.querySelector("#cin");
let devise = document.querySelector("#devise");
let sexe = document.querySelector("#sexe");
let nationalite = document.querySelector("#nationalite");
 let btn_afficher=document.querySelector("#btn-afficher-mdp");
  let btn_inscription=document.querySelector("#btn-inscription");
  let message = document.querySelector("#message-erreur");

 btn_afficher.addEventListener("click",afficher);
 function afficher(){
    if (mdp.type === "password") {
         mdp.type = "text";
        btn_afficher.textContent = "Masquer";
    } else {
        mdp.type = "password";
        btn_afficher.textContent = "Afficher";
    }
};
 btn_inscription.addEventListener("click", verifierInscription);

function verifierInscription() {

    if (nomcmplet.value == "" || email.value == "" ||sexe.value == ""||nationalite.value==""||
        dateNaissance.value == "" || telephone.value == "" ||
        adresse.value == "" || cin.value == "" ||
        devise.value == "" || mdp.value == "" ||
        confirmation.value == "") {

        message.textContent = "Tous les champs doivent être remplis";

    } 
    else if (!email.value.includes("@")) {

        message.textContent = "L'email doit contenir @.";
    }else if (mdp.value.length < 6) {
        message.textContent = "Le mot de passe doit contenir au moins 6 caractères.";
    }

    else if (mdp.value !== confirmation.value) {

        message.textContent = "Les mots de passe ne correspondent pas";

    
    }else {
        alert("Inscription réussie !");
        window.location.href = "index.html";
    }
}
