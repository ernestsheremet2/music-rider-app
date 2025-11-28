import { useGetRiderEnhState } from '@/redux/selectors/rider-selectors';
import React, { FC, useState } from 'react';
import { useDispatch } from 'react-redux';
import { entityRelationsBuilder } from '@/helpers/entity-relations';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { useMonitorService } from '@/hooks/data-hooks/use-monitor-service';
import { useGetEnhancedMonitorLine } from '@/redux/selectors/monitors-selectors';
import { getEqInBDById } from '@/data/old-structure/main-bd';
import { setMonitorNameById } from '@/redux/slices/monitors-slice';
import { ListSection } from '@/components/elements/list-section/list-section';
import { DialogFooterActions } from '@/components/modals/entity/dialog-footer-actions';
import { useCloseModal } from '@/components/modals/entity/use-close-modal';
import { useI18n } from '@/hooks/use-i18n';
import InputField from '@/components/elements/form/input-field';

interface EditMonitorProps {
  monitorId: string;
  handlerEditEquipment: () => void;
  handlerEditMusicians: () => void;
  handlerEditInstruments: () => void;
}

export const EditMonitor: FC<EditMonitorProps> = ({
  monitorId,
  handlerEditEquipment,
  handlerEditMusicians,
  handlerEditInstruments,
}) => {
  const { t } = useI18n();
  const dispatch = useDispatch();

  const riderState = useGetRiderEnhState();

  const { getChainsByMonitorId, generateMonitorTitle, getMusiciansByChainIds } =
    entityRelationsBuilder({
      riderState,
      onlyActiveChains: true,
    });

  const { chainsToDataListAdapter, equipmentToListDataAdapter, musiciansToListDataAdapter } =
    adaptersBuilder({
      riderState,
      onlyActiveChains: true,
    });

  const { handlerDeleteMonitor } = useMonitorService(riderState, monitorId);
  const { triggerCloseModal } = useCloseModal();

  //

  const [customName, setCustomName] = useState<string | undefined>(undefined);

  const monitorLine = useGetEnhancedMonitorLine(monitorId);
  if (!monitorLine) throw new Error('Monitor Line not found');

  const currentChains = getChainsByMonitorId(monitorId);
  const currentChainsData = chainsToDataListAdapter(currentChains);

  const musicians = getMusiciansByChainIds(currentChains.map(ch => ch.id));
  const musiciansData = musiciansToListDataAdapter(musicians);
  const equipment = monitorLine.equipmentId && getEqInBDById(monitorLine.equipmentId);

  //

  const handlerSave = () => {
    if (customName) {
      dispatch(setMonitorNameById({ id: monitorId, customName }));
    }
  };

  //

  if (!monitorLine) {
    return <></>;
  }

  return (
    <>
      <div className="grid gap-4">
        <ListSection
          data={equipment ? equipmentToListDataAdapter([equipment]) : []}
          title={t('equipment')}
          actionType={'edit'}
          handlerPressAction={handlerEditEquipment}
          handlerPressItem={handlerEditEquipment}
        />

        <ListSection
          data={musiciansData}
          title={t('musicians')}
          actionType={'edit'}
          handlerPressAction={handlerEditMusicians}
        />

        <ListSection
          data={currentChainsData}
          title={t('instruments')}
          actionType={'edit'}
          handlerPressAction={handlerEditInstruments}
        />

        <InputField
          label={t('customMonitorLineName')}
          placeholder={t('customMonitorLineName')}
          defaultValue={monitorLine?.customName ?? ''}
          onChange={setCustomName}
        />

        {/*<Spacer size={50} />*/}

        {/*<DevCommentSection*/}
        {/*  html={`*/}
        {/*  <p>Свайп - удалить</p>*/}
        {/*  <p>Если участник задействован в другой мониторной линии - вопрос - открепить? - и после подтверждения - переназначение</p>*/}
        {/*  <p>Участник может быть в не более, чем 2-х мониторных линиях, при условии, что они уникальные только для него(барабанщик - напольный монитор и в наушники клик)</p>*/}
        {/*  <p>Участник может быть задействован в в другой мониторной линии, если там есть другие участники, которые больше не задействованы в других мониторных линиях.</p>*/}
        {/*  <p>Если участник остался без мониторной линии - об этом выдаётся сообщение при покидании страницы мониторы.</p>*/}
        {/*`}*/}
        {/*/>*/}

        <DialogFooterActions
          handlerTargetAction={handlerSave}
          handlerDelete={handlerDeleteMonitor}
          goBack={triggerCloseModal}
        />
      </div>
    </>
  );
};
