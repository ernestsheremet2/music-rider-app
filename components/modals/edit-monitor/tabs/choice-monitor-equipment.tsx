import React, { FC, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { mainBD } from '@/data/old-structure/main-bd';
import { EquipmentItem, MonitorLine } from '@/types/old_types';
import { slugs } from '@/data/old-structure/slugs';
import { setMonitorEquipment } from '@/redux/slices/monitors-slice';
import { ListSection } from '@/components/elements/list-section/list-section';
import { useI18n } from '@/hooks/use-i18n';
import { DialogFooterActions } from '@/components/modals/entity/dialog-footer-actions';

interface ChoiceMonitorEquipmentProps {
  monitorLine: MonitorLine;
  goBack: () => void;
}

const ChoiceMonitorEquipment: FC<ChoiceMonitorEquipmentProps> = ({ monitorLine, goBack }) => {
  const { t } = useI18n();
  const dispatch = useDispatch();

  const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);

  const { equipmentToListDataAdapter } = adaptersBuilder({});

  const monitorEquipment: EquipmentItem[] = mainBD.filter(item =>
    item.slugs.includes(slugs.monitors),
  );

  const newEquipmentListData = equipmentToListDataAdapter(monitorEquipment);

  const handlerPress = (index: number) => {
    setSelectedIndexes([index]);
  };

  const handlerSave = () => {
    dispatch(
      setMonitorEquipment({
        monitorId: monitorLine.id,
        equipmentId: newEquipmentListData[selectedIndexes[0]].id,
      }),
    );
  };

  useEffect(() => {
    const initIndex = newEquipmentListData.findIndex(eq => eq.id === monitorLine.equipmentId);
    setSelectedIndexes([initIndex]);
  }, []);

  return (
    <div className="grid gap-4">
      <ListSection
        data={newEquipmentListData}
        title={t('selectEquipment')}
        handlerPressItem={handlerPress}
        selectedIndexes={selectedIndexes}
      />

      <DialogFooterActions
        isTargetActionDisabled={false} // if not changed
        handlerTargetAction={handlerSave}
        goBack={goBack}
      />
    </div>
  );
};

export default ChoiceMonitorEquipment;
