import { IconCertificate, IconClock, IconShieldCheck, IconUserCheck } from "@tabler/icons-react";

const features = [
    { icon: <IconCertificate size={32} />, title: "100+ Courses", subtitle: "For all goals" },
    { icon: <IconUserCheck size={32} />, title: "Expert Tutors", subtitle: "Learn from the best" },
    { icon: <IconClock size={32} />, title: "Learn Anytime", subtitle: "At your own pace" },
    { icon: <IconShieldCheck size={32} />, title: "100% Trusted", subtitle: "Safe & secure platform" },
];

export default function Features() {
    return (
        <>
            <section className="border-y border-border bg-white py-8">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
                        {features.map((f) => (
                            <div key={f.title} className="flex items-center gap-3">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                    {f.icon}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-foreground">{f.title}</p>
                                    <p className="text-xs text-muted-foreground">{f.subtitle}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}