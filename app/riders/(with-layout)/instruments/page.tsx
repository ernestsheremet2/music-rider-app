'use client';

import React, { FC, JSX } from 'react';
import { useDispatch } from 'react-redux';
import { useGetRiderEnhState } from '@/redux/selectors/riderSelectors';
import { entityRelationsBuilder } from '@/helpers/entity_relations';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { IdType, ListSectionItem } from '@/types/old_types';
import { ListSection } from '@/components/elements/list-section/list-section';
import { Card } from '@/components/ui/card';
import { useI18n } from '@/hooks/useI18n';

// TODO Иконки активных инструментов - цветные.
const Page: FC = (): JSX.Element => {
  const { t } = useI18n();

  const dispatch = useDispatch();
  const riderState = useGetRiderEnhState();

  // const { hideNotActive, hideWithoutMusicians } =
  //   useSelector(getAppSettings).screens[InfoRoutes.INSTRUMENTS];
  const hideNotActive = false;
  const hideWithoutMusicians = false;

  const { getChainByInstrumentId } = entityRelationsBuilder({
    riderState,
    onlyActiveChains: hideNotActive,
    onlyWithMusicians: hideWithoutMusicians,
  });
  const { chainsToDataListAdapter } = adaptersBuilder({
    riderState,
    onlyActiveChains: hideNotActive,
    onlyWithMusicians: hideWithoutMusicians,
  });
  const instrumentsData: ListSectionItem[] = chainsToDataListAdapter();

  //

  // const onChangeHideInactiveInstr = (checked: boolean) => {
  //   dispatch(updateInstrumentsPageSetting({ hideNotActive: checked }));
  // };
  //
  // const onChangeHideUnassignedInstr = (checked: boolean) => {
  //   dispatch(updateInstrumentsPageSetting({ hideWithoutMusicians: checked }));
  // };

  //

  const handlerPressAddInstrument = () => {
    //
  };

  const handlerPressItem = (index: number) => {
    const id: IdType = instrumentsData?.[index]?.id;
    //
  };

  return (
    <div className={'container flex flex-col gap-y-4'}>
      <Card>
        <ListSection
          title={t('instruments')}
          data={instrumentsData}
          // showDisabled={!hideNotActiveElem}
          handlerPressAction={handlerPressAddInstrument}
          handlerPressItem={handlerPressItem}
        />

        {/*<SwitchSection*/}
        {/*  defaultIsChecked={hideNotActive}*/}
        {/*  label={locale(txts.HIDE_INACTIVE_INSTRUMENTS)}*/}
        {/*  onChange={onChangeHideInactiveInstr}*/}
        {/*/>*/}

        {/*<SwitchSection*/}
        {/*  defaultIsChecked={hideWithoutMusicians}*/}
        {/*  label={locale(txts.HIDE_UNASSIGNED_INSTRUMENTS)}*/}
        {/*  onChange={onChangeHideUnassignedInstr}*/}
        {/*/>*/}

        {/*<DevCommentSection*/}
        {/*  html={`*/}
        {/*  <p>Иконки активных инструментов - цветные.</p>*/}
        {/*  <p>Свайп - удалить</p>*/}
        {/*`}*/}
        {/*/>*/}
      </Card>
    </div>
  );
};

export default Page;
