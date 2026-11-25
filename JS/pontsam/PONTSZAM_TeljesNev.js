document.write("<h2>Dolgozateredmény meghatározása</h2>");

var maxSzoveg = prompt("Az összesen szerezhető pontszám (max. 100):");
var elertSzoveg = prompt("Az elért pontszám:");

var max = Number(maxSzoveg);
var elert = Number(elertSzoveg);

if (maxSzoveg === null || elertSzoveg === null ||
    maxSzoveg.trim() === "" || elertSzoveg.trim() === "") {
    document.write("Hiba: mindkét értéket meg kell adni!");
} else if (isNaN(max) || isNaN(elert)) {
    document.write("Hiba: csak számot adhat meg!");
} else if (!Number.isInteger(max) || !Number.isInteger(elert)) {
    document.write("Hiba: a pontszámok csak egész számok lehetnek!");
} else if (max < 0 || elert < 0) {
    document.write("Hiba: negatív szám nem adható meg!");
} else if (max === 0) {
    document.write("Hiba: az összesen szerezhető pontszám legalább 1 kell legyen!");
} else if (max > 100) {
    document.write("Hiba: az összesen szerezhető pontszám nem lehet több 100 pontnál!");
} else if (elert > max) {
    document.write("Hiba: az elért pontszám nem lehet több, mint a maximális pontszám (" + max + ")!");
} else {
    var szazalek = Math.round(elert / max * 100);
    var ertekeles;

    if (szazalek <= 50) {
        ertekeles = "nem felelt meg";
    } else if (szazalek <= 75) {
        ertekeles = "megfelelt";
    } else {
        ertekeles = "kiválóan megfelelt";
    }

    document.write("Az elért pontszám: " + elert + " pont.<br>");
    document.write("Az összesen szerezhető pontszám: " + max + " pont.<br>");
    document.write("**************************************************************<br>");
    document.write("A dolgozat eredménye " + szazalek + "%-os teljesítményt jelent.<br>");
    document.write("A dolgozat szöveges értékelése: " + ertekeles);
}
