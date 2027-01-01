import { RESOURCE_NAMES } from '@/constants/resources';
import { GuideList } from './GuideList';
import { ResourceEntry } from './ResourceEntry';

export function ResourcesGuide() {
  return (
    <GuideList>
      {RESOURCE_NAMES.map((resource) => (
        <ResourceEntry key={resource} resource={resource} />
      ))}
    </GuideList>
  );
}
