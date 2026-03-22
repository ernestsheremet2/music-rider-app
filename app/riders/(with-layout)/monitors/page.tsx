'use client';

import React, { FC, JSX } from 'react';
import { useDispatch } from 'react-redux';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { useGetEnhancedMonitorsState } from '@/redux/selectors/monitors-selectors';
import { generateID } from '@/helpers/bd-helpers';
import { addMonitorLine } from '@/redux/slices/monitors-slice';
import { ListSection } from '@/components/elements/list-section/list-section';
import { useI18n } from '@/hooks/use-i18n';
import { Card } from '@/components/ui/card';
import FlexSizeWrapper from '@/components/flex-size-wrapper';
import { updateModalsSetting } from '@/redux/slices/dynamic-app-state-slice';
import { ModalNames } from '@/components/modals/entity/type';
import ContentContainer from '@/components/elements/content-container';
import { useGetRiderEnhState } from '@/redux/selectors/rider-selectors';

const Page: FC = (): JSX.Element => {
  const { t } = useI18n();
  const dispatch = useDispatch();
  const riderState = useGetRiderEnhState();

  const { monitorsToListDataAdapter } = adaptersBuilder({ riderState, onlyActiveChains: true });

  const monitors = useGetEnhancedMonitorsState();
  const monitorsListData = monitorsToListDataAdapter(monitors);

  //

  const handlerAddMonitorLine = () => {
    const id = generateID();
    dispatch(addMonitorLine({ id }));

    dispatch(
      updateModalsSetting({
        currentModalName: ModalNames.EditMonitor,
        params: {
          entityId: id,
        },
      }),
    );
  };

  const handlerPress = (index: number): void => {
    const id = monitorsListData[index].id;

    dispatch(
      updateModalsSetting({
        currentModalName: ModalNames.EditMonitor,
        params: {
          entityId: id,
        },
      }),
    );
  };

  return (
    <ContentContainer>
      <Card>
        <FlexSizeWrapper>
          <ListSection
            title={t('monitorLines')}
            data={monitorsListData}
            actionType={'add'}
            handlerPressAction={handlerAddMonitorLine}
            handlerPressItem={handlerPress}
          />
        </FlexSizeWrapper>
      </Card>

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
      {/*  <p>При добавлении музыканта - добавляется мониторная линия</p>*/}
      {/*  <p>Линия может быть на несколько человек, либо несколько линий на одного человека.</p>*/}
      {/*  <p>Можно выбрать несколько линий(долгим нажатием) и объединить.</p>*/}
      {/*  <p>В любом случае - мониторы через человека прикрепляются к инструментам(для авто нейминга - drums, bass, vox - можно переименовать)</p>*/}
      {/*`}*/}
      {/*/>*/}
    </ContentContainer>
  );
};

export default Page;
