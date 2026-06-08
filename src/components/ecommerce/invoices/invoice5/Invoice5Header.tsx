import { ImagePath } from "@/constants";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import { Table } from "reactstrap";

const Invoice5Header = () => {
  return (
    <tr>
      <td className="border-0">
        <Table className="invoice-header-table">
          <tbody>
            <tr className="header-top-row">
              <td>
                <Image src={`${ImagePath}/logo/logo.png`} alt="logo" className="company-logo" width={120} height={35} unoptimized />
              </td>
              <td>
                <ul className="contact-info">
                  <li>
                    <SvgIcon iconId="call" className="stroke-icon call-icon" />
                    <span>(239) 555-0108</span>
                  </li>
                  <li className="contact-divider">
                    <SvgIcon iconId="email-box" className="stroke-icon email-icon" />
                    <span>cuba@themesforest.com</span>
                  </li>
                  <li>
                    <SvgIcon iconId="web" className="stroke-icon web-icon" />
                    <span>Website: www.cubathemes.com</span>
                  </li>
                </ul>
              </td>
            </tr>
            <tr className="header-bottom-row">
              <td className="invoice-to">
                <span className="invoice-to-label">Invoice to :</span>
                <span className="client-name">Brooklyn Simmons</span>
                <span className="client-address">2972 Westheimer Rd. Santa Ana, Illinois 85486</span>
                <span className="client-phone">Phone : (219) 555-0114</span>
                <span className="client-email">Email : yourmail@themesforest.com</span>
                <span className="client-website">Website: www.websites.com</span>
              </td>
              <td className="invoice-details">
                <h4 className="invoice-title">INVOICE</h4>
                <span className="payment-method">Bank Transfer</span>
                <span className="account-holder">Leslie Alexander</span>
                <span className="account-number">Bank Account : 0981234098765</span>
                <span className="account-code">Code : LEF098756</span>
              </td>
            </tr>
          </tbody>
        </Table>
      </td>
    </tr>
  );
};

export default Invoice5Header;
