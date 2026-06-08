import { ImagePath } from "@/constants";
import Image from "next/image";
import { Table } from "reactstrap";

const Invoice4Header = () => {
  return (
    <tr>
      <td className="border-0">
        <Table className="invoice-header-table">
          <tbody>
            <tr className="invoice-header-row">
              <td className="invoice-client-info">
                <h4 className="invoice-title">INVOICE</h4>
                <ul className="client-details">
                  <li>
                    <span className="invoice-to-label">Invoice to :</span>
                  </li>
                  <li>
                    <span className="client-name">Brooklyn Simmons</span>
                    <span className="client-address">2972 Westheimer Rd. Santa Ana, Illinois 85486</span>
                    <span className="client-phone">Phone : (219) 555-0114</span>
                    <span className="client-email">Email : yourmail@themesforest.com</span>
                    <span className="client-website">Website: www.websites.com</span>
                  </li>
                </ul>
              </td>
              <td className="company-info">
                <Image src={`${ImagePath}/logo/logo.png`} alt="logo" className="company-logo" width={170} height={50} unoptimized />
                <span className="company-address">2118 Thornridge Cir. Syracuse, Connecticut 35624, United State</span>
                <span className="company-phone">Phone : (239) 555-0108</span>
                <span className="company-email">Email : cuba@themesforest.com</span>
                <span className="company-website">Website: www.cubathemes.com</span>
              </td>
            </tr>
          </tbody>
        </Table>
      </td>
    </tr>
  );
};

export default Invoice4Header;
