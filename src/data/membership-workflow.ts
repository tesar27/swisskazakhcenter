import type { Locale } from "@/i18n/translations";

export type MembershipCategory = "individual" | "company";

export function isMembershipCategory(
  value: string | undefined,
): value is MembershipCategory {
  return value === "individual" || value === "company";
}

export const membershipRules: Record<MembershipCategory, string[]> = {
  individual: [
    "Individual membership is available to natural persons interested in the activities and objectives of the Swiss-Kazakh Center.",
    "The annual membership fee is CHF 100.",
    "Membership is granted for a period of 12 months, subject to approval of the application and payment of the annual membership fee.",
    "Applicants must provide accurate, complete and up-to-date personal and contact information.",
    "Members are expected to act respectfully and professionally and to uphold the values and reputation of the Swiss-Kazakh Center.",
    "Members must not use the Center's name, logo or official identity for commercial, promotional or other purposes without prior written authorization.",
    "Membership does not grant the right to represent the Swiss-Kazakh Center, make commitments or enter into agreements on its behalf without prior written authorization.",
    "Members must not engage in activities that violate applicable laws, infringe the rights of others or damage the reputation and interests of the Center.",
    "Membership is personal and cannot be transferred to another individual.",
    "The Swiss-Kazakh Center reserves the right to suspend or terminate membership and remove a member from its membership register in the event of a violation of these rules, misuse of membership status or actions that may negatively affect the Center's reputation or interests.",
    "Membership renewal is subject to confirmation and payment of the annual membership fee.",
  ],
  company: [
    "Company membership is available to legally established companies, associations, non-profit organizations and other legal entities interested in cooperation with the Swiss-Kazakh Center.",
    "The annual membership fee is CHF 300.",
    "Membership is granted for a period of 12 months, subject to approval of the application and payment of the annual membership fee.",
    "The applicant must provide accurate information about the organization, including its official name, country of registration and authorized contact person.",
    "The organization must designate an authorized representative responsible for communication with the Swiss-Kazakh Center.",
    "The organization and its representatives are expected to act professionally, ethically and in accordance with applicable laws.",
    "The organization must not use the Center's name, logo or official identity for commercial, promotional or other purposes without prior written authorization.",
    "Company membership does not grant the right to represent the Swiss-Kazakh Center, make commitments or enter into agreements on its behalf without prior written authorization.",
    "The organization must not engage in activities that violate applicable laws or damage the reputation, interests or objectives of the Center.",
    "The Swiss-Kazakh Center reserves the right to suspend or terminate membership and remove an organization from its membership register in the event of a violation of these rules, misuse of membership status or actions that may negatively affect the Center's reputation or interests.",
    "Membership renewal is subject to confirmation and payment of the annual membership fee.",
  ],
};

type ApplicationField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "url" | "textarea" | "select";
  required?: boolean;
  options?: string[];
};

type MembershipWorkflowCopy = {
  individual: string;
  company: string;
  rulesTitle: string;
  rulesIntro: string;
  rulesAgreement: string;
  continue: string;
  returnToMembership: string;
  applicationTitle: string;
  applicationIntro: string;
  formTitle: string;
  organizationTypes: string[];
  individualFields: ApplicationField[];
  companyFields: ApplicationField[];
  dataConsent: string;
  submit: string;
  submitting: string;
  submissionSuccess: string;
  submissionError: string;
  requiredNote: string;
};

export const membershipWorkflowCopy: Record<Locale, MembershipWorkflowCopy> = {
  en: {
    individual: "Individual",
    company: "Company",
    rulesTitle: "Membership Rules",
    rulesIntro: "Review the terms for your selected membership category before continuing.",
    rulesAgreement: "I have read and accept the membership rules and terms.",
    continue: "CONTINUE",
    returnToMembership: "Back to membership options",
    applicationTitle: "Membership Application",
    applicationIntro: "Complete the form below. Required fields are marked with an asterisk.",
    formTitle: "Application details",
    organizationTypes: ["Company", "Association", "Non-profit Organization", "Other"],
    individualFields: [
      { name: "fullName", label: "Full name" },
      { name: "residenceCountry", label: "Country of residence" },
      { name: "citizenship", label: "Citizenship" },
      { name: "profession", label: "Occupation / professional field" },
      { name: "reason", label: "Reason for applying (optional)", required: false },
      { name: "email", label: "Email", type: "email" },
      { name: "phone", label: "Phone number", type: "tel" },
      { name: "city", label: "City" },
      { name: "country", label: "Country" },
    ],
    companyFields: [
      { name: "organizationName", label: "Official company / organization name" },
      { name: "organizationType", label: "Organization type", type: "select" },
      { name: "registrationCountry", label: "Country of registration" },
      { name: "industry", label: "Industry / field of activity" },
      { name: "website", label: "Official website", type: "url" },
      { name: "registrationNumber", label: "Registration number (optional)", required: false },
      { name: "organizationDescription", label: "Brief organization description", type: "textarea" },
      { name: "representativeName", label: "Authorized representative's full name" },
      { name: "position", label: "Position / title" },
      { name: "email", label: "Email", type: "email" },
      { name: "phone", label: "Phone number", type: "tel" },
      { name: "country", label: "Country" },
      { name: "city", label: "City" },
    ],
    dataConsent: "I agree to the processing of the personal data provided in this application.",
    submit: "SUBMIT APPLICATION",
    submitting: "SENDING APPLICATION…",
    submissionSuccess: "Thank you. Your membership application has been sent to the Swiss-Kazakh Center.",
    submissionError: "We could not send your application. Please try again later or contact info@swisskazakhcenter.ch.",
    requiredNote: "Your application will be sent securely to the Swiss-Kazakh Center for review.",
  },
  kk: {
    individual: "Жеке тұлға",
    company: "Компания",
    rulesTitle: "Мүшелік ережелері",
    rulesIntro: "Жалғастырмас бұрын таңдалған мүшелік санатының талаптарын оқып шығыңыз.",
    rulesAgreement: "Мүшелік ережелері мен талаптарын оқып, қабылдадым.",
    continue: "ЖАЛҒАСТЫРУ",
    returnToMembership: "Мүшелік санаттарына оралу",
    applicationTitle: "Мүшелікке өтініш",
    applicationIntro: "Төмендегі форманы толтырыңыз. Міндетті өрістер жұлдызшамен белгіленген.",
    formTitle: "Өтініш мәліметтері",
    organizationTypes: ["Компания", "Қауымдастық", "Коммерциялық емес ұйым", "Басқа"],
    individualFields: [
      { name: "fullName", label: "Толық аты-жөні" },
      { name: "residenceCountry", label: "Тұрғылықты елі" },
      { name: "citizenship", label: "Азаматтығы" },
      { name: "profession", label: "Қызметі / кәсіби саласы" },
      { name: "reason", label: "Өтініш беру себебі (міндетті емес)", required: false },
      { name: "email", label: "Электрондық пошта", type: "email" },
      { name: "phone", label: "Телефон нөмірі", type: "tel" },
      { name: "city", label: "Қала" },
      { name: "country", label: "Ел" },
    ],
    companyFields: [
      { name: "organizationName", label: "Компанияның / ұйымның ресми атауы" },
      { name: "organizationType", label: "Ұйым түрі", type: "select" },
      { name: "registrationCountry", label: "Тіркелген елі" },
      { name: "industry", label: "Сала / қызмет бағыты" },
      { name: "website", label: "Ресми веб-сайт", type: "url" },
      { name: "registrationNumber", label: "Тіркеу нөмірі (міндетті емес)", required: false },
      { name: "organizationDescription", label: "Ұйым туралы қысқаша мәлімет", type: "textarea" },
      { name: "representativeName", label: "Уәкілетті өкілдің толық аты-жөні" },
      { name: "position", label: "Лауазымы" },
      { name: "email", label: "Электрондық пошта", type: "email" },
      { name: "phone", label: "Телефон нөмірі", type: "tel" },
      { name: "country", label: "Ел" },
      { name: "city", label: "Қала" },
    ],
    dataConsent: "Осы өтініште берілген дербес деректерімді өңдеуге келісемін.",
    submit: "ӨТІНІШТІ ЖІБЕРУ",
    submitting: "ӨТІНІШ ЖІБЕРІЛУДЕ…",
    submissionSuccess: "Рақмет. Мүшелікке өтінішіңіз Swiss-Kazakh Center орталығына жіберілді.",
    submissionError: "Өтінішті жіберу мүмкін болмады. Кейінірек қайталап көріңіз немесе info@swisskazakhcenter.ch мекенжайына хабарласыңыз.",
    requiredNote: "Өтінішіңіз Swiss-Kazakh Center орталығына қауіпсіз түрде қарауға жіберіледі.",
  },
  de: {
    individual: "Einzelperson",
    company: "Unternehmen",
    rulesTitle: "Mitgliedschaftsregeln",
    rulesIntro: "Lesen Sie die Bedingungen Ihrer ausgewählten Mitgliedschaftskategorie, bevor Sie fortfahren.",
    rulesAgreement: "Ich habe die Mitgliedschaftsregeln und Bedingungen gelesen und akzeptiere sie.",
    continue: "WEITER",
    returnToMembership: "Zurück zu den Mitgliedschaftsoptionen",
    applicationTitle: "Mitgliedschaftsantrag",
    applicationIntro: "Füllen Sie das Formular aus. Pflichtfelder sind mit einem Stern gekennzeichnet.",
    formTitle: "Angaben zum Antrag",
    organizationTypes: ["Unternehmen", "Verein", "Gemeinnützige Organisation", "Sonstiges"],
    individualFields: [
      { name: "fullName", label: "Vollständiger Name" },
      { name: "residenceCountry", label: "Wohnsitzland" },
      { name: "citizenship", label: "Staatsangehörigkeit" },
      { name: "profession", label: "Beruf / Tätigkeitsbereich" },
      { name: "reason", label: "Grund der Bewerbung (optional)", required: false },
      { name: "email", label: "E-Mail", type: "email" },
      { name: "phone", label: "Telefonnummer", type: "tel" },
      { name: "city", label: "Stadt" },
      { name: "country", label: "Land" },
    ],
    companyFields: [
      { name: "organizationName", label: "Offizieller Name des Unternehmens / der Organisation" },
      { name: "organizationType", label: "Organisationstyp", type: "select" },
      { name: "registrationCountry", label: "Registrierungsland" },
      { name: "industry", label: "Branche / Tätigkeitsbereich" },
      { name: "website", label: "Offizielle Website", type: "url" },
      { name: "registrationNumber", label: "Registrierungsnummer (optional)", required: false },
      { name: "organizationDescription", label: "Kurze Beschreibung der Organisation", type: "textarea" },
      { name: "representativeName", label: "Vollständiger Name der vertretungsberechtigten Person" },
      { name: "position", label: "Position / Funktion" },
      { name: "email", label: "E-Mail", type: "email" },
      { name: "phone", label: "Telefonnummer", type: "tel" },
      { name: "country", label: "Land" },
      { name: "city", label: "Stadt" },
    ],
    dataConsent: "Ich stimme der Verarbeitung der in diesem Antrag angegebenen personenbezogenen Daten zu.",
    submit: "ANTRAG EINREICHEN",
    submitting: "ANTRAG WIRD GESENDET…",
    submissionSuccess: "Vielen Dank. Ihr Mitgliedschaftsantrag wurde an das Swiss-Kazakh Center gesendet.",
    submissionError: "Ihr Antrag konnte nicht gesendet werden. Bitte versuchen Sie es später erneut oder kontaktieren Sie info@swisskazakhcenter.ch.",
    requiredNote: "Ihr Antrag wird sicher zur Prüfung an das Swiss-Kazakh Center gesendet.",
  },
  ru: {
    individual: "Физическое лицо",
    company: "Компания",
    rulesTitle: "Правила членства",
    rulesIntro: "Перед продолжением ознакомьтесь с условиями выбранной категории членства.",
    rulesAgreement: "Я ознакомился(-ась) с правилами и условиями членства и принимаю их.",
    continue: "ПРОДОЛЖИТЬ",
    returnToMembership: "Вернуться к категориям членства",
    applicationTitle: "Заявка на членство",
    applicationIntro: "Заполните форму. Обязательные поля отмечены звёздочкой.",
    formTitle: "Данные заявки",
    organizationTypes: ["Компания", "Ассоциация", "Некоммерческая организация", "Другое"],
    individualFields: [
      { name: "fullName", label: "ФИО" },
      { name: "residenceCountry", label: "Страна проживания" },
      { name: "citizenship", label: "Гражданство" },
      { name: "profession", label: "Род деятельности / профессиональная сфера" },
      { name: "reason", label: "Причина подачи заявки (необязательно)", required: false },
      { name: "email", label: "Электронная почта", type: "email" },
      { name: "phone", label: "Номер телефона", type: "tel" },
      { name: "city", label: "Город" },
      { name: "country", label: "Страна" },
    ],
    companyFields: [
      { name: "organizationName", label: "Официальное наименование компании / организации" },
      { name: "organizationType", label: "Тип организации", type: "select" },
      { name: "registrationCountry", label: "Страна регистрации" },
      { name: "industry", label: "Отрасль / сфера деятельности" },
      { name: "website", label: "Официальный сайт", type: "url" },
      { name: "registrationNumber", label: "Регистрационный номер (необязательно)", required: false },
      { name: "organizationDescription", label: "Краткое описание организации", type: "textarea" },
      { name: "representativeName", label: "ФИО уполномоченного представителя" },
      { name: "position", label: "Должность" },
      { name: "email", label: "Электронная почта", type: "email" },
      { name: "phone", label: "Номер телефона", type: "tel" },
      { name: "country", label: "Страна" },
      { name: "city", label: "Город" },
    ],
    dataConsent: "Я согласен(-на) на обработку персональных данных, указанных в этой заявке.",
    submit: "ОТПРАВИТЬ ЗАЯВКУ",
    submitting: "ЗАЯВКА ОТПРАВЛЯЕТСЯ…",
    submissionSuccess: "Спасибо. Ваша заявка на членство отправлена в Swiss-Kazakh Center.",
    submissionError: "Не удалось отправить заявку. Попробуйте позже или напишите на info@swisskazakhcenter.ch.",
    requiredNote: "Ваша заявка будет безопасно отправлена в Swiss-Kazakh Center для рассмотрения.",
  },
};

export function membershipCategoryLabel(
  category: MembershipCategory,
  locale: Locale,
) {
  return membershipWorkflowCopy[locale][category];
}
