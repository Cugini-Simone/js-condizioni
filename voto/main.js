console.log("js caricato");

let voto = Number(prompt("Inserire il voto da 1 a 10:"));

if (voto < 6) {
    console.log("Insufficiente");
} else if (voto >= 6 && voto <= 7) { 
    // Voto compreso tra 6 E 7
    console.log("Sufficiente");
} else if (voto >= 8 && voto <= 9) { 
    // Voto compreso tra 8 E 9
    console.log("Buono");
} else if (voto === 10) { 
    // Solo se è esattamente 10
    console.log("Ottimo");
} else {
    // Per gestire numeri fuori scala (es. 12 o -2)
    console.log("Voto non valido!");
}