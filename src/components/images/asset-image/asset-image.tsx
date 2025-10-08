import { useAssetsUrl } from './asset-image-hooks';

export const AssetImage = ({
  className,
  filePath,
}: {
  className?: string;
  filePath: string;
}) => {
  const { url } = useAssetsUrl(filePath);

  return (
    <img
      className={className}
      src={url}
      draggable={false}
    />
  );
};
