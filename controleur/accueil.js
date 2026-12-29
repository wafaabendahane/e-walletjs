// ILISI Wallet - page d'accueil
import { database } from "../Model/data.js";

const user = JSON.parse(sessionStorage.getItem("clientcourant"));

// recuperation des elements dom
const titulaire = document.querySelector("#titulaire");
const titulaireCarte = document.querySelector("#titulaire-carte");
const solde = document.querySelector("#solde");
const deviseAffichee = document.querySelector("#devise-affichee");
const totalDepots = document.querySelector("#total-depots");
const totalRetraits = document.querySelector("#total-retraits");
const nbOperations = document.querySelector("#nb-operations");

titulaire.textContent = user.nom + " " + user.prenom;
if (titulaireCarte) {
  titulaireCarte.textContent = user.nom + " " + user.prenom;
}
solde.textContent = user.solde;
deviseAffichee.textContent = "MAD";

// depots, retraits et operations
let depots = 0;
let retraits = 0;
let nombre = 0;

for (let operation of database.operations) {
  if (operation.clientId === user.id) {
    nombre = nombre + 1;

    if (operation.type === "Dépôt") {
      depots = depots + operation.montant;
    } else if (operation.type === "Retrait") {
      retraits = retraits + operation.montant;
    }
  }
}

totalDepots.textContent = depots;
totalRetraits.textContent = retraits;
nbOperations.textContent = nombre;

let btn_deconnexion = document.querySelector("#btn-deconnexion");

btn_deconnexion.addEventListener("click", callback);

function callback() {
  window.location.href = "index.html";
}
