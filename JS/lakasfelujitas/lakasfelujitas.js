const ajto_meret = 0.9 * 2.0; 
const ablak_meret = 1.2 * 1.5;
const festekper_M2 = 5;       
const vodormeret = 10;        
const ar = 9000;         
const doboz = 2.5;            
const doboz_ar = 12000;        
const rahagyas = 1.05;        

function muvelet(){
    const szel = parseFloat(document.getElementById("adat1").value);
    const hossz = parseFloat(document.getElementById("adat2").value);
    const mag = parseFloat(document.getElementById("adat3").value);
    const ablak = parseInt(document.getElementById("adat4").value);
    const ajto = parseInt(document.getElementById("adat5").value);

    let festendo = 2 * (szel + hossz) * mag - ablak * ablak_meret - ajto * ajto_meret + szel * hossz;
    let festek = festendo * festekper_M2 *rahagyas;
    let vodor = festek * vodormeret;
    let festekAr = vodor * ar;

    let padlo = szel * hossz * rahagyas;
    let dobozdb = padlo * rahagyas / doboz;
    let padloAr = dobozdb * doboz_ar;

    document.getElementById("valasz").innerHTML=`Festendő felület (falak + plafon): ${festendo.toFixed(2)} m2, szükséges festék: ${festek.toFixed(2)} liter`
    document.getElementById("valasz2").innerHTML=`Vásárlandó festék (+5%): ${vodor.toFixed(2)} db 10 literes vödör, ára: ${festekAr.toFixed(2)} Ft`
    document.getElementById("valasz3").innerHTML=`Szükséges laminált padló: ${padlo.toFixed(2)} m2`
    document.getElementById("valasz4").innerHTML=`Vásárlandó laminált padló (+5%): ${dobozdb} doboz, ára: ${padloAr} Ft`
    document.getElementById("valasz5").innerHTML=`Összesen fizetendő: ${(festekAr + padloAr).toFixed(2)} Ft`
}
