import type { Locale } from "@/i18n/translations";

type FocusAreaSection = {
  title: string;
  paragraphs?: string[];
  items?: { title: string; description: string }[];
};

type FocusArea = {
  introduction: string;
  paragraphs: string[];
  sections: FocusAreaSection[];
  conclusion?: {
    title: string;
    paragraphs: string[];
    emphasis?: string;
  };
};

type FocusAreaContent = {
  eyebrow: string;
  photoNote: string;
  invitation: string;
  membershipLink: string;
  areas: [FocusArea, FocusArea, FocusArea];
};

export const focusAreaContent: Record<Locale, FocusAreaContent> = {
  en: {
    eyebrow: "Switzerland · Kazakhstan",
    photoNote: "Swiss and Kazakh heritage, learning and business in pictures",
    invitation: "Be part of the conversation",
    membershipLink: "Explore membership",
    areas: [
      {
        introduction: "Bridging Cultures. Celebrating Heritage. Creating Connections.",
        paragraphs: [
          "The Swiss-Kazakh Center is a place where the rich cultural heritage of Switzerland and Kazakhstan meets, creating opportunities for dialogue, understanding and meaningful connections.",
          "We believe that culture is one of the strongest bridge between nations through traditions, art, music, cuisine and shared experiences to bring people closer and celebrate the unique identity of the countries.",
          "Our mission is to promote cultural exchange, preserve traditions and introduce the beauty and diversity of Swiss and Kazakh heritage to a wider international audience.",
        ],
        sections: [
          {
            title: "Discover Cultures",
            items: [
              {
                title: "Switzerland – A Heritage of Diversity and Tradition",
                description:
                  "Explore Switzerland's rich cultural landscape, shaped by its multilingual identity, regional traditions, craftsmanship, music and distinctive Alpine heritage. From traditional festivals and folk music to local customs and culinary experiences, Swiss culture reflects a deep connection to history and community.",
              },
              {
                title: "Kazakhstan – A Land of Traditions and Hospitality",
                description:
                  "Discover the spirit of Kazakhstan through its nomadic heritage, traditional music, craftsmanship, national cuisine and warm hospitality. From the sounds of the dombra to the beauty of traditional ornaments and the symbolism of the yurt, Kazakh culture reflects centuries of history, creativity and strong community values.",
              },
            ],
          },
          {
            title: "Our Cultural Activities",
            items: [
              {
                title: "Cultural Events & Celebrations",
                description:
                  "We organize and support cultural events that celebrate the traditions, holidays and national heritage of Switzerland and Kazakhstan, bringing communities together.",
              },
              {
                title: "Art, Music & Performances",
                description:
                  "We create a platform for artists, musicians, performers and creative talents to share their work, introduce their cultural identity and inspire audiences.",
              },
              {
                title: "Traditional Heritage & Crafts",
                description:
                  "We promote traditional craftsmanship, national costumes, ornaments, folk art and other cultural expressions that preserve the heritage of both nations.",
              },
              {
                title: "Cultural Exchange & Community",
                description:
                  "We encourage interaction between Kazakh and Swiss communities through cultural gatherings, exhibitions, festivals and shared experiences.",
              },
            ],
          },
        ],
        conclusion: {
          title: "Experience the Cultures. Build Connections.",
          paragraphs: [
            "Whether you are interested in discovering new traditions, participating in cultural events or connecting with people from different backgrounds, the Swiss-Kazakh Center welcomes you.",
          ],
          emphasis: "Two countries. Two cultures. One shared space for connection.",
        },
      },
      {
        introduction: "Empowering Knowledge - Connecting Opportunities",
        paragraphs: [
          "Education is a key pillar of cooperation between Switzerland and Kazakhstan. The Swiss-Kazakh Center aims to create opportunities for educational exchange, knowledge sharing and professional development, bringing students, universities, educators and institutions from both countries together.",
          "We believe that international education opens doors to new perspectives, strengthens cooperation and empowers the next generation of leaders, professionals and innovators.",
          "Through educational initiatives and partnerships, we seek to build bridges between academic institutions, promote knowledge exchange and support lifelong learning.",
        ],
        sections: [
          {
            title: "Our Educational Focus",
            items: [
              {
                title: "Academic Cooperation",
                description:
                  "Encouraging partnerships between universities, educational institutions and academic communities in Switzerland and Kazakhstan, fostering collaboration and knowledge exchange.",
              },
              {
                title: "Student Exchange & Mobility",
                description:
                  "Promoting opportunities for students to explore international education, participate in exchange initiatives and gain valuable cross-cultural experience.",
              },
              {
                title: "Language & Cultural Learning",
                description:
                  "Supporting language learning and intercultural understanding through opportunities to discover Swiss, Kazakh and international cultures.",
              },
              {
                title: "Professional Development",
                description:
                  "Encouraging training, workshops, seminars and knowledge-sharing initiatives that contribute to professional growth and the development of practical skills.",
              },
              {
                title: "Youth & Future Leaders",
                description:
                  "Creating opportunities for young people to connect, exchange ideas and develop the skills and perspectives needed to succeed in an increasingly interconnected world.",
              },
            ],
          },
        ],
        conclusion: {
          title: "Building the Future Through Education",
          paragraphs: [
            "We believe that investing in education means investing in stronger international relationships and a more connected future.",
            "The Swiss-Kazakh Center welcomes cooperation with universities, educational institutions, organizations and individuals who share our vision of advancing education and creating new opportunities.",
          ],
          emphasis: "Learn. Exchange. Grow. Together.",
        },
      },
      {
        introduction: "Connecting Markets. Creating Opportunities.",
        paragraphs: [
          "The Swiss-Kazakh Center serves as a platform for strengthening business relations between Switzerland and Kazakhstan, bringing together companies, investors, entrepreneurs and institutional partners.",
          "Our mission is to facilitate international business cooperation, promote investment opportunities and support the development of mutually beneficial partnerships between the countries.",
          "By connecting business communities, sharing expertise and encouraging dialogue, we aim to create new opportunities for trade, investment and sustainable economic growth.",
        ],
        sections: [
          {
            title: "Our Business Focus",
            items: [
              {
                title: "Business Cooperation & Partnerships",
                description:
                  "Facilitating connections between Swiss and Kazakh companies, supporting partnerships and encouraging joint business initiatives.",
              },
              {
                title: "Investment Opportunities",
                description:
                  "Promoting investment potential in both countries and connecting investors with promising business opportunities and projects.",
              },
              {
                title: "Trade & Economic Relations",
                description:
                  "Supporting the development of bilateral trade, economic dialogue and commercial cooperation between Switzerland and Kazakhstan.",
              },
              {
                title: "Business Events & Forums",
                description:
                  "Organizing business forums, conferences, meetings and networking events that bring together business leaders, entrepreneurs and decision-makers.",
              },
              {
                title: "Market Entry & Business Development",
                description:
                  "Encouraging companies interested in entering the Swiss or Kazakh markets by facilitating business connections and providing opportunities to exchange market knowledge and experience.",
              },
            ],
          },
        ],
        conclusion: {
          title: "Building Business Bridges",
          paragraphs: [
            "We believe that strong business relationships are built on trust, shared values and long-term cooperations.",
            "The Swiss-Kazakh Center welcomes companies, investors, entrepreneurs and institutions interested in exploring new markets, developing partnerships and strengthening economic ties between Switzerland and Kazakhstan.",
          ],
          emphasis: "Connecting Businesses. Creating Opportunities. Building Partnerships.",
        },
      },
    ],
  },
  kk: {
    eyebrow: "Швейцария · Қазақстан",
    photoNote: "Швейцария мен Қазақстан мәдениеті, білімі және бизнесі",
    invitation: "Әңгімеге қосылыңыз",
    membershipLink: "Мүшелік туралы",
    areas: [
      {
        introduction: "Мәдениет бізді жақындастырып, жаңа көзқарастар мен берік байланыстарға жол ашады.",
        paragraphs: [
          "Швейцария-Қазақстан орталығы қауымдастықтарымызды біріктіретін тарихты, дәстүрлерді және шығармашылық идеяларды дәріптейді. Музыка мен өнерден бастап тағам мен әңгімеге дейін мәдени алмасу бір-бірімізден үйренуге және ортақ құндылықтарды ашуға мүмкіндік береді.",
          "Біз әртүрлі ортадан шыққан адамдарды кездесуге, тәжірибе алмасуға және Швейцария мен Қазақстан арасындағы өзара түсіністікті нығайтуға шақырамыз. Әр кездесу өзіндік ерекшеліктерімізді де, ортақ тұстарымызды да бағалауға мүмкіндік береді.",
        ],
        sections: [
          {
            title: "Мәдениет арқылы қауымдастық құру",
            paragraphs: [
              "Мәдени кездесулер, шығармашылық ынтымақтастық және сұхбаттар дәстүрлерге де, жаңа үндерге де орын береді. Бірге идеялар мен достық шекарадан асатын ашық қауымдастық құра аламыз.",
            ],
          },
        ],
      },
      {
        introduction: "Бір-бірімізден үйрену шекарадан тыс мүмкіндіктер ашады.",
        paragraphs: [
          "Білім адамдар, идеялар мен ұрпақтар арасындағы көпір болып табылады. Швейцария-Қазақстан орталығы Швейцария мен Қазақстан қауымдастықтары арасындағы ашық пікір және білім алмасуды бағалайды.",
          "Студенттерді, оқытушыларды және мамандарды диалогқа біріктіре отырып, біз қызығушылықты арттыруға, дүниетанымды кеңейтуге және жас ұрпақты жаңа мүмкіндіктерді зерттеуге ынталандыруға үміттенеміз.",
        ],
        sections: [
          {
            title: "Білім мен тәжірибе алмасу кеңістігі",
            paragraphs: [
              "Тәжірибе бөлісуден бастап зерттеу, тіл және кәсіби даму туралы әңгімелерге дейін үйренудің жолы көп. Мағыналы байланыстар адамдарға жаңа идеялар мен жолдарды табуға көмектеседі деп сенеміз.",
            ],
          },
        ],
      },
      {
        introduction: "Берік қарым-қатынас әңгімеден басталып, сенім арқылы нығаяды.",
        paragraphs: [
          "Швейцария-Қазақстан орталығы екі ел арасындағы байланысты нығайтуға мүдделі адамдарды біріктіреді. Қауымдастығымыз әртүрлі мәдениет пен мамандық өкілдерін, кәсіпкерлерді және ұйымдарды байланыстырады.",
          "Идея алмасуды, болашақ серіктестермен танысуды немесе ашық қауымдастықтың мүшесі болуды қаласаңыз да, байланыс орнату тыңдауға, үйренуге және ортақ мүдделерді табуға мүмкіндік береді.",
        ],
        sections: [
          {
            title: "Мақсатты байланыстар",
            paragraphs: [
              "Мағыналы таныстық достыққа, ынтымақтастыққа және жаңа көзқарастарға жол ашады. Диалогқа кеңістік құра отырып, біз алғашқы кездесуден кейін де дамитын қарым-қатынастарды қолдаймыз.",
            ],
          },
        ],
      },
    ],
  },
  de: {
    eyebrow: "Schweiz · Kasachstan",
    photoNote: "Schweizer und kasachische Kultur, Bildung und Wirtschaft",
    invitation: "Werden Sie Teil des Austauschs",
    membershipLink: "Mitgliedschaft entdecken",
    areas: [
      {
        introduction: "Kultur bringt uns einander näher und eröffnet neue Perspektiven und dauerhafte Verbindungen.",
        paragraphs: [
          "Das Swiss-Kazakh Center würdigt die Geschichten, Traditionen und kreativen Ideen, die unsere Gemeinschaften verbinden. Von Musik und Kunst bis hin zu Essen und Gesprächen bietet kultureller Austausch die Möglichkeit, voneinander zu lernen und Gemeinsamkeiten zu entdecken.",
          "Wir laden Menschen mit unterschiedlichen Hintergründen ein, sich zu begegnen, Erfahrungen zu teilen und das Verständnis zwischen der Schweiz und Kasachstan zu stärken. Jede Begegnung bietet Raum, unsere Eigenheiten und Gemeinsamkeiten wertzuschätzen.",
        ],
        sections: [
          {
            title: "Kultur teilen, Gemeinschaft stärken",
            paragraphs: [
              "Kulturelle Begegnungen, kreative Zusammenarbeit und Gespräche schaffen Raum für vertraute Traditionen und neue Stimmen. Gemeinsam können wir eine offene Gemeinschaft gestalten, in der Ideen und Freundschaften Grenzen überwinden.",
            ],
          },
        ],
      },
      {
        introduction: "Voneinander zu lernen eröffnet Möglichkeiten über Grenzen hinweg.",
        paragraphs: [
          "Bildung ist eine Brücke zwischen Menschen, Ideen und Generationen. Das Swiss-Kazakh Center schätzt den offenen Austausch und das Teilen von Wissen zwischen Gemeinschaften in der Schweiz und in Kasachstan.",
          "Indem wir Studierende, Lehrende und Fachleute miteinander ins Gespräch bringen, möchten wir Neugier fördern, Perspektiven erweitern und die nächste Generation inspirieren, neue Möglichkeiten zu entdecken.",
        ],
        sections: [
          {
            title: "Raum für Lernen und Austausch",
            paragraphs: [
              "Vom Teilen persönlicher Erfahrungen bis zu Gesprächen über Forschung, Sprache und berufliche Entwicklung: Lernen hat viele Formen. Wir glauben, dass wertvolle Verbindungen Menschen helfen, neue Ideen und Wege zu finden.",
            ],
          },
        ],
      },
      {
        introduction: "Starke Beziehungen beginnen mit einem Gespräch und wachsen durch Vertrauen.",
        paragraphs: [
          "Das Swiss-Kazakh Center bringt Menschen zusammen, die sich für engere Beziehungen zwischen der Schweiz und Kasachstan interessieren. Unsere Gemeinschaft verbindet Einzelpersonen, Unternehmer und Organisationen über Kulturen und Berufe hinweg.",
          "Ob Sie Ideen austauschen, mögliche Partner kennenlernen oder Teil einer offenen Gemeinschaft werden möchten: Netzwerken bietet Raum zum Zuhören, Lernen und Entdecken gemeinsamer Interessen.",
        ],
        sections: [
          {
            title: "Verbindungen mit Perspektive",
            paragraphs: [
              "Wertvolle Begegnungen können zu Freundschaften, Zusammenarbeit und neuen Perspektiven führen. Mit Raum für Dialog fördern wir Beziehungen, die über ein erstes Treffen hinaus wachsen können.",
            ],
          },
        ],
      },
    ],
  },
  ru: {
    eyebrow: "Швейцария · Казахстан",
    photoNote: "Швейцарская и казахстанская культура, образование и бизнес",
    invitation: "Присоединяйтесь к общению",
    membershipLink: "Узнать о членстве",
    areas: [
      {
        introduction: "Культура сближает нас, открывая новые взгляды и возможности для прочных связей.",
        paragraphs: [
          "Швейцарско-казахстанский центр объединяет людей через истории, традиции и творческие идеи. От музыки и искусства до кухни и общения — культурный обмен помогает учиться друг у друга и находить общее.",
          "Мы приглашаем людей с разным опытом встречаться, делиться впечатлениями и укреплять взаимопонимание между Швейцарией и Казахстаном. Каждая встреча помогает ценить как нашу самобытность, так и то, что нас объединяет.",
        ],
        sections: [
          {
            title: "Делимся культурой, создаём сообщество",
            paragraphs: [
              "Культурные встречи, творческое сотрудничество и диалог дают место как знакомым традициям, так и новым голосам. Вместе мы можем создать открытое сообщество, в котором идеи и дружба преодолевают границы.",
            ],
          },
        ],
      },
      {
        introduction: "Обучаясь друг у друга, мы открываем возможности за пределами границ.",
        paragraphs: [
          "Образование — это мост между людьми, идеями и поколениями. Швейцарско-казахстанский центр ценит открытый диалог и обмен знаниями между сообществами Швейцарии и Казахстана.",
          "Объединяя студентов, преподавателей и специалистов, мы надеемся поддержать любознательность, расширить кругозор и вдохновить новое поколение исследовать новые возможности.",
        ],
        sections: [
          {
            title: "Пространство для обучения и обмена",
            paragraphs: [
              "От обмена опытом до разговоров об исследованиях, языках и профессиональном развитии — обучение принимает разные формы. Мы верим, что значимые связи помогают находить новые идеи и пути развития.",
            ],
          },
        ],
      },
      {
        introduction: "Прочные отношения начинаются с разговора и растут благодаря доверию.",
        paragraphs: [
          "Швейцарско-казахстанский центр объединяет людей, заинтересованных в укреплении связей между Швейцарией и Казахстаном. Наше сообщество связывает людей, предпринимателей и организации разных культур и профессий.",
          "Хотите ли вы обменяться идеями, познакомиться с будущими партнёрами или стать частью открытого сообщества, новые знакомства дают возможность слушать, учиться и находить общие интересы.",
        ],
        sections: [
          {
            title: "Связи со смыслом",
            paragraphs: [
              "Значимые знакомства могут перерасти в дружбу, сотрудничество и новые взгляды. Создавая пространство для диалога, мы помогаем развивать отношения далеко за пределами первой встречи.",
            ],
          },
        ],
      },
    ],
  },
};

export const focusAreaImages = [
  [
    { src: "/culture1.jpg", alt: "Swiss alphorn players in an Alpine meadow" },
    { src: "/culture2.jpg", alt: "A Kazakh yurt and horseman in a mountain valley" },
  ],
  [
    { src: "/education1.jpg", alt: "Students studying together at a university" },
    { src: "/education2.png", alt: "Students on a university campus with Swiss and Kazakh flags" },
  ],
  [
    { src: "/networking1.jpg", alt: "Swiss and Kazakh business leaders at a forum" },
    { src: "/networking2.png", alt: "Swiss and Kazakh delegates meeting around a table" },
    { src: "/networking3.jpg", alt: "A speaker addressing an audience beside Swiss and Kazakh flags" },
  ],
] as const;
