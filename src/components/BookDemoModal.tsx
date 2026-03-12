"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Shield, CheckCircle } from "lucide-react";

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
   MODAL
   ══════════════════════════════════════════════════════════ */
function BookDemoModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string }>({});

    const reset = () => {
        setName("");
        setEmail("");
        setPhone("");
        setSubmitted(false);
        setErrors({});
    };

    const handleClose = () => {
        onClose();
        /* Reset after exit animation */
        setTimeout(reset, 300);
    };

    const validate = () => {
        const e: typeof errors = {};
        if (!name.trim()) e.name = "Name is required";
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
        if (validate()) setSubmitted(true);
    };

    const INPUT_STYLE: React.CSSProperties = {
        width: "100%",
        padding: "12px 16px",
        fontSize: "14px",
        fontFamily: "'DM Sans', system-ui, sans-serif",
        color: "#ffffff",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "8px",
        outline: "none",
        transition: "border-color 0.2s, box-shadow 0.2s",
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

                    {/* Modal panel */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            width: "100%",
                            maxWidth: "440px",
                            background: "#0D1210",
                            border: "1px solid rgba(255,255,255,0.06)",
                            borderRadius: "16px",
                            overflow: "hidden",
                            position: "relative",
                            boxShadow: "0 24px 64px rgba(0,0,0,0.6), 0 0 80px rgba(34,197,94,0.06)",
                        }}
                    >
                        {/* Close button */}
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
                                background: "rgba(255,255,255,0.04)",
                                border: "1px solid rgba(255,255,255,0.06)",
                                cursor: "pointer",
                                color: "rgba(255,255,255,0.4)",
                                transition: "all 0.15s",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.color = "#ffffff";
                                e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.color = "rgba(255,255,255,0.4)";
                                e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                            }}
                        >
                            <X size={16} />
                        </button>

                        <div style={{ padding: "32px" }}>
                            <AnimatePresence mode="wait">
                                {!submitted ? (
                                    /* ── FORM STATE ── */
                                    <motion.div
                                        key="form"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        {/* Header */}
                                        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                                            <Shield size={20} style={{ color: "#22C55E" }} strokeWidth={2.5} />
                                            <h3
                                                style={{
                                                    fontSize: "20px",
                                                    fontWeight: 700,
                                                    color: "#ffffff",
                                                    letterSpacing: "-0.03em",
                                                    fontFamily: "'DM Sans', system-ui, sans-serif",
                                                }}
                                            >
                                                Book a Demo
                                            </h3>
                                        </div>
                                        <p
                                            style={{
                                                fontSize: "14px",
                                                color: "rgba(255,255,255,0.4)",
                                                marginBottom: "28px",
                                                lineHeight: 1.5,
                                                fontFamily: "'DM Sans', system-ui, sans-serif",
                                            }}
                                        >
                                            Fill in your details and our team will be in touch.
                                        </p>

                                        {/* Form */}
                                        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                                            {/* Name */}
                                            <div>
                                                <label
                                                    style={{
                                                        display: "block",
                                                        fontSize: "12px",
                                                        fontWeight: 600,
                                                        color: "rgba(255,255,255,0.5)",
                                                        marginBottom: "6px",
                                                        letterSpacing: "0.02em",
                                                        fontFamily: "'DM Sans', system-ui, sans-serif",
                                                    }}
                                                >
                                                    Full Name
                                                </label>
                                                <input
                                                    type="text"
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    placeholder="John Smith"
                                                    style={{
                                                        ...INPUT_STYLE,
                                                        borderColor: errors.name ? "rgba(239,68,68,0.5)" : "rgba(255,255,255,0.08)",
                                                    }}
                                                    onFocus={(e) => {
                                                        e.target.style.borderColor = "#22C55E";
                                                        e.target.style.boxShadow = "0 0 0 3px rgba(34,197,94,0.1)";
                                                    }}
                                                    onBlur={(e) => {
                                                        e.target.style.borderColor = errors.name ? "rgba(239,68,68,0.5)" : "rgba(255,255,255,0.08)";
                                                        e.target.style.boxShadow = "none";
                                                    }}
                                                />
                                                {errors.name && (
                                                    <p style={{ fontSize: "12px", color: "#EF4444", marginTop: "4px", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                                                        {errors.name}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Email */}
                                            <div>
                                                <label
                                                    style={{
                                                        display: "block",
                                                        fontSize: "12px",
                                                        fontWeight: 600,
                                                        color: "rgba(255,255,255,0.5)",
                                                        marginBottom: "6px",
                                                        letterSpacing: "0.02em",
                                                        fontFamily: "'DM Sans', system-ui, sans-serif",
                                                    }}
                                                >
                                                    Official Email Address
                                                </label>
                                                <input
                                                    type="email"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    placeholder="john@company.co.uk"
                                                    style={{
                                                        ...INPUT_STYLE,
                                                        borderColor: errors.email ? "rgba(239,68,68,0.5)" : "rgba(255,255,255,0.08)",
                                                    }}
                                                    onFocus={(e) => {
                                                        e.target.style.borderColor = "#22C55E";
                                                        e.target.style.boxShadow = "0 0 0 3px rgba(34,197,94,0.1)";
                                                    }}
                                                    onBlur={(e) => {
                                                        e.target.style.borderColor = errors.email ? "rgba(239,68,68,0.5)" : "rgba(255,255,255,0.08)";
                                                        e.target.style.boxShadow = "none";
                                                    }}
                                                />
                                                {errors.email && (
                                                    <p style={{ fontSize: "12px", color: "#EF4444", marginTop: "4px", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                                                        {errors.email}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Phone */}
                                            <div>
                                                <label
                                                    style={{
                                                        display: "block",
                                                        fontSize: "12px",
                                                        fontWeight: 600,
                                                        color: "rgba(255,255,255,0.5)",
                                                        marginBottom: "6px",
                                                        letterSpacing: "0.02em",
                                                        fontFamily: "'DM Sans', system-ui, sans-serif",
                                                    }}
                                                >
                                                    Phone Number
                                                </label>
                                                <input
                                                    type="tel"
                                                    value={phone}
                                                    onChange={(e) => setPhone(e.target.value)}
                                                    placeholder="+44 7700 900123"
                                                    style={{
                                                        ...INPUT_STYLE,
                                                        borderColor: errors.phone ? "rgba(239,68,68,0.5)" : "rgba(255,255,255,0.08)",
                                                    }}
                                                    onFocus={(e) => {
                                                        e.target.style.borderColor = "#22C55E";
                                                        e.target.style.boxShadow = "0 0 0 3px rgba(34,197,94,0.1)";
                                                    }}
                                                    onBlur={(e) => {
                                                        e.target.style.borderColor = errors.phone ? "rgba(239,68,68,0.5)" : "rgba(255,255,255,0.08)";
                                                        e.target.style.boxShadow = "none";
                                                    }}
                                                />
                                                {errors.phone && (
                                                    <p style={{ fontSize: "12px", color: "#EF4444", marginTop: "4px", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                                                        {errors.phone}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Submit */}
                                            <button
                                                type="submit"
                                                style={{
                                                    width: "100%",
                                                    padding: "14px",
                                                    fontSize: "14px",
                                                    fontWeight: 700,
                                                    color: "#080C0A",
                                                    background: "#22C55E",
                                                    border: "none",
                                                    borderRadius: "8px",
                                                    cursor: "pointer",
                                                    fontFamily: "'DM Sans', system-ui, sans-serif",
                                                    transition: "all 0.2s",
                                                    boxShadow: "0 0 20px rgba(34,197,94,0.2)",
                                                    marginTop: "4px",
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.boxShadow = "0 0 30px rgba(34,197,94,0.35)";
                                                    e.currentTarget.style.transform = "translateY(-1px)";
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.boxShadow = "0 0 20px rgba(34,197,94,0.2)";
                                                    e.currentTarget.style.transform = "translateY(0)";
                                                }}
                                            >
                                                Request Demo
                                            </button>
                                        </form>
                                    </motion.div>
                                ) : (
                                    /* ── SUCCESS STATE ── */
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.3 }}
                                        style={{
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "center",
                                            textAlign: "center",
                                            padding: "20px 0",
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: "56px",
                                                height: "56px",
                                                borderRadius: "50%",
                                                background: "rgba(34,197,94,0.1)",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                marginBottom: "20px",
                                            }}
                                        >
                                            <CheckCircle size={28} style={{ color: "#22C55E" }} />
                                        </div>
                                        <h3
                                            style={{
                                                fontSize: "20px",
                                                fontWeight: 700,
                                                color: "#ffffff",
                                                letterSpacing: "-0.03em",
                                                marginBottom: "10px",
                                                fontFamily: "'DM Sans', system-ui, sans-serif",
                                            }}
                                        >
                                            Demo Requested
                                        </h3>
                                        <p
                                            style={{
                                                fontSize: "14px",
                                                color: "rgba(255,255,255,0.45)",
                                                lineHeight: 1.6,
                                                maxWidth: "300px",
                                                fontFamily: "'DM Sans', system-ui, sans-serif",
                                                marginBottom: "24px",
                                            }}
                                        >
                                            Thank you, {name.split(" ")[0]}. Our team will respond to your query within 24 hours.
                                        </p>
                                        <button
                                            onClick={handleClose}
                                            style={{
                                                padding: "12px 32px",
                                                fontSize: "14px",
                                                fontWeight: 600,
                                                color: "#ffffff",
                                                background: "rgba(255,255,255,0.06)",
                                                border: "1px solid rgba(255,255,255,0.08)",
                                                borderRadius: "8px",
                                                cursor: "pointer",
                                                fontFamily: "'DM Sans', system-ui, sans-serif",
                                                transition: "all 0.15s",
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                                            }}
                                        >
                                            Close
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
