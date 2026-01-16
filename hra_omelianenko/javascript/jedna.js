// 1. Získání jména od hráče hned při načtení
let playerName = prompt("Zadej své jméno:", "Akura");

// Pokud hráč nic nezadá nebo dá storno, nastavíme výchozí jméno
if (playerName === null || playerName.trim() === "") {
    playerName = "Akura";
}

const story = {

    
    start: {

        
        name: playerName, // Použije zadané jméno
        text: `Cítím krev a vlhko. Den, Luisa a Kira tu sedí se mnou, ale jejich tváře jsou v tom šeru rozmazané. Musím se rozhodnout, co udělám jako první.`,
        sprite: "../img/basment.jpg",
        options: [
            { text: "Prozkoumat zámek u dveří", next: "pruzkum_zamku" },
            { text: "Promluvit si s Denem o zbrani", next: "den_zbran" },
          
    
]
             
     

        
    },

    pruzkum_zamku: {
        name: "Luisa",
        text: `Dívala jsem se na ten zámek, ${playerName}. Je starý. Pokud najdeš něco ostrého, možná ho vyháčkuješ. Ale pohni, slyším ho na schodech!`,
        sprite: "../img/baseluise.png",
        options: [
            { text: "Hledat střep v koutě", next: "nalezen_strep" },
            { text: "Zkusit dveře vyrazit", next: "pokus_sila" }
        ]
    },

    pokus_sila: {
        name: "Vrah",
        text: "Vrah to uslyšel a prišel na zvuk. On měl v ruce nůž. 'To ti nepomuže.'",
        sprite: "../img/dvere.jpg",
        options: [
            { text: "Zkusit to znovu", next: "start" }
        ]
    },

    nalezen_strep: {
        name: playerName,
        text: "Našel jsem kus rozbité lahve. Moje ruce se třesou, ale snažím se trefit do mechanismu. Kira mi šeptá do ucha, že to nestihnu.",
        sprite: "../img/rozbitalahev.png",
        options: [
            { text: "Soustředit se (Ignorovat Kiru)", next: "vrah_vstup_strep" },
            { text: "Požádat Kiru o pomoc", next: "kira_pomoc" }
        ]
    },

    den_zbran: {
        name: "Den",
        text: "Tady v rohu je těžká železná trubka. Pokud ho praštíš, až vejde, máme šanci. Já ho chytím za nohy, ty ho udeř.",
        sprite: "../img/denbes.png",
        options: [
            { text: "Vzít trubku a čekat", next: "vrah_vstup_boj" },
            { text: "Je to moc nebezpečné", next: "pruzkum_zamku" }
        ]
    },

    vrah_vstup_strep: {
        name: "Vrah",
        text: `Dveře se rozletěly. Vrah stojí ve dveřích s tácem jídla. 'Co to tam děláš s tím sklem, ${playerName}?'`,
        sprite: "../img/basment.jpg",
        isHorror: true,
        options: [
            { text: "Bodnout ho do nohy", next: "utek_strep" },
            { text: "Ztuhnout strachy", next: "konec_smrt" }
        ]
    },

    vrah_vstup_boj: {
        name: "Vrah",
        text: "Vrah vešel. Ty se rozpřahuješ trubkou, ale Den, který ho měl držet, najednou zmizel. Trubka prolétla prázdnem.",
        sprite: "../img/basment.jpg",
        isHorror: true,
        options: [
            { text: "Využít setrvačnost a vrazit do něj", next: "utek_sila" },
            { text: "Hledat očima Dena", next: "konec_smrt" }
        ]
    },

    kira_pomoc: {
        name: "Kira",
        text: "Její studené ruce se položí na tvé. Najednou cítíš neuvěřitelný klid. Zámek cvakne. Jsi volný, ale Kira vypadá průhledněji než kdy dřív.",
        sprite: "../img/kirabase.png",
        options: [
            { text: "Vyběhnout ven", next: "utek_stiny" }
        ]
    },

    utek_strep: {
        name: playerName,
        text: "Zabodl jsem střep hluboko do jeho stehna. Vrah zařval a skácel se k zemi. Přeskočil jsem ho, vyběhl schody a vrazil do těžkých dubových dveří, které vedly na svobodu.",
        sprite: "../img/schody.jpg",
        options: [{ text: "Přežil jsi (Nalezená odvaha)", next: "start" }]
    },

    utek_sila: {
        name: playerName,
        text: "Narazil jsem do něj celou vahou svého těla. Vrah ztratil rovnováhu a udeřil se hlavou o hranu stolu. Nečekal jsem, až se zvedne. Běžel jsem temnou chodbou, dokud jsem neucítil noční vzduch.",
        sprite: "../img/kamjit.jpg",
        options: [{ text: "Přežil jsi (Hrubá síla)", next: "start" }]
    },

    utek_stiny: {
        name: playerName,
        text: "Vklouzl jsem do stínů chodeb. Vrah mě hledal se svítilnou, ale já jsem se pohyboval jako duch – jako by mě Kira vedla cestami, které on neviděl. Proklouzl jsem otevřeným oknem v prádelně.",
        sprite: "../img/okno.jpg",
        options: [{ text: "Přežil jsi (S pomocí přeludů)", next: "start" }]
    },

    konec_smrt: {
        name: "Vrah",
        text: `Příliš pomalé. Vrah tě chytil za krk a přitiskl ke zdi. 'Už mě nebaví tvoje hry, ${playerName}. Dneska tvoje hlasy konečně utichnou.'`,
        sprite: "../img/smrt.jpg",
        options: [{ text: "Zkusit to znovu", next: "start" }]
    }
};

// hlavní funkce, která překresluje hru podle vybrané scény (nodeid)
function renderNode(nodeId) {
    const node = story[nodeId];
    const screen = document.getElementById('game-screen');
    
    

    // zapne efekt glitch, pokud je scéna označená jako ishorror
    screen.classList.remove('glitch');
    if (node.isHorror) screen.classList.add('glitch');

    // vloží jméno a text do html prvků
    document.getElementById('speaker-name').innerText = node.name;
    document.getElementById('message-text').innerText = node.text;
    
    // nastaví obrázek postavy a schová ho, pokud cesta chybí
    const imgElement = document.getElementById('sprite');
    imgElement.src = node.sprite;
    imgElement.style.display = node.sprite ? "block" : "none";

    // vymaže stará tlačítka v zónách
    const leftZone = document.getElementById('left-zone');
    const rightZone = document.getElementById('right-zone');
    leftZone.innerHTML = "";
    rightZone.innerHTML = "";

    // vytvoří nové tlačítko pro první volbu a vloží ho vlevo
    if (node.options[0]) {
        const btn1 = document.createElement('button');
        btn1.innerText = node.options[0].text;
        btn1.onclick = () => renderNode(node.options[0].next);
        leftZone.appendChild(btn1);
    }

    // vytvoří nové tlačítko pro druhou volbu a vloží ho vpravo
    if (node.options[1]) {
        const btn2 = document.createElement('button');
        btn2.innerText = node.options[1].text;
        btn2.onclick = () => renderNode(node.options[1].next);
        rightZone.appendChild(btn2);
    }
}

// příkaz k okamžitému spuštění hry na první scéně
renderNode('start');