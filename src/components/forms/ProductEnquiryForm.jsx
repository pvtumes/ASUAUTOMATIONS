import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, Loader2 } from 'lucide-react';
import EnquiryAttachmentField from './EnquiryAttachmentField';
import EnquirySummaryBox from './EnquirySummaryBox';
import {
  formatProductEnquiryText,
  submitEnquiryEmail,
  isEmailRelayConfigured,
} from '../../services/enquiryService';

const productEnquirySchema = z.object({
  customerName: z.string().trim().min(2, 'Enter your full name (at least 2 characters).'),
  companyName: z.string().trim().min(2, 'Enter your company or workshop name.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Enter a valid contact phone number.')
    .regex(/^[+\d\s()-]{7,20}$/, 'Phone number contains invalid characters.'),
  email: z.string().trim().email('Enter a valid business email address.'),
  productName: z.string().trim().min(2, 'Specify the product or component name.'),
  partNumber: z.string().trim().optional(),
  quantity: z.coerce
    .number({ invalid_type_error: 'Enter a numeric quantity.' })
    .int('Quantity must be a whole number.')
    .min(1, 'Minimum quantity is 1.'),
  requirements: z.string().trim().max(1500, 'Keep requirements under 1500 characters.').optional(),
});

export default function ProductEnquiryForm({
  defaultProductName = '',
  defaultPartNumber = '',
}) {
  const [attachments, setAttachments] = useState([]);
  const [preparedSummary, setPreparedSummary] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const relayActive = isEmailRelayConfigured();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productEnquirySchema),
    defaultValues: {
      customerName: '',
      companyName: '',
      phone: '',
      email: '',
      productName: defaultProductName,
      partNumber: defaultPartNumber,
      quantity: 1,
      requirements: '',
    },
  });

  useEffect(() => {
    if (defaultProductName) setValue('productName', defaultProductName);
    if (defaultPartNumber) setValue('partNumber', defaultPartNumber);
  }, [defaultProductName, defaultPartNumber, setValue]);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    const text = formatProductEnquiryText(data, attachments);
    const subject = `Product Quotation Enquiry â€” ${data.productName} (${data.companyName})`;

    const deliveryStatus = await submitEnquiryEmail({
      subject,
      fromName: data.customerName,
      replyTo: data.email,
      enquiryType: 'Product Quotation Enquiry',
      fields: {
        customer_name: data.customerName,
        company_name: data.companyName,
        phone: data.phone,
        email: data.email,
        product_name: data.productName,
        part_number: data.partNumber || 'Not specified',
        quantity: String(data.quantity),
        requirements: data.requirements || 'None specified',
      },
      formattedText: text,
    });

    setIsSubmitting(false);
    setPreparedSummary({
      title: `Quotation Request: ${data.productName}`,
      subject,
      formattedText: text,
      deliveryStatus,
    });
  };

  if (preparedSummary) {
    return (
      <EnquirySummaryBox
        title={preparedSummary.title}
        subject={preparedSummary.subject}
        formattedText={preparedSummary.formattedText}
        attachments={attachments}
        deliveryStatus={preparedSummary.deliveryStatus}
        onEditAgain={() => setPreparedSummary(null)}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="prod-customerName"
            className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
          >
            Customer Name *
          </label>
          <input
            id="prod-customerName"
            type="text"
            {...register('customerName')}
            placeholder="Full name"
            className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B2239] focus:border-[#0B2239] focus:outline-none"
          />
          {errors.customerName && (
            <p className="mt-1 text-xs text-red-700">{errors.customerName.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="prod-companyName"
            className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
          >
            Company / Workshop Name *
          </label>
          <input
            id="prod-companyName"
            type="text"
            {...register('companyName')}
            placeholder="Manufacturing unit or machine shop"
            className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B2239] focus:border-[#0B2239] focus:outline-none"
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-red-700">{errors.companyName.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="prod-phone"
            className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
          >
            Phone Number *
          </label>
          <input
            id="prod-phone"
            type="tel"
            {...register('phone')}
            placeholder="+91 XXXXX XXXXX"
            className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B2239] focus:border-[#0B2239] focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>}
        </div>

        <div>
          <label
            htmlFor="prod-email"
            className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
          >
            Business Email *
          </label>
          <input
            id="prod-email"
            type="email"
            {...register('email')}
            placeholder="name@company.com"
            className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B2239] focus:border-[#0B2239] focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
        <div className="sm:col-span-6">
          <label
            htmlFor="prod-productName"
            className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
          >
            Product / Component Name *
          </label>
          <input
            id="prod-productName"
            type="text"
            {...register('productName')}
            placeholder="e.g. AC Servo Motor, Axis Ball Screw, Operator Keypad"
            className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B2239] focus:border-[#0B2239] focus:outline-none"
          />
          {errors.productName && (
            <p className="mt-1 text-xs text-red-700">{errors.productName.message}</p>
          )}
        </div>

        <div className="sm:col-span-4">
          <label
            htmlFor="prod-partNumber"
            className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
          >
            Part Number (If Available)
          </label>
          <input
            id="prod-partNumber"
            type="text"
            {...register('partNumber')}
            placeholder="Exact OEM / nameplate code"
            className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 font-mono text-sm text-[#0B2239] focus:border-[#0B2239] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="prod-quantity"
            className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
          >
            Qty *
          </label>
          <input
            id="prod-quantity"
            type="number"
            min="1"
            {...register('quantity')}
            className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 font-mono text-sm text-[#0B2239] focus:border-[#0B2239] focus:outline-none"
          />
          {errors.quantity && (
            <p className="mt-1 text-xs text-red-700">{errors.quantity.message}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="prod-requirements"
          className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
        >
          Additional Technical Requirements / Machine Model
        </label>
        <textarea
          id="prod-requirements"
          rows={4}
          {...register('requirements')}
          placeholder="Include machine make/model, voltage rating, shaft/connector dimensions, or urgent delivery location."
          className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B2239] focus:border-[#0B2239] focus:outline-none"
        />
        {errors.requirements && (
          <p className="mt-1 text-xs text-red-700">{errors.requirements.message}</p>
        )}
      </div>

      <EnquiryAttachmentField
        files={attachments}
        onFilesChange={setAttachments}
        label="Part Nameplate / Component Photos (Optional)"
      />

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 bg-[#0B2239] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#1A3A5C] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <span>{relayActive ? 'Submit Quotation Enquiry' : 'Prepare Quotation Enquiry'}</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
