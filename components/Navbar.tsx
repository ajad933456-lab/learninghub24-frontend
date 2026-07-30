import { IconMenu2, IconSchool } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

const navLinks = ["Home", "Courses", "Tutors", "About Us", "Contact"];

export default function Navbar() {
    return (
        <>
            <header className="sticky top-0 z-50 w-full border-b border-border bg-white/95 backdrop-blur-sm shadow-sm">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white">
                            <Image src="/logo.jpeg" height="300" width="300" alt="Logo" />
                        </div>
                        <div className="leading-tight">
                            <p className="text-sm font-black tracking-tight text-foreground">
                                LEARNING<span className="text-primary">HUB</span>24
                            </p>
                            <p className="text-[9px] font-medium tracking-widest text-muted-foreground">
                                — BRIGHT FUTURE —
                            </p>
                        </div>
                    </Link>

                    {/* Nav links */}
                    <nav className="hidden items-center gap-6 lg:flex">
                        {navLinks.map((link) => (
                            <a
                                key={link}
                                href={link.toLowerCase() === 'Home' ? '/' : `/#${link.toLowerCase()}`}
                                className={`text-sm font-medium transition-colors hover:text-primary ${link === "Home" ? "text-primary" : "text-foreground/70"
                                    }`}
                            >
                                {link}
                            </a>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
                            Sign in
                        </Button>
                        <Button
                            size="sm"
                            className="bg-primary text-white hover:bg-primary/90 rounded-full px-5"
                        >
                            Sign Up
                        </Button>
                        <Button variant="ghost" size="icon" className="lg:hidden">
                            <IconMenu2 size={20} />
                        </Button>
                    </div>
                </div>
            </header>
        </>
    )
}