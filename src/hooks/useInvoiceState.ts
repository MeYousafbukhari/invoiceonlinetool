import { useState, useEffect, useCallback } from 'react';
import { Invoice, CompanyInfo, ClientInfo, InvoiceDetails, LineItem } from '../types/invoice';
import { useAuth } from '../context/AuthContext';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const DRAFT_STORAGE_KEY = 'free_invoice_generator_draft';
const CATALOG_STORAGE_KEY = 'free_invoice_generator_catalog';
const HISTORY_LIMIT = 50;

const initialCompany: CompanyInfo = {
  logo: '',
  name: '',
  address: '',
  email: '',
  phone: '',
  website: '',
  taxId: '',
};

const initialClient: ClientInfo = {
  name: '',
  companyName: '',
  address: '',
  email: '',
  phone: '',
  taxId: '',
};

const getTodayDate = () => new Date().toISOString().split('T')[0];
const getFutureDate = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
};

const initialDetails = (): InvoiceDetails => ({
  invoiceNumber: `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
  issueDate: getTodayDate(),
  dueDate: getFutureDate(14),
  currency: 'USD',
  language: 'en',
  paymentTerms: 'Net 14',
});

const defaultInvoice = (): Invoice => ({
  id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
  company: initialCompany,
  client: initialClient,
  details: initialDetails(),
  items: [
    {
      id: 'item-1',
      name: 'Professional Web Design',
      description: 'Custom React application with responsive theme & state setup',
      quantity: 1,
      unitPrice: 1200.00,
      taxRate: 0,
    }
  ],
  discountType: 'none',
  discountValue: 0,
  taxType: 'none',
  taxValue: 0,
  notes: 'Thank you for your business. It was a pleasure working with you!',
  terms: 'Payment is due within 14 days of invoice date. Late payments are subject to a 1.5% fee per month.',
  amountPaid: 0,
  status: 'draft',
});

export function useInvoiceState() {
  const { user, role } = useAuth();
  
  const [invoice, setInvoice] = useState<Invoice>(defaultInvoice);
  const [catalog, setCatalog] = useState<Invoice[]>([]);
  const [history, setHistory] = useState<Invoice[]>([]);
  const [future, setFuture] = useState<Invoice[]>([]);
  const [syncing, setSyncing] = useState(false);

  // 1. Initial State Load (LocalStorage backup loader)
  useEffect(() => {
    try {
      const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
      const savedCatalog = localStorage.getItem(CATALOG_STORAGE_KEY);
      
      let initialDraft = defaultInvoice();
      let initialList: Invoice[] = [];

      if (savedCatalog) {
        initialList = JSON.parse(savedCatalog);
        setCatalog(initialList);
      }
      
      if (savedDraft) {
        initialDraft = JSON.parse(savedDraft);
        setInvoice(initialDraft);
      } else if (initialList.length > 0) {
        setInvoice(initialList[0]);
      }
    } catch (e) {
      console.error('Error loading LocalStorage state', e);
    }
  }, []);

  // 2. Load Invoices from Supabase if logged in
  const fetchCloudInvoices = useCallback(async () => {
    if (!user || !isSupabaseConfigured) return;
    setSyncing(true);
    
    try {
      // Fetch invoices with their child items
      let query = supabase
        .from('invoices')
        .select(`
          id, invoice_number, issue_date, due_date, currency, language, payment_terms,
          discount_type, discount_value, tax_type, tax_value, notes, terms, status, amount_paid,
          invoice_items ( id, name, description, quantity, unit_price, tax_rate, sort_order )
        `)
        .order('created_at', { ascending: false });

      if (role !== 'admin') {
        query = query.eq('profile_id', user.id);
      }

      const { data: dbInvoices, error: invError } = await query;

      if (invError) throw invError;

      // Fetch profile sender info if it exists
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (dbInvoices) {
        // Map database schema to frontend Invoice interfaces
        const formattedInvoices: Invoice[] = dbInvoices.map((dbInv: any) => {
          const items: LineItem[] = (dbInv.invoice_items || [])
            .sort((a: any, b: any) => (a.sort_order || 0) - (b.sort_order || 0))
            .map((dbItem: any) => ({
              id: dbItem.id,
              name: dbItem.name || '',
              description: dbItem.description || '',
              quantity: Number(dbItem.quantity) || 1,
              unitPrice: Number(dbItem.unit_price) || 0,
              taxRate: Number(dbItem.tax_rate) || 0,
            }));

          return {
            id: dbInv.id,
            company: {
              logo: profile?.logo_url || '',
              name: profile?.company_name || '',
              address: profile?.address || '',
              email: user.email || '',
              phone: profile?.phone || '',
              website: profile?.website || '',
              taxId: profile?.tax_id || '',
            },
            client: {
              name: '',
              companyName: '',
              address: '',
              email: '',
              phone: '',
              taxId: '',
            },
            details: {
              invoiceNumber: dbInv.invoice_number,
              issueDate: dbInv.issue_date,
              dueDate: dbInv.due_date || '',
              currency: dbInv.currency || 'USD',
              language: dbInv.language || 'en',
              paymentTerms: dbInv.payment_terms || '',
            },
            items,
            discountType: dbInv.discount_type || 'none',
            discountValue: Number(dbInv.discount_value) || 0,
            taxType: dbInv.tax_type || 'none',
            taxValue: Number(dbInv.tax_value) || 0,
            notes: dbInv.notes || '',
            terms: dbInv.terms || '',
            amountPaid: Number(dbInv.amount_paid) || 0,
            status: dbInv.status || 'draft',
          };
        });

        // Merge cloud catalog with local catalog
        setCatalog((prevLocal) => {
          const merged = [...formattedInvoices];
          // Add local invoices that are not in cloud database
          prevLocal.forEach((localInv) => {
            if (!merged.some((cloudInv) => cloudInv.id === localInv.id)) {
              merged.push(localInv);
              // Proactively upload local items to cloud
              saveInvoiceToCloud(localInv);
            }
          });
          localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(merged));
          return merged;
        });
      }
    } catch (err) {
      console.error('Failed to sync cloud invoices:', err);
    } finally {
      setSyncing(false);
    }
  }, [user, role]);

  // Sync on login/user change
  useEffect(() => {
    if (user) {
      fetchCloudInvoices();
    }
  }, [user, role, fetchCloudInvoices]);

  // 3. Upsert individual invoice record to Supabase
  const saveInvoiceToCloud = async (targetInv: Invoice) => {
    if (!user || !isSupabaseConfigured) return;
    
    try {
      // Upsert profile sender details
      await supabase.from('profiles').upsert({
        id: user.id,
        company_name: targetInv.company.name,
        address: targetInv.company.address,
        phone: targetInv.company.phone,
        website: targetInv.company.website,
        tax_id: targetInv.company.taxId,
        logo_url: targetInv.company.logo,
      });

      // Upsert main invoice record
      const { error: invErr } = await supabase.from('invoices').upsert({
        id: targetInv.id,
        profile_id: user.id,
        invoice_number: targetInv.details.invoiceNumber,
        issue_date: targetInv.details.issueDate,
        due_date: targetInv.details.dueDate || null,
        currency: targetInv.details.currency,
        language: targetInv.details.language,
        payment_terms: targetInv.details.paymentTerms || null,
        discount_type: targetInv.discountType,
        discount_value: targetInv.discountValue,
        tax_type: targetInv.taxType,
        tax_value: targetInv.taxValue,
        notes: targetInv.notes,
        terms: targetInv.terms,
        amount_paid: targetInv.amountPaid,
        status: targetInv.status,
      });

      if (invErr) throw invErr;

      // Delete old line items
      await supabase.from('invoice_items').delete().eq('invoice_id', targetInv.id);

      // Re-insert line items
      if (targetInv.items.length > 0) {
        const { error: itemsErr } = await supabase.from('invoice_items').insert(
          targetInv.items.map((item, idx) => ({
            invoice_id: targetInv.id,
            name: item.name,
            description: item.description,
            quantity: item.quantity,
            unit_price: item.unitPrice,
            tax_rate: item.taxRate,
            sort_order: idx
          }))
        );
        if (itemsErr) throw itemsErr;
      }
    } catch (err) {
      console.error('Error saving invoice to cloud:', err);
    }
  };

  // 4. Save Changes to LocalState & LocalStorage and trigger cloud sync
  const saveWithHistory = useCallback((newInvoice: Invoice) => {
    // Add current to undo history
    setHistory((prev) => {
      const updated = [...prev, invoice];
      if (updated.length > HISTORY_LIMIT) updated.shift();
      return updated;
    });
    setFuture([]);
    setInvoice(newInvoice);

    // Save to LocalStorage active draft
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(newInvoice));

    // Update catalog list
    setCatalog((prevCatalog) => {
      const index = prevCatalog.findIndex((i) => i.id === newInvoice.id);
      let updatedCatalog = [...prevCatalog];
      if (index !== -1) {
        updatedCatalog[index] = newInvoice;
      } else {
        updatedCatalog.unshift(newInvoice);
      }
      localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(updatedCatalog));
      return updatedCatalog;
    });

    // Cloud syncing
    saveInvoiceToCloud(newInvoice);
  }, [invoice, user]);

  const undo = useCallback(() => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    const newHistory = history.slice(0, -1);
    
    setFuture((prev) => [invoice, ...prev]);
    setHistory(newHistory);
    setInvoice(previous);

    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(previous));
    saveInvoiceToCloud(previous);
  }, [history, invoice]);

  const redo = useCallback(() => {
    if (future.length === 0) return;
    const next = future[0];
    const newFuture = future.slice(1);
    
    setHistory((prev) => [...prev, invoice]);
    setFuture(newFuture);
    setInvoice(next);

    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(next));
    saveInvoiceToCloud(next);
  }, [future, invoice]);

  const updateCompany = useCallback((field: keyof CompanyInfo, value: string) => {
    const updated = {
      ...invoice,
      company: { ...invoice.company, [field]: value },
    };
    saveWithHistory(updated);
  }, [invoice, saveWithHistory]);

  const updateClient = useCallback((field: keyof ClientInfo, value: string) => {
    const updated = {
      ...invoice,
      client: { ...invoice.client, [field]: value },
    };
    saveWithHistory(updated);
  }, [invoice, saveWithHistory]);

  const updateDetails = useCallback((field: keyof InvoiceDetails, value: string) => {
    const updated = {
      ...invoice,
      details: { ...invoice.details, [field]: value },
    };
    saveWithHistory(updated);
  }, [invoice, saveWithHistory]);

  const addItem = useCallback(() => {
    const newItem: LineItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      name: '',
      description: '',
      quantity: 1,
      unitPrice: 0.00,
      taxRate: 0,
    };
    const updated = {
      ...invoice,
      items: [...invoice.items, newItem],
    };
    saveWithHistory(updated);
  }, [invoice, saveWithHistory]);

  const updateItem = useCallback((itemId: string, field: keyof LineItem, value: any) => {
    const updatedItems = invoice.items.map((item) => {
      if (item.id === itemId) {
        return { ...item, [field]: value };
      }
      return item;
    });
    const updated = {
      ...invoice,
      items: updatedItems,
    };
    saveWithHistory(updated);
  }, [invoice, saveWithHistory]);

  const deleteItem = useCallback((itemId: string) => {
    const updated = {
      ...invoice,
      items: invoice.items.filter((item) => item.id !== itemId),
    };
    saveWithHistory(updated);
  }, [invoice, saveWithHistory]);

  const duplicateItem = useCallback((itemId: string) => {
    const itemToDuplicate = invoice.items.find((item) => item.id === itemId);
    if (!itemToDuplicate) return;

    const newItem: LineItem = {
      ...itemToDuplicate,
      id: `item-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
    };

    const index = invoice.items.findIndex((item) => item.id === itemId);
    const updatedItems = [...invoice.items];
    updatedItems.splice(index + 1, 0, newItem);

    const updated = {
      ...invoice,
      items: updatedItems,
    };
    saveWithHistory(updated);
  }, [invoice, saveWithHistory]);

  const updateDiscount = useCallback((type: 'percentage' | 'fixed' | 'none', value: number) => {
    const updated = {
      ...invoice,
      discountType: type,
      discountValue: isNaN(value) ? 0 : value,
    };
    saveWithHistory(updated);
  }, [invoice, saveWithHistory]);

  const updateTax = useCallback((type: 'vat' | 'gst' | 'custom' | 'none', value: number) => {
    const updated = {
      ...invoice,
      taxType: type,
      taxValue: isNaN(value) ? 0 : value,
    };
    saveWithHistory(updated);
  }, [invoice, saveWithHistory]);

  const updateNotes = useCallback((value: string) => {
    const updated = {
      ...invoice,
      notes: value,
    };
    saveWithHistory(updated);
  }, [invoice, saveWithHistory]);

  const updateTerms = useCallback((value: string) => {
    const updated = {
      ...invoice,
      terms: value,
    };
    saveWithHistory(updated);
  }, [invoice, saveWithHistory]);

  const updateAmountPaid = useCallback((value: number) => {
    const updated = {
      ...invoice,
      amountPaid: isNaN(value) ? 0 : value,
    };
    saveWithHistory(updated);
  }, [invoice, saveWithHistory]);

  const resetInvoice = useCallback(() => {
    const blankInvoice = defaultInvoice();
    saveWithHistory(blankInvoice);
  }, [saveWithHistory]);

  const loadSample = useCallback(() => {
    const sample: Invoice = {
      id: 'sample-invoice',
      company: {
        logo: '',
        name: 'Stripe Components Ltd',
        address: '100 Townsend St, San Francisco, CA 94107',
        email: 'billing@stripe.com',
        phone: '+1 (555) 123-4567',
        website: 'stripe.com',
        taxId: 'US-987654321',
      },
      client: {
        name: 'Jane Doe',
        companyName: 'Notion Labs Inc',
        address: '2300 Harrison St, San Francisco, CA 94110',
        email: 'finance@makenotion.com',
        phone: '+1 (555) 987-6543',
        taxId: 'US-123456789',
      },
      details: {
        invoiceNumber: 'INV-2026-8092',
        issueDate: getTodayDate(),
        dueDate: getFutureDate(30),
        currency: 'USD',
        language: 'en',
        paymentTerms: 'Net 30',
      },
      items: [
        {
          id: 'item-1',
          name: 'Design System Consulting',
          description: 'Creation of typography tokens, glassmorphism UI kit, and styling guides',
          quantity: 20,
          unitPrice: 120.00,
          taxRate: 0,
        },
        {
          id: 'item-2',
          name: 'Next.js App Router Integration',
          description: 'Configuring dynamic layouts, sitemap generator, and metadata overrides',
          quantity: 1,
          unitPrice: 1600.00,
          taxRate: 0,
        }
      ],
      discountType: 'percentage',
      discountValue: 10,
      taxType: 'vat',
      taxValue: 15,
      notes: 'We appreciate your business. Please make payments via bank transfer to the details provided.',
      terms: 'Payment is due in full within 30 days. Please include invoice number in the memo field.',
      amountPaid: 500,
      status: 'paid',
    };
    saveWithHistory(sample);
  }, [saveWithHistory]);

  const loadInvoice = useCallback((selectedInv: Invoice) => {
    setInvoice(selectedInv);
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(selectedInv));
    setHistory([]);
    setFuture([]);
  }, []);

  const createNewInvoice = useCallback(() => {
    const blank = defaultInvoice();
    saveWithHistory(blank);
  }, [saveWithHistory]);

  const deleteInvoice = useCallback(async (id: string) => {
    setCatalog((prevCatalog) => {
      const updated = prevCatalog.filter((inv) => inv.id !== id);
      localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });

    if (invoice.id === id) {
      const blank = defaultInvoice();
      setInvoice(blank);
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(blank));
    }

    if (user && isSupabaseConfigured) {
      try {
        await supabase.from('invoices').delete().eq('id', id);
      } catch (err) {
        console.error('Failed to delete cloud invoice:', err);
      }
    }
  }, [invoice.id, user]);

  const regenerateInvoiceNumber = useCallback(() => {
    const newNumber = `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    updateDetails('invoiceNumber', newNumber);
  }, [updateDetails]);

  // Derived calculations
  const calculateSubtotal = useCallback(() => {
    return invoice.items.reduce((sum, item) => {
      const price = isNaN(item.unitPrice) ? 0 : item.unitPrice;
      const qty = isNaN(item.quantity) ? 0 : item.quantity;
      return sum + (price * qty);
    }, 0);
  }, [invoice.items]);

  const calculateDiscount = useCallback((subtotal: number) => {
    if (invoice.discountType === 'percentage') {
      return subtotal * (invoice.discountValue / 100);
    } else if (invoice.discountType === 'fixed') {
      return invoice.discountValue;
    }
    return 0;
  }, [invoice.discountType, invoice.discountValue]);

  const calculateTax = useCallback((subtotalAfterDiscount: number) => {
    if (invoice.taxType !== 'none') {
      return subtotalAfterDiscount * (invoice.taxValue / 100);
    }
    return 0;
  }, [invoice.taxType, invoice.taxValue]);

  const calculateTotals = useCallback(() => {
    const subtotal = calculateSubtotal();
    const discount = calculateDiscount(subtotal);
    const subtotalAfterDiscount = Math.max(0, subtotal - discount);
    const tax = calculateTax(subtotalAfterDiscount);
    const grandTotal = subtotalAfterDiscount + tax;
    const balanceDue = Math.max(0, grandTotal - invoice.amountPaid);

    return {
      subtotal,
      discount,
      tax,
      grandTotal,
      balanceDue,
    };
  }, [calculateSubtotal, calculateDiscount, calculateTax, invoice.amountPaid]);

  return {
    invoice,
    catalog,
    syncing,
    undo,
    redo,
    canUndo: history.length > 0,
    canRedo: future.length > 0,
    updateCompany,
    updateClient,
    updateDetails,
    addItem,
    updateItem,
    deleteItem,
    duplicateItem,
    updateDiscount,
    updateTax,
    updateNotes,
    updateTerms,
    updateAmountPaid,
    resetInvoice,
    loadSample,
    regenerateInvoiceNumber,
    loadInvoice,
    createNewInvoice,
    deleteInvoice,
    totals: calculateTotals(),
  };
}
