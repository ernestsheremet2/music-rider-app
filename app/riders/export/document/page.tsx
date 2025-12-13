'use client';

import React, { FC, JSX } from 'react';
import { entityRelationsBuilder } from '@/helpers/entity-relations';
import { useSelector } from 'react-redux';
import { useGetEnhancedMonitorsState } from '@/redux/selectors/monitors-selectors';
import { getMusicians } from '@/redux/selectors/musicians-selectors';
import { getGroupInfoState } from '@/redux/selectors/group-info-selectors';
import { useI18n } from '@/hooks/use-i18n';
import { tags } from '@/data/old-structure/tags';
import InputList from '@/components/elements/input-list/inputList';
import { Card } from '@/components/ui/card';
import { usePDF } from 'react-to-pdf';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import {
  TypographyH2,
  TypographyH3,
  TypographyList,
  TypographyP,
} from '@/components/ui/typography';
import EquipmentSection from '@/app/riders/export/components/equipment-section';
import ContactCard from '@/app/riders/export/components/contact-card';
import ContentContainer from '@/components/elements/content-container';

const Page: FC = (): JSX.Element => {
  const { t } = useI18n();
  const { toPDF, targetRef } = usePDF({
    filename: 'page.pdf',
    method: 'open',
    page: {
      format: 'A4',
      margin: { top: 20, right: 20, bottom: 20, left: 20 },
    },
  });

  //

  const { generateMonitorTitle, haveMonitorMusician } = entityRelationsBuilder({
    onlyActiveChains: true,
    onlyWithMusicians: true,
  });

  //

  const monitors = useGetEnhancedMonitorsState();
  const monitorsWithMusicians = monitors?.filter(m => haveMonitorMusician(m.id));
  const monitorsList: string[] = monitorsWithMusicians.map(m => generateMonitorTitle(m));

  const musician = useSelector(getMusicians);
  const groupInfo = useSelector(getGroupInfoState);

  const soundEngineers = musician.filter(m => m.roleSlugs?.includes('sound-engineer'));
  const managers = musician.filter(m => m.roleSlugs?.includes('manager'));

  //

  return (
    <ContentContainer>
      <>
        <Card>
          {groupInfo.logoUrl && <Image src={groupInfo.logoUrl} alt={groupInfo.name ?? ''} />}
          <TypographyH2>{groupInfo.name}</TypographyH2>
        </Card>

        <Card>
          <TypographyH3>{t('paSystem')}</TypographyH3>
          <TypographyP>{t('defaultPASystemDescription', { returnObjects: true })}</TypographyP>
        </Card>

        {!!monitorsWithMusicians?.length && (
          <Card>
            <TypographyH3>{t('monitorLines')}</TypographyH3>
            <TypographyList items={monitorsList} ordered />
          </Card>
        )}

        <EquipmentSection title={t('backline')} tags={[tags.backline]} excludeTags={[tags.extra]} />
        {/*<li>Басовый комбик Gallien-Krueger, Ampeq, Hartke</li>*/}
        {/*<li>Гитарный комбик ENGL</li>*/}

        <EquipmentSection title={t('drumKit')} tags={[tags.drumkit]} excludeTags={[tags.extra]} />

        <EquipmentSection title={t('extras')} tags={[tags.extra]} />

        <EquipmentSection title={t('foh')} tags={[tags.foh]} />

        {/* TODO: refactor with FOH page*/}
        <Card>
          <TypographyH3 className={'text-center'}>{t('inputList')}</TypographyH3>

          <InputList />
        </Card>

        <Card>
          <TypographyH3>{t('contacts')}</TypographyH3>

          <div className={'flex *:basis-1/2'}>
            <div className={'flex flex-col'}>
              {soundEngineers.map((soundEngineer, index) => (
                <ContactCard key={index} title={t('soundEngineer')} member={soundEngineer} />
              ))}
            </div>

            <div className={'flex flex-col'}>
              {managers.map((manager, index) => (
                <ContactCard key={index} title={t('manager')} member={manager} />
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <TypographyH3>{t('comment')}</TypographyH3>

          <TypographyP>
            Замена микрофонов на типичные обсуждаема. Гитарный комбик ENGL мы везем с собой
          </TypographyP>
        </Card>

        <Card>
          <Button onClick={() => toPDF()}>{t('common.downloadPdf')}</Button>
        </Card>
        {/*  <SavePdfButton contentHtml={html + htmlComments} />*/}
      </>
    </ContentContainer>
  );
};

export default Page;
