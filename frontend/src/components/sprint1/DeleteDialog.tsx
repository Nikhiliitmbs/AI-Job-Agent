import Modal from '../ui/Modal';
import Button from '../ui/Button';

type DeleteDialogProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
};

function DeleteDialog({ open, onClose, onConfirm, title, description }: DeleteDialogProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={onConfirm}>
            Delete
          </Button>
        </>
      }
    >
      <p className="text-sm text-[var(--muted)]">{description}</p>
    </Modal>
  );
}

export default DeleteDialog;
