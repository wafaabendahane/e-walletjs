 // ILISI Wallet - page de connexion

import { verifier} from "../Model/data.js";
let input_email=document.querySelector("#email"); 
let input_mdp=document.querySelector("#mdp"); 
let btn_connexion=document.querySelector("#btn-connexion"); 
 let btn_afficher=document.querySelector("#btn-afficher-mdp");
 let btn_creer_compte=document.querySelector("#lien-inscription");

// Events listeners
btn_connexion.addEventListener("click", callback1);

// Callbacks
function callback1(e) {
 e.preventDefault();

    console.log("ok");

    let email = input_email.value;
    let mdp = input_mdp.value;

    let currentUser = verifier(email, mdp);

    if (currentUser) {

        console.log(currentUser);

        sessionStorage.setItem(
            "clientcourant",
            JSON.stringify(currentUser)
        );

        window.location.href = "accueil.html";

    } else {

        let error = document.querySelector("#message-erreur");

        error.textContent = "Email or password incorrect";
    }
}
btn_afficher.addEventListener("click",afficher);
 function afficher(){
    if ( input_mdp.type === "password") {
         input_mdp.type = "text";
        btn_afficher.textContent = "Masquer";
    } else {
        input_mdp.type = "password";
        btn_afficher.textContent = "Afficher";
    }
};
btn_creer_compte.addEventListener("click",()=>{
  window.location.href="inscription.html";
});