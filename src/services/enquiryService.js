import { CONTACT_CONFIG, COMPANY_INFO } from '../data/company';

/**
 * Frontend Enquiry Formatting & Zero-Backend Relay Service
 * --------------------------------------------------------
 * Supports automatic background email delivery via Web3Forms
 * (https://api.web3forms.com/submit) when VITE_WEB3FORMS_ACCESS_KEY or
 * CONTACT_CONFIG.emailRelay.web3formsAccessKey is configured.
 * Also prepares WhatsApp, mailto, and clipboard summaries as reliable fallbacks.
 */

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export function getWeb3FormsAccessKey() {
  const envKey = import.meta.env?.VITE_WEB3FORMS_ACCESS_KEY || '';
  const configKey = CONTACT_CONFIG.emailRelay?.web3formsAccessKey || '';
  return (envKey || configKey).trim();
}

export function isEmailRelayConfigured() {
  return Boolean(getWeb3FormsAccessKey());
}

export function formatProductEnquiryText(data, attachments = []) {
  const lines = [
    `PRODUCT QUOTATION ENQUIRY — ${COMPANY_INFO.name}`,
    `----------------------------------------`,
    `Customer Name: ${data.customerName}`,
    `Company Name: ${data.companyName}`,
    `Phone Number: ${data.phone}`,
    `Email: ${data.email}`,
    `Product Name: ${data.productName}`,
    `Part Number: ${data.partNumber || 'Not specified'}`,
    `Quantity: ${data.quantity}`,
    `Additional Requirements: ${data.requirements || 'None specified'}`,
  ];

  if (attachments.length > 0) {
    lines.push(
      `Reference Images Selected (attach manually if sending via WhatsApp/Email): ${attachments
        .map((f) => f.name)
        .join(', ')}`
    );
  }

  return lines.join('\n');
}

export function formatServiceEnquiryText(data, attachments = []) {
  const lines = [
    `REPAIR / MAINTENANCE SERVICE ENQUIRY — ${COMPANY_INFO.name}`,
    `----------------------------------------`,
    `Customer Name: ${data.customerName}`,
    `Company Name: ${data.companyName}`,
    `Phone Number: ${data.phone}`,
    `Email: ${data.email}`,
    `Machine Type: ${data.machineType}`,
    `Machine Brand / Controller: ${data.machineBrand}`,
    `Service Location: ${data.serviceLocation}`,
    `Problem Description: ${data.problemDescription}`,
  ];

  if (attachments.length > 0) {
    lines.push(
      `Reference Images Selected (attach manually if sending via WhatsApp/Email): ${attachments
        .map((f) => f.name)
        .join(', ')}`
    );
  }

  return lines.join('\n');
}

export async function submitEnquiryEmail({
  subject,
  fromName,
  replyTo,
  enquiryType,
  fields = {},
  formattedText,
}) {
  const accessKey = getWeb3FormsAccessKey();
  if (!accessKey) {
    return { sent: false, reason: 'not-configured' };
  }

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject,
        from_name: `${fromName} via ${COMPANY_INFO.name} Website`,
        replyto: replyTo,
        enquiry_type: enquiryType,
        ...fields,
        message: formattedText,
      }),
    });

    const result = await response.json();
    if (response.ok && result?.success) {
      return { sent: true, message: result.message || 'Enquiry delivered successfully.' };
    }

    return {
      sent: false,
      reason: 'error',
      errorMessage: result?.message || 'Email relay rejected the submission.',
    };
  } catch {
    return {
      sent: false,
      reason: 'error',
      errorMessage: 'Network error while connecting to the email relay service.',
    };
  }
}

export function buildMailtoUrl(subject, body) {
  if (!CONTACT_CONFIG.email.isConfigured || !CONTACT_CONFIG.email.address) {
    return null;
  }
  return `mailto:${encodeURIComponent(
    CONTACT_CONFIG.email.address
  )}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildWhatsAppUrl(body) {
  if (!CONTACT_CONFIG.whatsapp.isConfigured || !CONTACT_CONFIG.whatsapp.number) {
    return null;
  }
  const cleanNumber = CONTACT_CONFIG.whatsapp.number.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(body)}`;
}
