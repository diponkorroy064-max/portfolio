"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Briefcase, MapPin, CheckCircle, Code, Eye, Download } from "lucide-react";
import { toast } from "sonner";
import education from "@/data/education";
import { experiences, proficiencyBars } from "@/data/experience";
import { getResume } from "@/lib/resume/resume";

export default function Education() {
    const [resumeData, setResumeData] = useState(null);
    const [isLoadingResume, setIsLoadingResume] = useState(true);

    useEffect(() => {
        let isMounted = true;
        const loadResume = async () => {
            try {
                const result = await getResume();
                if (isMounted && result?.success && result?.data) {
                    setResumeData(result.data);
                }
            } catch (error) {
                console.error("Failed to fetch resume:", error);
            } finally {
                if (isMounted) {
                    setIsLoadingResume(false);
                }
            }
        };

        loadResume();
        return () => {
            isMounted = false;
        };
    }, []);

    const handleResumeClick = (e, url) => {
        if (!url) {
            e.preventDefault();
            toast.error(
                isLoadingResume
                    ? "Loading resume link, please try again in a moment."
                    : "Resume link is currently unavailable."
            );
        }
    };

    const getDownloadUrl = (url) => {
        if (!url) return undefined;
        const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
        return match?.[1]
            ? `https://drive.google.com/uc?export=download&id=${match[1]}`
            : url;
    };

    const viewUrl = resumeData?.url;
    const downloadUrl = getDownloadUrl(viewUrl);

    return (
        <section id="education" className="space-y-12">
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <div className="flex items-center gap-3">
                        <span className="w-8 h-0.5 bg-[#6fc844]" />
                        <p className="text-xs uppercase tracking-widest text-[#6fc844] font-bold">
                            Experience & Credentials
                        </p>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
                        <span className="text-[#6fc844]">My</span> Resume
                    </h2>
                </div>

                {/* Split Resume Button */}
                <div className="ryan-split-btn inline-flex items-stretch rounded-xl border-2 border-[#6fc844] bg-[#6fc844] overflow-hidden shadow-md shadow-[#6fc844]/20 hover:shadow-lg hover:shadow-[#6fc844]/35 transition-all w-fit">
                    <span
                        className="ryan-split-btn-text px-4 sm:px-5 py-2 font-black text-black text-xs sm:text-sm tracking-widest uppercase flex items-center justify-center select-none cursor-default"
                    >
                        RESUME
                    </span>

                    <a
                        href={viewUrl || "#"}
                        onClick={(e) => handleResumeClick(e, viewUrl)}
                        target={viewUrl ? "_blank" : undefined}
                        rel={viewUrl ? "noopener noreferrer" : undefined}
                        title="View Resume (Preview)"
                        className="ryan-split-btn-icon w-10 sm:w-11 flex items-center justify-center bg-[#16171b] border-l-2 border-[#6fc844] text-[#6fc844] hover:bg-[#6fc844] hover:text-black transition-colors cursor-pointer group"
                    >
                        <Eye size={17} strokeWidth={2.4} className="transition-transform group-hover:scale-110" />
                    </a>

                    <a
                        href={downloadUrl || "#"}
                        onClick={(e) => handleResumeClick(e, downloadUrl)}
                        target={downloadUrl ? "_blank" : undefined}
                        rel={downloadUrl ? "noopener noreferrer" : undefined}
                        title="Download Resume PDF"
                        className="ryan-split-btn-icon w-10 sm:w-11 flex items-center justify-center bg-[#16171b] border-l-2 border-[#6fc844] text-[#6fc844] hover:bg-[#6fc844] hover:text-black transition-colors cursor-pointer group"
                    >
                        <Download size={17} strokeWidth={2.4} className="transition-transform group-hover:scale-110" />
                    </a>
                </div>
            </div>

            {/* Stacked Columns: Experience & Education */}
            <div className="grid grid-cols-1 gap-10">

                {/* Experience */}
                <div className="space-y-6">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2.5 pb-2 border-b border-zinc-800">
                        <Briefcase className="w-5 h-5 text-[#6fc844]" />
                        <span>Experience</span>
                    </h3>

                    <div className="relative border-l border-zinc-800 ml-2 space-y-6 pl-5">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={exp.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.15 }}
                                viewport={{ once: true }}
                                whileHover={{ x: 4 }}
                                className="portfolio-card relative border rounded-2xl p-5 sm:p-6"
                            >
                                {/* Glowing dot on timeline */}
                                <div className="absolute left-[-26.5px] top-6 w-3 h-3 rounded-full bg-[#6fc844] ring-4 ring-[#121316]" />

                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#6fc844]/10 text-[#6fc844] border border-[#6fc844]/20">
                                        {exp.duration}
                                    </span>
                                    <span className="text-xs text-zinc-400 flex items-center gap-1">
                                        <MapPin size={12} />
                                        {exp.location}
                                    </span>
                                </div>

                                <h4 className="text-lg font-bold text-white mt-2">
                                    {exp.role}
                                </h4>
                                <p className="text-xs font-semibold text-zinc-300">
                                    {exp.organization}
                                </p>

                                <p className="text-xs sm:text-sm text-zinc-400 mt-3 leading-relaxed">
                                    {exp.description}
                                </p>

                                <div className="mt-3 space-y-1.5">
                                    {exp.highlights?.map((h, i) => (
                                        <div key={i} className="flex items-start gap-2 text-xs text-zinc-300">
                                            <CheckCircle className="w-3.5 h-3.5 text-[#6fc844] shrink-0 mt-0.5" />
                                            <span>{h}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Education */}
                <div className="space-y-6">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2.5 pb-2 border-b border-zinc-800">
                        <GraduationCap className="w-5 h-5 text-[#6fc844]" />
                        <span>Education</span>
                    </h3>

                    <div className="relative border-l border-zinc-800 ml-2 space-y-6 pl-5">
                        {education.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.15 }}
                                viewport={{ once: true }}
                                whileHover={{ x: 4 }}
                                className="portfolio-card relative border rounded-2xl p-5 sm:p-6"
                            >
                                {/* Glowing dot on timeline */}
                                <div className="absolute left-[-26.5px] top-6 w-3 h-3 rounded-full bg-[#6fc844] ring-4 ring-[#121316]" />

                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#6fc844]/10 text-[#6fc844] border border-[#6fc844]/20">
                                        {item.duration}
                                    </span>
                                    <span className="text-xs text-zinc-400 flex items-center gap-1">
                                        <MapPin size={12} />
                                        {item.location}
                                    </span>
                                </div>

                                <h4 className="text-base sm:text-lg font-bold text-white mt-2">
                                    {item.degree}
                                </h4>
                                <p className="text-xs font-semibold text-[#6fc844]">
                                    {item.institutionUrl ? (
                                        <a
                                            href={item.institutionUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="underline decoration-[#6fc844]/50 underline-offset-4 hover:decoration-[#6fc844] hover:opacity-85 transition-all"
                                        >
                                            {item.institution}
                                        </a>
                                    ) : (
                                        item.institution
                                    )}
                                </p>

                                <p className="text-xs sm:text-sm text-zinc-400 mt-3 leading-relaxed">
                                    {item.description}
                                </p>

                                {item.subjects && (
                                    <div className="mt-4 pt-3 border-t border-zinc-800/80">
                                        <p className="text-xs font-semibold text-zinc-300 mb-2">
                                            Relevant Coursework:
                                        </p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {item.subjects.map((sub, i) => (
                                                <span
                                                    key={i}
                                                    className="px-2 py-0.5 text-[11px] rounded-md bg-[#121316] text-zinc-300 border border-zinc-800"
                                                >
                                                    {sub}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>

            {/* RyanCV Skill Proficiency Bars */}
            <div className="portfolio-card border rounded-2xl p-6 sm:p-8">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Code className="w-5 h-5 text-[#6fc844]" />
                    <span>Core Technical Proficiency</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                    {proficiencyBars.map((bar, i) => (
                        <div key={i} className="space-y-2">
                            <div className="flex justify-between items-center text-xs sm:text-sm">
                                <span className="font-semibold text-zinc-200">{bar.skill}</span>
                                <span className="font-mono text-[#6fc844] font-bold">{bar.percentage}%</span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-[#121316] border border-zinc-800 overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${bar.percentage}%` }}
                                    transition={{ duration: 1, delay: i * 0.1 }}
                                    viewport={{ once: true }}
                                    className="h-full bg-linear-to-r from-[#6fc844]/80 to-[#6fc844] rounded-full"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
