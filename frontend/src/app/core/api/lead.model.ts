/** Payload sent to POST /api/leads — mirrors the .NET LeadRequest contract. */
export interface LeadRequest {
  name: string;
  email: string;
  phone: string;
  company?: string;
  /** Frontend keys: 'realEstate' | 'music' | 'martialArts' | 'other'. */
  interest: string;
  message?: string;
  /** Active landing-page locale (pt/en/es) for notification context. */
  locale?: string;
  /** Honeypot — must stay empty for real users. */
  website?: string;
}

/** Success response from the lead endpoint. */
export interface LeadResponse {
  message: string;
}
