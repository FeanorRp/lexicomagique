// Theme choisi (avant l'affichage, pour eviter un flash de couleur).
try{var m=/[?&]palette=(\w+)/.exec(location.search),p=m?m[1]:localStorage.getItem("fp-palette");if(/^(mangemort|gryffondor|serpentard|serdaigle|poufsouffle)$/.test(p||""))document.documentElement.dataset.palette=p}catch(e){}
// Animations calmes (choix du visiteur, menu Theme).
try{if(localStorage.getItem("fp-calme")==="1")document.documentElement.classList.add("fp-calme")}catch(e){}
try{var t=localStorage.getItem("fp-txt");if(t==="l"||t==="xl")document.documentElement.classList.add("fp-txt-"+t);if(localStorage.getItem("fp-lisible")==="1")document.documentElement.classList.add("fp-lisible")}catch(e){}
