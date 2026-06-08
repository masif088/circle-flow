import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, DefaultButtonsData } from "@/data/buttons/Buttons";
import { useState } from "react";
import { Button, Col, Tooltip } from "reactstrap";

const DefaultButtons = () => {
  const [tooltipOpen, setTooltipOpen] = useState<{ [key: string]: boolean }>({});

  const toggle = (id: string) => {
    setTooltipOpen((prev) => ({ ...prev, [id]: !prev[id] }));
  };
  return (
    <Col xxl="6">
      <CommonCardWrapper heading={CardHeaderData.DefaultButtons} bodyClass="common-flex">
        {DefaultButtonsData.map(({ id, variant, label }) => (
          <div key={id}>
            <Button id={id} color={variant}>
              {label}
            </Button>
            <Tooltip placement="top" isOpen={tooltipOpen[id]} target={id} toggle={() => toggle(id)}>
              btn btn-{variant}
            </Tooltip>
          </div>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default DefaultButtons;
