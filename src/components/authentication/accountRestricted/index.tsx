import { Href, ImagePath } from "@/constants";
import Image from "next/image";
import { Button, Col } from "reactstrap";

const AccountRestricted = () => {
  return (
    <Col xs="12" className="p-0">
      <div className="login-card login-dark">
        <div className="restricted-account">
          <div>
            <a className="logo" href={Href}>
              <Image
                className="img-fluid for-light"
                src={`${ImagePath}/logo/logo.png`}
                alt="loginpage"
                width={120}
                height={120}
                unoptimized
              />

              <Image
                className="img-fluid for-dark"
                src={`${ImagePath}/logo/logo_dark.png`}
                alt="loginpage"
                width={120}
                height={120}
                unoptimized
              />
            </a>
          </div>
          <div className="login-main">
            <form className="theme-form">
              <h2>Your account login is restricted </h2>
              <p>
                Access to your account may be restricted you may have violated
                our professional community policies.
              </p>
              <Button color="primary" href="/sample_page" target="_self">
                Home Page
              </Button>
              <Image
                className="img-fluid auth-img-size "
                src={`${ImagePath}/login/4.png`}
                alt="restricted account"
                width={100}
                height={100}
                unoptimized
              />
            </form>
          </div>
        </div>
      </div>
    </Col>
  );
};

export default AccountRestricted;
