import { IconShieldCheck, IconStarFilled, IconUser, IconUserCheck } from "@tabler/icons-react";

const bannerStats = [
    { icon: <IconUser size={32} />, value: "50K+", label: "Happy Students" },
    { icon: <IconUserCheck size={32} />, value: "100+", label: "Expert Tutors" },
    { icon: <IconStarFilled size={32} className="text-yellow-400" />, value: "4.8/5", label: "Average Rating" },
    { icon: <IconShieldCheck size={32} />, value: "100%", label: "Safe & Secure" },
];

export default function StatsBanner() {
    return (
        <>
            <section className="bg-gray-50 py-10">
                <div className="mx-auto max-w-5xl px-4 sm:px-6">
                    <div className="rounded-2xl bg-[#1a4d2e] py-7 px-6">
                        <div className="grid grid-cols-2 gap-0 sm:grid-cols-4 divide-x divide-white/20">
                            {bannerStats.map((s) => (
                                <div key={s.label} className="flex flex-col items-center justify-center gap-1 text-center text-white px-4">
                                    <div className="mb-1 opacity-90">{s.icon}</div>
                                    <p className="text-2xl font-black leading-none">{s.value}</p>
                                    <p className="text-xs opacity-70 font-medium">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}