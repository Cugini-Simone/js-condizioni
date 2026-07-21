console.log("JS caricato");

let temperatura=Number(prompt("inserire la temperatura esterna"));

if (temperatura < 15) {
   
    let piove=prompt("ma piove","si o no");
    
    if (piove === "si") {
       
        console.log("Metti impermeabile");

    }
} else if (temperatura >= 15) {
    
    console.log("Vai leggero");
    
}
    
