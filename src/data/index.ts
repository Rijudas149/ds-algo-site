import { Topic, SectionType } from '../types/content';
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

export const dsAlgoTopics: Topic[] = [
  ...foundationsTopics,
  ...linearTopics,
  ...hashingTreesTopics,
  ...rangeStructuresTopics,
  ...graphTopics,
  ...paradigmsTopics,
];

export const patternTopics: Topic[] = [
  ...arrayPatterns,
  ...searchOrderPatterns,
  ...treeGraphPatterns,
  ...dpPatterns,
  ...cpPowerPatterns,
];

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
