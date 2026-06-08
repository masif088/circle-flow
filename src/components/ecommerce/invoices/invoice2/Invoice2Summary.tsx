import { Href } from "@/constants";
import Link from "next/link";
import { Table } from "reactstrap";

const Invoice2Summary = () => {
  return (
    <>
      <tr>
        <td className="border-0 p-0">
          <Table className="invoice-total-table">
            <tfoot>
              <tr>
                <td className="invoice-label subtotal">
                  <span>Subtotal</span>
                  <span className="colon">:</span>
                </td>
                <td className="invoice-value">
                  <span>$26,400.00</span>
                </td>
              </tr>
              <tr>
                <td className="invoice-label">
                  <span>VAT (0%)</span>
                  <span className="colon">:</span>
                </td>
                <td className="invoice-value">
                  <span>$0.00</span>
                </td>
              </tr>
              <tr>
                <td className="invoice-label">
                  <span>Shipping Rate</span>
                  <span className="colon">:</span>
                </td>
                <td className="invoice-value">
                  <span>$10.00</span>
                </td>
              </tr>
              <tr>
                <td className="invoice-label total">
                  <span>Total Amount</span>
                  <span className="colon">:</span>
                </td>
                <td className="invoice-value total">
                  <span>$26,410.00</span>
                </td>
              </tr>
            </tfoot>
          </Table>
        </td>
      </tr>

      <tr>
        <td className="border-0 p-0">
          <span className="divider-line"></span>
        </td>
      </tr>
      <tr>
        <td className="border-0 p-0 pb-3">
          <span className="invoice-actions">
            <Link className="print-btn" href={Href} onClick={() => window.print()}>
              Print Invoice
              <i className="icon-arrow-right"></i>
            </Link>
            <a className="download-btn" href={Href} download>
              Download
              <i className="icon-arrow-right"></i>
            </a>
          </span>
        </td>
      </tr>
    </>
  );
};

export default Invoice2Summary;
