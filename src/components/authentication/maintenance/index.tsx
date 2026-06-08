import { DefaultRoute, MaintenanceTitle } from "@/constants";
import Link from "next/link";
import { Button, Container } from "reactstrap";

const Maintenance = () => {
  return (
    <div className="page-wrapper">
      <div className="error-wrapper maintenance-bg">
        <Container>
          <ul className="simple-list maintenance-icons">
            <li>
              <i className="fa fa-cog"></i>
            </li>
            <li>
              <i className="fa fa-cog"></i>
            </li>
            <li>
              <i className="fa fa-cog"></i>
            </li>
          </ul>
          <div className="maintenance-heading">
            <h2 className="headline">{MaintenanceTitle}</h2>
          </div>
          <h4 className="sub-content">
            {"Our Site is Currently under maintenance We will be back Shortly"}
            <br />
            {"Thank You For Patience"}
          </h4>
          <Link href={DefaultRoute}>
            <Button color="primary-gradien" size="lg" className="text-light">
              {"BACK TO HOME PAGE"}
            </Button>
          </Link>
        </Container>
      </div>
    </div>
  );
};
export default Maintenance;
