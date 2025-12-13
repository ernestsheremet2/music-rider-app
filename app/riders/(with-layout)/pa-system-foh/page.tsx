'use client';

import { useGetRiderEnhState } from '@/redux/selectors/rider-selectors';
import React, { FC, JSX } from 'react';
import { tags } from '@/data/old-structure/tags';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { TypographyH3, TypographySmall } from '@/components/ui/typography';
import { useI18n } from '@/hooks/use-i18n';
import { ListSection } from '@/components/elements/list-section/list-section';
import SwitchField from '@/components/elements/form/switch-field';
import { Card } from '@/components/ui/card';
import { useTranslation } from 'react-i18next';
import InputList from '@/components/elements/input-list/inputList';
import ContentContainer from '@/components/elements/content-container';

const Page: FC = (): JSX.Element => {
  const { t } = useI18n();
  const riderState = useGetRiderEnhState();
  const mixer = riderState.find(ch => ch.equipment?.tags?.includes(tags.mixer))?.equipment;

  const { equipmentToListDataAdapter } = adaptersBuilder({ riderState });

  return (
    <ContentContainer>
      <Card>
        <TypographyH3 className={'text-center'}>{t('paSystem')}</TypographyH3>
        {/* TODO: use mardown text */}
        <TypographySmall>
          {t('defaultPASystemDescription', { returnObjects: true })}
        </TypographySmall>

        {mixer && (
          <>
            <div>
              <ListSection
                title={t('mixerConsole')}
                data={equipmentToListDataAdapter([mixer])}
                actionType={'edit'}
                handlerPressAction={() => undefined}
              />
            </div>

            <SwitchField label={t('needIpad')} defaultChecked={false} onChange={() => undefined} />
          </>
        )}
      </Card>

      <Card>
        <TypographyH3 className={'text-center'}>{t('inputList')}</TypographyH3>

        <InputList />
      </Card>

      {/*<DevCommentSection*/}
      {/*  html={`*/}
      {/*    <p>Input list - drag drop переместить последовательность. По умолчанию - правило "последовательность инструментов"(настройки)</p>*/}
      {/*  `}*/}
      {/*/>*/}
    </ContentContainer>
  );
};

export default Page;
