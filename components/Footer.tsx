import { IconBrandFacebook, IconBrandInstagram, IconBrandLinkedin, IconBrandWhatsapp, IconBrandYoutube, IconMail, IconMapPin, IconPhone, IconSchool } from "@tabler/icons-react";

const footerLinks = {
    "Quick Links": ["Home", "Courses", "Find Tutors", "Exams", "About Us", "Contact Us", "FAQs", "Blog"],
    "Popular Courses": [
        "School Courses (1–12th)",
        "Engineering (JEE, NEET)",
        "UPSC & SSC",
        "Computer Courses",
        "Spoken English",
        "Competitive Exams",
        "Maths & Science",
        "View All Courses →",
    ],
    "Our Services": [
        "Live Classes",
        "Recorded Courses",
        "Mock Tests",
        "Study Materials",
        "Doubt Support",
        "Career Guidance",
        "Exam Preparation",
        "Personalized Learning",
    ],
    "Boards We Cover": ["CBSE Board", "ICSE Board", "IGCSE Board", "IB Board", "STATE Board"],
};

export default function Footer() {
    return (
        <>

            <footer className="bg-gray-900 text-gray-300">
                {/* Main footer */}
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
                        {/* Brand col */}
                        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
                            <div className="mb-4 flex items-center gap-2">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white">
                                    <IconSchool size={18} />
                                </div>
                                <div className="leading-tight">
                                    <p className="text-sm font-black text-white">
                                        LEARNING<span className="text-primary">HUB</span>24
                                    </p>
                                    <p className="text-[9px] tracking-widest text-gray-500">— BRIGHT FUTURE —</p>
                                </div>
                            </div>
                            <p className="text-xs text-gray-400 leading-relaxed max-w-[200px]">
                                Empowering students with quality education and expert guidance for personalised learning experiences across India.
                            </p>
                            <p className="mt-3 mb-2 text-xs font-semibold text-gray-400">Follow Us</p>
                            <div className="flex gap-2">
                                {[IconBrandYoutube, IconBrandInstagram, IconBrandFacebook, IconBrandLinkedin].map(
                                    (Icon, i) => (
                                        <a
                                            key={i}
                                            href="#"
                                            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-700 text-gray-300 hover:bg-primary hover:text-white transition-colors"
                                        >
                                            <Icon size={16} />
                                        </a>
                                    )
                                )}
                            </div>
                        </div>

                        {/* Link columns */}
                        {Object.entries(footerLinks).map(([heading, links]) => (
                            <div key={heading}>
                                <h4 className="mb-3 text-sm font-bold text-white">{heading}</h4>
                                <ul className="space-y-1.5">
                                    {links.map((link) => (
                                        <li key={link}>
                                            <a href="#" className="text-xs text-gray-400 hover:text-primary transition-colors">
                                                {link}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                        {/* Contact col */}
                        <div>
                            <h4 className="mb-3 text-sm font-bold text-white">Get In Touch</h4>
                            <ul className="space-y-2.5 text-xs text-gray-400">
                                <li className="flex gap-2">
                                    <IconMail size={14} className="mt-0.5 shrink-0 text-primary" />
                                    <span>support@learninghub24.com</span>
                                </li>
                                <li className="flex gap-2">
                                    <IconPhone size={14} className="mt-0.5 shrink-0 text-primary" />
                                    <span>+91 98765 43210<br />+91 98765 43210</span>
                                </li>
                                <li className="flex gap-2">
                                    <IconBrandWhatsapp size={14} className="mt-0.5 shrink-0 text-green-400" />
                                    <span>Mon–Sat (9 AM – 7 PM)</span>
                                </li>
                                <li className="flex gap-2">
                                    <IconMapPin size={14} className="mt-0.5 shrink-0 text-primary" />
                                    <span>Our Location<br />India</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-gray-800">
                    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
                        <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
                            <p className="text-xs text-gray-500">
                                © 2024 Learninghub24. All rights reserved.
                            </p>
                            <div className="flex flex-wrap justify-center gap-3">
                                {[
                                    {
                                        text: "Cookie Policy",
                                        link: "cookiePolicy",
                                    },
                                    {
                                        text: "Copyright Policy",
                                        link: "copyrightPolicy",
                                    },
                                    {
                                        text: "Refund and Cancellation",
                                        link: "refundAndCancellation",
                                    },
                                    {
                                        text: "Disclaimer",
                                        link: "disclaimer",
                                    },
                                ].map((item) => (
                                    <a key={item.link} href={`/${item.link}`} className="text-xs text-gray-500 hover:text-primary transition-colors">
                                        {item.text}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}