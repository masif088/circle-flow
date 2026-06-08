import { FooterProps } from "@/types/products";
import SvgIcon from "@/utils/SvgIcon";
import React from "react";
import { Button, Col } from "reactstrap";

const Footer: React.FC<FooterProps> = ({ previousId, nextId, activeCallBack }) => {
  const handleButtonClick = (id: number) => {
    activeCallBack?.(id);
  };

  return (
    <Col xs="12" className="product-buttons">
      <Button color="transparent" onClick={() => handleButtonClick(previousId)}>
        <SvgIcon iconId="back-arrow" />
        Previous
      </Button>
      <Button color="transparent" onClick={() => handleButtonClick(nextId)}>
        Next
        <SvgIcon iconId="front-arrow" />
      </Button>
    </Col>
  );
};

export default Footer;
