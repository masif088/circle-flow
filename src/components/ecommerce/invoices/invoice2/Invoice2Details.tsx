import { Table } from "reactstrap";

const Invoice2Details = () => {
  return (
    <>
      <tr>
        <td className="border-0 p-0">
          <Table className="invoice-summary-table">
            <tbody>
              <tr className="invoice-summary-row">
                <td className="invoice-detail">
                  <span className="invoice-label">Invoice No.</span>
                  <h4 className="invoice-value">#VL25000365</h4>
                </td>
                <td className="invoice-detail">
                  <span className="invoice-label">Date : </span>
                  <h4 className="invoice-value">09/03/2025</h4>
                </td>
                <td className="invoice-detail">
                  <span className="invoice-label">Payment Status :</span>
                  <h4 className="payment-status paid">Paid</h4>
                </td>
                <td className="invoice-detail">
                  <span className="invoice-label">Total Amount :</span>
                  <h4 className="total-amount">$26,410.00</h4>
                </td>
              </tr>
            </tbody>
          </Table>
        </td>
      </tr>
      <tr>
        <td className="border-0 p-0">
          <Table className="address-table">
            <tbody>
              <tr className="address-row">
                <td className="billing-address">
                  <span className="address-title">BILLING ADDRESS</span>
                  <h4 className="address-name">Brooklyn Simmons</h4>
                  <span className="address-street">2118 Thornridge Cir. Syracuse, Connecticut 35624, United State</span>
                  <span className="address-phone">Phone : (239) 555-0108</span>
                </td>
                <td className="shipping-address">
                  <span className="address-title">SHIPPING ADDRESS</span>
                  <h4 className="address-name">Cameron Williamson</h4>
                  <span className="address-street">2972 Westheimer Rd. Santa Ana, Illinois 85486</span>
                  <span className="address-phone">Phone : (219) 555-0114</span>
                </td>
              </tr>
            </tbody>
          </Table>
        </td>
      </tr>
    </>
  );
};

export default Invoice2Details;
