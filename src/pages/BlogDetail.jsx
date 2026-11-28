

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiHeart } from "react-icons/fi";
import api from "../api/axios";
import { getVisitorId } from "../utils/visitor";


export default function BlogDetail() {
    const { id } = useParams();
    const queryClient = useQueryClient();
    const [liked, setLiked] = useState(false);
    const [likeMessage, setLikeMessage] = useState("");

    const likeMutation = useMutation({
        mutationFn: async () => {
            const response = await api.post(
                `/posts/${id}/like/`,
                {},
                {
                    headers: {
                        "X-Visitor-Id": getVisitorId(),
                    },
                },
            );

            return response.data;
        },
        onSuccess: (data) => {
            setLiked(data.liked);
            setLikeMessage(data.detail);
            queryClient.invalidateQueries({ queryKey: ["posts"] });
        },

        onError: (error) => {
            console.error("Like request failed:", error);
            console.error("API response:", error.response?.data);

            setLikeMessage(
                error.response?.data?.detail ||
                error.message ||
                "Unable to update your like. Please try again.",
            );
        },
    });

    const {
        data: post,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["post", id],
        queryFn: async () => {
            const response = await api.get(`/posts/${id}/`);
            return response.data;
        },
        enabled: Boolean(id),
    });

    const tagsQuery = useQuery({
        queryKey: ["tags"],
        queryFn: async () => {
            const response = await api.get("/tags/");
            const data = response.data;

            return Array.isArray(data) ? data : data.results ?? [];
        },
    });

    const postTags = (post?.tags ?? [])
        .map((tagId) => {
            return tagsQuery.data?.find(
                (tag) => String(tag.id) === String(tagId),
            );
        })
        .filter(Boolean);

    const [commentForm, setCommentForm] = useState({
        name: "",
        email: "",
        website: "",
        content: "",
    });

    const [commentMessage, setCommentMessage] = useState("");

    const commentsQuery = useQuery({
        queryKey: ["comments", id],
        queryFn: async () => {
            const response = await api.get("/comments/");
            const data = response.data;
            const items = Array.isArray(data) ? data : data.results ?? [];

            return items.filter(
                (comment) => String(comment.post) === String(id),
            );
        },
        enabled: Boolean(id),
    });

    const commentMutation = useMutation({
        mutationFn: async (formData) => {
            const response = await api.post("/comments/", {
                ...formData,
                post: Number(id),
            });
            return response.data;
        },
        onSuccess: () => {
            setCommentMessage(
                "Thank you! Your comment has been submitted for moderation.",
            );
            setCommentForm({
                name: "",
                email: "",
                website: "",
                content: "",
            });
            queryClient.invalidateQueries({
                queryKey: ["comments", id],
            });
        },
        onError: (error) => {
            const data = error.response?.data;
            const message =
                typeof data === "string"
                    ? data
                    : data
                        ? Object.entries(data)
                            .map(([field, errors]) =>
                                `${field}: ${Array.isArray(errors) ? errors.join(", ") : errors}`,
                            )
                            .join(" ")
                        : error.message;

            setCommentMessage(
                `Unable to submit your comment. ${message || "Please try again."}`,
            );
        },
    });

    if (isLoading) {
        return (
            <main className="mx-auto max-w-3xl px-5 py-20">
                Loading article...
            </main>
        );
    }

    if (isError || !post) {
        return (
            <main className="mx-auto max-w-3xl px-5 py-20">
                <p className="text-red-600">
                    Unable to load this article.
                </p>
                <Link
                    to="/"
                    className="mt-4 inline-block text-indigo-600"
                >
                    Return to portfolio
                </Link>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-slate-50 px-5 py-12">
            <article className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-sm sm:p-10">
                <Link
                    to="/"
                    className="mb-8 inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800"
                >
                    <FiArrowLeft />
                    Back to portfolio
                </Link>

                {post.cover_image && (
                    <img
                        src={post.cover_image}
                        alt={post.title}
                        className="mb-8 h-auto w-full rounded-2xl object-cover shadow-sm"
                    />
                )}

                <p className="text-sm font-semibold text-indigo-600">
                    {post.category?.name || post.category_name || "Article"}
                </p>

                <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                    {post.title}
                </h1>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">
                    {post.published_at && (
                        <span>
                            {new Date(post.published_at).toLocaleDateString(
                                undefined,
                                {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                },
                            )}
                        </span>
                    )}

                    {post.reading_time && (
                        <>
                            <span>•</span>
                            <span>{post.reading_time} min read</span>
                        </>
                    )}
                </div>

                {postTags.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                        {postTags.map((tag) => (
                            <span
                                key={tag.id}
                                className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700"
                            >
                                #{tag.name}
                            </span>
                        ))}
                    </div>
                )}

                {post.excerpt && (
                    <p className="mt-6 text-lg leading-8 text-slate-600">
                        {post.excerpt}
                    </p>
                )}

                <div className="mt-8 whitespace-pre-wrap break-words leading-8 text-slate-700">
                    {post.content || post.body || "No article content available."}
                </div>

                <div className="mt-10 border-t border-slate-200 pt-6">
                    <button
                        type="button"
                        onClick={() => {
                            setLikeMessage("");
                            likeMutation.mutate();
                        }}
                        disabled={likeMutation.isPending}
                        aria-pressed={liked}
                        className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${liked
                            ? "bg-rose-100 text-rose-700"
                            : "bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-700"
                            }`}
                    >
                        <FiHeart className={liked ? "fill-current" : ""} />
                        {likeMutation.isPending
                            ? "Updating..."
                            : liked
                                ? "Unlike"
                                : "Like this article"}
                    </button>

                    {likeMessage && (
                        <p className="mt-3 text-sm text-slate-600" role="status">
                            {likeMessage}
                        </p>
                    )}
                </div>

                <section className="mt-12 border-t border-slate-200 pt-8">
                    <h2 className="text-2xl font-bold text-slate-900">
                        Comments
                    </h2>

                    {commentsQuery.isLoading ? (
                        <p className="mt-4 text-slate-500">Loading comments...</p>
                    ) : commentsQuery.isError ? (
                        <p className="mt-4 text-red-600">
                            Unable to load comments.
                        </p>
                    ) : commentsQuery.data.length === 0 ? (
                        <p className="mt-4 text-slate-500">
                            No approved comments yet. Be the first to comment!
                        </p>
                    ) : (
                        <div className="mt-6 space-y-5">
                            {commentsQuery.data.map((comment) => (
                                <div
                                    key={comment.id}
                                    className="rounded-xl bg-slate-50 p-5"
                                >
                                    <p className="font-semibold text-slate-900">
                                        {comment.name}
                                    </p>

                                    <p className="mt-1 text-xs text-slate-500">
                                        {new Date(comment.created_at).toLocaleDateString(
                                            undefined,
                                            {
                                                year: "numeric",
                                                month: "short",
                                                day: "numeric",
                                            },
                                        )}
                                    </p>

                                    <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-700">
                                        {comment.content}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="mt-10">
                        <h3 className="text-xl font-bold text-slate-900">
                            Leave a comment
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                            Your comment will appear after approval.
                        </p>

                        <form
                            className="mt-5 space-y-4"
                            onSubmit={(event) => {
                                event.preventDefault();
                                setCommentMessage("");
                                commentMutation.mutate(commentForm);
                            }}
                        >
                            <div>
                                <label
                                    htmlFor="comment-name"
                                    className="mb-1 block text-sm font-medium"
                                >
                                    Name *
                                </label>
                                <input
                                    id="comment-name"
                                    required
                                    maxLength={100}
                                    value={commentForm.name}
                                    onChange={(event) =>
                                        setCommentForm({
                                            ...commentForm,
                                            name: event.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
                                    placeholder="Your name"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="comment-email"
                                    className="mb-1 block text-sm font-medium"
                                >
                                    Email *
                                </label>
                                <input
                                    id="comment-email"
                                    type="email"
                                    required
                                    value={commentForm.email}
                                    onChange={(event) =>
                                        setCommentForm({
                                            ...commentForm,
                                            email: event.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
                                    placeholder="you@example.com"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="comment-website"
                                    className="mb-1 block text-sm font-medium"
                                >
                                    Website (optional)
                                </label>
                                <input
                                    id="comment-website"
                                    type="url"
                                    value={commentForm.website}
                                    onChange={(event) =>
                                        setCommentForm({
                                            ...commentForm,
                                            website: event.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
                                    placeholder="https://example.com"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="comment-content"
                                    className="mb-1 block text-sm font-medium"
                                >
                                    Comment *
                                </label>
                                <textarea
                                    id="comment-content"
                                    required
                                    maxLength={5000}
                                    rows={5}
                                    value={commentForm.content}
                                    onChange={(event) =>
                                        setCommentForm({
                                            ...commentForm,
                                            content: event.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
                                    placeholder="Share your thoughts..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={commentMutation.isPending}
                                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
                            >
                                {commentMutation.isPending
                                    ? "Submitting..."
                                    : "Submit comment"}
                            </button>

                            {commentMessage && (
                                <p
                                    role="status"
                                    className={
                                        commentMutation.isError
                                            ? "text-sm text-red-600"
                                            : "text-sm text-green-700"
                                    }
                                >
                                    {commentMessage}
                                </p>
                            )}
                        </form>
                    </div>
                </section>


            </article>
        </main>
    );
}
