console.log("JS caricato");

let saldo=Number(prompt("inserire il saldo attuale"));
let importo=Number(prompt("inserire l'importo da prelevare"));

if (importo > 0) {
    if (saldo >= importo) {
        let newsaldo =saldo-importo;
        console.log("Prelievo effettuato e saldo attuale:",newsaldo);
        
    }else{
        console.log("Saldo insufficiente");
        
    }
} else {
    console.log("Importo non valido! Inserisci una cifra maggiore di 0");
    
}