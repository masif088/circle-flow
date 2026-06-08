import { InvoiceItems } from "@/data/ecommerce/Invoice";
import { Table } from "reactstrap";

const Invoice3ItemsTable = () => {
  return (
    <tr>
      <td className="border-0 p-0">
        <Table className="invoice-items-table">
          <thead>
            <tr className="invoice-table-header">
              <th className="description-header">
                <span>Description</span>
              </th>
              <th className="qty-header">
                <span>Qty</span>
              </th>
              <th className="price-header">
                <span>Price</span>
              </th>
              <th className="subtotal-header">
                <span>Subtotal</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {InvoiceItems.map((item) => (
              <tr key={item.id} className="invoice-item-row">
                <td className="description-cell">
                  <span className={`color-indicator ${item.indicator}`}></span>
                  <ul className="item-info">
                    <li>
                      <h4 className="item-name">{item.name}</h4>
                      <span className="item-license">{item.license}</span>
                    </li>
                  </ul>
                </td>

                <td className="qty-cell">
                  <span>{item.qty}</span>
                </td>
                <td className="price-cell">
                  <span>${item.price}</span>
                </td>
                <td className="subtotal-cell">
                  <span>${item.qty * item.price}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </td>
    </tr>
  );
};

export default Invoice3ItemsTable;
