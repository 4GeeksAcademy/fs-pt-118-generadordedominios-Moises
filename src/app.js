import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  //write your code here
  console.log("Hello Rigo from the console!");
};

function generarCombinacionesDominio(pronombres, adjetivos, sustantivos, extensiones) {
  const combinaciones = [];

  for (const pronoun of pronombres) {
    for (const adj of adjetivos) {
      for (const noun of sustantivos) {
        for (const extension of extensiones) {
          const dominio = pronoun + adj + noun + extension
          combinaciones.push(dominio);
        }
      }
    }
  }

  return combinaciones;
}


const pronoun = ['the', 'our'];
const adj = ['great', 'big'];
const noun = ['jogger', 'racoon'];
const extensiones = [".com", ".net",".us"];

const nombresDeDominio = generarCombinacionesDominio(pronoun, adj, noun, extensiones);


for (const dominio of nombresDeDominio) {
  console.log(dominio);
}






