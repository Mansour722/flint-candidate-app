/**
 * Content for the Resources tab.
 *
 * Every fact and video here was checked on its official source on the
 * date in `checkedOn`. Re-check facts whenever a new Visa Bulletin or
 * processing-time report comes out (monthly), and replace anything that
 * is out of date. Later this can move to the back end so Flint staff can
 * edit it without an app update.
 */
export const RESOURCES_CHECKED_ON = 'December 8, 2026';

export type ImmigrationFact = {
  stat: string; // big number or label, e.g. "10,000"
  headline: string;
  detail: string;
  sourceName: string;
  sourceUrl: string;
  asOf: string;
};

export type LearningItem = {
  topic: string;
  type: 'video' | 'article';
  title: string;
  source: string;
  url: string;
  youtubeId?: string | null;
  durationText?: string | null;
  why: string;
};

export const IMMIGRATION_FACTS: ImmigrationFact[] = [];

export const LEARNING_ITEMS: LearningItem[] = [];
