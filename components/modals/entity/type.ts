export enum ModalNames {
  EditMember = 'edit-member',
  EditInstrument = 'edit-instrument',
  EditMonitor = 'edit-monitor',
}

export interface ModalParams {
  title?: string;
  entityId?: string;
  mode?: 'create' | 'update';
}
