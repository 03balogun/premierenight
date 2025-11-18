import {TMDB_IMAGE_BASE_URL, IMAGE_SIZES} from './constants';

export const getImageUrl = (
  path: string | null,
  size: keyof typeof IMAGE_SIZES = 'POSTER_MEDIUM',
): string | null => {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE_URL}/${IMAGE_SIZES[size]}${path}`;
};

export const getPosterUrl = (path: string | null): string | null => {
  return getImageUrl(path, 'POSTER_MEDIUM');
};

export const getBackdropUrl = (path: string | null): string | null => {
  return getImageUrl(path, 'BACKDROP_MEDIUM');
};
