import { ImagePath } from "@/constants";
import { PrintModalProps } from "@/types/contact";
import Image from "next/image";
import { useRef } from "react";
import { Button, Modal, ModalBody, ModalHeader } from "reactstrap";

export default function PrintModal({ printModal, selectedUser, toggleCallback }: PrintModalProps) {
  const printRef = useRef<HTMLDivElement | null>(null);

  const printModalToggle = () => {
    toggleCallback(false);
  };

  const handlePrint = () => {
    if (!printRef.current) return;

    const printFrame = document.createElement("iframe");
    printFrame.style.position = "fixed";
    printFrame.style.right = "0";
    printFrame.style.bottom = "0";
    printFrame.style.width = "0";
    printFrame.style.height = "0";
    printFrame.style.border = "none";
    document.body.appendChild(printFrame);

    const frameDoc = printFrame.contentDocument;
    if (frameDoc) {
      frameDoc.open();
      frameDoc.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Print Preview</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 15px; }
              h5 { margin: 0; font-size: 1.1rem; }
              p { margin: 0.25rem 0; }
              img { border-radius: 50%; }
              .section { margin-top: 1rem; }
            </style>
          </head>
          <body>
            ${printRef.current.innerHTML}
            <script>
              setTimeout(() => {
                window.print();
                window.addEventListener('afterprint', () => {
                  window.close();
                }, { once: true });
              }, 200);
            </script>
          </body>
        </html>
      `);
      frameDoc.close();
    }
  };

  return (
    <Modal className="modal-bookmark" isOpen={printModal} toggle={printModalToggle} centered>
      <ModalHeader toggle={printModalToggle}>Print Preview</ModalHeader>
      <ModalBody className="list-persons">
        <div ref={printRef}>
          <div className="profile-mail pt-0 pb-0">
            <div className="common-flex align-items-center">
              <Image
                height={50}
                width={73}
                className="img-fluid rounded-circle"
                src={`${ImagePath}/${selectedUser.avatar}`}
                alt="user"
                unoptimized
              />
              <div className="flex-grow-1 mt-0">
                <h5>
                  <span>{selectedUser.name}</span> <span>{selectedUser.surname}</span>
                </h5>
                <p>{selectedUser.email}</p>
              </div>
            </div>
            <div className="email-general section">
              <h6>{"General"}</h6>
              <p>
                {"Email Address"} : <span className="font-primary">{selectedUser.email}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-3">
          <Button color="primary" className="me-2" onClick={handlePrint}>
            Print
          </Button>
          <Button color="light-primary" className="button-light-primary" onClick={printModalToggle}>
            Cancel
          </Button>
        </div>
      </ModalBody>
    </Modal>
  );
}
