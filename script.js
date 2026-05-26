const filmy = [
  {
    tytul: "Incepcja",
    opis: "Czasy, gdy technologia pozwala na wchodzenie w świat snów. Złodziej Cobb ma za zadanie wszczepić myśl do śpiącego umysłu.",
    plakat: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    gatunek: "sci-fi",
    rok: "2010",
  },
  {
    tytul: "Lot nad kukułczym gniazdem",
    opis: "Historia złodzieja, szulera i chuligana, który, by uniknąć więzienia, udaje niepoczytalność. Trafia do szpitala dla umysłowo chorych, gdzie twardą ręką rządzi siostra Ratched..",
    plakat: "https://image.tmdb.org/t/p/w600_and_h900_face/3ICRZ5DOBwapO25lphA8yiCWi4v.jpg",
    gatunek: "dramat",
    rok: "1975",
  },
  {
    tytul: "12 gniewnych ludzi",
    opis: "Nastoletni chłopiec zostaje oskarżony o morderstwo. Dwunastu przysięgłych debatuje nad wyrokiem skazującym na śmierć.",
    plakat: "https://a.ltrbxd.com/resized/film-poster/5/1/7/0/0/51700-12-angry-men-0-1000-0-1500-crop.jpg?v=b8aaf291a9",
    gatunek: "dramat",
    rok: "1957",
  },
  {
    tytul: "Znaki",
    opis: "Po śmierci żony pastor Graham Hess zrywa z Kościołem. Pewnego dnia na polu kukurydzy tuż obok rodzinnej farmy znajduje tajemniczy symbol.",
    plakat: "https://fwcdn.pl/fpo/22/26/32226/7535945_1.10.webp",
    gatunek: "horror",
    rok: "2002",
  },
  {
tytul: "Lśnienie",
opis: "Jack podejmuje pracę stróża odciętego od świata hotelu Overlook. Wkrótce idylla zamienia się w koszmar.",
plakat: "https://cdng.europosters.eu/pod_public/750/262806.jpg",
gatunek: "horror",
rok:"1980",

  },
  {
    tytul: "Jeździec bez głowy",
    opis: "Nowojorski policjant przybywa do małej osady, by rozwiązać sprawę tajemniczych morderstw dokonywanych rzekomo przez jeźdźca bez głowy.",
    plakat: "https://fwcdn.pl/fpo/08/44/844/8081148_1.10.webp",
    gatunek: "horror",
    rok:"1999",
  },
  {
    tytul:"Nosferatu",
    opis: "Straszliwy Nosferatu zakochuje się w młodej kobiecie. Powodowany rosnącą obsesją wampir sieje wokół grozę i strach.",
plakat: "https://www.thegardencinema.co.uk/wp-content/uploads/films/Nosferatu.jpg",
gatunek: "horror",
rok: "2024" , 
},
 {
    tytul: "Carrie",
    opis: "Ekranizacja powieści Stephena Kinga. Prześladowana przez rówieśników Carrie odkrywa w sobie paranormalne zdolności.",
    plakat: "https://assets.upflix.pl/media/plakat/1976/carrie__300_427.jpg",
    gatunek: "horror",
    rok:"1976",
  },
 {
    tytul: "Ciche miejsce",
    opis: "Rodzina musi zachować całkowitą ciszę, aby przetrwać w świecie opanowanym przez tajemnicze brutalne potwory, które reagują na każdy dźwięk.",
    plakat: "https://filmpravda.com/wp-content/uploads/2018/04/a-quiet-place.jpg",
    gatunek: "horror",
    rok:"2018",
  },
  {
    tytul: "Krzyk",
    opis: "Małym miasteczkiem Woodsboro wstrząsa seria brutalnych morderstw. Tajemniczy zabójca dzwoni do ofiar i prowadzi z nimi nierówną grę o życie.",
    plakat: "https://m.media-amazon.com/images/I/715+zyFWzRL._AC_UF894,1000_QL80_.jpg",
    gatunek: "horror",
    rok:"1996",
  },
    {
    tytul: "Psychoza",
    opis: "Dziewczyna uciekająca ze skradzionymi pieniędzmi zatrzymuje się w pensjonacie prowadzonym przez młodego Normana Batesa.",
    plakat: "https://upload.wikimedia.org/wikipedia/commons/7/76/Psycho_%281960%29_theatrical_poster_%28retouched%29.jpg",
    gatunek: "horror",
    rok:"1960",
  },
      {
    tytul: "Uciekaj!",
    opis: "Czarnoskóry mężczyzna udaje się ze swoją białą partnerką do posiadłości jej rodziców. Panująca tam atmosfera wprawia go w niepokój.",
    plakat: "https://facetpo40.pl/assets/articles/e4e4bfab6d5494064ddfecab88ebf51f6c9a2f32_o.jpg",
    gatunek: "horror",
    rok:"2017",
  },
       {
    tytul: "Opętanie",
    opis: "Anna porzuca męża i kochanka na rzecz tajemniczej nadprzyrodzonej istoty.",
    plakat: "https://www.charlie.pl/grafika/filmy/plakaty/7/7955.jpg",
    gatunek: "horror",
    rok:"1981",
  },
     {
    tytul: "Czarny telefon",
    opis: "13-latek zostaje porwany i uwięziony w piwnicy. Nagle zaczyna odbierać połączenia od poprzednich ofiar, na niepodłączonym telefonie.",
    plakat: "https://fwcdn.pl/fpo/90/59/869059/7978011_1.3.jpg",
    gatunek: "horror",
    rok:"2021",
  },
    {
    tytul: "Teksańska masakra piłą mechaniczną",
    rok: "1974",
    opis: "Grupa przyjaciół podróżujących przez Teksas trafia w ręce sadystycznej rodziny kanibali.",
    plakat: "https://fwcdn.pl/fpo/06/92/30692/8175583.3.jpg",
    gatunek: "horror"
  },
  {
    tytul: "Obecność",
    gatunek: "horror",
    plakat: "https://fwcdn.pl/fpo/71/00/627100/7557683_1.8.webp",
    rok: "2013",
    opis: "Słynni badacze zjawisk paranormalnych, Ed i Lorraine Warrenowie, próbują pomóc rodzinie terroryzowanej przez mroczną siłę w starym domu."
  },
   {
    tytul: "Matrix",
    opis: "Haker odkrywa, że rzeczywistość jest symulacją kontrolowaną przez maszyny.",
    gatunek: "sci-fi",
    rok: "1999",
    plakat: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg"
  },
  {
    tytul: "Interstellar",
    opis: "Podróż przez kosmos w poszukiwaniu nowej planety dla ludzkości.",
    gatunek: "sci-fi",
    rok: "2014",
    plakat: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
  },
  {
    tytul: "Blade Runner 2049",
    opis: "Łowca androidów odkrywa tajemnicę, która może zmienić świat.",
    gatunek: "sci-fi",
    rok: "2017",
    plakat: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg"
  },
  {
    tytul: "Elysium",
    opis: "Ludzkość podzielona jest na bogatych w kosmosie i biednych na Ziemi.",
    gatunek: "sci-fi",
    rok: "2013",
    plakat: "https://fwcdn.pl/fpo/89/60/558960/7557540_2.3.jpg",
  },
  {
    tytul: "Ad Astra",
    opis: "Astronauta wyrusza w kosmos, aby odnaleźć zaginionego ojca.",
    gatunek: "sci-fi",
    rok: "2019",
    plakat: "https://upload.wikimedia.org/wikipedia/en/c/cb/Ad_Astra_-_film_poster.jpg"
  },
  {
    tytul: "Oblivion",
    opis: "Technik naprawiający drony odkrywa prawdę o Ziemi po wojnie z obcymi.",
    gatunek: "sci-fi",
    rok: "2013",
    plakat: "https://fwcdn.pl/fpo/57/56/535756/7539332_1.3.jpg"
  },
  {
    tytul: "Tenet",
    opis: "Agent CIA działa w świecie, gdzie czas płynie w obie strony.",
    gatunek: "sci-fi",
    rok: "2020",
    plakat: "https://image.tmdb.org/t/p/w500/k68nPLbIST6NP96JmTxmZijEvCA.jpg"
  },
  {
    tytul: "Ex Machina",
    opis: "Programista testuje sztuczną inteligencję o ludzkiej świadomości.",
    gatunek: "sci-fi",
    rok: "2015",
    plakat: "https://m.media-amazon.com/images/M/MV5BMTUxNzc0OTIxMV5BMl5BanBnXkFtZTgwNDI3NzU2NDE@._V1_FMjpg_UX1000_.jpg"
  },
  {
    tytul: "Arrival",
    opis: "Lingwistka próbuje porozumieć się z obcą cywilizacją.",
    gatunek: "sci-fi",
    rok: "2016",
    plakat: "https://sombradelaire.com.mx/wp-content/uploads/2017/04/11-La-llegada-Arrival-Denis-Villeneuve-poster.jpg"
  },
  {
    tytul: "Diuna",
    opis: "Młody książę walczy o przetrwanie na pustynnej planecie.",
    gatunek: "sci-fi",
    rok: "2021",
    plakat: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg"
  },
  {
    tytul: "Raport mniejszości",
    opis: "Policja zatrzymuje przestępców zanim popełnią zbrodnię.",
    gatunek: "sci-fi",
    rok: "2002",
    plakat: "https://image.tmdb.org/t/p/w500/ccqpHq5tk5W4ymbSbuoy4uYOxFI.jpg"
  },
    {
    tytul: "Głupi i głupszy",
    opis: "Dwóch kompletnie nieogarniętych przyjaciół wyrusza w absurdalną podróż przez USA.",
    gatunek: "komedia",
    rok: "1994",
    plakat: "https://fwcdn.pl/fpo/59/94/5994/8022330_1.3.jpg"
  },
  {
    tytul: "Kac Vegas",
    opis: "Wieczór kawalerski w Las Vegas wymyka się spod kontroli po szalonej imprezie.",
    gatunek: "komedia",
    rok: "2009",
    plakat: "https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWDAYP.jpg"
  },
  {
    tytul: "Straszny film",
    opis: "Parodia popularnych horrorów pełna absurdalnego humoru.",
    gatunek: "komedia",
    rok: "2000",
    plakat: "https://fwcdn.pl/fpo/14/16/1416/7519120_1.8.webp"
  },
  {
    tytul: "Bruce Wszechmogący",
    opis: "Człowiek dostaje boskie moce i próbuje poprawić swoje życie.",
    gatunek: "komedia",
    rok: "2003",
    plakat: "https://m.media-amazon.com/images/S/pv-target-images/44b01b4e509dd3eb88531024dfaaac8dbc8c111dbee3febe2a7fc5f2280e79c4.jpg"
  },
  {
    tytul: "Maska",
    opis: "Nieśmiały bankier znajduje magiczną maskę zmieniającą go w chaotycznego bohatera.",
    gatunek: "komedia",
    rok: "1994",
    plakat: "https://fwcdn.pl/fpo/75/85/7585/8063373_1.3.jpg"
  },
   {
    tytul: "Ted",
    opis: "Mężczyzna dorasta ze swoim ożywionym pluszowym misiem, który nie ma zahamowań.",
    gatunek: "komedia",
    rok: "2012",
    plakat: "https://assets.upflix.pl/media/plakat/2012/ted_2__300_427.jpg"
  },
   {
    tytul: "Projekt X",
    opis: "Impreza nastolatków wymyka się spod kontroli i zamienia w chaos.",
    gatunek: "komedia",
    rok: "2012",
    plakat: "https://fwcdn.pl/onph/867323/2011/30064.6.jpg"
  },
  {
    tytul: "Ace Ventura: Psi detektyw",
    opis: "Ekscentryczny detektyw zwierząt próbuje odnaleźć zaginionego delfina.",
    gatunek: "komedia",
    rok: "1994",
    plakat: "https://fwcdn.pl/fpo/36/90/3690/6956720_1.3.jpg"
  },
  {
  tytul: "Skazani na Shawshank",
  opis: "Niesłusznie skazany bankier zaprzyjaźnia się z innym więźniem podczas wieloletniego pobytu w Shawshank.",
  gatunek: "dramat",
  rok: "1994",
  plakat: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg"
},
{
  tytul: "Zielona mila",
  opis: "Strażnik więzienny poznaje niezwykłego więźnia posiadającego tajemnicze moce.",
  gatunek: "dramat",
  rok: "1999",
  plakat: "https://image.tmdb.org/t/p/w500/velWPhVMQeQKcxggNEU8YmIo52R.jpg"
},
{
  tytul: "Forrest Gump",
  opis: "Prostoduszny Forrest przypadkiem uczestniczy w najważniejszych wydarzeniach XX wieku.",
  gatunek: "dramat",
  rok: "1994",
  plakat: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg"
},
{
  tytul: "Parasite",
  opis: "Uboga rodzina zaczyna pracować dla bogatego domu, ukrywając swoje prawdziwe relacje.",
  gatunek: "dramat",
  rok: "2019",
  plakat: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg"
},
{
  tytul: "Ojciec chrzestny",
  opis: "Historia potężnej rodziny mafijnej walczącej o wpływy i władzę.",
  gatunek: "dramat",
  rok: "1972",
  plakat: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg"
},
{
  tytul: "Pianista",
  opis: "Żydowski pianista próbuje przetrwać w okupowanej Warszawie podczas II wojny światowej.",
  gatunek: "dramat",
  rok: "2002",
  plakat: "https://image.tmdb.org/t/p/w500/2hFvxCCWrTmCYwfy7yum0GKRi3Y.jpg",
},
{
  tytul: "Fight Club",
  opis: "Zmęczony życiem mężczyzna zakłada nielegalny klub walki z charyzmatycznym Tylerem Durdenem.",
  gatunek: "dramat",
  rok: "1999",
  plakat: "https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg"
},
{
  tytul: "Joker",
  opis: "Samotny komik stopniowo popada w szaleństwo i staje się symbolem chaosu.",
  gatunek: "dramat",
  rok: "2019",
  plakat: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
},
{
  tytul: "Requiem dla snu",
  opis: "Czworo ludzi wpada w spiralę uzależnienia i życiowego upadku.",
  gatunek: "dramat",
  rok: "2000",
  plakat: "https://image.tmdb.org/t/p/w500/nOd6vjEmzCT0k4VYqsA2hwyi87C.jpg"
},
{
  tytul: "Manchester by the Sea",
  opis: "Mężczyzna wraca do rodzinnego miasta po śmierci brata i musi zmierzyć się z przeszłością.",
  gatunek: "dramat",
  rok: "2016",
  plakat: "https://fwcdn.pl/fpo/61/82/736182/7773796_2.3.jpg"
},
{
  tytul: "Moonlight",
  opis: "Historia dorastania chłopca próbującego odnaleźć własną tożsamość.",
  gatunek: "dramat",
  rok: "2016",
  plakat: "https://assets.upflix.pl/media/plakat/2016/moonlight__300_427.jpg"
},
 ];

function losujFilm() {

  const wybranyGatunek =
    document.getElementById("gatunek").value;

  let przefiltrowane = filmy;

  if (wybranyGatunek !== "all") {
    przefiltrowane = filmy.filter(
      film => film.gatunek === wybranyGatunek
    );
  }

  const film =
    przefiltrowane[Math.floor(Math.random() * przefiltrowane.length)];

  document.getElementById("tytul").innerText = film.tytul;
  document.getElementById("opis").innerText = film.opis;
  document.getElementById("plakat").src = film.plakat;

  
  if (document.getElementById("rok")) {
    document.getElementById("rok").innerText = "Rok: " + film.rok;
    
  }
  
 const btn = document.getElementById("dodaj-watchlist");
btn.style.display = "flex";
btn.classList.remove("disabled");
  
 aktualnyFilm = film;
ustawPrzyciskWatchlist();

}
function ustawPrzyciskWatchlist() {
  const btn = document.getElementById("dodaj-watchlist");

  if (!aktualnyFilm) {
    btn.classList.add("disabled");
  } else {
    btn.classList.remove("disabled");
  }
}



document.getElementById("theme-switch").addEventListener("click", () => {
  document.body.classList.toggle("trybciemny");
});
let aktualnyFilm = null;



const panel = document.getElementById("watchlista-panel");
const header = document.getElementById("watchlista-header");

panel.addEventListener("scroll", () => {
  let scroll = panel.scrollTop;

  let opacity = 1 - scroll / 120;

  if (opacity < 0) opacity = 0;
  if (opacity > 1) opacity = 1;

  header.style.opacity = opacity;
  header.style.transform = `translateY(${scroll * -0.2}px)`;
});
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  if (currentScroll > lastScroll) {
    panel.style.transform = "translateX(100%)";
  } else {
    panel.style.transform = "translateX(0)";
  }
  lastScroll = currentScroll;
});

document
.getElementById("watchlist-btn")
.addEventListener("click", () => {

  panel.classList.add("otwarte");

  pokazWatchliste();
  

});




document
.getElementById("zamknij-watchliste")
.addEventListener("click", () => {

  panel.classList.remove("otwarte");

});
let watchlista = JSON.parse(localStorage.getItem("watchlista")) || [];

document.getElementById("dodaj-watchlist").addEventListener("click", () => {
  if (!aktualnyFilm) return;

  const juzJest = watchlista.some(
    film => film.tytul === aktualnyFilm.tytul
  );

  if (juzJest) {
    alert("Ten film już jest w watchliście!");
    return;
  }

  watchlista.push(aktualnyFilm);
  localStorage.setItem("watchlista", JSON.stringify(watchlista));

  pokazWatchliste();
});
function pokazWatchliste() {
  const kontener = document.getElementById("watchlista");
  kontener.innerHTML = "";

  watchlista.forEach((film, index) => {
    kontener.innerHTML += `
      <div class="watch-film">
        <img src="${film.plakat}">
        <div>
          <h4>${film.tytul}</h4>
          <p>${film.rok}</p>
          <button onclick="usunZWatchlisty(${index})">Usuń</button>
        </div>
      </div>
    `;
  });
}
function usunZWatchlisty(index) {
  watchlista.splice(index, 1);
  localStorage.setItem("watchlista", JSON.stringify(watchlista));
  pokazWatchliste();
}

const btn = document.getElementById("dodaj-watchlist");

btn.addEventListener("click", () => {
  if (!aktualnyFilm) return;
  btn.classList.add("disabled");
});

