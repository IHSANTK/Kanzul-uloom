import React from 'react';
import { Box } from '@mui/material';
import { TextContent } from './TextContent';
import { ImageContent } from './ImageContent';
import { AudioContent } from './AudioContent';

export const ContentRenderer = ({ blocks = [], fontSize = 18 }) => {
  if (!blocks || blocks.length === 0) {
    return (
      <Box sx={{ p: 4, textAlign: 'center', color: '#94A3B8' }}>
        لا تتوفر محتويات إضافية لهذا الموضوع حالياً.
      </Box>
    );
  }

  return (
    <Box className="reading-content-area">
      {blocks.map((block, idx) => {
        const key = block.id || `blk-${idx}`;
        switch (block.type) {
          case 'text':
            return <TextContent key={key} block={block} fontSize={fontSize} />;
          case 'image':
            return <ImageContent key={key} block={block} />;
          case 'audio':
            return <AudioContent key={key} block={block} />;
          default:
            return null;
        }
      })}
    </Box>
  );
};
