import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { CalendarIcon } from "@/components/ui/icons/CalendarIcon";
import { ChartIcon } from "@/components/ui/icons/ChartIcon";

type GameStatsEmptyStateProps = { availability: "upcoming" | "notEntered"; isAdmin: boolean; gameId: number };

/**
 * Le bloc reste affiché avec une explication au lieu de disparaître (P6). Le bouton admin « Saisir les stats »
 * reviendra quand la saisie live aura sa route V2 (D-G8).
 */
export function GameStatsEmptyState({ availability }: GameStatsEmptyStateProps) {
  return (
    <Card title="Statistiques du match" animation="reveal" delayMs={300}>
      {availability === "upcoming" ? (
        <EmptyState
          icon={<CalendarIcon size={40} strokeWidth={1.6} />}
          title="Les statistiques seront disponibles après le match."
        />
      ) : (
        <EmptyState
          icon={<ChartIcon size={40} strokeWidth={1.6} />}
          title="Statistiques non saisies"
          text="Les statistiques de ce match n'ont pas encore été saisies."
        />
      )}
    </Card>
  );
}
