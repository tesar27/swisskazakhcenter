import type { Locale } from "@/i18n/translations";

type SponsorshipField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea";
  required?: boolean;
};

type SponsorshipWorkflowCopy = {
  becomeSponsor: string;
  overviewTitle: string;
  overviewLead: string;
  processTitle: string;
  overviewSteps: { title: string; description: string }[];
  overviewNote: string;
  title: string;
  intro: string;
  formTitle: string;
  fields: SponsorshipField[];
  messagePlaceholder: string;
  dataConsent: string;
  submit: string;
  submitting: string;
  error: string;
  success: string;
};

const sponsorshipSuccess =
  "Thank you for your interest in supporting the Swiss-Kazakh Center!\nYour sponsorship inquiry has been successfully submitted. Our team will review your message and contact you by email to discuss potential cooperation opportunities.\nWe appreciate your interest and support.";

export const sponsorshipWorkflowCopy: Record<Locale, SponsorshipWorkflowCopy> = {
  en: {
    becomeSponsor: "BECOME A SPONSOR",
    overviewTitle: "Support stronger connections between Switzerland and Kazakhstan",
    overviewLead:
      "Partner with the Swiss-Kazakh Center to support cultural, educational and business initiatives that bring our communities together. Tell us how you would like to contribute; our team will follow up to explore a suitable form of cooperation.",
    processTitle: "How sponsorship works",
    overviewSteps: [
      {
        title: "Send an inquiry",
        description:
          "Share your contact details and tell us about your interest or proposal using the application form.",
      },
      {
        title: "Discuss opportunities",
        description:
          "Our team will review your message and contact you to discuss potential support for the Center's activities and events.",
      },
      {
        title: "Agree on the details",
        description:
          "We will coordinate sponsorship terms and amount directly, then share payment instructions and confirm receipt.",
      },
    ],
    overviewNote:
      "There is no online payment or automatic sponsorship agreement on this website. All arrangements are handled directly by the Center.",
    title: "Sponsorship Application",
    intro:
      "Tell us how you would like to support the Swiss-Kazakh Center and its activities.",
    formTitle: "Your sponsorship inquiry",
    fields: [
      { name: "organizationName", label: "Company / Organization Name", required: false },
      { name: "contactPerson", label: "Contact Person" },
      { name: "position", label: "Position / Job Title" },
      { name: "country", label: "Country" },
      { name: "email", label: "Email Address", type: "email" },
      { name: "phone", label: "Phone Number", type: "tel" },
      { name: "message", label: "Message", type: "textarea" },
    ],
    messagePlaceholder:
      "Please tell us about your interest in supporting the Swiss-Kazakh Center and your proposed sponsorship cooperation.",
    dataConsent:
      "I agree to the processing of the personal data provided in this inquiry so the Center can respond to me.",
    submit: "SUBMIT REQUEST",
    submitting: "SENDING REQUEST…",
    error:
      "We could not send your inquiry. Please try again later or contact info@swisskazakhcenter.ch.",
    success: sponsorshipSuccess,
  },
  kk: {
    becomeSponsor: "ДЕМЕУШІ БОЛУ",
    overviewTitle: "Швейцария мен Қазақстан арасындағы байланысты нығайтуға қолдау көрсетіңіз",
    overviewLead:
      "Қауымдастықтарымызды жақындастыратын мәдени, білім беру және іскерлік бастамаларды қолдау үшін Swiss-Kazakh Center орталығымен серіктес болыңыз. Қалай үлес қосқыңыз келетінін айтып, ынтымақтастықтың қолайлы жолын талқылау үшін біздің топтан жауап алыңыз.",
    processTitle: "Демеушілік қалай жүзеге асады",
    overviewSteps: [
      {
        title: "Сұрау жіберіңіз",
        description:
          "Байланыс деректеріңізді көрсетіп, өтінім формасында қызығушылығыңыз немесе ұсынысыңыз туралы жазыңыз.",
      },
      {
        title: "Мүмкіндіктерді талқылаңыз",
        description:
          "Біздің топ хабарыңызды қарап, Орталықтың қызметі мен іс-шараларына қолдау көрсету мүмкіндіктерін талқылау үшін сізбен байланысады.",
      },
      {
        title: "Шарттарды келісіңіз",
        description:
          "Демеушілік шарттары мен сомасын тікелей келісіп, төлем нұсқауларын жібереміз және төлемді алғанымызды растаймыз.",
      },
    ],
    overviewNote:
      "Бұл сайтта онлайн төлем жасау немесе демеушілік шартын автоматты түрде рәсімдеу мүмкіндігі жоқ. Барлық келісімдерді Орталық өкілдері тікелей жүргізеді.",
    title: "Демеушілікке өтінім",
    intro:
      "Swiss-Kazakh Center орталығына және оның қызметіне қалай қолдау көрсеткіңіз келетінін жазыңыз.",
    formTitle: "Демеушілік туралы сұрауыңыз",
    fields: [
      { name: "organizationName", label: "Компания / ұйым атауы", required: false },
      { name: "contactPerson", label: "Байланысатын тұлға" },
      { name: "position", label: "Лауазымы" },
      { name: "country", label: "Ел" },
      { name: "email", label: "Электрондық пошта", type: "email" },
      { name: "phone", label: "Телефон нөмірі", type: "tel" },
      { name: "message", label: "Хабарлама", type: "textarea" },
    ],
    messagePlaceholder:
      "Swiss-Kazakh Center орталығын қолдауға қызығушылығыңыз және ұсынатын демеушілік ынтымақтастығыңыз туралы жазыңыз.",
    dataConsent:
      "Орталық маған жауап беруі үшін осы сұрауда берілген дербес деректерді өңдеуге келісемін.",
    submit: "СҰРАУДЫ ЖІБЕРУ",
    submitting: "СҰРАУ ЖІБЕРІЛУДЕ…",
    error:
      "Сұрауды жіберу мүмкін болмады. Кейінірек қайталап көріңіз немесе info@swisskazakhcenter.ch мекенжайына жазыңыз.",
    success: sponsorshipSuccess,
  },
  de: {
    becomeSponsor: "SPONSOR WERDEN",
    overviewTitle: "Stärken Sie die Verbindungen zwischen der Schweiz und Kasachstan",
    overviewLead:
      "Unterstützen Sie gemeinsam mit dem Swiss-Kazakh Center kulturelle, bildungsbezogene und wirtschaftliche Initiativen, die unsere Gemeinschaften verbinden. Teilen Sie uns mit, wie Sie beitragen möchten; unser Team bespricht mit Ihnen eine passende Form der Zusammenarbeit.",
    processTitle: "So funktioniert Sponsoring",
    overviewSteps: [
      {
        title: "Anfrage senden",
        description:
          "Teilen Sie Ihre Kontaktdaten und Ihr Interesse oder Ihren Vorschlag über das Antragsformular mit.",
      },
      {
        title: "Möglichkeiten besprechen",
        description:
          "Unser Team prüft Ihre Nachricht und kontaktiert Sie, um mögliche Unterstützung für Aktivitäten und Veranstaltungen des Centers zu besprechen.",
      },
      {
        title: "Einzelheiten vereinbaren",
        description:
          "Wir stimmen Sponsoringbedingungen und Betrag direkt mit Ihnen ab, senden Zahlungsinformationen und bestätigen den Zahlungseingang.",
      },
    ],
    overviewNote:
      "Auf dieser Website gibt es keine Online-Zahlung und keinen automatischen Sponsoringvertrag. Alle Vereinbarungen werden direkt mit dem Center getroffen.",
    title: "Sponsoring-Anfrage",
    intro:
      "Teilen Sie uns mit, wie Sie das Swiss-Kazakh Center und seine Aktivitäten unterstützen möchten.",
    formTitle: "Ihre Sponsoring-Anfrage",
    fields: [
      { name: "organizationName", label: "Unternehmen / Organisation", required: false },
      { name: "contactPerson", label: "Ansprechperson" },
      { name: "position", label: "Position / Funktion" },
      { name: "country", label: "Land" },
      { name: "email", label: "E-Mail-Adresse", type: "email" },
      { name: "phone", label: "Telefonnummer", type: "tel" },
      { name: "message", label: "Nachricht", type: "textarea" },
    ],
    messagePlaceholder:
      "Bitte beschreiben Sie Ihr Interesse an der Unterstützung des Swiss-Kazakh Center und Ihren Vorschlag für eine Sponsoring-Zusammenarbeit.",
    dataConsent:
      "Ich stimme der Verarbeitung der angegebenen personenbezogenen Daten zu, damit das Center mir antworten kann.",
    submit: "ANFRAGE SENDEN",
    submitting: "ANFRAGE WIRD GESENDET…",
    error:
      "Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es später erneut oder kontaktieren Sie info@swisskazakhcenter.ch.",
    success: sponsorshipSuccess,
  },
  ru: {
    becomeSponsor: "СТАТЬ СПОНСОРОМ",
    overviewTitle: "Поддержите укрепление связей между Швейцарией и Казахстаном",
    overviewLead:
      "Станьте партнёром Swiss-Kazakh Center и поддержите культурные, образовательные и деловые инициативы, объединяющие наши сообщества. Расскажите, чем вы хотели бы помочь, — наша команда свяжется с вами и обсудит подходящий формат сотрудничества.",
    processTitle: "Как проходит спонсорство",
    overviewSteps: [
      {
        title: "Отправьте запрос",
        description:
          "Оставьте контактные данные и расскажите о своём интересе или предложении в форме заявки.",
      },
      {
        title: "Обсудите возможности",
        description:
          "Наша команда рассмотрит сообщение и свяжется с вами, чтобы обсудить поддержку деятельности и мероприятий Центра.",
      },
      {
        title: "Согласуйте условия",
        description:
          "Мы напрямую согласуем условия и сумму спонсорства, отправим инструкции по оплате и подтвердим её получение.",
      },
    ],
    overviewNote:
      "На сайте нет онлайн-оплаты или автоматического оформления спонсорства. Все договорённости представители Центра оформляют напрямую.",
    title: "Заявка на спонсорство",
    intro:
      "Расскажите, как вы хотели бы поддержать Swiss-Kazakh Center и его деятельность.",
    formTitle: "Ваш запрос о спонсорстве",
    fields: [
      { name: "organizationName", label: "Название компании / организации", required: false },
      { name: "contactPerson", label: "Контактное лицо" },
      { name: "position", label: "Должность" },
      { name: "country", label: "Страна" },
      { name: "email", label: "Адрес электронной почты", type: "email" },
      { name: "phone", label: "Номер телефона", type: "tel" },
      { name: "message", label: "Сообщение", type: "textarea" },
    ],
    messagePlaceholder:
      "Расскажите о вашем желании поддержать Swiss-Kazakh Center и предложениях по возможному спонсорскому сотрудничеству.",
    dataConsent:
      "Я согласен(-на) на обработку указанных персональных данных, чтобы Центр мог ответить мне.",
    submit: "ОТПРАВИТЬ ЗАПРОС",
    submitting: "ЗАПРОС ОТПРАВЛЯЕТСЯ…",
    error:
      "Не удалось отправить запрос. Попробуйте позже или напишите на info@swisskazakhcenter.ch.",
    success: sponsorshipSuccess,
  },
};
