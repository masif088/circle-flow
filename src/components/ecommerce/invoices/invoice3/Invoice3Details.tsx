import { Table } from "reactstrap";

const Invoice3Details = () => {
  return (
    <>
      <tr>
        <td className="border-0 p-0">
          <Table className="client-details-table">
            <tbody>
              <tr className="client-details-row">
                <td className="client-info">
                  <span className="client-title">CLIENT DETAILS</span>
                  <h4 className="client-name">Brooklyn Simmons</h4>
                  <span className="client-address">2118 Thornridge Cir. Syracuse, Connecticut 35624, United State</span>
                  <span className="client-phone">Phone : (239) 555-0108</span>
                </td>
                <td className="shipping-info">
                  <span className="shipping-title">SHIPPING ADDRESS</span>
                  <h4 className="shipping-name">Brooklyn Simmons</h4>
                  <span className="shipping-address">2972 Westheimer Rd. Santa Ana, Illinois 85486</span>
                  <span className="shipping-phone">Phone : (219) 555-0114</span>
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
    </>
  );
};

export default Invoice3Details;
