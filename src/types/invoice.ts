export interface CompanyInfo {
  logo: string; // Base64 Data URL or URL
  name: string;
  address: string;
  email: string;
  phone: string;
  website: string;
  taxId: string;
}

export interface ClientInfo {
  name: string;
  companyName: string;
  address: string;
  email: string;
  phone: string;
  taxId: string;
}

export interface InvoiceDetails {
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  currency: string; // e.g. "USD", "EUR"
  language: string; // e.g. "en", "es", "fr", "de", "ur"
  paymentTerms: string; // e.g. "Due on Receipt", "Net 30"
}

export interface LineItem {
  id: string;
  name: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxRate: number; // Item-specific tax % (default to 0)
}

export interface Invoice {
  id: string;
  company: CompanyInfo;
  client: ClientInfo;
  details: InvoiceDetails;
  items: LineItem[];
  discountType: 'percentage' | 'fixed' | 'none';
  discountValue: number;
  taxType: 'vat' | 'gst' | 'custom' | 'none';
  taxValue: number; // Flat tax percentage applied to subtotal
  notes: string;
  terms: string;
  amountPaid: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
}

export interface InvoiceStateHistory {
  past: Invoice[];
  present: Invoice;
  future: Invoice[];
}
