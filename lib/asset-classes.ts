export type AssetClassId = 'hillside' | 'lakeside' | 'forest-edge';

export interface AssetClass {
  id: AssetClassId;
  label: string;
  singular: string;
  short: string;
  numeral: string;
  line: string;
}

/** The three Signature Asset classes (fixed for the first three years, per the brief). */
export const ASSET_CLASSES: AssetClass[] = [
  { id: 'hillside', label: 'Hillside Estates', singular: 'Hillside Estate', short: 'Hillside', numeral: 'I', line: 'Homes held above the mist line, with long views and cool air.' },
  { id: 'lakeside', label: 'Lakeside Enclaves', singular: 'Lakeside Enclave', short: 'Lakeside', numeral: 'II', line: 'Private grounds beside still water, set apart from the busy shore.' },
  { id: 'forest-edge', label: 'Forest-Edge Retreats', singular: 'Forest-Edge Retreat', short: 'Forest-edge', numeral: 'III', line: 'Quiet homes where cultivated land meets forest and wildlife country.' },
];

export const assetClass = (id: string): AssetClass => ASSET_CLASSES.find((a) => a.id === id) ?? ASSET_CLASSES[0];
