import React, { FC, JSX, useState } from 'react';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Options } from '@/types/old_types';
import { toggleElementInArray } from '@/helpers/helpers';

interface CheckboxGroupProps<T extends string> {
  label: string;
  name: string;
  initialChecked?: T[];
  options: Options<T>;
  onChange: (values: T[]) => void;
}

const CheckboxGroup = <T extends string>({
  label,
  name,
  initialChecked,
  options,
  onChange,
}: CheckboxGroupProps<T>): JSX.Element => {
  const [selectedItems, setSelectedItems] = useState(initialChecked ?? []);

  const handleCheckboxChange = (value: T) => {
    const newValues = toggleElementInArray(selectedItems, value);
    onChange(newValues);
    setSelectedItems(newValues);
  }

  return (
    <div className="grid gap-2">
      <Label>{label}</Label>

      <div className="flex flex-col gap-2">
        {options.map(({ label, value }) => (
          <Label key={value} className="flex items-center space-x-2">
            <Checkbox
              name={name}
              checked={selectedItems.includes(value)}
              value={value}
              onCheckedChange={() => handleCheckboxChange(value)}
            />

            <span className="text-sm">{label}</span>
          </Label>
        ))}
      </div>
    </div>
  );
};

export default CheckboxGroup;
