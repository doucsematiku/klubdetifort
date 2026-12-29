import { GraduationCap, HandHeart, Palette, Users } from "lucide-react";
import type { Fakt } from "@/lib/medailonky";

const IKONY = {
  vzdelani: GraduationCap,
  praxe: Users,
  bavi: Palette,
  pravidla: HandHeart,
};

/** Krátké údaje o průvodkyni pro rodiče — na počítači dva sloupce, v mobilu pod sebou. */
export default function PruvodkyneFakta({ fakta }: { fakta: Fakt[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {fakta.map((f) => {
        const Ikona = IKONY[f.ikona];
        return (
          <div
            key={f.nadpis}
            className="flex items-start gap-3.5 rounded-[1.25rem] bg-cream px-[1.1rem] py-4 ring-1 ring-inset ring-brown/10"
          >
            <span
              aria-hidden="true"
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[0.9rem] bg-forest-pale text-forest"
            >
              <Ikona className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-[1.08rem] font-bold leading-tight text-dark">{f.nadpis}</h3>
              <p className="mt-1 text-[0.96rem] leading-[1.6] text-brown">{f.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
