import { Table } from "reactstrap";

const Invoice4Details = () => {
  return (
    <tr>
      <td className="border-0 p-0">
        <Table className="invoice-details-grid">
          <tbody>
            <tr>
              <td className="detail-item">
                <p className="detail-label">Date :</p>
                <span className="detail-value">10 Mar, 2025</span>
              </td>
              <td className="detail-item">
                <p className="detail-label">Invoice No :</p>
                <span className="detail-value">#VL25000365</span>
              </td>
              <td className="detail-item">
                <p className="detail-label">Account No :</p>
                <span className="detail-value">0981234098765</span>
              </td>
              <td className="detail-item">
                <p className="detail-label">Due Amount :</p>
                <span className="detail-value">$7860.00</span>
              </td>
            </tr>
          </tbody>
        </Table>
      </td>
    </tr>
  );
};

export default Invoice4Details;
