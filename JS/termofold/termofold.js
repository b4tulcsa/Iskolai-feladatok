function muvelet(){
            const a = parseFloat(document.getElementById("adat1").value);
            const b = parseFloat(document.getElementById("adat2").value);
            const c = parseFloat(document.getElementById("adat3").value);
            const vastagsag = parseFloat(document.getElementById("adat4").value);
            const ar = parseFloat(document.getElementById("adat5").value);

            let s = (a + b + c) / 2
            let terulet = Math.sqrt(s * (s - a) * (s - b) * (s - c))
            let hektar = terulet / 10000
            let fold = terulet * vastagsag / 100 * 1.05
            let fizettem = fold * ar

            document.getElementById("valasz").innerHTML=`a megadott adatok: a = ${a} m, b = ${b} m, c = ${c} m, vastagság = ${vastagsag/100} m, ár = ${ar} Ft/m³`
            document.getElementById("valasz2").innerHTML=`a terület nagysága ${terulet} m², ${hektar} hektár`
            document.getElementById("valasz4").innerHTML=`a szükséges föld mennyisége 5%-os ráhagyással ${fold} m³`
            document.getElementById("valasz5").innerHTML=`a megvásárolandó föld ára ${Math.round(fizettem)} Ft`
}
