import { icons } from '@/data/old-structure/icons';
import { getEqInBDById } from '@/data/old-structure/main-bd';
import { slugs } from '@/data/old-structure/slugs';
import { tags } from '@/data/old-structure/tags';
import { RiderChain } from '@/types/old_types';
import { generateID } from '@/helpers/bd-helpers';

export const chainTemplates: RiderChain[] = [
  {
    id: generateID(),
    instrument: {
      id: generateID(),
      slugs: [slugs.instrument],
      tags: [tags.instrument],
      name: ['Drums'],
      picture: icons.drums,
      count: 1,
    },
    equipment: { ...getEqInBDById('dr-drums'), exceptedTag: tags.drumkit },
    extensions: [
      { ...getEqInBDById('dr-drumStool'), exceptedTag: tags.drumkit },
      { ...getEqInBDById('dr-drumShield'), exceptedTag: tags.drumkit },
    ],
    isActive: true,

    nested: [
      {
        id: generateID(),
        instrument: {
          id: generateID(),
          slugs: [slugs.instrument],
          tags: [tags.drumkit],
          name: ['Kick in'],
          picture: icons.drums,
          count: 1,
        },
        microphones: [getEqInBDById('beta91A')],
        connect: [getEqInBDById('XLR-XLR-3')],
        equipment: { ...getEqInBDById('dr-Kick'), exceptedTag: tags.drumkit },
        isActive: true,
      },
      {
        id: generateID(),
        instrument: {
          id: generateID(),
          slugs: [slugs.instrument],
          tags: [tags.drumkit],
          name: ['Overheads'],
          picture: icons.drums,
          count: 1,
        },
        equipment: { ...getEqInBDById('dr-CymStands'), exceptedTag: tags.drumkit },
        microphones: [getEqInBDById('sm81'), getEqInBDById('sm57')],
        stands: [getEqInBDById('small stand'), getEqInBDById('high stand')],
        connect: [getEqInBDById('XLR-XLR-3'), getEqInBDById('XLR-XLR-3')],
        isActive: true,
      },
    ],
  },
  {
    id: generateID(),
    instrument: {
      id: generateID(),
      slugs: [slugs.instrument],
      tags: [tags.instrument],
      name: ['Bass', 'Бас'],
      picture: icons.bass,
      count: 1,
    },
    equipment: { ...getEqInBDById('sel-bass-combo'), exceptedTag: tags.bass_amp },
    microphones: [{ ...getEqInBDById('sel-xlr-out'), exceptedTag: tags.xlr_out }],
    connect: [getEqInBDById('XLR-XLR-3')],
    extensions: [{ ...getEqInBDById('sel-gtr-stand'), exceptedTag: tags.gtr_stand }],
    isActive: true,
  },
  {
    id: generateID(),
    instrument: {
      id: generateID(),
      slugs: [slugs.instrument],
      tags: [tags.instrument],
      name: ['El Guitar', 'Электро гитара'],
      picture: icons.bass,
      count: 1,
    },
    equipment: { ...getEqInBDById('sel-gtr-amp'), exceptedTag: tags.gtr_amp },
    microphones: [{ ...getEqInBDById('sm57'), exceptedTag: tags.dynamic }],
    connect: [getEqInBDById('XLR-XLR-3')],
    extensions: [{ ...getEqInBDById('sel-gtr-stand'), exceptedTag: tags.gtr_stand }],
    isActive: true,
  },
  {
    id: generateID(),
    instrument: {
      id: generateID(),
      slugs: [slugs.instrument],
      tags: [tags.instrument],
      name: ['Keys'],
      picture: icons.keys,
      count: 1,
    },
    microphones: [
      { ...getEqInBDById('sel-DI-box'), exceptedTag: tags.di_box },
      { ...getEqInBDById('sel-DI-box'), exceptedTag: tags.di_box },
    ],
    connect: [getEqInBDById('XLR-XLR-3'), getEqInBDById('XLR-XLR-3')],
    extensions: [{ ...getEqInBDById('sel-key-stand'), exceptedTag: tags.key_stand }],
    isActive: true,
  },
  {
    id: generateID(),
    instrument: {
      id: generateID(),
      slugs: [slugs.instrument],
      tags: [tags.vox],
      name: ['Main VOX'],
      picture: icons.vox,
      count: 1,
    },
    microphones: [getEqInBDById('sm58b')],
    stands: [getEqInBDById('high stand')],
    connect: [getEqInBDById('radio')],
    isActive: true,
  },
  {
    id: generateID(),
    instrument: {
      id: generateID(),
      slugs: [slugs.instrument],
      tags: [tags.vox],
      name: ['Back(gtr)', 'Бэк-вокал (гитарист)'],
      picture: icons.vox,
      count: 1,
    },
    microphones: [getEqInBDById('sm58')],
    stands: [getEqInBDById('high stand')],
    connect: [getEqInBDById('XLR-XLR-3')],
    isActive: true,
  },
  {
    id: generateID(),
    // musicianIds: ['2'],
    instrument: {
      id: generateID(),
      slugs: [slugs.instrument],
      tags: [tags.instrument],
      name: ['Kalimba', 'Калимба'],
      count: 1,
    },
    // TODO (in Vox mic) - mic by id. If is the same as in Vox - write text about this
    microphones: [getEqInBDById('sm58')],
    isActive: true,
  },
];
