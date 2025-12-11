import React, { FC, JSX } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Options } from '@/types/old_types';
import { Label } from '@/components/ui/label';

interface SelectFieldProps<T extends string> {
  label?: string;
  placeholder?: string;
  defaultValue?: T;
  onChange?: (value: T) => void;
  options: Options<T>;
  isInvalid?: boolean;
  isRequired?: boolean;
}

const SelectField = <T extends string>({
  label,
  placeholder,
  isInvalid,
  isRequired,
  defaultValue,
  onChange,
  options,
}: SelectFieldProps<T>): JSX.Element => {
  return (
    <Label className="grid gap-2">
      <div>{label}</div>

      <Select onValueChange={onChange} defaultValue={defaultValue}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent>
          {options.map(({ label, value }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Label>
  );
};

export default SelectField;
