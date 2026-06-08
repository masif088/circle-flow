import { useAppSelector } from "@/redux/hooks";
import { getallCardTotal } from "../../CustomFunctions";

const InvoiceDetails = () => {
  const { cart, tax } = useAppSelector((state) => state.cartData);
  return (
    <tr>
      <td className="border-0 p-0">
        <table className="bill-content">
          <tbody>
            <tr>
              <td className="billed-to">
                <span>Billed To</span>
                <h6>Cuba Matchett Vandelay Group LTD </h6>
              </td>
              <td className="invoice-date">
                <span>Invoice Date</span>
                <h6>09/03/2025</h6>
              </td>
              <td className="invoice-number">
                <span>Invoice Number</span>
                <h6>#VL25000365</h6>
              </td>
              <td className="amount-due">
                <span>Amount Dus (USD)</span>
                <h2>$ {getallCardTotal(cart) + (getallCardTotal(cart) * tax) / 100}</h2>
              </td>
            </tr>
            <tr>
              <td className="billed-address">
                <h6>2118 Thornridge Cir. Syracuse, Connecticut 35624, United State</h6>
              </td>
            </tr>
          </tbody>
        </table>
      </td>
    </tr>
  );
};

export default InvoiceDetails;
