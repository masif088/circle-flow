import CommonFileUpload from "@/components/shared/CommonFileUpload";
import { ActiveCallbackProp } from "@/types/forms";
import SvgIcon from "@/utils/SvgIcon";
import React from "react";
import { Button, Form } from "reactstrap";

const ProductGallery: React.FC<ActiveCallbackProp> = ({ activeCallBack }) => {
  const handleButtonClick = (id: number) => {
    activeCallBack(id);
  };

  return (
    <div className="sidebar-body common-form">
      <div className="product-upload">
        <p>
          Product Thumbnail Image <span className="c-o-light">{"(Main Image)"}</span>
        </p>
        <Form className="dropzone-secondary">
          <CommonFileUpload />
        </Form>
      </div>
      <div className="product-upload">
        <p>Product Gallery</p>
        <Form className="dropzone-secondary">
          <CommonFileUpload />
        </Form>
      </div>
      <div className="product-buttons">
        <Button color="transparent" onClick={() => handleButtonClick(1)}>
          <SvgIcon iconId="back-arrow" />
          Previous
        </Button>
        <Button color="transparent" onClick={() => handleButtonClick(3)}>
          Next
          <SvgIcon iconId="front-arrow" />
        </Button>
      </div>
    </div>
  );
};

export default ProductGallery;
