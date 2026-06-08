import { ImagePath } from "@/constants";
import Image from "next/image";

const InvoiceHeader = () => {
  return (
    <>
      <tr>
        <td className="border-0 p-0">
          <table className="logo-wrapper">
            <tbody>
              <tr>
                <td>
                  <Image src={`${ImagePath}/logo/logo.png`} alt="logo" width={120} height={35} unoptimized />
                  <span className="phone-number">202-555-0258</span>
                </td>
                <td className="address">
                  <span>1982 Harvest Lane New York, NY12210 United State</span>
                </td>
              </tr>
            </tbody>
          </table>
        </td>
      </tr>
      <tr>
        <td className="border-0 p-0">
          <Image
            className="banner-image"
            src={`${ImagePath}/email-template/invoice-1/1.png`}
            alt="background"
            width={100}
            height={180}
            unoptimized
          />
        </td>
      </tr>
    </>
  );
};

export default InvoiceHeader;
