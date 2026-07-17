export interface ContentTranslation {
  title: string;
  description: string;
  sections: { title: string; content: string }[];
}

export const historyTranslations: Record<string, { title: string; desc: string; noDrafts: string; tableNum: string; tableClient: string; tableDate: string; tableTotal: string; tableActions: string; searchPlaceholder: string }> = {
  en: {
    title: "Invoice History & Drafts",
    desc: "Access and manage all invoice drafts saved locally in your browser cache. Clear cache to delete.",
    noDrafts: "No invoice drafts found. Start creating one!",
    tableNum: "Invoice No.",
    tableClient: "Client",
    tableDate: "Due Date",
    tableTotal: "Total",
    tableActions: "Actions",
    searchPlaceholder: "Search history...",
  },
  es: {
    title: "Historial de Facturas y Borradores",
    desc: "Acceda y gestione los borradores de facturas guardados localmente. Borre la caché para eliminarlos.",
    noDrafts: "No se encontraron borradores. ¡Crea uno nuevo!",
    tableNum: "Factura Nº",
    tableClient: "Cliente",
    tableDate: "Fecha Vto.",
    tableTotal: "Total",
    tableActions: "Acciones",
    searchPlaceholder: "Buscar historial...",
  },
  fr: {
    title: "Historique des Factures",
    desc: "Gérez vos brouillons de factures enregistrés localement. Videz le cache pour les supprimer.",
    noDrafts: "Aucun brouillon trouvé. Commencez à en créer un !",
    tableNum: "Facture N°",
    tableClient: "Client",
    tableDate: "Date d'échéance",
    tableTotal: "Total",
    tableActions: "Actions",
    searchPlaceholder: "Rechercher...",
  },
  de: {
    title: "Rechnungsverlauf & Entwürfe",
    desc: "Verwalten Sie Ihre lokal gespeicherten Rechnungsentwürfe. Cache löschen zum Entfernen.",
    noDrafts: "Keine Entwürfe gefunden. Erstellen Sie eine neue Rechnung!",
    tableNum: "Rechnungsnr.",
    tableClient: "Kunde",
    tableDate: "Fälligkeit",
    tableTotal: "Gesamt",
    tableActions: "Aktionen",
    searchPlaceholder: "Suche...",
  },
  ru: {
    title: "История Счетов и Черновики",
    desc: "Просматривайте локально сохраненные счета. Очистите кэш для удаления.",
    noDrafts: "Черновики не найдены. Создайте свой первый счет!",
    tableNum: "Номер счета",
    tableClient: "Клиент",
    tableDate: "Срок оплаты",
    tableTotal: "Итого",
    tableActions: "Действия",
    searchPlaceholder: "Поиск...",
  },
  uk: {
    title: "Історія Рахунків та Чернетки",
    desc: "Керуйте чернетками рахунків, які збережені локально у вашому браузері. Очистіть кеш для видалення.",
    noDrafts: "Чернеток не знайдено. Створіть перший рахунок онлайн!",
    tableNum: "Номер рахунку",
    tableClient: "Клієнт",
    tableDate: "Термін сплати",
    tableTotal: "Всього",
    tableActions: "Дії",
    searchPlaceholder: "Пошук в історії...",
  },
};

// Fallback utility for other languages
export function getHistoryTranslation(lang: string) {
  return historyTranslations[lang] || historyTranslations.en;
}

export const guidesTranslations: Record<string, { title: string; desc: string; articles: { title: string; excerpt: string; date: string; category: string; content: string[] }[] }> = {
  en: {
    title: "Invoicing Guides & Best Practices",
    desc: "Learn how to write professional invoices, automate billing, and get paid faster by clients.",
    articles: [
      {
        title: "How to Create a Professional Invoice",
        excerpt: "Discover the essential fields, layout requirements, and branding details that make a professional invoice.",
        date: "July 2026",
        category: "Basics",
        content: [
          "A professional invoice acts as a legal request for payment. To ensure clients pay on time, your invoice must clearly detail who you are, what services you provided, and how they should send the funds.",
          "Every invoice should contain: Business name and logo, Invoice Date & Unique Invoice Number, Client Billing Info, Detailed Line Items, Clear Total Amount due, and specific Payment Terms.",
          "Branding your invoice with a clean logo and professional typography boosts client trust and helps establish your business credibility."
        ]
      },
      {
        title: "Invoicing Tax Compliance (VAT / GST)",
        excerpt: "Understand how to write tax-compliant invoices for clients in the UK, EU, Australia, and India.",
        date: "June 2026",
        category: "Taxes",
        content: [
          "If your business is tax-registered, you must charge VAT or GST on your invoices. Tax authorities require specific fields like a Tax ID or VAT ID.",
          "In the UK and EU, you must show the VAT rate and tax amount separate from the net price. In India, GST invoices must categorize CGST, SGST, or IGST.",
          "Our Free Invoice Generator allows you to configure tax percentages per line item or flat invoice-level taxes, ensuring compliance automatically."
        ]
      }
    ]
  },
  es: {
    title: "Guías de Facturación y Buenas Prácticas",
    desc: "Aprenda a crear facturas profesionales, automatizar cobros y recibir pagos más rápido.",
    articles: [
      {
        title: "Cómo crear una factura profesional",
        excerpt: "Descubra los campos esenciales y el diseño ideal para que sus facturas transmitan confianza.",
        date: "Julio de 2026",
        category: "Básico",
        content: [
          "Una factura profesional es una solicitud legal de pago. Para garantizar que le paguen a tiempo, debe detallar claramente los servicios y cómo realizar el pago.",
          "Cada factura debe incluir: Nombre comercial y logotipo, Fecha y número único de factura, Información del cliente, Desglose de servicios, Total e Impuestos y Condiciones de pago.",
          "Brandeando su factura con un logo limpio y tipografía moderna aumentará la confianza de su cliente."
        ]
      }
    ]
  },
  uk: {
    title: "Інструкції з виставлення рахунків",
    desc: "Дізнайтеся, як правильно виставити рахунок онлайн, налаштувати податки та отримувати оплату швидше.",
    articles: [
      {
        title: "Як правильно створити інвойс онлайн",
        excerpt: "Ознайомтеся з обов'язковими реквізитами рахунку-фактури, які гарантують швидку оплату.",
        date: "Липень 2026",
        category: "Основи бізнесу",
        content: [
          "Професійний рахунок-фактура — це офіційний запит на оплату товарів чи послуг. Для уникнення затримок рахунок має чітко містити ваші реквізити, детальний опис наданих послуг та інструкції для оплати.",
          "Обов'язкові поля включають: Назву компанії або ФОП, унікальний Номер рахунку, Дату виписки, Контакти клієнта, список Товарів/Послуг, Ставку ПДВ та Загальну суму до сплати.",
          "Створення інвойсу онлайн за допомогою спеціальних шаблонів дозволяє автоматично розрахувати суми та зберегти фірмовий стиль вашого бренду."
        ]
      }
    ]
  }
};

export function getGuidesTranslation(lang: string) {
  return guidesTranslations[lang] || guidesTranslations.en;
}

export const helpTranslations: Record<string, { title: string; desc: string; faqs: { q: string; a: string }[]; contactTitle: string; contactDesc: string; formName: string; formEmail: string; formMsg: string; formBtn: string; successMsg: string }> = {
  en: {
    title: "Support & Help Center",
    desc: "Find quick answers to invoicing problems or contact our technical support team.",
    faqs: [
      { q: "How do I upload my business logo?", a: "In the invoice workspace left panel, click the logo box to upload an image (PNG, JPG). The logo will load inside LocalStorage and render on the PDF template." },
      { q: "Why is the PDF download failing?", a: "This is usually caused by CORS issues with external logo URLs. Ensure you upload a local file or clear the logo URL input to resolve canvas rendering errors." },
      { q: "Can I retrieve old invoices?", a: "By default, invoices are saved locally in your browser's LocalStorage. If you sign in, all invoices sync to the cloud database and are retrievable from any device." }
    ],
    contactTitle: "Contact Technical Support",
    contactDesc: "Have any questions or bug reports? Send us a message and we'll reply shortly.",
    formName: "Your Name",
    formEmail: "Email Address",
    formMsg: "Message",
    formBtn: "Send Message",
    successMsg: "Thank you! Your message has been received.",
  },
  es: {
    title: "Centro de Soporte y Ayuda",
    desc: "Encuentre respuestas rápidas a sus dudas de facturación o contacte a soporte técnico.",
    faqs: [
      { q: "¿Cómo subo el logotipo de mi empresa?", a: "En la sección izquierda del editor de facturas, haga clic en el recuadro del logo para subir un archivo PNG o JPG." },
      { q: "¿Por qué falla la descarga en PDF?", a: "Suele deberse a problemas de CORS con logos externos. Intente subir un archivo local para solucionarlo." }
    ],
    contactTitle: "Contactar a Soporte",
    contactDesc: "Envíenos sus preguntas o informes de fallos.",
    formName: "Nombre",
    formEmail: "Correo electrónico",
    formMsg: "Mensaje",
    formBtn: "Enviar mensaje",
    successMsg: "¡Gracias! Tu mensaje ha sido recibido.",
  },
  uk: {
    title: "Допомога та Підтримка",
    desc: "Знайдіть відповіді на поширені запитання або зв'яжіться з нашою службою підтримки.",
    faqs: [
      { q: "Як завантажити логотип компанії?", a: "У лівій частині робочого простору натисніть на поле логотипу, щоб вибрати файл (PNG, JPG) з комп'ютера. Він збережеться локально в браузері." },
      { q: "Чому не завантажується PDF файл рахунку?", a: "Найчастіша причина — помилки CORS при використанні посилань на сторонні зображення. Завантажуйте локальні файли логотипів." },
      { q: "Де зберігаються мої інвойси?", a: "Всі чернетки зберігаються у вашому браузері. Після авторизації ви зможете безпечно синхронізувати рахунки з хмарою." }
    ],
    contactTitle: "Надіслати запит до підтримки",
    contactDesc: "Маєте пропозиції чи виникла технічна помилка? Напишіть нам повідомлення.",
    formName: "Ваше ім'я",
    formEmail: "Email адреса",
    formMsg: "Повідомлення",
    formBtn: "Надіслати повідомлення",
    successMsg: "Дякуємо! Ваше повідомлення успішно надіслано.",
  }
};

export function getHelpTranslation(lang: string) {
  return helpTranslations[lang] || helpTranslations.en;
}

export const termsTranslations: Record<string, { title: string; desc: string; text: string[] }> = {
  en: {
    title: "Terms of Service",
    desc: "Terms governing your use of InvoiceOnlineTool.com.",
    text: [
      "Welcome to InvoiceOnlineTool.com. By accessing or using our free online invoice generator, you agree to comply with these terms.",
      "1. Free Service: The generator is provided 100% free of charge for freelancers and businesses. There are no hidden fees or transaction costs.",
      "2. Client-Side Data: You acknowledge that drafts are stored locally in your browser's LocalStorage. If you clear cache or lose data, InvoiceOnlineTool.com is not liable.",
      "3. Account Registration: Optional accounts enable Supabase cloud database syncing. You are responsible for keeping your login credentials secure."
    ]
  },
  es: {
    title: "Términos de Servicio",
    desc: "Términos y condiciones legales de InvoiceOnlineTool.com.",
    text: [
      "Bienvenido a InvoiceOnlineTool.com. Al utilizar nuestro creador de facturas gratis, acepta estos términos.",
      "1. Servicio Gratuito: La herramienta es 100% gratuita para empresas y autónomos, sin costes ocultos.",
      "2. Datos en el Cliente: Los borradores se guardan localmente en su navegador. No somos responsables por pérdidas de datos si limpia el historial.",
      "3. Cuentas: El registro opcional activa la base de datos Supabase para copias de seguridad."
    ]
  },
  uk: {
    title: "Умови використання",
    desc: "Правила та умови користування сервісом InvoiceOnlineTool.com.",
    text: [
      "Ласкаво просимо до InvoiceOnlineTool.com. Користуючись нашими інструментами, ви погоджуєтеся з цими умовами.",
      "1. Безкоштовні послуги: Генератор інвойсів онлайн надається повністю безкоштовно без будь-яких прихованих комісій.",
      "2. Локальне збереження: Всі рахунки зберігаються в пам'яті вашого браузера. Ми не несемо відповідальності за втрату даних при очищенні кешу.",
      "3. Облікові записи: Створення акаунту є добровільним і служить для синхронізації ваших рахунків з хмарою."
    ]
  }
};

export function getTermsTranslation(lang: string) {
  return termsTranslations[lang] || termsTranslations.en;
}

export const privacyTranslations: Record<string, { title: string; desc: string; text: string[] }> = {
  en: {
    title: "Privacy Policy",
    desc: "How we secure your business and client billing details.",
    text: [
      "At InvoiceOnlineTool.com, we prioritize your data privacy. Here is how we manage and secure your billing info:",
      "1. Data Location: By default, all invoice details (clients, business details, tax IDs, items, logos) remain inside your browser storage (LocalStorage). We do not send them to our servers.",
      "2. Account Holders: If you register and sign in, your data is securely stored in a Supabase PostgreSQL database using Row-Level Security (RLS) policies.",
      "3. Log Files: We run basic server traffic monitoring but do not read or collect the content of invoices generated."
    ]
  },
  es: {
    title: "Política de Privacidad",
    desc: "Información sobre cómo protegemos sus datos de facturación.",
    text: [
      "En InvoiceOnlineTool.com, nos tomamos en serio la privacidad de sus datos.",
      "1. Almacenamiento local: Por defecto, todos los datos de sus facturas permanecen en su navegador.",
      "2. Base de datos segura: Si inicia sesión, los datos se guardan de forma encriptada en Supabase.",
      "3. Cookies: Usamos cookies para recordar su idioma preferido y sesión de usuario."
    ]
  },
  uk: {
    title: "Політика конфіденційності",
    desc: "Дізнайтеся, як ми захищаємо ваші реквізити та дані клієнтів.",
    text: [
      "На сайті InvoiceOnlineTool.com ми дбаємо про безпеку ваших даних.",
      "1. Локальність: За замовчуванням, уся інформація рахунків зберігається у локальному сховищі вашого пристрою.",
      "2. Хмарне сховище: При використанні облікового запису дані передаються через захищене з'єднання до Supabase.",
      "3. Реклама та трекери: Ми не продаємо інформацію третім особам і не аналізуємо вміст ваших рахунків."
    ]
  }
};

export function getPrivacyTranslation(lang: string) {
  return privacyTranslations[lang] || privacyTranslations.en;
}
