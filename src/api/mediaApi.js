// Media API Service for Images & Audio Files
import { getStoredItem, KEYS } from '../utils/localStorage';

export const mediaApi = {
  getAll: async () => {
    await new Promise(res => setTimeout(res, 200));
    const topics = getStoredItem(KEYS.TOPICS);

    const images = [];
    const audioFiles = [];

    topics.forEach(topic => {
      if (Array.isArray(topic.blocks)) {
        topic.blocks.forEach(block => {
          if (block.type === 'image') {
            images.push({
              id: block.id,
              url: block.url,
              caption: block.caption,
              altText: block.altText,
              topicId: topic.id,
              topicTitle: topic.title,
              type: 'image'
            });
          } else if (block.type === 'audio') {
            audioFiles.push({
              id: block.id,
              url: block.url,
              title: block.title,
              duration: block.duration,
              topicId: topic.id,
              topicTitle: topic.title,
              type: 'audio'
            });
          }
        });
      }
    });

    return { images, audioFiles };
  },

  uploadFile: async (file, type = 'image') => {
    await new Promise(res => setTimeout(res, 600));

    // Convert uploaded browser file to base64 Data URL for standalone offline storage
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        resolve({
          id: `media-${Date.now()}`,
          url: reader.result,
          filename: file.name,
          size: file.size,
          type
        });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
};
