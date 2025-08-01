import {useState} from 'react';
import {Dialog, DialogContent, DialogTitle} from '../ui/dialog';

const DummyCompA = () => {
  const [open, _] = useState<boolean>(false)

  return (
      <Dialog open={open}>
        <DialogTitle title={"Dummy Comp"}></DialogTitle>
        <DialogContent>
          This is dialog content
        </DialogContent>
      </Dialog>
  );
};

export default DummyCompA;
