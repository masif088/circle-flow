import { Button, Col } from "reactstrap";
import Swal from "sweetalert2";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/SweetAlert";
import { ClickIt } from "@/constants";

const BasicAlert = () => {
  const handleAlert = () => Swal.fire("Welcome! to the Cuba theme");
  return (
    <Col xxl="3" lg="4" sm="6" xs="12" className="box-col-4">
      <CommonCardWrapper heading={CardHeaderData.BasicExample}>
        <Button color="primary" className="m-0" onClick={handleAlert}>
          {ClickIt}
        </Button>
      </CommonCardWrapper>
    </Col>
  );
};
export default BasicAlert;
