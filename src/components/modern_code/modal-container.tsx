import {Dialog, DialogContent, DialogTitle} from "../ui/dialog";
import {useModal} from "./use-modal";

const ModalContainer = () => {
  const {isOpen, view, closeModal,} = useModal();

  function onModalClose(open: boolean) {
    if (!open) closeModal();
  }

  return (
      <Dialog open={isOpen} onOpenChange={onModalClose}>
        <DialogTitle title={"Dummy Comp"}></DialogTitle>
        <DialogContent>
          {view}
        </DialogContent>
      </Dialog>
  );
};

export default ModalContainer;