"use client";

import React, { useState } from "react";
import { Building2, Mail, Phone, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* ══════════════════════════════════════════════════════════
   REQUEST A DEMO — Full-width two-column section
   ══════════════════════════════════════════════════════════ */
export default function RequestDemoSection() {
    const [orgName, setOrgName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState<{ orgName?: string; email?: string; phone?: string }>({});

    const validate = () => {
        const e: typeof errors = {};
        if (!orgName.trim()) e.orgName = "Organisation name is required";
        if (!email.trim()) {
            e.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            e.email = "Enter a valid email address";
        }
        if (!phone.trim()) {
            e.phone = "Phone number is required";
        } else if (!/^[\d\s\-+()]{7,}$/.test(phone)) {
            e.phone = "Enter a valid phone number";
        }
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            console.log({ orgName, email, phone });
            setSubmitted(true);
        }
    };

    return (
        <section
            style={{ background: "#080C0A" }}
            className="relative w-screen -ml-[calc((100vw-100%)/2)] py-24 md:py-32"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* ════════ LEFT SIDE — Form ════════ */}
                    <div>
                        {/* Section heading */}
                        <h2
                            style={{
                                fontFamily: "Inter, 'DM Sans', system-ui, sans-serif",
                                fontWeight: 800,
                                color: "#E2E8F0",
                                letterSpacing: "-0.03em",
                                lineHeight: 1.1,
                            }}
                            className="text-3xl md:text-4xl mb-2"
                        >
                            Get GuardLink on your streets
                        </h2>
                        <p
                            style={{
                                fontFamily: "Inter, 'DM Sans', system-ui, sans-serif",
                                fontWeight: 400,
                                color: "#94A3B8",
                            }}
                            className="text-sm mb-10"
                        >
                            Fill in your details and our team will be in touch within 24 hours.
                        </p>

                        {/* Form card */}
                        <div
                            style={{
                                background: "#0D1210",
                                border: "1px solid rgba(255,255,255,0.04)",
                                borderRadius: "16px",
                                padding: "28px",
                            }}
                        >
                            <AnimatePresence mode="wait">
                                {!submitted ? (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.25 }}
                                        onSubmit={handleSubmit}
                                        style={{ display: "flex", flexDirection: "column", gap: "16px" }}
                                    >
                                        {/* Field 1: Organisation */}
                                        <FieldRow
                                            icon={<Building2 size={18} style={{ color: "#22C55E", flexShrink: 0 }} />}
                                            placeholder="Organisation name"
                                            type="text"
                                            value={orgName}
                                            onChange={setOrgName}
                                            error={errors.orgName}
                                        />

                                        {/* Field 2: Email */}
                                        <FieldRow
                                            icon={<Mail size={18} style={{ color: "#22C55E", flexShrink: 0 }} />}
                                            placeholder="Official email address"
                                            type="email"
                                            value={email}
                                            onChange={setEmail}
                                            error={errors.email}
                                        />

                                        {/* Field 3: Phone */}
                                        <FieldRow
                                            icon={<Phone size={18} style={{ color: "#22C55E", flexShrink: 0 }} />}
                                            placeholder="Contact number"
                                            type="tel"
                                            value={phone}
                                            onChange={setPhone}
                                            error={errors.phone}
                                        />

                                        {/* Submit button */}
                                        <button
                                            type="submit"
                                            style={{
                                                width: "100%",
                                                height: "48px",
                                                background: "#22C55E",
                                                color: "#080C0A",
                                                fontWeight: 700,
                                                fontSize: "14px",
                                                fontFamily: "'DM Sans', system-ui, sans-serif",
                                                borderRadius: "8px",
                                                border: "none",
                                                cursor: "pointer",
                                                transition: "all 0.2s",
                                                boxShadow: "0 0 20px rgba(34,197,94,0.15)",
                                                marginTop: "4px",
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.filter = "brightness(1.1)";
                                                e.currentTarget.style.boxShadow = "0 0 30px rgba(34,197,94,0.3)";
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.filter = "brightness(1)";
                                                e.currentTarget.style.boxShadow = "0 0 20px rgba(34,197,94,0.15)";
                                            }}
                                        >
                                            Request a Demo
                                        </button>

                                        {/* Disclaimer */}
                                        <p
                                            style={{
                                                fontSize: "12px",
                                                color: "#94A3B8",
                                                textAlign: "center",
                                                marginTop: "-4px",
                                                fontFamily: "'DM Sans', system-ui, sans-serif",
                                            }}
                                        >
                                            No commitment. Our team will reach out within 24 hours.
                                        </p>
                                    </motion.form>
                                ) : (
                                    /* ── Success state ── */
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3 }}
                                        style={{
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            textAlign: "center",
                                            padding: "48px 24px",
                                        }}
                                    >
                                        <CheckCircle size={48} style={{ color: "#22C55E", marginBottom: "20px" }} />
                                        <p
                                            style={{
                                                fontFamily: "Inter, 'DM Sans', system-ui, sans-serif",
                                                fontWeight: 600,
                                                color: "#E2E8F0",
                                                fontSize: "18px",
                                                lineHeight: 1.5,
                                                maxWidth: "320px",
                                            }}
                                        >
                                            Request received. We&apos;ll be in touch within 24 hours.
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* ════════ RIGHT SIDE — Image ════════ */}
                    <div
                        style={{
                            position: "relative",
                            borderRadius: "16px",
                            overflow: "hidden",
                            minHeight: "480px",
                        }}
                        className="hidden lg:block"
                    >
                        {/* Background image */}
                        <img
                            src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200"
                            alt="Aerial view of London streets"
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                position: "absolute",
                                inset: 0,
                            }}
                        />

                        {/* Bottom fade overlay */}
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                background: "linear-gradient(to bottom, transparent 40%, #080C0A 100%)",
                                pointerEvents: "none",
                            }}
                        />

                        {/* Left edge fade overlay */}
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                background: "linear-gradient(to left, transparent 60%, #080C0A 100%)",
                                pointerEvents: "none",
                            }}
                        />

                        {/* ── Floating UI Element 1: Network pill (top right) ── */}
                        <div
                            style={{
                                position: "absolute",
                                top: "20px",
                                right: "20px",
                                background: "#0F1510",
                                border: "1px solid #1E2E22",
                                borderRadius: "9999px",
                                padding: "6px 12px",
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                zIndex: 5,
                            }}
                        >
                            <span
                                style={{
                                    width: "6px",
                                    height: "6px",
                                    borderRadius: "50%",
                                    background: "#22C55E",
                                    boxShadow: "0 0 6px rgba(34,197,94,0.6)",
                                    display: "inline-block",
                                }}
                            />
                            <span
                                style={{
                                    fontFamily: "JetBrains Mono, monospace",
                                    fontSize: "12px",
                                    color: "#22C55E",
                                    fontWeight: 500,
                                    letterSpacing: "0.02em",
                                }}
                            >
                                NETWORK ACTIVE — UK
                            </span>
                        </div>

                        {/* ── Floating UI Element 2: Stats card (bottom left) ── */}
                        <div
                            style={{
                                position: "absolute",
                                bottom: "24px",
                                left: "24px",
                                background: "rgba(15,21,16,0.9)",
                                border: "1px solid #1E2E22",
                                borderRadius: "12px",
                                padding: "14px 18px",
                                backdropFilter: "blur(8px)",
                                WebkitBackdropFilter: "blur(8px)",
                                zIndex: 5,
                            }}
                        >
                            <p
                                style={{
                                    fontSize: "10px",
                                    fontWeight: 600,
                                    color: "#94A3B8",
                                    textTransform: "uppercase",
                                    letterSpacing: "0.1em",
                                    marginBottom: "4px",
                                    fontFamily: "'DM Sans', system-ui, sans-serif",
                                }}
                            >
                                Officers Connected
                            </p>
                            <p
                                style={{
                                    fontSize: "28px",
                                    fontWeight: 800,
                                    color: "#E2E8F0",
                                    lineHeight: 1.1,
                                    letterSpacing: "-0.03em",
                                    fontFamily: "Inter, 'DM Sans', system-ui, sans-serif",
                                }}
                            >
                                2,400+
                            </p>
                            <p
                                style={{
                                    fontSize: "12px",
                                    color: "#94A3B8",
                                    marginTop: "4px",
                                    fontFamily: "'DM Sans', system-ui, sans-serif",
                                }}
                            >
                                Across the UK network
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ══════════════════════════════════════════════════════════
   FIELD ROW — reusable input row
   ══════════════════════════════════════════════════════════ */
function FieldRow({
    icon,
    placeholder,
    type,
    value,
    onChange,
    error,
}: {
    icon: React.ReactNode;
    placeholder: string;
    type: string;
    value: string;
    onChange: (v: string) => void;
    error?: string;
}) {
    const [focused, setFocused] = useState(false);

    return (
        <div>
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    background: "#0F1510",
                    borderRadius: "10px",
                    border: `1px solid ${error ? "rgba(239,68,68,0.4)" : focused ? "#22C55E" : "#1E2E22"}`,
                    padding: "0 16px",
                    height: "48px",
                    transition: "border-color 0.2s, box-shadow 0.2s",
                    boxShadow: focused ? "0 0 0 3px rgba(34,197,94,0.08)" : "none",
                }}
            >
                {icon}
                <input
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    style={{
                        flex: 1,
                        background: "transparent",
                        border: "none",
                        outline: "none",
                        fontSize: "14px",
                        fontFamily: "'DM Sans', system-ui, sans-serif",
                        color: "#E2E8F0",
                        caretColor: "#22C55E",
                    }}
                />
            </div>
            {error && (
                <p
                    style={{
                        fontSize: "12px",
                        color: "#EF4444",
                        marginTop: "4px",
                        marginLeft: "4px",
                        fontFamily: "'DM Sans', system-ui, sans-serif",
                    }}
                >
                    {error}
                </p>
            )}
        </div>
    );
}
