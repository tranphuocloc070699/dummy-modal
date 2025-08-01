import {useModal} from './use-modal';

const ModalExample = () => {
  const {openModal, closeModal, setView, isOpen} = useModal();

  function onToggleModal() {
    console.log('Modal toggled');
    if (isOpen) {
      closeModal();
    } else {
      setView(<div>Modal content</div>)
      openModal();
    }
  }

  return (
      <div>
        <button onClick={() => onToggleModal()}>
          Open Modal
        </button>
      </div>
  );
};

export default ModalExample;
