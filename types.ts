
export enum PestelCategory {
  Political = 'Political',
  Economic = 'Economic',
  Social = 'Social',
  Technological = 'Technological',
  Environmental = 'Environmental',
  Legal = 'Legal',
}

export interface PestelItem {
  id: string;
  text: string;
}

export interface CoverData {
  groupName: string;
  projectName: string;
  members: string;
}
