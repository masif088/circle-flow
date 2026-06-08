import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ClickIt } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/SweetAlert";
import { Button, Col } from "reactstrap";
import Swal from "sweetalert2";

const DismissAlert = () => {
  const handleAlert = () => {
    Swal.fire({
      title: "Oops...",
      text: "Something went wrong!",
      icon: "error",
      footer: '<a href="#">Why do I have this issue?</a>',
    });
  };
  return (
    <Col xxl="3" lg="4" sm="6" xs="12" className="box-col-4">
      <CommonCardWrapper heading={CardHeaderData.DismissAlert}>
        <Button color="primary" className="m-0" onClick={handleAlert}>
          {ClickIt}
        </Button>
      </CommonCardWrapper>
    </Col>
  );
};
export default DismissAlert;
