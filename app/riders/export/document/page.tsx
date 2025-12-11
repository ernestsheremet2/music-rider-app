'use client';

import React, { FC, JSX } from 'react';
import { entityRelationsBuilder } from '@/helpers/entity-relations';
import { useSelector } from 'react-redux';
import { useGetEnhancedMonitorsState } from '@/redux/selectors/monitors-selectors';
import { getMusicians } from '@/redux/selectors/musicians-selectors';
import { getGroupInfoState } from '@/redux/selectors/group-info-selectors';
import {
  getHtmlSubtitle,
  getHtmlTitle,
  useGetEquipmentHtmlListByTags,
} from '@/helpers/generate-html-helpers';
import { useI18n } from '@/hooks/use-i18n';
import { tags } from '@/data/old-structure/tags';
import InputList from '@/components/elements/input-list/inputList';
import { Card } from '@/components/ui/card';
import { usePDF } from 'react-to-pdf';
import { Button } from '@/components/ui/button';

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

  const monitors = useSelector(useGetEnhancedMonitorsState);
  const monitorsWithMusicians = monitors?.filter(m => haveMonitorMusician(m.id));

  const musician = useSelector(getMusicians);
  const groupInfo = useSelector(getGroupInfoState);

  const soundEngineers = musician.filter(m => m.roleSlugs?.includes('sound-engineer'));
  const managers = musician.filter(m => m.roleSlugs?.includes('manager'));

  const htmlGroupInfo = `
    <div style="text-align: center">
      <img src="${groupInfo.logoUrl}" width="300" />
      <h1>${groupInfo.name}</h1>
      ${getHtmlTitle(t('techRiderHead'))}
    </div>
  `;

  const htmlAudioSystem = `
    ${getHtmlSubtitle(t('paSystem'))}
    ${t('defaultPASystemDescription', { returnObjects: true })}
  `;

  // ${locale(txts.MONITORS_CAPTION).replace('{{count}}', monitors.length.toString())}
  const htmlMonitors = !monitorsWithMusicians?.length
    ? ''
    : `
    ${getHtmlSubtitle(t('monitorLines'))}
    <ol>
      ${monitorsWithMusicians
        ?.map(
          m => `
        <li>${generateMonitorTitle(m)}</li>
      `,
        )
        .join('')}
    </ol>`;

  const htmlBackline = `
    ${useGetEquipmentHtmlListByTags({
      title: t('backline'),
      tags: [tags.backline],
      excludeTags: [tags.extra],
    })}
<!--      <li>Басовый комбик Gallien-Krueger, Ampeq, Hartke</li>-->
<!--      <li>Гитарный комбик ENGL</li>-->
  `;

  const htmlDrumKit = `
    ${useGetEquipmentHtmlListByTags({
      title: t('drumKit'),
      tags: [tags.drumkit],
      excludeTags: [tags.extra],
    })}
<!--      <li>Ударная установка DW, Pearl. Не Ludwig, не Gretsch</li>-->
<!--      <li>Бочка 22”/20”</li>-->
<!--      <li>Стойка для малого барабана увесистая топовой модели</li>-->
<!--      <li>1 навесной том 10”/12”</li>-->
<!--      <li>2 навесной том 12”</li>-->
<!--      <li>Напольный том 14”/16”</li>-->
<!--      <li>Стойка под хэт двуногая, или вращающаяся трехногая</li>-->
  `;

  const htmlExtras = `
    ${useGetEquipmentHtmlListByTags({
      title: t('extras'),
      tags: [tags.extra],
    })}
<!--      <li>Стул для барабанщика</li>-->
<!--      <li>Коврик, если сцена гладкая</li> -->
<!--      <li>Гитарная стойка Quik Lock: 2 шт.</li> -->
<!--      <li>Клавишная стойка Quik Lock</li> -->
<!--      <li>Планшет с софтом от пульта</li> -->
  `;

  const htmlFOH = `
    ${useGetEquipmentHtmlListByTags({
      title: t('foh'),
      tags: [tags.foh],
    })}
  `;

  const htmlContacts = `
    ${getHtmlSubtitle(t('contacts'))}
    ${soundEngineers
      .map(
        soundEngineer => `
      <p>
        <strong>${t('soundEngineer')}</strong> - ${soundEngineer.fullName} <br>${[soundEngineer.phone, soundEngineer.email].filter(Boolean).join(', ')}
      </p>
    `,
      )
      .join('')}
    ${managers
      .map(
        manager => `
      <p>
        <strong>${t('manager')}</strong> - ${manager.fullName} <br>${[manager.phone, manager.email].filter(Boolean).join(', ')}
      </p>
    `,
      )
      .join('')}
    `;

  const htmlComments = `
    ${getHtmlSubtitle(t('comment'))}
    <p>Замена микрофонов на типичные обсуждаема. Гитарный комбик ENGL мы везем с собой</p>`;

  const html = `
      ${htmlGroupInfo}
      ${htmlAudioSystem}
      ${htmlMonitors}
      ${htmlBackline}
      ${htmlDrumKit}
      ${htmlExtras}
      ${htmlFOH}
      ${htmlContacts}
    `;

  //

  return (
    <div className={'container flex flex-col gap-y-4'}>
      <Card>
        <div ref={targetRef}>
          {/*<link rel="stylesheet" href={'/styles/print-stylest.css'} />*/}
          <div dangerouslySetInnerHTML={{ __html: html }} />

          <div style={{ pageBreakAfter: 'always' }}></div>

          <InputList />

          <div dangerouslySetInnerHTML={{ __html: htmlComments }} />
        </div>
      </Card>

      <Card>
        <Button onClick={() => toPDF()}>{t('common.downloadPdf')}</Button>
      </Card>
      {/*  <SavePdfButton contentHtml={html + htmlComments} />*/}
    </div>
  );
};

export default Page;
