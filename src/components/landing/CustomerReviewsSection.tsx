import {
  AlertCircle,
  ArrowUpDown,
  CheckCircle2,
  ChevronDown,
  LoaderCircle,
  MessageSquareText,
  MessageCircleReply,
  Quote,
  RotateCcw,
  Send,
  Star,
  User,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { FormEvent, KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";
import type {
  CustomerReview,
  CustomerReviewReply,
  ReviewListResponse,
  ReviewSubmissionResponse,
} from "@/features/reviews/types";
import { containsInappropriateLanguage } from "@/features/reviews/contentModeration";
import { homepageContent } from "@/i18n/homepageContent";
import { useLanguage } from "@/i18n/translations";
import { getAnonymousVisitorId } from "@/lib/anonymousVisitor";
import { getSupabaseClient, logSupabaseError } from "@/lib/supabase";
import { AuraStarfield } from "@/components/aura/AuraStarfield";
import "./customer-reviews.css";

type SortOption = "newest" | "highest" | "lowest";

const PAGE_SIZE = 6;
const MAX_COMMENT_LENGTH = 800;
const MAX_REPLY_LENGTH = 500;
const STAR_VALUES = [1, 2, 3, 4, 5] as const;

let initialReviewRequest: Promise<ReviewListResponse> | null = null;

type ReviewRow = {
  id: string;
  display_name: string | null;
  rating: number;
  comment: string;
  created_at: string;
};

type ReviewReplyRow = {
  id: string;
  review_id: string;
  display_name: string | null;
  comment: string;
  created_at: string;
};

function formatCopy(template: string, values: Record<string, string | number>) {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template,
  );
}

async function requestReviewPage(offset: number) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("SUPABASE_CONFIG_MISSING");

  const [reviewsResult, summary] = await Promise.all([
    supabase
      .from("customer_reviews")
      .select("id, display_name, rating, comment, created_at")
      .eq("is_visible", true)
      .order("created_at", { ascending: false })
      .range(offset, offset + PAGE_SIZE - 1),
    requestReviewSummary(),
  ]);

  if (reviewsResult.error) {
    logSupabaseError("customer reviews query failed", reviewsResult.error);
    throw new Error(reviewsResult.error.code || "REVIEW_LOAD_FAILED");
  }
  const reviewRows = (reviewsResult.data ?? []) as ReviewRow[];
  const repliesByReviewId = await requestReviewReplies(reviewRows.map((review) => review.id));
  const reviews = reviewRows.map((review) =>
    toCustomerReview(review, repliesByReviewId.get(review.id) ?? []),
  );

  return {
    success: true as const,
    reviews,
    ...summary,
    hasMore: offset + reviews.length < summary.totalCount,
  };
}

async function requestReviewSummary() {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("SUPABASE_CONFIG_MISSING");

  const { data, error } = await supabase.rpc("get_customer_review_summary");
  if (error) {
    logSupabaseError("customer review summary RPC failed", error);
    throw new Error(error.code || "REVIEW_SUMMARY_FAILED");
  }

  const row = (Array.isArray(data) ? data[0] : data) as {
    total_reviews?: unknown;
    average_rating?: unknown;
  } | null;
  const totalCount = Number(row?.total_reviews);
  const averageRating = Number(row?.average_rating);
  if (!Number.isSafeInteger(totalCount) || totalCount < 0 || !Number.isFinite(averageRating)) {
    throw new Error("REVIEW_SUMMARY_INVALID");
  }
  return { totalCount, averageRating };
}

function toCustomerReview(row: ReviewRow, replies: CustomerReviewReply[] = []): CustomerReview {
  return {
    id: row.id,
    displayName: row.display_name,
    rating: Number(row.rating),
    comment: row.comment,
    createdAt: row.created_at,
    replies,
  };
}

function toCustomerReviewReply(row: ReviewReplyRow): CustomerReviewReply {
  return {
    id: row.id,
    reviewId: row.review_id,
    displayName: row.display_name,
    comment: row.comment,
    createdAt: row.created_at,
  };
}

async function requestReviewReplies(reviewIds: string[]) {
  const repliesByReviewId = new Map<string, CustomerReviewReply[]>();
  if (!reviewIds.length) return repliesByReviewId;

  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("SUPABASE_CONFIG_MISSING");
  const { data, error } = await supabase
    .from("customer_review_replies")
    .select("id, review_id, display_name, comment, created_at")
    .eq("is_visible", true)
    .in("review_id", reviewIds)
    .order("created_at", { ascending: true });
  if (error) {
    logSupabaseError("customer review replies query failed", error);
    throw new Error(error.code || "REVIEW_REPLIES_LOAD_FAILED");
  }

  for (const row of (data ?? []) as ReviewReplyRow[]) {
    const reply = toCustomerReviewReply(row);
    const replies = repliesByReviewId.get(reply.reviewId) ?? [];
    replies.push(reply);
    repliesByReviewId.set(reply.reviewId, replies);
  }
  return repliesByReviewId;
}

async function submitCustomerReview(input: {
  displayName: string | null;
  rating: number;
  comment: string;
  visitorId: string;
}): Promise<ReviewSubmissionResponse> {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("SUPABASE_CONFIG_MISSING");

  const { data, error } = await supabase.rpc("submit_customer_review", {
    p_display_name: input.displayName,
    p_rating: input.rating,
    p_comment: input.comment,
    p_visitor_id: input.visitorId,
  });
  if (error) {
    logSupabaseError("customer review submission RPC failed", error);
    const message = `${error.code ?? ""} ${error.message ?? ""}`.toLowerCase();
    if (message.includes("review_rate_limited")) throw new Error("REVIEW_RATE_LIMITED");
    if (message.includes("review_duplicate")) throw new Error("REVIEW_DUPLICATE");
    throw new Error(error.code || "REVIEW_SUBMIT_FAILED");
  }

  const row = (Array.isArray(data) ? data[0] : data) as ReviewRow | null;
  if (!row) throw new Error("REVIEW_RESPONSE_INVALID");
  const summary = await requestReviewSummary();
  return { success: true as const, review: toCustomerReview(row), ...summary };
}

async function submitCustomerReviewReply(input: {
  reviewId: string;
  displayName: string | null;
  comment: string;
  visitorId: string;
}) {
  const supabase = getSupabaseClient();
  if (!supabase) throw new Error("SUPABASE_CONFIG_MISSING");
  const { data, error } = await supabase.rpc("submit_customer_review_reply", {
    p_review_id: input.reviewId,
    p_display_name: input.displayName,
    p_comment: input.comment,
    p_visitor_id: input.visitorId,
  });
  if (error) {
    logSupabaseError("customer review reply RPC failed", error);
    const message = `${error.code ?? ""} ${error.message ?? ""}`.toLowerCase();
    if (message.includes("review_reply_rate_limited")) throw new Error("REVIEW_REPLY_RATE_LIMITED");
    if (message.includes("review_reply_duplicate")) throw new Error("REVIEW_REPLY_DUPLICATE");
    if (message.includes("review_text_inappropriate")) throw new Error("REVIEW_TEXT_INAPPROPRIATE");
    throw new Error(error.code || "REVIEW_REPLY_SUBMIT_FAILED");
  }
  const row = (Array.isArray(data) ? data[0] : data) as ReviewReplyRow | null;
  if (!row) throw new Error("REVIEW_REPLY_RESPONSE_INVALID");
  return toCustomerReviewReply(row);
}

function requestInitialReviews(force = false) {
  if (force) initialReviewRequest = null;
  initialReviewRequest ??= requestReviewPage(0);
  return initialReviewRequest!;
}

export function CustomerReviewsSection() {
  const { language, dir } = useLanguage();
  const copy = homepageContent[language].reviews;
  const reduceMotion = useReducedMotion();
  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [rating, setRating] = useState(0);
  const [previewRating, setPreviewRating] = useState(0);
  const [comment, setComment] = useState("");
  const [website, setWebsite] = useState("");
  const [nameError, setNameError] = useState("");
  const [ratingError, setRatingError] = useState("");
  const [commentError, setCommentError] = useState("");
  const [submissionState, setSubmissionState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submissionMessage, setSubmissionMessage] = useState("");
  const lastSubmission = useRef<{ fingerprint: string; timestamp: number } | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [starFilter, setStarFilter] = useState<number | null>(null);

  const starCounts = reviews.reduce<Record<number, number>>((acc, rev) => {
    acc[rev.rating] = (acc[rev.rating] || 0) + 1;
    return acc;
  }, {});

  const filteredReviews = reviews.filter((review) =>
    starFilter === null ? true : review.rating === starFilter,
  );

  const sortedAndFilteredReviews = [...filteredReviews].sort((a, b) => {
    if (sortBy === "highest") {
      if (b.rating !== a.rating) return b.rating - a.rating;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    if (sortBy === "lowest") {
      if (a.rating !== b.rating) return a.rating - b.rating;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const locale = language === "ar" ? "ar-JO" : language === "es" ? "es-ES" : "en-JO";
  const numberFormatter = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });

  const loadInitial = useCallback((force = false) => {
    setLoading(true);
    setLoadError(false);
    void requestInitialReviews(force)
      .then((payload) => {
        setReviews(payload.reviews);
        setTotalCount(payload.totalCount);
        setAverageRating(payload.averageRating);
        setHasMore(payload.hasMore);
        setLoadError(false);
      })
      .catch((error) => {
        if (import.meta.env.DEV) {
          console.error("[customer-reviews] loading failed", {
            code: error instanceof Error ? error.message : "REVIEW_LOAD_FAILED",
          });
        }
        setLoadError(true);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadInitial();
  }, [loadInitial]);

  const resetFeedback = () => {
    if (submissionState !== "submitting") {
      setSubmissionState("idle");
      setSubmissionMessage("");
    }
  };

  const selectRating = (value: number) => {
    setRating(value);
    setRatingError("");
    resetFeedback();
  };

  const handleRatingKeyDown = (event: KeyboardEvent<HTMLInputElement>, value: number) => {
    if (event.key === "Enter") {
      event.preventDefault();
      selectRating(value);
    }
  };

  const loadMore = async () => {
    if (loadingMore) return;
    setLoadingMore(true);
    setLoadError(false);
    try {
      const payload = await requestReviewPage(reviews.length);
      setReviews((current) => {
        const ids = new Set(current.map((review) => review.id));
        return [...current, ...payload.reviews.filter((review) => !ids.has(review.id))];
      });
      setTotalCount(payload.totalCount);
      setAverageRating(payload.averageRating);
      setHasMore(payload.hasMore);
    } catch {
      if (import.meta.env.DEV) console.error("[customer-reviews] load more failed");
      setLoadError(true);
    } finally {
      setLoadingMore(false);
    }
  };

  const submitReview = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submissionState === "submitting") return;

    const cleanComment = comment.trim();
    const cleanDisplayName = displayName.trim();
    let invalid = false;
    if (rating < 1 || rating > 5) {
      setRatingError(copy.ratingRequired);
      invalid = true;
    }
    if (cleanComment.length < 5) {
      setCommentError(copy.commentRequired);
      invalid = true;
    } else if (cleanComment.length > MAX_COMMENT_LENGTH) {
      setCommentError(formatCopy(copy.commentTooLong, { max: MAX_COMMENT_LENGTH }));
      invalid = true;
    }
    if (containsInappropriateLanguage(cleanDisplayName)) {
      setNameError(copy.inappropriateLanguage);
      invalid = true;
    }
    if (containsInappropriateLanguage(cleanComment)) {
      setCommentError(copy.inappropriateLanguage);
      invalid = true;
    }
    if (invalid) return;

    if (website.trim()) {
      setSubmissionState("error");
      setSubmissionMessage(copy.submitError);
      return;
    }

    const fingerprint = `${rating}:${cleanComment.toLocaleLowerCase()}`;
    if (
      lastSubmission.current?.fingerprint === fingerprint &&
      Date.now() - lastSubmission.current.timestamp < 10_000
    ) {
      setSubmissionState("error");
      setSubmissionMessage(copy.duplicate);
      return;
    }

    setSubmissionState("submitting");
    setSubmissionMessage("");
    try {
      const payload = await submitCustomerReview({
        visitorId: getAnonymousVisitorId(),
        displayName: cleanDisplayName || null,
        rating,
        comment: cleanComment,
      });

      lastSubmission.current = { fingerprint, timestamp: Date.now() };
      setReviews((current) => [
        payload.review,
        ...current.filter((review) => review.id !== payload.review.id),
      ]);
      setTotalCount(payload.totalCount);
      setAverageRating(payload.averageRating);
      setHasMore(payload.totalCount > reviews.length + 1);
      setDisplayName("");
      setRating(0);
      setPreviewRating(0);
      setComment("");
      setWebsite("");
      setSubmissionState("success");
      setSubmissionMessage(copy.success);
    } catch (error) {
      const code = error instanceof Error ? error.message : "REVIEW_SUBMIT_FAILED";
      if (import.meta.env.DEV) console.error("[customer-reviews] submission failed", { code });
      setSubmissionState("error");
      setSubmissionMessage(
        code === "REVIEW_RATE_LIMITED"
          ? copy.rateLimited
          : code === "REVIEW_DUPLICATE"
            ? copy.duplicate
            : code === "REVIEW_TEXT_INAPPROPRIATE"
              ? copy.inappropriateLanguage
              : copy.submitError,
      );
    }
  };

  const activeRating = previewRating || rating;
  // Until someone has left a review there is nothing to list: show only the form.
  const hasPublicReviews = totalCount > 0 && reviews.length > 0;
  const showList = loading || reviews.length > 0;
  const summaryLabel = totalCount
    ? formatCopy(copy.reviewCount, { count: new Intl.NumberFormat(locale).format(totalCount) })
    : copy.noRatings;

  return (
    <section className="customer-reviews-section aura-reviews aura-surface" dir={dir}>
      <AuraStarfield density={0.6} />

      <div className="homepage-container customer-reviews-container">
        <motion.header
          className="customer-reviews-intro"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: reduceMotion ? 0 : 0.42, ease: "easeOut" }}
        >
          <div className="section-eyebrow">{copy.eyebrow}</div>
          <h2>{copy.title}</h2>
          <p>{copy.body}</p>
          {hasPublicReviews ? (
            <div className="customer-reviews-summary" aria-live="polite">
              <span className="customer-reviews-summary-icon" aria-hidden="true">
                <Star />
              </span>
              <span>
                <small>{copy.averageRating}</small>
                <strong>
                  {totalCount
                    ? formatCopy(copy.outOfFive, {
                        rating: numberFormatter.format(averageRating),
                      })
                    : copy.noRatings}
                </strong>
              </span>
              <span className="customer-reviews-summary-count">{summaryLabel}</span>
            </div>
          ) : null}
        </motion.header>

        <motion.div
          className="customer-reviews-workspace"
          data-form-only={showList ? undefined : ""}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: reduceMotion ? 0 : 0.46, delay: reduceMotion ? 0 : 0.05 }}
        >
          <form className="customer-review-form aura-glass" onSubmit={submitReview} noValidate>
            <div className="customer-review-panel-heading">
              <span className="customer-review-panel-icon" aria-hidden="true">
                <MessageSquareText />
              </span>
              <span>
                <h3>{copy.formTitle}</h3>
                <p>{copy.formIntro}</p>
              </span>
            </div>

            <div className="customer-review-field">
              <label htmlFor="customer-review-name">
                {copy.nameLabel} <small>{copy.optional}</small>
              </label>
              <input
                id="customer-review-name"
                value={displayName}
                maxLength={80}
                autoComplete="name"
                placeholder={copy.namePlaceholder}
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? "customer-review-name-error" : undefined}
                onChange={(event) => {
                  setDisplayName(event.target.value);
                  setNameError(
                    containsInappropriateLanguage(event.target.value)
                      ? copy.inappropriateLanguage
                      : "",
                  );
                  resetFeedback();
                }}
              />
              {nameError ? (
                <p
                  id="customer-review-name-error"
                  className="customer-review-field-error"
                  role="alert"
                >
                  <AlertCircle aria-hidden="true" /> {nameError}
                </p>
              ) : null}
            </div>

            <fieldset className="customer-review-rating-field">
              <legend>{copy.ratingLabel}</legend>
              <div
                className="customer-review-star-input"
                onPointerLeave={() => setPreviewRating(0)}
              >
                {STAR_VALUES.map((value) => (
                  <label
                    key={value}
                    htmlFor={`customer-review-rating-${value}`}
                    data-active={value <= activeRating}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setPreviewRating(value);
                    }}
                  >
                    <input
                      id={`customer-review-rating-${value}`}
                      type="radio"
                      name="customer-review-rating"
                      value={value}
                      checked={rating === value}
                      aria-label={formatCopy(copy.starLabel, { rating: value })}
                      aria-invalid={Boolean(ratingError)}
                      onChange={() => selectRating(value)}
                      onKeyDown={(event) => handleRatingKeyDown(event, value)}
                    />
                    <Star aria-hidden="true" />
                  </label>
                ))}
                <span className="customer-review-rating-value" aria-live="polite">
                  {rating ? formatCopy(copy.ratingSelected, { rating }) : ""}
                </span>
              </div>
              {ratingError ? (
                <p className="customer-review-field-error" role="alert">
                  <AlertCircle aria-hidden="true" /> {ratingError}
                </p>
              ) : null}
            </fieldset>

            <div className="customer-review-field">
              <label htmlFor="customer-review-comment">{copy.commentLabel}</label>
              <textarea
                id="customer-review-comment"
                rows={5}
                required
                minLength={5}
                maxLength={MAX_COMMENT_LENGTH}
                value={comment}
                placeholder={copy.commentPlaceholder}
                aria-invalid={Boolean(commentError)}
                aria-describedby="customer-review-comment-counter"
                onChange={(event) => {
                  setComment(event.target.value);
                  setCommentError(
                    containsInappropriateLanguage(event.target.value)
                      ? copy.inappropriateLanguage
                      : "",
                  );
                  resetFeedback();
                }}
              />
              <span
                id="customer-review-comment-counter"
                className="customer-review-character-count"
                data-near-limit={comment.length >= MAX_COMMENT_LENGTH * 0.9}
              >
                {formatCopy(copy.characterCounter, {
                  count: comment.length,
                  max: MAX_COMMENT_LENGTH,
                })}
              </span>
              {commentError ? (
                <p className="customer-review-field-error" role="alert">
                  <AlertCircle aria-hidden="true" /> {commentError}
                </p>
              ) : null}
            </div>

            <div className="customer-review-honeypot" aria-hidden="true">
              <label htmlFor="customer-review-website">Website</label>
              <input
                id="customer-review-website"
                value={website}
                tabIndex={-1}
                autoComplete="off"
                onChange={(event) => setWebsite(event.target.value)}
              />
            </div>

            <button
              type="submit"
              className="customer-review-submit"
              disabled={submissionState === "submitting"}
            >
              {submissionState === "submitting" ? (
                <LoaderCircle className="customer-review-spinner" aria-hidden="true" />
              ) : (
                <Send aria-hidden="true" />
              )}
              {submissionState === "submitting" ? copy.submitting : copy.submit}
            </button>

            <div
              className="customer-review-submission-message"
              data-state={submissionState}
              role={submissionState === "error" ? "alert" : "status"}
              aria-live="polite"
            >
              {submissionMessage ? (
                <>
                  {submissionState === "success" ? (
                    <CheckCircle2 aria-hidden="true" />
                  ) : submissionState === "error" ? (
                    <AlertCircle aria-hidden="true" />
                  ) : null}
                  <span>{submissionMessage}</span>
                </>
              ) : null}
            </div>
          </form>

          {showList ? (
            <section
              className="customer-review-list-panel aura-glass"
              aria-labelledby="customer-reviews-list-title"
            >
              <div className="customer-review-list-header">
                <div className="customer-review-list-heading">
                  <span>
                    <small>{summaryLabel}</small>
                    <h3 id="customer-reviews-list-title">{copy.newest}</h3>
                  </span>
                  <Quote aria-hidden="true" />
                </div>

                {reviews.length > 0 ? (
                  <div className="customer-review-toolbar">
                    <div
                      className="customer-review-filters"
                      role="group"
                      aria-label="Filter reviews by rating"
                    >
                      <button
                        type="button"
                        className={`customer-review-chip ${starFilter === null ? "is-active" : ""}`}
                        onClick={() => setStarFilter(null)}
                      >
                        <span>{copy.filterAll}</span>
                        <span className="customer-review-chip-count">{reviews.length}</span>
                      </button>
                      {STAR_VALUES.slice()
                        .reverse()
                        .map((value) => {
                          const count = starCounts[value] || 0;
                          if (count === 0 && starFilter !== value) return null;
                          return (
                            <button
                              key={value}
                              type="button"
                              className={`customer-review-chip ${starFilter === value ? "is-active" : ""}`}
                              onClick={() => setStarFilter(starFilter === value ? null : value)}
                            >
                              <span className="customer-review-chip-stars">{value}★</span>
                              <span className="customer-review-chip-count">{count}</span>
                            </button>
                          );
                        })}
                    </div>

                    <div className="customer-review-sort">
                      <label
                        htmlFor="customer-review-sort-select"
                        className="customer-review-sort-label"
                      >
                        <ArrowUpDown className="customer-review-sort-icon" aria-hidden="true" />
                        <span>{copy.sortBy}</span>
                      </label>
                      <div className="customer-review-sort-select-wrapper">
                        <select
                          id="customer-review-sort-select"
                          className="customer-review-sort-select"
                          value={sortBy}
                          onChange={(event) => setSortBy(event.target.value as SortOption)}
                        >
                          <option value="newest">{copy.sortNewest}</option>
                          <option value="highest">{copy.sortHighest}</option>
                          <option value="lowest">{copy.sortLowest}</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="customer-review-cards-scroll" data-lenis-prevent="">
                {loading ? <ReviewSkeleton /> : null}
                {!loading && loadError && reviews.length === 0 ? (
                  <div className="customer-review-state" role="alert">
                    <AlertCircle aria-hidden="true" />
                    <p>{copy.databaseError}</p>
                    <button type="button" onClick={() => loadInitial(true)}>
                      <RotateCcw aria-hidden="true" /> {copy.retry}
                    </button>
                  </div>
                ) : null}
                {!loading && !loadError && reviews.length === 0 ? (
                  <div className="customer-review-state customer-review-empty-state">
                    <MessageSquareText aria-hidden="true" />
                    <h4>{copy.emptyTitle}</h4>
                    <p>{copy.emptyBody}</p>
                  </div>
                ) : null}

                {!loading && reviews.length > 0 && sortedAndFilteredReviews.length === 0 ? (
                  <div className="customer-review-filter-empty" role="status">
                    <p>{copy.noFilteredReviews}</p>
                    <button
                      type="button"
                      className="customer-review-reset-filter"
                      onClick={() => setStarFilter(null)}
                    >
                      {copy.filterAll}
                    </button>
                  </div>
                ) : null}

                {sortedAndFilteredReviews.length > 0 ? (
                  <div className="customer-review-cards">
                    {sortedAndFilteredReviews.map((review) => (
                      <ReviewCard
                        key={review.id}
                        review={review}
                        anonymous={copy.anonymous}
                        outOfFive={copy.outOfFive}
                        locale={locale}
                        copy={copy}
                        onReplySubmitted={(reply) => {
                          setReviews((current) =>
                            current.map((currentReview) =>
                              currentReview.id === reply.reviewId
                                ? { ...currentReview, replies: [...currentReview.replies, reply] }
                                : currentReview,
                            ),
                          );
                        }}
                      />
                    ))}
                  </div>
                ) : null}

                {loadError && reviews.length > 0 ? (
                  <p className="customer-review-inline-error" role="alert">
                    <AlertCircle aria-hidden="true" /> {copy.databaseError}
                  </p>
                ) : null}

                {hasMore ? (
                  <button
                    type="button"
                    className="customer-review-load-more"
                    disabled={loadingMore}
                    onClick={loadMore}
                  >
                    {loadingMore ? (
                      <LoaderCircle className="customer-review-spinner" aria-hidden="true" />
                    ) : null}
                    {loadingMore ? copy.loadingMore : copy.loadMore}
                  </button>
                ) : null}
              </div>
            </section>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}

function ReviewCard({
  review,
  anonymous,
  outOfFive,
  locale,
  copy,
  onReplySubmitted,
}: {
  review: CustomerReview;
  anonymous: string;
  outOfFive: string;
  locale: string;
  copy: (typeof homepageContent)["en"]["reviews"];
  onReplySubmitted: (reply: CustomerReviewReply) => void;
}) {
  const [showReplies, setShowReplies] = useState(false);
  const ratingLabel = formatCopy(outOfFive, { rating: review.rating || 5 });
  const authorName = (review.displayName || anonymous || "Anonymous").trim();
  const initial = authorName ? authorName.charAt(0).toUpperCase() : "";
  const replyList = Array.isArray(review.replies) ? review.replies : [];

  return (
    <article className="customer-review-card">
      <div className="customer-review-card-topline">
        <div className="customer-review-card-author-wrapper">
          <div className="customer-review-card-avatar" aria-hidden="true">
            {initial ? <span>{initial}</span> : <User />}
          </div>
          <div className="customer-review-card-meta">
            <strong className="customer-review-card-name">{authorName}</strong>
            <time dateTime={review.createdAt} className="customer-review-card-date">
              {new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(
                new Date(review.createdAt),
              )}
            </time>
          </div>
        </div>

        <div className="customer-review-card-rating" aria-label={ratingLabel}>
          <div className="customer-review-card-stars" aria-hidden="true">
            {STAR_VALUES.map((value) => (
              <Star key={value} data-filled={value <= review.rating} />
            ))}
          </div>
          <span className="customer-review-card-rating-num">
            {Number(review.rating || 5).toFixed(1)}
          </span>
        </div>
      </div>

      <div className="customer-review-card-body">
        <p>{review.comment}</p>
      </div>

      <div className="customer-review-replies" aria-label={copy.replies}>
        <div className="customer-review-replies-actions">
          {replyList.length > 0 ? (
            <button
              type="button"
              className="customer-review-replies-toggle"
              onClick={() => setShowReplies((prev) => !prev)}
              aria-expanded={showReplies}
            >
              <MessageCircleReply aria-hidden="true" />
              <span>
                {showReplies
                  ? copy.hideReplies
                  : formatCopy(copy.showReplies, { count: replyList.length })}
              </span>
              <ChevronDown
                className={`customer-review-replies-chevron ${showReplies ? "is-open" : ""}`}
                aria-hidden="true"
              />
            </button>
          ) : null}

          <ReplyComposer
            reviewId={review.id}
            copy={copy}
            onReplySubmitted={(reply) => {
              onReplySubmitted(reply);
              setShowReplies(true);
            }}
          />
        </div>

        {showReplies && replyList.length > 0 ? (
          <div className="customer-review-replies-thread">
            {replyList.map((reply) => {
              const isTeam =
                reply.displayName?.toLowerCase().includes("founder") ||
                reply.displayName?.toLowerCase().includes("nextaura") ||
                reply.displayName?.includes("مؤسس");
              return (
                <article
                  key={reply.id}
                  className={`customer-review-reply ${isTeam ? "is-team" : ""}`}
                >
                  <div className="customer-review-reply-topline">
                    <div className="customer-review-reply-author">
                      <strong>{reply.displayName || anonymous}</strong>
                      {isTeam ? <span className="customer-review-reply-badge">Founder</span> : null}
                    </div>
                    <time dateTime={reply.createdAt}>
                      {new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(
                        new Date(reply.createdAt),
                      )}
                    </time>
                  </div>
                  <p>{reply.comment}</p>
                </article>
              );
            })}
          </div>
        ) : null}
      </div>
    </article>
  );
}

function ReplyComposer({
  reviewId,
  copy,
  onReplySubmitted,
}: {
  reviewId: string;
  copy: (typeof homepageContent)["en"]["reviews"];
  onReplySubmitted: (reply: CustomerReviewReply) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submitReply = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const cleanName = displayName.trim();
    const cleanComment = comment.trim();
    if (cleanComment.length < 2) {
      setError(copy.replyRequired);
      return;
    }
    if (cleanComment.length > MAX_REPLY_LENGTH) {
      setError(formatCopy(copy.replyTooLong, { max: MAX_REPLY_LENGTH }));
      return;
    }
    if (containsInappropriateLanguage(cleanName) || containsInappropriateLanguage(cleanComment)) {
      setError(copy.inappropriateLanguage);
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const reply = await submitCustomerReviewReply({
        reviewId,
        displayName: cleanName || null,
        comment: cleanComment,
        visitorId: getAnonymousVisitorId(),
      });
      onReplySubmitted(reply);
      setDisplayName("");
      setComment("");
      setExpanded(false);
    } catch (submissionError) {
      const code =
        submissionError instanceof Error ? submissionError.message : "REVIEW_REPLY_SUBMIT_FAILED";
      setError(
        code === "REVIEW_REPLY_RATE_LIMITED"
          ? copy.replyRateLimited
          : code === "REVIEW_REPLY_DUPLICATE"
            ? copy.replyDuplicate
            : code === "REVIEW_TEXT_INAPPROPRIATE"
              ? copy.inappropriateLanguage
              : copy.replyError,
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!expanded) {
    return (
      <button
        className="customer-review-reply-toggle"
        type="button"
        onClick={() => setExpanded(true)}
      >
        <MessageCircleReply aria-hidden="true" /> {copy.reply}
      </button>
    );
  }

  return (
    <form className="customer-review-reply-form" onSubmit={submitReply} noValidate>
      <label htmlFor={`customer-review-reply-name-${reviewId}`}>
        {copy.nameLabel} <small>{copy.optional}</small>
      </label>
      <input
        id={`customer-review-reply-name-${reviewId}`}
        value={displayName}
        maxLength={80}
        placeholder={copy.replyNamePlaceholder}
        onChange={(event) => {
          setDisplayName(event.target.value);
          setError(
            containsInappropriateLanguage(event.target.value) ? copy.inappropriateLanguage : "",
          );
        }}
      />
      <label htmlFor={`customer-review-reply-${reviewId}`}>{copy.replyToReview}</label>
      <textarea
        id={`customer-review-reply-${reviewId}`}
        rows={3}
        value={comment}
        maxLength={MAX_REPLY_LENGTH}
        placeholder={copy.replyPlaceholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `customer-review-reply-error-${reviewId}` : undefined}
        onChange={(event) => {
          setComment(event.target.value);
          setError(
            containsInappropriateLanguage(event.target.value) ? copy.inappropriateLanguage : "",
          );
        }}
      />
      {error ? (
        <p
          id={`customer-review-reply-error-${reviewId}`}
          className="customer-review-field-error"
          role="alert"
        >
          <AlertCircle aria-hidden="true" /> {error}
        </p>
      ) : null}
      <div className="customer-review-reply-actions">
        <button type="button" onClick={() => setExpanded(false)}>
          {copy.cancel}
        </button>
        <button type="submit" disabled={submitting}>
          {submitting ? (
            <LoaderCircle className="customer-review-spinner" aria-hidden="true" />
          ) : (
            <Send aria-hidden="true" />
          )}
          {submitting ? copy.submittingReply : copy.submitReply}
        </button>
      </div>
    </form>
  );
}

function ReviewSkeleton() {
  return (
    <div className="customer-review-skeletons" aria-hidden="true">
      {[0, 1, 2].map((value) => (
        <div key={value} className="customer-review-skeleton">
          <span />
          <span />
          <span />
        </div>
      ))}
    </div>
  );
}
