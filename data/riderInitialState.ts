import { RiderChain } from '@/types/old_types';
import { icons } from '@/data/old-structure/icons';
import { tags } from '@/data/old-structure/tags';
import { slugs } from '@/data/old-structure/slugs';
import { generateID } from '@/helpers/BD_helpers';
import { getEqInBDById } from '@/data/old-structure/mainBD';

// ------- КУБИК_РУБИК - ОБЬЕДЕНИТЕЛЬ ВСЕГО КОНЦЕНТРАТОР ------

export const riderInitialState: RiderChain[] = [
  // {
  //   id: generateID(),
  //   musicianIds: ['5'],
  //   instrument: {
  //     id: generateID(),
  //     slugs:    [slugs.instrument],
  //     tags: 		[tags.instrument],
  //     name: 		['Drums'],
  //     picture:  icons.drums,
  //     count: 		1,
  //   },
  //   equipment: {...getEqInBDById('dr-drums'), exceptedTag: tags.drumkit},
  //   extensions: [
  //     {...getEqInBDById('dr-drumStool'), exceptedTag: tags.drumkit },
  //     {...getEqInBDById('dr-drumShield'), exceptedTag: tags.drumkit },
  //   ],
  //   monitorIds: [
  //     monitorsInitial[0].id
  //   ],
  //   isActive: true,
  //
  //   nested: [{
  //     id: generateID(),
  //     instrument: {
  //       id: generateID(),
  //       slugs: [slugs.instrument],
  //       tags: 		[tags.drumkit],
  //       name: 		['Kick in'],
  //       picture:  icons.drums,
  //       count: 		1,
  //     },
  //     microphones: [ getEqInBDById('beta91A') ],
  //     connect: [ getEqInBDById('XLR-XLR-3') ],
  //     equipment: {...getEqInBDById('dr-Kick'), exceptedTag: tags.drumkit},
  //     isActive: true,
  //   }, {
  //     id: generateID(),
  //     instrument: {
  //       id: generateID(),
  //       slugs: [slugs.instrument],
  //       tags: [tags.drumkit],
  //       name: ['Overheads'],
  //       picture: icons.drums,
  //       count: 1
  //     },
  //     equipment: {...getEqInBDById('dr-CymStands'), exceptedTag: tags.drumkit},
  //     microphones: [ getEqInBDById('sm81'), getEqInBDById('sm57') ],
  //     stands: [
  //       getEqInBDById('small stand'),
  //       getEqInBDById('high stand')
  //     ],
  //     connect: [
  //       getEqInBDById('XLR-XLR-3'),
  //       getEqInBDById('XLR-XLR-3')
  //     ],
  //     isActive: true,
  //   }],
  // }, {
  //   id: generateID(),
  //   musicianIds: ['3'],
  //   instrument: {
  //     id: generateID(),
  //     slugs: [slugs.instrument],
  //     tags: [tags.instrument],
  //     name: ['Bass', 'Бас'],
  //     picture: icons.bass,
  //     count: 1,
  //   },
  //   equipment: { ...getEqInBDById('sel-bass-combo'), exceptedTag: tags.bass_amp },
  //   microphones: [ {...getEqInBDById('sel-xlr-out'), exceptedTag: tags.xlr_out} ],
  //   connect: [ getEqInBDById('XLR-XLR-3') ],
  //   extensions: [
  //     {...getEqInBDById('sel-gtr-stand'), exceptedTag: tags.gtr_stand}],
  //   monitorIds: [
  //     monitorsInitial[1].id
  //   ],
  //   isActive: true,
  // }, {
  //   id: generateID(),
  //   musicianIds: ['2'],
  //   instrument: {
  //     id: generateID(),
  //     slugs: [slugs.instrument],
  //     tags: [tags.instrument],
  //     name: ['El Guitar', 'Электро гитара'],
  //     picture: icons.bass,
  //     count: 1,
  //   },
  //   equipment: { ...getEqInBDById('sel-gtr-amp'), exceptedTag: tags.gtr_amp },
  //   microphones: [ {...getEqInBDById('sm57'), exceptedTag: tags.dynamic} ],
  //   connect: [ getEqInBDById('XLR-XLR-3') ],
  //   extensions: [
  //     {...getEqInBDById('sel-gtr-stand'), exceptedTag: tags.gtr_stand}],
  //   monitorIds: [
  //     monitorsInitial[2].id
  //   ],
  //   isActive: true,
  // }, {
  //   id: generateID(),
  //   musicianIds: ['4'],
  //   instrument: {
  //     id: generateID(),
  //     slugs: [slugs.instrument],
  //     tags: [tags.instrument],
  //     name: ['Keys'],
  //     picture: icons.keys,
  //     count: 1
  //   },
  //   microphones: [
  //     {...getEqInBDById('sel-DI-box'), exceptedTag: tags.di_box},
  //     {...getEqInBDById('sel-DI-box'), exceptedTag: tags.di_box},
  //   ],
  //   connect: [
  //     getEqInBDById('XLR-XLR-3'),
  //     getEqInBDById('XLR-XLR-3')
  //   ],
  //   extensions: [
  //     {...getEqInBDById('sel-key-stand'), exceptedTag: tags.key_stand}
  //   ],
  //   monitorIds: [
  //     monitorsInitial[1].id
  //   ],
  //   isActive: true,
  // }, {
  //   id: generateID(),
  //   musicianIds: ['0'],
  //   instrument: {
  //     id: generateID(),
  //     slugs: [slugs.instrument],
  //     tags: [tags.vox],
  //     name: ['Main VOX'],
  //     picture: icons.vox,
  //     count: 1
  //   },
  //   microphones: [ getEqInBDById('sm58b') ],
  //   stands: [ getEqInBDById('high stand') ],
  //   connect: [ getEqInBDById('radio') ],
  //   monitorIds: [
  //     monitorsInitial[2].id,
  //     monitorsInitial[3].id
  //   ],
  //   isActive: true,
  // }, {
  //   id: generateID(),
  //   instrument: {
  //     id: generateID(),
  //     slugs: [slugs.instrument],
  //     tags: [tags.vox],
  //     name: ['Back(gtr)', 'Бэк-вокал (гитарист)'],
  //     picture: icons.vox,
  //     count: 1,
  //   },
  //   microphones: [ getEqInBDById('sm58') ],
  //   stands: [ getEqInBDById('high stand') ],
  //   connect: [ getEqInBDById('XLR-XLR-3') ],
  //   monitorIds: [
  //     monitorsInitial[3].id
  //   ],
  //   isActive: true,
  // }, {
  //   id: generateID(),
  //   musicianIds: ['2'],
  //   instrument: {
  //     id: generateID(),
  //     slugs: [slugs.instrument],
  //     tags: [tags.instrument],
  //     name: ['Kalimba', 'Калимба'],
  //     count: 1
  //   },
  //   // TODO (in Vox mic) - mic by id. If is the same as in Vox - write text about this
  //   microphones: [ getEqInBDById('sm58') ],
  //   monitorIds: [
  //     monitorsInitial[0].id
  //   ],
  //   isActive: false,
  // },
  // TODO mixer in separate named state
  {
    id: generateID(),
    musicianIds: ['2'],
    instrument: {
      id: generateID(),
      slugs: [slugs.instrument],
      tags: [tags.mixer],
      name: ['Mixer'],
      picture: icons.mixer,
      count: 1,
    },
    equipment: { ...getEqInBDById('mixer-console'), exceptedTag: tags.mixer },
    extensions: [{ ...getEqInBDById('mixer-tablet'), exceptedTag: tags.mixer }],
    isActive: true,
  },
];

export const initialRiderChain: RiderChain = {
  id: 'need_to_rewrite',
  musicianIds: undefined,
  instrument: {
    id: generateID(),
    slugs: [],
    tags: [],
    name: ['New instrument', 'Новый инструмент'],
    picture: '',
    count: 1,
  },
  microphones: [],
  stands: [],
  connect: [],
  isActive: true,
};
