export const REVIEWS_STORAGE_KEY = "whatbytes-reviews";

export type ProductReview = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
  isDemo?: boolean;
};

function createDemoReview(
  productId: string,
  index: number,
  rating: number,
  comment: string,
  createdAt: string,
): ProductReview {
  return {
    id: `demo-${productId}-${index}`,
    name: "Sample reviewer",
    rating,
    comment,
    createdAt,
    isDemo: true,
  };
}

const demoReviewsByProduct: Record<string, ProductReview[]> = {
  "running-shoes": [
    createDemoReview("running-shoes", 1, 5, "Comfortable for daily walks and light runs.", "2025-11-12T12:00:00.000Z"),
    createDemoReview("running-shoes", 2, 4, "Good cushioning and an easy fit.", "2025-10-26T12:00:00.000Z"),
  ],
  "wireless-headphones": [
    createDemoReview("wireless-headphones", 1, 5, "Clear sound and simple controls.", "2025-11-18T12:00:00.000Z"),
    createDemoReview("wireless-headphones", 2, 5, "Comfortable for a long listening session.", "2025-10-30T12:00:00.000Z"),
  ],
  backpack: [
    createDemoReview("backpack", 1, 4, "Useful pockets and room for everyday essentials.", "2025-11-20T12:00:00.000Z"),
    createDemoReview("backpack", 2, 5, "Feels sturdy and works well for commuting.", "2025-10-22T12:00:00.000Z"),
  ],
  smartwatch: [
    createDemoReview("smartwatch", 1, 5, "Easy to read and helpful for daily activity.", "2025-11-23T12:00:00.000Z"),
    createDemoReview("smartwatch", 2, 4, "Comfortable to wear throughout the day.", "2025-10-28T12:00:00.000Z"),
  ],
  sunglasses: [
    createDemoReview("sunglasses", 1, 4, "Lightweight and comfortable for everyday wear.", "2025-11-15T12:00:00.000Z"),
    createDemoReview("sunglasses", 2, 4, "A simple style that is easy to pair with outfits.", "2025-10-24T12:00:00.000Z"),
  ],
  "digital-camera": [
    createDemoReview("digital-camera", 1, 5, "Easy to use for casual photos and family trips.", "2025-11-21T12:00:00.000Z"),
    createDemoReview("digital-camera", 2, 4, "The controls are straightforward and the images look sharp.", "2025-10-19T12:00:00.000Z"),
  ],
  "t-shirt": [
    createDemoReview("t-shirt", 1, 5, "Soft fabric and a comfortable everyday fit.", "2025-11-25T12:00:00.000Z"),
    createDemoReview("t-shirt", 2, 5, "Lightweight and easy to wear.", "2025-10-31T12:00:00.000Z"),
  ],
  smartphone: [
    createDemoReview("smartphone", 1, 5, "Responsive screen and reliable for everyday tasks.", "2025-11-27T12:00:00.000Z"),
    createDemoReview("smartphone", 2, 4, "Easy to use and comfortable to hold.", "2025-10-29T12:00:00.000Z"),
  ],
  "portable-speaker": [
    createDemoReview("portable-speaker", 1, 5, "Clear sound for listening around the house.", "2025-11-29T12:00:00.000Z"),
    createDemoReview("portable-speaker", 2, 4, "Compact and easy to move from room to room.", "2025-10-25T12:00:00.000Z"),
  ],
  "ceramic-lamp": [
    createDemoReview("ceramic-lamp", 1, 5, "Looks lovely on a bedside table and gives a warm glow.", "2025-11-30T12:00:00.000Z"),
    createDemoReview("ceramic-lamp", 2, 4, "A simple design that fits nicely in the room.", "2025-10-27T12:00:00.000Z"),
  ],
};

export function getDemoReviews(productId: string) {
  return demoReviewsByProduct[productId] ?? [];
}

export function getProductReviewsStorageKey(productId: string) {
  return `${REVIEWS_STORAGE_KEY}:${productId}`;
}

export function parseProductReviews(serialized: string | null): ProductReview[] {
  if (!serialized) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(serialized);
  } catch {
    return [];
  }

  if (!Array.isArray(parsed)) return [];

  return parsed.flatMap((value): ProductReview[] => {
    if (typeof value !== "object" || value === null) return [];

    const review = value as Record<string, unknown>;
    if (
      typeof review.id !== "string" ||
      typeof review.name !== "string" ||
      typeof review.rating !== "number" ||
      !Number.isInteger(review.rating) ||
      review.rating < 1 ||
      review.rating > 5 ||
      typeof review.comment !== "string" ||
      review.comment.trim().length === 0 ||
      review.comment.length > 500 ||
      typeof review.createdAt !== "string" ||
      !Number.isFinite(Date.parse(review.createdAt))
    ) {
      return [];
    }

    return [{
      id: review.id,
      name: review.name.trim().slice(0, 40) || "Guest",
      rating: review.rating,
      comment: review.comment.trim(),
      createdAt: review.createdAt,
    }];
  });
}

export function getAverageRating(reviews: ProductReview[]) {
  if (reviews.length === 0) return 0;

  return reviews.reduce((total, review) => total + review.rating, 0) / reviews.length;
}
