'use client';

import React, { useState } from 'react';
import { GroupNameField } from './group-name-filed';

// Example usage of the GroupNameField component
export function GroupNameFieldExample() {
  const [groupName, setGroupName] = useState('My Awesome Band');

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold text-center">Group Name Field Component</h1>
      
      {/* Example with existing value */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">With Existing Value</h2>
        <GroupNameField
          value={groupName}
          onValueChange={setGroupName}
          placeholder="Enter your band name..."
          maxLength={50}
        />
        <p className="text-sm text-muted-foreground">
          Current value: &ldquo;{groupName}&rdquo;
        </p>
      </div>

      {/* Example with no value */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Empty State</h2>
        <GroupNameField
          value=""
          onValueChange={(value) => console.log('New value:', value)}
          placeholder="Click to add group name..."
          maxLength={100}
        />
      </div>

      {/* Example with disabled state */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Disabled State</h2>
        <GroupNameField
          value="Read-only Band Name"
          disabled={true}
        />
      </div>

      {/* Example with required validation */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Required Field</h2>
        <GroupNameField
          value=""
          onValueChange={(value) => console.log('Required value:', value)}
          placeholder="This field is required..."
          required={true}
          maxLength={30}
        />
      </div>
    </div>
  );
}

export default GroupNameFieldExample;