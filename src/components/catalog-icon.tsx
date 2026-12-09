import {
  IconArrowsShuffle,
  IconAward,
  IconDroplet,
  IconFolder,
  IconInbox,
  IconLayersIntersect,
  IconList,
  IconPackage,
  IconPhoto,
  IconPointFilled,
  IconRuler,
  IconShieldLock,
  IconAdjustments,
  IconUser,
  IconWorld,
  type IconProps
} from '@tabler/icons-react';
import type { ComponentType } from 'react';

/**
 * Renders the icon named by a `catalog_object.icon` value.
 *
 * The names come from the database seed, not from this codebase - `globe`,
 * `award`, `sliders`, `shuffle` and so on. They are deliberately generic rather
 * than tied to any icon library, so mapping them is the frontend's job.
 *
 * An unknown name renders a neutral dot rather than throwing. That matters: the
 * whole sidebar is built from this registry, so one unmapped icon after a future
 * migration would otherwise take down navigation entirely. A dot is obviously
 * wrong to look at and harmless to use.
 */
const ICONS: Record<string, ComponentType<IconProps>> = {
  globe: IconWorld,
  folder: IconFolder,
  award: IconAward,
  package: IconPackage,
  layers: IconLayersIntersect,
  list: IconList,
  sliders: IconAdjustments,
  droplet: IconDroplet,
  ruler: IconRuler,
  image: IconPhoto,
  user: IconUser,
  shield: IconShieldLock,
  shuffle: IconArrowsShuffle,
  inbox: IconInbox
};

export function CatalogIcon({
  name,
  className
}: {
  name: string | null | undefined;
  className?: string;
}) {
  const Icon = (name && ICONS[name]) || IconPointFilled;
  return <Icon className={className} stroke={1.75} />;
}

/** Every name this component knows, for the "did the seed add one?" check. */
export const KNOWN_CATALOG_ICONS = Object.keys(ICONS);
