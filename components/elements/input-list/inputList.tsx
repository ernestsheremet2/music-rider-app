import { InputListItem } from '@/components/elements/input-list/inputListItem';
import { useGetRiderEnhState } from '@/redux/selectors/rider-selectors';
import { adaptersBuilder } from '@/helpers/adapters-builder';
import { FC, JSX } from 'react';
import { cn } from '@/lib/utils';

const InputList: FC = (): JSX.Element => {
  const riderState = useGetRiderEnhState();
  const { riderToInputListDataAdapter } = adaptersBuilder({
    riderState,
    onlyActiveChains: true,
    onlyWithMusicians: true,
  });

  const inputListData = riderToInputListDataAdapter();

  return (
    <div className={'flex flex-col'}>
      {inputListData.map(({ channel, label, micType, stand }, i) => (
        <InputListItem
          key={i}
          className={cn({ 'font-semibold': !i })}
          {...{
            channel,
            label,
            micType,
            stand,
            backgroundColor: i % 2 === 1 ? '#FFFFFF' : '#f3f3f3',
          }}
        />
      ))}
    </div>
  );
};

export default InputList;
