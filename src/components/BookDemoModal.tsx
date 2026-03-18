"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Building2, Mail, Phone, CheckCircle } from "lucide-react";

/* ══════════════════════════════════════════════════════════
   CONTEXT — any component can open the modal
   ══════════════════════════════════════════════════════════ */
const DemoModalContext = createContext<{ open: () => void }>({ open: () => {} });
export const useDemoModal = () => useContext(DemoModalContext);

export function DemoModalProvider({ children }: { children: React.ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);
    const open = useCallback(() => setIsOpen(true), []);
    const close = useCallback(() => setIsOpen(false), []);

    return (
        <DemoModalContext.Provider value={{ open }}>
            {children}
            <BookDemoModal isOpen={isOpen} onClose={close} />
        </DemoModalContext.Provider>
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
                <p style={{ fontSize: "12px", color: "#EF4444", marginTop: "4px", marginLeft: "4px", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                    {error}
                </p>
            )}
        </div>
    );
}

/* ══════════════════════════════════════════════════════════
   PHONE FIELD — UK flag + fixed +44 prefix
   ══════════════════════════════════════════════════════════ */
function PhoneFieldUK({
    value,
    onChange,
    error,
}: {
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
                    gap: "0px",
                    background: "#0F1510",
                    borderRadius: "10px",
                    border: `1px solid ${error ? "rgba(239,68,68,0.4)" : focused ? "#22C55E" : "#1E2E22"}`,
                    padding: "0 16px",
                    height: "48px",
                    transition: "border-color 0.2s, box-shadow 0.2s",
                    boxShadow: focused ? "0 0 0 3px rgba(34,197,94,0.08)" : "none",
                }}
            >
                <Phone size={18} style={{ color: "#22C55E", flexShrink: 0 }} />
                {/* UK Flag + prefix — non-editable */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        marginLeft: "12px",
                        paddingRight: "10px",
                        borderRight: "1px solid #1E2E22",
                        flexShrink: 0,
                        userSelect: "none",
                    }}
                >
                    <span style={{ fontSize: "16px", lineHeight: 1 }}>🇬🇧</span>
                    <span
                        style={{
                            fontFamily: "'DM Sans', system-ui, sans-serif",
                            fontSize: "14px",
                            color: "#94A3B8",
                            fontWeight: 500,
                        }}
                    >
                        +44
                    </span>
                </div>
                <input
                    type="tel"
                    placeholder="7700 900123"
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
                        paddingLeft: "10px",
                    }}
                />
            </div>
            {error && (
                <p style={{ fontSize: "12px", color: "#EF4444", marginTop: "4px", marginLeft: "4px", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                    {error}
                </p>
            )}
        </div>
    );
}

/* ══════════════════════════════════════════════════════════
   MODAL — two-column: form left, image right
   ══════════════════════════════════════════════════════════ */
function BookDemoModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [orgName, setOrgName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState<{ orgName?: string; email?: string; phone?: string }>({});

    const reset = () => {
        setOrgName("");
        setEmail("");
        setPhone("");
        setSubmitted(false);
        setErrors({});
    };

    const handleClose = () => {
        onClose();
        setTimeout(reset, 300);
    };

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

    const handleSubmit = (ev: React.FormEvent) => {
        ev.preventDefault();
        if (validate()) {
            console.log({ orgName, email, phone });
            setSubmitted(true);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center px-4"
                    onClick={handleClose}
                >
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

                    {/* Modal panel — wide two-column */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            width: "100%",
                            maxWidth: "900px",
                            background: "#0D1210",
                            border: "1px solid rgba(255,255,255,0.06)",
                            borderRadius: "20px",
                            overflow: "hidden",
                            position: "relative",
                            boxShadow: "0 24px 64px rgba(0,0,0,0.6), 0 0 80px rgba(34,197,94,0.06)",
                        }}
                        className="grid grid-cols-1 md:grid-cols-2"
                    >
                        {/* ════════ LEFT SIDE — Form ════════ */}
                        <div style={{ padding: "36px" }}>
                            {/* Close button — solid dark bg so it's visible over light images */}
                            <button
                                onClick={handleClose}
                                style={{
                                    position: "absolute",
                                    top: "16px",
                                    right: "16px",
                                    width: "32px",
                                    height: "32px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    borderRadius: "8px",
                                    background: "rgba(13,18,16,0.85)",
                                    backdropFilter: "blur(8px)",
                                    WebkitBackdropFilter: "blur(8px)",
                                    border: "1px solid rgba(255,255,255,0.1)",
                                    cursor: "pointer",
                                    color: "rgba(255,255,255,0.7)",
                                    transition: "all 0.15s",
                                    zIndex: 20,
                                }}
                                 onMouseEnter={(e) => {
                                    e.currentTarget.style.color = "#ffffff";
                                    e.currentTarget.style.background = "rgba(13,18,16,0.95)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.color = "rgba(255,255,255,0.7)";
                                    e.currentTarget.style.background = "rgba(13,18,16,0.85)";
                                }}
                                aria-label="Close modal"
                            >
                                <X size={16} />
                            </button>

                            <AnimatePresence mode="wait">
                                {!submitted ? (
                                    <motion.div
                                        key="form"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.25 }}
                                    >
                                        {/* Header */}
                                        <h3
                                            style={{
                                                fontFamily: "Inter, 'DM Sans', system-ui, sans-serif",
                                                fontWeight: 800,
                                                color: "#E2E8F0",
                                                fontSize: "24px",
                                                letterSpacing: "-0.03em",
                                                lineHeight: 1.2,
                                                marginBottom: "6px",
                                            }}
                                        >
                                            Get GuardLink on your streets
                                        </h3>
                                        <p
                                            style={{
                                                fontFamily: "Inter, 'DM Sans', system-ui, sans-serif",
                                                fontWeight: 400,
                                                color: "#94A3B8",
                                                fontSize: "14px",
                                                marginBottom: "28px",
                                                lineHeight: 1.5,
                                            }}
                                        >
                                            Fill in your details and our team will be in touch within 24 hours.
                                        </p>

                                        {/* Form */}
                                        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                                            <FieldRow
                                                icon={<Building2 size={18} style={{ color: "#22C55E", flexShrink: 0 }} />}
                                                placeholder="Organisation name"
                                                type="text"
                                                value={orgName}
                                                onChange={setOrgName}
                                                error={errors.orgName}
                                            />
                                            <FieldRow
                                                icon={<Mail size={18} style={{ color: "#22C55E", flexShrink: 0 }} />}
                                                placeholder="Official email address"
                                                type="email"
                                                value={email}
                                                onChange={setEmail}
                                                error={errors.email}
                                            />
                                            {/* Phone field with fixed UK prefix */}
                                            <PhoneFieldUK
                                                value={phone}
                                                onChange={setPhone}
                                                error={errors.phone}
                                            />

                                            {/* Submit */}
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
                                                    marginTop: "6px",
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
                                                    marginTop: "-2px",
                                                    fontFamily: "'DM Sans', system-ui, sans-serif",
                                                }}
                                            >
                                                No commitment. Our team will reach out within 24 hours.
                                            </p>
                                        </form>
                                    </motion.div>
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
                                            padding: "48px 0",
                                            minHeight: "340px",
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
                                                maxWidth: "300px",
                                            }}
                                        >
                                            Request received. We&apos;ll be in touch within 24 hours.
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* ════════ RIGHT SIDE — Image ════════ */}
                        <div
                            className="hidden md:block"
                            style={{
                                position: "relative",
                                minHeight: "100%",
                                overflow: "hidden",
                            }}
                        >
                            {/* Background image */}
                            <img
                                src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200"
                                alt="Aerial view of London cityscape with Tower Bridge"
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    position: "absolute",
                                    inset: 0,
                                }}
                            />

                            {/* Bottom fade */}
                            <div
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    background: "linear-gradient(to bottom, transparent 40%, #0D1210 100%)",
                                    pointerEvents: "none",
                                }}
                            />

                            {/* Left edge fade */}
                            <div
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    background: "linear-gradient(to left, transparent 60%, #0D1210 100%)",
                                    pointerEvents: "none",
                                }}
                            />

                            {/* Network pill — top left */}
                            <div
                                style={{
                                    position: "absolute",
                                    top: "16px",
                                    left: "16px",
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
                                        fontSize: "11px",
                                        color: "#22C55E",
                                        fontWeight: 500,
                                        letterSpacing: "0.02em",
                                    }}
                                >
                                    NETWORK ACTIVE — UK
                                </span>
                            </div>

                            {/* Stats card — bottom left */}
                            <div
                                style={{
                                    position: "absolute",
                                    bottom: "20px",
                                    left: "20px",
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
                                        fontSize: "26px",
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
                                        fontSize: "11px",
                                        color: "#94A3B8",
                                        marginTop: "4px",
                                        fontFamily: "'DM Sans', system-ui, sans-serif",
                                    }}
                                >
                                    Across the UK network
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
