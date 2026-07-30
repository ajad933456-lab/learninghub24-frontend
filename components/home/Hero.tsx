import { IconArrowRight, IconBook, IconShieldCheck, IconStarFilled, IconUser } from "@tabler/icons-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

const stats = [
    { icon: <IconUser size={28} />, value: "50K+", label: "Happy Students" },
    { icon: <IconStarFilled size={28} className="text-yellow-400" />, value: "4.8", label: "Average Rating" },
    { icon: <IconBook size={28} />, value: "100+", label: "Courses Available" },
    { icon: <IconShieldCheck size={28} />, value: "100%", label: "Trusted Platform" },
];

export default function Hero() {
    return (
        <>
            <section className="relative overflow-hidden bg-white">
                <div className="flex min-h-[480px] flex-col lg:flex-row">
                    {/* Left text column */}
                    <div className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-10 lg:max-w-[52%] lg:pl-[max(2rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-10">
                        <Badge className="mb-5 w-fit gap-1.5 bg-yellow-50 text-yellow-700 border-yellow-200 rounded-full px-3 py-1 text-xs font-semibold">
                            <IconStarFilled size={12} className="text-yellow-500" />
                            India&apos;s Fast-Growing Learning Platform
                        </Badge>

                        <h1 className="mb-2 text-4xl font-black leading-[1.12] tracking-tight text-foreground sm:text-5xl">
                            Upgrade Your Skills.
                        </h1>
                        <h1 className="mb-2 text-4xl font-black leading-[1.12] tracking-tight text-primary sm:text-5xl">
                            Build Your
                        </h1>
                        <h1 className="mb-1 text-4xl font-black leading-[1.12] tracking-tight text-primary sm:text-5xl">
                            Dream Career.
                        </h1>
                        <div className="mb-5 mt-2 h-1 w-10 rounded-full bg-primary" />

                        <p className="mb-8 max-w-sm text-base text-foreground/70 leading-relaxed">
                            Join{" "}
                            <span className="font-bold text-primary">50,000+ students</span>{" "}
                            learning from top educators across India.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            <Button
                                size="lg"
                                className="bg-primary text-white hover:bg-primary/90 rounded-full gap-2 px-7 font-semibold"
                            >
                                Start Learning Now
                                <IconArrowRight size={18} />
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                className="rounded-full px-7 border-2 border-primary text-primary hover:bg-primary/5 font-semibold"
                            >
                                Explore Courses
                            </Button>
                        </div>
                    </div>

                    {/* Right image column — fills edge-to-edge with stats card overlapping bottom */}
                    <div className="relative flex-1 lg:max-w-[48%]">
                        <div className="h-[340px] w-full overflow-hidden bg-gradient-to-br from-green-50 to-emerald-100 lg:h-full lg:rounded-none">
                            <img
                                src="https://placehold.co/900x600/dcfce7/166534?text=Students+Learning"
                                alt="Students learning together"
                                className="h-full w-full object-cover"
                            />
                        </div>

                        {/* Floating stats card — overlaps bottom of image */}
                        <div className="absolute -bottom-[2.5rem] left-1/2 -translate-x-1/2 w-[90%] max-w-sm lg:left-auto lg:-bottom-[2rem] lg:right-6 lg:translate-x-0 lg:max-w-md">
                            <div className="flex items-stretch rounded-2xl bg-white shadow-xl border border-gray-100 overflow-hidden">
                                {stats.map((s, i) => (
                                    <div
                                        key={s.label}
                                        className={`flex flex-1 flex-col items-center justify-center gap-0.5 px-3 py-4 text-center ${i < stats.length - 1 ? "border-r border-gray-100" : ""
                                            }`}
                                    >
                                        <div className={`flex h-9 w-9 items-center justify-center rounded-full ${i === 0 ? "bg-green-600" :
                                            i === 1 ? "bg-orange-400" :
                                                i === 2 ? "bg-purple-600" :
                                                    "bg-blue-600"
                                            } text-white mb-1`}>
                                            {s.icon}
                                        </div>
                                        <p className="text-sm font-black text-foreground leading-none">{s.value}</p>
                                        <p className="text-[10px] text-muted-foreground leading-tight">{s.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}