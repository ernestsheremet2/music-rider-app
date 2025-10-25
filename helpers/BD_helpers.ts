import { IdType } from '@/types/old_types';

export const getRandomArbitrary = (min: number, max: number): number => {
  return Math.random() * (max - min) + min;
}

export const generateID = (): IdType => getRandomArbitrary(0, 100).toString();

// if field count is not filled
export const eCount = (count: number | undefined): number => count ?? 1;

// export const getEquipmentById = (id: IdType) => ({
//   id: 'sel-bass-combo',
//   slugs: [slugs.equipment],
//   tags: [tags.backline, tags.bass_amp],
//   name: ['Mark V 112 Custom 3'],
//   descr: 'Mesa Boogie',
//   picture: 'https://sheremetrecords.com/musicrider-ionic/img/iid315097506c5dbc726bf524159954dd69-5865609-images-thumbsn13',
// });
