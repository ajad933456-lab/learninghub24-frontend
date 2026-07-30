import { IconChevronRight, IconQuote } from "@tabler/icons-react";
import { Card, CardContent } from "../ui/card";
import StarRating from "../StarRating";
import { Separator } from "../ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

const testimonials = [
    {
        rating: 5,
        text: "LearningHub24 helped me score 95% in my board exams. The tutors are amazing and always available to help!",
        name: "Ananya P.",
        role: "Class 12th",
        initials: "AP",
    },
    {
        rating: 5,
        text: "Best platform for JEE preparation. Concept clarity like never before! I cracked JEE with great rank.",
        name: "Rahul T.",
        role: "JEE Aspirant",
        initials: "RT",
    },
    {
        rating: 5,
        text: "The English spoken courses are fantastic. Highly recommended for anyone wanting to improve their fluency.",
        name: "Sneha M.",
        role: "B.A. Student",
        initials: "SM",
    },
];

export default function Testimonials() {
    return (
        <>
            <section className="py-14 bg-gray-50/60">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="mb-8 flex items-center justify-between">
                        <h2 className="text-2xl font-black text-foreground">
                            What <span className="text-primary">Students Say</span>
                        </h2>
                        <a href="#" className="flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                            View All Reviews <IconChevronRight size={16} />
                        </a>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                        {testimonials.map((t) => (
                            <Card key={t.name} className="border-border bg-white hover:shadow-lg transition-shadow">
                                <CardContent className="p-6">
                                    <div className="mb-3">
                                        <StarRating count={t.rating} />
                                    </div>
                                    <IconQuote size={20} className="mb-2 text-primary/30" />
                                    <p className="text-sm text-foreground/80 leading-relaxed mb-4 italic">
                                        &ldquo;{t.text}&rdquo;
                                    </p>
                                    <Separator className="mb-4" />
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-10 w-10">
                                            <AvatarImage
                                                src={`https://placehold.co/40x40/dcfce7/166534?text=${t.initials}`}
                                                alt={t.name}
                                            />
                                            <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                                                {t.initials}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="text-sm font-semibold text-foreground">{t.name}</p>
                                            <p className="text-xs text-muted-foreground">{t.role}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}