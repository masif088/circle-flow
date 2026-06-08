import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ClickIt } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/SweetAlert";
import { Button, Col } from "reactstrap";
import Swal from "sweetalert2";

const DateAlert = () => {
  const handleAlert = async () => {
    const { value: date } = await Swal.fire({
      title: "Select departure date",
      input: "date",
      didOpen: () => {
        const today = new Date().toISOString();
        const inputElement = Swal.getInput();
        if (inputElement) {
          inputElement.min = today.split("T")[0];
        }
      },
    });

    if (date) {
      Swal.fire("Departure date", date);
    }
  };

  return (
    <Col xxl="3" lg="4" sm="6" xs="12" className="box-col-4">
      <CommonCardWrapper heading={CardHeaderData.DateAlert}>
        <Button color="danger" className="m-0" onClick={handleAlert}>
          {ClickIt}
        </Button>
      </CommonCardWrapper>
    </Col>
  );
};

export default DateAlert;
