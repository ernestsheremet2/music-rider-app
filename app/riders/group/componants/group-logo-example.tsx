'use client';

import React, { useState } from 'react';
import { GroupLogo } from './group-logo';

// Example usage of the GroupLogo component
export function GroupLogoExample() {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [groupName] = useState('My Band');

  const handleLogoChange = (file: File | null) => {
    if (file) {
      // In a real app, you would upload the file to your server/cloud storage
      // For demo purposes, we'll create a local URL
      const url = URL.createObjectURL(file);
      setLogoUrl(url);
      
      // Remember to revoke the URL when component unmounts to prevent memory leaks
      // In a real app, you'd store the uploaded file URL from your server
    }
  };

  const handleLogoRemove = () => {
    if (logoUrl) {
      URL.revokeObjectURL(logoUrl);
      setLogoUrl(null);
    }
  };

  return (
    <div className="w-1/2 mx-auto p-6 space-y-8">
      <h2 className="text-2xl font-bold text-center">Group Logo Component</h2>
      
      {/* Editable logo */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Editable Logo</h3>
        <GroupLogo
          logoUrl={logoUrl || undefined}
          groupName={groupName}
          onLogoChange={handleLogoChange}
          onLogoRemove={handleLogoRemove}
          editable={true}
        />
      </div>

      {/* Read-only logo */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Read-only Logo</h3>
        <GroupLogo
          logoUrl={logoUrl || undefined}
          groupName={groupName}
          editable={false}
        />
      </div>

      {/* Empty state examples */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Empty States</h3>
        <div className="space-y-4">
          <GroupLogo editable={false} />
          <GroupLogo editable={true} />
          <GroupLogo groupName="Test Band" editable={true} />
        </div>
      </div>
    </div>
  );
}

export default GroupLogoExample;