import type { Review } from "../types";

export function average(reviews: Review[]) {
  if (reviews.length === 0) {
    return 0;
  } else {
    return reviews.reduce((s, r) => s + r.score, 0) / reviews.length;
  }
}
