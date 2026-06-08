import { useAppSelector } from "@/redux/hooks";
import { getallCardTotal, getCartTotal } from "../../CustomFunctions";
import { Table } from "reactstrap";

const InvoiceItemsTable = () => {
  const { cart, tax } = useAppSelector((state) => state.cartData);
  return (
    <tr>
      <td className="border-0">
        <Table borderless className="order-details">
          <thead>
            <tr className="order-header">
              <th className="description-header">
                <span>Description</span>
              </th>
              <th className="rate-header">
                <span>Rate</span>
              </th>
              <th className="qty-header">
                <span>Qty</span>
              </th>
              <th className="total-header">
                <span>Line Total</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id} className="order-row">
                <td className="description-cell">
                  <span className={`dot primary-dot`}></span>
                  <span>{item.name}</span>
                </td>
                <td className="rate-cell">
                  <span>{item.price}</span>
                </td>
                <td className="qty-cell">
                  <span>{item.total}</span>
                </td>
                <td className="total-cell">
                  <span>${getCartTotal(item)}</span>
                </td>
              </tr>
            ))}
            <tr>
              <td></td>
              <td></td>
              <td className="subtotal-label">
                <span>Subtotal</span>
              </td>
              <td className="subtotal-value">
                <span>{getallCardTotal(cart)}</span>
              </td>
            </tr>
            <tr>
              <td></td>
              <td></td>
              <td className="tax-label">
                <span>Tax(5%)</span>
              </td>
              <td className="tax-value">
                <span>${(getallCardTotal(cart) * tax) / 100}</span>
              </td>
            </tr>
            <tr>
              <td></td>
              <td></td>
              <td className="amount-due-label">
                <span>Amount Due (USD)</span>
              </td>
              <td className="amount-due-value">
                <span>${getallCardTotal(cart) + (getallCardTotal(cart) * tax) / 100}</span>
              </td>
            </tr>
          </tbody>
        </Table>
      </td>
    </tr>
  );
};

export default InvoiceItemsTable;
