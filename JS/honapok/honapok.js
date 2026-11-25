function mutasd() {
    const n=Number(document.getElementById("honap").value.trim());

    const k=document.getElementById("ki");
    k.style.color="";

    const ev=new Date().getFullYear();
    const szokoev=(ev%4===0 && ev%100!==0) || ev%400===0;

    let nev="";
    let napok=0;
    let evszak="";

    switch (n) {
        case 1 : nev="január"; break;
        case 2 : nev="február"; break;
        case 3 : nev="március"; break;
        case 4 : nev="április"; break;
        case 5 : nev="május"; break;
        case 6 : nev="június"; break;
        case 7 : nev="július"; break;
        case 8 : nev="augusztus"; break;
        case 9 : nev="szeptember"; break;
        case 10 : nev="október"; break;
        case 11 : nev="november"; break;
        case 12 : nev="december"; break;
        default : k.innerText="Hibás adat! Egész számot adj meg 1 és 12 között!";
                  k.style.color="red";
                  return;
    }

    switch (n) {
        case 1 : case 3 : case 5 : case 7 : case 8 : case 10 : case 12 : napok=31; break;
        case 4 : case 6 : case 9 : case 11 : napok=30; break;
        case 2 : napok=szokoev ? 29 : 28; break;
    }

    switch (n) {
        case 12 : case 1 : case 2 : evszak="tél"; break;
        case 3 : case 4 : case 5 : evszak="tavasz"; break;
        case 6 : case 7 : case 8 : evszak="nyár"; break;
        case 9 : case 10 : case 11 : evszak="ősz"; break;
    }

    k.innerHTML='A hónap neve: <b>'+nev+'</b><br>Napok száma: <b>'+napok+'</b><br>Évszak: <b>'+evszak+'</b>';
}
