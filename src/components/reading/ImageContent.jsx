import React from 'react';
import { ImageGallery } from '../common/ImageGallery';
import { AudioContent } from './AudioContent';

export const ImageContent = ({ block }) => {
  if (!block || !block.url) return null;
  return <ImageGallery url={block.url} caption={block.caption} altText={block.altText} />;
};

export { AudioContent };
