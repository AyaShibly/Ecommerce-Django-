"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Textarea } from "@/components/ui";
import { useAuth } from "@/hooks";
import { routes } from "@/lib/routes";
import { reviewsService } from "@/services/reviews.service";
import type { Review } from "@/types";

type ProductReviewsProps = {
  productId: number;
  productSlug: string;
  reviews: Review[];
};

export function ProductReviews({ productId, productSlug, reviews: initialReviews }: ProductReviewsProps) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [reviews, setReviews] = useState(initialReviews);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const hasReviewed = useMemo(() => {
    if (!user) return false;
    return reviews.some((review) => review.user === user.username);
  }, [reviews, user]);

  const average = useMemo(() => {
    if (!reviews.length) return null;
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return (total / reviews.length).toFixed(1);
  }, [reviews]);

  async function submitReview() {
    if (!user) {
      router.push(`${routes.login}?next=${routes.product(productSlug)}`);
      return;
    }

    setSubmitting(true);
    setMessage("");
    try {
      const review = await reviewsService.create({
        product: productId,
        rating,
        comment,
      });
      setReviews((current) => [review, ...current]);
      setComment("");
      setRating(5);
      setMessage("Review added successfully.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not submit review.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="section-shell pb-16 sm:pb-20">
      <div className="mb-8 grid gap-6 border-b border-[#dfe5d8] pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-[#8b8173]">Customer reviews</p>
          <h2 className="mt-3 text-4xl font-light tracking-[-0.04em] text-[#6b6257] sm:text-5xl">
            Real feedback from the routine
          </h2>
          <p className="mt-4 text-base leading-8 text-[#71695f]">
            See how the product felt on different skin types, then share your own experience after trying it.
          </p>
        </div>

        <div className="border border-[#dfe5d8] bg-[#f5f7f2] px-5 py-4 text-right shadow-sm">
          <p className="text-xs uppercase tracking-[0.22em] text-[#8a9383]">Average rating</p>
          <p className="mt-2 text-3xl font-light tracking-[-0.04em] text-[#2d352b]">
            {average ?? "—"}
          </p>
          <p className="mt-1 text-sm text-[#687263]">{reviews.length} review{reviews.length === 1 ? "" : "s"}</p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="grid gap-4">
          {reviews.length ? (
            reviews.map((review) => (
              <article
                key={review.id}
                className="border border-[#dfe5d8] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#b8c2b1] hover:shadow-[var(--shadow-card)]"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-[#8a9383]">Verified customer</p>
                    <h3 className="mt-2 text-lg font-semibold text-[#2d352b]">{review.user}</h3>
                  </div>
                  <div className="text-right">
                    <div className="flex justify-end gap-1 text-[#6f7f68]">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <span key={index} className={index < review.rating ? "opacity-100" : "opacity-25"}>
                          ★
                        </span>
                      ))}
                    </div>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#8a9383]">{review.rating}/5</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-[#596754]">
                  {review.comment || "No comment provided."}
                </p>
              </article>
            ))
          ) : (
            <div className="border border-dashed border-[#d6ddd0] bg-[#f8faf6] p-8 text-center">
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#8a9383]">No reviews yet</p>
              <p className="mt-3 text-base leading-7 text-[#687263]">
                Be the first to share how this product feels in your routine.
              </p>
            </div>
          )}
        </div>

        <aside className="border border-[#dfe5d8] bg-[#f5f7f2] p-6 shadow-sm lg:sticky lg:top-28 lg:h-fit">
          <p className="text-xs uppercase tracking-[0.22em] text-[#8a9383]">Share feedback</p>
          <h3 className="mt-2 text-3xl font-light tracking-[-0.04em] text-[#2d352b]">Write a review</h3>
          <p className="mt-3 text-sm leading-7 text-[#687263]">
            Help other customers understand the texture, comfort, and visible results.
          </p>

          {loading ? (
            <div className="mt-6 border border-[#dfe5d8] bg-white px-4 py-3 text-sm text-[#687263]">
              Loading your account...
            </div>
          ) : hasReviewed ? (
            <div className="mt-6 border border-[#dfe5d8] bg-white px-4 py-3 text-sm text-[#596754]">
              You already reviewed this product.
            </div>
          ) : (
            <>
              <div className="mt-6">
                <p className="text-sm font-semibold text-[#2d352b]">Your rating</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRating(value)}
                      className={`app-btn flex h-12 min-w-12 items-center justify-center border px-3 text-sm font-semibold ${
                        rating === value
                          ? "border-[#46583f] bg-[#46583f] text-white shadow-sm"
                          : "border-[#dfe5d8] bg-white text-[#596754] hover:border-[#9fb492] hover:bg-[#eef2e8] active:border-[#46583f] active:bg-[#46583f] active:text-white"
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
                <div className="mt-3 flex gap-1 text-[#6f7f68]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span key={index} className={index < rating ? "opacity-100" : "opacity-25"}>
                      ★
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <Textarea
                  label="Your experience"
                  value={comment}
                  onChange={(event) => setComment(event.target.value)}
                  className="min-h-32 rounded-none bg-white"
                  placeholder="Tell us how the product felt, layered, and performed on your skin."
                />
              </div>

              <Button
                type="button"
                onClick={submitReview}
                disabled={submitting}
                className="mt-6 w-full rounded-none uppercase tracking-[0.18em] hover:bg-[#2d352b]"
              >
                {submitting ? "Submitting..." : user ? "Submit review" : "Login to review"}
              </Button>
            </>
          )}

          {message ? <p className="mt-4 text-sm text-[#596754]">{message}</p> : null}
        </aside>
      </div>
    </section>
  );
}
