export interface Dictionary {
  invoice: string;
  invoiceNumber: string;
  date: string;
  dueDate: string;
  billFrom: string;
  billTo: string;
  item: string;
  description: string;
  quantity: string;
  unitPrice: string;
  taxRate: string;
  total: string;
  subtotal: string;
  discount: string;
  tax: string;
  grandTotal: string;
  balanceDue: string;
  amountPaid: string;
  paymentTerms: string;
  notes: string;
  terms: string;
  website: string;
  phone: string;
  email: string;
  taxId: string;
}

export const languages: Record<string, { name: string; dictionary: Dictionary }> = {
  en: {
    name: "English",
    dictionary: {
      invoice: "INVOICE",
      invoiceNumber: "Invoice No.",
      date: "Date",
      dueDate: "Due Date",
      billFrom: "Bill From",
      billTo: "Bill To",
      item: "Item",
      description: "Description",
      quantity: "Qty",
      unitPrice: "Unit Price",
      taxRate: "Tax %",
      total: "Total",
      subtotal: "Subtotal",
      discount: "Discount",
      tax: "Tax",
      grandTotal: "Grand Total",
      balanceDue: "Balance Due",
      amountPaid: "Amount Paid",
      paymentTerms: "Payment Terms",
      notes: "Notes",
      terms: "Terms & Conditions",
      website: "Website",
      phone: "Phone",
      email: "Email",
      taxId: "Tax ID",
    },
  },
  es: {
    name: "Español (Spanish)",
    dictionary: {
      invoice: "FACTURA",
      invoiceNumber: "Factura Nº",
      date: "Fecha",
      dueDate: "Fecha Vto.",
      billFrom: "De",
      billTo: "Para",
      item: "Artículo",
      description: "Descripción",
      quantity: "Cant",
      unitPrice: "Precio Unit.",
      taxRate: "Impuesto %",
      total: "Total",
      subtotal: "Subtotal",
      discount: "Descuento",
      tax: "Impuesto",
      grandTotal: "Total General",
      balanceDue: "Saldo Pendiente",
      amountPaid: "Importe Pagado",
      paymentTerms: "Condiciones Pago",
      notes: "Notas",
      terms: "Términos y Condiciones",
      website: "Sitio web",
      phone: "Teléfono",
      email: "Correo",
      taxId: "NIF/CIF",
    },
  },
  fr: {
    name: "Français (French)",
    dictionary: {
      invoice: "FACTURE",
      invoiceNumber: "Facture N°",
      date: "Date",
      dueDate: "Date d'échéance",
      billFrom: "Émetteur",
      billTo: "Destinataire",
      item: "Article",
      description: "Description",
      quantity: "Qté",
      unitPrice: "Prix Unit.",
      taxRate: "Taxe %",
      total: "Total",
      subtotal: "Sous-total",
      discount: "Remise",
      tax: "Taxe",
      grandTotal: "Total Général",
      balanceDue: "Solde Dû",
      amountPaid: "Montant Payé",
      paymentTerms: "Conditions de règlement",
      notes: "Remarques",
      terms: "Conditions Générales",
      website: "Site Web",
      phone: "Téléphone",
      email: "E-mail",
      taxId: "N° TVA",
    },
  },
  de: {
    name: "Deutsch (German)",
    dictionary: {
      invoice: "RECHNUNG",
      invoiceNumber: "Rechnungsnr.",
      date: "Datum",
      dueDate: "Fälligkeitstag",
      billFrom: "Aussteller",
      billTo: "Empfänger",
      item: "Position",
      description: "Beschreibung",
      quantity: "Menge",
      unitPrice: "Einzelpreis",
      taxRate: "USt. %",
      total: "Gesamt",
      subtotal: "Zwischensumme",
      discount: "Rabatt",
      tax: "Steuer",
      grandTotal: "Gesamtsumme",
      balanceDue: "Fälliger Betrag",
      amountPaid: "Gezahlter Betrag",
      paymentTerms: "Zahlungsbedingungen",
      notes: "Hinweise",
      terms: "AGB",
      website: "Webseite",
      phone: "Telefon",
      email: "E-Mail",
      taxId: "Steuernummer",
    },
  },
  ur: {
    name: "اردو (Urdu)",
    dictionary: {
      invoice: "انواائس / بل",
      invoiceNumber: "انواائس نمبر",
      date: "تاریخ",
      dueDate: "آخری تاریخ",
      billFrom: "منجانب",
      billTo: "بنام",
      item: "آئٹم",
      description: "تفصیل",
      quantity: "تعداد",
      unitPrice: "فی قیمت",
      taxRate: "ٹیکس %",
      total: "کل رقم",
      subtotal: "کل رقم (بغیر ٹیکس)",
      discount: "چھوٹ / ڈسکاؤنٹ",
      tax: "ٹیکس",
      grandTotal: "کل رقم (ٹیکس کے ساتھ)",
      balanceDue: "باقی رقم",
      amountPaid: "ادا شدہ رقم",
      paymentTerms: "شرائط ادائیگی",
      notes: "نوٹس",
      terms: "شرائط و ضوابط",
      website: "ویب سائٹ",
      phone: "فون نمبر",
      email: "ای میل",
      taxId: "ٹیکس نمبر",
    },
  },
};
