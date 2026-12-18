export const dynamic = "force-dynamic";

import CompanionCard from "@/components/CompanionCard";
import CompanionsList from "@/components/CompanionsList";
import CTA from "@/components/CTA";
import {
  getAllCompanions,
  getBookmarkedIds,
  getUserSessions,
} from "@/lib/actions/companion.actions";
import { getSubjectColor } from "@/lib/utils";
import { currentUser } from "@clerk/nextjs/server";
import Link from "next/link";

const Page = async () => {
  const user = await currentUser();
  const companions = await getAllCompanions({ limit: 3 });
  const recentSessionsCompanions = user ? await getUserSessions(10) : [];

  let bookmarkedIds: string[] = [];

  if (user) {
    bookmarkedIds = await getBookmarkedIds();
  }

  const companionsWithBookmarks = companions.map((companion) => ({
    ...companion,
    bookmarked: bookmarkedIds.includes(companion.id),
  }));

  return (
    <main>
      <h1>Popular Companions</h1>

      <section className="home-section">
        {companionsWithBookmarks.map((companion) => (
          <CompanionCard
            key={companion.id}
            {...companion}
            color={getSubjectColor(companion.subject)}
            bookmarked={companion.bookmarked} // ✅ pass this!
          />
        ))}
      </section>

      <section className="home-section">
        {user ? (
          <CompanionsList
            title="Recently completed sessions"
            companions={recentSessionsCompanions}
            classNames="w-2/3 max-lg:w-full"
          />
        ) : (
          <article className="companion-list w-2/3 max-lg:w-full">
            <h2 className="font-bold text-3xl">Recently completed sessions</h2>

            <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
              <h3 className="text-xl font-semibold">
                Your learning journey starts here
              </h3>

              <p className="text-gray-500 max-w-sm">
                Sign in to view your recently completed sessions and track your
                learning progress.
              </p>

              <Link href="/sign-in" className="btn-primary">
                Sign In
              </Link>
            </div>
          </article>
        )}

        <CTA />
      </section>
    </main>
  );
};

export default Page;
