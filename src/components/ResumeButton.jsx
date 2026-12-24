"use client";
import { useEffect, useState } from "react";
import { Download, Eye } from "lucide-react";
import { toast } from "sonner";
import { getResume } from "@/lib/resume/resume";

export default function ResumeButton({
    type = "download",
    className = "",
}) {
    const isDownload = type === "download";
    const [resumeData, setResumeData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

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
                    setIsLoading(false);
                }
            }
        };

        loadResume();
        return () => {
            isMounted = false;
        };
    }, []);

    const getDownloadUrl = (url) => {
        if (!url) return undefined;
        const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
        return match?.[1]
            ? `https://drive.google.com/uc?export=download&id=${match[1]}`
            : url;
    };

    const viewUrl = resumeData?.url;
    const targetUrl = isDownload ? getDownloadUrl(viewUrl) : viewUrl;

    const handleClick = (e) => {
        if (!targetUrl) {
            e.preventDefault();
            toast.error(
                isLoading
                    ? "Loading resume link, please try again in a moment."
                    : "Resume link is currently unavailable."
            );
        }
    };

    return (
        <a
            href={targetUrl || "#"}
            onClick={handleClick}
            target={targetUrl ? "_blank" : undefined}
            rel={targetUrl ? "noopener noreferrer" : undefined}
            className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#6fc844] hover:bg-[#5eb537] text-black font-bold transition-all duration-300 shadow-md shadow-[#6fc844]/20 hover:shadow-lg hover:shadow-[#6fc844]/30 ${className}`}
        >
            {isDownload ? (
                <>
                    <Download size={18} />
                    Download CV
                </>
            ) : (
                <>
                    <Eye size={18} />
                    View CV
                </>
            )}
        </a>
    );
}
