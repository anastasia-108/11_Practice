export const selectWasLogout = ({ wasLogout }) => wasLogout;

export const selectModalIsOpen = ({ app }) => app.modal.isOpen;

export const selectModalText = ({ app }) => app.modal.text;

export const selectModalOnConfirm = ({ app }) => app.modal.onConfirm;

export const selectModalOnCancel = ({ app }) => app.modal.onCancel;
