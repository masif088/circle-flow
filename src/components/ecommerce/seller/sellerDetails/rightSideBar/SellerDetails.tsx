import SvgIcon from "@/utils/SvgIcon";
import { AccordionBody, AccordionHeader, AccordionItem } from "reactstrap";

const SellerDetails = () => {
  return (
    <AccordionItem>
      <AccordionHeader targetId="1">Seller Details</AccordionHeader>
      <AccordionBody accordionId="1">
        <div className="common-f-start">
          <SvgIcon iconId="logo-1" />
          <div>
            <h5>Gadget Grove</h5>
            <span className="c-o-light">Journee McDaniel</span>
          </div>
        </div>
        <ul className="seller-details">
          <li>
            <div>
              <i className="fa fa-location-dot"></i>
              <h6>Location </h6>
            </div>
            <span>Germany</span>
          </li>
          <li>
            <div>
              <i className="fa fa-phone"></i>
              <h6>Phone Number </h6>
            </div>
            <span>+49 30901820</span>
          </li>
          <li>
            <div>
              <i className="fa fa-envelope"></i>
              <h6>Email</h6>
            </div>
            <span>Crewwilcox@gmail.com</span>
          </li>
          <li>
            <div>
              <i className="fa fa-square-up-right"></i>
              <h6>URL</h6>
            </div>
            <a href="https://www.pixelstrap.com" target="_blank">
              https://www.pixelstrap.com
            </a>
          </li>
        </ul>
      </AccordionBody>
    </AccordionItem>
  );
};

export default SellerDetails;
