import { TagsKey } from '@/data/old-structure/tags';

export type IdType = string; // & { _brand: 'id' };

type InputsType = 'jack' | 'XLR' | 'RCA' | 'mini-Jack' | 'acoustic';
type OutputType = 'jack' | 'XLR' | 'RCA' | 'mini-Jack' | 'acoustic';

export interface EquipmentItem {
  id: IdType; // required!
  slugs: string[]; // rename to categories
  tags?: TagsKey[]; // TagsKey
  name: LocaleText;
  descr?: string;
  connect?: string;
  picture?: string;
  isFavorite?: boolean;
  inputs?: InputsType[];
  outputs?: OutputType[];
}

export interface EquipmentSetup {
  position?: {
    top: number;
    left: number;
    width: number;
  };
  count?: number; // undefined = 1 - temporary
  acceptSimilar?: boolean;
  exceptedTag?: string;
  exceptedCountItems?: number;
}

export type EquipmentItemInRider = EquipmentItem & EquipmentSetup;

export interface RiderChain {
  id: IdType;
  order?: number;
  musicianIds?: IdType[];
  monitorIds?: IdType[];
  instrument: EquipmentItemInRider; // soundSource, источник звука, инструмент(барабаны - инструмент массив)
  equipment?: EquipmentItemInRider; // необходимое оборудование от площадки
  // TODO microphones -> sources
  microphones?: EquipmentItemInRider[]; // takeBy, тип и количество микрофонов,
  connect?: EquipmentItemInRider[]; // другой интерфейс!! тип подключения
  stands?: EquipmentItemInRider[]; // тип и количество стоек
  extensions?: EquipmentItemInRider[]; // дополнительное оборудование
  monitors?: MonitorLine[]; // calculate value
  isActive: boolean;

  nested?: RiderChain[]; // for drums for example
}

export interface EnhancedRiderChain extends RiderChain {
  musicians?: GroupMember[]; // calculate value
}

export const actionTypeIcons = {
  add: 'add-circle',
  edit: 'edit',
} as const;

export interface ListSectionProps {
  data?: ListSectionItem[];
  title?: string;
  actionType?: keyof typeof actionTypeIcons;
  actionIcon?: string;
  handlerPressAction?: () => void;
  handlerPressItem?: (index?: number) => void;
  // showDisabled?: boolean,
  selectedIndexes?: number[];
}

export interface ListSectionItem {
  id?: IdType;
  title: string;
  descr: string;
  trumbUrl?: string;
  avatarUrl?: string;
  rightText?: string;
  // rightIcon?: string,
  is_hidden?: boolean;
  // is_favorite?: boolean,
}

export type MemberRole = 'manager' | 'sound-engineer';

export type RoleItem = {
  slug: MemberRole;
  label: LocaleText;
};

export interface GroupMember {
  id: IdType;
  fullName: string;
  roleSlugs?: MemberRole[];
  avatarUrl?: string;
  phone?: string;
  email?: string;
}

export interface MonitorLine {
  id: IdType;
  customName?: string;
  equipmentId?: IdType;
  equipment?: EquipmentItemInRider;
}

export type Options<T> = {
  label: string;
  value: T;
}[];

export type LocaleText<T = string> = [eng: T, rus?: T, china?: T];
export type LanguageType = 'ru' | 'en' | 'chine';

// ------

export interface InputListDataItem {
  channel: number | string;
  label: string;
  micType: string; // temporary
  stand: string;
}
