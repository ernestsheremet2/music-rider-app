export enum ModalNames {
  EditMember = 'edit-member',
  EditInstrument = 'edit-instrument',
}

export interface ModalParams {
  entityId?: string;
  title?: string;
}
