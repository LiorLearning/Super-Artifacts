import { useState } from 'react';

export const useCaptions = () => {
  const [captionMessage, setCaptionMessage] = useState<string | null>(null);
  const [showCaption, setShowCaption] = useState<boolean>(false);

  return {
    captionMessage,
    setCaptionMessage,
    showCaption,
    setShowCaption
  };
}; 