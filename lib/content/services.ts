import type { ShopCategory, ShopRoom } from "../shop/products";

/**
 * Service pages (/mobila-la-comanda, /bucatarii-la-comanda, …) and kitchen-style pages
 * (/bucatarii-la-comanda/<tip>): the custom work of the atelier, for searches like „bucătărie la comandă"
 * or „dressing la comandă", next to the shop's room/category pages (which sell the ready-made models).
 * Plain data (no server code), so the sitemap, llms.txt and tests can read it.
 *
 * Every fact here is one the site already states elsewhere (lib/faq-data.ts, lib/business-data.ts,
 * lib/portfolio-data.ts): national coverage, free consultation, 3D design, contract and invoice, 50% deposit,
 * delivery and assembly in 4–6 weeks, 5-year warranty, Blum hardware, assembly included. Portfolio projects are
 * linked by slug and must really show what the page says.
 */

export interface ContentFaq {
  question: string;
  answer: string;
}

export interface ContentLink {
  href: string;
  label: string;
}

export interface ContentSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface ServicePage {
  slug: string;
  /** the page address */
  path: string;
  /** the parent service, for kitchen styles */
  parent?: string;
  /** short name for links and breadcrumbs */
  name: string;
  h1: string;
  /** full <title> (absolute) */
  title: string;
  description: string;
  eyebrow: string;
  /** what the Service schema calls it */
  serviceType: string;
  /** the lead paragraph (hero) and the paragraphs under it */
  intro: string[];
  sections: ContentSection[];
  /** „Ce primești": what every project of this kind includes */
  includes: string[];
  /** portfolio projects that show this work (lib/portfolio-data.ts slugs) */
  portfolio: string[];
  /** shop models to show: by category, by room, or picked by slug */
  shop?: { category?: ShopCategory; room?: ShopRoom; slugs?: string[]; href: string; label: string };
  materials: ContentLink[];
  faq: ContentFaq[];
  /** blog articles to read next (lib/content/blog.ts slugs) */
  articles: string[];
}

const PAL: ContentLink = { href: "/materiale/pal-melaminat", label: "PAL melaminat: ce e și unde se potrivește" };
const MDF_MELAMINAT: ContentLink = { href: "/materiale/mdf-melaminat", label: "MDF melaminat (AGT)" };
const MDF_INFOLIAT: ContentLink = { href: "/materiale/mdf-infoliat", label: "MDF înfoliat, pentru fronturi frezate" };
const MDF_VOPSIT: ContentLink = { href: "/materiale/mdf-vopsit", label: "MDF vopsit, în orice culoare" };
const HARDWARE: ContentLink = { href: "/materiale#feronerie", label: "Feroneria Blum, cu închidere lină" };
const HANDLES: ContentLink = { href: "/materiale#manere", label: "Mânere, profil Gola și push-to-open" };
const LIGHTING: ContentLink = { href: "/materiale#iluminat", label: "Iluminat LED în mobilier" };

/** The same five steps on every service page (lib/faq-data.ts: „Cum decurge procesul"). */
export const PROCESS_STEPS: { title: string; text: string }[] = [
  { title: "Consultanță gratuită", text: "Ne spui ce vrei și ne trimiți măsurile, poze sau planul. Putem discuta la telefon, pe WhatsApp sau la tine acasă." },
  { title: "Proiect 3D și ofertă", text: "Desenăm mobila în 3D, cu materialele și feroneria alese, și primești oferta detaliată, pe corpuri." },
  { title: "Contract și avans", text: "Semnăm contractul, cu termen și preț fixate. De regulă se plătește un avans de 50%." },
  { title: "Producție în atelier", text: "Debităm, cantuim și asamblăm corpurile. Livrarea și montajul vin în 4–6 săptămâni de la confirmare." },
  { title: "Montaj și garanție", text: "Montăm tot, inclusiv electrocasnicele încorporate, și predăm mobila gata de folosit, cu garanție 5 ani." },
];

const COMMON_INCLUDES = [
  "Consultanță gratuită, măsurători gratuite în București",
  "Proiect 3D înainte de semnare",
  "Feronerie Blum cu închidere lină",
  "Transport și montaj incluse în preț",
  "Contract, factură și garanție 5 ani",
];

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "mobila-la-comanda",
    path: "/mobila-la-comanda",
    name: "Mobilă la comandă",
    h1: "Mobilă la comandă, făcută pe măsura casei tale",
    title: "Mobilă la comandă pe măsură: bucătării, dressinguri, living | Epic Mob",
    description:
      "Atelier de mobilă la comandă: bucătării, dressinguri, living, dormitor și baie, proiectate 3D și făcute pe măsură, cu feronerie Blum, montaj inclus și garanție 5 ani. Lucrăm în toată țara.",
    eyebrow: "Atelier · Mobilă la comandă",
    serviceType: "Mobilă la comandă",
    intro: [
      "Facem mobilă la comandă pentru apartamente și case: bucătării, dressinguri, living, dormitor, baie, hol și birou. Fiecare piesă e desenată pe măsurile tale, produsă în atelier și montată de echipa noastră.",
      "Lucrăm din 2019 și avem peste 80 de proiecte predate. Pornim de la o discuție gratuită, desenăm totul în 3D, iar oferta vine detaliată pe fiecare corp, ca să știi exact pentru ce plătești.",
    ],
    sections: [
      {
        heading: "De ce mobilă la comandă și nu mobilă gata făcută",
        paragraphs: [
          "Mobila de serie vine în câteva lățimi fixe. În casele reale, pereții au 2,73 m, nu 2,40, iar între dulap și tavan rămân 30 de centimetri de praf. Mobila la comandă folosește tot spațiul: până în tavan, în nișe, sub geamuri, pe lângă stâlpi și țevi.",
          "Alegi și interiorul. Câte sertare, unde stă bara de haine, cât de înalt e raftul pentru oale, unde intră aspiratorul. Iar culoarea fronturilor o potrivești cu parchetul și cu pereții, nu cu ce era pe stoc.",
        ],
      },
      {
        heading: "Ce putem face",
        paragraphs: ["Orice mobilier din plăci de lemn, pentru orice cameră:"],
        list: [
          "Bucătării drepte, în L sau în U, cu sau fără mânere",
          "Dressinguri și dulapuri cu uși glisante, batante sau cu oglindă",
          "Pereți TV, comode, biblioteci și separatoare pentru living",
          "Mobilier de baie: lavoar, dulap cu oglindă, coloane, nișă pentru mașina de spălat",
          "Dulapuri de hol, pantofare, cuiere și corpuri suspendate",
          "Birouri, mobilier pentru camera copilului și spălătorii",
        ],
      },
      {
        heading: "Preț fix, pe corpuri, înainte să semnezi",
        paragraphs: [
          "Prețul depinde de dimensiuni, de placa aleasă pentru fronturi și de feronerie. Ca să ai un punct de pornire, în Magazin găsești modele cu prețul afișat pe loc, iar în Atelierul 3D poți schimba dimensiunile și vezi prețul nou imediat.",
          "Pentru un proiect complet personalizat primești o ofertă scrisă, pe corpuri, cu materialele și feroneria trecute clar. Prețul din contract nu se mai schimbă.",
        ],
      },
    ],
    includes: COMMON_INCLUDES,
    portfolio: ["bucatarie-nuc-gola", "dressing-cu-oglinzi", "living-perete-tv-egger-gri-casmir", "baie-bej-butoni-ceramica", "hol-panou-sipci-gri-oliv", "birou-dublu-pal-egger"],
    materials: [PAL, MDF_MELAMINAT, MDF_VOPSIT, HARDWARE],
    faq: [
      {
        question: "Cât costă mobila la comandă?",
        answer:
          "Depinde de dimensiuni, de materialul fronturilor și de feronerie. Modelele din Magazin au prețul afișat, cu montaj inclus. Pentru un proiect personalizat primești gratuit o ofertă detaliată, pe corpuri.",
      },
      {
        question: "În cât timp e gata mobila?",
        answer: "Livrarea și montajul se fac în 4–6 săptămâni de la confirmarea comenzii. Termenul exact îl trecem în contract.",
      },
      {
        question: "Lucrați și în afara Bucureștiului?",
        answer: "Da, lucrăm în toată țara. Proiectarea se poate face și la distanță, iar livrarea și montajul le organizăm pentru locația ta.",
      },
      {
        question: "Ce garanție are mobila?",
        answer: "Garanție 5 ani pentru tot ce montăm. Folosim feronerie Blum pe sertare și balamale.",
      },
    ],
    articles: ["etapele-unei-comenzi-de-mobila-la-comanda", "pal-sau-mdf", "cum-masori-pentru-mobila-la-comanda"],
  },
  {
    slug: "bucatarii-la-comanda",
    path: "/bucatarii-la-comanda",
    name: "Bucătării la comandă",
    h1: "Bucătării la comandă, pe măsura spațiului tău",
    title: "Bucătării la comandă: drepte, în L, moderne sau clasice | Epic Mob",
    description:
      "Bucătării la comandă proiectate 3D: drepte, în L sau în U, cu fronturi din PAL, MDF melaminat sau MDF vopsit, feronerie Blum, montaj și electrocasnice încorporate incluse. Garanție 5 ani.",
    eyebrow: "Atelier · Bucătării",
    serviceType: "Bucătării la comandă",
    intro: [
      "Bucătăria e mobila la care contează fiecare centimetru. O desenăm pe măsurile tale, în jurul țevilor, al centralei și al geamului, cu loc exact pentru electrocasnicele pe care le ai sau pe care le alegi.",
      "Facem bucătării drepte, în L și în U, cu mânere sau complet fără, în culori uni, cu aspect de lemn sau vopsite în culoarea pe care o vrei. Montajul, inclusiv al electrocasnicelor încorporate, e inclus în preț.",
    ],
    sections: [
      {
        heading: "Cum alegem forma bucătăriei",
        paragraphs: [
          "Forma o dictează camera. Pe un singur perete (bucătărie dreaptă) e soluția pentru garsoniere și bucătării înguste. În L folosește colțul și lasă loc de masă. În U înconjoară bucătarul și dă cel mai mult blat. Pentru fiecare, ținem cont de triunghiul chiuvetă, plită, frigider, ca să nu faci pași inutili.",
          "Colțul e locul cel mai greu de folosit. Îl rezolvăm cu corpuri de colț cu acces din față, cu sertare sau cu sisteme de colț, în funcție de buget.",
        ],
      },
      {
        heading: "Fronturi, blat și feronerie",
        paragraphs: [
          "Corpurile sunt din PAL melaminat de 18 mm. Fronturile le alegi din PAL melaminat (cel mai bun raport calitate-preț), MDF melaminat AGT (mat sau lucios, cu muchii fine) sau MDF vopsit (orice culoare RAL, inclusiv frezat). Blatul e de 38 mm, din PAL postformat sau HPL, în funcție de cât de mult gătești și de buget.",
          "Toate sertarele merg pe glisiere Blum cu închidere lină, iar dulapurile de sus se pot deschide în sus, cu mecanisme Blum AVENTOS sau cu pistoane. Sub corpurile de sus montăm, dacă vrei, bandă LED pe profil de aluminiu.",
        ],
      },
      {
        heading: "Electrocasnice și instalații",
        paragraphs: [
          "Poți aduce electrocasnicele tale sau le alegi pe parcurs: lăsăm loc exact pentru cuptor, microunde, frigider încorporat, mașina de spălat vase și hotă. La montaj le încastrăm și facem adaptările necesare la instalații.",
        ],
      },
    ],
    includes: [
      "Proiect 3D gratuit, măsurători gratuite în București",
      "Corpuri din PAL de 18 mm, cant ABS pe toate muchiile",
      "Sertare pe glisiere Blum cu închidere lină",
      "Decupaje pentru chiuvetă și plită",
      "Montajul mobilei și al electrocasnicelor încorporate",
      "Contract, factură și garanție 5 ani",
    ],
    portfolio: ["bucatarie-nuc-gola", "bucatarie-verde-menta-arin", "bucatarie-shaker-alba-blat-negru", "bucatarie-alba-marmura", "bucatarie-verde-pesto-alama", "bucatarie-stejar-garsoniera"],
    shop: { category: "bucatarii", href: "/magazin/categorie/bucatarii", label: "Bucătării cu preț pe loc" },
    materials: [PAL, MDF_MELAMINAT, MDF_VOPSIT, HARDWARE, HANDLES, LIGHTING],
    faq: [
      {
        question: "Cât costă o bucătărie la comandă?",
        answer:
          "Prețul depinde de lungime, de numărul de sertare, de fronturi și de blat. În Magazin vezi bucătării drepte și în L cu prețul afișat, montaj inclus. Pentru bucătăria ta exactă primești o ofertă gratuită, pe corpuri.",
      },
      {
        question: "Electrocasnicele sunt incluse?",
        answer:
          "Nu le vindem noi, dar le montăm. Lași loc pentru cele pe care le ai sau ne spui modelele alese, iar noi lăsăm nișele exact pe dimensiunile lor și le încastrăm la montaj.",
      },
      {
        question: "Ce blat recomandați?",
        answer:
          "Pentru cele mai multe bucătării, un blat PAL postformat de 38 mm e rezistent și accesibil. Dacă gătești mult, un blat HPL rezistă mai bine la apă, la căldură și la zgârieturi.",
      },
      {
        question: "Cât durează montajul?",
        answer: "De regulă una-două zile pentru o bucătărie obișnuită. Livrarea și montajul vin în 4–6 săptămâni de la confirmarea comenzii.",
      },
    ],
    articles: ["cat-costa-o-bucatarie-la-comanda", "bucatarie-in-l-sau-dreapta", "glisiere-blum-tandem-tandembox-legrabox"],
  },
  {
    slug: "dressinguri-la-comanda",
    path: "/dressinguri-la-comanda",
    name: "Dressinguri la comandă",
    h1: "Dressinguri și dulapuri la comandă",
    title: "Dressinguri și dulapuri la comandă, cu uși glisante sau oglindă | Epic Mob",
    description:
      "Dressinguri și dulapuri la comandă, pe toată lățimea și înălțimea peretelui: uși glisante, batante sau cu oglindă, interior gândit de tine, feronerie Blum, montaj inclus, garanție 5 ani.",
    eyebrow: "Atelier · Dressinguri",
    serviceType: "Dressinguri și dulapuri la comandă",
    intro: [
      "Un dressing la comandă ia tot peretele, de la podea până în tavan, și îl împarte exact după hainele tale: bare scurte pentru cămăși, bare lungi pentru rochii și paltoane, sertare pentru lenjerie, rafturi pentru pulovere.",
      "Facem dulapuri de dormitor, de hol și de mansardă, dressinguri deschise și dulapuri cu nișă pentru televizor. Ușile pot fi glisante, batante, cu oglindă sau din sticlă.",
    ],
    sections: [
      {
        heading: "Uși glisante, batante sau fără uși",
        paragraphs: [
          "Ușile glisante nu cer loc în fața dulapului, așa că sunt alegerea firească pe hol sau când patul e aproape. Ușile batante deschid tot dulapul deodată și au balamale Blum cu închidere lină. Un dressing deschis, fără uși, merge într-o cameră separată sau într-o nișă.",
          "Oglinda pe toată înălțimea ușii mărește optic camera și te scutește de o oglindă separată. Ușile cu oglindă le facem pe corp alb, ca să arate curat.",
        ],
      },
      {
        heading: "Interiorul, după hainele tale",
        paragraphs: [
          "Înainte de proiect te întrebăm ce ai de pus: câte paltoane, câte perechi de pantofi, dacă vrei loc pentru valize sau pentru aspirator. Din răspunsuri ies compartimentele. Sertarele merg pe glisiere Blum TANDEM cu închidere lină, iar adâncimea de 55–60 cm lasă umerașele să stea drept.",
        ],
      },
      {
        heading: "Pe mansardă și în nișe",
        paragraphs: [
          "Sub acoperiș sau în jurul unui stâlp, mobila de serie nu are cum să se potrivească. Măsurăm înclinația și desenăm corpurile să urmeze tavanul, ca să nu rămână spațiu pierdut.",
        ],
      },
    ],
    includes: [
      "Proiect 3D gratuit, măsurători gratuite în București",
      "Interior împărțit după ce ai de depozitat",
      "Sertare pe glisiere Blum TANDEM cu închidere lină",
      "Uși glisante, batante, cu oglindă sau din sticlă",
      "Montaj inclus, garanție 5 ani",
    ],
    portfolio: ["dressing-cu-oglinzi", "dressing-tv-integrat", "dulap-hol-oglinda"],
    shop: { category: "dulapuri", href: "/magazin/categorie/dulapuri-dressinguri", label: "Dulapuri cu preț pe loc" },
    materials: [PAL, MDF_MELAMINAT, HARDWARE, HANDLES],
    faq: [
      {
        question: "Cât costă un dressing la comandă?",
        answer:
          "Depinde de lățime, înălțime, numărul de sertare și tipul ușilor. În Magazin găsești dulapuri și dressinguri cu prețul afișat, montaj inclus, pe care le poți modifica în Atelierul 3D.",
      },
      {
        question: "Ce adâncime trebuie să aibă un dulap de haine?",
        answer:
          "55–60 cm, ca umerașele să stea drept. Pe hol, unde spațiul e mic, putem face dulapuri de 35–40 cm cu bară frontală sau doar cu rafturi.",
      },
      {
        question: "Faceți dulapuri până în tavan?",
        answer: "Da. Le facem până în tavan, cu un rând de corpuri sus pentru lucrurile folosite rar, ca să nu rămână spațiu pierdut deasupra.",
      },
    ],
    articles: ["cat-costa-un-dressing-la-comanda", "usi-glisante-sau-batante", "pal-sau-mdf"],
  },
  {
    slug: "mobila-living-la-comanda",
    path: "/mobila-living-la-comanda",
    name: "Mobilă de living la comandă",
    h1: "Mobilă de living la comandă",
    title: "Mobilă de living la comandă: perete TV, comode, biblioteci | Epic Mob",
    description:
      "Pereți TV placați, comode TV, biblioteci și separatoare de cameră, făcute la comandă pe măsura livingului tău, cu cabluri ascunse și feronerie Blum. Montaj inclus, garanție 5 ani.",
    eyebrow: "Atelier · Living",
    serviceType: "Mobilă de living la comandă",
    intro: [
      "Livingul e camera în care se vede cel mai mult mobila. Facem pereți TV placați până în tavan, comode TV lungi pe picioare sau suspendate, biblioteci și separatoare care împart camera fără să ia lumina.",
      "Ascundem cablurile în perete sau în spatele panourilor, lăsăm loc pentru boxe, console și viniluri, și potrivim culorile cu parchetul și cu canapeaua.",
    ],
    sections: [
      {
        heading: "Peretele TV",
        paragraphs: [
          "Un perete TV placat cu PAL sau MDF vopsit adună televizorul, comoda și rafturile într-o singură piesă. Firele trec prin spatele panourilor, iar televizorul stă aproape de perete. Putem adăuga profile de aluminiu, nișe cu LED sau un dulap înalt alături, pentru tot ce nu vrei la vedere.",
        ],
      },
      {
        heading: "Comode, biblioteci și separatoare",
        paragraphs: [
          "Comodele TV le facem pe picioare sau suspendate, ca să rămână podeaua liberă. Bibliotecile pot fi deschise, cu uși jos sau cu sertare, iar separatoarele dintre living și bucătărie sau hol lasă lumina să treacă.",
        ],
      },
    ],
    includes: COMMON_INCLUDES,
    portfolio: ["living-perete-tv-egger-gri-casmir", "living-comoda-tv-biblioteca-crem", "living-mdf-vopsit-ardezie", "hol-panou-sipci-gri-oliv"],
    shop: { room: "living", href: "/magazin/camera/living", label: "Mobilă de living cu preț pe loc" },
    materials: [PAL, MDF_VOPSIT, HARDWARE, LIGHTING],
    faq: [
      {
        question: "Se pot ascunde cablurile televizorului?",
        answer: "Da. La un perete TV placat, cablurile trec prin spatele panourilor până la comodă, unde lăsăm decupaje pentru prize și aparate.",
      },
      {
        question: "Comoda TV pe picioare sau suspendată?",
        answer:
          "Suspendată lasă podeaua liberă și face camera să pară mai mare, dar cere un perete care ține prinderea. Pe picioare e mai simplă la montaj și ține orice greutate.",
      },
    ],
    articles: ["pal-sau-mdf", "cum-alegi-culorile-mobilei"],
  },
  {
    slug: "mobila-dormitor-la-comanda",
    path: "/mobila-dormitor-la-comanda",
    name: "Mobilă de dormitor la comandă",
    h1: "Mobilă de dormitor la comandă",
    title: "Mobilă de dormitor la comandă: dulapuri, comode, noptiere | Epic Mob",
    description:
      "Dulapuri pe toată lățimea peretelui, comode, noptiere și corpuri suspendate peste pat, făcute la comandă pe măsura dormitorului tău. Feronerie Blum, montaj inclus, garanție 5 ani.",
    eyebrow: "Atelier · Dormitor",
    serviceType: "Mobilă de dormitor la comandă",
    intro: [
      "În dormitor, mobila trebuie să țină multe și să se vadă puțin. Facem dulapuri pe tot peretele, comode cu sertare, noptiere și corpuri suspendate peste pat, toate în aceeași culoare.",
      "Fiecare piesă e făcută pe măsura camerei: dulapul până în tavan, noptierele pe înălțimea patului tău, comoda pe lățimea dintre ușă și geam.",
    ],
    sections: [
      {
        heading: "Un singur set, făcut pentru camera ta",
        paragraphs: [
          "Când dulapul, comoda și noptierele vin din același atelier, decorurile se potrivesc exact. Alegi un decor de lemn pentru corp și unul uni pentru fronturi, sau invers, și le păstrăm pe toate piesele.",
          "Peste pat putem pune un rând de corpuri suspendate sau un panou cu lumini de citit, iar în dulap, oglindă pe ușă, ca să nu mai cauți loc pentru una separată.",
        ],
      },
    ],
    includes: COMMON_INCLUDES,
    portfolio: ["dormitor-comoda-mustar", "dressing-cu-oglinzi", "dressing-tv-integrat"],
    shop: { room: "dormitor", href: "/magazin/camera/dormitor", label: "Mobilă de dormitor cu preț pe loc" },
    materials: [PAL, MDF_VOPSIT, HARDWARE, HANDLES],
    faq: [
      {
        question: "Pot comanda doar noptierele sau doar comoda?",
        answer: "Da. Facem și piese singure. În Magazin găsești comode și noptiere cu prețul afișat, pe care le poți modifica în Atelierul 3D.",
      },
      {
        question: "Ce înălțime trebuie să aibă noptiera?",
        answer: "Cam la nivelul saltelei, de obicei 45–60 cm. O facem pe înălțimea patului tău, ca să ajungi ușor la ea.",
      },
    ],
    articles: ["usi-glisante-sau-batante", "cat-costa-un-dressing-la-comanda", "cum-alegi-culorile-mobilei"],
  },
  {
    slug: "mobilier-baie-la-comanda",
    path: "/mobilier-baie-la-comanda",
    name: "Mobilier de baie la comandă",
    h1: "Mobilier de baie la comandă",
    title: "Mobilier de baie la comandă: lavoar, dulap cu oglindă, coloane | Epic Mob",
    description:
      "Mobilier de baie la comandă: corp de lavoar cu sertare, dulap cu oglindă, coloane și nișă pentru mașina de spălat, din plăci rezistente la umezeală, cu canturi sigilate. Montaj inclus, garanție 5 ani.",
    eyebrow: "Atelier · Baie",
    serviceType: "Mobilier de baie la comandă",
    intro: [
      "Băile sunt mici și pline de țevi, așa că mobila de serie rar se potrivește. Facem corpuri de lavoar suspendate sau pe picioare, dulapuri cu oglindă, coloane înalte și nișe pentru mașina de spălat, pe măsura băii tale.",
      "Umezeala e principalul dușman al mobilei de baie. Alegem plăcile și finisajele în funcție de cât abur e în baie și sigilăm toate canturile.",
    ],
    sections: [
      {
        heading: "Ce material merge în baie",
        paragraphs: [
          "Miezul de PAL se umflă dacă apa ajunge la un cant ciobit, așa că în baie recomandăm plăci cu miez hidrofug și sigilăm bine toate canturile. MDF-ul vopsit, cu toate fețele lăcuite, rezistă foarte bine la umezeală și poate avea orice culoare.",
          "Lângă duș și sub lavoar contează și detaliile: decupaje etanșe pentru sifon, picioare sau prindere pe perete care țin corpul departe de apa de pe jos, aerisire pentru nișa mașinii de spălat.",
        ],
      },
      {
        heading: "Spălătorii și nișe",
        paragraphs: [
          "Facem și spălătorii întregi: dulapuri din podea până în tavan, loc pentru mașina de spălat și uscător, blat pentru împăturit rufe și depozitare pentru detergenți și aspirator.",
        ],
      },
    ],
    includes: [
      "Proiect 3D gratuit, măsurători gratuite în București",
      "Plăci potrivite pentru umezeală, canturi sigilate",
      "Decupaj pentru lavoar și sifon",
      "Sertare pe glisiere Blum TANDEM cu închidere lină",
      "Montaj inclus, garanție 5 ani",
    ],
    portfolio: ["baie-bej-butoni-ceramica", "baie-verde-petrol-litiera-pisica", "spalatorie-depozitare-nuc-kastamonu"],
    shop: { category: "baie", href: "/magazin/categorie/mobilier-baie", label: "Mobilier de baie cu preț pe loc" },
    materials: [PAL, MDF_VOPSIT, HARDWARE],
    faq: [
      {
        question: "Lavoarul și bateria sunt incluse?",
        answer: "Nu. Ne spui ce lavoar ai ales și decupăm blatul exact pentru el. La montaj fixăm mobila, iar lavoarul și bateria le montează instalatorul tău.",
      },
      {
        question: "Mobila suspendată ține?",
        answer: "Da, pe pereți de cărămidă sau beton. Pe pereți de gips-carton avem nevoie de întărituri în perete, puse înainte de finisaj.",
      },
    ],
    articles: ["mobilier-de-baie-la-comanda-ce-sa-stii", "pal-sau-mdf"],
  },
  {
    slug: "mobila-la-comanda-bucuresti",
    path: "/mobila-la-comanda-bucuresti",
    name: "Mobilă la comandă București",
    h1: "Mobilă la comandă în București și Ilfov",
    title: "Mobilă la comandă București: bucătării, dressinguri, living | Epic Mob",
    description:
      "Mobilă la comandă în București și Ilfov: bucătării, dressinguri, living și baie, proiectate 3D, cu feronerie Blum, montaj inclus și garanție 5 ani. Consultanță gratuită, măsurători gratuite în București.",
    eyebrow: "Atelier · București",
    serviceType: "Mobilă la comandă",
    intro: [
      "Facem mobilă la comandă pentru apartamente și case din București și Ilfov: bucătării, dressinguri, living, dormitor și baie, desenate pe măsurile tale și montate de echipa noastră.",
      "În București venim gratuit la măsurători, discutăm pe loc materialele și pregătim proiectul 3D și oferta detaliată. În Ilfov și în restul țării venim și noi, cu un cost de deplasare stabilit dinainte.",
    ],
    sections: [
      {
        heading: "Blocuri vechi, apartamente noi, case",
        paragraphs: [
          "În blocurile vechi pereții rar sunt drepți și țevile sunt unde nu te aștepți. În apartamentele noi, nișele și stâlpii schimbă planul. Mobila la comandă se potrivește cu ce găsim, nu cu un plan ideal: măsurăm, desenăm în jurul obstacolelor și reglăm totul la montaj.",
        ],
      },
      {
        heading: "Cum lucrăm",
        paragraphs: [
          "După o discuție gratuită venim la măsurători (gratuit în București), desenăm totul în 3D și primești oferta pe corpuri. Semnăm contractul, iar livrarea și montajul vin în 4–6 săptămâni. Lucrăm și în restul țării, cu proiectare la distanță.",
        ],
      },
    ],
    includes: COMMON_INCLUDES,
    portfolio: ["living-perete-tv-egger-gri-casmir", "bucatarie-verde-menta-arin", "dressing-cu-oglinzi", "bucatarie-cappuccino-piatra-neagra"],
    materials: [PAL, MDF_MELAMINAT, MDF_VOPSIT, HARDWARE],
    faq: [
      {
        question: "Veniți la măsurători în Ilfov?",
        answer: "Da, venim în Ilfov și oriunde în țară, cu un cost de deplasare pe care ți-l spunem dinainte. Poți să ne trimiți și tu măsurile și pozele, iar noi le verificăm înainte de producție.",
      },
      {
        question: "Măsurătorile se plătesc?",
        answer: "În București, nu: consultanța și măsurătorile sunt gratuite, iar oferta o primești fără obligații. În afara Bucureștiului, deplasarea se plătește, iar costul îl afli dinainte.",
      },
    ],
    articles: ["etapele-unei-comenzi-de-mobila-la-comanda", "cum-masori-pentru-mobila-la-comanda"],
  },
];

/** Kitchen styles, under /bucatarii-la-comanda/<tip>. Each links only to projects that show that style. */
const KITCHEN_STYLES: Omit<ServicePage, "path" | "parent" | "serviceType" | "includes" | "materials">[] = [
  {
    slug: "bucatarii-in-l",
    name: "Bucătării în L",
    h1: "Bucătării în L la comandă",
    title: "Bucătării în L la comandă, pe colț, pe măsură | Epic Mob",
    description:
      "Bucătării în L la comandă: folosim colțul cu corpuri cu acces ușor, lăsăm loc de masă și punem chiuveta, plita și frigiderul unde e comod. Proiect 3D, feronerie Blum, montaj inclus.",
    eyebrow: "Bucătării · În L",
    intro: [
      "Bucătăria în L ocupă doi pereți care se întâlnesc într-un colț. E forma cea mai des cerută, pentru că dă mult blat și lasă mijlocul camerei liber pentru masă.",
      "Pe un perete punem de obicei chiuveta și mașina de spălat vase, pe celălalt plita și cuptorul, iar frigiderul la un capăt. Așa rămâne loc de lucru între ele.",
    ],
    sections: [
      {
        heading: "Ce facem cu colțul",
        paragraphs: [
          "Colțul e locul unde se pierde cel mai ușor spațiul. Îl rezolvăm cu un corp de colț cu ușă dublă, cu un corp orb care lasă loc corpului vecin, sau cu sisteme de colț care scot conținutul în față, după buget.",
          "Sus, în colț, punem un corp de colț sau lăsăm un raft deschis, ca să nu se lovească ușile între ele.",
        ],
      },
    ],
    portfolio: ["bucatarie-nuc-gola", "bucatarie-shaker-alba-blat-negru", "bucatarie-verde-pesto-alama", "bucatarie-verde-menta-arin"],
    shop: { slugs: ["bucatarie-l-270", "bucatarie-l-frigider-300"], href: "/magazin/categorie/bucatarii", label: "Bucătării în L cu preț pe loc" },
    faq: [
      {
        question: "Cât de lung trebuie să fie fiecare perete?",
        answer:
          "Cam de la 1,6 m pe fiecare latură, ca să încapă colțul, chiuveta și plita cu blat de lucru între ele. Sub atât, o bucătărie dreaptă e de obicei mai practică.",
      },
      {
        question: "Unde pun frigiderul?",
        answer: "La un capăt al L-ului, într-o coloană sau liber, ca să nu taie blatul în două. Pe lângă el poate veni o coloană cu cuptor și microunde.",
      },
    ],
    articles: ["bucatarie-in-l-sau-dreapta", "cat-costa-o-bucatarie-la-comanda"],
  },
  {
    slug: "bucatarii-drepte",
    name: "Bucătării drepte",
    h1: "Bucătării drepte, pe un singur perete",
    title: "Bucătării drepte la comandă, pe un perete | Epic Mob",
    description:
      "Bucătării drepte la comandă, pe un singur perete: pentru garsoniere, bucătării înguste sau open space. Coloane până în tavan, sertare Blum, montaj inclus, garanție 5 ani.",
    eyebrow: "Bucătării · Drepte",
    intro: [
      "Bucătăria dreaptă stă pe un singur perete. E potrivită pentru bucătăriile înguste, pentru garsoniere și pentru open space-urile în care bucătăria trebuie să lase restul camerei liber.",
      "Ca să încapă tot, urcăm cu dulapurile până în tavan și adăugăm coloane pentru frigider, cuptor și cămară.",
    ],
    sections: [
      {
        heading: "Cum facem loc pentru tot",
        paragraphs: [
          "Pe un singur perete, fiecare corp contează. Punem sertare în loc de uși jos, ca să vezi tot conținutul, dulapuri de sus cu deschidere în sus și un rând de corpuri până în tavan pentru lucrurile folosite rar.",
          "O coloană înaltă la capăt poate ține frigiderul încorporat sau cuptorul și microundele la înălțimea ochilor.",
        ],
      },
    ],
    portfolio: ["bucatarie-alba-marmura", "bucatarie-stejar-garsoniera"],
    shop: {
      slugs: ["bucatarie-240", "bucatarie-260", "bucatarie-frigider-300", "bucatarie-coloane-380"],
      href: "/magazin/categorie/bucatarii",
      label: "Bucătării drepte cu preț pe loc",
    },
    faq: [
      {
        question: "Ce lungime minimă are o bucătărie dreaptă?",
        answer: "Se poate face de la cam 1,8 m, cu chiuvetă, plită și un sertar. De la 2,4 m încolo ai loc și de mașină de spălat vase și de blat de lucru comod.",
      },
    ],
    articles: ["bucatarie-in-l-sau-dreapta", "cat-costa-o-bucatarie-la-comanda"],
  },
  {
    slug: "bucatarii-moderne",
    name: "Bucătării moderne",
    h1: "Bucătării moderne la comandă",
    title: "Bucătării moderne la comandă, fără mânere sau cu profil Gola | Epic Mob",
    description:
      "Bucătării moderne la comandă: fronturi drepte, mate sau lucioase, fără mânere, cu profil Gola sau push-to-open, iluminat LED și electrocasnice încorporate. Proiect 3D și montaj incluse.",
    eyebrow: "Bucătării · Moderne",
    intro: [
      "O bucătărie modernă înseamnă linii drepte, fronturi curate și cât mai puține detalii la vedere. De cele mai multe ori, fără mânere: cu profil Gola încastrat în corp sau cu deschidere prin apăsare.",
      "Electrocasnicele se încastrează, iar lumina vine din benzi LED ascunse sub corpurile de sus.",
    ],
    sections: [
      {
        heading: "Fără mânere: Gola sau push-to-open",
        paragraphs: [
          "Profilul Gola e o canelură de aluminiu între fronturi, în care prinzi ușa cu degetele. Arată ca o linie continuă pe toată bucătăria. Push-to-open deschide ușa sau sertarul la o apăsare și lasă frontul complet curat.",
          "Ambele merg cu fronturi din PAL, MDF melaminat AGT sau MDF vopsit. Le combinăm des cu un decor de lemn pe câteva corpuri, ca bucătăria să nu fie rece.",
        ],
      },
    ],
    portfolio: ["bucatarie-nuc-gola", "bucatarie-alba-marmura", "bucatarie-cappuccino-piatra-neagra"],
    shop: { category: "bucatarii", href: "/magazin/categorie/bucatarii", label: "Bucătării cu preț pe loc" },
    faq: [
      {
        question: "Profilul Gola e mai scump decât mânerele?",
        answer: "Da, puțin: profilul se montează în corp pe toată lungimea și cere corpuri adaptate. În schimb nu mai plătești mânerele, iar bucătăria arată mai curat.",
      },
    ],
    articles: ["cat-costa-o-bucatarie-la-comanda", "cum-alegi-culorile-mobilei"],
  },
  {
    slug: "bucatarii-albe",
    name: "Bucătării albe",
    h1: "Bucătării albe la comandă",
    title: "Bucătării albe la comandă: mat, lucios sau shaker | Epic Mob",
    description:
      "Bucătării albe la comandă, în alb mat, lucios sau shaker, combinate cu lemn, marmură sau blat negru. Fronturi PAL, AGT sau MDF vopsit, feronerie Blum, montaj inclus.",
    eyebrow: "Bucătării · Albe",
    intro: [
      "Albul face bucătăria să pară mai mare și mai luminoasă, iar cu el merge orice blat și orice spate. E alegerea sigură pentru o bucătărie pe care vrei să o ai mulți ani.",
      "Ca să nu fie rece, îl combinăm cu un decor de lemn, cu marmură pe spate sau cu un blat negru.",
    ],
    sections: [
      {
        heading: "Ce alb alegi",
        paragraphs: [
          "Albul mat ascunde amprentele și arată calm. Albul lucios reflectă lumina și mărește optic bucătăria, dar se vede fiecare atingere. Pe MDF vopsit poți alege exact nuanța: alb rece, alb cald, ivoire.",
          "Un front shaker alb, cu ramă, dă un aer clasic chiar și într-o bucătărie mică.",
        ],
      },
    ],
    portfolio: ["bucatarie-alba-marmura", "bucatarie-shaker-alba-blat-negru", "bucatarie-nuc-gola"],
    shop: { category: "bucatarii", href: "/magazin/categorie/bucatarii", label: "Bucătării cu preț pe loc" },
    faq: [
      {
        question: "Se îngălbenește bucătăria albă?",
        answer: "Fronturile melaminate și cele vopsite cu lac poliuretanic de calitate nu se îngălbenesc la lumină normală. Contează să nu stea lângă surse de căldură directă.",
      },
    ],
    articles: ["cum-alegi-culorile-mobilei", "pal-sau-mdf"],
  },
  {
    slug: "bucatarii-clasice-shaker",
    name: "Bucătării clasice și shaker",
    h1: "Bucătării clasice și shaker la comandă",
    title: "Bucătării clasice și shaker la comandă, cu fronturi frezate | Epic Mob",
    description:
      "Bucătării clasice și shaker la comandă, cu fronturi frezate din MDF vopsit sau înfoliat, în culori calde sau alb, cu mânere de alamă sau butoni. Proiect 3D, montaj inclus.",
    eyebrow: "Bucătării · Clasice",
    intro: [
      "Bucătăria shaker are fronturi cu ramă: o margine lată în jurul unui panou adâncit. E stilul clasic care merge și în casele vechi, și în apartamentele noi.",
      "Fronturile le frezăm din MDF și le vopsim sau le înfoliem. Putem merge și mai departe, cu frezări desenate special pentru tine.",
    ],
    sections: [
      {
        heading: "MDF vopsit sau înfoliat",
        paragraphs: [
          "MDF-ul vopsit dă cel mai frumos front clasic: orice culoare, mat sau satinat, cu muchii rotunjite și fără rosturi. MDF-ul înfoliat e mai accesibil și are tot relieful frezat, dar nu se pune lângă cuptor fără protecție termică.",
          "Mânerele fac jumătate din stil: bare sau scoici din alamă, butoni din ceramică sau lemn.",
        ],
      },
    ],
    portfolio: ["bucatarie-shaker-alba-blat-negru", "bucatarie-mdf-vopsit-frezat"],
    shop: { category: "bucatarii", href: "/magazin/categorie/bucatarii", label: "Bucătării cu preț pe loc" },
    faq: [
      {
        question: "Fronturile frezate sunt greu de curățat?",
        answer: "Puțin mai greu decât cele drepte, pentru că se adună praf în colțurile ramei. Pe MDF vopsit, o lavetă umedă e de ajuns.",
      },
    ],
    articles: ["pal-sau-mdf", "cum-alegi-culorile-mobilei"],
  },
  {
    slug: "bucatarii-colorate",
    name: "Bucătării colorate",
    h1: "Bucătării colorate la comandă: verde, cappuccino, orice culoare",
    title: "Bucătării colorate la comandă: verde, bej, orice culoare RAL | Epic Mob",
    description:
      "Bucătării colorate la comandă: verde pesto, verde mentă, cappuccino sau orice culoare RAL pe MDF vopsit, combinate cu lemn și alamă. Proiect 3D, feronerie Blum, montaj inclus.",
    eyebrow: "Bucătării · Colorate",
    intro: [
      "O bucătărie colorată devine piesa principală a casei. Verdele, bejul, albastrul sau cappuccino-ul dau căldură și personalitate, mai ales lângă lemn și alamă.",
      "Pe MDF vopsit poți alege orice culoare din paleta RAL sau NCS. Pe MDF melaminat AGT ai culori moderne, mate sau lucioase, la un preț mai mic.",
    ],
    sections: [
      {
        heading: "Cum combini culoarea",
        paragraphs: [
          "Culoarea pe toate fronturile, cu blat și spate neutre, e combinația cea mai sigură. Dacă vrei ceva mai jucăuș, pune culoarea doar jos și lasă corpurile de sus albe sau din lemn.",
          "Un rând de corpuri din lemn între fronturile colorate, mânere de alamă și un blat cu aspect de marmură fac o bucătărie colorată să arate gândită, nu întâmplătoare.",
        ],
      },
    ],
    portfolio: ["bucatarie-verde-pesto-alama", "bucatarie-verde-menta-arin", "bucatarie-cappuccino-piatra-neagra"],
    shop: { category: "bucatarii", href: "/magazin/categorie/bucatarii", label: "Bucătării cu preț pe loc" },
    faq: [
      {
        question: "Pot alege orice culoare?",
        answer: "Pe MDF vopsit, da: orice culoare RAL sau NCS, mat, satinat sau lucios. Pe PAL și MDF melaminat alegi din decorurile producătorilor (Egger, Kronospan, Kastamonu, AGT).",
      },
    ],
    articles: ["cum-alegi-culorile-mobilei", "pal-sau-mdf"],
  },
  {
    slug: "bucatarii-lemn",
    name: "Bucătării cu aspect de lemn",
    h1: "Bucătării cu aspect de lemn: nuc, stejar, arin",
    title: "Bucătării cu aspect de lemn la comandă: nuc, stejar, arin | Epic Mob",
    description:
      "Bucătării la comandă cu decor de lemn: nuc, stejar sau arin, singur sau combinat cu alb mat și culori. PAL Egger, Kronospan sau Kastamonu, feronerie Blum, montaj inclus.",
    eyebrow: "Bucătării · Lemn",
    intro: [
      "Decorul de lemn face bucătăria caldă și primitoare. Nucul e elegant și închis, stejarul e luminos, arinul e cald și discret.",
      "Decorurile de lemn de pe PAL-ul Egger, Kronospan sau Kastamonu au textură în relief, așa că arată și se simt ca lemnul, dar rezistă la zgârieturi și se curăță ușor.",
    ],
    sections: [
      {
        heading: "Lemn peste tot sau doar pe câteva corpuri",
        paragraphs: [
          "O bucătărie complet din decor de lemn arată unitară, mai ales în spații mici. Combinat cu alb mat sau cu o culoare, lemnul pus pe coloane sau pe un singur rând de corpuri dă ritm bucătăriei.",
        ],
      },
    ],
    portfolio: ["bucatarie-nuc-gola", "bucatarie-stejar-garsoniera", "bucatarie-verde-menta-arin"],
    shop: { category: "bucatarii", href: "/magazin/categorie/bucatarii", label: "Bucătării cu preț pe loc" },
    faq: [
      {
        question: "E lemn masiv?",
        answer:
          "Nu. Folosim PAL sau MDF cu decor de lemn, care nu se umflă și nu se crapă ca lemnul masiv în bucătărie. Dacă vrei lemn masiv pe anumite piese, discutăm separat.",
      },
    ],
    articles: ["pal-sau-mdf", "cum-alegi-culorile-mobilei"],
  },
  {
    slug: "bucatarii-mici",
    name: "Bucătării mici",
    h1: "Bucătării mici la comandă, pentru garsoniere și apartamente",
    title: "Bucătării mici la comandă pentru garsoniere | Epic Mob",
    description:
      "Bucătării mici la comandă pentru garsoniere și apartamente cu bucătărie îngustă: corpuri până în tavan, coloane, sertare în loc de uși. Proiect 3D gratuit, montaj inclus.",
    eyebrow: "Bucătării · Mici",
    intro: [
      "Într-o bucătărie mică nu ai loc de greșeli. O facem pe centimetru, ca să încapă chiuveta, plita, cuptorul, frigiderul și tot ce ai de depozitat, fără să pară înghesuită.",
      "Mergem până în tavan, folosim sertare adânci în loc de rafturi și alegem culori deschise care măresc optic spațiul.",
    ],
    sections: [
      {
        heading: "Trucuri pentru spații mici",
        paragraphs: [
          "Plita cu două zone și un cuptor compact câștigă un corp întreg. Coloana înaltă la capăt ține frigiderul și, deasupra, ce folosești rar. Sub corpurile de sus, bandă LED, ca să nu lucrezi în umbră.",
          "Dacă bucătăria e deschisă spre living, alegem fronturi care se potrivesc cu mobila din cameră, ca să arate ca un singur spațiu.",
        ],
      },
    ],
    portfolio: ["bucatarie-stejar-garsoniera", "bucatarie-alba-marmura"],
    shop: { slugs: ["bucatarie-compacta-180", "bucatarie-240", "dressing-camara-90"], href: "/magazin/categorie/bucatarii", label: "Bucătării mici cu preț pe loc" },
    faq: [
      {
        question: "Merită o bucătărie la comandă într-o garsonieră?",
        answer: "Mai ales acolo. Fiecare 10 cm câștigați înseamnă un sertar în plus, iar o bucătărie de serie lasă de obicei spații goale la capete și sus.",
      },
    ],
    articles: ["cum-masori-pentru-mobila-la-comanda", "bucatarie-in-l-sau-dreapta"],
  },
];

const KITCHEN_PARENT = "bucatarii-la-comanda";

export const KITCHEN_STYLE_PAGES: ServicePage[] = KITCHEN_STYLES.map((k) => ({
  ...k,
  path: `/${KITCHEN_PARENT}/${k.slug}`,
  parent: KITCHEN_PARENT,
  serviceType: "Bucătării la comandă",
  includes: SERVICE_PAGES.find((s) => s.slug === KITCHEN_PARENT)!.includes,
  materials: [PAL, MDF_MELAMINAT, MDF_INFOLIAT, MDF_VOPSIT, HARDWARE, HANDLES],
}));

export const ALL_SERVICE_PAGES: ServicePage[] = [...SERVICE_PAGES, ...KITCHEN_STYLE_PAGES];

export const servicePage = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
export const kitchenStylePage = (slug: string) => KITCHEN_STYLE_PAGES.find((s) => s.slug === slug);
