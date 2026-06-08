import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ClickIt } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/SweetAlert";
import { Button, Col } from "reactstrap";
import Swal from "sweetalert2";

const AJAXRequestAlert = () => {
  const handleAlert = () => {
    Swal.fire({
      title: "Submit your Github username",
      input: "text",
      inputAttributes: {
        autocapitalize: "off",
      },
      showCancelButton: true,
      confirmButtonText: "Look up",
      showLoaderOnConfirm: true,
      preConfirm: async (login) => {
        try {
          const githubUrl = `
              https://api.github.com/users/${login}
            `;
          const response = await fetch(githubUrl);
          if (!response.ok) {
            return Swal.showValidationMessage(`
                ${JSON.stringify(await response.json())}
              `);
          }
          return response.json();
        } catch (error) {
          Swal.showValidationMessage(`
              Request failed: ${error}
            `);
        }
      },
      allowOutsideClick: () => !Swal.isLoading(),
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: `${result.value.login}'s avatar`,
          imageUrl: result.value.avatar_url,
        });
      }
    });
  };
  return (
    <Col xxl="3" lg="4" sm="6" xs="12" className="box-col-4">
      <CommonCardWrapper heading={CardHeaderData.AJAXRequestAlert}>
        <Button color="warning" className="m-0" onClick={handleAlert}>
          {ClickIt}
        </Button>
      </CommonCardWrapper>
    </Col>
  );
};

export default AJAXRequestAlert;
