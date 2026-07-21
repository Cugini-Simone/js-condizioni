console.log("caricato");

let prezzoTessera=30;
let Tessera=prompt("hai la tessera fedeltà?", "si o no");
if (Tessera === "si"   ) {
    prezzoTessera= (prezzoTessera * 10 )/100;
    console.log("il prezzo è di "+prezzoTessera + " euro");
    
} else {
    console.log("il prezzo è di "+prezzoTessera + " euro");
}