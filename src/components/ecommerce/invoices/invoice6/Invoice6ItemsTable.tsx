import { ImagePath } from "@/constants";
import { Invoice6Items } from "@/data/ecommerce/Invoice";
import { Col, Form, Row, Table } from "reactstrap";

const Invoice6ItemsTable = () => {
  const subtotal = Invoice6Items.reduce((acc, item) => acc + item.hours * item.rate, 0);
  const taxRate = 0.13;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  return (
    <>
      <div>
        <div className="invoice-table custom-scrollbar table-responsive">
          <Table bordered striped>
            <tbody>
              <tr>
                <td className="item">
                  <h6 className="p-2 mb-0">Item Description</h6>
                </td>
                <td className="Hours">
                  <h6 className="p-2 mb-0">Hours</h6>
                </td>
                <td className="Rate">
                  <h6 className="p-2 mb-0">Rate</h6>
                </td>
                <td className="subtotal">
                  <h6 className="p-2 mb-0">Sub-total</h6>
                </td>
              </tr>
              {Invoice6Items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <label className="mb-0">{item.name}</label>
                    <p className="m-0">{item.description}</p>
                  </td>
                  <td>
                    <p className="itemtext">{item.hours}</p>
                  </td>
                  <td>
                    <p className="itemtext">${item.rate}</p>
                  </td>
                  <td>
                    <p className="itemtext">${(item.hours * item.rate).toFixed(2)}</p>
                  </td>
                </tr>
              ))}
              <tr>
                <td>
                  <p className="itemtext"></p>
                </td>
                <td>
                  <p className="m-0">HST</p>
                </td>
                <td>
                  <p className="m-0">{(taxRate * 100).toFixed(0)}%</p>
                </td>
                <td>
                  <p className="m-0">${tax.toFixed(2)}</p>
                </td>
              </tr>
              <tr>
                <td></td>
                <td></td>
                <td className="Rate">
                  <h6 className="mb-0 p-2">Total</h6>
                </td>
                <td className="payment">
                  <h6 className="mb-0 p-2">${total.toFixed(2)}</h6>
                </td>
              </tr>
            </tbody>
          </Table>
        </div>
        <Row>
          <Col md="8">
            <div>
              <p className="legal">
                <strong>Thank you for your business!</strong>Payment is expected within 31 days; please process this
                invoice within that time. There will be a 5% interest charge per month on late invoices.
              </p>
            </div>
          </Col>
          <Col md="4">
            <Form className="text-md-end text-center">
              <input
                type="image"
                src={`${ImagePath}/other-images/paypal.png`}
                name="submit"
                alt="PayPal - The safer, easier way to pay online!"
              />
            </Form>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default Invoice6ItemsTable;
