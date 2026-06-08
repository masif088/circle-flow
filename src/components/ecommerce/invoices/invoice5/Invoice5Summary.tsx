import { Href, ImagePath } from "@/constants";
import Image from "next/image";
import Link from "next/link";

const Invoice5Summary = () => {
  return (
    <>
      <tr className="invoice-footer">
        <td className="signature-section">
          <Image
            src={`${ImagePath}/email-template/invoice-3/sign.png`}
            alt="sign"
            width={150}
            height={45}
            unoptimized
          />
          <span className="signature-name">Laurine T. Ebbert</span>
          <span className="signature-title">( Designer )</span>
        </td>
        <td className="invoice-actions">
          <span className="action-buttons">
            <Link className="print-btn" href={Href} onClick={() => window.print()}>
              Print Invoice
              <i className="icon-arrow-right"></i>
            </Link>
            <Link className="download-btn" href="/invoices/invoice_5" download>
              Download
              <i className="icon-arrow-right"></i>
            </Link>
          </span>
        </td>
      </tr>
    </>
  );
};

export default Invoice5Summary;
