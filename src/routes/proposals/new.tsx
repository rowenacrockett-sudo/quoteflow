import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/proposals/new")({
  component: NewProposalPage,
});

// ─── Types ───────────────────────────────────────────────────────────────────
interface PricingItem {
  description: string;
  amount: string;
}

interface GeneratedProposal {
  header: {
    projectTitle: string;
    clientName: string;
    proposalDate: string;
    validUntil: string;
  };
  executiveSummary: string;
  scopeOfWork: string;
  deliverables: string[];
  pricing: { description: string; amount: number }[];
  total: number;
  timeline: string;
  termsAndConditions: string;
  nextSteps: string;
}

interface FormData {
  title: string;
  clientName: string;
  clientEmail: string;
  clientCompany: string;
  scopeNotes: string;
  deliverables: string[];
  pricingItems: PricingItem[];
  timeline: string;
  additionalNotes: string;
}

// ─── Icons ───────────────────────────────────────────────────────────────────
function ZapIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function TrashIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function EditIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}

function SaveIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
      <polyline points="17 21 17 13 7 13 7 21" />
      <polyline points="7 3 7 8 15 8" />
    </svg>
  );
}

function SendIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function LoaderIcon({ className }: { className?: string }) {
  return (
    <svg className={`${className} animate-spin`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
      <path d="M12 2a10 10 0 0110 10" strokeLinecap="round" />
    </svg>
  );
}

function ChevronLeftIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

// ─── Step Indicator ──────────────────────────────────────────────────────────
function StepIndicator({
  currentStep,
}: {
  currentStep: 1 | 2 | 3;
}) {
  const steps = [
    { num: 1, label: "Project Details" },
    { num: 2, label: "Generating..." },
    { num: 3, label: "Preview & Edit" },
  ];

  return (
    <div className="mb-8">
      <div className="flex items-center justify-center gap-2">
        {steps.map((step, i) => (
          <div key={step.num} className="flex items-center">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition-all ${
                currentStep === step.num
                  ? "bg-brand-600 text-white shadow-lg shadow-brand-600/25"
                  : currentStep > step.num
                  ? "bg-brand-100 text-brand-700"
                  : "bg-surface-100 text-surface-400"
              }`}
            >
              {currentStep > step.num ? (
                <CheckIcon className="h-5 w-5" />
              ) : (
                step.num
              )}
            </div>
            <span
              className={`ml-2 text-sm font-medium ${
                currentStep === step.num
                  ? "text-surface-900"
                  : "text-surface-400"
              }`}
            >
              {step.label}
            </span>
            {i < steps.length - 1 && (
              <div
                className={`mx-4 h-px w-12 ${
                  currentStep > step.num
                    ? "bg-brand-500"
                    : "bg-surface-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Step 1: Input Form ─────────────────────────────────────────────────────
function Step1Form({
  formData,
  setFormData,
  onSubmit,
}: {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  onSubmit: () => void;
}) {
  const [newDeliverable, setNewDeliverable] = useState("");

  const addDeliverable = () => {
    if (newDeliverable.trim()) {
      setFormData((prev) => ({
        ...prev,
        deliverables: [...prev.deliverables, newDeliverable.trim()],
      }));
      setNewDeliverable("");
    }
  };

  const removeDeliverable = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      deliverables: prev.deliverables.filter((_, i) => i !== index),
    }));
  };

  const addPricingRow = () => {
    setFormData((prev) => ({
      ...prev,
      pricingItems: [...prev.pricingItems, { description: "", amount: "" }],
    }));
  };

  const updatePricingRow = (
    index: number,
    field: "description" | "amount",
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      pricingItems: prev.pricingItems.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removePricingRow = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      pricingItems: prev.pricingItems.filter((_, i) => i !== index),
    }));
  };

  const totalAmount = formData.pricingItems.reduce(
    (sum, item) => sum + (parseFloat(item.amount) || 0),
    0
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Project Info */}
      <div className="rounded-xl border border-surface-200 bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold text-surface-900">
          Project Information
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-surface-700">
              Project Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, title: e.target.value }))
              }
              placeholder="Website Redesign Project"
              className="w-full rounded-lg border border-surface-200 bg-surface-50 px-4 py-2.5 text-surface-900 placeholder-surface-400 outline-none transition-all focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-surface-700">
              Timeline
            </label>
            <input
              type="text"
              value={formData.timeline}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, timeline: e.target.value }))
              }
              placeholder="4-6 weeks"
              className="w-full rounded-lg border border-surface-200 bg-surface-50 px-4 py-2.5 text-surface-900 placeholder-surface-400 outline-none transition-all focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
        </div>
      </div>

      {/* Client Info */}
      <div className="rounded-xl border border-surface-200 bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold text-surface-900">
          Client Information
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-surface-700">
              Client Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.clientName}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  clientName: e.target.value,
                }))
              }
              placeholder="Jane Smith"
              className="w-full rounded-lg border border-surface-200 bg-surface-50 px-4 py-2.5 text-surface-900 placeholder-surface-400 outline-none transition-all focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-surface-700">
              Client Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              required
              value={formData.clientEmail}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  clientEmail: e.target.value,
                }))
              }
              placeholder="jane@company.com"
              className="w-full rounded-lg border border-surface-200 bg-surface-50 px-4 py-2.5 text-surface-900 placeholder-surface-400 outline-none transition-all focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-surface-700">
              Client Company
            </label>
            <input
              type="text"
              value={formData.clientCompany}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  clientCompany: e.target.value,
                }))
              }
              placeholder="Acme Corporation"
              className="w-full rounded-lg border border-surface-200 bg-surface-50 px-4 py-2.5 text-surface-900 placeholder-surface-400 outline-none transition-all focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
        </div>
      </div>

      {/* Scope of Work */}
      <div className="rounded-xl border border-surface-200 bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold text-surface-900">
          Scope of Work
        </h3>
        <textarea
          value={formData.scopeNotes}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, scopeNotes: e.target.value }))
          }
          placeholder="Describe the project scope, goals, and requirements..."
          rows={4}
          className="w-full rounded-lg border border-surface-200 bg-surface-50 px-4 py-2.5 text-surface-900 placeholder-surface-400 outline-none transition-all focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20"
        />
      </div>

      {/* Deliverables */}
      <div className="rounded-xl border border-surface-200 bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold text-surface-900">
          Deliverables
        </h3>
        <div className="space-y-2">
          {formData.deliverables.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2 rounded-lg bg-surface-50 px-3 py-2"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700">
                {index + 1}
              </span>
              <span className="flex-1 text-surface-700">{item}</span>
              <button
                type="button"
                onClick={() => removeDeliverable(index)}
                className="rounded p-1 text-surface-400 transition-colors hover:bg-red-50 hover:text-red-500"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <input
            type="text"
            value={newDeliverable}
            onChange={(e) => setNewDeliverable(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addDeliverable())}
            placeholder="Add a deliverable..."
            className="flex-1 rounded-lg border border-surface-200 bg-surface-50 px-3 py-2 text-sm text-surface-900 placeholder-surface-400 outline-none transition-all focus:border-brand-500 focus:bg-white"
          />
          <button
            type="button"
            onClick={addDeliverable}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-2 text-sm font-medium text-brand-700 transition-colors hover:bg-brand-100"
          >
            <PlusIcon className="h-4 w-4" />
            Add
          </button>
        </div>
      </div>

      {/* Pricing */}
      <div className="rounded-xl border border-surface-200 bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold text-surface-900">
          Pricing
        </h3>
        <div className="space-y-3">
          {formData.pricingItems.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <input
                type="text"
                value={item.description}
                onChange={(e) => updatePricingRow(index, "description", e.target.value)}
                placeholder="Description"
                className="flex-1 rounded-lg border border-surface-200 bg-surface-50 px-3 py-2 text-sm text-surface-900 placeholder-surface-400 outline-none transition-all focus:border-brand-500 focus:bg-white"
              />
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400">
                  $
                </span>
                <input
                  type="number"
                  value={item.amount}
                  onChange={(e) => updatePricingRow(index, "amount", e.target.value)}
                  placeholder="0"
                  min="0"
                  step="0.01"
                  className="w-32 rounded-lg border border-surface-200 bg-surface-50 py-2 pl-7 pr-3 text-sm text-surface-900 placeholder-surface-400 outline-none transition-all focus:border-brand-500 focus:bg-white"
                />
              </div>
              <button
                type="button"
                onClick={() => removePricingRow(index)}
                className="rounded p-1.5 text-surface-400 transition-colors hover:bg-red-50 hover:text-red-500"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addPricingRow}
          className="mt-3 inline-flex items-center gap-1.5 rounded-lg border-2 border-dashed border-surface-200 px-3 py-2 text-sm font-medium text-surface-500 transition-colors hover:border-brand-300 hover:text-brand-600"
        >
          <PlusIcon className="h-4 w-4" />
          Add Line Item
        </button>

        {totalAmount > 0 && (
          <div className="mt-4 flex justify-end">
            <div className="rounded-lg bg-brand-50 px-6 py-3">
              <span className="text-sm font-medium text-brand-700">Total: </span>
              <span className="text-lg font-bold text-brand-800">
                ${totalAmount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Additional Notes */}
      <div className="rounded-xl border border-surface-200 bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold text-surface-900">
          Additional Notes
        </h3>
        <textarea
          value={formData.additionalNotes}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              additionalNotes: e.target.value,
            }))
          }
          placeholder="Any additional context or notes for the proposal..."
          rows={3}
          className="w-full rounded-lg border border-surface-200 bg-surface-50 px-4 py-2.5 text-surface-900 placeholder-surface-400 outline-none transition-all focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20"
        />
      </div>

      {/* Submit */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={!formData.title || !formData.clientName || !formData.clientEmail}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Generate Proposal
          <ArrowRightIcon className="h-5 w-5" />
        </button>
      </div>
    </form>
  );
}

// ─── Step 2: Loading State ───────────────────────────────────────────────────
function Step2Loading() {
  const [messageIndex, setMessageIndex] = useState(0);
  const messages = [
    "Analyzing scope of work...",
    "Reviewing deliverables...",
    "Calculating pricing...",
    "Writing proposal...",
    "Formatting sections...",
  ];

  // Cycle through messages
  useState(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2000);
    return () => clearInterval(interval);
  });

  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-brand-100">
          <ZapIcon className="h-12 w-12 animate-pulse text-brand-600" />
        </div>
        <div className="absolute inset-0 animate-ping rounded-full bg-brand-200 opacity-20" />
      </div>
      <p className="mt-8 text-lg font-medium text-surface-700">
        {messages[messageIndex]}
      </p>
      <p className="mt-2 text-sm text-surface-400">
        This usually takes about 10-15 seconds
      </p>
    </div>
  );
}

// ─── Step 3: Preview & Edit ──────────────────────────────────────────────────
function EditableSection({
  label,
  value,
  onSave,
  multiline = false,
}: {
  label: string;
  value: string;
  onSave: (value: string) => void;
  multiline?: boolean;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);

  const handleSave = () => {
    onSave(editValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(value);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="rounded-lg border-2 border-brand-300 bg-white p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">
            Editing: {label}
          </span>
        </div>
        {multiline ? (
          <textarea
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            rows={4}
            className="w-full rounded-lg border border-surface-200 bg-surface-50 px-3 py-2 text-surface-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          />
        ) : (
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            className="w-full rounded-lg border border-surface-200 bg-surface-50 px-3 py-2 text-surface-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          />
        )}
        <div className="mt-3 flex justify-end gap-2">
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-lg border border-surface-200 px-4 py-2 text-sm font-medium text-surface-600 transition-colors hover:bg-surface-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-700"
          >
            Save
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="group cursor-pointer rounded-lg border border-transparent p-4 transition-all hover:border-surface-200 hover:bg-surface-50"
      onClick={() => setIsEditing(true)}
    >
      <div className="mb-1 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-surface-400">
          {label}
        </span>
        <span className="flex items-center gap-1 text-xs text-surface-400 opacity-0 transition-opacity group-hover:opacity-100">
          <EditIcon className="h-3 w-3" />
          Edit
        </span>
      </div>
      <div className="whitespace-pre-wrap text-surface-700">{value}</div>
    </div>
  );
}

function ProposalPreview({
  proposal,
  onUpdate,
  onSaveDraft,
  onSend,
}: {
  proposal: GeneratedProposal;
  onUpdate: (updated: GeneratedProposal) => void;
  onSaveDraft: () => void;
  onSend: () => void;
}) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-xl border border-surface-200 bg-white p-6">
        <div className="flex items-start justify-between">
          <div>
            <EditableSection
              label="Project Title"
              value={proposal.header.projectTitle}
              onSave={(v) =>
                onUpdate({
                  ...proposal,
                  header: { ...proposal.header, projectTitle: v },
                })
              }
            />
            <p className="mt-2 text-surface-500">
              Prepared for: <strong>{proposal.header.clientName}</strong>
            </p>
            <p className="text-sm text-surface-400">
              Date: {proposal.header.proposalDate} | Valid until:{" "}
              {proposal.header.validUntil}
            </p>
          </div>
          <div className="rounded-lg bg-brand-50 px-4 py-2 text-right">
            <p className="text-xs font-medium text-brand-600">Total</p>
            <p className="text-2xl font-bold text-brand-800">
              ${proposal.total.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      </div>

      {/* Executive Summary */}
      <div className="rounded-xl border border-surface-200 bg-white p-6">
        <EditableSection
          label="Executive Summary"
          value={proposal.executiveSummary}
          onSave={(v) => onUpdate({ ...proposal, executiveSummary: v })}
          multiline
        />
      </div>

      {/* Scope of Work */}
      <div className="rounded-xl border border-surface-200 bg-white p-6">
        <EditableSection
          label="Scope of Work"
          value={proposal.scopeOfWork}
          onSave={(v) => onUpdate({ ...proposal, scopeOfWork: v })}
          multiline
        />
      </div>

      {/* Deliverables */}
      <div className="rounded-xl border border-surface-200 bg-white p-6">
        <div className="mb-4">
          <span className="text-xs font-semibold uppercase tracking-wide text-surface-400">
            Deliverables
          </span>
        </div>
        <ul className="space-y-2">
          {proposal.deliverables.map((item, index) => (
            <li key={index} className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700">
                {index + 1}
              </span>
              <span className="text-surface-700">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Pricing */}
      <div className="rounded-xl border border-surface-200 bg-white p-6">
        <div className="mb-4">
          <span className="text-xs font-semibold uppercase tracking-wide text-surface-400">
            Pricing
          </span>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-surface-200">
              <th className="py-2 text-left text-sm font-medium text-surface-500">
                Description
              </th>
              <th className="py-2 text-right text-sm font-medium text-surface-500">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {proposal.pricing.map((item, index) => (
              <tr key={index} className="border-b border-surface-100">
                <td className="py-3 text-surface-700">{item.description}</td>
                <td className="py-3 text-right font-medium text-surface-900">
                  ${item.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td className="py-3 text-lg font-semibold text-surface-900">Total</td>
              <td className="py-3 text-right text-lg font-bold text-brand-700">
                ${proposal.total.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Timeline */}
      <div className="rounded-xl border border-surface-200 bg-white p-6">
        <EditableSection
          label="Timeline"
          value={proposal.timeline}
          onSave={(v) => onUpdate({ ...proposal, timeline: v })}
          multiline
        />
      </div>

      {/* Terms & Conditions */}
      <div className="rounded-xl border border-surface-200 bg-white p-6">
        <EditableSection
          label="Terms & Conditions"
          value={proposal.termsAndConditions}
          onSave={(v) => onUpdate({ ...proposal, termsAndConditions: v })}
          multiline
        />
      </div>

      {/* Next Steps */}
      <div className="rounded-xl border border-surface-200 bg-white p-6">
        <EditableSection
          label="Next Steps"
          value={proposal.nextSteps}
          onSave={(v) => onUpdate({ ...proposal, nextSteps: v })}
          multiline
        />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between border-t border-surface-200 pt-6">
        <button
          type="button"
          onClick={onSaveDraft}
          className="inline-flex items-center gap-2 rounded-lg border border-surface-200 px-5 py-2.5 text-sm font-medium text-surface-600 transition-colors hover:bg-surface-50"
        >
          <SaveIcon className="h-4 w-4" />
          Save as Draft
        </button>
        <button
          type="button"
          onClick={onSend}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30"
        >
          Looks Good — Send Proposal
          <SendIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

// ─── Main Page Component ─────────────────────────────────────────────────────
function NewProposalPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<FormData>({
    title: "",
    clientName: "",
    clientEmail: "",
    clientCompany: "",
    scopeNotes: "",
    deliverables: [],
    pricingItems: [{ description: "", amount: "" }],
    timeline: "",
    additionalNotes: "",
  });
  const [proposal, setProposal] = useState<GeneratedProposal | null>(null);
  const [proposalId, setProposalId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setStep(2);
    setError(null);

    try {
      const response = await fetch("/api/proposals/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title,
          client_name: formData.clientName,
          client_email: formData.clientEmail,
          client_company: formData.clientCompany,
          scope_notes: formData.scopeNotes,
          deliverables: formData.deliverables,
          pricing_items: formData.pricingItems.map((p) => ({
            description: p.description,
            amount: parseFloat(p.amount) || 0,
          })),
          timeline: formData.timeline,
          additional_notes: formData.additionalNotes,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate proposal");
      }

      const data = await response.json();
      setProposalId(data.id);
      setProposal(data.generated_content);
      setStep(3);
    } catch (err) {
      setError("Failed to generate proposal. Please try again.");
      setStep(1);
    }
  };

  const handleSaveDraft = () => {
    // In a real app, this would save to the database
    alert("Draft saved successfully!");
  };

  const handleSend = () => {
    // In a real app, this would trigger the send flow
    alert(
      `Proposal for ${formData.clientName} is ready to send!\n\nIn production, this would open an email composer or scheduling dialog.`
    );
  };

  return (
    <div className="min-h-screen bg-surface-50">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-surface-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
              <ZapIcon className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-surface-900">
              QuoteFlow
            </span>
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-surface-200 px-4 py-2 text-sm font-medium text-surface-600 transition-colors hover:bg-surface-50"
          >
            <ChevronLeftIcon className="h-4 w-4" />
            Back to Home
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-surface-900">Create New Proposal</h1>
          <p className="mt-2 text-surface-500">
            Fill in your project details and let AI generate a professional proposal
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <StepIndicator currentStep={step} />

        <div className="rounded-2xl border border-surface-200 bg-white p-6 shadow-sm">
          {step === 1 && (
            <Step1Form
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleGenerate}
            />
          )}
          {step === 2 && <Step2Loading />}
          {step === 3 && proposal && (
            <ProposalPreview
              proposal={proposal}
              onUpdate={setProposal}
              onSaveDraft={handleSaveDraft}
              onSend={handleSend}
            />
          )}
        </div>
      </main>
    </div>
  );
}
