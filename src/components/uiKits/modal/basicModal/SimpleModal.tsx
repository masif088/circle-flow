import CommonModal from "@/components/shared/CommonModal";
import { ImagePath } from "@/constants";
import Image from "next/image";
import { Fragment, useState } from "react";
import { ArrowRight } from "react-feather";
import { Button } from "reactstrap";

const SimpleModal = () => {
  const [modal, setModal] = useState(false);
  const toggle = () => setModal(!modal);
  const data = { isOpen: modal, toggler: toggle };
  return (
    <Fragment>
      <Button color="secondary" onClick={toggle}>
        Simple
      </Button>
      <CommonModal modalData={data}>
        <div className="modal-toggle-wrapper">
          <h4>
            Up to <strong className="txt-danger">85% OFF</strong>,Hurry Up Online Shopping
          </h4>
          <div className="modal-img">
            <Image
              src={`${ImagePath}/gif/online-shopping.gif`}
              alt="online-shopping"
              width={100}
              height={100}
              unoptimized
            />
          </div>
          <p className="text-sm-center">
            Our difficulty in finding regular clothes that was of great quality, comfortable, and didnt impact the
            environment given way to creatures of habit.
          </p>
          <Button color="primary" className="d-flex align-items-center gap-2 text-light ms-auto" onClick={toggle}>
            {"ExploreMore"} <ArrowRight />
          </Button>
        </div>
      </CommonModal>
    </Fragment>
  );
};
export default SimpleModal;
