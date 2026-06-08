import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ClickIt } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/SweetAlert";
import { LoginFormResult } from "@/types/bonusUi";
import { Button, Col } from "reactstrap";
import Swal from "sweetalert2";

const RegistrationForm = () => {
  const handleAlert = async () => {
    const result = await Swal.fire<LoginFormResult>({
      title: "Registration Form",
      html: `
        <div class="swal2-wrapper custom-input">
          <div class="mb-3">
            <label for="swal-input-email" class="form-label">Email Address:</label>
            <input id="swal-input-email" class="swal2-input form-control" placeholder="Enter your email address">
          </div>
          <div class="mb-3">
            <label for="swal-input-password" class="form-label">Your Password:</label>
            <input type="password" id="swal-input-password" class="swal2-input form-control" placeholder="Enter your password">
          </div>
          <div class="swal2-select mb-3">
            <label for="swal-input-select">Select Country:</label>
            <select id="swal-input-select" class="swal2-input form-select">
              <option value="India">India</option>
              <option value="US">US</option>
              <option value="UK">UK</option>
              <option value="Africa">Africa</option>
            </select>
          </div>
          <div class="swal2-genders mb-3">
            <label>Gender:</label>
            <div class="swal2-radio-group">
              <input type="radio" id="radio-male" name="swal-radio" value="Male" class="form-check-input mt-0" checked>
              <label for="radio-male">Male</label>
              <input type="radio" id="radio-female" name="swal-radio" value="Female" class="form-check-input ms-2 mt-0">
              <label for="radio-female">Female</label>
            </div>
          </div>
          <div class="swal2-checkbox justify-content-start">
            <input type="checkbox" id="swal-input-accept" class="form-check-input me-2">
            <label for="swal-input-accept" class="mb-0">I accept the terms and conditions.</label>
          </div>
        </div>
      `,
      confirmButtonText: "Register",
      focusConfirm: false,
      preConfirm: () => {
        const email = (document.getElementById("swal-input-email") as HTMLInputElement)?.value;
        const password = (document.getElementById("swal-input-password") as HTMLInputElement)?.value;
        const country = (document.getElementById("swal-input-select") as HTMLSelectElement)?.value;
        const gender = (document.querySelector('input[name="swal-radio"]:checked') as HTMLInputElement)?.value;
        const accept = (document.getElementById("swal-input-accept") as HTMLInputElement)?.checked;

        if (!email || !password) {
          Swal.showValidationMessage("Please enter email and password.");
          return;
        }

        return { email, password, country, gender, accept };
      },
    });

    if (result.isConfirmed && result.value) {
      const { email, password, country, gender, accept } = result.value;
      Swal.fire({
        icon: "success",
        title: "Registration Successful",
        html: `
          <b>Email:</b> ${email}<br/>
          <b>Password:</b> ${password}<br/>
          <b>Country:</b> ${country}<br/>
          <b>Gender:</b> ${gender}<br/>
          <b>Accepted T&C:</b> ${accept ? "Yes" : "No"}
        `,
      });
    }
  };

  return (
    <Col xxl="3" lg="4" sm="6" xs="12" className="box-col-4">
      <CommonCardWrapper heading={CardHeaderData.RegistrationForm}>
        <Button color="primary" className="m-0" onClick={handleAlert}>
          {ClickIt}
        </Button>
      </CommonCardWrapper>
    </Col>
  );
};

export default RegistrationForm;
