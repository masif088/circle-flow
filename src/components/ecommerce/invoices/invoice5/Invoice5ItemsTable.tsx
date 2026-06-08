import { Invoice5Items } from "@/data/ecommerce/Invoice";
import { Table } from "reactstrap";

const Invoice5ItemsTable = () => {
  const subtotal = Invoice5Items.reduce((acc, item) => acc + item.price * item.qty, 0);
  const taxRate = 0.15;
  const tax = subtotal * taxRate;
  const discount = 30;
  const total = subtotal + tax - discount;

  return (
    <tr>
      <td>
        <Table className="invoice-items-table">
          <thead>
            <tr className="invoice-table-header">
              <th className="number-header">
                <span>No.</span>
              </th>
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
            {Invoice5Items.map((item) => (
              <tr key={item.id} className="invoice-item">
                <td className="item-number">
                  <span>{item.id}</span>
                </td>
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
            <tr className="summary-row">
              <td></td>
              <td></td>
              <td></td>
              <td className="subtotal-label">
                <span>Subtotal</span>
              </td>
              <td className="subtotal-value">
                <span>${subtotal.toFixed(2)}</span>
              </td>
            </tr>
            <tr className="summary-row">
              <td></td>
              <td></td>
              <td></td>
              <td className="tax-label">
                <span>VAT / Tax {taxRate * 100}%</span>
              </td>
              <td className="tax-value">
                <span>${tax.toFixed(2)}</span>
              </td>
            </tr>
            <tr className="summary-row">
              <td></td>
              <td></td>
              <td></td>
              <td className="discount-label">
                <span>Discount</span>
              </td>
              <td className="discount-value">
                <span>${discount.toFixed(2)}</span>
              </td>
            </tr>
            <tr className="summary-row">
              <td></td>
              <td></td>
              <td></td>
              <td className="total-label">
                <span>Total Due</span>
              </td>
              <td className="total-value">
                <span>${total.toFixed(2)}</span>
              </td>
            </tr>
          </tbody>
        </Table>
      </td>
    </tr>
  );
};

export default Invoice5ItemsTable;
