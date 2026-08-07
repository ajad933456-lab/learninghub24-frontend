import React from "react";
import {
    IconArrowRight,
    IconChevronRight,
    IconStarFilled,
    IconCheck,
    IconUsers,
} from "@tabler/icons-react";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import Link from "next/link";

const tutors = [
    { name: "Priya Singh", subject: "Physics Expert", rating: "4.9", students: "12K+", initials: "AS", img: "/teachers/teacher1.png" },
    { name: "Neha Agarwal", subject: "Maths Expert", rating: "4.8", students: "90+", initials: "NA", img: "/teachers/teacher2.png" },
    { name: "Rohit Verma", subject: "Chemistry Expert", rating: "4.9", students: "11K+", initials: "RV", img: "/teachers/teacher3.png" },
    { name: "Aman Sharma", subject: "English Expert", rating: "4.8", students: "820+", initials: "PS", img: "/teachers/teacher4.png" },
];

export default function TopTutors() {
    return (
        <section className="py-16 bg-muted/30">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                {/* Section Header */}
                <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                        <Badge
                            variant="outline"
                            className="mb-2 bg-primary/10 text-primary border-primary/20 font-medium text-xs"
                        >
                            Expert Educators
                        </Badge>
                        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                            Meet Our <span className="text-primary">Top Tutors</span>
                        </h2>
                    </div>
                    <Link
                        href="/register"
                        className="group flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                    >
                        <span>View All Tutors</span>
                        <IconChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>

                {/* Tutors Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                    {tutors.map((tutor) => (
                        <Card
                            key={tutor.name}
                            className="group relative flex flex-col h-full overflow-hidden rounded-2xl border border-border/60 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl"
                        >
                            {/* Radial glow background effect on hover */}
                            <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/5 transition-all duration-500 group-hover:scale-150 group-hover:bg-primary/10" />

                            <CardContent className="flex flex-col items-center p-6 text-center flex-1">
                                {/* Avatar with Verified Badge */}
                                <div className="relative mb-4">
                                    <Avatar className="h-24 w-24 border-2 border-primary/20 shadow-md transition-all duration-300 group-hover:scale-105 group-hover:border-primary">
                                        <AvatarImage src={tutor.img} alt={tutor.name} />
                                        <AvatarFallback className="bg-primary/10 text-primary font-bold text-xl">
                                            {tutor.initials}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div
                                        className="absolute bottom-0 right-0 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm ring-2 ring-card"
                                        title="Verified Tutor"
                                    >
                                        <IconCheck className="h-3.5 w-3.5 stroke-[3]" />
                                    </div>
                                </div>

                                {/* Rating Badge */}
                                <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
                                    <IconStarFilled className="h-3.5 w-3.5 text-amber-500" />
                                    <span>{tutor.rating}</span>
                                </div>

                                {/* Name & Domain */}
                                <h3 className="font-semibold text-base text-card-foreground transition-colors group-hover:text-primary">
                                    {tutor.name}
                                </h3>
                                <p className="text-xs text-muted-foreground mt-0.5 font-medium">
                                    {tutor.subject}
                                </p>

                                {/* Social Proof Stats */}
                                <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                                    <IconUsers className="h-3.5 w-3.5 text-primary/70" />
                                    <span>{tutor.students} Students</span>
                                </div>
                            </CardContent>

                            <CardFooter className="p-5 pt-0 mt-auto">
                                <Button
                                    variant="outline"
                                    className="w-full rounded-xl border-border hover:border-primary/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300 font-medium text-xs gap-1.5 group/btn"
                                >
                                    <span>View Profile</span>
                                    <IconArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}