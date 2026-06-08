import { ImagePath } from "@/constants";
import { Products } from "@/data/ecommerce/Order";
import Image from "next/image";
import { Card, CardBody, CardHeader, Col, Table } from "reactstrap";

const OrderNumber = () => {
  return (
    <Col xs="12">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Order Number: #1801</h5>
          </div>
        </CardHeader>
        <CardBody className="order-details-product pt-0">
          <div className="custom-scrollbar">
            <Table responsive>
              <thead>
                <tr>
                  <th scope="col">Image</th>
                  <th scope="col">Product</th>
                  <th scope="col">Price</th>
                  <th scope="col">Qty</th>
                  <th scope="col">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {Products.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="light-product-box">
                        <Image
                          className="img-fluid"
                          src={`${ImagePath}/${product.image}`}
                          alt={product.alt}
                          width={60}
                          height={100}
                          unoptimized
                        />
                      </div>
                    </td>
                    <td>
                      <ul>
                        <li>
                          <h6>
                            <a href={product.productLink}>{product.name}</a>
                          </h6>
                        </li>
                        <li>
                          <p>{product.brand}</p>
                          <span className="common-dot"></span>
                          <span>
                            Colour: <span>{product.color}</span>
                          </span>
                        </li>
                      </ul>
                    </td>
                    <td>${product.price.toFixed(2)}</td>
                    <td>{product.quantity}</td>
                    <td>${product.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default OrderNumber;
