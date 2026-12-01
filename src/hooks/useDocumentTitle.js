import { useEffect } from 'react';

export function useDocumentTitle(title, description, keywords) {
  useEffect(() => {
    const previousTitle = document.title;
    if (title) {
      document.title = title;
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc && description) {
      metaDesc.setAttribute('content', description);
    }

    const metaKeywords = document.querySelector('meta[name="keywords"]');
    const previousKeywords = metaKeywords?.getAttribute('content') || '';
    if (metaKeywords && keywords) {
      metaKeywords.setAttribute('content', keywords);
    }

    return () => {
      document.title = previousTitle;
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
      if (metaKeywords && previousKeywords) {
        metaKeywords.setAttribute('content', previousKeywords);
      }
    };
  }, [title, description, keywords]);
}
