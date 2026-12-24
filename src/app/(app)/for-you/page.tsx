export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { getOrCreateDbUser } from "@/lib/auth-db";
import { PlatformCard } from "@/components/platforms/platform-card";
import type { QuizMatchRec } from "@/components/quiz/quiz-match-sections";
import { QuizMatchesWithMore } from "@/components/quiz/quiz-matches-with-more";
import { computeRecommendations } from "@/lib/recommendations-core";
import {
  normalizeQuizGoals,
  quizToRecommendationInput,
  type QuizAnswers,
} from "@/lib/quiz-map";
import type { RecommendationInput } from "@/lib/recommendations-score";
import { privatePageMetadata } from "@/lib/seo-metadata";

type Rec = Awaited<
  ReturnType<typeof computeRecommendations>
>["recommendations"][number];

/** Only the fields a match card reads cross to the client component. */
function toMatchRec(r: Rec): QuizMatchRec {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    company: r.company,
    primaryUse: r.primaryUse,
    costTier: r.costTier,
    difficultyLevel: r.difficultyLevel,
    category: { name: r.category.name, slug: r.category.slug },
    freeTierFeatures: r.freeTierFeatures,
    hasMobileApp: r.hasMobileApp,
    mobileWebFriendly: r.mobileWebFriendly,
    matchScore: r.matchScore,
    aboveDifficulty: r.aboveDifficulty,
    matchReasons: r.matchReasons,
    defaultPick: r.defaultPick,
    why: r.why,
  };
}

export const metadata: Metadata = privatePageMetadata({
  title: "For you | Launchpad HQ",
  description: "Your saved platforms and personalized recommendations.",
  path: "/for-you",
});

export default async function ForYouPage() {
  const user = await getOrCreateDbUser();

  if (!user) {
    return <LoggedOutLanding />;
  }

  const [favoriteRows, prefs] = await Promise.all([
    prisma.userFavorite.findMany({
      where: { userId: user.id },
      include: {
        platform: { include: { category: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.userPreferences.findUnique({
      where: { userId: user.id },
      select: { quizCompletedAt: true, quizAnswers: true },
    }),
  ]);
  const favorites = favoriteRows.map((f) => f.platform);
  const favoriteIds = new Set(favoriteRows.map((f) => f.platformId));

  // recs is a deliberate tri-state so each branch below is unambiguous:
  //   null        — quiz not completed                 -> render QuizCta
  //   []          — quiz completed, zero relevant hits -> render zero-recs state
  //   non-empty   — render "Based on your quiz" grid; a 1-2 item list also
  //                 shows a "that's all we found" note via isShortList
  const hasQuiz = prefs?.quizCompletedAt != null && prefs?.quizAnswers != null;
  const quizInput = hasQuiz
    ? quizToRecommendationInput(prefs!.quizAnswers as unknown as QuizAnswers)
    : null;
  const quizResult = quizInput ? await computeRecommendations(quizInput) : null;
  const recs: Rec[] | null = quizResult ? quizResult.recommendations : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-bold text-white">For you</h1>
      <p className="mt-2 text-gray-400">
        Your personal landing for saved tools and recommendations.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-white">Your favorites</h2>
        {favorites.length === 0 ? (
          <FavoritesEmptyState />
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {favorites.map((p) => (
              <PlatformCard
                key={p.id}
                slug={p.slug}
                name={p.name}
                company={p.company}
                primaryUse={p.primaryUse}
                costTier={p.costTier}
                difficultyLevel={p.difficultyLevel}
                category={p.category}
                freeTierFeatures={p.freeTierFeatures}
                hasMobileApp={p.hasMobileApp}
                mobileWebFriendly={p.mobileWebFriendly}
                isFavorited={favoriteIds.has(p.id)}
                isSignedIn={true}
              />
            ))}
          </div>
        )}
      </section>

      <section className="mt-12">
        {recs === null ? (
          <QuizCta />
        ) : recs.length === 0 ? (
          <QuizZeroRecsState />
        ) : (
          <QuizRecommendations
            recs={recs}
            input={quizInput!}
            totalMatches={quizResult!.totalMatches}
            goals={normalizeQuizGoals(prefs!.quizAnswers as unknown as QuizAnswers)}
            favoriteIds={favoriteIds}
            isShortList={recs.length <= 2}
          />
        )}
      </section>
    </div>
  );
}

function QuizZeroRecsState() {
  return (
    <div>
      <h2 className="text-xl font-semibold text-white">Based on your quiz</h2>
      <div className="mt-4 rounded-xl border border-gray-800 bg-gray-900/50 p-8 text-center">
        <p className="text-sm text-gray-400">
          We don&apos;t have strong matches for this combination yet. Try
          browsing by category in{" "}
          <Link href="/discover" className="text-orange-400 hover:underline">
            Discover
          </Link>
          .
        </p>
        <p className="mt-6 text-sm">
          <Link href="/quiz" className="text-orange-400 hover:underline">
            Retake quiz
          </Link>
        </p>
      </div>
    </div>
  );
}

function QuizRecommendations({
  recs,
  input,
  totalMatches,
  goals,
  favoriteIds,
  isShortList,
}: {
  recs: Rec[];
  input: RecommendationInput;
  totalMatches: number;
  goals: string[];
  favoriteIds: Set<string>;
  isShortList?: boolean;
}) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-white">Based on your quiz</h2>
      {isShortList && (
        <p className="mt-2 text-sm text-gray-400">
          That&apos;s all we found a strong match for — try{" "}
          <Link href="/discover" className="text-orange-400 hover:underline">
            Discover
          </Link>{" "}
          for more.
        </p>
      )}
      <div className="mt-4">
        <QuizMatchesWithMore
          input={input}
          initialRecs={recs.map(toMatchRec)}
          totalMatches={totalMatches}
          goals={goals}
          favoriteIds={[...favoriteIds]}
          isSignedIn={true}
        />
      </div>
      <p className="mt-8 text-center text-sm">
        <Link href="/quiz" className="text-orange-400 hover:underline">
          Retake quiz
        </Link>
        <span className="mx-2 text-gray-600">·</span>
        <Link href="/discover" className="text-gray-400 hover:text-white">
          Browse all tools
        </Link>
      </p>
    </div>
  );
}

function LoggedOutLanding() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <h1 className="text-3xl font-bold text-white">For you</h1>
      <p className="mt-4 text-gray-400">
        Sign in to save platforms you like and get personalized recommendations.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/sign-in"
          className="inline-block rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600"
        >
          Sign in
        </Link>
        <Link
          href="/quiz"
          className="inline-block rounded-xl border border-gray-700 bg-gray-900 px-6 py-3 font-semibold text-gray-300 hover:border-gray-600 hover:text-white"
        >
          Take the quiz
        </Link>
      </div>
    </div>
  );
}

function FavoritesEmptyState() {
  return (
    <div className="mt-4 rounded-xl border border-gray-800 bg-gray-900/50 p-8 text-center">
      <p className="text-lg font-medium text-white">
        You haven&apos;t saved any platforms yet
      </p>
      <p className="mt-2 text-sm text-gray-400">
        Browse Discover and tap the bookmark icon to save tools you want to come back to.
      </p>
      <Link
        href="/discover"
        className="mt-6 inline-block rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-orange-600"
      >
        Browse Discover
      </Link>
    </div>
  );
}

function QuizCta() {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-8 text-center">
      <h2 className="text-xl font-semibold text-white">Get personalized picks</h2>
      <p className="mt-2 text-sm text-gray-400">
        Answer 4 quick questions and we&apos;ll match you to AI tools that fit your goals, experience level, and budget.
      </p>
      <Link
        href="/quiz"
        className="mt-6 inline-block rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-orange-600"
      >
        Start quiz
      </Link>
    </div>
  );
}
