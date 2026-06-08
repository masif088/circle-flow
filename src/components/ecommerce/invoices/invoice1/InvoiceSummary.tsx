import { Href, ImagePath } from "@/constants";
import Image from "next/image";

const InvoiceSummary = () => {
  return (
    <tr className="invoice-footer">
      <td>
        <Image src={`${ImagePath}/email-template/invoice-1/sign.png`} alt="sign" width={145} height={43} unoptimized />
        <span className="signature-line"></span>
        <span className="authorized-sign">Authorized Sign</span>
      </td>
      <td>
        <span className="invoice-actions">
          <a className="print-btn" href="#!" onClick={() => window.print()}>
            Print Invoice
            <i className="icon-arrow-right"></i>
          </a>
          <a className="download-btn" href={Href} download>
            Download
            <i className="icon-arrow-right"></i>
          </a>
        </span>
      </td>
    </tr>
  );
};

export default InvoiceSummary;
