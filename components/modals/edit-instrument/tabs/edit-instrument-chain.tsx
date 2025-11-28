import { useGetRiderEnhChain } from '@/redux/selectors/rider-selectors';
import React, { FC, JSX, useState } from 'react';
import { useDispatch } from 'react-redux';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { RiderChain } from '@/types/old_types';
import { changeInstrumentName, changeIsActive, deleteChain } from '@/redux/slices/rider-slice';
import { locale } from '@/helpers/locale';
import { contextEditInstrumentModalParams } from '@/components/modals/edit-instrument/edit-instrument-modal';
import { ListSection } from '@/components/elements/list-section/list-section';
import { useI18n } from '@/hooks/use-i18n';
import { slugs } from '@/data/old-structure/slugs';
import { tags, TagsKey } from '@/data/old-structure/tags';
import SwitchFields from '@/components/elements/form/switch-fields';
import InputField from '@/components/elements/form/input-field';
import { DialogFooterActions } from '@/components/modals/entity/dialog-footer-actions';
import { useCloseModal } from '@/components/modals/entity/use-close-modal';
import { useCountRender } from '@/hooks/use-count-render';

interface EditInstrumentChainProps {
  handlerSelectMusician: () => void;
  handlerSelectEquipment: () => void;
}

const EditInstrumentChain: FC<EditInstrumentChainProps> = ({
  handlerSelectMusician,
  handlerSelectEquipment,
}): JSX.Element => {
  useCountRender('EditInstrumentChain');

  const { chainId } = contextEditInstrumentModalParams;

  if (!chainId) throw new Error('currentInstrumentId in not defined');

  const { t } = useI18n();
  const dispatch = useDispatch();

  const [isOptimizedView, setOptimizedView] = useState(false);
  const [customName, setCustomName] = useState<string | undefined>(undefined);

  const { triggerCloseModal } = useCloseModal();
  const chain = useGetRiderEnhChain(chainId);

  //

  const { musiciansToListDataAdapter, equipmentToListDataAdapter } = adaptersBuilder({
    onlyActiveChains: true,
  });

  const musiciansListData = musiciansToListDataAdapter(chain?.musicians ?? []);
  const equipmentListData = equipmentToListDataAdapter([chain?.equipment || []].flat());
  const microphonesListData = equipmentToListDataAdapter(chain?.microphones);
  const standsListData = equipmentToListDataAdapter(chain?.stands);
  const extensionsListData = equipmentToListDataAdapter(chain?.extensions);

  //

  const handlerPressEquipment = (
    slug: keyof RiderChain,
    tag: TagsKey | undefined,
    tapIndex?: number,
  ) => {
    Object.assign(contextEditInstrumentModalParams, {
      // chainId: currentInstrumentId,
      equipmentSlug: slug,
      equipmentTag: tag,
      tapIndex,
    });

    handlerSelectEquipment();
  };

  const handlerToggleActive = (checked: boolean) => {
    dispatch(changeIsActive({ chainId: chainId, isActive: checked }));
  };

  const handlerSave = () => {
    if (customName) {
      dispatch(
        changeInstrumentName({
          chainId: chainId,
          name: customName,
        }),
      );
    }
  };

  const handlerDeleteInstrument = () => {
    dispatch(deleteChain(chainId));
  };

  if (!chain) {
    return <></>;
  }

  return (
    <div className="grid gap-4">
      <div className={'space-y-4'}>
        {/*<Center mb={4}>*/}
        {/*  <Heading>{locale(chain.instrument.name)}</Heading>*/}
        {/*</Center>*/}

        {!musiciansListData?.length && isOptimizedView ? (
          <></>
        ) : (
          <ListSection
            title={t('musician')}
            data={musiciansListData}
            actionType={'edit'}
            handlerPressAction={handlerSelectMusician}
          />
        )}

        {!equipmentListData.length && isOptimizedView ? (
          <></>
        ) : (
          <ListSection
            title={t('equipment')}
            data={equipmentListData}
            actionType={'edit'}
            handlerPressAction={() =>
              handlerPressEquipment(slugs.equipment, chain?.equipment?.exceptedTag)
            }
          />
        )}

        {!microphonesListData?.length && isOptimizedView ? (
          <></>
        ) : (
          <>
            <ListSection
              title={t('soundSource')}
              data={microphonesListData}
              // rightText: 'DirectOut',
              actionType={'edit'}
              handlerPressAction={() =>
                handlerPressEquipment(
                  slugs.microphones,
                  chain?.microphones?.[0]?.exceptedTag || tags.microphone,
                )
              }
              handlerPressItem={tapIndex =>
                handlerPressEquipment(
                  slugs.microphones,
                  chain?.microphones?.[0]?.exceptedTag || tags.microphone,
                  tapIndex,
                )
              }
            />

            {/*<SwitchSection label={locale(txts.WATCH_ANALOG)} onChange={() => undefined} />*/}
          </>
        )}

        {!standsListData?.length && isOptimizedView ? (
          <></>
        ) : (
          <ListSection
            title={t('stands')}
            data={standsListData}
            actionType={'edit'}
            handlerPressAction={
              standsListData?.length > 2
                ? undefined
                : () => handlerPressEquipment(slugs.stands, tags.stand)
            }
            handlerPressItem={tapIndex => handlerPressEquipment(slugs.stands, tags.stand, tapIndex)}
          />
        )}

        {!extensionsListData?.length && isOptimizedView ? (
          <></>
        ) : (
          <ListSection
            title={t('extras')}
            data={extensionsListData}
            actionType={'edit'}
            handlerPressAction={() =>
              handlerPressEquipment(
                slugs.extensions,
                chain?.extensions?.[0]?.exceptedTag || tags.extra,
              )
            }
            handlerPressItem={tapIndex =>
              handlerPressEquipment(
                slugs.extensions,
                chain?.extensions?.[0]?.exceptedTag || tags.extra,
                tapIndex,
              )
            }
          />
        )}

        <SwitchFields
          defaultChecked={isOptimizedView}
          label={t('optimizeView')}
          onChange={setOptimizedView}
        />

        <SwitchFields
          defaultChecked={chain.isActive}
          label={t('active')}
          onChange={handlerToggleActive}
        />

        <InputField
          label={t('customInstrumentName')}
          placeholder={t('customInstrumentName')}
          defaultValue={locale(chain.instrument.name) ?? ''}
          onChange={setCustomName}
        />

        {/*<DevCommentSection*/}
        {/*  html={`*/}
        {/*<p>Инструмент - подтягивает оборудование и выбор оборудования</p>*/}
        {/*  <p>Оборудование подтягивает источники звука.</p>*/}
        {/*  <p>Выбираешь Инструмент барабаны - появляется опция мультиканальности. И с клавишами также. У баса тоже могут быть три*/}
        {/*    источника с DI. И опция - скрыть неиспользованные каналы.</p>*/}
        {/*  <p>Свайп - свое/не своё оборудование(решить очевиднее)</p>*/}
        {/*  <p>Но по умолчанию предлагается простая схема. Простой пресет. Выбор пресета - премиум функция</p>*/}
        {/*  <p>"Оптимизировать" - скрывает неиспользованные выходы, объединять идентичное оборудование - share 2шт, stands 2 шт и*/}
        {/*    т.д. Появляется, когда есть чо оптимизировать(или всегда торчит?)</p>*/}
        {/*`}*/}
        {/*/>*/}
      </div>

      <DialogFooterActions
        handlerTargetAction={handlerSave}
        handlerDelete={handlerDeleteInstrument}
        goBack={triggerCloseModal}
      />
    </div>
  );
};

export default EditInstrumentChain;
