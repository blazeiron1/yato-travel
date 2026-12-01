import { Injectable, signal, computed } from '@angular/core';

export type Lang = 'en' | 'mk' | 'sr';

const translations = {
  en: {
    nav: {
      services: 'Services',
      whyYato: 'Why YATO',
      approach: 'Our Approach',
      about: 'About',
      contact: 'Contact',
      cta: 'Work With YATO',
      menu: 'Menu',
    },
    hero: {
      eyebrow: 'Boutique DMC for North Macedonia & The Balkans',
      title: 'Go together.<br><em>Feel free.</em>',
      sub: 'Incentive travel, company retreats and tailor-made journeys across North Macedonia and the Balkans, shaped around your people, interests and purpose.<br>Thoughtfully planned, personally delivered.',
      cta: 'Work With YATO →',
    },
    services: {
      corporate: {
        eyebrow: 'For Corporate & MICE',
        title: 'Incentive Travel ·<br>Leadership Retreats ·<br><em>Company Trips</em>',
        text: 'We design company trips with a purpose — whether the goal is to reward, reconnect, inspire or simply give people the space to experience something different together.',
      },
      partners: {
        eyebrow: 'For Travel Partners',
        title: 'Tailor-Made Trips ·<br>Small Groups ·<br><em>Special-Interest Travel</em>',
        text: 'You know your client. We know the ground. Together, we create thoughtful trips shaped around the people travelling, with local knowledge and personal care every step of the way.',
      },
    },
    whyYato: {
      eyebrow: 'Why Work With YATO',
      title: 'Local knowledge.<br>A personal approach.',
      items: [
        { title: 'One Point of Contact', text: 'From your first enquiry to the final day of the trip, you have one point of contact who understands your brief and keeps everything connected.' },
        { title: 'Experience You Can Rely On', text: 'A fresh approach, built on years of hands-on experience in travel planning and local coordination, with a clear understanding of what partners need and what makes a trip run smoothly.' },
        { title: 'The Right Local Connections', text: 'We bring together accommodation, guides, venues and experiences that fit your group, your priorities and your budget.' },
        { title: 'Support on the Ground', text: 'We handle the day-to-day coordination and stay close to the details, so you and your travellers have someone to turn to throughout the trip.' },
      ],
    },
    approach: {
      eyebrow: 'Our Approach',
      title: 'Good travel starts with<br>a good conversation.',
      steps: [
        { title: 'Understand', text: 'We start by listening — who is travelling, what matters to them and what you want the trip to achieve. We discuss your priorities, dates and budget.' },
        { title: 'Design', text: 'We put together a proposal with places, experiences and a pace that suit your travellers, then refine it with you.' },
        { title: 'Coordinate', text: 'Once the plan is agreed, we bring the arrangements together — confirming suppliers, checking timings and keeping you informed.' },
        { title: 'Deliver', text: 'We stay involved throughout the trip, coordinating locally and adapting when needed, so you can focus on your people.' },
      ],
    },
    experiences: {
      eyebrow: 'Experiences we arrange.',
      title: 'Every journey is different.<br>Discover the region through its people, flavours and landscape',
      cards: ['Local Life & Culture', 'Food & Wine', 'Nature & Adventure'],
    },
    working: {
      eyebrow: 'Working With YATO',
      title: 'Bringing your plans together.',
      sub: 'Tell us what you have in mind, and we\'ll help you find the right places, people and experiences. We take care of the local arrangements and keep you informed as the plans come together.',
      items: [
        { title: 'Places to Stay & Meet', text: 'From a small hotel by the lake to a venue for a company gathering, we help you choose a setting that suits your group and budget.' },
        { title: 'Transport & Guides', text: 'We arrange transfers, transport and local guides, allowing enough time to explore without feeling rushed.' },
        { title: 'Food & Experiences', text: 'A local meal, a guided walk or an afternoon on the water — we suggest options that suit your travellers and give them a feel for the place.' },
        { title: 'Local Support', text: 'We stay in touch throughout the trip, coordinate with suppliers and help with any changes or questions along the way.' },
      ],
      callout: 'Have something in mind? Let\'s talk.',
      cta: 'Get In Touch →',
    },
    about: {
      eyebrow: 'Meet the Founder',
      name: 'Irena Tolevska',
      role: 'Irena Tolevska · Founder',
      p1: 'Based in Ohrid, Irena brings over a decade of hands-on experience in programme design, international travel partnerships and on-the-ground coordination.',
      p2: 'She founded YATO to combine that experience with a personal way of working, giving partners a direct point of contact and close involvement from planning through to delivery.',
      stats: [
        '10+ Years<br>in Travel Industry',
        'Local Knowledge<br>& Partners',
        'Personal Approach<br>& Founder Involvement',
        'People, Place,<br>Freedom, Connection',
      ],
    },
    contact: {
      eyebrow: 'Let\'s Create Something Together',
      title: 'Tell us who is travelling, what matters to them, <em>and what you\'d like to achieve.</em>',
      sub: 'We\'ll take it from there.',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      basedLabel: 'Based in',
      formTitle: 'Request a Programme',
      nameLabel: 'Your Name *',
      namePh: 'Full name',
      companyLabel: 'Company / Agency',
      companyPh: 'Organisation',
      emailFieldLabel: 'Email Address *',
      emailPh: 'you@example.com',
      typeLabel: 'You Are Planning a...',
      typePh: 'Select journey type',
      typeOpts: ['Incentive Travel', 'Leadership Retreat', 'Tailor-Made Journey', 'Small Group Tour', 'Special-Interest Travel'],
      sizeLabel: 'Group Size',
      sizePh: 'e.g. 12 people',
      destLabel: 'Preferred Destination',
      destPh: 'e.g. North Macedonia',
      msgLabel: 'Tell Us More',
      msgPh: 'Dates, goals, anything that would help...',
      submit: 'Send Request →',
      submitting: 'Sending...',
    },
    success: {
      title: 'Thank you.',
      text: 'We\'ve received your request and will be in touch within one working day.',
      tagline: 'Go Together. Feel Free.',
    },
    footer: {
      sub: 'Boutique DMC<br>North Macedonia & The Balkans',
      navigate: 'Navigate',
      home: 'Home',
      services: 'Services',
      whyYato: 'Why YATO',
      approach: 'Our Approach',
      about: 'About',
      contact: 'Contact',
      getInTouch: 'Get In Touch',
      request: 'Request a Programme →',
      copyright: '© 2026 YATO.TRAVEL',
      center: 'Boutique DMC | North Macedonia & The Balkans',
      tagline: 'Go Together. Feel Free.',
    },
  },

  mk: {
    nav: {
      services: 'Услуги',
      whyYato: 'Зошто YATO',
      approach: 'Нашиот Пристап',
      about: 'За Нас',
      contact: 'Контакт',
      cta: 'Работи со YATO',
      menu: 'Мени',
    },
    hero: {
      eyebrow: 'Бутик ДМЦ за Северна Македонија и Балканот',
      title: 'Одете&nbsp;заедно.<br><em>Почувствувајте се слободно.</em>',
      sub: 'Стимулативни патувања, корпоративни одморалишта и патувања по мерка низ Северна Македонија и Балканот, обликувани според вашите луѓе, интереси и цели.<br>Промислено планирани, лично испорачани.',
      cta: 'Работи со YATO →',
    },
    services: {
      corporate: {
        eyebrow: 'За Корпоративни и MICE',
        title: 'Стимулативни Патувања ·<br>Лидерски Одморалишта ·<br><em>Корпоративни Трипови</em>',
        text: 'Дизајнираме корпоративни патувања со цел — без разлика дали целта е да наградиме, повторно поврземе, инспирираме или едноставно да им дадеме на луѓето простор заедно да доживеат нешто различно.',
      },
      partners: {
        eyebrow: 'За Туристички Партнери',
        title: 'Патувања по Мерка ·<br>Мали Групи ·<br><em>Патувања со Специјален Интерес</em>',
        text: 'Вие го познавате вашиот клиент. Ние го познаваме теренот. Заедно создаваме внимателни патувања обликувани според патниците, со локално знаење и лична грижа на секој чекор.',
      },
    },
    whyYato: {
      eyebrow: 'Зошто да работите со YATO',
      title: 'Локално знаење.<br>Личен пристап.',
      items: [
        { title: 'Еден Контакт', text: 'Од вашето прво барање до последниот ден на патувањето, имате еден контакт кој го разбира вашиот бриф и ги одржува сите работи поврзани.' },
        { title: 'Искуство на кое можете да се потпрете', text: 'Свеж пристап, изграден на години практично искуство во планирање патувања и локална координација, со јасно разбирање на потребите на партнерите.' },
        { title: 'Вистинските Локални Врски', text: 'Ги собираме сместувањето, водичите, местата и искуствата кои одговараат на вашата група, вашите приоритети и вашиот буџет.' },
        { title: 'Поддршка на Терен', text: 'Ја управуваме секојдневната координација и останувамe блиску до деталите, за да имате некој кон кого да се обратите за време на патувањето.' },
      ],
    },
    approach: {
      eyebrow: 'Нашиот Пристап',
      title: 'Доброто патување почнува со<br>добар разговор.',
      steps: [
        { title: 'Разбирање', text: 'Почнуваме со слушање — кој патува, што им е важно и што сакате да постигнете. Ги разговараме вашите приоритети, датуми и буџет.' },
        { title: 'Дизајнирање', text: 'Составуваме предлог со места, искуства и темпо кои одговараат на вашите патници, а потоа го доработуваме со вас.' },
        { title: 'Координација', text: 'Откако е договорен планот, ги собираме аранжманите — потврдуваме добавувачи, проверуваме распоред и ве информираме.' },
        { title: 'Испорака', text: 'Останувамe вклучени во текот на патувањето, локално координираме и се приспособуваме кога е потребно, за да можете да се фокусирате на вашите луѓе.' },
      ],
    },
    experiences: {
      eyebrow: 'Искуства кои ги организираме.',
      title: 'Секое патување е различно.<br>Откријте го регионот преку неговите луѓе, вкусови и пејзажи',
      cards: ['Локален Живот и Култура', 'Храна и Вино', 'Природа и Авантура'],
    },
    working: {
      eyebrow: 'Работење со YATO',
      title: 'Ги собираме вашите планови.',
      sub: 'Кажете ни што имате на ум, а ние ќе ви помогнеме да ги најдете вистинските места, луѓе и искуства. Ние се грижиме за локалните аранжмани и ве информираме додека плановите се оформуваат.',
      items: [
        { title: 'Места за Сместување и Состаноци', text: 'Од мал хотел крај езерото до место за корпоративен собир, ви помагаме да изберете амбиент кој одговара на вашата група и буџет.' },
        { title: 'Транспорт и Водичи', text: 'Организираме трансфери, транспорт и локални водичи, давајќи доволно време за истражување без брзање.' },
        { title: 'Храна и Искуства', text: 'Локален оброк, пешачење со водич или попладне на вода — предлагаме опции кои одговараат на вашите патници и им даваат чувство за местото.' },
        { title: 'Локална Поддршка', text: 'Останувамe во контакт во текот на патувањето, координираме со добавувачи и помагаме со сите промени или прашања по пат.' },
      ],
      callout: 'Имате нешто на ум? Ајде да разговараме.',
      cta: 'Контактирајте нè →',
    },
    about: {
      eyebrow: 'Запознајте го Основачот',
      name: 'Ирена Толевска',
      role: 'Ирена Толевска · Основач',
      p1: 'Со седиште во Охрид, Ирена носи преку десетина години практично искуство во дизајн на програми, меѓународни туристички партнерства и координација на терен.',
      p2: 'Ја основа YATO за да го комбинира тоа искуство со личен начин на работа, давајќи им на партнерите директен контакт и блиска вклученост од планирањето до испораката.',
      stats: [
        '10+ Години<br>во Туристичката Индустрија',
        'Локално Знаење<br>и Партнери',
        'Личен Пристап<br>и Вклученост на Основачот',
        'Луѓе, Место,<br>Слобода, Поврзаност',
      ],
    },
    contact: {
      eyebrow: 'Ајде да создадеме нешто заедно',
      title: 'Кажете ни кој патува, што им е важно, <em>и што сакате да постигнете.</em>',
      sub: 'Ние ќе преземеме оттаму.',
      phoneLabel: 'Телефон',
      emailLabel: 'Е-пошта',
      basedLabel: 'Базирани во',
      formTitle: 'Побарајте Програма',
      nameLabel: 'Вашето Иe *',
      namePh: 'Целосно иe',
      companyLabel: 'Компанија / Агенција',
      companyPh: 'Организација',
      emailFieldLabel: 'Адреса на е-пошта *',
      emailPh: 'vie@primer.com',
      typeLabel: 'Планирате...',
      typePh: 'Изберете тип на патување',
      typeOpts: ['Стимулативно Патување', 'Лидерско Одморалиште', 'Патување по Мерка', 'Тур со Мала Група', 'Патување со Специјален Интерес'],
      sizeLabel: 'Број на Патници',
      sizePh: 'пр. 12 луѓе',
      destLabel: 'Претпочитана Дестинација',
      destPh: 'пр. Северна Македонија',
      msgLabel: 'Кажете Ни Повеќе',
      msgPh: 'Датуми, цели, сè што би помогнало...',
      submit: 'Испрати Барање →',
      submitting: 'Испраќање...',
    },
    success: {
      title: 'Благодариме.',
      text: 'Го примивме вашето барање и ќе стапиме во контакт во рок од еден работен ден.',
      tagline: 'Одете Заедно. Почувствувајте се Слободно.',
    },
    footer: {
      sub: 'Бутик ДМЦ<br>Северна Македонија и Балканот',
      navigate: 'Навигација',
      home: 'Дома',
      services: 'Услуги',
      whyYato: 'Зошто YATO',
      approach: 'Нашиот Пристап',
      about: 'За Нас',
      contact: 'Контакт',
      getInTouch: 'Контактирајте нè',
      request: 'Побарајте Програма →',
      copyright: '© 2026 YATO.TRAVEL',
      center: 'Бутик ДМЦ | Северна Македонија и Балканот',
      tagline: 'Одете Заедно. Почувствувајте се Слободно.',
    },
  },

  sr: {
    nav: {
      services: 'Usluge',
      whyYato: 'Zašto YATO',
      approach: 'Naš Pristup',
      about: 'O Nama',
      contact: 'Kontakt',
      cta: 'Radite sa YATO',
      menu: 'Meni',
    },
    hero: {
      eyebrow: 'Boutique DMC za Severnu Makedoniju i Balkan',
      title: 'Idite&nbsp;zajedno.<br><em>Osećajte se slobodno.</em>',
      sub: 'Podsticajna putovanja, korporativni retreti i putovanja po meri širom Severne Makedonije i Balkana, oblikovana prema vašim ljudima, interesima i ciljevima.<br>Pažljivo planirana, lično isporučena.',
      cta: 'Radite sa YATO →',
    },
    services: {
      corporate: {
        eyebrow: 'Za Korporativne i MICE',
        title: 'Podsticajna Putovanja ·<br>Liderski Retreti ·<br><em>Korporativna Putovanja</em>',
        text: 'Dizajniramo korporativna putovanja sa svrhom — bilo da je cilj nagraditi, ponovo povezati, inspirisati ili jednostavno dati ljudima prostor da zajedno dožive nešto drugačije.',
      },
      partners: {
        eyebrow: 'Za Putničke Partnere',
        title: 'Putovanja po Meri ·<br>Male Grupe ·<br><em>Putovanja Specijalnog Interesa</em>',
        text: 'Vi poznajete vašeg klijenta. Mi poznajemo teren. Zajedno kreiramo promišljena putovanja oblikovana prema putnicima, sa lokalnim znanjem i ličnom pažnjom na svakom koraku.',
      },
    },
    whyYato: {
      eyebrow: 'Zašto raditi sa YATO',
      title: 'Lokalno znanje.<br>Lični pristup.',
      items: [
        { title: 'Jedna Kontakt Osoba', text: 'Od vašeg prvog upita do poslednjeg dana putovanja, imate jednu kontakt osobu koja razume vaš brief i drži sve povezanim.' },
        { title: 'Iskustvo na koje možete računati', text: 'Svež pristup, izgrađen na godinama iskustva u planiranju putovanja i lokalnoj koordinaciji, sa jasnim razumevanjem potreba partnera i onoga što čini putovanje uspešnim.' },
        { title: 'Prave Lokalne Veze', text: 'Objedinjujemo smeštaj, vodiče, objekte i iskustva koja odgovaraju vašoj grupi, vašim prioritetima i budžetu.' },
        { title: 'Podrška na Terenu', text: 'Upravljamo svakodnevnom koordinacijom i ostajemo blizu detalja, kako biste vi i vaši putnici imali nekoga kome se možete obratiti tokom putovanja.' },
      ],
    },
    approach: {
      eyebrow: 'Naš Pristup',
      title: 'Dobro putovanje počinje sa<br>dobrim razgovorom.',
      steps: [
        { title: 'Razumevanje', text: 'Počinjemo slušanjem — ko putuje, šta im je važno i šta želite da putovanje postigne. Razgovaramo o vašim prioritetima, datumima i budžetu.' },
        { title: 'Dizajniranje', text: 'Sastavljamo predlog sa mestima, iskustvima i tempom koji odgovaraju vašim putnicima, a zatim ga dorađujemo sa vama.' },
        { title: 'Koordinacija', text: 'Kada je plan dogovoren, objedinjujemo aranžmane — potvrđujemo dobavljače, proveravamo termine i informišemo vas.' },
        { title: 'Isporuka', text: 'Ostajemo uključeni tokom putovanja, lokalno koordiniramo i prilagođavamo se kada je potrebno, kako biste se mogli fokusirati na vaše ljude.' },
      ],
    },
    experiences: {
      eyebrow: 'Iskustva koja organizujemo.',
      title: 'Svako putovanje je drugačije.<br>Otkrijte region kroz njegove ljude, ukuse i pejzaže',
      cards: ['Lokalni Život i Kultura', 'Hrana i Vino', 'Priroda i Avantura'],
    },
    working: {
      eyebrow: 'Rad sa YATO',
      title: 'Spajamo vaše planove.',
      sub: 'Recite nam šta imate na umu, a mi ćemo vam pomoći da pronađete prava mesta, ljude i iskustva. Mi se brinemo o lokalnim aranžmanima i informišemo vas dok se planovi formiraju.',
      items: [
        { title: 'Mesta za Boravak i Sastanke', text: 'Od malog hotela pored jezera do mesta za korporativno okupljanje, pomažemo vam da izaberete ambijent koji odgovara vašoj grupi i budžetu.' },
        { title: 'Transport i Vodiči', text: 'Organizujemo transfere, transport i lokalne vodiče, ostavljajući dovoljno vremena za istraživanje bez žurbe.' },
        { title: 'Hrana i Iskustva', text: 'Lokalni obrok, šetnja sa vodičem ili popodne na vodi — predlažemo opcije koje odgovaraju vašim putnicima i daju im osećaj mesta.' },
        { title: 'Lokalna Podrška', text: 'Ostajemo u kontaktu tokom putovanja, koordiniramo sa dobavljačima i pomažemo sa svim promenama ili pitanjima na putu.' },
      ],
      callout: 'Imate nešto na umu? Hajde da razgovaramo.',
      cta: 'Stupite u Kontakt →',
    },
    about: {
      eyebrow: 'Upoznajte Osnivača',
      name: 'Irena Tolevska',
      role: 'Irena Tolevska · Osnivač',
      p1: 'Sa sedištem u Ohridu, Irena donosi više od decenije praktičnog iskustva u dizajnu programa, međunarodnim putničkim partnerstvima i koordinaciji na terenu.',
      p2: 'Osnovala je YATO kako bi kombinovala to iskustvo sa ličnim načinom rada, dajući partnerima direktan kontakt i blisku uključenost od planiranja do isporuke.',
      stats: [
        '10+ Godina<br>u Turističkoj Industriji',
        'Lokalno Znanje<br>i Partneri',
        'Lični Pristup<br>i Uključenost Osnivača',
        'Ljudi, Mesto,<br>Sloboda, Veza',
      ],
    },
    contact: {
      eyebrow: 'Hajde da stvorimo nešto zajedno',
      title: 'Recite nam ko putuje, šta im je važno, <em>i šta biste voleli da postignete.</em>',
      sub: 'Mi ćemo preuzeti odatle.',
      phoneLabel: 'Telefon',
      emailLabel: 'E-pošta',
      basedLabel: 'Smešteni u',
      formTitle: 'Zatražite Program',
      nameLabel: 'Vaše Ime *',
      namePh: 'Puno ime',
      companyLabel: 'Kompanija / Agencija',
      companyPh: 'Organizacija',
      emailFieldLabel: 'E-mail adresa *',
      emailPh: 'vi@primer.com',
      typeLabel: 'Planirate...',
      typePh: 'Izaberite tip putovanja',
      typeOpts: ['Podsticajno Putovanje', 'Liderski Retreát', 'Putovanje po Meri', 'Tur sa Malom Grupom', 'Putovanje Specijalnog Interesa'],
      sizeLabel: 'Veličina Grupe',
      sizePh: 'npr. 12 osoba',
      destLabel: 'Preferirana Destinacija',
      destPh: 'npr. Severna Makedonija',
      msgLabel: 'Recite Nam Više',
      msgPh: 'Datumi, ciljevi, sve što bi pomoglo...',
      submit: 'Pošalji Zahtev →',
      submitting: 'Slanje...',
    },
    success: {
      title: 'Hvala.',
      text: 'Primili smo vaš zahtev i javićemo se u roku od jednog radnog dana.',
      tagline: 'Idite Zajedno. Osećajte se Slobodno.',
    },
    footer: {
      sub: 'Boutique DMC<br>Severna Makedonija i Balkan',
      navigate: 'Navigacija',
      home: 'Početna',
      services: 'Usluge',
      whyYato: 'Zašto YATO',
      approach: 'Naš Pristup',
      about: 'O Nama',
      contact: 'Kontakt',
      getInTouch: 'Stupite u Kontakt',
      request: 'Zatražite Program →',
      copyright: '© 2026 YATO.TRAVEL',
      center: 'Boutique DMC | Severna Makedonija i Balkan',
      tagline: 'Idite Zajedno. Osećajte se Slobodno.',
    },
  },
};

export type Translation = typeof translations.en;

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private lang = signal<Lang>(
    (typeof localStorage !== 'undefined' ? localStorage.getItem('yato-lang') as Lang : null) || 'en'
  );

  readonly currentLang = this.lang.asReadonly();
  readonly t = computed(() => translations[this.lang()]);

  setLang(lang: Lang): void {
    this.lang.set(lang);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('yato-lang', lang);
    }
  }
}
