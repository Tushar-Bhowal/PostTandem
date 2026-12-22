import type { Metadata } from "next";
import { AuthView, type AuthTab } from "@/features/auth/auth-view";

export const metadata: Metadata = {
  title: "Sign in — PostTandem",
  description: "Log in or sign up to PostTandem with your Google account.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const initialTab: AuthTab = tab === "signup" ? "signup" : "login";

  return <AuthView initialTab={initialTab} />;
}
