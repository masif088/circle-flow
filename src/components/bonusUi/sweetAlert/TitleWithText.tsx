import { Button, Col } from "reactstrap";
import Swal from "sweetalert2";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/SweetAlert";
import { Surprise } from "@/constants";

const TitleWithText = () => {
  const handleAlert = () => {
    Swal.fire({
      title: "Title with Text",
      text: "This is a text within a title.",
      icon: "question",
    });
  };
  return (
    <Col xxl="3" lg="4" sm="6" xs="12" className="box-col-4">
      <CommonCardWrapper heading={CardHeaderData.TitleTextUnder}>
        <Button color="secondary" className="m-0" onClick={handleAlert}>
          {Surprise}
        </Button>
      </CommonCardWrapper>
    </Col>
  );
};
export default TitleWithText;
