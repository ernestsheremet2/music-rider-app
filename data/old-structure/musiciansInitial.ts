import { GroupMember } from '@/types/old_types';

export const emptyMusician: Omit<GroupMember, 'id'> = {
  fullName: '',
};

// TODO onGetState - paste role
export const musiciansInitial: GroupMember[] = [
  {
    id: '0',
    fullName: 'Александр Рожков',
    avatarUrl:
      'https://sheremetrecords.com/musicrider-ionic/img/uL3AB7xAPcM.jpgsize1280x853quality96sign38cb3633bcdae7476664e19c19b71d86typealbum',
  },
  {
    id: '1',
    fullName: 'Константин Бобков',
    roleSlugs: ['manager'],
    avatarUrl:
      'https://sheremetrecords.com/musicrider-ionic/img/ERZawQhzRhY.jpgsize1280x720quality96sign249a0fa2060b8a01fe6873c1bc4e5b72typealbum',
    phone: '+7987654321',
    email: 'kostya@mail.ru',
  },
  {
    id: '2',
    fullName: 'Эрнест Шеремет',
    roleSlugs: ['sound-engineer'],
    avatarUrl:
      'https://sheremetrecords.com/musicrider-ionic/img/oIScfRuThmxXb9gp5IoQ_8rQyRivvgko.jpg',
    phone: '+79633062201',
    email: 'ernest22@mail.ru',
    // rule - sound engineer need fill phone
  },
  {
    id: '3',
    fullName: 'Олег Полевщиков',
    avatarUrl:
      'https://sheremetrecords.com/musicrider-ionic/img/pSUXmVQJS4b3GIILPrxJ_IrLhQBaGqIw.jpg',
  },
  {
    id: '4',
    fullName: 'Яна Заводовская',
    avatarUrl:
      'https://sun9-54.userapi.com/impg/GPnM6fHChUPUPKqYUwdIF-TbEM158iTR6OFnBw/5HOqodnQhPo.jpg?size=852x1280&quality=96&sign=085c2052f547c49e11c7f27450de6176&type=album',
  },
  {
    id: '5',
    fullName: 'Илья Леонтьев',
    avatarUrl:
      'https://sun9-14.userapi.com/impg/rSno0Cai1ySf-pYG3B4tlT0ZaUlNTRukEKbYOQ/zaJ8_oUoJyQ.jpg?size=1920x1280&quality=95&sign=7f207aeb0c2470dbd8d617a86da943bc&c_uniq_tag=afTW-tQw7q7TtEc70RH3DWWz0413mLsTSKRzs4HZK3s&type=album',
  },
];
