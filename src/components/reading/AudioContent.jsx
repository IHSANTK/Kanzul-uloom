import React from 'react';
import { AudioPlayer } from '../common/AudioPlayer';

export const AudioContent = ({ block }) => {
  if (!block || !block.url) return null;
  return <AudioPlayer url={block.url} title={block.title || 'تسجيل صوتي تعليمي'} duration={block.duration} />;
};
