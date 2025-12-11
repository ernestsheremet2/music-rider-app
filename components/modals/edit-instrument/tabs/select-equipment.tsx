import React, { FC, JSX, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { contextEditInstrumentModalParams } from '@/components/modals/edit-instrument/edit-instrument-modal';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { useGetRiderEnhChain } from '@/redux/selectors/rider-selectors';
import { EnhancedRiderChain, EquipmentItem, EquipmentItemInRider } from '@/types/old_types';
import { mainBD } from '@/data/old-structure/main-bd';
import { changeEquipment } from '@/redux/slices/rider-slice';
import { getIsChainKeyObject } from '@/helpers/helpers';
import { ListSection } from '@/components/elements/list-section/list-section';
import { useI18n } from '@/hooks/use-i18n';
import InputField from '@/components/elements/form/input-field';
import { DialogFooterActions } from '@/components/modals/entity/dialog-footer-actions';

interface SelectEquipmentProps {
  goBack: () => void;
}

const SelectEquipment: FC<SelectEquipmentProps> = ({ goBack }): JSX.Element => {
  const { chainId, equipmentSlug, equipmentTag, tapIndex } = contextEditInstrumentModalParams;
  if (!chainId) throw new Error('chainId in not defined');
  if (!equipmentSlug) throw new Error('equipmentSlug in not defined');

  const { t } = useI18n();
  const dispatch = useDispatch();

  const { equipmentToListDataAdapter } = adaptersBuilder({});

  const currentChain: EnhancedRiderChain | undefined = useGetRiderEnhChain(chainId);

  const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);

  const newEquipments: EquipmentItem[] = mainBD.filter(
    item =>
      item.slugs.includes(equipmentSlug) &&
      (equipmentTag ? item.tags?.includes(equipmentTag) : true),
  );

  const newEquipmentListData = equipmentToListDataAdapter(newEquipments);

  const handlerPress = (index: number) => {
    setSelectedIndexes([index]);
  };

  const handlerSave = () => {
    dispatch(
      changeEquipment({
        chainId,
        equipmentSlug,
        newEquipment: newEquipments[selectedIndexes[0]],
        index: tapIndex,
      }),
    );
  };

  useEffect(() => {
    const isObject = getIsChainKeyObject(equipmentSlug);

    const currentEqId = isObject
      ? (currentChain?.[equipmentSlug] as EquipmentItemInRider | undefined)?.id
      : tapIndex &&
        (currentChain?.[equipmentSlug] as EquipmentItemInRider[] | undefined)?.[tapIndex]?.id;

    if (!currentEqId) {
      setSelectedIndexes([]);
      return;
    }

    const initIndex = newEquipmentListData.findIndex(eq => eq.id === currentEqId);
    setSelectedIndexes([initIndex]);
  }, [chainId, equipmentSlug, equipmentTag, tapIndex]);

  return (
    <div className="grid gap-4">
      <ListSection
        data={newEquipmentListData}
        title={t('selectEquipment')}
        handlerPressItem={handlerPress}
        selectedIndexes={selectedIndexes}
      />

      <InputField
        label={t('comment')}
        placeholder={t('comment')}
        defaultValue={'Желательно не предлагать говно комбики марки Laney'}
        onChange={() => undefined}
      />

      {/*<Spacer size={50} />*/}

      {/*<DevCommentSection*/}
      {/*  html={`*/}
      {/* <p>Страница для выбора любого оборудования - музыканта, микрофоны, стойки, шнуры и т.д</p>*/}
      {/*  <p>Действия:</p>*/}
      {/*  <p>выбор оборудования</p>*/}
      {/*  <p>метка "любимое" (премиум)</p>*/}
      {/*  <p>Кнопка "Подробнее", которая открывает страницу с описанием оборудования и !!!!звукорежиссерскими рекомендациями!!!</p>*/}
      {/*`}*/}
      {/*/>*/}

      <DialogFooterActions handlerTargetAction={handlerSave} goBack={goBack} />
    </div>
  );
};

export default SelectEquipment;
