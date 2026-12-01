import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Wrench, Loader2 } from 'lucide-react';
import EnquiryAttachmentField from './EnquiryAttachmentField';
import EnquirySummaryBox from './EnquirySummaryBox';
import {
  formatServiceEnquiryText,
  submitEnquiryEmail,
  isEmailRelayConfigured,
} from '../../services/enquiryService';

const serviceEnquirySchema = z.object({
  customerName: z.string().trim().min(2, 'Enter your full name (at least 2 characters).'),
  companyName: z.string().trim().min(2, 'Enter your company or workshop name.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Enter a valid contact phone number.')
    .regex(/^[+\d\s()-]{7,20}$/, 'Phone number contains invalid characters.'),
  email: z.string().trim().email('Enter a valid business email address.'),
  machineType: z.string().trim().min(2, 'Select or specify machine type (e.g. VMC, CNC Lathe).'),
  machineBrand: z.string().trim().min(2, 'Specify machine make and/or CNC controller.'),
  serviceLocation: z.string().trim().min(2, 'Specify industrial area / city (e.g. Bhosari MIDC, Pune).'),
  problemDescription: z
    .string()
    .trim()
    .min(10, 'Provide a concise fault or maintenance description (at least 10 characters).')
    .max(2000, 'Keep description under 2000 characters.'),
});

export default function ServiceEnquiryForm({ defaultServiceTitle = '' }) {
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
    resolver: zodResolver(serviceEnquirySchema),
    defaultValues: {
      customerName: '',
      companyName: '',
      phone: '',
      email: '',
      machineType: '',
      machineBrand: '',
      serviceLocation: '',
      problemDescription: defaultServiceTitle ? `Requested Service: ${defaultServiceTitle}\n` : '',
    },
  });

  useEffect(() => {
    if (defaultServiceTitle) {
      setValue('problemDescription', `Requested Service: ${defaultServiceTitle}\n`);
    }
  }, [defaultServiceTitle, setValue]);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    const text = formatServiceEnquiryText(data, attachments);
    const subject = `CNC/VMC Service Enquiry â€” ${data.machineType} (${data.companyName})`;

    const deliveryStatus = await submitEnquiryEmail({
      subject,
      fromName: data.customerName,
      replyTo: data.email,
      enquiryType: 'Repair & Maintenance Service Enquiry',
      fields: {
        customer_name: data.customerName,
        company_name: data.companyName,
        phone: data.phone,
        email: data.email,
        machine_type: data.machineType,
        machine_brand: data.machineBrand,
        service_location: data.serviceLocation,
        problem_description: data.problemDescription,
      },
      formattedText: text,
    });

    setIsSubmitting(false);
    setPreparedSummary({
      title: `Service Assessment Request: ${data.machineType}`,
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
            htmlFor="srv-customerName"
            className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
          >
            Customer Name *
          </label>
          <input
            id="srv-customerName"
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
            htmlFor="srv-companyName"
            className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
          >
            Company / Plant Name *
          </label>
          <input
            id="srv-companyName"
            type="text"
            {...register('companyName')}
            placeholder="Manufacturing unit or workshop"
            className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B2239] focus:border-[#0B2239] focus:outline-none"
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-red-700">{errors.companyName.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="srv-phone"
            className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
          >
            Phone Number *
          </label>
          <input
            id="srv-phone"
            type="tel"
            {...register('phone')}
            placeholder="+91 XXXXX XXXXX"
            className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B2239] focus:border-[#0B2239] focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>}
        </div>

        <div>
          <label
            htmlFor="srv-email"
            className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
          >
            Business Email *
          </label>
          <input
            id="srv-email"
            type="email"
            {...register('email')}
            placeholder="maintenance@company.com"
            className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B2239] focus:border-[#0B2239] focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="srv-machineType"
            className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
          >
            Machine Type *
          </label>
          <input
            id="srv-machineType"
            type="text"
            {...register('machineType')}
            placeholder="e.g. 3-Axis VMC, CNC Lathe"
            className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B2239] focus:border-[#0B2239] focus:outline-none"
          />
          {errors.machineType && (
            <p className="mt-1 text-xs text-red-700">{errors.machineType.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="srv-machineBrand"
            className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
          >
            Machine Brand / Control *
          </label>
          <input
            id="srv-machineBrand"
            type="text"
            {...register('machineBrand')}
            placeholder="e.g. Make & CNC controller"
            className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B2239] focus:border-[#0B2239] focus:outline-none"
          />
          {errors.machineBrand && (
            <p className="mt-1 text-xs text-red-700">{errors.machineBrand.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="srv-serviceLocation"
            className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
          >
            Service Location *
          </label>
          <input
            id="srv-serviceLocation"
            type="text"
            {...register('serviceLocation')}
            placeholder="e.g. Bhosari MIDC / Chakan"
            className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B2239] focus:border-[#0B2239] focus:outline-none"
          />
          {errors.serviceLocation && (
            <p className="mt-1 text-xs text-red-700">{errors.serviceLocation.message}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="srv-problemDescription"
          className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#475569]"
        >
          Fault / Maintenance Problem Description *
        </label>
        <textarea
          id="srv-problemDescription"
          rows={4}
          {...register('problemDescription')}
          placeholder="Describe alarm codes, axis/spindle symptoms, electrical issues, or preventive maintenance scope."
          className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B2239] focus:border-[#0B2239] focus:outline-none"
        />
        {errors.problemDescription && (
          <p className="mt-1 text-xs text-red-700">{errors.problemDescription.message}</p>
        )}
      </div>

      <EnquiryAttachmentField
        files={attachments}
        onFilesChange={setAttachments}
        label="Alarm Screen / Cabinet / Component Photos (Optional)"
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
              <span>Sending Request...</span>
            </>
          ) : (
            <>
              <Wrench className="h-4 w-4" />
              <span>{relayActive ? 'Submit Service Request' : 'Prepare Service Request'}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
