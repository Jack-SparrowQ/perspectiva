import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface ModalProps {
  title: string;
  description: string;

  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function Modal(props: ModalProps) {
  const navigate = useNavigate();

  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      <DialogContent className="text-left">
        <DialogHeader className="pr-12">
          <DialogTitle className="font-heading text-xl font-semibold text-foreground">
            {props.title}
          </DialogTitle>
          <DialogDescription>{props.description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => navigate("/home")}>
            Salir sin guardar
          </Button>
          <Button onClick={() => props.onOpenChange(false)}>
            Seguir respondiendo
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default Modal;
