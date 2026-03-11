// Centralized copy and data layer for the GuardLink Cinematic Showcase

export const HUD_DATA = {
    phases: {
        phase1: {
            // 0%–25% (Guard POV)
            title: "Real-time security. In every hand.",
            status: "UNIT ACTIVE",
            officerInfo: "OFFICER ID: GP-047 | ZONE 7B | OXFORD STREET",
        },
        phase2: {
            // 25%–60% (Two Guards)
            title: "Every officer. Connected. Always.",
            readout: "UNITS ON GROUND: 2 | INCIDENTS: 0 | RESPONSE TIME: <90s",
            platformVersion: "GUARDLINK PLATFORM v2.4",
            status: "PATROL ACTIVE"
        },
        phase3: {
            // 60%–90% (Aerial Rise)
            title: "One platform. Every street. Total oversight.",
            coverage: "COVERAGE ZONE: W1 — OXFORD STREET",
        },
        phase4: {
            // 90%–100% (Arrival)
            title: "Deploy GuardLink on your streets.",
        }
    }
};

export const FEATURES = [
    {
        title: "Live Guard Tracking",
        description: "Real-time GPS map of all units.",
    },
    {
        title: "Instant Incident Reporting",
        description: "One-tap from mobile.",
    },
    {
        title: "AI-Powered Shift Planning",
        description: "Smart rota scheduling.",
    },
    {
        title: "Two-Way Communication",
        description: "Voice notes + alerts.",
    },
    {
        title: "Compliance Dashboard",
        description: "SIA-ready audit trail.",
    },
    {
        title: "Client Portal Access",
        description: "Branded reports on demand.",
    }
];

export const WORK_STEPS = [
    {
        number: "01",
        title: "Deploy the app to your officers",
        iconType: "mobile",
    },
    {
        number: "02",
        title: "Monitor patrols in real time",
        iconType: "map",
    },
    {
        number: "03",
        title: "Report, respond, resolve",
        iconType: "shield",
    }
];

export const PRICING_TIERS = [
    {
        name: "Starter",
        description: "Up to 10 officers. Core tracking + reporting.",
        recommended: false,
    },
    {
        name: "Professional",
        description: "Up to 50 officers. Full platform + AI planning.",
        recommended: true,
    },
    {
        name: "Enterprise",
        description: "Unlimited officers. White-label + dedicated support.",
        recommended: false,
    }
];

export const CTA_DATA = {
    headline: "Ready to take command of your security operation?",
    subtext: "Join security firms across the UK already using GuardLink.",
    buttonText: "Book Your Free Demo"
};
