export const tags = {
  instrument: 'instrument',
  drumkit: 'drumkit',
  extra: 'extra',
  vox: 'vox',
  mixer: 'mixer',
  foh: 'foh',
  backline: 'backline',
  microphone: 'microphone',
  dynamic: 'dynamic',
  condensator: 'condensator',
  di_box: 'd.i.box',
  xlr_out: 'XLR_out',
  xlr_xlr: 'XLR_XLR',
  jack_jack: 'jack_jack',
  radio: 'radio',
  cable: 'cable',
  bass_amp: 'bass_amp',
  gtr_amp: 'gtr_amp',
  stand: 'stand',
  gtr_stand: 'gtr_stand',
  key_stand: 'key_stand',
  drum_stand: 'drum_stand',
  music_stand: 'music_stand',
  piano: 'piano',

  no_items: 'no_items', // deprecate adding equipment
} as const;

export type TagsKey = typeof tags[keyof typeof tags];
