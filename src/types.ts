export interface SpreadsheetFile {
  id: string;
  name: string;
  owner: string;
  lastAction: string;
  sharingStatus: 'Private' | 'Shared';
  updatedAt: string;
  isStarred?: boolean;
}
