import { ImagePath } from "@/constants";
import Image from "next/image";
import { Table } from "reactstrap";

const Invoice2Header = () => {
  return (
    <tr>
      <td className="border-0 p-0">
        <Table className="header-contact-table">
          <tbody>
            <tr>
              <td>
                <Image
                  src={`${ImagePath}/logo/logo.png`}
                  alt="logo"
                  className="invoice2-logo"
                  width={120}
                  height={35}
                  unoptimized
                />
                <address className="header-address">
                  <span>1982 Harvest Lane New York, NY12210 United State</span>
                </address>
              </td>
              <td className="header-contact-info">
                <span className="contact-detail">Email : cuba@themesforest.com</span>
                <span className="contact-detail">Website: www.cubathemes.com</span>
                <span className="contact-detail">Contact No : (316) 555-0116</span>
              </td>
            </tr>
          </tbody>
        </Table>
      </td>
    </tr>
  );
};

export default Invoice2Header;
