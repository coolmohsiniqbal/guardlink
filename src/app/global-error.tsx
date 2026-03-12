"use client";

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <html>
            <body>
                <div
                    style={{
                        minHeight: "100vh",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "#060a08",
                        color: "#fff",
                        fontFamily: "'DM Sans', system-ui, sans-serif",
                        gap: "16px",
                    }}
                >
                    <h2 style={{ fontSize: "24px", fontWeight: 700 }}>Something went wrong</h2>
                    <button
                        onClick={() => reset()}
                        style={{
                            padding: "10px 24px",
                            borderRadius: "8px",
                            background: "#22C55E",
                            color: "#000",
                            fontWeight: 600,
                            border: "none",
                            cursor: "pointer",
                            fontSize: "14px",
                        }}
                    >
                        Try again
                    </button>
                </div>
            </body>
        </html>
    );
}
