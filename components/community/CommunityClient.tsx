"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import GlassCard from "@/components/ui/GlassCard";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import ProductVisual from "@/components/ui/ProductVisual";
import StatusBadge from "@/components/ui/StatusBadge";
import { communityPosts, communityUsers, products } from "@/lib/mock-data";

export default function CommunityClient() {
  const [query, setQuery] = useState("");
  const [skinType, setSkinType] = useState("All");
  const [concern, setConcern] = useState("All");
  const [liked, setLiked] = useState<string[]>([]);

  const filteredUsers = useMemo(() => {
    return communityUsers.filter((user) => {
      const matchesQuery = `${user.displayName} ${user.username} ${user.bio}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesSkin = skinType === "All" || user.skinType === skinType;
      const matchesConcern = concern === "All" || user.mainConcern === concern;
      return matchesQuery && matchesSkin && matchesConcern;
    });
  }, [concern, query, skinType]);

  const toggleLike = (id: string) => {
    setLiked((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const skinTypes = ["All", ...Array.from(new Set(communityUsers.map((u) => u.skinType)))];
  const concerns = ["All", ...Array.from(new Set(communityUsers.map((u) => u.mainConcern)))];

  return (
    <div className="space-y-8">
      <GlassCard className="p-5 sm:p-7">
        <div className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search public profiles"
            className="min-h-12 rounded-full border border-[var(--app-border)] bg-white/72 px-5 outline-none focus:border-[#d6ad73]"
          />
          <Filter value={skinType} values={skinTypes} onChange={setSkinType} label="Skin type" />
          <Filter value={concern} values={concerns} onChange={setConcern} label="Concern" />
        </div>
      </GlassCard>

      <section>
        <h2 className="text-2xl font-semibold">Featured profiles</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredUsers.map((user) => (
            <GlassCard key={user.username} as="article" className="p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#28211d] font-semibold text-white">
                  {user.avatarInitials}
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{user.displayName}</h3>
                  <p className="text-sm text-[var(--app-muted)]">@{user.username}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <StatusBadge tone="neutral">{user.skinType}</StatusBadge>
                <StatusBadge tone="info">{user.mainConcern}</StatusBadge>
              </div>
              <p className="mt-4 text-sm leading-6 text-[var(--app-muted)]">
                {user.routineDescription}
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#9a6d32]">
                Shared products: {user.sharedProducts.length}
              </p>
              <Link
                href={`/community/${user.username}`}
                className="mt-5 inline-flex text-sm font-semibold text-[#704f30]"
              >
                View public profile
              </Link>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_22rem]">
        <div>
          <h2 className="text-2xl font-semibold">Recent routine notes</h2>
          <div className="mt-5 space-y-4">
            {communityPosts.map((post) => {
              const user = communityUsers.find((item) => item.username === post.username);
              const likeCount = post.likes + (liked.includes(post.id) ? 1 : 0);
              return (
                <GlassCard key={post.id} as="article" className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a6d32]">
                        {post.type}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold">{post.title}</h3>
                      <p className="mt-1 text-sm text-[var(--app-muted)]">
                        by {user?.displayName ?? post.username}
                      </p>
                    </div>
                    <PrimaryButton
                      type="button"
                      variant={liked.includes(post.id) ? "primary" : "secondary"}
                      onClick={() => toggleLike(post.id)}
                    >
                      {liked.includes(post.id) ? "Liked" : "Like"} ({likeCount})
                    </PrimaryButton>
                  </div>
                  <p className="mt-4 leading-7 text-[var(--app-muted)]">{post.body}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {post.comments.map((comment) => (
                      <span
                        key={comment.id}
                        className="rounded-full bg-[#ead6bf]/52 px-3 py-1 text-xs font-semibold text-[#5d432a]"
                      >
                        {comment.author}: {comment.body}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>

        <GlassCard className="p-5">
          <h2 className="text-2xl font-semibold">Shared products</h2>
          <div className="mt-5 space-y-4">
            {products.slice(0, 3).map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="grid grid-cols-[4rem_1fr] gap-3 rounded-2xl bg-white/58 p-3 transition hover:bg-white"
              >
                <ProductVisual
                  name={product.name}
                  color={product.color}
                  className="h-16"
                />
                <span>
                  <span className="block text-sm font-semibold">{product.name}</span>
                  <span className="block text-xs text-[var(--app-muted)]">
                    {product.category}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </GlassCard>
      </section>
    </div>
  );
}

function Filter({
  value,
  values,
  onChange,
  label,
}: {
  value: string;
  values: string[];
  onChange: (value: string) => void;
  label: string;
}) {
  return (
    <label>
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-12 w-full rounded-full border border-[var(--app-border)] bg-white/72 px-4 text-sm font-semibold outline-none focus:border-[#d6ad73] md:w-48"
      >
        {values.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </label>
  );
}
