function getImageUrl(
  imagePath: string | null | undefined,
  imageName: string | null | undefined,
  defaultImage: string,
): string {
  if (!imagePath) return '';
  const image = imageName || defaultImage;

  const baseUrl = import.meta.env.VITE_API_IMG_URL || 'http://192.168.1.100:5001';
  //const cleanBaseUrl = baseUrl.replace(/\/+$/, '');
  return `${baseUrl}/${imagePath}/${image}`;
}

export default getImageUrl;
