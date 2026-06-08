import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ClickIt } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/SweetAlert";
import { Button, Col } from "reactstrap";
import Swal from "sweetalert2";

const RichHtmlAlert = () => {
  const handleAlert = () => {
    Swal.fire({
      title: "<strong>HTML <u>example</u></strong>",
      icon: "info",
      html: `
              You can use <b>bold text</b>,
              <a href="#" autofocus>links</a>,
              and other HTML tags
            `,
      showCloseButton: true,
      showCancelButton: true,
      focusConfirm: false,
      confirmButtonText: `
              <i class="fa fa-thumbs-up"></i> Great!
            `,
      confirmButtonAriaLabel: "Thumbs up, great!",
      cancelButtonText: `
              <i class="fa fa-thumbs-down"></i>
            `,
      cancelButtonAriaLabel: "Thumbs down",
    });
  };
  return (
    <Col xxl="3" lg="4" sm="6" xs="12" className="box-col-4">
      <CommonCardWrapper heading={CardHeaderData.RichHtmlAlert}>
        <Button color="warning" className="m-0" onClick={handleAlert}>
          {ClickIt}
        </Button>
      </CommonCardWrapper>
    </Col>
  );
};

export default RichHtmlAlert;
