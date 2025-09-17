// Oppgave1
document.getElementById("sjekkOpp1").addEventListener("click", function () {
    let minTekst = (document.getElementById("opp1").value).toLowerCase().split(" ")

    for (let i = 0; i < minTekst.length; i++) {
        minTekst[i] = minTekst[i][0].toUpperCase() + minTekst[i].slice(1)
        
    }
    console.log(minTekst.join(" "));
})

// Oppgave2
document.getElementById("sjekkOpp2").addEventListener("click", function(){
    let ordArr = (document.getElementById("opp2").value).split(" ")
    console.log(ordArr.length);
    
})

// Oppgave 3
document.getElementById("sjekkOpp3").addEventListener("click", function(){
    let setning = (document.getElementById("opp3").value)
    tempsetning = setning.replace("a", "@").replace("A", "@");
    
    console.log(tempsetning);
    
    
})

// Oppgave 4
document.getElementById("sjekkOpp4").addEventListener("click", function(){
    let ord = (document.getElementById("opp4").value).split("")
    let sortert = ord.sort()
    console.log(sortert.join(""));
    
})

// Oppgave 5
document.getElementById("sjekkOpp5").addEventListener("click", function(){
    let temp = (document.getElementById("opp5").value).split(" ")
    let sjekk = temp.join("")
    let reverse = sjekk.split("").reverse().join("")
    
    if (sjekk === reverse){
        console.log(`${sjekk} er et palindrom`);
    }
    else{
        console.log(`${sjekk} er ikke et palindrom`);   
    }
    
})

// Oppgave 6
document.getElementById("sjekkOpp6").addEventListener("click", function(){
    let teller = 0
    let ord2 = (document.getElementById("opp6").value).split("")
    let bokstav = document.getElementById("opp6Bokstav").value
    ord2.forEach(element => {
        if (element == bokstav) {
            teller++
        }
    });
    console.log(`Det er ${teller} ${bokstav} i ordet ${ord2.join("")}`);
})

// Oppgave7
document.getElementById("sjekkOpp7").addEventListener("click", function(){
    let counter = 0
    let tempArr = (document.getElementById("opp7").value).split("")
    tempArr.forEach(element => {
        if (element == 'a' || element == 'e' || element == 'i' || element == 'o' || element == 'u' || element == 'y' || element == 'æ' || element == 'ø' || element == 'å'){
            counter++
        }
    });
    console.log(`Det er ${counter} vokaler i ${tempArr.join("")}`);    
})

// Oppgave 8
document.getElementById("sjekkOpp8").addEventListener("click", function(){
    let sjekkArr = (document.getElementById("opp8").value).toLowerCase().split("")
    
    let funnet;
    for (let i = 0; i < sjekkArr.length; i++) {
        if (sjekkArr.indexOf(sjekkArr[i]) == sjekkArr.lastIndexOf(sjekkArr[i])) {
            console.log(sjekkArr[i])
            funnet = true
            break
        }        
    }
    if (funnet !== true) {
        console.log("no")
    }
})