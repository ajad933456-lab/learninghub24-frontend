import { IconBook, IconSearch, IconUserCheck } from "@tabler/icons-react";
import React from "react";

const steps = [
    {
        num: "1",
        icon: <IconSearch size={28} />,
        title: "Search Course",
        desc: "Explore from 100+ courses",
    },
    {
        num: "2",
        icon: <IconUserCheck size={28} />,
        title: "Connect with Tutor",
        desc: "Choose the best tutor for you",
    },
    {
        num: "3",
        icon: <IconBook size={28} />,
        title: "Start Learning",
        desc: "Learn anytime, anywhere",
    },
];

export default function HowItWorks() {

    return (
        <>

            <section className="py-14 bg-white">
                <div className="mx-auto max-w-4xl px-4 sm:px-6">
                    {/* Decorated heading */}
                    <div className="mb-12 flex items-center justify-center gap-4">
                        <div className="h-px flex-1 bg-primary/30" />
                        <h2 className="text-2xl font-black text-foreground whitespace-nowrap">
                            How It Works
                        </h2>
                        <div className="h-px flex-1 bg-primary/30" />
                    </div>

                    {/* Steps row */}
                    <div className="flex flex-col items-start gap-10 sm:flex-row sm:items-start sm:gap-0">
                        {steps.map((step, i) => (
                            <React.Fragment key={step.title}>
                                {/* Step */}
                                <div className="flex flex-1 flex-col items-start gap-2 sm:items-start">
                                    <div className="flex items-center gap-3">
                                        {/* Number badge */}
                                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-white text-xs font-black">
                                            {step.num}
                                        </span>
                                        {/* Icon circle */}
                                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                                            {step.icon}
                                        </div>
                                    </div>
                                    <div className="mt-1">
                                        <h3 className="font-bold text-foreground text-sm">{step.title}</h3>
                                        <p className="mt-0.5 text-xs text-muted-foreground max-w-[140px] leading-relaxed">{step.desc}</p>
                                    </div>
                                </div>

                                {/* Dashed arrow connector */}
                                {i < steps.length - 1 && (
                                    <div className="hidden sm:flex items-center self-center mb-8 px-2 shrink-0">
                                        <svg width="80" height="20" viewBox="0 0 80 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <line x1="0" y1="10" x2="64" y2="10" stroke="#86efac" strokeWidth="2" strokeDasharray="5 4" />
                                            <polyline points="60,4 72,10 60,16" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}