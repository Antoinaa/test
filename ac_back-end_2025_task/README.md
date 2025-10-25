# Bine ați venit la AC!!

![](https://media.tenor.com/Zsx-V9fCEfcAAAAi/cecesgif-cecesgifs.gif)

Ne bucurăm să fim aici împreună și vă felicităm pentru toată dedicarea pe care a-ți arătat-o până în acest punct al procesului de recrutare! Sunteți puternici!

![](https://media1.tenor.com/m/Gr7D80ZoeNYAAAAC/congrats-nice.gif)

Dar cred că e momentul să trecem la treabă deoarece urmează o nouă etapă, sperăm că cel puțin la fel de frumoasă ca anterioarele!!!

![](https://media1.tenor.com/m/UP5wLkU8JfkAAAAC/ledragon.gif)

În primul rând, după cum puteți observa, în cadrul departamentului folosim **Git**-ul. De ce? Răspunsul este că prin intermediul său putem să punem la un loc toată munca noastră și să lucrăm **împreună** mai ușor. Gândiți-vă doar cât de greu ar fi să ne organizăm 67 de oameni pe un proiect, fără a știi cine, când și ce a lucrat!! De aceea v-am ruga să fiți atenți când explicăm diferite funcționalități Git.

![](https://media1.tenor.com/m/YpGMeJIoKrwAAAAd/67.gif)

Mai jos veți găsi o listă cu **tutorialele** și **programele** pe care vi le-am oferit acum câteva zile, în caz că doriți să le accesați mai rapid:

_Tutoriale:_

- **[JavaScript basics](https://www.codecademy.com/learn/introduction-to-javascript)**
- **[SQL basics](https://www.edureka.co/blog/sql-basics/)**
- **[SQL basics video](https://www.youtube.com/watch?v=bEtnYWuo2Bw&ab_channel=MachineLearningInterview)**
- **[NodeJS basics](https://www.youtube.com/watch?v=U8XF6AFGqlc)**

_Programe de instalat:_

- **[Visual Studio Code](https://code.visualstudio.com/)**
- **[NodeJS](https://nodejs.org/en/)**
- **[Git](https://git-scm.com/downloads)**
  `Precizare: să bifați căsuța cu Git Bash când apare`
- **[Extensia pentru VS pentru sqlite](https://marketplace.visualstudio.com/items?itemName=qwtel.sqlite-viewer)**

![](https://media1.tenor.com/m/DE5K1aQcVDsAAAAC/orez-cu.gif)

Mai întâi, trebuie să obținem materialele necesare. Pentru asta, procedăm astfel:

Deschidem linia de comandă (**CLI**), dacă utilizăm Linux,
sau **Git Bash**, dacă utilizăm Windows.

Creăm un folder nou, în care vom **clona** tot ce am pregătit pentru voi, utilizând comanda:

git clone REPO_HTTPS_ADDRESS

În cazul nostru, adresa repo-ului este:

`REPO_HTTPS_ADDRESS = https://gitlab.com/sorinmariusioan1/ac_back-end_2025_task`

După ce navigăm în folderul creat prin clonare vom observa un sub-folder nou, care conține toate fișierele din acest repository.

În acel folder se află un fișier de configurații, numit **config.js**, ce include crearea bazei de date și a tabelelor. De asemenea, veți găsi și un fișier **server.js**, unde veți lucra direct.

# Bine ați venit la CrocoSecretariat

Croco, ajutorul de nădejde al doamnelor secretare, are nevoie de ajutor în a centraliza noii profesori și a ajuta bobocii

## Cum putem să-l ajutăm?
Accesați folderul nou clonat și accesați **server.js**
- În fereastra de bash rulați comanda:
  `code .`
  O să se deschidă Visual Studio Code automat unde veți găsi fișierul în care veți lucra.

- Deschidem terminalul în Visual Studio Code și rulăm următoarea comandă:

  `npm install`

- Pentru a porni serverul folosiți comanda: `npx nodemon` sau `npm start`

- Din Visual Studio Code, accesați fișierul **server.js** și analizați problemele create de hoțul de baze de date.
- Atunci când în terminal nu se va mai află nicio eroare, accesați în browserul vostru **localhost:1234**
- În momentul în care datele actorilor vor fi introduse fără erori în tabelele din baza de date **ac_backend_2024**, vom putea continua.

  > Pentru testare încercați să aveți deschis terminalul din Studio Code. De asemenea, după modificări, nu uitați să salvați!!! **Ctrl + S**

Destul yapa yapa, cand ne punem si noi pe treaba?

![](https://media1.tenor.com/m/hmDMrE1yMAkAAAAC/when-the-coding-when-the.gif)

Știm că sunteți impacientați, deci acestea sunt task-urile pe care le aveți de făcut (toate operațiile trebuie să fie realizate atunci când este apelată ruta localhost:1234/ac din browser):

- creeați obiectele pentru cel puțin 2 profesori și 5 materii

**Notă**: Profesorul are firstName(string), lastName(string), phoneNumber(string), carBrand(string), newValue(integer), observations(string).
Materia are name(string), minAttendance(integer), creditNumber(integer), cheatingLevel(enum), examDate(date), isOptional(boolean) **teacherId trebuie să fie o valoare validă**

- afișați toate materiile care se copiază ușor

- afișați toate materiile opționale

- afișați cel mai bogat profesor

- ștergeți materia predată de cel mai sărac profesor

- faceți ca profesorii care predau la materii care se copiază greu să aibă același model de mașină

- calculați media aritmetică a bugetului profesorilor care predau materii obligatorii

- afișați profesorii care predau materii și câte predau

- schimbați numărul de prezențe minime în funcție de dificultatea de a copia (cu cât este mai greu să copiezi cu atât îți trebuie mai multe prezențe, exemplu: ["Lejereală": x1.5 prezențe, "Și da și nu": x2 prezențe, "Lasă-te vere": x3 prezențe])

- reprogramați examenele cu o săptămână mai târziu decât erau programate inițial

- Presupunand ca pentru a promova va terbuie 15 credite afisati toate combinatiile de materii pe trebuie sa le promovati ca sa treceti anul

Mult succes la codat!

![](https://media1.tenor.com/m/u97oT6yO-7sAAAAC/game-of-thrones-well.gif)

Ai realizat cu succes toți pașii?

![](https://media1.tenor.com/m/SiVPVCWblOwAAAAC/running-fast.gif)

Vă rugăm să anunțați unul dintre observatori sau să ridicați mâna pentru a preda munca depusă!

Atenție!!! Înainte de a încărca tema în **[Google Forms](https://forms.gle/s6viTunMin8cufNaA)**, asigurați-vă că ați șters folderul `node_modules`, ați arhivat proiectul și l-ați denumit corespunzător sub forma: **NUME_PRENUME_AC_BACKEND**!

**Felicitari!** Ai trecut și de acest pas!

![](https://media1.tenor.com/m/xZUiiLfAwzQAAAAC/walter-white-let-him-cook.gif)

Fiti pe faza pentru urmatoare etapa!

![](https://media1.tenor.com/m/8SW9PZgcdQUAAAAC/boxmic.gif)

