document.getElementById("szamolGomb").addEventListener("click", function () {
    var maxSzoveg = document.getElementById("maxPont").value;
    var elertSzoveg = document.getElementById("elertPont").value;
    var eredmenyDiv = document.getElementById("eredmeny");

    var max = Number(maxSzoveg);
    var elert = Number(elertSzoveg);

    if (maxSzoveg.trim() === "" || elertSzoveg.trim() === "") {
        eredmenyDiv.innerHTML = '<p class="hiba">Hiba: mindkét értéket meg kell adni!</p>';
    } else if (isNaN(max) || isNaN(elert)) {
        eredmenyDiv.innerHTML = '<p class="hiba">Hiba: csak számot adhat meg!</p>';
    } else if (!Number.isInteger(max) || !Number.isInteger(elert)) {
        eredmenyDiv.innerHTML = '<p class="hiba">Hiba: a pontszámok csak egész számok lehetnek!</p>';
    } else if (max < 0 || elert < 0) {
        eredmenyDiv.innerHTML = '<p class="hiba">Hiba: negatív szám nem adható meg!</p>';
    } else if (max === 0) {
        eredmenyDiv.innerHTML = '<p class="hiba">Hiba: az összesen szerezhető pontszám legalább 1 kell legyen!</p>';
    } else if (max > 100) {
        eredmenyDiv.innerHTML = '<p class="hiba">Hiba: az összesen szerezhető pontszám nem lehet több 100 pontnál!</p>';
    } else if (elert > max) {
        eredmenyDiv.innerHTML = '<p class="hiba">Hiba: az elért pontszám nem lehet több, mint a maximális pontszám (' + max + ')!</p>';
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

        eredmenyDiv.innerHTML =
            "<i>Az elért pontszám: " + elert + " pont.</i><br>" +
            "<i>Az összesen szerezhető pontszám: " + max + " pont.</i><br>" +
            "**************************************************************<br>" +
            "A dolgozat eredménye " + szazalek + "%-os teljesítményt jelent.<br>" +
            "A dolgozat szöveges értékelése: <strong>" + ertekeles + "</strong>";
    }
});
