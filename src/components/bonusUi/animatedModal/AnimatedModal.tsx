import { ImagePath } from "@/constants";
import { AnimatedModalProps } from "@/types/bonusUi";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Card, Modal, ModalBody } from "reactstrap";

const AnimatedModalBody: React.FC<AnimatedModalProps> = ({ show, entrance, exit, toggle }) => {
  const [animationClass, setAnimationClass] = useState("");
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (show) {
      setShouldRender(true);
      setAnimationClass(`animate__animated animate__${entrance}`);
    } else if (shouldRender) {
      setAnimationClass(`animate__animated animate__${exit}`);
      setTimeout(() => {
        setShouldRender(false);
      }, 600);
    }
  }, [show, entrance, exit, shouldRender]);

  const handleClose = () => {
    setAnimationClass(`animate__animated animate__${exit}`);
    setTimeout(() => {
      setShouldRender(false);
      toggle();
    }, 600);
  };

  if (!shouldRender) return null;

  return (
    <Modal isOpen={shouldRender} toggle={handleClose} modalClassName="modal-popup" contentClassName={animationClass}>
      <div>
          <button className="btn-close theme-close" onClick={handleClose}></button>
        <ModalBody>
          <Card>
            <div className="animate-widget">
              <div>
                <Image className="img-fluid common-img-size" src={`${ImagePath}/slider/6.jpg`} alt="Drawing-room" width={100} height={100} unoptimized />
              </div>
              <div className="text-center p-25">
                <p className="text-muted mb-0">
                  <strong className="txt-danger">Wow!!!</strong> It&apos;s so beautiful animations in Cuba theme...
                </p>
              </div>
            </div>
          </Card>
        </ModalBody>
      </div>
    </Modal>
  );
};

export default AnimatedModalBody;
