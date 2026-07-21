console.log("JS caricato");

let eta=Number(prompt("inserire età"));
let genere=prompt("inserire genere", "M o F");

if (genere === "M" && eta >= 67) {
    
    console.log("Puoi andare in pensione");
    
} else if (genere === "F" && eta >= 62) {
  
        console.log("Puoi andare in pensione");

} else {
   
    console.log("Devi ancora lavorare");
    
}
    
