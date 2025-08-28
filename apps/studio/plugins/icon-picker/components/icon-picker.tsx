'use client';

import React from 'react';
import { Card, TextInput, Box, Stack, Grid } from '@sanity/ui';
import { type FormSetPatch, set } from 'sanity';
import type { IconName } from '../utils/icon-imports';
import { CustomIcons, LucideIcons } from '../utils/icon-imports';

interface IconPickerProps {
  elementProps: { ref: React.Ref<any> };
  onChange: (patch: FormSetPatch | string) => void;
  value?: string;
}

interface IconCardProps {
  iconName: IconName;
  isSelected: boolean;
  onClick: () => void;
}

const IconCard = ({ iconName, isSelected, onClick }: IconCardProps): React.JSX.Element => {
  const customIcon = (CustomIcons as Record<string, any>)[iconName];
  const lucideIcon = (LucideIcons as Record<string, any>)[iconName];
  return (
    <Card
      padding={1}
      radius={2}
      shadow={1}
      onClick={onClick}
      style={{
        cursor: 'pointer',
        background: isSelected ? 'green' : '#EFF0F6',
      }}
    >
      <Card
        padding={2}
        radius={1}
        tone="default"
        style={{
          background: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          aspectRatio: '1/1',
        }}
      >
        {customIcon ? (
          <img
            src={customIcon}
            width={24}
            height={24}
            alt={iconName}
            style={{ objectFit: 'contain' }}
          />
        ) : lucideIcon ? (
          React.createElement(lucideIcon, { width: 24, height: 24, color: '#000' })
        ) : (
          <span style={{ color: '#bbb', fontSize: 18 }}>{iconName}</span>
        )}
      </Card>
    </Card>
  );
};

export function IconPicker({ elementProps: { ref }, onChange, value = '' }: IconPickerProps) {
  const [searchQuery, setSearchQuery] = React.useState('');

  // List of all icon names (update this if you add more icons)
  const allIconNames: IconName[] = [
    // 'SmallLeafIcon',
    // 'LargeLeafIcon',
    'FacebookIcon',
    'LinkedInIcon',
    'MailIcon',
    'BookOpenIcon',
    'UsersIcon',
  ];

  const filteredIcons = React.useMemo(
    () =>
      allIconNames.filter((iconName) => iconName.toLowerCase().includes(searchQuery.toLowerCase())),
    [searchQuery]
  );

  const handleSelect = React.useCallback(
    (iconName: IconName) => {
      onChange(set(iconName));
    },
    [onChange]
  );

  return (
    <Card ref={ref} padding={3} tone="default" style={{ maxWidth: '100%' }}>
      <Stack space={3}>
        <TextInput
          fontSize={2}
          padding={2}
          placeholder="Search icons..."
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.currentTarget.value)}
        />

        <Box
          style={{
            maxHeight: '400px',
            overflowY: 'auto',
            background: '#EFF0F6',
          }}
        >
          <Grid columns={[3, 4, 6, 8]} gap={2} padding={1} style={{ background: 'white' }}>
            {filteredIcons.map((iconName) => (
              <IconCard
                key={iconName}
                iconName={iconName}
                isSelected={value === iconName}
                onClick={() => handleSelect(iconName)}
              />
            ))}
          </Grid>
        </Box>
      </Stack>
    </Card>
  );
}
