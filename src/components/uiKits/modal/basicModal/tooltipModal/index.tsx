import CommonModal from "@/components/shared/CommonModal";
import { Fragment, useState } from "react";
import { Button, Tooltip } from "reactstrap";
import TooltipLink from "./TooltipLink";

const TooltipModal = () => {
  const [state, setState] = useState({ modalOpen: false, tooltipOpen: false });
  const handleModalToggle = () => {
    setState((prevState) => ({
      ...prevState,
      modalOpen: !prevState.modalOpen,
    }));
  };
  const handleTooltipToggle = () => {
    setState((prevState) => ({
      ...prevState,
      tooltipOpen: !prevState.tooltipOpen,
    }));
  };
  const data = {
    isOpen: state.modalOpen,
    header: true,
    footer: true,
    toggler: handleModalToggle,
    center: true,
    title: "Tooltip and Popover Modal",
  };
  return (
    <Fragment>
      <Button color="info" onClick={handleModalToggle}>
        Tooltips and Popovers
      </Button>
      <CommonModal modalData={data}>
        <h5>Popover in a modal</h5>
        <p className="mt-2">
          This
          <Button color="info" id="TooltipExample" className="mx-1">
            button
          </Button>
          triggers a popover on click.
          <Tooltip autohide={true} isOpen={state.tooltipOpen} target="TooltipExample" toggle={handleTooltipToggle}>
            this is amazing content
          </Tooltip>
        </p>
        <hr />
        <TooltipLink />
      </CommonModal>
    </Fragment>
  );
};
export default TooltipModal;
