"use client";

interface ContactDetailsFormProps {
  patientName: string;
  phone: string;
  email: string;
  onPatientNameChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onEmailChange: (value: string) => void;
}

const inputClassName =
  "mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100 text-black";

export default function ContactDetailsForm({
  patientName,
  phone,
  email,
  onPatientNameChange,
  onPhoneChange,
  onEmailChange,
}: ContactDetailsFormProps) {
  return (
    <div className="space-y-5">
      <div>
        <label
          htmlFor="patient-name"
          className="block text-sm font-semibold text-slate-700"
        >
          Full Name *
        </label>
        <input
          id="patient-name"
          value={patientName}
          onChange={(event) => onPatientNameChange(event.target.value)}
          autoComplete="name"
          placeholder="Enter your full name"
          className={inputClassName}
          required
        />
      </div>

      <div>
        <label
          htmlFor="patient-email"
          className="block text-sm font-semibold text-slate-700"
        >
          Email Address (Optional)
        </label>
        <input
          id="patient-email"
          value={email}
          onChange={(event) => onEmailChange(event.target.value)}
          type="email"
          autoComplete="email"
          placeholder="Enter email address"
          className={inputClassName}
        />
      </div>

      <div>
        <label
          htmlFor="patient-phone"
          className="block text-sm font-semibold text-slate-700"
        >
          Mobile Number *
        </label>
        <input
          id="patient-phone"
          value={phone}
          onChange={(event) => onPhoneChange(event.target.value)}
          type="tel"
          autoComplete="tel"
          placeholder="Enter mobile number"
          className={inputClassName}
          required
        />
      </div>
    </div>
  );
}
