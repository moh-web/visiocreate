// utils/image.js
// Resolves an image string to a displayable URL.
// Supports:
//   - Full URLs: https://images.unsplash.com/...
//   - Upload paths: /uploads/filename.jpg  -> http://localhost:5000/uploads/filename.jpg
//   - Empty/null  -> placeholder image

const BASE = 'http://localhost:5000';

export function imgSrc(path, fallbackText = 'Product') {
  if (!path) return placeholder(fallbackText);
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return BASE + path;
}

export function placeholder(text = 'P') {
  return `https://placehold.co/400x400/f0f0ee/888888?text=${encodeURIComponent(text.slice(0, 1))}`;
}
