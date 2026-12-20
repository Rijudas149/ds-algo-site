import {
  Topic,
  SectionType,
  DeepDiveSection,
  PatternWalkthrough,
} from '../types/content';
import { foundationsTopics } from './ds/foundations';
import { linearTopics } from './ds/linear';
import { hashingTreesTopics } from './ds/hashingTrees';
import { rangeStructuresTopics } from './ds/rangeStructures';
import { graphTopics } from './ds/graphs';
import { paradigmsTopics } from './ds/paradigms';

import { arrayPatterns } from './patterns/arrayPatterns';
import { searchOrderPatterns } from './patterns/searchOrderPatterns';
import { treeGraphPatterns } from './patterns/treeGraphPatterns';
import { dpPatterns } from './patterns/dpPatterns';
import { cpPowerPatterns } from './patterns/cpPowerPatterns';

import { dsDeepDives1 } from './deepDives/dsDeepDives1';
import { dsDeepDives2 } from './deepDives/dsDeepDives2';
import { patternDeepDives } from './deepDives/patternDeepDives';

import { patternWalkthroughs1 } from './patterns/patternWalkthroughs1';
import { patternWalkthroughs2 } from './patterns/patternWalkthroughs2';

const allDeepDives: Record<string, DeepDiveSection[]> = {
  ...dsDeepDives1,
  ...dsDeepDives2,
  ...patternDeepDives,
};

const allWalkthroughs: Record<string, PatternWalkthrough> = {
  ...patternWalkthroughs1,
  ...patternWalkthroughs2,
};

function enrichTopics(topics: Topic[]): Topic[] {
  return topics.map((t) => ({
    ...t,
    deepDive: allDeepDives[t.id] ?? t.deepDive ?? [],
    patternWalkthrough: allWalkthroughs[t.id] ?? t.patternWalkthrough,
  }));
}

export const dsAlgoTopics: Topic[] = enrichTopics([
  ...foundationsTopics,
  ...linearTopics,
  ...hashingTreesTopics,
  ...rangeStructuresTopics,
  ...graphTopics,
  ...paradigmsTopics,
]);

export const patternTopics: Topic[] = enrichTopics([
  ...arrayPatterns,
  ...searchOrderPatterns,
  ...treeGraphPatterns,
  ...dpPatterns,
  ...cpPowerPatterns,
]);

export const allTopics: Topic[] = [...dsAlgoTopics, ...patternTopics];

export const topicById: Record<string, Topic> = Object.fromEntries(
  allTopics.map((t) => [t.id, t])
);

export function getCategoriesForSection(section: SectionType): {
  category: string;
  topics: Topic[];
}[] {
  const list = section === 'ds-algo' ? dsAlgoTopics : patternTopics;
  const map = new Map<string, Topic[]>();
  for (const topic of list) {
    if (!map.has(topic.category)) map.set(topic.category, []);
    map.get(topic.category)!.push(topic);
  }
  return Array.from(map.entries()).map(([category, topics]) => ({
    category,
    topics,
  }));
}
