import { rolesData } from '@/data/roles';
import { IdType, type MemberRole } from '@/types/old_types';
import { enhanceMonitorLine } from '@/helpers/enhancers';
import store from '@/redux/store/store';

export const getMusicianById = (id: IdType) => {
  const musicians = store.getState().musicians;

  return id !== undefined && musicians?.find(m => m.id === id);
};

export const getMusiciansByIds = (ids: IdType[] | undefined) => ids?.map(id => getMusicianById(id));

// TODO: glue with selector
export const getMonitorLineById = (id: IdType) => {
  const monitor = store.getState().monitors.find(m => m.id === id);

  return !!monitor ? enhanceMonitorLine(monitor) : undefined;
}

export const getMonitorsByIds = (ids: IdType[] | undefined) => ids?.map(id => getMonitorLineById(id));

export const getRoleBySlug = (slug: MemberRole | undefined) => slug && rolesData.find(r => r.slug === slug)?.label;

export const getRoleBySlugs = (slugs: MemberRole[] | undefined) => slugs?.map(slug => getRoleBySlug(slug));
