export interface InvoiceItem {
  item_name: string;
  model_number?: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  currency: string;
}

export interface InvoiceExtraction {
  vendor_name: string;
  invoice_date?: string;
  items: InvoiceItem[];
  summary: string;
}

export interface MarketDataResponse {
  item_name: string;
  search_query: string;
  found_price_low: number;
  found_price_high: number;
  currency: string;
  source_links: string[];
  notes: string;
}

export interface LineItemVerdict {
  item_name: string;
  vendor_price: number;
  market_price: number;
  savings_potential: number;
  status: 'Overpaying' | 'Fair' | 'Great Deal' | 'Unknown' | 'Slightly High' | 'Good';
  reasoning: string;
  source_links?: string[];
}

export interface NegotiationStrategy {
  verdicts: LineItemVerdict[];
  total_savings: number;
  email_draft: string;
}

export interface AnalysisResponse {
  filename: string;
  extraction: InvoiceExtraction;
  market_data?: MarketDataResponse[];
  strategy?: NegotiationStrategy;
}
