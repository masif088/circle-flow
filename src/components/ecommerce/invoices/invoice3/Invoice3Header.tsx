import { ImagePath } from "@/constants";
import Image from "next/image";
import { Table } from "reactstrap";

const Invoice3Header = () => {
  return (
    <tr>
      <td className="border-0">
        <Table className="invoice-header-bg">
          <tbody>
            <tr>
              <td className="logo-section">
                <Image src={`${ImagePath}/logo/logo.png`} alt="logo" className="invoice2-logo" width={120} height={35} unoptimized />
                <address className="header-address">
                  <span>1982 Harvest Lane New York, NY12210 United State</span>
                </address>
              </td>
              <td className="invoice-info">
                <span className="invoice-title">Invoice</span>
                <span className="invoice-number">Receipt #1923195</span>
                <span className="invoice-date">May 02, 2024</span>
              </td>
            </tr>
          </tbody>
        </Table>
      </td>
    </tr>
  );
};

export default Invoice3Header;
