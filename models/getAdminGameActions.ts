import type { AdminGameAction } from "@/models/AdminGameAction";
import type { GameVideo } from "@/models/GameVideo";

/**
 * Actions admin, dans l'ordre d'affichage. « Saisir les stats » seulement s'il n'existe aucune ligne
 * (ni si le nombre est inconnu, D4) ET si la saisie live a une route V2 (`enterStatsAvailable`, faux en V2.0, D-G8) ;
 * « Ajouter la vidéo » si aucune vidéo valide.
 */
export function getAdminGameActions({
  statLineCount,
  video,
  enterStatsAvailable,
}: {
  statLineCount: number | null;
  video: GameVideo;
  enterStatsAvailable: boolean;
}): AdminGameAction[] {
  const actions: AdminGameAction[] = [];
  if (statLineCount === 0 && enterStatsAvailable) actions.push("enterStats");
  actions.push("editGame");
  if (video.kind !== "youtube") actions.push("addVideo");
  return actions;
}
