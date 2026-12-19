import React from "react";
import { useFormStatus } from "react-dom";
import { HiArrowRight } from "react-icons/hi";

export default function SubmitBtn() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="btn-primary w-full sm:w-auto px-8 py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {pending ? (
        <>
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
          />
          Sending inquiry...
        </>
      ) : (
        <>
          Send Project Inquiry
          <HiArrowRight size={16} />
        </>
      )}
    </button>
  );
}
