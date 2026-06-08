import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ClickIt } from "@/constants";
import { PositionAlertType } from "@/types/bonusUi";
import { Button, Col } from "reactstrap";
import Swal from "sweetalert2";

const PositionAlert: React.FC<PositionAlertType> = ({ position, color, title }) => {
  const handleAlert = () => {
    const Toast = Swal.mixin({
      toast: true,
      position: position,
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
      title: "Signed in successfully",
    });
  };

  return (
    <Col xxl="3" lg="4" sm="6" xs="12">
      <CommonCardWrapper heading={title}>
        <Button color={color} className="m-0" onClick={handleAlert}>
          {ClickIt}
        </Button>
      </CommonCardWrapper>
    </Col>
  );
};

export default PositionAlert;
