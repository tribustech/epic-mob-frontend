import type { ShopCategory } from "../shop/products";
import type { ContentFaq, ContentLink } from "./services";

/**
 * Blog articles (/blog, /blog/<slug>): practical answers to what clients ask before ordering furniture,
 * written from how the atelier really works (lib/faq-data.ts, lib/materials-data.ts, the shop). No invented
 * numbers: prices come live from the shop (a `prices` block lists the models of a category with their
 * current price), everything else is stated the same way elsewhere on the site.
 */

export interface ArticleBlock {
  heading: string;
  paragraphs: string[];
  list?: string[];
  /** list the shop models of this category with their current price */
  prices?: ShopCategory;
}

export interface BlogArticle {
  slug: string;
  title: string;
  /** <title>, when it should differ from the headline */
  seoTitle?: string;
  description: string;
  /** ISO dates */
  published: string;
  updated?: string;
  /** picture: a portfolio project (its cover) or a material (its hero) */
  cover: { portfolio?: string; material?: string };
  /** the opening paragraph */
  lede: string;
  blocks: ArticleBlock[];
  faq?: ContentFaq[];
  /** service and shop pages this article leads to */
  links: ContentLink[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "cat-costa-o-bucatarie-la-comanda",
    title: "Cât costă o bucătărie la comandă în 2026",
    seoTitle: "Cât costă o bucătărie la comandă în 2026: prețuri și ce le schimbă",
    description:
      "Ce intră în prețul unei bucătării la comandă, de la corpuri și fronturi la blat, feronerie și montaj, cu prețuri reale pentru bucătării drepte și în L, actualizate zilnic.",
    published: "2026-12-07",
    cover: { portfolio: "bucatarie-verde-menta-arin" },
    lede:
      "„Cât costă o bucătărie?” e prima întrebare pe care o primim. Răspunsul cinstit e că depinde, dar nu la întâmplare: prețul se schimbă după câțiva factori clari, pe care îi poți controla. Mai jos îi luăm pe rând și îți arătăm prețuri reale, cu montaj inclus.",
    blocks: [
      {
        heading: "Prețuri reale, cu montaj inclus",
        paragraphs: [
          "Bucătăriile din Magazinul nostru au prețul calculat cu aceleași reguli ca orice ofertă personalizată: aceleași plăci, aceeași feronerie Blum, același montaj. Prețurile de mai jos se actualizează automat, așa că sunt cele de azi.",
        ],
        prices: "bucatarii",
      },
      {
        heading: "Ce face prețul să crească sau să scadă",
        paragraphs: ["O bucătărie se calculează pe corpuri. Fiecare corp are placă, cant, feronerie și manoperă. Cei mai importanți factori:"],
        list: [
          "Lungimea și numărul de corpuri: un metru în plus înseamnă încă un corp jos și unul sus.",
          "Sertarele: un corp cu trei sertare costă mai mult decât unul cu ușă și raft, pentru că fiecare sertar are glisierele lui.",
          "Placa fronturilor: PAL melaminat e cea mai accesibilă, MDF melaminat AGT e la mijloc, MDF vopsit e cea mai scumpă.",
          "Blatul: PAL postformat sau HPL, și câte decupaje are (chiuvetă, plită).",
          "Dulapurile de sus care se deschid în sus, coloanele pentru electrocasnice încorporate și sistemele de colț.",
          "Iluminatul LED și mânerele: un profil Gola sau mânere din alamă adaugă la preț.",
        ],
      },
      {
        heading: "Ce NU e inclus de obicei",
        paragraphs: [
          "Electrocasnicele, chiuveta și bateria le alegi tu, iar noi lăsăm loc exact pentru ele și le montăm. La fel, faianța de pe spate și instalațiile noi (prize, țevi mutate) se fac separat, de obicei înainte de montaj.",
        ],
      },
      {
        heading: "Cum ajungi la prețul exact",
        paragraphs: [
          "Cel mai rapid: alegi un model din Magazin care seamănă cu ce vrei și îl modifici în Atelierul 3D. Prețul se schimbă pe loc cu fiecare centimetru și fiecare sertar. Pentru o bucătărie complet personalizată, ne trimiți măsurile sau venim noi, iar oferta vine gratuit, detaliată pe fiecare corp.",
        ],
      },
    ],
    faq: [
      {
        question: "Prețul din ofertă se mai schimbă?",
        answer: "Nu. Prețul trecut în contract rămâne fix. Se schimbă doar dacă tu modifici proiectul după semnare.",
      },
      {
        question: "Montajul se plătește separat?",
        answer: "Nu, montajul e inclus în preț, împreună cu montarea electrocasnicelor încorporate.",
      },
    ],
    links: [
      { href: "/bucatarii-la-comanda", label: "Bucătării la comandă" },
      { href: "/magazin/categorie/bucatarii", label: "Bucătării cu preț pe loc" },
      { href: "/configurator", label: "Atelierul 3D" },
    ],
  },
  {
    slug: "pal-sau-mdf",
    title: "PAL sau MDF: ce alegi pentru mobila la comandă",
    description:
      "Diferența dintre PAL melaminat, MDF melaminat, MDF înfoliat și MDF vopsit, unde merge fiecare în casă și cum alegi după buget, cameră și cât de mult folosești mobila.",
    published: "2026-12-07",
    cover: { material: "pal-melaminat" },
    lede:
      "Aproape toată mobila la comandă e făcută din plăci: PAL sau MDF, acoperite cu melamină, folie sau vopsea. Arată asemănător în poze, dar se comportă diferit la apă, la căldură și în timp. Iată pe scurt cum alegi.",
    blocks: [
      {
        heading: "PAL melaminat: baza oricărei mobile",
        paragraphs: [
          "PAL-ul e făcut din așchii de lemn presate, acoperite cu o folie melaminică dură. Are cel mai bun raport calitate-preț, rezistă la zgârieturi și vine în sute de decoruri, de la stejar la culori uni. Din PAL melaminat de 18 mm facem corpurile oricărei mobile.",
          "Slăbiciunea lui e apa la muchie: dacă un cant se ciobește lângă chiuvetă, miezul se umflă. De aceea contează cantul ABS pus pe toate muchiile.",
        ],
      },
      {
        heading: "MDF melaminat (AGT): muchii mai fine",
        paragraphs: [
          "MDF-ul e făcut din fibre fine de lemn, mai dens și mai omogen decât PAL-ul. Acoperit cu melamină, dă fronturi cu muchii mai curate, în culori moderne, mate sau lucioase. Costă mai mult decât PAL-ul și e mai greu.",
        ],
      },
      {
        heading: "MDF înfoliat: fronturi cu relief",
        paragraphs: [
          "Un MDF frezat în forma dorită, peste care se termoformează o folie PVC care acoperă și muchia. Permite fronturi clasice, cu ramă, la un preț mai mic decât vopseaua. Nu se pune lângă cuptor fără protecție termică, pentru că folia se poate desprinde la căldură.",
        ],
      },
      {
        heading: "MDF vopsit: orice culoare, cel mai frumos finisaj",
        paragraphs: [
          "MDF frezat, grunduit și vopsit în mai multe straturi. Suprafață continuă, fără muchii vizibile, în orice culoare RAL, mat, satinat sau lucios. E cel mai scump finisaj și durează mai mult la execuție, dar se poate retușa și recolora în timp.",
        ],
      },
      {
        heading: "Pe scurt, unde merge fiecare",
        paragraphs: [],
        list: [
          "Corpuri, polițe, interior de dulap: PAL melaminat.",
          "Fronturi la dulapuri, comode și bucătării cu buget atent: PAL melaminat.",
          "Fronturi moderne, mate sau lucioase: MDF melaminat AGT.",
          "Fronturi clasice cu ramă, la preț mai mic: MDF înfoliat, departe de cuptor.",
          "Orice culoare, frezări, baie cu umezeală: MDF vopsit.",
        ],
      },
    ],
    links: [
      { href: "/materiale", label: "Toate materialele, explicate" },
      { href: "/materiale/mdf-vopsit", label: "MDF vopsit" },
      { href: "/mobila-la-comanda", label: "Mobilă la comandă" },
    ],
  },
  {
    slug: "cat-costa-un-dressing-la-comanda",
    title: "Cât costă un dressing la comandă",
    description:
      "Ce influențează prețul unui dressing sau dulap la comandă: lățime, înălțime, uși glisante sau batante, oglindă, sertare. Cu prețuri reale pentru dulapuri, cu montaj inclus.",
    published: "2026-12-07",
    cover: { portfolio: "dressing-cu-oglinzi" },
    lede:
      "Un dressing la comandă e de obicei cea mai mare piesă de mobilier din casă după bucătărie. Prețul lui ține de câțiva factori simpli. Mai jos ai prețuri reale pentru dulapuri și dressinguri, cu montaj inclus.",
    blocks: [
      {
        heading: "Prețuri reale pentru dulapuri și dressinguri",
        paragraphs: ["Prețurile din Magazin sunt calculate cu aceleași reguli ca ofertele personalizate și se actualizează automat."],
        prices: "dulapuri",
      },
      {
        heading: "Ce schimbă prețul",
        paragraphs: [],
        list: [
          "Lățimea și înălțimea: un dulap până în tavan are mai multă placă, dar folosește tot spațiul.",
          "Ușile: glisantele au sistem de șine; ușile cu oglindă sau din sticlă costă mai mult decât cele din PAL.",
          "Sertarele: fiecare sertar are glisierele lui Blum, cu închidere lină.",
          "Interiorul: barele, rafturile și pantofarele trase adaugă puțin; un dressing deschis, fără uși, costă mai puțin.",
          "Fronturile: PAL melaminat, MDF melaminat AGT sau MDF vopsit.",
        ],
      },
      {
        heading: "Cum economisești fără să pierzi calitate",
        paragraphs: [
          "Păstrează feroneria bună (balamalele și glisierele sunt ce se strică primul la mobila ieftină) și economisește la fronturi: PAL melaminat în locul MDF-ului vopsit arată foarte bine pe un dulap. Rafturile în loc de sertare pe o parte din dulap scad și ele prețul.",
        ],
      },
    ],
    links: [
      { href: "/dressinguri-la-comanda", label: "Dressinguri la comandă" },
      { href: "/magazin/categorie/dulapuri-dressinguri", label: "Dulapuri cu preț pe loc" },
      { href: "/configurator", label: "Atelierul 3D" },
    ],
  },
  {
    slug: "usi-glisante-sau-batante",
    title: "Uși glisante sau batante la dulap: cum alegi",
    description:
      "Avantajele și dezavantajele ușilor glisante și batante la dulapuri și dressinguri: spațiu, acces la interior, oglindă, preț și întreținere.",
    published: "2026-12-07",
    cover: { portfolio: "dulap-hol-oglinda" },
    lede:
      "La un dulap nou, alegerea ușilor schimbă și interiorul, și camera. Ușile glisante economisesc spațiu, cele batante îți arată tot dulapul deodată. Iată cum decizi.",
    blocks: [
      {
        heading: "Uși glisante",
        paragraphs: [
          "Glisează pe șine, una prin fața celeilalte, așa că nu au nevoie de loc liber în fața dulapului. Sunt alegerea firească pe hol, în dormitoare mici sau când patul e aproape de dulap. Pot fi foarte mari, chiar până în tavan, și arată bine cu oglindă pe toată înălțimea.",
          "Minusul: vezi doar o parte din dulap odată, iar interiorul trebuie gândit ca sertarele să nu fie blocate de ușa din față.",
        ],
      },
      {
        heading: "Uși batante",
        paragraphs: [
          "Se deschid ca o ușă obișnuită, pe balamale. Vezi tot interiorul dintr-o privire și poți pune sertare oriunde. Cu balamale Blum cu închidere lină, nu se trântesc. Au nevoie de cam o lățime de ușă liberă în fața dulapului.",
        ],
      },
      {
        heading: "Pe scurt",
        paragraphs: [],
        list: [
          "Hol îngust sau pat aproape: glisante.",
          "Dormitor spațios, vrei acces la tot: batante.",
          "Vrei oglindă mare: glisante cu oglindă, sau o singură ușă batantă cu oglindă.",
          "Dressing într-o cameră separată: fără uși.",
        ],
      },
    ],
    links: [
      { href: "/dressinguri-la-comanda", label: "Dressinguri la comandă" },
      { href: "/magazin/categorie/dulapuri-dressinguri", label: "Dulapuri cu preț pe loc" },
    ],
  },
  {
    slug: "cum-masori-pentru-mobila-la-comanda",
    title: "Cum măsori camera pentru mobilă la comandă",
    description:
      "Ce măsuri să iei înainte să ceri o ofertă de mobilă la comandă: lățime, înălțime, adâncime, prize, țevi, geamuri. Ghid simplu, pas cu pas.",
    published: "2026-12-07",
    cover: { portfolio: "bucatarie-stejar-garsoniera" },
    lede:
      "Pentru o ofertă rapidă ai nevoie de câteva măsuri bune. Nu trebuie să fie perfecte (le verificăm noi înainte de producție), dar cu cât sunt mai complete, cu atât oferta e mai aproape de prețul final.",
    blocks: [
      {
        heading: "Ce îți trebuie",
        paragraphs: ["O ruletă, telefonul pentru poze și o foaie pe care desenezi peretele, chiar și de mână."],
      },
      {
        heading: "Pașii",
        paragraphs: [],
        list: [
          "Măsoară lățimea peretelui jos, la mijloc și sus. Pereții rar sunt perfect drepți; contează cea mai mică valoare.",
          "Măsoară înălțimea de la podea la tavan, în ambele capete.",
          "Notează tot ce iese din perete: țevi, centrală, calorifer, prize, întrerupătoare, ferestre, uși, cu distanța lor de la colț și de la podea.",
          "Pentru bucătărie: unde sunt apa, scurgerea, gazul și priza de la hotă.",
          "Fă poze întregi ale peretelui și din colțuri.",
        ],
      },
      {
        heading: "Ce facem noi după",
        paragraphs: [
          "Cu măsurile și pozele tale desenăm proiectul 3D și pregătim oferta. Înainte de producție verificăm măsurile, ca mobila să intre la milimetru. Dacă vrei, venim noi la măsurători: gratuit în București, iar în Ilfov și în restul țării cu un cost de deplasare pe care îl afli dinainte.",
        ],
      },
    ],
    links: [
      { href: "/cere-oferta", label: "Cere o ofertă gratuită" },
      { href: "/mobila-la-comanda", label: "Mobilă la comandă" },
    ],
  },
  {
    slug: "bucatarie-in-l-sau-dreapta",
    title: "Bucătărie în L sau dreaptă: care se potrivește la tine",
    description:
      "Când alegi o bucătărie dreaptă, pe un perete, și când una în L: spațiu, blat de lucru, colț, loc de masă și preț.",
    published: "2026-12-07",
    cover: { portfolio: "bucatarie-shaker-alba-blat-negru" },
    lede:
      "Forma bucătăriei o dictează camera, dar de multe ori ai de ales între o bucătărie dreaptă și una în L. Iată cum le compari.",
    blocks: [
      {
        heading: "Bucătăria dreaptă",
        paragraphs: [
          "Stă pe un singur perete. E cea mai simplă de folosit și de montat, nu are colț pierdut și lasă restul camerei liber. Potrivită pentru garsoniere, bucătării înguste și open space. Ca să încapă tot, urcăm până în tavan și adăugăm coloane.",
        ],
      },
      {
        heading: "Bucătăria în L",
        paragraphs: [
          "Ocupă doi pereți care se întâlnesc. Dă mai mult blat de lucru, desparte natural zona de spălat de cea de gătit și lasă loc de masă în mijloc. Colțul trebuie rezolvat bine, cu un corp de colț sau un sistem care scoate conținutul în față.",
        ],
      },
      {
        heading: "Cum alegi",
        paragraphs: [],
        list: [
          "Sub 1,6 m pe al doilea perete: de obicei dreaptă, cu o coloană în plus.",
          "Vrei loc de masă în bucătărie: în L.",
          "Gătești mult și ai nevoie de blat: în L.",
          "Open space, bucătăria trebuie să se vadă puțin: dreaptă, cu fronturi asortate la living.",
        ],
      },
    ],
    links: [
      { href: "/bucatarii-la-comanda/bucatarii-in-l", label: "Bucătării în L" },
      { href: "/bucatarii-la-comanda/bucatarii-drepte", label: "Bucătării drepte" },
      { href: "/magazin/categorie/bucatarii", label: "Bucătării cu preț pe loc" },
    ],
  },
  {
    slug: "glisiere-blum-tandem-tandembox-legrabox",
    title: "Glisiere Blum: TANDEM, TANDEMBOX sau LEGRABOX",
    description:
      "Diferențele dintre sistemele de sertare Blum TANDEM, TANDEMBOX și LEGRABOX: cum arată, ce țin și când merită fiecare la bucătărie sau dulap.",
    published: "2026-12-07",
    cover: { portfolio: "bucatarie-nuc-gola" },
    lede:
      "Sertarele sunt piesele cele mai folosite din bucătărie, de zeci de ori pe zi. Blum are mai multe sisteme, iar numele seamănă. Iată pe scurt diferențele.",
    blocks: [
      {
        heading: "TANDEM: sertar din placă, glisieră ascunsă",
        paragraphs: [
          "Glisierele TANDEM stau sub sertar, ascunse, iar sertarul în sine e făcut din placă (PAL), în aceeași culoare cu interiorul. Au extragere completă și închidere lină BLUMOTION. Sunt sistemul pe care îl folosim standard la comode, dulapuri și bucătării, pentru că sunt robuste și se potrivesc cu orice dimensiune.",
        ],
      },
      {
        heading: "TANDEMBOX: laterale metalice",
        paragraphs: [
          "Sertarul are laterale din metal, gata făcute, iar fundul și spatele sunt din placă. Arată mai tehnic, cu lateralele subțiri, și se montează repede. Potrivit pentru bucătării unde vrei aspect uniform la toate sertarele.",
        ],
      },
      {
        heading: "LEGRABOX: cel mai subțire și drept",
        paragraphs: [
          "Laterale metalice foarte subțiri și perfect drepte, în mai multe culori. E sistemul premium Blum: cel mai elegant la vedere când deschizi sertarul și cel mai scump.",
        ],
      },
      {
        heading: "Ce alegi",
        paragraphs: [
          "Pentru majoritatea caselor, TANDEM e alegerea cu cel mai bun raport calitate-preț și o folosim implicit. Dacă vrei sertare metalice la bucătărie, îți facem oferta și cu TANDEMBOX sau LEGRABOX, ca să compari.",
        ],
      },
    ],
    links: [
      { href: "/materiale#feronerie", label: "Feroneria pe care o folosim" },
      { href: "/bucatarii-la-comanda", label: "Bucătării la comandă" },
    ],
  },
  {
    slug: "mobilier-de-baie-la-comanda-ce-sa-stii",
    title: "Mobilier de baie la comandă: ce să știi înainte",
    description:
      "Ce materiale rezistă în baie, mobilier suspendat sau pe picioare, lavoar, dulap cu oglindă și nișa pentru mașina de spălat: tot ce contează la mobilierul de baie.",
    published: "2026-12-07",
    cover: { portfolio: "baie-bej-butoni-ceramica" },
    lede:
      "Baia e camera cea mai grea pentru mobilă: abur, stropi și spațiu puțin. Câteva alegeri bune la început fac diferența între o mobilă care arată la fel peste cinci ani și una care se umflă la colțuri.",
    blocks: [
      {
        heading: "Materialul",
        paragraphs: [
          "Miezul PAL-ului obișnuit se umflă dacă apa ajunge la un cant ciobit. În baie recomandăm plăci cu miez hidrofug și canturi sigilate, sau MDF vopsit, cu toate fețele lăcuite, care rezistă foarte bine la umezeală.",
        ],
      },
      {
        heading: "Suspendat sau pe picioare",
        paragraphs: [
          "Mobila suspendată lasă podeaua liberă, se curăță ușor dedesubt și face baia să pară mai mare. Are nevoie de un perete solid (cărămidă, beton) sau de întărituri în gips-carton. Pe picioare e mai simplă la montaj și ține bine departe de apa de pe jos.",
        ],
      },
      {
        heading: "Ce piese să ai în vedere",
        paragraphs: [],
        list: [
          "Corp de lavoar cu sertare, mai practic decât cu uși.",
          "Dulap cu uși oglindă deasupra lavoarului, cu LED.",
          "Coloană înaltă pentru prosoape și produse.",
          "Nișă pentru mașina de spălat, cu blat deasupra și aerisire.",
        ],
      },
    ],
    links: [
      { href: "/mobilier-baie-la-comanda", label: "Mobilier de baie la comandă" },
      { href: "/magazin/categorie/mobilier-baie", label: "Mobilier de baie cu preț pe loc" },
    ],
  },
  {
    slug: "etapele-unei-comenzi-de-mobila-la-comanda",
    title: "Cum se comandă mobila la comandă, pas cu pas",
    description:
      "Etapele unei comenzi de mobilă la comandă: consultanță, măsurători, proiect 3D, ofertă, contract și avans, producție, montaj și garanție. Cât durează fiecare.",
    published: "2026-12-07",
    cover: { portfolio: "living-perete-tv-egger-gri-casmir" },
    lede:
      "Dacă e prima dată când comanzi mobilă la comandă, e normal să nu știi la ce să te aștepți. Iată exact cum decurge o comandă la noi, de la primul mesaj până la montaj.",
    blocks: [
      {
        heading: "1. Consultanța",
        paragraphs: [
          "Ne scrii pe WhatsApp, ne suni sau completezi formularul. Discutăm ce vrei, ce buget ai și ce spațiu. Consultanța e gratuită.",
        ],
      },
      {
        heading: "2. Măsurători și proiect 3D",
        paragraphs: [
          "Ne trimiți măsurile și poze sau venim noi la măsurători. Desenăm mobila în 3D, cu materialele și culorile alese, ca să vezi exact cum va arăta.",
        ],
      },
      {
        heading: "3. Oferta",
        paragraphs: [
          "Primești oferta detaliată pe corpuri, cu materialele, feroneria și montajul trecute clar. O poți ajusta până ești mulțumit.",
        ],
      },
      {
        heading: "4. Contract și avans",
        paragraphs: [
          "Semnăm contractul, cu preț și termen fixate, și se plătește un avans, de regulă 50%. Restul se plătește la montaj.",
        ],
      },
      {
        heading: "5. Producție, livrare și montaj",
        paragraphs: [
          "Producem mobila în atelier. Livrarea și montajul se fac în 4–6 săptămâni de la confirmarea comenzii. Montăm tot, inclusiv electrocasnicele încorporate, și predăm mobila gata de folosit.",
        ],
      },
      {
        heading: "6. Garanție",
        paragraphs: ["Ai garanție 5 ani pentru tot ce montăm. Dacă ceva nu merge cum trebuie, venim și reglăm."],
      },
    ],
    links: [
      { href: "/mobila-la-comanda", label: "Mobilă la comandă" },
      { href: "/cere-oferta", label: "Cere o ofertă gratuită" },
      { href: "/intrebari-frecvente", label: "Întrebări frecvente" },
    ],
  },
  {
    slug: "cum-alegi-culorile-mobilei",
    title: "Cum alegi culorile pentru mobila la comandă",
    description:
      "Cum combini decorurile de lemn, culorile uni și finisajele mate sau lucioase la mobila la comandă, cu parchetul, pereții și restul casei.",
    published: "2026-12-07",
    cover: { portfolio: "bucatarie-verde-pesto-alama" },
    lede:
      "Culoarea mobilei o vezi în fiecare zi, ani la rând. Câteva reguli simple te ajută să alegi o combinație care arată bine și peste zece ani.",
    blocks: [
      {
        heading: "Pornește de la ce nu se schimbă",
        paragraphs: [
          "Parchetul, gresia și ușile rămân. Alege mobila în contrast cu podeaua (lemn deschis cu fronturi închise, sau invers) sau în același ton, dar nu într-un ton aproape la fel, care arată ca o greșeală.",
        ],
      },
      {
        heading: "Două culori, rar trei",
        paragraphs: [
          "Cele mai reușite combinații au un decor de lemn și o culoare uni: alb cu stejar, verde cu arin, gri cașmir cu nuc. A treia culoare vine din mânere, blat sau spate.",
        ],
      },
      {
        heading: "Mat sau lucios",
        paragraphs: [
          "Matul ascunde amprentele și arată calm. Lucios reflectă lumina și mărește optic camerele mici, dar arată fiecare atingere. La bucătării, matul e de obicei mai practic.",
        ],
      },
      {
        heading: "Încearcă înainte",
        paragraphs: [
          "În Atelierul 3D poți schimba culorile corpului și fronturilor și vezi pe loc cum arată. Pentru proiectele personalizate îți aducem mostre de decoruri.",
        ],
      },
    ],
    links: [
      { href: "/configurator", label: "Încearcă culorile în Atelierul 3D" },
      { href: "/bucatarii-la-comanda/bucatarii-colorate", label: "Bucătării colorate" },
      { href: "/portfolio", label: "Proiectele noastre" },
    ],
  },
];

export const articleBySlug = (slug: string) => BLOG_ARTICLES.find((a) => a.slug === slug);
