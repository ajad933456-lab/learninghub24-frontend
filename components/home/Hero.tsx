import { IconArrowRight, IconBook, IconShieldCheck, IconStarFilled, IconUser } from "@tabler/icons-react";
import Link from "next/link";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

const stats = [
    { icon: <IconUser size={28} />, value: "50K+", label: "Happy Students" },
    { icon: <IconStarFilled size={28} className="text-yellow-400" />, value: "4.8", label: "Average Rating" },
    { icon: <IconBook size={28} />, value: "100+", label: "Courses" },
    { icon: <IconShieldCheck size={28} />, value: "100%", label: "Trusted" },
];

export default function trusHero() {
    return (
        <>
            <section className="relative overflow-visible bg-white">
                {/* Large Background Floating Shapes */}
                <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-primary/20 rounded-full blur-[100px] z-0 animate-pulse" style={{ animationDuration: '3s' }}></div>
                <div className="absolute bottom-[-10%] right-[-5%] w-[30rem] h-[30rem] bg-blue-400/20 rounded-full blur-[120px] z-0 animate-pulse" style={{ animationDelay: '0.5s', animationDuration: '2.5s' }}></div>
                <div className="absolute top-[20%] left-[40%] w-72 h-72 bg-yellow-400/20 rounded-full blur-[90px] z-0 animate-pulse" style={{ animationDelay: '1s', animationDuration: '3s' }}></div>
                <div className="absolute top-[40%] right-[10%] w-80 h-80 bg-purple-400/15 rounded-full blur-[100px] z-0 animate-pulse" style={{ animationDelay: '1.5s', animationDuration: '3.5s' }}></div>
                <div className="absolute bottom-[10%] left-[20%] w-64 h-64 bg-orange-400/15 rounded-full blur-[80px] z-0 animate-pulse" style={{ animationDelay: '0.2s', animationDuration: '2.8s' }}></div>
                
                {/* Small Decorative Elements */}
                <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-primary/40 rounded-full z-0 animate-bounce" style={{ animationDuration: '2s' }}></div>
                <div className="absolute bottom-1/3 left-6 lg:left-12 w-6 h-6 bg-yellow-400/50 rounded-full z-0 animate-pulse" style={{ animationDuration: '1.5s' }}></div>
                <div className="absolute top-1/3 right-[55%] w-3 h-3 bg-blue-500/50 rounded-full z-0 animate-ping" style={{ animationDuration: '1.5s' }}></div>
                <div className="absolute top-[10%] right-[20%] lg:right-[60%] w-8 h-8 border-4 border-primary/20 rounded-full z-0 animate-pulse" style={{ animationDuration: '2s' }}></div>
                <div className="absolute bottom-1/4 right-[25%] w-5 h-5 bg-purple-500/40 rounded-full z-0 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '2.5s' }}></div>
                <div className="absolute top-[60%] left-[10%] w-2 h-2 bg-orange-500/60 rounded-full z-0 animate-ping" style={{ animationDuration: '2s' }}></div>

                <div className="flex min-h-[480px] flex-col lg:flex-row z-10 relative">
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
                            <Link href="/register">
                                <Button
                                    size="lg"
                                    className="bg-primary text-white hover:bg-primary/90 rounded-full gap-2 px-7 font-semibold"
                                >
                                    Start Learning Now
                                    <IconArrowRight size={18} />
                                </Button>
                            </Link>
                            <Link href="/courses" passHref>
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="rounded-full px-7 border-2 border-primary text-primary hover:bg-primary/5 font-semibold"
                                >
                                    Explore Courses
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Right image column — fills edge-to-edge with stats card overlapping bottom */}
                    <div className="relative flex-1 items-center lg:max-w-[48%]">
                        <div className="h-[340px] w-full overflow-visible lg:h-full lg:rounded-none">
                            <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-0">
                                <div className="h-[420px]  w-[420px] rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.45)_0%,rgba(16,185,129,0.3)_35%,rgba(59,130,246,0.15)_60%,transparent_80%)] blur-3xl" />
                            </div>

                            <img
                                src="header.png"
                                alt="Students learning together"
                                className="h-full w-full object-cover z-20 relative drop-shadow-2xl rounded-3xl"
                            />
                        </div>

                        {/* Floating stats card — overlaps bottom of image */}
                        <div className="absolute z-30 -bottom-[2.5rem] w-full px-4 lg:bottom-[2rem] lg:px-14">
                            <div className="flex items-stretch rounded-2xl bg-white shadow-xl border border-gray-100 overflow-hidden lg:ml-">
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