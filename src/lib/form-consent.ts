export type MembershipCategory = "individual" | "company";

const membershipConsentKeys: Record<MembershipCategory, string> = {
  individual: "skcc-membership-rules-individual",
  company: "skcc-membership-rules-company",
};
const membershipCategories: MembershipCategory[] = ["individual", "company"];
const sponsorshipConsentKey = "skcc-sponsorship-data-consent";

const membershipConsentListeners: Record<MembershipCategory, Set<() => void>> = {
  individual: new Set(),
  company: new Set(),
};
const sponsorshipConsentListeners = new Set<() => void>();

export function readMembershipConsent(category: MembershipCategory) {
  return (
    typeof window !== "undefined" &&
    window.sessionStorage.getItem(membershipConsentKeys[category]) === "accepted"
  );
}

export function subscribeToMembershipConsent(
  category: MembershipCategory,
  listener: () => void,
) {
  membershipConsentListeners[category].add(listener);
  return () => membershipConsentListeners[category].delete(listener);
}

export function saveMembershipConsent(
  category: MembershipCategory,
  accepted: boolean,
) {
  if (typeof window === "undefined") return;
  if (accepted) {
    window.sessionStorage.setItem(membershipConsentKeys[category], "accepted");
  } else {
    window.sessionStorage.removeItem(membershipConsentKeys[category]);
  }
  membershipConsentListeners[category].forEach((listener) => listener());
}

export function clearMembershipConsents() {
  if (typeof window === "undefined") return;
  for (const category of membershipCategories) {
    window.sessionStorage.removeItem(membershipConsentKeys[category]);
    membershipConsentListeners[category].forEach((listener) => listener());
  }
}

export function readSponsorshipConsent() {
  return (
    typeof window !== "undefined" &&
    window.sessionStorage.getItem(sponsorshipConsentKey) === "accepted"
  );
}

export function subscribeToSponsorshipConsent(listener: () => void) {
  sponsorshipConsentListeners.add(listener);
  return () => sponsorshipConsentListeners.delete(listener);
}

export function saveSponsorshipConsent(accepted: boolean) {
  if (typeof window === "undefined") return;
  if (accepted) {
    window.sessionStorage.setItem(sponsorshipConsentKey, "accepted");
  } else {
    window.sessionStorage.removeItem(sponsorshipConsentKey);
  }
  sponsorshipConsentListeners.forEach((listener) => listener());
}

export function clearSponsorshipConsent() {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(sponsorshipConsentKey);
  sponsorshipConsentListeners.forEach((listener) => listener());
}

export function resetFormConsentsOnNavigation(
  previousPath: string,
  nextPath: string,
) {
  if (
    (previousPath === "/membership/rules" &&
      nextPath !== "/membership/apply") ||
    (previousPath === "/membership/apply" &&
      nextPath !== "/membership/apply")
  ) {
    clearMembershipConsents();
  }

  if (
    previousPath === "/sponsorship/apply" &&
    nextPath !== "/sponsorship/apply"
  ) {
    clearSponsorshipConsent();
  }
}

export function clearAllFormConsents() {
  clearMembershipConsents();
  clearSponsorshipConsent();
}
