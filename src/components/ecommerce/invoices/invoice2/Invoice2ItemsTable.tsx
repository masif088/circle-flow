import { ImagePath } from "@/constants";
import { Products } from "@/data/ecommerce/Invoice";
import Image from "next/image";
import { Table } from "reactstrap";

const Invoice2ItemsTable = () => {
  return (
    <tr>
      <td className="border-0 p-0">
        <Table className="product-details-table">
          <thead>
            <tr className="product-table-header">
              <th className="product-header">
                <span>Products</span>
              </th>
              <th className="quantity-header">
                <span>Quantity</span>
              </th>
              <th className="price-header">
                <span>Price</span>
              </th>
              <th className="unit-header">
                <span>Unit</span>
              </th>
              <th className="vat-header">
                <span>Vat %</span>
              </th>
              <th className="total-header">
                <span>Total</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {Products.map((product, index) => (
              <tr key={product.id} className={`product-row ${index % 2 === 0 ? "striped-row" : ""}`}>
                <td className="product-cell">
                  <span className="product-image-container">
                    <Image
                      src={`${ImagePath}/dashboard-8/product-categories/${product.image}`}
                      alt={product.name}
                      className="common-img-size p-2"
                      width={100}
                      height={100}
                      unoptimized
                    />
                  </span>
                  <div className="product-info">
                    <h4 className="product-name">{product.name}</h4>
                    <span className="product-code">{product.code}</span>
                  </div>
                </td>

                <td className="quantity-cell">
                  <span>{product.quantity}</span>
                </td>
                <td className="price-cell">
                  <span>${product.price.toLocaleString()}</span>
                </td>
                <td className="unit-cell">
                  <span>{product.unit}</span>
                </td>
                <td className="vat-cell">
                  <span>{product.vat}</span>
                </td>
                <td className="total-cell">
                  <span>${(product.price * product.quantity).toLocaleString()}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </td>
    </tr>
  );
};

export default Invoice2ItemsTable;
