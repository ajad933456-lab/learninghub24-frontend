import { IconArrowRight, IconBrandWhatsapp, IconCheck, IconSparkles } from "@tabler/icons-react";
import { buttonVariants } from "../ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";
const highlights = [
    "Learn from industry experts",
    "Achieve top academic grades",
    "1-on-1 personalized guidance",
];

export default function CtaBanner() {
    return (
        <section className="bg-slate-50 py-12 dark:bg-slate-950">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Main Glassmorphic Container */}
                <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-12 sm:px-12 lg:px-16 lg:py-16 shadow-2xl shadow-slate-950/20">

                    {/* Ambient Lighting Accents */}
                    <div className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

                    {/* Grid Layout */}
                    <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">

                        {/* Left Content (8 cols) */}
                        <div className="space-y-6 lg:col-span-7 xl:col-span-8 text-center sm:text-left">

                            {/* Pill Tag */}
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 border border-emerald-500/20 px-3.5 py-1 text-xs font-semibold text-emerald-400 backdrop-blur-md">
                                <IconSparkles size={14} /> Start Your Transformation
                            </span>

                            {/* Main Headline */}
                            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
                                Ready to Boost Your <br className="hidden sm:inline" />
                                <span className="bg-gradient-to-r from-emerald-400 to-teal-200 bg-clip-text text-transparent">
                                    Learning Journey?
                                </span>
                            </h2>

                            {/* Feature Checklist */}
                            <ul className="flex flex-wrap justify-center sm:justify-start gap-y-2.5 gap-x-6 text-sm font-medium text-slate-300">
                                {highlights.map((item) => (
                                    <li key={item} className="flex items-center gap-2">
                                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400">
                                            <IconCheck size={12} strokeWidth={3} />
                                        </div>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Right Action Area (4-5 cols) */}
                        <div className="flex flex-col items-center sm:items-stretch lg:items-end justify-center gap-3.5 lg:col-span-5 xl:col-span-4">

                            {/* Primary Action Button */}
                            <Link
                                href="/register"
                                className={cn(
                                    buttonVariants({ size: "lg" }),
                                    "group w-full sm:w-auto lg:w-full h-12 gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-base shadow-lg shadow-emerald-500/20 transition-all active:scale-[0.98]"
                                )}
                            >
                                Get Started Now
                                <IconArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                            </Link>

                            {/* Secondary Action: WhatsApp */}
                            <a
                                href="https://api.whatsapp.com/send/?phone=918178312085&text&type=phone_number&app_absent=0"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                    buttonVariants({ variant: "outline", size: "lg" }),
                                    "w-full sm:w-auto lg:w-full h-12 gap-2.5 rounded-xl border-slate-700 bg-slate-800/60 text-slate-200 hover:bg-slate-800 hover:text-white hover:border-slate-600 backdrop-blur-sm transition-all active:scale-[0.98]"
                                )}
                            >
                                <IconBrandWhatsapp size={20} className="text-emerald-400 shrink-0" />
                                <span>Chat on WhatsApp</span>
                            </a>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}