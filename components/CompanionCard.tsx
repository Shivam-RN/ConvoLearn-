"use client";

import { removeBookmark, addBookmark } from "@/lib/actions/companion.actions";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@clerk/nextjs";

interface CompanionCardProps {
  id: string;
  name: string;
  topic: string;
  subject: string;
  duration: number;
  color: string;
  bookmarked: boolean;
}

const CompanionCard = ({
  id,
  name,
  topic,
  subject,
  duration,
  color,
  bookmarked: initialBookmarkState,
}: CompanionCardProps) => {
  const pathname = usePathname();
  const router = useRouter(); // ✅ Add router to refresh after action
  const [isBookmarked, setIsBookmarked] = useState(initialBookmarkState);
  const [loading, setLoading] = useState(false);
  const { isSignedIn, isLoaded } = useAuth();

  const handleBookmark = async () => {
  if (!isLoaded || loading) return;

  if (!isSignedIn) {
    router.push("/sign-in");
    return;
  }

  try {
    setLoading(true);

    if (isBookmarked) {
      await removeBookmark(id, pathname);
    } else {
      await addBookmark(id, pathname);
    }

    setIsBookmarked((prev) => !prev);
    router.refresh();

  } catch (error) {
    console.error("Bookmark error:", error);
  } finally {
    setLoading(false);
  }
};

  return (
    <article className="companion-card" style={{ backgroundColor: color }}>
      <div className="flex justify-between items-center">
        <div className="subject-badge">{subject}</div>
        <button
          className="companion-bookmark"
          onClick={handleBookmark}
         disabled={loading || !isLoaded}
          aria-label="Toggle Bookmark"
        >
          <Image
            src={
              isBookmarked
                ? "/icons/bookmark-filled.svg"
                : "/icons/bookmark.svg"
            }
            alt="bookmark"
            width={12.5}
            height={15}
          />
        </button>
      </div>

      <h2 className="text-2xl font-bold">{name}</h2>
      <p className="text-sm">{topic}</p>

      <div className="flex items-center gap-2">
        <Image
          src="/icons/clock.svg"
          alt="duration"
          width={13.5}
          height={13.5}
        />
        <p className="text-sm">{duration} minutes</p>
      </div>

      <Link href={`/companions/${id}`} className="w-full">
        <button className="btn-primary w-full justify-center">
          Launch Lesson
        </button>
      </Link>
    </article>
  );
};

export default CompanionCard;
