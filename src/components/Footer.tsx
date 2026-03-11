import React from "react";
import { Shield } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-base py-12 relative z-20 section-divider">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">

                {/* Logo Left */}
                <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-bright" strokeWidth={2.5} />
                    <span className="font-bold text-lg text-white-soft tracking-tight opacity-80">
                        GuardLink
                    </span>
                </div>

                {/* Nav Links Center */}
                <div className="flex items-center gap-8 text-sm text-steel">
                    <a href="#" className="hover:text-green-bright transition-colors duration-200">Platform</a>
                    <a href="#" className="hover:text-green-bright transition-colors duration-200">Solutions</a>
                    <a href="#" className="hover:text-green-bright transition-colors duration-200">Company</a>
                    <a href="#" className="hover:text-green-bright transition-colors duration-200">Privacy</a>
                </div>

                {/* Copyright Right */}
                <div className="text-xs text-slate opacity-60">
                    &copy; 2025 GuardLink. All rights reserved.
                </div>

            </div>
        </footer>
    );
}
