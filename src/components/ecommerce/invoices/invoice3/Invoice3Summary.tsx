import { Href } from "@/constants";
import Link from "next/link";
import { Table } from "reactstrap";

const Invoice3Summary = () => {
  return (
    <>
      <tr>
        <td className="border-0 p-0">
          <Table className="payment-total-table">
            <tbody>
              <tr className="payment-total-row">
                <td className="bank-transfer-info">
                  <span className="bank-title">BANK TRANSFER</span>
                  <h4 className="account-name">Leslie Alexander</h4>
                  <span className="account-number">Bank Account : 0981234098765</span>
                  <span className="account-code">Code : LEF098756</span>
                </td>
                <td className="total-amount-info">
                  <span className="total-title">TOTAL AMOUNT</span>
                  <h4 className="total-price">$240.00</h4>
                  <span className="tax-info">All Taxes included</span>
                </td>
              </tr>
            </tbody>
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
            <Link className="download-btn" href="/invoices/invoice_3" download>
              Download
              <i className="icon-arrow-right"></i>
            </Link>
          </span>
        </td>
      </tr>
    </>
  );
};

export default Invoice3Summary;
