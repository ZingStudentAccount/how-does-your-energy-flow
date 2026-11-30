// The twelve principal meridians, traced from the supplied reference chart
// (front and back views), in world coordinates. Replace meridian-routes.json
// to swap the artwork; keep the ids.
import routes from './meridian-routes.json';

export const MERIDIAN_ORDER = ['lung', 'largeIntestine', 'spleen', 'stomach', 'heart', 'smallIntestine', 'kidney', 'bladder', 'pericardium', 'tripleEnergizer', 'liver', 'gallbladder'];

// Twelve distinct colors, all readable on navy and none matching the body outline.
export const MERIDIAN_COLORS = {
  lung: '#7FD4FF', largeIntestine: '#4F8BFF', spleen: '#FFE066', stomach: '#FFAA3D', heart: '#FF4D6D', smallIntestine: '#FF8A5B',
  kidney: '#9A86FF', bladder: '#3DE0C8', pericardium: '#FF7AD9', tripleEnergizer: '#C77DFF', liver: '#B8F05A', gallbladder: '#5BD45B',
};

export const meridians = Object.fromEntries(MERIDIAN_ORDER.map((id) => [id, routes[id]]));
