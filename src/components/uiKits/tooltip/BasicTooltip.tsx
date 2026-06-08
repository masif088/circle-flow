import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData } from "@/data/uiKits/Tooltip";
import { TooltipState } from "@/types/uiKits";
import Link from "next/link";
import { useState } from "react";
import { Button, Col, Tooltip } from "reactstrap";

const BasicTooltip = () => {
  const [state, setState] = useState<TooltipState>({ tooltip1: false, tooltip2: false, tooltip3: false });
  const toggleTooltip = (key: keyof TooltipState) =>
    setState((prevState) => ({ ...prevState, [key]: !prevState[key] }));

  return (
    <Col sm="12">
      <CommonCardWrapper heading={CardHeaderData.BasicTooltip}>
        <Button color="primary" id="TooltipExample">
          It&apos;s magic please hover me...
        </Button>
        <Tooltip
          placement="top"
          isOpen={state.tooltip1}
          target="TooltipExample"
          toggle={() => toggleTooltip("tooltip1")}
        >
          Surprise!!! Thank you for hovering...
        </Tooltip>
        <h5 className="mb-1 py-4 pb-0">Inline Tooltip Content</h5>
        <p className="mb-0 c-o-light">
          {"Here, is some content about tooltips that you can set the"}
          <Link href={Href} className="txt-primary fw-bold" id="Tooltip1">
            {" tooltip "}
          </Link>
          {"inside the content with help of tooltip and also you can add "}
          <Button color="success" id="Tooltip2" className="text-white border-0 px-3 py-1 me-0 mb-0">
            {"button"}
          </Button>
          {
            " .Tooltips helps you to add more and more content. A tooltip is often used to specify extra information about something when the user moves the mouse pointer over an element"
          }
        </p>
        <Tooltip placement="top" isOpen={state.tooltip2} target="Tooltip1" toggle={() => toggleTooltip("tooltip2")}>
          {"tooltip"}
        </Tooltip>
        <Tooltip placement="top" isOpen={state.tooltip3} target="Tooltip2" toggle={() => toggleTooltip("tooltip3")}>
          {"button"}
        </Tooltip>
      </CommonCardWrapper>
    </Col>
  );
};
export default BasicTooltip;
