// ILISI Wallet - page de connexion


let input_email=document.querySelector("#email"); 
let input_mdp=document.querySelector("#mdp"); 
let btn_connexion=document.querySelector("#btn-connexion"); 
 let btn_afficher=document.querySelector("#btn-afficher-mdp");
 let btn_creer_compte=document.querySelector("#lien-inscription");


let client={
  email: "zakaria@ilsi.ma",
  mdp:"123456"
} 


btn_connexion.addEventListener("click",callback); 
function callback(){
  let email=input_email.value;
  let mdp =input_mdp.value;
  if(email==client.email && mdp==client.mdp){
    
    window.location.href="accueil.html";
  }
  else{
   
    let errormsg=document.createElement("p"); 
      errormsg.textContent="email or password incorrect"; 
let papa=document.querySelector("#message-erreur"); 
    papa.appendChild(errormsg);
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
 