import { IconArrowRight, IconBrandWhatsapp, IconSchool } from "@tabler/icons-react";
import { Button } from "../ui/button";

export default function CtaBanner() {
    return (
        <>

            <section className="bg-gradient-to-r from-primary to-emerald-600 py-14">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-3">
                        {/* Left text */}
                        <div className="text-white lg:col-span-1">
                            <h2 className="text-2xl font-black leading-snug">
                                Start Your{" "}
                                <span className="text-yellow-300">Learning</span>{" "}
                                Journey Today!
                            </h2>
                            <ul className="mt-4 space-y-2 text-sm opacity-90">
                                {["Learn from the best", "Achieve your goals", "Build a brighter future"].map((item) => (
                                    <li key={item} className="flex items-center gap-2">
                                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/20 text-white text-[10px]">✓</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Center */}
                        <div className="flex justify-center">
                            <Button
                                size="lg"
                                className="gap-2 rounded-full bg-yellow-400 text-foreground font-bold hover:bg-yellow-300 px-8 text-base shadow-lg"
                            >
                                Join Now <IconArrowRight size={20} />
                            </Button>
                        </div>

                        {/* Right – WhatsApp + Logo */}
                        <div className="flex flex-col items-center gap-4 lg:items-end">
                            <Button
                                variant="outline"
                                size="lg"
                                className="gap-2 rounded-full border-white/40 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm"
                            >
                                <IconBrandWhatsapp size={20} className="text-green-300" />
                                Chat with us on WhatsApp
                            </Button>
                            <div className="flex items-center gap-2 text-white/90">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                                    <IconSchool size={18} />
                                </div>
                                <div className="text-left leading-tight">
                                    <p className="text-xs font-black">
                                        LEARNING<span className="text-yellow-300">HUB</span>24
                                    </p>
                                    <p className="text-[9px] opacity-70">Empowering students with quality education</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}