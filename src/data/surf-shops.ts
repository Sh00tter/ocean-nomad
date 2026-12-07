import type { Lang } from '../lib/routes';

// Owner-confirmed shop names and equipment range, 7 December 2026.
export const surfShops = [
  { id: 'magic-bay', name: 'Magic Bay' },
  { id: 'reef-point', name: 'Reef Point' },
] as const;

export const surfEquipmentCopy: Record<Lang, string> = {
  en: 'A wide selection of surfboards and all your surf essentials, across our two surf shops. From planning your next session to talking boards, this is part of the Ocean Nomad story.',
  fr: 'Un grand choix de planches et tout le matériel de surf, dans nos deux surf shops. Préparer votre prochaine session, parler de planches : cela fait aussi partie de l’histoire Ocean Nomad.',
};
