import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ClickIt } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/SweetAlert";
import { Button, Col } from "reactstrap";
import Swal from "sweetalert2";

const ComprehensiveRTLSupport = () => {
  const handleAlert = () => {
    Swal.fire({
      title: "هل تريد الاستمرار؟",
      icon: "question",
      iconHtml: "؟",
      confirmButtonText: "نعم",
      cancelButtonText: "لا",
      showCancelButton: true,
      showCloseButton: true,
    });
  };
  return (
    <Col xxl="3" lg="4" sm="6" xs="12" className="box-col-4">
      <CommonCardWrapper heading={CardHeaderData.ComprehensiveRTLSupport}>
        <Button color="secondary" className="m-0" onClick={handleAlert}>
          {ClickIt}
        </Button>
      </CommonCardWrapper>
    </Col>
  );
};

export default ComprehensiveRTLSupport;
