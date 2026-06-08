import { Fragment } from "react";
import { Col } from "reactstrap";
import CommonPopover from "./common/CommonPopover";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, PopoverPositions } from "@/data/uiKits/Popover";

const PopoverDirection = () => {
  return (
    <Col sm="12">
      <CommonCardWrapper heading={CardHeaderData.PopoverDirection} bodyClass="common-flex popover-wrapper">
        {PopoverPositions &&
          PopoverPositions.map((item, index) => (
            <Fragment key={index}>
              <CommonPopover data={item} />
            </Fragment>
          ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default PopoverDirection;
