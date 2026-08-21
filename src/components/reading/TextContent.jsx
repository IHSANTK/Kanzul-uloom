import React from 'react';
import { Box } from '@mui/material';

export const TextContent = ({ block, fontSize = 18 }) => {
  if (!block || !block.content) return null;

  return (
    <Box
      sx={{
        fontSize: `${fontSize}px`,
        lineHeight: 1.9,
        color: 'text.primary',
        my: 2.5,
        '& p': {
          mb: 2,
          textAlign: block.alignment === 'ltr' ? 'left' : 'right'
        },
        '& h1, & h2, & h3, & h4': {
          fontFamily: '"Amiri", serif',
          color: '#0F382C',
          mt: 3,
          mb: 1.5
        },
        '& ul, & ol': {
          pr: 3,
          mb: 2
        },
        '& li': {
          mb: 1
        },
        '& blockquote': {
          borderRight: '4px solid #D4AF37',
          pr: 2,
          my: 2,
          fontStyle: 'italic',
          color: '#4B5563'
        }
      }}
      dangerouslySetInnerHTML={{ __html: block.content }}
    />
  );
};
