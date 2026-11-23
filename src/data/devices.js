export const INITIAL_DEVICES = [
  { id: 'RB-A', type: 'Portàtil', status: 'En prova' },
  { id: 'RB-B', type: 'Portàtil', status: 'Apte' },
  { id: 'RB-C', type: 'Portàtil', status: 'Diagnosi' },
];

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
