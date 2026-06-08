import { AdditionalOptionsProps } from "@/types/products";
import SvgIcon from "@/utils/SvgIcon";
import React, { useState } from "react";
import DatePicker from "react-datepicker";
import { Button, Col, Input, Label, Row } from "reactstrap";
import Swal from "sweetalert2";

const Publish: React.FC<AdditionalOptionsProps> = ({ additionalActiveCallBack }) => {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const handleButtonClick = (id: number) => {
    additionalActiveCallBack?.(id);
  };

  const handleButtonSubmit = () => {
    const Toast = Swal.mixin({
      toast: true,
      position: "top-right",
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.onmouseenter = Swal.stopTimer;
        toast.onmouseleave = Swal.resumeTimer;
      },
    });
    Toast.fire({
      icon: "success",
      title: "Submitted successfully",
    });
  };

  return (
    <div className="meta-body">
      <Row className="g-3 common-form">
        <Col xxl="6" xl="12" md="6">
          <Label htmlFor="publishStatus">Publish Status</Label>
          <Input type="select" id="publishStatus">
            <option value="">Publish</option>
            <option>Drafts</option>
            <option>Unpublish</option>
          </Input>
        </Col>
        <Col xxl="6" xl="12" md="6">
          <Label htmlFor="datetime-local1">Publish Date & Time</Label>
          <div className="input-group flatpicker-calender product-date">
            <DatePicker
              className="form-control"
              selected={startDate}
              onChange={(date) => setStartDate(date)}
              showTimeSelect
              timeFormat="HH:mm"
              timeIntervals={15}
              timeCaption="time"
              dateFormat="MMMM d, yyyy h:mm aa"
            />
          </div>
        </Col>
        <Col xs="12" className="product-buttons">
          <Button color="transparent" onClick={() => handleButtonClick(4)}>
            <SvgIcon iconId="back-arrow" />
            Previous
          </Button>
          <Button color="transparent" onClick={handleButtonSubmit}>
            Submit
            <SvgIcon iconId="front-arrow" />
          </Button>
        </Col>
      </Row>
    </div>
  );
};

export default Publish;
