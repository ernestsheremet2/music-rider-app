import React, { FC, JSX } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

interface InputFieldProps {
  label: string;
  placeholder: string;
  defaultValue: string;
  onChange: (value: string) => void;
}

const InputField: FC<InputFieldProps> = ({
  label,
  placeholder,
  defaultValue,
  onChange,
}): JSX.Element => {
  return (
    <Label className="grid gap-2">
      <div>{label}</div>
      <Input
        placeholder={placeholder}
        defaultValue={defaultValue}
        onChange={e => onChange(e.target.value)}
      />
    </Label>
  );
};

export default InputField;
