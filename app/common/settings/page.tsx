'use client';

import React, { FC, JSX } from 'react';
import { Card } from '@/components/ui/card';
import SwitchField from '@/components/elements/form/switch-field';
import { useI18n } from '@/hooks/use-i18n';
import SelectField from '@/components/elements/form/select-field';
import { Button } from '@/components/ui/button';
import { LanguageSelector } from '@/components/elements/language-selector/language-selector';

const Page: FC = (): JSX.Element => {
  const { t } = useI18n();

  return (
    <div className={'container flex flex-col gap-y-4'}>
      <Card>
        <SwitchField label={t('darkTheme')} onChange={() => undefined} defaultChecked={false} />
        <SwitchField label={t('easyMode')} onChange={() => undefined} defaultChecked={false} />

        <SelectField
          placeholder={''}
          label={t('choicePreset')}
          options={[
            { label: 'Dругой Ветер', value: 'DV' },
            { label: 'Caleort', value: 'Caleort' },
            { label: 'Карелия', value: 'Karjala' },
          ]}
        />

        <LanguageSelector />

        {/*<HStack alignContent={'center'} justifyContent={'space-between'}>*/}
        {/*  <Text>Последовательность инструментов</Text>*/}
        {/*  <Icon as={<MaterialIcons name={'arrow-right'} />} color="green.700" size="xl" />*/}
        {/*</HStack>*/}

        <Button variant={'destructive'}>{t('resetSettings')}</Button>
      </Card>
    </div>
  );
};

export default Page;
