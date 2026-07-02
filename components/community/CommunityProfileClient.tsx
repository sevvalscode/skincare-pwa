"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import GlassCard from "@/components/ui/GlassCard";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import ProductVisual from "@/components/ui/ProductVisual";
import SectionHeader from "@/components/ui/SectionHeader";
import StatusBadge from "@/components/ui/StatusBadge";
import { communityPosts, products, routines } from "@/lib/mock-data";
import type { CommunityUser } from "@/lib/types";

export default function CommunityProfileClient({
  user,
}: {
  user: CommunityUser;
}) {
  const [following, setFollowing] = useState(false);
  const [liked, setLiked] = useState<string[]>([]);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<string[]>([]);

  const posts = communityPosts.filter((post) => post.username === user.username);
  const sharedProducts = products.filter((product) =>
    user.sharedProducts.includes(product.slug),
  );
  const commonProducts = products.filter((product) =>
    ["gentle-milk-cleanser", "cloud-cream-moisturizer"].includes(product.slug),
  );
  const publicRoutine = routines.find((routine) => routine.time === "morning");

  const submitComment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!comment.trim()) return;
    setComments((current) => [...current, comment.trim()]);
    setComment("");
  };

  return (
    <div className="space-y-6">
      <GlassCard className="p-5 sm:p-7">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#28211d] text-xl font-semibold text-white">
              {user.avatarInitials}
            </div>
            <div>
              <p className="text-sm text-[var(--app-muted)]">@{user.username}</p>
              <h1 className="mt-1 text-4xl font-semibold">{user.displayName}</h1>
              <p className="mt-3 max-w-2xl leading-7 text-[var(--app-muted)]">
                {user.bio}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <StatusBadge tone="neutral">{user.skinType}</StatusBadge>
                {user.goals.map((goal) => (
                  <StatusBadge key={goal} tone="info">
                    {goal}
                  </StatusBadge>
                ))}
              </div>
            </div>
          </div>
          <PrimaryButton
            type="button"
            variant={following ? "secondary" : "primary"}
            onClick={() => setFollowing((value) => !value)}
          >
            {following ? "Following" : "Follow"}
          </PrimaryButton>
        </div>
      </GlassCard>

      <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
        <div className="space-y-6">
          <GlassCard className="p-5 sm:p-7">
            <SectionHeader eyebrow="Shared routine" title="Public morning routine" />
            <div className="mt-6 space-y-3">
              {publicRoutine?.steps.slice(0, 4).map((step, index) => (
                <div key={step.id} className="flex items-center gap-4 rounded-2xl bg-white/58 p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#28211d] text-sm font-semibold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{step.productName}</h3>
                    <p className="text-sm text-[var(--app-muted)]">{step.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-5 sm:p-7">
            <SectionHeader eyebrow="Posts" title="Recent posts and comments" />
            <div className="mt-6 space-y-4">
              {posts.map((post) => (
                <article key={post.id} className="rounded-2xl bg-white/58 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold">{post.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-[var(--app-muted)]">
                        {post.body}
                      </p>
                    </div>
                    <PrimaryButton
                      type="button"
                      variant={liked.includes(post.id) ? "primary" : "secondary"}
                      onClick={() =>
                        setLiked((current) =>
                          current.includes(post.id)
                            ? current.filter((id) => id !== post.id)
                            : [...current, post.id],
                        )
                      }
                    >
                      {liked.includes(post.id) ? "Liked" : "Like"}
                    </PrimaryButton>
                  </div>
                </article>
              ))}
              <form className="rounded-2xl bg-white/58 p-4" onSubmit={submitComment}>
                <label className="block">
                  <span className="text-sm font-semibold text-[#4c3a2f]">
                    Add a prototype comment
                  </span>
                  <textarea
                    value={comment}
                    onChange={(event) => setComment(event.target.value)}
                    rows={3}
                    className="mt-2 w-full rounded-2xl border border-[var(--app-border)] bg-white/70 px-4 py-3 outline-none focus:border-[#d6ad73]"
                  />
                </label>
                <PrimaryButton type="submit" className="mt-3">
                  Add comment
                </PrimaryButton>
                {comments.length > 0 ? (
                  <div className="mt-4 space-y-2">
                    {comments.map((item, index) => (
                      <p key={`${item}-${index}`} className="text-sm text-[var(--app-muted)]">
                        You: {item}
                      </p>
                    ))}
                  </div>
                ) : null}
              </form>
            </div>
          </GlassCard>
        </div>

        <div className="space-y-6">
          <GlassCard className="p-5">
            <SectionHeader eyebrow="Shared" title="Public products" />
            <div className="mt-5 space-y-4">
              {sharedProducts.map((product) => (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  className="grid grid-cols-[4.5rem_1fr] gap-3 rounded-2xl bg-white/58 p-3 transition hover:bg-white"
                >
                  <ProductVisual
                    name={product.name}
                    color={product.color}
                    className="h-20"
                  />
                  <span>
                    <span className="block font-semibold">{product.name}</span>
                    <span className="block text-sm text-[var(--app-muted)]">
                      {product.category}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </GlassCard>
          <GlassCard className="p-5">
            <SectionHeader eyebrow="Common" title="Products you both use" />
            <div className="mt-4 flex flex-wrap gap-2">
              {commonProducts.map((product) => (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  className="rounded-full bg-[#ead6bf]/58 px-3 py-1 text-xs font-semibold text-[#5d432a]"
                >
                  {product.name}
                </Link>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
