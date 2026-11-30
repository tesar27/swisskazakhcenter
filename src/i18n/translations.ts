export type Locale = "en" | "kk" | "de" | "ru";

export const localeLabels: Record<Locale, string> = {
  en: "English",
  kk: "Kazakh",
  de: "German",
  ru: "Russian",
};

export const localeAbbreviations: Record<Locale, string> = {
  en: "EN",
  kk: "KZ",
  de: "DE",
  ru: "RU",
};

export const localeOrder: Locale[] = ["en", "kk", "de", "ru"];

export const translations = {
  en: {
    nav: {
      about: "About",
      membership: "Membership",
      sponsorship: "Sponsorship",
      events: "Events",
      networking: "Networking",
    },
    cta: "Become a member",
    hero: {
      titleLines: ["Welcome to the", "Swiss-Kazakh Center"],
      primary: "Become a member",
      secondary: "Learn more",
      focusAreas: ["Culture", "Education", "Networking"],
      cardLabel: "Community",
      cardMembers: "Members 2027",
      mission: "Mission",
      missionText:
        "To connect Swiss and Kazakh people through culture, business, and trusted relationships that create real long-term value.",
    },
    news: {
      sectionLabel: "News and events",
      featuredLabel: "Featured news",
      featuredTitle: "Bringing the Swiss and Kazakh communities together",
      featuredLink: "Learn about the center",
      eventsLink: "Explore events",
      upcoming: {
        heading: "Upcoming events",
        date: "12 Feb 2027 | 10:00 AM - 12:00 PM",
        location: "Schaffhausen, Switzerland",
        title: "Swiss-Kazakh community gathering",
      },
      past: {
        heading: "Past events",
        date: "15 Nov 2026 | 06:00 PM - 08:00 PM",
        location: "Zurich, Switzerland",
        title: "An evening of cultural exchange",
      },
    },
    about: {
      eyebrow: "About the Center",
      title: "A trusted bridge between Swiss and Kazakh communities",
      description:
        "The Swiss Kazakh Cultural Center is rooted in Schaffhausen and designed to bring people together around shared values, business opportunities, and cultural exchange.",
      pillars: [
        {
          title: "Business matchmaking",
          description:
            "We connect founders, executives, and professionals who want to build real commercial opportunities across Switzerland and Kazakhstan.",
        },
        {
          title: "Cultural connection",
          description:
            "Our institute creates a trusted platform for cultural exchange, diaspora engagement, and meaningful local relationships.",
        },
        {
          title: "Community leadership",
          description:
            "From networking breakfasts to partner events, we help members create visibility, partnerships, and long-term trust.",
        },
        {
          title: "Strategic visibility",
          description:
            "Members gain access to curated introductions, thought leadership moments, and opportunities that support growth in both markets.",
        },
      ],
    },
    membership: {
      eyebrow: "Membership",
      title: "Join a premium community of professionals and partners",
      description:
        "Whether you are building a business relationship, expanding your network, or supporting cultural exchange, your membership helps shape the next chapter of Swiss-Kazakh collaboration.",
      popular: "Popular",
      perYear: "/ year",
      customPrice: "Custom pricing",
      plans: [
        {
          name: "Individual",
          price: "CHF 390",
          description: "For individuals connecting with the Swiss-Kazakh community.",
          features: ["Event invitations", "Community newsletter", "Member directory access"],
          cta: "Join us",
          featured: false,
        },
        {
          name: "Student",
          price: "CHF 180",
          description: "For students connecting with the Swiss-Kazakh community.",
          features: ["Event invitations", "Community newsletter", "Member directory access"],
          cta: "Join us",
          featured: false,
        },
        {
          name: "Association",
          price: "CHF 1,250",
          description: "For associations building cross-border connections.",
          features: ["Priority event access", "Business networking", "Member introductions"],
          cta: "JOIN US",
          featured: true,
        },
        {
          name: "Company",
          price: null,
          description: "For organizations seeking sustained visibility and strategic partnership in Switzerland.",
          features: ["Brand visibility", "Executive networking", "Sponsorship opportunities"],
          cta: "Contact us",
          featured: false,
        },
      ],
    },
    network: {
      eyebrow: "Why join us",
      title: "More than a network — a strategic cultural and business platform",
      description:
        "Our members connect through dialogue, trust, and shared ambition. We help create relationships that can grow into meaningful projects, partnerships, and collaborations.",
      highlights: [
        "Business introductions for Swiss professionals and Kazakh partners",
        "Private and public sector collaboration opportunities",
        "Advice for market entry, trust-building, and relationship development",
        "Cultural programming that strengthens community engagement and visibility",
      ],
    },
    events: {
      eyebrow: "Events",
      title: "Opportunities to meet, exchange, and grow",
      description:
        "Our program is designed for meaningful encounters—business introductions, cultural exchanges, and conversations that lead to real partnerships.",
      items: [
        {
          date: "12 Feb 2027",
          title: "Kazakh Business Forum",
          location: "Schaffhausen",
          description:
            "A strategic forum for Swiss and Kazakh companies exploring trade, investment, and partnership opportunities.",
        },
        {
          date: "08 Mar 2027",
          title: "Cultural Evening: Voices of Kazakhstan",
          location: "Zurich",
          description:
            "An evening of music, conversations, and cultural exchange designed to bring communities closer together.",
        },
        {
          date: "18 Apr 2027",
          title: "Member Networking Dinner",
          location: "Basel",
          description:
            "A curated business dinner connecting founders, advisors, and decision-makers with shared interests.",
        },
      ],
    },
    newsletter: {
      eyebrow: "Stay connected",
      title: "Follow the Swiss-Kazakh community and discover new opportunities.",
      description:
        "Receive updates on events, member stories, and cultural initiatives designed to strengthen the Swiss-Kazakh relationship.",
      placeholder: "Enter your business email",
      button: "Sign up",
      primaryCta: "Become a member",
      secondaryCta: "Contact us",
    },
    signupBanner: {
      title: "Stay up to date",
      emailNotice: "Opens your email app to request a subscription.",
    },
    sponsors: {
      title: "Sponsors",
      placeholder: "Sample sponsor",
    },
    footer: {
      title: "Building trust between Switzerland and Kazakhstan.",
      description:
        "We help professionals, families, and businesses meet in a welcoming environment where culture, dialogue, and commerce grow together.",
      contact: "Contact",
      explore: "Explore",
      companyName: "Swiss Kazakh Cultural Center",
      address: "Schaffhausen, Switzerland",
      email: "hello@swisskazakhcenter.ch",
      phone: "+41 52 000 00 00",
    },
    stats: [
      { value: "Schaffhausen", label: "Base in Switzerland" },
      { value: "Cultural", label: "Business exchange" },
      { value: "Members", label: "Swiss & Kazakh network" },
      { value: "Events", label: "Curated community gatherings" },
    ],
  },
  kk: {
    nav: {
      about: "Ақпарат",
      membership: "Мүшелік",
      sponsorship: "Демеушілік",
      events: "Іс-шаралар",
      networking: "Байланыстар",
    },
    cta: "Мүшелікке қосылыңыз",
    hero: {
      titleLines: ["Қош келдіңіз", "Швейцария-Қазақстан орталығына"],
      primary: "Мүшелікке қосылыңыз",
      secondary: "Көбірек білу",
      focusAreas: ["Мәдениет", "Білім", "Байланыс"],
      cardLabel: "Қауымдастық",
      cardMembers: "Мүшелер 2027",
      mission: "Миссия",
      missionText:
        "Швейцариялық және қазақстандық адамдарды мәдениет, бизнес және сенімді қарым-қатынастар арқылы біріктіру, бұл ұзақ мерзімді құндылық жасайды.",
    },
    news: {
      sectionLabel: "Жаңалықтар мен іс-шаралар",
      featuredLabel: "Басты жаңалық",
      featuredTitle: "Швейцария мен Қазақстан қауымдастықтарын біріктіру",
      featuredLink: "Орталық туралы біліңіз",
      eventsLink: "Іс-шараларды қарау",
      upcoming: {
        heading: "Алдағы іс-шаралар",
        date: "12 ақпан 2027 | 10:00 - 12:00",
        location: "Шаффхаузен, Швейцария",
        title: "Швейцария-Қазақстан қауымдастығының кездесуі",
      },
      past: {
        heading: "Өткен іс-шаралар",
        date: "15 қараша 2026 | 18:00 - 20:00",
        location: "Цюрих, Швейцария",
        title: "Мәдени алмасу кеші",
      },
    },
    about: {
      eyebrow: "Орталық туралы",
      title: "Швейцария мен Қазақстан қауымдастықтарының сенімді көпірі",
      description:
        "Швейцария-Қазақстан мәдени орталығы Шаффхаузенде орналасқан және адамдарды ортақ құндылықтар, бизнес мүмкіндіктері және мәдени алмасу арқылы біріктіруге арналған.",
      pillars: [
        {
          title: "Бизнес матчингі",
          description:
            "Біз Швейцария мен Қазақстан бойынша нақты коммерциялық мүмкіндіктерді құруға ұмтылатын кәсіпкерлерді, менеджерлерді және мамандарды біріктіреміз.",
        },
        {
          title: "Мәдени байланыс",
          description:
            "Біздің институтымыз мәдени алмасу, диаспорамен байланыс және мағыналы жергілікті қарым-қатынастар үшін сенімді платформаны жасайды.",
        },
        {
          title: "Қауымдастық көшбасшылығы",
          description:
            "Желі breakfasts-тан бастап серіктестік іс-шараларына дейін біз мүшелерге көрінімділік, серіктестік және ұзақ мерзімді сенім қалыптастыруға көмектесеміз.",
        },
        {
          title: "Стратегиялық көріну",
          description:
            "Мүшелеріміздер таңдалған таныстыруларға, идеялық көшбасшылық мүмкіндіктеріне және екі рынокта өсуге көмектесетін мүмкіндіктерге қол жеткізеді.",
        },
      ],
    },
    membership: {
      eyebrow: "Мүшелік",
      title: "Кәсіпкерлер мен әріптестердің премиум қауымдастығына қосылыңыз",
      description:
        "Бизнес қарым-қатынастарын құрып жатсаңыз, желіңізді кеңейтсеңіз немесе мәдени алмасуға қолдау көрсетсеңіз, сіздің мүшелігіңіз Швейцария-Қазақстан ынтымақтастығының жаңа кезеңін қалыптастыруға көмектеседі.",
      popular: "Танымал",
      perYear: "/ жыл",
      customPrice: "Жеке баға",
      plans: [
        {
          name: "Жеке тұлға",
          price: "CHF 390",
          description: "Швейцария-Қазақстан қауымдастығымен байланыс орнатқысы келетін жеке тұлғаларға арналған.",
          features: ["Іс-шараларға шақыру", "Қауымдастық жаңалықтары", "Мүшелер каталогына қол жеткізу"],
          cta: "Бізге қосылыңыз",
          featured: false,
        },
        {
          name: "Студент",
          price: "CHF 180",
          description: "Швейцария-Қазақстан қауымдастығымен байланыс орнатқысы келетін студенттерге арналған.",
          features: ["Іс-шараларға шақыру", "Қауымдастық жаңалықтары", "Мүшелер каталогына қол жеткізу"],
          cta: "Бізге қосылыңыз",
          featured: false,
        },
        {
          name: "Қауымдастық",
          price: "CHF 1,250",
          description: "Халықаралық байланыстарды дамытатын қауымдастықтарға арналған.",
          features: ["Басым іс-шаралар", "Бизнес желісі", "Мүшелермен таныстыру"],
          cta: "БІЗГЕ ҚОСЫЛЫҢЫЗ",
          featured: true,
        },
        {
          name: "Компания",
          price: null,
          description: "Швейцарияда тұрақты көріну мен стратегиялық ынтымақтастық іздейтін ұйымдар үшін.",
          features: ["Бренд көрінісі", "Жетекші networking", "Спонсорлық мүмкіндіктер"],
          cta: "Бізбен хабарласыңыз",
          featured: false,
        },
      ],
    },
    network: {
      eyebrow: "Неліктен бізге қосылу керек",
      title: "Желі ғана емес — стратегиялық мәдени және бизнес платформасы",
      description:
        "Біздің мүшелеріміз диалог, сенім және ортақ мақсат арқылы қосылады. Біз ұзақ мерзімді жобалар, серіктестіктер және ынтымақтастыққа айналатын байланыстарды қалыптастыруға көмектесеміз.",
      highlights: [
        "Швейцариялық кәсіпкерлер мен қазақстандық әріптестер үшін бизнес таныстырулары",
        "Жеке және мемлекеттік сектор арасындағы ынтымақтастық мүмкіндіктері",
        "Нарыққа кіру, сенім орнату және қарым-қатынас дамыту бойынша кеңестер",
        "Қауымдастық қатысуын және көрінімділігін күшейтетін мәдени бағдарламалар",
      ],
    },
    events: {
      eyebrow: "Іс-шаралар",
      title: "Кездесу, алмасу және өсу мүмкіндіктері",
      description:
        "Біздің бағдарламамыз мағыналы кездесулерге, бизнес таныстыруларға, мәдени алмасуларға және нақты серіктестікке әкелетін әңгімелерге бағытталған.",
      items: [
        {
          date: "12 Feb 2027",
          title: "Қазақстан бизнес форумы",
          location: "Шаффхаузен",
          description:
            "Швейцариялық және қазақстандық компаниялар үшін сауда, инвестиция және ынтымақтастық мүмкіндіктерін зерттейтін стратегиялық форум.",
        },
        {
          date: "08 Mar 2027",
          title: "Мәдени кеш: Қазақстан дауыстары",
          location: "Цюрих",
          description:
            "Әлемдерді жақындастыратын музыка, әңгімелер және мәдени алмасу кештері.",
        },
        {
          date: "18 Apr 2027",
          title: "Мүшелер networking кеші",
          location: "Базель",
          description:
            "Ортақ қызығушылықтары бар жаңашылдарды, кеңесшілерді және шешім қабылдаушыларды біріктіретін таңдалған бизнес кеші.",
        },
      ],
    },
    newsletter: {
      eyebrow: "Байланыста болыңыз",
      title: "Швейцария-Қазақстан қауымдастығын бақылай отырып, жаңа мүмкіндіктерді ашыңыз.",
      description:
        "Іс-шаралар, мүшелердің оқиғалары және Швейцария-Қазақстан қарым-қатынастарын нығайтуға бағытталған мәдени бастамалар туралы жаңартуларды алыңыз.",
      placeholder: "Бизнес электрондық поштасын енгізіңіз",
      button: "Жазылу",
      primaryCta: "Мүшелікке қосылыңыз",
      secondaryCta: "Бізбен хабарласыңыз",
    },
    signupBanner: {
      title: "Жаңалықтардан хабардар болыңыз",
      emailNotice: "Жазылу сұрауын жіберу үшін пошта қолданбасы ашылады.",
    },
    sponsors: {
      title: "Демеушілер",
      placeholder: "Демеуші үлгісі",
    },
    footer: {
      title: "Швейцария мен Қазақстан арасындағы сенімділікті қалыптастыру.",
      description:
        "Біз кәсіби мамандарға, отбасыларға және бизнеске мәдениет, пікірталас және коммерция бірге өсетін ыңғайлы ортада кездесуге көмектесеміз.",
      contact: "Байланыс",
      explore: "Шолу",
      companyName: "Швейцария-Қазақстан мәдени орталығы",
      address: "Шаффхаузен, Швейцария",
      email: "hello@swisskazakhcenter.ch",
      phone: "+41 52 000 00 00",
    },
    stats: [
      { value: "Шаффхаузен", label: "Швейцариядағы базасы" },
      { value: "Мәдени", label: "Бизнес алмасуы" },
      { value: "Мүшелер", label: "Швейцария & Қазақстан желісі" },
      { value: "Іс-шаралар", label: "Сақталған қауымдастық кездесулері" },
    ],
  },
  de: {
    nav: {
      about: "Über uns",
      membership: "Mitgliedschaft",
      sponsorship: "Sponsoring",
      events: "Veranstaltungen",
      networking: "Networking",
    },
    cta: "Mitglied werden",
    hero: {
      titleLines: ["Willkommen im", "Schweizerisch-Kasachischen Zentrum"],
      primary: "Mitglied werden",
      secondary: "Mehr erfahren",
      focusAreas: ["Kultur", "Bildung", "Networking"],
      cardLabel: "Community",
      cardMembers: "Mitglieder 2027",
      mission: "Mission",
      missionText:
        "Menschen aus der Schweiz und Kasachstan durch Kultur, Geschäft und vertrauensvolle Beziehungen verbinden, damit echte langfristige Werte entstehen.",
    },
    news: {
      sectionLabel: "Neuigkeiten und Veranstaltungen",
      featuredLabel: "Aktuelle Meldung",
      featuredTitle: "Die Schweizer und kasachische Gemeinschaft verbinden",
      featuredLink: "Mehr über das Zentrum",
      eventsLink: "Veranstaltungen entdecken",
      upcoming: {
        heading: "Kommende Veranstaltungen",
        date: "12. Februar 2027 | 10:00 - 12:00",
        location: "Schaffhausen, Schweiz",
        title: "Treffen der Schweizerisch-Kasachischen Gemeinschaft",
      },
      past: {
        heading: "Vergangene Veranstaltungen",
        date: "15. November 2026 | 18:00 - 20:00",
        location: "Zürich, Schweiz",
        title: "Ein Abend des kulturellen Austauschs",
      },
    },
    about: {
      eyebrow: "Über das Zentrum",
      title: "Eine vertrauensvolle Brücke zwischen Schweizer und kasachischer Gemeinschaft",
      description:
        "Das Schweizerisch-Kasachische Kulturzentrum hat seinen Sitz in Schaffhausen und verbindet Menschen durch gemeinsame Werte, Geschäftsmöglichkeiten und kulturellen Austausch.",
      pillars: [
        {
          title: "Business Matchmaking",
          description:
            "Wir verbinden Gründer, Führungskräfte und Fachleute, die echte geschäftliche Chancen zwischen der Schweiz und Kasachstan aufbauen möchten.",
        },
        {
          title: "Kulturelle Verbindung",
          description:
            "Unser Institut schafft eine vertrauensvolle Plattform für kulturellen Austausch, Diaspora-Beteiligung und sinnvolle lokale Beziehungen.",
        },
        {
          title: "Gemeinschaftsführung",
          description:
            "Von Networking-Frühstücks bis hin zu Partnerveranstaltungen unterstützen wir Mitglieder dabei, Sichtbarkeit, Partnerschaften und langfristiges Vertrauen aufzubauen.",
        },
        {
          title: "Strategische Sichtbarkeit",
          description:
            "Mitglieder erhalten Zugang zu kuratierten Einführungen, Thought-Leadership-Momenten und Chancen, die Wachstum in beiden Märkten fördern.",
        },
      ],
    },
    membership: {
      eyebrow: "Mitgliedschaft",
      title: "Werde Teil einer Premium-Community aus Fachleuten und Partnern",
      description:
        "Egal, ob Sie Geschäftsbeziehungen aufbauen, Ihr Netzwerk erweitern oder den kulturellen Austausch fördern möchten – Ihre Mitgliedschaft hilft, die nächste Phase der Schweizerisch-Kasachischen Zusammenarbeit zu gestalten.",
      popular: "Beliebt",
      perYear: "/ Jahr",
      customPrice: "Individueller Preis",
      plans: [
        {
          name: "Einzelperson",
          price: "CHF 390",
          description: "Für Einzelpersonen, die sich mit der Schweizerisch-Kasachischen Gemeinschaft vernetzen möchten.",
          features: ["Veranstaltungseinladungen", "Community-Newsletter", "Zugang zum Mitgliederverzeichnis"],
          cta: "Mitmachen",
          featured: false,
        },
        {
          name: "Studierende",
          price: "CHF 180",
          description: "Für Studierende, die sich mit der Schweizerisch-Kasachischen Gemeinschaft vernetzen möchten.",
          features: ["Veranstaltungseinladungen", "Community-Newsletter", "Zugang zum Mitgliederverzeichnis"],
          cta: "Mitmachen",
          featured: false,
        },
        {
          name: "Verein",
          price: "CHF 1,250",
          description: "Für Vereine, die grenzüberschreitende Verbindungen aufbauen.",
          features: ["Priorisierter Veranstaltungszugang", "Business Networking", "Mitglieder-Einführungen"],
          cta: "MACHEN SIE MIT",
          featured: true,
        },
        {
          name: "Unternehmen",
          price: null,
          description: "Für Organisationen, die nachhaltige Sichtbarkeit und strategische Partnerschaften in der Schweiz suchen.",
          features: ["Markenpräsenz", "Executive Networking", "Sponsoringsmöglichkeiten"],
          cta: "Kontakt aufnehmen",
          featured: false,
        },
      ],
    },
    network: {
      eyebrow: "Warum mitmachen",
      title: "Mehr als ein Netzwerk – eine strategische kulturelle und geschäftliche Plattform",
      description:
        "Unsere Mitglieder treffen sich durch Dialog, Vertrauen und gemeinsame Ziele. Wir helfen dabei, Beziehungen zu schaffen, die in bedeutende Projekte, Partnerschaften und Kooperationen münden.",
      highlights: [
        "Business-Einführungen für Schweizer Fachleute und kasachische Partner",
        "Möglichkeiten für Zusammenarbeit im öffentlichen und privaten Sektor",
        "Beratung zu Markteintritt, Vertrauen und Beziehungsentwicklung",
        "Kulturelle Programme, die das Gemeinschaftsengagement und die Sichtbarkeit stärken",
      ],
    },
    events: {
      eyebrow: "Veranstaltungen",
      title: "Gelegenheiten zum Kennenlernen, Austausch und Wachstum",
      description:
        "Unser Programm ist auf bedeutungsvolle Begegnungen ausgerichtet – Geschäftsvorstellungen, kulturelle Austausche und Gespräche, die zu echten Partnerschaften führen.",
      items: [
        {
          date: "12 Feb 2027",
          title: "Kasachischer Business-Forum",
          location: "Schaffhausen",
          description:
            "Ein strategischer Forum für Schweizer und kasachische Unternehmen im Bereich Handel, Investitionen und Partnerschaften.",
        },
        {
          date: "08 Mar 2027",
          title: "Kultureller Abend: Stimmen Kasachstans",
          location: "Zürich",
          description:
            "Ein Abend mit Musik, Gesprächen und kulturellem Austausch, der die Gemeinschaft näher zusammenbringt.",
        },
        {
          date: "18 Apr 2027",
          title: "Mitglieder-Networking-Abend",
          location: "Basel",
          description:
            "Ein kuratierter Business-Abend für Gründer, Berater und Entscheidungsträger mit gemeinsamen Interessen.",
        },
      ],
    },
    newsletter: {
      eyebrow: "Bleiben Sie verbunden",
      title: "Folgen Sie der Schweizerisch-Kasachischen Gemeinschaft und entdecken Sie neue Chancen.",
      description:
        "Erhalten Sie Updates zu Veranstaltungen, Mitgliedergeschichten und kulturellen Initiativen, die die Beziehung zwischen Schweiz und Kasachstan stärken.",
      placeholder: "Geben Sie Ihre geschäftliche E-Mail ein",
      button: "Anmelden",
      primaryCta: "Mitglied werden",
      secondaryCta: "Kontakt aufnehmen",
    },
    signupBanner: {
      title: "Bleiben Sie auf dem Laufenden",
      emailNotice: "Öffnet Ihr E-Mail-Programm für eine Anmeldeanfrage.",
    },
    sponsors: {
      title: "Sponsoren",
      placeholder: "Beispielsponsor",
    },
    footer: {
      title: "Vertrauen zwischen der Schweiz und Kasachstan aufbauen.",
      description:
        "Wir helfen Fachleuten, Familien und Unternehmen, an einem einladenden Ort aufeinanderzutreffen, an dem Kultur, Dialog und Wirtschaft gemeinsam wachsen.",
      contact: "Kontakt",
      explore: "Entdecken",
      companyName: "Schweizerisch-Kasachisches Kulturzentrum",
      address: "Schaffhausen, Schweiz",
      email: "hello@swisskazakhcenter.ch",
      phone: "+41 52 000 00 00",
    },
    stats: [
      { value: "Schaffhausen", label: "Standort in der Schweiz" },
      { value: "Kulturell", label: "Geschäftsaustausch" },
      { value: "Mitglieder", label: "Schweizer & kasachisches Netzwerk" },
      { value: "Veranstaltungen", label: "Kuratierte Community-Events" },
    ],
  },
  ru: {
    nav: {
      about: "О нас",
      membership: "Членство",
      sponsorship: "Спонсорство",
      events: "Мероприятия",
      networking: "Нетворкинг",
    },
    cta: "Стать участником",
    hero: {
      titleLines: ["Добро пожаловать в", "Швейцарско-Казахстанский центр"],
      primary: "Стать участником",
      secondary: "Узнать больше",
      focusAreas: ["Культура", "Образование", "Нетворкинг"],
      cardLabel: "Сообщество",
      cardMembers: "Участники 2027",
      mission: "Миссия",
      missionText:
        "Соединять людей Швейцарии и Казахстана через культуру, бизнес и доверительные отношения, создавая ценность на долгие годы.",
    },
    news: {
      sectionLabel: "Новости и мероприятия",
      featuredLabel: "Главная новость",
      featuredTitle: "Объединяя сообщества Швейцарии и Казахстана",
      featuredLink: "Узнать о центре",
      eventsLink: "Смотреть мероприятия",
      upcoming: {
        heading: "Предстоящие мероприятия",
        date: "12 февраля 2027 | 10:00 - 12:00",
        location: "Шаффхаузен, Швейцария",
        title: "Встреча швейцарско-казахстанского сообщества",
      },
      past: {
        heading: "Прошедшие мероприятия",
        date: "15 ноября 2026 | 18:00 - 20:00",
        location: "Цюрих, Швейцария",
        title: "Вечер культурного обмена",
      },
    },
    about: {
      eyebrow: "О центре",
      title: "Доверенный мост между швейцарским и казахстанским сообществами",
      description:
        "Швейцарско-Казахский культурный центр расположен в Шаффхаузене и создан для объединения людей вокруг общих ценностей, деловых возможностей и культурного обмена.",
      pillars: [
        {
          title: "Деловой мэтчинг",
          description:
            "Мы объединяем основателей, руководителей и специалистов, которые хотят создавать реальные коммерческие возможности между Швейцарией и Казахстаном.",
        },
        {
          title: "Культурная связь",
          description:
            "Наш институт создает доверительную платформу для культурного обмена, вовлечения диаспоры и значимых местных связей.",
        },
        {
          title: "Лидерство сообщества",
          description:
            "От деловых завтраков до партнерских мероприятий мы помогаем участникам развивать видимость, партнерства и долгосрочное доверие.",
        },
        {
          title: "Стратегическая видимость",
          description:
            "Участники получают доступ к отобранным знакомствам, событиям профессионального лидерства и возможностям, поддерживающим рост на обоих рынках.",
        },
      ],
    },
    membership: {
      eyebrow: "Членство",
      title: "Присоединяйтесь к премиальному сообществу профессионалов и партнеров",
      description:
        "Независимо от того, строите ли вы деловые отношения, расширяете сеть или поддерживаете культурный обмен, ваше членство помогает формировать следующий этап швейцарско-казахстанского сотрудничества.",
      popular: "Популярно",
      perYear: "/ год",
      customPrice: "Индивидуальная цена",
      plans: [
        {
          name: "Индивидуальное",
          price: "CHF 390",
          description: "Для тех, кто хочет стать частью швейцарско-казахстанского сообщества.",
          features: ["Приглашения на события", "Новости сообщества", "Доступ к каталогу участников"],
          cta: "Присоединиться",
          featured: false,
        },
        {
          name: "Студенческое",
          price: "CHF 180",
          description: "Для студентов, которые хотят стать частью швейцарско-казахстанского сообщества.",
          features: ["Приглашения на события", "Новости сообщества", "Доступ к каталогу участников"],
          cta: "Присоединиться",
          featured: false,
        },
        {
          name: "Ассоциация",
          price: "CHF 1,250",
          description: "Для ассоциаций, развивающих международные связи.",
          features: ["Приоритетный доступ к событиям", "Бизнес-сеть", "Знакомства с участниками"],
          cta: "ПРИСОЕДИНЯЙТЕСЬ К НАМ",
          featured: true,
        },
        {
          name: "Компания",
          price: null,
          description: "Для организаций, стремящихся к устойчивой видимости и стратегическому партнерству в Швейцарии.",
          features: ["Видимость бренда", "Executive networking", "Возможности спонсорства"],
          cta: "Связаться с нами",
          featured: false,
        },
      ],
    },
    network: {
      eyebrow: "Почему стоит присоединиться",
      title: "Больше, чем сеть — стратегическая культурная и деловая платформа",
      description:
        "Наши участники соединяются через диалог, доверие и общие цели. Мы помогаем создавать отношения, которые превращаются в значимые проекты, партнерства и сотрудничество.",
      highlights: [
        "Деловые знакомства для швейцарских специалистов и казахстанских партнеров",
        "Возможности сотрудничества в частном и государственном секторах",
        "Консультации по выходу на рынок, построению доверия и развитию отношений",
        "Культурные программы, укрепляющие вовлеченность сообщества и его видимость",
      ],
    },
    events: {
      eyebrow: "Мероприятия",
      title: "Возможности для встреч, обмена и роста",
      description:
        "Наша программа создана для значимых встреч — деловых знакомств, культурного обмена и разговоров, которые приводят к настоящим партнёрствам.",
      items: [
        {
          date: "12 Feb 2027",
          title: "Казахстанский бизнес-форум",
          location: "Шаффхаузен",
          description:
            "Стратегический форум для швейцарских и казахстанских компаний, исследующих торговлю, инвестиции и партнерские возможности.",
        },
        {
          date: "08 Mar 2027",
          title: "Культурный вечер: Голоса Казахстана",
          location: "Цюрих",
          description:
            "Вечер музыки, разговоров и культурного обмена, который сближает сообщества.",
        },
        {
          date: "18 Apr 2027",
          title: "Вечер нетворкинга участников",
          location: "Базель",
          description:
            "Отобранный деловой ужин для основателей, консультантов и лиц, принимающих решения, с общими интересами.",
        },
      ],
    },
    newsletter: {
      eyebrow: "Оставайтесь на связи",
      title: "Следите за швейцарско-казахстанским сообществом и открывайте новые возможности.",
      description:
        "Получайте обновления о мероприятиях, историях участников и культурных инициативах, направленных на укрепление отношений между Швейцарией и Казахстаном.",
      placeholder: "Введите ваш рабочий email",
      button: "Подписаться",
      primaryCta: "Стать участником",
      secondaryCta: "Связаться с нами",
    },
    signupBanner: {
      title: "Будьте в курсе новостей",
      emailNotice: "Откроется почтовое приложение для запроса на подписку.",
    },
    sponsors: {
      title: "Спонсоры",
      placeholder: "Пример спонсора",
    },
    footer: {
      title: "Укрепление доверия между Швейцарией и Казахстаном.",
      description:
        "Мы помогаем профессионалам, семьям и бизнесу встречаться в welcoming environment where culture, dialogue, and commerce grow together.",
      contact: "Контакты",
      explore: "Обзор",
      companyName: "Швейцарско-Казахстанский культурный центр",
      address: "Шаффхаузен, Швейцария",
      email: "hello@swisskazakhcenter.ch",
      phone: "+41 52 000 00 00",
    },
    stats: [
      { value: "Шаффхаузен", label: "База в Швейцарии" },
      { value: "Культурный", label: "Деловой обмен" },
      { value: "Участники", label: "Швейцарская & казахстанская сеть" },
      { value: "Мероприятия", label: "Отобранные встречи сообщества" },
    ],
  },
} as const;
