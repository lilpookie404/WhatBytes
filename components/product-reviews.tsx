"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  getAverageRating,
  getProductReviewsStorageKey,
  parseProductReviews,
  type ProductReview,
} from "@/lib/reviews";

const starValues = [1, 2, 3, 4, 5];

function StarDisplay({ rating, label }: { rating: number; label: string }) {
  const fillPercentage = `${(Math.max(0, Math.min(5, rating)) / 5) * 100}%`;

  return (
    <span
      role="img"
      aria-label={label}
      className="relative inline-block whitespace-nowrap leading-none"
    >
      <span aria-hidden="true" className="text-slate-300">★★★★★</span>
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 overflow-hidden text-amber-500"
        style={{ width: fillPercentage }}
      >
        ★★★★★
      </span>
    </span>
  );
}

function createReviewId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `review-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function ProductReviews({
  productId,
  productName,
  demoReviews,
}: {
  productId: string;
  productName: string;
  demoReviews: ProductReview[];
}) {
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [rating, setRating] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const storageKey = getProductReviewsStorageKey(productId);

  useEffect(() => {
    let active = true;

    queueMicrotask(() => {
      if (!active) return;

      try {
        setReviews(parseProductReviews(window.localStorage.getItem(storageKey)));
      } catch {
        setReviews([]);
      }
      setIsLoaded(true);
    });

    return () => {
      active = false;
    };
  }, [storageKey]);

  useEffect(() => {
    if (!isLoaded) return;

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(reviews));
    } catch {
      // Reviews remain available for the current page when browser storage is unavailable.
    }
  }, [isLoaded, reviews, storageKey]);

  const displayedReviews = [...reviews, ...demoReviews];
  const averageRating = getAverageRating(displayedReviews);

  function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedComment = comment.trim();

    if (rating === null) {
      setError("Choose a star rating before submitting.");
      return;
    }

    if (!trimmedComment) {
      setError("Write a short comment before submitting.");
      return;
    }

    const review: ProductReview = {
      id: createReviewId(),
      name: name.trim().slice(0, 40) || "Guest",
      rating,
      comment: trimmedComment.slice(0, 500),
      createdAt: new Date().toISOString(),
    };

    setReviews((current) => [review, ...current]);
    setRating(null);
    setName("");
    setComment("");
    setError("");
    setStatus("Thanks for sharing your review.");
  }

  return (
    <section
      aria-labelledby="product-reviews-heading"
      className="mt-10 grid gap-8 border-t border-slate-200 pt-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]"
    >
      <div>
        <h2
          id="product-reviews-heading"
          className="text-2xl font-semibold tracking-tight text-slate-900"
        >
          Customer reviews
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
          {displayedReviews.length > 0 ? (
            <>
              <StarDisplay
                rating={averageRating}
                label={`Average rating: ${averageRating.toFixed(1)} out of 5 stars`}
              />
              <span className="font-semibold text-slate-900">
                {averageRating.toFixed(1)} out of 5
              </span>
              <span className="text-sm text-slate-600">
                ({displayedReviews.length} {displayedReviews.length === 1 ? "review" : "reviews"})
              </span>
            </>
          ) : (
            <>
              <StarDisplay rating={0} label="No ratings yet" />
              <span className="text-sm text-slate-600">No ratings yet</span>
            </>
          )}
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Sample reviews are demo content. New reviews are saved in this browser only and are not shared with other visitors.
        </p>

        {!isLoaded ? (
          <p role="status" className="mt-6 text-sm text-slate-600">
            Loading reviews…
          </p>
        ) : displayedReviews.length > 0 ? (
          <ul className="mt-6 space-y-4">
            {displayedReviews.map((review) => (
              <li
                key={review.id}
                className="rounded-lg border border-slate-200 bg-white p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <StarDisplay
                    rating={review.rating}
                    label={`${review.rating} out of 5 stars`}
                  />
                  <time
                    dateTime={review.createdAt}
                    className="text-xs text-slate-500"
                  >
                    {new Date(review.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <p className="text-sm font-semibold text-slate-900">
                    {review.name}
                  </p>
                  {review.isDemo && (
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600">
                      Demo
                    </span>
                  )}
                </div>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                  {review.comment}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 rounded-lg border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-600">
            No reviews yet for {productName}. Be the first to share your thoughts.
          </p>
        )}
      </div>

      <form
        onSubmit={submitReview}
        className="h-fit rounded-lg border border-slate-200 bg-white p-5 sm:p-6"
      >
        <h3 className="text-lg font-semibold text-slate-900">Write a review</h3>
        <fieldset className="mt-4" disabled={!isLoaded}>
          <legend className="text-sm font-medium text-slate-800">
            Your rating
          </legend>
          <div className="mt-1 flex items-center gap-1">
            {starValues.map((value) => (
              <button
                key={value}
                type="button"
                aria-label={`Rate ${value} ${value === 1 ? "star" : "stars"}`}
                aria-pressed={rating === value}
                onClick={() => {
                  setRating(value);
                  setError("");
                }}
                className={`rounded p-1 text-3xl leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${rating !== null && value <= rating ? "text-amber-500" : "text-slate-300 hover:text-amber-500"}`}
              >
                ★
              </button>
            ))}
          </div>
        </fieldset>
        <label
          htmlFor={`review-name-${productId}`}
          className="mt-4 block text-sm font-medium text-slate-800"
        >
          Name <span className="font-normal text-slate-500">(optional)</span>
        </label>
        <input
          id={`review-name-${productId}`}
          type="text"
          maxLength={40}
          value={name}
          onChange={(event) => setName(event.currentTarget.value)}
          disabled={!isLoaded}
          autoComplete="name"
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:bg-slate-50"
        />
        <label
          htmlFor={`review-comment-${productId}`}
          className="mt-4 block text-sm font-medium text-slate-800"
        >
          Your review
        </label>
        <textarea
          id={`review-comment-${productId}`}
          rows={4}
          maxLength={500}
          required
          value={comment}
          onChange={(event) => setComment(event.currentTarget.value)}
          disabled={!isLoaded}
          className="mt-1 w-full resize-y rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:bg-slate-50"
        />
        <p className="mt-1 text-right text-xs text-slate-500">
          {comment.length}/500
        </p>
        {error && (
          <p role="alert" className="mt-2 text-sm text-red-700">
            {error}
          </p>
        )}
        {status && (
          <p role="status" className="mt-2 text-sm text-green-800">
            {status}
          </p>
        )}
        <button
          type="submit"
          disabled={!isLoaded}
          className="mt-4 inline-flex w-full justify-center rounded-md bg-blue-700 px-4 py-2.5 font-medium text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-wait disabled:opacity-60 sm:w-auto"
        >
          Submit review
        </button>
      </form>
    </section>
  );
}
