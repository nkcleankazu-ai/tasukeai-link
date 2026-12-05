import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "新規会員登録",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
