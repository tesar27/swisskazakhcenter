import { Suspense } from "react";
import { redirect } from "next/navigation";

import { MembershipApplicationPage } from "@/components/membership/membership-flow";
import { isMembershipCategory } from "@/data/membership-workflow";

async function MembershipApplicationContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  if (!isMembershipCategory(category)) {
    redirect("/#membership");
  }

  return <MembershipApplicationPage category={category} />;
}

export default function MembershipApplicationRoute({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="min-h-dvh bg-[#fbfaf8] px-5 py-20 text-center text-[#5f6872]">
          Loading membership application…
        </main>
      }
    >
      <MembershipApplicationContent searchParams={searchParams} />
    </Suspense>
  );
}
