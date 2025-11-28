'use client';

import React, { FC, JSX } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useGetRiderEnhState } from '@/redux/selectors/rider-selectors';
import { entityRelationsBuilder } from '@/helpers/entity-relations';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { IdType, ListSectionItem } from '@/types/old_types';
import { ListSection } from '@/components/elements/list-section/list-section';
import { Card } from '@/components/ui/card';
import { useI18n } from '@/hooks/use-i18n';
import { getAppSettings } from '@/redux/selectors/app-state-selectors';
import { updateModalsSetting } from '@/redux/slices/dynamic-app-state-slice';
import { updateInstrumentsPageSetting } from '@/redux/slices/app-state-slice';
import SwitchFields from '@/components/elements/form/switch-fields';
import FlexSizeWrapper from '@/components/flex-size-wrapper';
import { ModalNames } from '@/components/modals/entity/type';

// TODO Иконки активных инструментов - цветные.
const Page: FC = (): JSX.Element => {
  const { t } = useI18n();

  const dispatch = useDispatch();
  const riderState = useGetRiderEnhState();

  const { hideNotActive, hideWithoutMusicians } = useSelector(getAppSettings).pageInstrument;

  // const { getChainByInstrumentId } = entityRelationsBuilder({
  //   riderState,
  //   onlyActiveChains: hideNotActive,
  //   onlyWithMusicians: hideWithoutMusicians,
  // });

  const { chainsToDataListAdapter } = adaptersBuilder({
    riderState,
    onlyActiveChains: hideNotActive,
    onlyWithMusicians: hideWithoutMusicians,
  });
  const instrumentsData: ListSectionItem[] = chainsToDataListAdapter();

  //

  const onChangeHideInactiveInstr = (checked: boolean) => {
    dispatch(updateInstrumentsPageSetting({ hideNotActive: checked }));
  };

  const onChangeHideUnassignedInstr = (checked: boolean) => {
    dispatch(updateInstrumentsPageSetting({ hideWithoutMusicians: checked }));
  };

  //

  const handlerPressAddInstrument = () => {
    //
  };

  const handlerPressItem = (index: number) => {
    const id: IdType = instrumentsData?.[index]?.id;

    dispatch(
      updateModalsSetting({
        currentModalName: ModalNames.EditInstrument,
        params: {
          entityId: id,
          title: instrumentsData.find(i => i.id === id)?.title,
        },
      }),
    );
  };

  return (
    <div className={'container flex flex-col gap-y-4'}>
      <Card>
        <SwitchFields
          defaultChecked={hideNotActive}
          label={t('hideInactiveInstruments')}
          onChange={onChangeHideInactiveInstr}
        />

        <SwitchFields
          defaultChecked={hideWithoutMusicians}
          label={t('hideUnassignedInstruments')}
          onChange={onChangeHideUnassignedInstr}
        />
      </Card>

      <Card>
        <FlexSizeWrapper>
          <ListSection
            title={t('instruments')}
            data={instrumentsData}
            // showDisabled={!hideNotActiveElem}
            handlerPressAction={handlerPressAddInstrument}
            handlerPressItem={handlerPressItem}
          />
        </FlexSizeWrapper>
      </Card>

      {/*<DevCommentSection*/}
      {/*  html={`*/}
      {/*  <p>Иконки активных инструментов - цветные.</p>*/}
      {/*  <p>Свайп - удалить</p>*/}
      {/*`}*/}
      {/*/>*/}
    </div>
  );
};

export default Page;
