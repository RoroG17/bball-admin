import { CalendarIcon } from "@/components/ui/icons/CalendarIcon";
import { animationDelay } from "@/lib/animationDelay";
import { formatGameDateShort } from "@/lib/format";
import { getPreviousAndNextGames } from "@/repositories/GameRepository";

type AdminShortcutsProps = { seasonId: number };

/**
 * Bandeau admin : prochain match. Rien s'il n'y a pas de match à venir. Le bouton « Saisir les stats » reviendra
 * quand la saisie live aura sa route V2 (D-G8).
 */
export async function AdminShortcuts({ seasonId }: AdminShortcutsProps) {
  const { next } = await getPreviousAndNextGames(seasonId);
  if (!next) return null;

  return (
    <section
      aria-label="Raccourcis"
      className="reveal flex flex-wrap items-center justify-between gap-3 rounded-lg bg-rpb-bordeaux-dark px-[18px] py-3.5 text-rpb-cream"
      style={animationDelay(80)}
    >
      <p className="flex items-center gap-2.5 text-[15px]">
        <CalendarIcon size={22} className="shrink-0 text-rpb-gold" />
        <span>
          Prochain match :{" "}
          <strong>
            {next.home.name} – {next.away.name}
          </strong>
          , {formatGameDateShort(next.date)}
        </span>
      </p>
    </section>
  );
}
