
"use client";

import { useState } from "react";
import InquiryModal from "./InquiryModal";
interface Props {
  label: string;
}

export default function ServiceAppointmentButton({
  label,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-full bg-white px-8 py-4 font-bold text-[#102D50] shadow-lg transition hover:-translate-y-1 hover:bg-cyan-100"
      >
        {label} →
      </button>

      <InquiryModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        formType="appointment"
      />
    </>
  );
}
