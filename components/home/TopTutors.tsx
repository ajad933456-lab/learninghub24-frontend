import { IconChevronRight, IconStarFilled } from "@tabler/icons-react";
import { Card, CardContent } from "../ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";

const tutors = [
    { name: "Aman Sharma", subject: "Physics Expert", rating: "4.9", students: "12K+", initials: "AS" },
    { name: "Neha Agarwal", subject: "Maths Expert", rating: "4.8", students: "90+", initials: "NA" },
    { name: "Rohit Verma", subject: "Chemistry Expert", rating: "4.9", students: "11K+", initials: "RV" },
    { name: "Priya Singh", subject: "English Expert", rating: "4.8", students: "820+", initials: "PS" },
];

export default function TopTutors() {
    return (
        <>
            <section className="py-14 bg-gray-50/60">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="mb-8 flex items-center justify-between">
                        <h2 className="text-2xl font-black text-foreground">
                            Meet Our <span className="text-primary">Top Tutors</span>
                        </h2>
                        <a href="#" className="flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                            View All Tutors <IconChevronRight size={16} />
                        </a>
                    </div>

                    <div className="grid grid-cols-2 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {tutors.map((tutor) => (
                            <Card key={tutor.name} className="border-border hover:shadow-lg transition-shadow bg-white">
                                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                                    <div className="relative">
                                        <Avatar className="h-20 w-20 border-4 border-primary/20 shadow">
                                            <AvatarImage
                                                src={`https://placehold.co/80x80/dcfce7/166534?text=${tutor.initials}`}
                                                alt={tutor.name}
                                            />
                                            <AvatarFallback className="bg-primary/10 text-primary font-bold text-lg">
                                                {tutor.initials}
                                            </AvatarFallback>
                                        </Avatar>
                                        <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white text-[10px] font-bold shadow">
                                            +
                                        </span>
                                    </div>
                                    <div>
                                        <p className="font-bold text-foreground">{tutor.name}</p>
                                        <p className="text-xs text-muted-foreground">{tutor.subject}</p>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <IconStarFilled size={14} className="text-yellow-400" />
                                        <span className="text-sm font-semibold text-foreground">{tutor.rating}</span>
                                        <span className="text-xs text-muted-foreground">({tutor.students} Students)</span>
                                    </div>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="w-full rounded-full border-primary text-primary hover:bg-primary/5 text-xs"
                                    >
                                        View Profile
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
