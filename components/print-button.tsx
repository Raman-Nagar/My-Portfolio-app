"use client";

import React from "react";
import { HiPrinter } from "react-icons/hi";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn-secondary no-print"
    >
      <HiPrinter size={16} />
      Print Page
    </button>
  );
}
