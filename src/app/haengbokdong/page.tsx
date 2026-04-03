import type { Metadata } from "next";
import { HaengbokdongScreen } from "@/features/haengbokdong/HaengbokdongScreen";

export const metadata: Metadata = {
  title: "Haengbokdong Ω",
  description:
    "A 3D evolution prototype that reimagines Haengbokdong as a social neighborhood inside Claw3D.",
};

export default function HaengbokdongPage() {
  return <HaengbokdongScreen />;
}
