export const INITIAL_DEVICES = [
  { id: 'RB-A', type: 'Portàtil', status: 'En prova' },
  { id: 'RB-B', type: 'Portàtil', status: 'Apte' },
  { id: 'RB-C', type: 'Portàtil', status: 'Diagnosi' },
];

export const DEVICE_TYPES = [
  'Portàtil',
  'Mòbil',
  'Disc extern',
];

export const STATUS_OPTIONS = [
  'En prova',
  'Apte',
  'Diagnosi',
];

export const STORAGE_KEY = 'reboot_creator_devices';

export const STATUS_META = {
  'En prova': {
    variant: 'warning',
    description: 'En procés de proves tècniques i revisió',
  },
  'Apte': {
    variant: 'success',
    description: 'Verificat i a punt per al lliurament o ús',
  },
  'Diagnosi': {
    variant: 'diagnosis',
    description: 'En avaluació inicial o diagnòstic de fallades',
  },
};

export function generateNextId(devices) {
  let maxNum = 0;
  for (const device of devices) {
    const match = device.id.match(/^RB-(\d+)$/);
    if (match) {
      const num = parseInt(match[1], 10);
      if (num > maxNum) {
        maxNum = num;
      }
    }
  }
  const nextNum = maxNum + 1;
  return `RB-${String(nextNum).padStart(3, '0')}`;
}
