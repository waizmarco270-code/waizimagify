
export interface ImageFile {
  base64: string;
  mimeType: string;
}

export type EditOperation = {
  name: string;
  prompt: string;
  icon?: React.ComponentType<{ className?: string }>;
};

export enum ActiveTab {
    Edit = 'Edit',
    Templates = 'Templates',
    Generate = 'Generate'
}
