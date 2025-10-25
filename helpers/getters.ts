import { rolesData } from '@/data/roles';
import { GroupMember, IdType, type MemberRole } from '@/types/old_types';
import { enhanceMonitorLine } from '@/helpers/enhancers';
import store from '@/redux/store/store';

export const getMusicianById = (id: IdType): GroupMember => {
  const musician = store.getState().musicians.find(m => m.id === id);

  if (!musician) {
    throw new Error(`Musician with id=${id} not found`);
  }

  return musician;
};

export const getMusiciansByIds = (ids: IdType[] | undefined) => ids?.map(id => getMusicianById(id));

// TODO: glue with selector
export const getMonitorLineById = (id: IdType) => {
  const monitor = store.getState().monitors.find(m => m.id === id);

  if (!monitor) {
    throw new Error(`Monitor with id=${id} not found`);
  }

  return enhanceMonitorLine(monitor);
};

export const getMonitorsByIds = (ids: IdType[] | undefined) =>
  ids?.map(id => getMonitorLineById(id));

export const getRoleBySlug = (slug: MemberRole | undefined) =>
  slug && rolesData.find(r => r.slug === slug)?.label;

export const getRoleBySlugs = (slugs: MemberRole[] | undefined) =>
  slugs?.map(slug => getRoleBySlug(slug));
