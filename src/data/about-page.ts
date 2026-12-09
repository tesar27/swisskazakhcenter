import type { Locale } from "@/i18n/translations";

type AboutPageContent = {
  eyebrow: string;
  title: string;
  introduction: string;
  paragraphs: string[];
  missionVision: string;
  mission: { title: string; paragraphs: string[] };
  vision: { title: string; paragraphs: string[] };
  valuesTitle: string;
  values: { title: string; description: string }[];
  boardTitle: string;
  boardSubtitle: string;
  boardParagraphs: string[];
  team: {
    title: string;
    subtitle: string;
    introduction: string;
    members: { name: string; role: string; description: string }[];
  };
};

export const aboutPageContent: Record<Locale, AboutPageContent> = {
  en: {
    eyebrow: "Switzerland · Kazakhstan",
    title: "About the Center",
    introduction: "Bringing Switzerland and Kazakhstan Closer Together",
    paragraphs: [
      "The Swiss-Kazakh Center is an international platform dedicated to strengthening relations between Switzerland and Kazakhstan through cultural exchange, education and business cooperation.",
      "Based in Schaffhausen, Switzerland, the Center brings together individuals, businesses, institutions and communities from both countries, creating opportunities for meaningful connections, knowledge sharing and long-term partnerships.",
      "Our goal is to serve as a bridge between two countries, promoting mutual understanding, encouraging collaboration and opening new opportunities across different sectors.",
      "We believe that strong international relationships are built through dialogue, shared experiences and a common vision for the future.",
    ],
    missionVision: "Our Mission & Vision",
    mission: {
      title: "Our Mission",
      paragraphs: [
        "To strengthen connections between Kazakhstan and Switzerland by promoting cultural understanding, educational opportunities and business cooperation.",
        "We aim to create a welcoming platform where people, organizations and institutions can meet, exchange ideas and develop meaningful partnerships.",
      ],
    },
    vision: {
      title: "Our Vision",
      paragraphs: [
        "To become a recognized platform for Swiss-Kazakh cooperation, fostering lasting relationships, inspiring new initiatives and creating opportunities for future generations.",
      ],
    },
    valuesTitle: "Our Values",
    values: [
      { title: "Connection", description: "Bringing people, communities and institutions together." },
      { title: "Cooperation", description: "Building strong and sustainable partnerships." },
      { title: "Cultural Exchange", description: "Promoting mutual understanding and respect for traditions." },
      { title: "Innovation", description: "Encouraging new ideas, knowledge and opportunities." },
      { title: "Trust", description: "Developing relationships based on transparency and shared values." },
    ],
    boardTitle: "Board Members",
    boardSubtitle: "Leadership & Governance",
    boardParagraphs: [
      "The Swiss-Kazakh Center is guided by its Board Members, who contribute their expertise, experience and strategic vision to the development of the Center.",
      "Their leadership supports our mission to strengthen cooperation between Kazakhstan and Switzerland and advance our long-term objectives.",
    ],
    team: {
      title: "Our Team",
      subtitle: "The People Behind the Center",
      introduction:
        "Our team is dedicated to developing the Swiss-Kazakh Center, building partnerships and bringing cultural, educational and business initiatives to life.",
      members: [
        {
          name: "Dana Italmasova",
          role: "Director",
          description:
            "Responsible for the overall direction and development of the Swiss-Kazakh Center, fostering strategic relationships and supporting cooperation between Kazakhstan and Switzerland.",
        },
        {
          name: "Aigerim Abdrakhmanova",
          role: "Project Coordinator",
          description:
            "Coordinates the development and implementation of the Center's initiatives, supports organizational processes and facilitates communication with partners.",
        },
      ],
    },
  },
  kk: {
    eyebrow: "Швейцария · Қазақстан",
    title: "Орталық туралы",
    introduction: "Швейцария мен Қазақстанды жақындастыру",
    paragraphs: [
      "Швейцария-Қазақстан орталығы мәдени алмасу, білім және іскерлік ынтымақтастық арқылы Швейцария мен Қазақстан арасындағы қарым-қатынасты нығайтуға арналған халықаралық алаң.",
      "Швейцарияның Шаффхаузен қаласында орналасқан орталық екі елдің адамдарын, кәсіпорындарын, мекемелері мен қауымдастықтарын біріктіріп, маңызды байланыстарға, білім алмасуға және ұзақ мерзімді серіктестікке мүмкіндік жасайды.",
      "Біздің мақсатымыз — екі ел арасындағы көпір болу, өзара түсіністікті нығайту, ынтымақтастықты қолдау және түрлі салаларда жаңа мүмкіндіктер ашу.",
      "Біз берік халықаралық қарым-қатынастар диалог, ортақ тәжірибе және болашаққа ортақ көзқарас арқылы қалыптасады деп сенеміз.",
    ],
    missionVision: "Біздің миссиямыз бен көзқарасымыз",
    mission: {
      title: "Біздің миссиямыз",
      paragraphs: [
        "Мәдени түсіністікке, білім беру мүмкіндіктеріне және іскерлік ынтымақтастыққа ықпал ете отырып, Қазақстан мен Швейцария арасындағы байланыстарды нығайту.",
        "Біз адамдар, ұйымдар мен мекемелер кездесіп, пікір алмасып, маңызды серіктестіктер құра алатын ашық алаң қалыптастыруға ұмтыламыз.",
      ],
    },
    vision: {
      title: "Біздің көзқарасымыз",
      paragraphs: [
        "Тұрақты қарым-қатынастарды дамытатын, жаңа бастамаларға шабыт беретін және болашақ ұрпақ үшін мүмкіндіктер жасайтын швейцариялық-қазақстандық ынтымақтастықтың танымал алаңына айналу.",
      ],
    },
    valuesTitle: "Біздің құндылықтарымыз",
    values: [
      { title: "Байланыс", description: "Адамдарды, қауымдастықтар мен мекемелерді біріктіру." },
      { title: "Ынтымақтастық", description: "Берік және тұрақты серіктестіктер құру." },
      { title: "Мәдени алмасу", description: "Өзара түсіністік пен дәстүрлерге құрметті қолдау." },
      { title: "Инновация", description: "Жаңа идеяларды, білім мен мүмкіндіктерді ынталандыру." },
      { title: "Сенім", description: "Ашықтық пен ортақ құндылықтарға негізделген қарым-қатынас орнату." },
    ],
    boardTitle: "Басқарма мүшелері",
    boardSubtitle: "Басшылық және басқару",
    boardParagraphs: [
      "Швейцария-Қазақстан орталығына оның дамуына тәжірибесін, біліктілігін және стратегиялық көзқарасын қосатын басқарма мүшелері жетекшілік етеді.",
      "Олардың басшылығы Қазақстан мен Швейцария арасындағы ынтымақтастықты нығайту және ұзақ мерзімді мақсаттарымызға жету миссиямызды қолдайды.",
    ],
    team: {
      title: "Біздің команда",
      subtitle: "Орталықтың артындағы адамдар",
      introduction:
        "Біздің команда Швейцария-Қазақстан орталығын дамытуға, серіктестіктер орнатуға және мәдени, білім беру мен іскерлік бастамаларды жүзеге асыруға атсалысады.",
      members: [
        {
          name: "Dana Italmasova",
          role: "Директор",
          description:
            "Швейцария-Қазақстан орталығының жалпы бағыты мен дамуына жауап береді, стратегиялық байланыстарды нығайтып, Қазақстан мен Швейцария арасындағы ынтымақтастықты қолдайды.",
        },
        {
          name: "Aigerim Abdrakhmanova",
          role: "Жоба үйлестірушісі",
          description:
            "Орталық бастамаларын әзірлеу мен жүзеге асыруды үйлестіреді, ұйымдастыру үдерістеріне қолдау көрсетеді және серіктестермен байланысты қамтамасыз етеді.",
        },
      ],
    },
  },
  de: {
    eyebrow: "Schweiz · Kasachstan",
    title: "Über das Center",
    introduction: "Die Schweiz und Kasachstan näher zusammenbringen",
    paragraphs: [
      "Das Swiss-Kazakh Center ist eine internationale Plattform, die sich für die Stärkung der Beziehungen zwischen der Schweiz und Kasachstan durch kulturellen Austausch, Bildung und wirtschaftliche Zusammenarbeit einsetzt.",
      "Das Center mit Sitz in Schaffhausen bringt Menschen, Unternehmen, Institutionen und Gemeinschaften aus beiden Ländern zusammen und schafft Möglichkeiten für wertvolle Begegnungen, Wissensaustausch und langfristige Partnerschaften.",
      "Unser Ziel ist es, eine Brücke zwischen den beiden Ländern zu bilden, das gegenseitige Verständnis zu fördern, Zusammenarbeit zu unterstützen und neue Möglichkeiten in verschiedenen Bereichen zu eröffnen.",
      "Wir glauben, dass starke internationale Beziehungen durch Dialog, gemeinsame Erfahrungen und eine gemeinsame Vision für die Zukunft entstehen.",
    ],
    missionVision: "Unsere Mission & Vision",
    mission: {
      title: "Unsere Mission",
      paragraphs: [
        "Die Verbindungen zwischen Kasachstan und der Schweiz durch kulturelles Verständnis, Bildungsmöglichkeiten und wirtschaftliche Zusammenarbeit stärken.",
        "Wir möchten eine offene Plattform schaffen, auf der Menschen, Organisationen und Institutionen einander begegnen, Ideen austauschen und wertvolle Partnerschaften entwickeln können.",
      ],
    },
    vision: {
      title: "Unsere Vision",
      paragraphs: [
        "Eine anerkannte Plattform für die schweizerisch-kasachische Zusammenarbeit werden, die dauerhafte Beziehungen fördert, neue Initiativen anregt und Chancen für kommende Generationen schafft.",
      ],
    },
    valuesTitle: "Unsere Werte",
    values: [
      { title: "Verbindung", description: "Menschen, Gemeinschaften und Institutionen zusammenbringen." },
      { title: "Zusammenarbeit", description: "Starke und nachhaltige Partnerschaften aufbauen." },
      { title: "Kultureller Austausch", description: "Gegenseitiges Verständnis und Respekt für Traditionen fördern." },
      { title: "Innovation", description: "Neue Ideen, Wissen und Möglichkeiten unterstützen." },
      { title: "Vertrauen", description: "Beziehungen auf Transparenz und gemeinsamen Werten aufbauen." },
    ],
    boardTitle: "Vorstandsmitglieder",
    boardSubtitle: "Leitung & Governance",
    boardParagraphs: [
      "Das Swiss-Kazakh Center wird von seinen Vorstandsmitgliedern geleitet, die ihre Fachkenntnisse, Erfahrung und strategische Vision in die Entwicklung des Centers einbringen.",
      "Ihre Leitung unterstützt unsere Mission, die Zusammenarbeit zwischen Kasachstan und der Schweiz zu stärken und unsere langfristigen Ziele voranzubringen.",
    ],
    team: {
      title: "Unser Team",
      subtitle: "Die Menschen hinter dem Center",
      introduction:
        "Unser Team setzt sich für die Weiterentwicklung des Swiss-Kazakh Centers, den Aufbau von Partnerschaften und die Umsetzung kultureller, bildungsbezogener und wirtschaftlicher Initiativen ein.",
      members: [
        {
          name: "Dana Italmasova",
          role: "Direktorin",
          description:
            "Verantwortet die allgemeine Ausrichtung und Entwicklung des Swiss-Kazakh Centers, pflegt strategische Beziehungen und unterstützt die Zusammenarbeit zwischen Kasachstan und der Schweiz.",
        },
        {
          name: "Aigerim Abdrakhmanova",
          role: "Projektkoordinatorin",
          description:
            "Koordiniert die Entwicklung und Umsetzung der Initiativen des Centers, unterstützt organisatorische Abläufe und erleichtert die Kommunikation mit Partnern.",
        },
      ],
    },
  },
  ru: {
    eyebrow: "Швейцария · Казахстан",
    title: "О центре",
    introduction: "Сближая Швейцарию и Казахстан",
    paragraphs: [
      "Швейцарско-казахстанский центр — международная платформа, призванная укреплять отношения между Швейцарией и Казахстаном через культурный обмен, образование и деловое сотрудничество.",
      "Центр расположен в Шаффхаузене, Швейцария, и объединяет людей, компании, учреждения и сообщества двух стран, создавая возможности для значимых связей, обмена знаниями и долгосрочного партнёрства.",
      "Наша цель — служить мостом между двумя странами, содействовать взаимопониманию, поддерживать сотрудничество и открывать новые возможности в разных сферах.",
      "Мы верим, что прочные международные отношения строятся на диалоге, общем опыте и общем видении будущего.",
    ],
    missionVision: "Наша миссия и видение",
    mission: {
      title: "Наша миссия",
      paragraphs: [
        "Укреплять связи между Казахстаном и Швейцарией, содействуя культурному взаимопониманию, образовательным возможностям и деловому сотрудничеству.",
        "Мы стремимся создать открытую платформу, где люди, организации и учреждения могут встречаться, обмениваться идеями и развивать значимые партнёрские отношения.",
      ],
    },
    vision: {
      title: "Наше видение",
      paragraphs: [
        "Стать признанной платформой швейцарско-казахстанского сотрудничества, которая укрепляет долгосрочные связи, вдохновляет новые инициативы и создаёт возможности для будущих поколений.",
      ],
    },
    valuesTitle: "Наши ценности",
    values: [
      { title: "Связь", description: "Объединять людей, сообщества и учреждения." },
      { title: "Сотрудничество", description: "Создавать прочные и устойчивые партнёрства." },
      { title: "Культурный обмен", description: "Поддерживать взаимопонимание и уважение к традициям." },
      { title: "Инновации", description: "Поощрять новые идеи, знания и возможности." },
      { title: "Доверие", description: "Развивать отношения на основе прозрачности и общих ценностей." },
    ],
    boardTitle: "Члены правления",
    boardSubtitle: "Руководство и управление",
    boardParagraphs: [
      "Швейцарско-казахстанским центром руководят члены правления, которые вносят в развитие центра свои знания, опыт и стратегическое видение.",
      "Их руководство поддерживает нашу миссию по укреплению сотрудничества между Казахстаном и Швейцарией и достижению долгосрочных целей.",
    ],
    team: {
      title: "Наша команда",
      subtitle: "Люди, стоящие за Центром",
      introduction:
        "Наша команда развивает Швейцарско-казахстанский центр, выстраивает партнёрские отношения и воплощает в жизнь культурные, образовательные и деловые инициативы.",
      members: [
        {
          name: "Dana Italmasova",
          role: "Директор",
          description:
            "Отвечает за общее направление и развитие Швейцарско-казахстанского центра, укрепляет стратегические связи и поддерживает сотрудничество между Казахстаном и Швейцарией.",
        },
        {
          name: "Aigerim Abdrakhmanova",
          role: "Координатор проектов",
          description:
            "Координирует разработку и реализацию инициатив Центра, поддерживает организационные процессы и содействует общению с партнёрами.",
        },
      ],
    },
  },
};

export const boardMembers = [
  { name: "Mustafa Sahin", organization: "Eurasia Group", image: "/BMHerrSahin.png", portrait: "/BMHerrSahinFoto.png" },
  { name: "Dalibor Petranovic", organization: "Eurasia Group", image: "/BMDalibor.png" },
  { name: "Thomas Meister", organization: "Walder Wyss", image: "/BMMeister.png" },
  { name: "Marc G. Gianotti", organization: "cti vascular", portrait: "/Gianotti.png", logo: "/cti_vascular_logo.avif" },
  { name: "Dr. Graziano Pedroja", organization: "Juris", image: "/BMPedroja.png" },
  { name: "Martin Busenhart", organization: "Walder Wyss", image: "/BMBusenhart.png" },
] as const;
