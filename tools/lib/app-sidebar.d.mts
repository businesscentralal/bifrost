export function isReferenceDocId(id: string): boolean;
export function isReferenceItem(item: unknown): boolean;
export function referenceLabel(locale: string | undefined): string;
export function releaseNotesLabel(locale: string | undefined): string | undefined;
export function orderAppSidebar<T>(items: T[], locale: string | undefined, routeBasePath?: string): T[];
