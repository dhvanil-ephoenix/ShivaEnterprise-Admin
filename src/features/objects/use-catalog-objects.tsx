'use client';

import * as React from 'react';

export interface CatalogObject {
  key: string;
  tableName: string;
  label: string;
  labelPlural: string;
  icon: string | null;
  isHidden: boolean;
  position: number;
}

interface CatalogValue {
  objects: CatalogObject[];
  byKey: Map<string, CatalogObject>;
}

const CatalogContext = React.createContext<CatalogValue | null>(null);

/**
 * The entity registry, fetched once on the server and handed down.
 *
 * It is loaded in the workspace layout rather than by each consumer: the sidebar,
 * breadcrumbs and command menu all need it on first paint, and a client fetch
 * would show an empty sidebar for a moment on every navigation. It changes only
 * when a migration registers a new object, so there is nothing to keep fresh.
 */
export function CatalogProvider({
  objects,
  children
}: {
  objects: CatalogObject[];
  children: React.ReactNode;
}) {
  const value = React.useMemo<CatalogValue>(
    () => ({ objects, byKey: new Map(objects.map((object) => [object.key, object])) }),
    [objects]
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

/**
 * Safe outside the provider - returns an empty registry rather than throwing.
 *
 * `useBreadcrumbs` runs on the login page too, where there is no session and so
 * no registry. An empty map there simply means "no label to resolve", which is
 * the correct behaviour, not an error.
 */
export function useCatalogObjects(): CatalogValue {
  return React.useContext(CatalogContext) ?? EMPTY;
}

const EMPTY: CatalogValue = { objects: [], byKey: new Map() };
