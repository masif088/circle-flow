import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ClickIt } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/SweetAlert";
import { Button, Col } from "reactstrap";
import Swal from "sweetalert2";

const PasswordGeneratorAlert = () => {
  const handleAlert = async () => {
    const { value: password } = await Swal.fire({
      title: "Enter your password",
      input: "password",
      inputLabel: "Password",
      inputPlaceholder: "Enter your password",
      inputAttributes: {
        maxlength: "10",
        autocapitalize: "off",
        autocorrect: "off",
      },
    });
    if (password) {
      Swal.fire(`Entered password: ${password}`);
    }
  };
  return (
    <Col xxl="3" lg="4" sm="6" xs="12" className="box-col-4">
      <CommonCardWrapper heading={CardHeaderData.PasswordGeneratorAlert}>
        <Button color="primary" className="m-0" onClick={handleAlert}>
          {ClickIt}
        </Button>
      </CommonCardWrapper>
    </Col>
  );
};

export default PasswordGeneratorAlert;
