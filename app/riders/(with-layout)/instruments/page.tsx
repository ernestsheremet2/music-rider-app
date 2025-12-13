'use client';

import React, { FC, JSX } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useGetRiderEnhState } from '@/redux/selectors/rider-selectors';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { IdType, ListSectionItem } from '@/types/old_types';
import { ListSection } from '@/components/elements/list-section/list-section';
import { Card } from '@/components/ui/card';
import { useI18n } from '@/hooks/use-i18n';
import { getAppSettings } from '@/redux/selectors/app-state-selectors';
import { updateModalsSetting } from '@/redux/slices/dynamic-app-state-slice';
import { updateInstrumentsPageSetting } from '@/redux/slices/app-state-slice';
import SwitchField from '@/components/elements/form/switch-field';
import FlexSizeWrapper from '@/components/flex-size-wrapper';
import { ModalNames } from '@/components/modals/entity/type';
import ContentContainer from '@/components/elements/content-container';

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
    dispatch(
      updateModalsSetting({
        currentModalName: ModalNames.EditInstrument,
        params: {
          entityId: undefined,
          title: t('createNewInstrument'),
          mode: 'create',
        },
      }),
    );
  };

  const handlerPressItem = (index: number) => {
    const chainId: IdType = instrumentsData?.[index]?.id;
    if (!chainId) throw new Error('Current instrument have no id');

    dispatch(
      updateModalsSetting({
        currentModalName: ModalNames.EditInstrument,
        params: {
          entityId: chainId,
          title: instrumentsData.find(i => i.id === chainId)?.title,
          mode: 'update',
        },
      }),
    );
  };

  return (
    <ContentContainer>
      <Card>
        <SwitchField
          defaultChecked={hideNotActive}
          label={t('hideInactiveInstruments')}
          onChange={onChangeHideInactiveInstr}
        />

        <SwitchField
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
            actionType={'add'}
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
    </ContentContainer>
  );
};

export default Page;
