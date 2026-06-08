import { InvoiceServices } from "@/data/ecommerce/Invoice";
import { Table } from "reactstrap";

const Invoice4ItemsTable = () => {
  return (
    <>
      <tr>
        <td className="border-0 p-0">
          <Table className="invoice-items-table">
            <thead>
              <tr className="invoice-table-header">
                <th className="description-header">
                  <span>Description</span>
                </th>
                <th className="price-header">
                  <span>Unite Price</span>
                </th>
                <th className="quantity-header">
                  <span>Quantity</span>
                </th>
                <th className="subtotal-header">
                  <span>Subtotal</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {InvoiceServices.map((item) => (
                <tr key={item.id} className="invoice-item">
                  <td className="item-description">
                    <h4 className="item-title">{item.title}</h4>
                    <span className="item-license">{item.license}</span>
                  </td>
                  <td className="item-price">
                    <span>${item.price.toFixed(2)}</span>
                  </td>
                  <td className="item-quantity">
                    <span>{item.qty}</span>
                  </td>
                  <td className="item-subtotal">
                    <span>${(item.price * item.qty).toFixed(2)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </td>
      </tr>
      <tr>
        <td className="border-0 p-0">
          <span className="gradient-divider"></span>
        </td>
      </tr>
    </>
  );
};

export default Invoice4ItemsTable;
