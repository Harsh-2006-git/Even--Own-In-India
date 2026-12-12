"use client";

import { useState, useEffect } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import {
  submitExpressionOfInterest,
  type InterestPayload,
  type ParticipationOption,
} from "@/lib/submitInterest";
import { useInView } from "@/hooks/useInView";

const PARTICIPATION_OPTIONS: ParticipationOption[] = [
  "Volunteer",
  "Collaborate",
  "Partner",
  "Share Story",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ExpressionOfInterestProps {
  selectedOption: ParticipationOption;
  onOptionChange: (option: ParticipationOption) => void;
}

export default function ExpressionOfInterest({
  selectedOption,
  onOptionChange,
}: ExpressionOfInterestProps) {
  const { ref, inView } = useInView({ threshold: 0.08, triggerOnce: true });

  const [formData, setFormData] = useState<InterestPayload>({
    fullName: "",
    email: "",
    city: "",
    interest: selectedOption,
    message: "",
  });

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof InterestPayload, string>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Sync pathway selection from cards above
  useEffect(() => {
    setFormData((prev) => ({ ...prev, interest: selectedOption }));
    setFieldErrors((prev) => ({ ...prev, interest: undefined }));
  }, [selectedOption]);

  const validate = (values: InterestPayload) => {
    const errors: Partial<Record<keyof InterestPayload, string>> = {};
    if (!values.fullName.trim()) {
      errors.fullName = "Please enter your full name.";
    }
    if (!values.email.trim()) {
      errors.email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      errors.email = "Please enter a valid email address (e.g. priya@example.in).";
    }
    if (!values.city.trim()) {
      errors.city = "Please enter your city.";
    }
    if (!PARTICIPATION_OPTIONS.includes(values.interest)) {
      errors.interest = "Please choose how you would like to contribute.";
    }
    if (!values.message.trim()) {
      errors.message = "Please share a message about how you would like to contribute.";
    } else if (values.message.trim().length < 10) {
      errors.message = "Please add a little more detail (at least 10 characters).";
    }
    return errors;
  };

  const handleFieldChange = (
    field: keyof InterestPayload,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === "interest") {
      onOptionChange(value as ParticipationOption);
    }
    setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    setSubmitError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const errors = validate(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitExpressionOfInterest(formData);
      if (!result.ok) {
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        setSubmitError(
          result.error ?? "Unable to submit your interest. Please try again."
        );
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError(
        "A network error occurred while submitting your interest. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmitError(null);
    setFieldErrors({});
    setFormData({
      fullName: "",
      email: "",
      city: "",
      interest: selectedOption,
      message: "",
    });
  };

  return (
    <section
      id="expression-of-interest"
      ref={ref}
      aria-labelledby="eoi-heading"
      className="w-full bg-[#F8F7F2] py-12 md:py-16 border-b border-[#E6E4DA] scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-[4%] lg:px-[5%]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
          {/* LEFT COLUMN: Deep Forest Green Visual + Editorial Context */}
          <div
            className={`lg:col-span-5 bg-[#103D28] text-white rounded-[22px] p-7 sm:p-9 flex flex-col justify-between gap-6 relative overflow-hidden shadow-[0_12px_32px_rgba(16,61,40,0.16)] transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            {/* Subtle Tricolour Top Accent */}
            <div className="absolute top-0 inset-x-0 h-[4px] flex" aria-hidden="true">
              <span className="w-1/3 h-full bg-[#F26B21]" />
              <span className="w-1/3 h-full bg-white/85" />
              <span className="w-1/3 h-full bg-[#21834E]" />
            </div>

            <div className="space-y-3 pt-2">
              <span className="inline-block text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#FFAE75]">
                Take the First Step
              </span>
              <h2
                id="eoi-heading"
                className="font-display font-extrabold text-[clamp(1.75rem,2.4vw,2.25rem)] text-white leading-tight"
              >
                Connect with Own It India
              </h2>
              <p className="text-[14.5px] sm:text-[15px] text-white/85 leading-[1.65]">
                Every meaningful change begins with someone willing to take the first step. Tell us how you would like to contribute to this movement.
              </p>
            </div>

            {/* Documentary Community Volunteers Photograph */}
            <div className="overflow-hidden rounded-[16px] border border-white/15 shadow-md bg-[#0B2119]">
              <img
                src="/campaigns/theme-05-cleanliness.jpg"
                alt="Indian citizens working together on a neighbourhood cleanliness and waste-segregation drive"
                loading="lazy"
                className="w-full aspect-[16/10] object-cover object-[center_28%]"
              />
            </div>

            <div className="pt-2 border-t border-white/15">
              <p className="text-[13.5px] sm:text-[14px] font-semibold text-white/95 tracking-wide">
                Your voice. Your time. Your contribution.{" "}
                <span className="text-[#F26B21]">Every action matters.</span>
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: Clean White Form Card */}
          <div
            className={`lg:col-span-7 bg-white border border-[#E6E4DA] rounded-[22px] p-6 sm:p-9 lg:p-10 shadow-[0_8px_28px_rgba(16,61,40,0.05)] flex flex-col justify-center transition-all duration-700 delay-150 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 ${
              inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="mb-7 space-y-1.5">
              <span className="block text-[12px] font-bold uppercase tracking-[0.14em] text-[#F26B21]">
                Participation Form
              </span>
              <h3 className="font-display font-extrabold text-[24px] sm:text-[28px] text-[#103D28] leading-tight">
                Expression of Interest
              </h3>
              <p className="text-[14px] sm:text-[14.5px] text-[#59615C]">
                Share a few details and let us know how you would like to contribute.
              </p>
            </div>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-[#E7F0E8]/75 border border-[#CFE0D4] rounded-[18px] p-8 text-center space-y-4"
              >
                <div className="w-14 h-14 rounded-full bg-[#103D28] text-white flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-8 h-8 text-[#FFAE75]" />
                </div>
                <h4 className="font-display font-extrabold text-xl sm:text-2xl text-[#103D28]">
                  Thank you for stepping forward.
                </h4>
                <p className="text-[14.5px] text-[#3F4D45] max-w-md mx-auto leading-relaxed">
                  Your <strong className="text-[#103D28]">{formData.interest}</strong> expression of interest has been recorded. We appreciate your willingness to contribute and will be in touch.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center bg-[#F26B21] hover:bg-[#dc5b14] text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-full transition-colors"
                  >
                    Submit Another Response
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-800 rounded-xl px-4 py-3 text-sm"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* 1. Full Name */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="eoi-fullName"
                      className="block text-xs font-bold uppercase tracking-wider text-[#172720]"
                    >
                      Full Name <span className="text-[#F26B21]">*</span>
                    </label>
                    <input
                      id="eoi-fullName"
                      name="fullName"
                      type="text"
                      required
                      placeholder="e.g. Priya Sharma"
                      value={formData.fullName}
                      onChange={(e) => handleFieldChange("fullName", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      aria-describedby={fieldErrors.fullName ? "err-fullName" : undefined}
                      className={`w-full px-4 py-3 text-sm rounded-xl bg-[#F8F7F2] border transition-colors focus:outline-none focus:bg-white ${
                        fieldErrors.fullName
                          ? "border-red-500 focus:border-red-600"
                          : "border-[#E6E4DA] focus:border-[#103D28]"
                      }`}
                    />
                    {fieldErrors.fullName && (
                      <p id="err-fullName" className="text-xs text-red-600 font-medium">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  {/* 2. Email Address */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="eoi-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#172720]"
                    >
                      Email Address <span className="text-[#F26B21]">*</span>
                    </label>
                    <input
                      id="eoi-email"
                      name="email"
                      type="email"
                      required
                      placeholder="e.g. priya@example.in"
                      value={formData.email}
                      onChange={(e) => handleFieldChange("email", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? "err-email" : undefined}
                      className={`w-full px-4 py-3 text-sm rounded-xl bg-[#F8F7F2] border transition-colors focus:outline-none focus:bg-white ${
                        fieldErrors.email
                          ? "border-red-500 focus:border-red-600"
                          : "border-[#E6E4DA] focus:border-[#103D28]"
                      }`}
                    />
                    {fieldErrors.email && (
                      <p id="err-email" className="text-xs text-red-600 font-medium">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* 3. City */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="eoi-city"
                      className="block text-xs font-bold uppercase tracking-wider text-[#172720]"
                    >
                      City <span className="text-[#F26B21]">*</span>
                    </label>
                    <input
                      id="eoi-city"
                      name="city"
                      type="text"
                      required
                      placeholder="e.g. Mumbai, New Delhi, Bengaluru"
                      value={formData.city}
                      onChange={(e) => handleFieldChange("city", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.city)}
                      aria-describedby={fieldErrors.city ? "err-city" : undefined}
                      className={`w-full px-4 py-3 text-sm rounded-xl bg-[#F8F7F2] border transition-colors focus:outline-none focus:bg-white ${
                        fieldErrors.city
                          ? "border-red-500 focus:border-red-600"
                          : "border-[#E6E4DA] focus:border-[#103D28]"
                      }`}
                    />
                    {fieldErrors.city && (
                      <p id="err-city" className="text-xs text-red-600 font-medium">
                        {fieldErrors.city}
                      </p>
                    )}
                  </div>

                  {/* 4. I would like to: */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="eoi-interest"
                      className="block text-xs font-bold uppercase tracking-wider text-[#172720]"
                    >
                      I would like to: <span className="text-[#F26B21]">*</span>
                    </label>
                    <select
                      id="eoi-interest"
                      name="interest"
                      value={formData.interest}
                      onChange={(e) => handleFieldChange("interest", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.interest)}
                      aria-describedby={fieldErrors.interest ? "err-interest" : undefined}
                      className="w-full px-4 py-3 text-sm font-semibold text-[#103D28] rounded-xl bg-[#E7F0E8]/60 border border-[#CFE0D4] focus:outline-none focus:border-[#103D28] focus:bg-white transition-colors"
                    >
                      {PARTICIPATION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.interest && (
                      <p id="err-interest" className="text-xs text-red-600 font-medium">
                        {fieldErrors.interest}
                      </p>
                    )}
                  </div>
                </div>

                {/* 5. Message */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="eoi-message"
                    className="block text-xs font-bold uppercase tracking-wider text-[#172720]"
                  >
                    Message <span className="text-[#F26B21]">*</span>
                  </label>
                  <textarea
                    id="eoi-message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell us about how you want to contribute, your institution, or a local civic challenge..."
                    value={formData.message}
                    onChange={(e) => handleFieldChange("message", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? "err-message" : undefined}
                    className={`w-full px-4 py-3 text-sm rounded-xl bg-[#F8F7F2] border transition-colors focus:outline-none focus:bg-white resize-y ${
                      fieldErrors.message
                        ? "border-red-500 focus:border-red-600"
                        : "border-[#E6E4DA] focus:border-[#103D28]"
                    }`}
                  />
                  {fieldErrors.message && (
                    <p id="err-message" className="text-xs text-red-600 font-medium">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {/* 6. Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#F26B21] hover:bg-[#dc5b14] disabled:opacity-70 text-white font-bold text-xs sm:text-[13px] uppercase tracking-widest px-8 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>SUBMITTING...</span>
                      </>
                    ) : (
                      <>
                        <span>SUBMIT INTEREST</span>
                        <Send className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
