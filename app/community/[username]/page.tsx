import { notFound } from "next/navigation";
import AppShell from "@/components/app-shell/AppShell";
import CommunityProfileClient from "@/components/community/CommunityProfileClient";
import { communityUsers, getCommunityUser } from "@/lib/mock-data";

export function generateStaticParams() {
  return communityUsers.map((user) => ({ username: user.username }));
}

export default async function CommunityProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const user = getCommunityUser(username);

  if (!user) {
    notFound();
  }

  return (
    <AppShell>
      <CommunityProfileClient user={user} />
    </AppShell>
  );
}
