"use client";

interface HealthInformationFormProps {
  age: string;
  gender: string;
  bodyWeight: string;
  healthConcern: string;
  onAgeChange: (value: string) => void;
  onGenderChange: (value: string) => void;
  onBodyWeightChange: (value: string) => void;
  onHealthConcernChange: (value: string) => void;
}

const inputClassName =
  "mt-2 w-full rounded-xl border border-slate-300 px-2 py-2 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

export default function HealthInformationForm({
  age,
  gender,
  bodyWeight,
  healthConcern,
  onAgeChange,
  onGenderChange,
  onBodyWeightChange,
  onHealthConcernChange,
}: HealthInformationFormProps) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="patient-age"
            className="block text-sm font-semibold text-slate-700"
          >
            Age *
          </label>
          <input
            id="patient-age"
            value={age}
            onChange={(event) => onAgeChange(event.target.value)}
            type="number"
            min="1"
            max="120"
            step="1"
            placeholder="Age in years"
            className={inputClassName}
            required
          />
        </div>

        <div>
          <label
            htmlFor="patient-gender"
            className="block text-sm font-semibold text-slate-700"
          >
            Gender *
          </label>
          <select
            id="patient-gender"
            value={gender}
            onChange={(event) => onGenderChange(event.target.value)}
            className={`${inputClassName} bg-white`}
            required
          >
            <option value="">Select gender</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
            <option value="prefer_not_to_say">Prefer not to say</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="patient-weight"
          className="block text-sm font-semibold text-slate-700"
        >
          Body Weight (kg) *
        </label>
        <input
          id="patient-weight"
          value={bodyWeight}
          onChange={(event) => onBodyWeightChange(event.target.value)}
          type="number"
          min="1"
          max="500"
          step="0.1"
          placeholder="Enter your weight in kilograms"
          className={inputClassName}
          required
        />
      </div>

      <div>
        <label
          htmlFor="health-concern"
          className="block text-sm font-semibold text-slate-700"
        >
          Health Concern *
        </label>
        <textarea
          id="health-concern"
          value={healthConcern}
          onChange={(event) => onHealthConcernChange(event.target.value)}
          rows={3}
          maxLength={1000}
          placeholder="Briefly describe your main health concern"
          className={`${inputClassName} resize-y`}
          required
        />
      </div>
    </div>
  );
}
