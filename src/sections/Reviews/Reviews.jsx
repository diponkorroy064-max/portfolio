"use client";
import { motion } from "framer-motion";
import { Star, MessageSquareQuote, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { createReview, getReviews } from "@/lib/review/review";
import { toast } from "sonner";

export default function Reviews() {
    const [formData, setFormData] = useState({
        name: "",
        company: "",
        email: "",
        rating: "5",
        review: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [review, setReview] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [refreshCount, setRefreshCount] = useState(0);

    useEffect(() => {
        let isMounted = true;
        const loadReviews = async () => {
            try {
                const result = await getReviews();
                if (isMounted && result?.success && Array.isArray(result.data)) {
                    setReview(result.data);
                }
            } catch (error) {
                console.error("Failed to fetch reviews:", error);
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        loadReviews();
        return () => {
            isMounted = false;
        };
    }, [refreshCount]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const result = await createReview(formData);

            if (result.success) {
                toast.success("🎉 Thank you for your review!");

                setFormData({
                    name: "",
                    company: "",
                    email: "",
                    rating: "5",
                    review: "",
                });
                setRefreshCount((prev) => prev + 1);
            }
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="reviews" className="space-y-8 sm:space-y-10">
            {/* Section Header */}
            <div>
                <div className="flex items-center gap-3">
                    <span className="w-8 h-0.5 bg-[#6fc844]" />
                    <p className="text-xs uppercase tracking-widest text-[#6fc844] font-bold">
                        Testimonials & Recommendations
                    </p>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
                    <span className="text-[#6fc844]">Client</span> Feedback
                </h2>
            </div>

            {/* Review Cards */}
            {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    {[0, 1].map((n) => (
                        <div
                            key={n}
                            className="portfolio-card border rounded-xl p-4 sm:p-5 h-32 animate-pulse flex flex-col justify-between"
                        >
                            <div className="space-y-2">
                                <div className="h-3.5 w-24 rounded bg-zinc-800/40" />
                                <div className="h-3 w-full rounded bg-zinc-800/30" />
                                <div className="h-3 w-4/5 rounded bg-zinc-800/30" />
                            </div>
                            <div className="h-3 w-28 rounded bg-zinc-800/40" />
                        </div>
                    ))}
                </div>
            ) : review.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                    {review.map((item, index) => {
                        const cleanReview = item.review
                            ? item.review.replace(/^["'\s“]+|["'\s”]+$/g, "").trim()
                            : "";

                        return (
                            <motion.div
                                key={item.id || item._id || index}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.35, delay: index * 0.08 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -4 }}
                                className="portfolio-card border rounded-xl p-4 sm:p-5 flex flex-col justify-between relative group"
                            >
                                <MessageSquareQuote className="absolute top-3.5 right-3.5 w-5 h-5 text-zinc-800 group-hover:text-[#6fc844]/30 transition-colors pointer-events-none" />

                                <div>
                                    {/* Stars */}
                                    <div className="flex items-center gap-1 text-[#6fc844] mb-2">
                                        {[...Array(Number(item.rating) || 5)].map((_, i) => (
                                            <Star key={i} size={14} fill="currentColor" />
                                        ))}
                                    </div>

                                    <p className="text-zinc-300 text-xs sm:text-[13px] leading-snug sm:leading-relaxed italic">
                                        &ldquo;{cleanReview}&rdquo;
                                    </p>
                                </div>

                                <div className="mt-3 pt-2.5 border-t border-zinc-800/80 flex items-center justify-between">
                                    <div>
                                        <h4 className="font-bold text-xs sm:text-sm text-white leading-tight">
                                            {item.name}
                                        </h4>
                                        <p className="text-[11px] sm:text-xs text-[#6fc844] mt-0.5">
                                            {item.company}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            ) : (
                <div className="portfolio-card border rounded-xl p-8 text-center">
                    <MessageSquareQuote className="w-8 h-8 text-[#6fc844]/60 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-white">No reviews yet</p>
                    <p className="text-xs text-zinc-400 mt-1">
                        Be the first to share your feedback below!
                    </p>
                </div>
            )}

            {/* Leave a Review Form */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="portfolio-card rounded-2xl border p-6 sm:p-8"
            >
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <span className="text-[#6fc844]">Leave</span> a Review or Feedback
                </h3>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your Name"
                            className="bg-[#121316] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-[#6fc844] transition-colors"
                        />

                        <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Company or Designation"
                            className="bg-[#121316] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-[#6fc844] transition-colors"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email Address"
                            className="bg-[#121316] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-[#6fc844] transition-colors"
                        />

                        <select
                            name="rating"
                            value={formData.rating}
                            onChange={handleChange}
                            className="bg-[#121316] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-300 outline-none focus:border-[#6fc844] transition-colors"
                        >
                            <option value="5">⭐⭐⭐⭐⭐ (5 Stars - Exceptional)</option>
                            <option value="4">⭐⭐⭐⭐ (4 Stars - Very Good)</option>
                            <option value="3">⭐⭐⭐ (3 Stars - Good)</option>
                            <option value="2">⭐⭐ (2 Stars)</option>
                            <option value="1">⭐ (1 Star)</option>
                        </select>
                    </div>

                    <textarea
                        name="review"
                        required
                        value={formData.review}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Write your constructive feedback or project recommendation..."
                        className="w-full bg-[#121316] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-[#6fc844] transition-colors resize-none"
                    />

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-[#6fc844] hover:bg-[#5eb537] text-black font-bold py-3 px-6 rounded-xl text-xs sm:text-sm tracking-wide transition-all duration-200 shadow-md shadow-[#6fc844]/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                        <Send size={15} />
                        {isSubmitting ? "Submitting..." : "Submit Feedback"}
                    </button>
                </form>
            </motion.div>
        </section>
    );
}
