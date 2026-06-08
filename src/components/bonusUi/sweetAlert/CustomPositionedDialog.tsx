import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ClickIt } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/SweetAlert";
import { Button, Col } from "reactstrap";
import Swal from "sweetalert2";

const CustomPositionedDialog = () => {
  const handleAlert = () => {
    Swal.fire({
      position: "top-end",
      icon: "success",
      title: "Your work has been saved",
      showConfirmButton: false,
      timer: 1500,
    });
  };

  return (
    <Col xxl="3" lg="4" sm="6" xs="12" className="box-col-4">
      <CommonCardWrapper heading={CardHeaderData.CustomPositionedDialog}>
        <Button color="warning" className="m-0" onClick={handleAlert}>
          {ClickIt}
        </Button>
      </CommonCardWrapper>
    </Col>
  );
};

export default CustomPositionedDialog;
