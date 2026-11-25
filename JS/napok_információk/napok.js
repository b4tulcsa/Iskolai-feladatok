function mutasd() {
    // választott sorszám kinyerése
    const n=parseInt(document.getElementById("napok").value);
    // console.log(n, typeof n);

    // kimeneti hely lekérdezése
    const k=document.getElementById("ki");

    // többágú elágazás: 7 nap + minden egyéb = 8 eset
    switch (n) {
        case 1 : k.innerHTML='<iframe src="hetfo.html" title="hétfő" width="100%" height="200"></iframe>'; break;k.style.marginLeft=50;
        case 2 : k.innerHTML='<iframe src="kedd.html" title="kedd" width="100%" height="200"></iframe>'; break;
        case 3 : k.innerHTML='<iframe src="szerda.html" title="szerda" width="100%" height="200"></iframe>'; break;
        case 4 : k.innerHTML='<iframe src="csutortok.html" title="hétfő" width="100%" height="200"></iframe>'; break;
        case 5 : k.innerHTML='<iframe src="pentek.html" title="kedd" width="100%" height="200"></iframe>'; break;
        case 6 : k.innerHTML='<iframe src="szombat.html" title="szerda" width="100%" height="200"></iframe>'; break;
        case 7 : k.innerHTML='<iframe src="vasarnap.html" title="hétfő" width="100%" height="200"></iframe>'; break;
        default : k.innerText="Nincs ilyen nap!";
                  k.style.color="red";
    }
}