import { IconBook, IconSearch, IconUserCheck, IconArrowRight } from "@tabler/icons-react";

const steps = [
    {
        num: "01",
        icon: IconSearch,
        title: "Search Course",
        desc: "Explore from over 100+ expert-led courses tailored to your goals.",
        badgeColor: "text-emerald-600 bg-emerald-50 border-emerald-200",
    },
    {
        num: "02",
        icon: IconUserCheck,
        title: "Connect with Tutor",
        desc: "Match with certified tutors who fit your learning pace and schedule.",
        badgeColor: "text-blue-600 bg-blue-50 border-blue-200",
    },
    {
        num: "03",
        icon: IconBook,
        title: "Start Learning",
        desc: "Gain access to interactive lessons anytime, anywhere at your own speed.",
        badgeColor: "text-purple-600 bg-purple-50 border-purple-200",
    },
];

export default function HowItWorks() {
    return (
        <section className="py-16 md:py-24 bg-slate-50/50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="mx-auto max-w-2xl text-center mb-12 md:mb-16">
                    <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-600/20 mb-3">
                        Simple 3-Step Process
                    </span>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        How It Works
                    </h2>
                    <p className="mt-3 text-base text-slate-600">
                        Start your personalized learning journey in just a few minutes.
                    </p>
                </div>

                {/* Steps Container */}
                <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-12">

                    {/* Desktop Connecting Line */}
                    <div
                        className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-dashed border-t-2 border-dashed border-slate-200 -z-0"
                        aria-hidden="true"
                    />

                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <div
                                key={step.title}
                                className="relative flex flex-col items-center text-center group"
                            >
                                {/* Mobile Vertical Connector Line */}
                                {index < steps.length - 1 && (
                                    <div
                                        className="md:hidden absolute top-20 bottom-0 left-1/2 -ml-px w-0.5 border-l-2 border-dashed border-slate-200 -z-0"
                                        aria-hidden="true"
                                    />
                                )}

                                {/* Step Icon Badge */}
                                <div className="relative z-10 flex items-center justify-center mb-6">
                                    <div className={`flex h-20 w-20 items-center justify-center rounded-2xl border ${step.badgeColor} shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:shadow-md`}>
                                        <Icon size={32} />
                                    </div>

                                    {/* Floating Step Number Pill */}
                                    <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white shadow-md">
                                        {step.num}
                                    </span>
                                </div>

                                {/* Content Card */}
                                <div className="z-10 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5 transition-all duration-300 group-hover:shadow-md group-hover:-translate-y-1 w-full max-w-sm">
                                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                                        {step.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {step.desc}
                                    </p>
                                </div>

                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}