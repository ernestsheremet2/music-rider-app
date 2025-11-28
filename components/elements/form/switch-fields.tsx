import React, { ChangeEvent, FC, JSX } from 'react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

interface SwitchFieldInterface {
  label: string;
  defaultChecked: boolean;
  onChange: (checked: boolean) => void;
}

const SwitchFields: FC<SwitchFieldInterface> = ({
  label,
  defaultChecked,
  onChange,
}): JSX.Element => {
  return (
    <Label className="w-full flex items-center space-x-2 justify-between">
      <div>{label}</div>
      <Switch defaultChecked={defaultChecked} onCheckedChange={onChange} />
    </Label>
  );
};

export default SwitchFields;
