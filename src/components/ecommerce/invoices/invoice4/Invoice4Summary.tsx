import { Href, ImagePath } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import { Table } from "reactstrap";

const Invoice4Summary = () => {
  return (
    <>
      <tr>
        <td className="border-0 p-0">
          <Table className="payment-summary-table">
            <tbody>
              <tr className="payment-summary-row">
                <td className="payment-terms">
                  <span className="terms-label">Payment Teams : </span>
                  <span className="terms-description">
                    This denotes a payment credit for a full month&apos;s supply.
                  </span>
                </td>
                <td className="payment-breakdown">
                  <ul className="breakdown-list">
                    <li className="breakdown-item">
                      <span className="breakdown-label">Subtotal</span>
                      <span className="breakdown-separator">:</span>
                      <span className="breakdown-value">$6000.00</span>
                    </li>
                    <li className="breakdown-item">
                      <span className="breakdown-label">Tax</span>
                      <span className="breakdown-separator">:</span>
                      <span className="breakdown-value">$50.00</span>
                    </li>
                    <li className="breakdown-item">
                      <span className="breakdown-label">Discount</span>
                      <span className="breakdown-separator">:</span>
                      <span className="breakdown-value">$30.00</span>
                    </li>
                    <li className="breakdown-item total-due">
                      <span className="breakdown-label">Total Due</span>
                      <span className="total-amount">$6020.00</span>
                    </li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </Table>
        </td>
      </tr>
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
            <Link className="download-btn" href={Href} download>
              Download
              <i className="icon-arrow-right"></i>
            </Link>
          </span>
        </td>
      </tr>
    </>
  );
};

export default Invoice4Summary;
