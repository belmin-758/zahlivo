const $=id=>document.getElementById(id);
function val(id){return Number($(id).value)}
function show(text){$('resultText').textContent=text;$('result').style.display='block'}
function euro(n){return new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR'}).format(n)}
function calc(){
 const type=document.body.dataset.calc;let a,b,c,r;
 if(type==='prozent'){a=val('a');b=val('b');r=a*b/100;show(`${euro(r)} (${b}% von ${euro(a)})`)}
 if(type==='rabatt'){a=val('a');b=val('b');r=a*(1-b/100);show(`Neuer Preis: ${euro(r)} · Ersparnis: ${euro(a-r)}`)}
 if(type==='mwst'){a=val('a');b=val('b');r=a*(1+b/100);show(`Bruttopreis: ${euro(r)} · MwSt.: ${euro(r-a)}`)}
 if(type==='vergleich'){a=val('a');b=val('b');if(a<=0||b<=0){show('Bitte gültige Preise eingeben.');return}show(`Preis pro Einheit: ${euro(a/val('c'))} und ${euro(b/val('d'))}`)}
 if(type==='sparen'){a=val('a');b=val('b');c=val('c');show(`Nach ${c} Monaten: ${euro(a+b*c)}`)}
 if(type==='zinsen'){a=val('a');b=val('b');c=val('c');r=a*Math.pow(1+b/100,c);show(`Endkapital: ${euro(r)} · Zinsertrag: ${euro(r-a)}`)}
 if(type==='alter'){const d=new Date($('a').value);if(isNaN(d)){show('Bitte ein gültiges Geburtsdatum eingeben.');return}const now=new Date();let y=now.getFullYear()-d.getFullYear(),m=now.getMonth()-d.getMonth(),day=now.getDate()-d.getDate();if(day<0){m--;day+=new Date(now.getFullYear(),now.getMonth(),0).getDate()}if(m<0){y--;m+=12}show(`${y} Jahre, ${m} Monate und ${day} Tage`)}
 if(type==='trinkgeld'){a=val('a');b=val('b');c=Math.max(1,val('c'));r=a*b/100;show(`Trinkgeld: ${euro(r)} · Gesamt: ${euro(a+r)} · Pro Person: ${euro((a+r)/c)}`)}
}
