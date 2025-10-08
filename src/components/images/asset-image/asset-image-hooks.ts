import { useMemo } from 'react';

export const useAssetsUrl = (filePath: string) => {
  const url = useMemo(() => {
    const assetPath = `../../../assets/${filePath}`;
    const resolvedUrl = new URL(assetPath, import.meta.url).href;

    return resolvedUrl;
  }, [filePath]);

  return { url };
};
