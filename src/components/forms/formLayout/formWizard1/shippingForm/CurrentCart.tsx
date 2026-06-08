import { CurrentCartTitle, ImagePath } from "@/constants";
import { CurrentCartTableBodyData, CurrentCartTableFooterData } from "@/data/forms/FormLayout";
import Image from "next/image";
import { Col, Table } from "reactstrap";

const CurrentCart = () => {
  return (
    <Col xl="4">
      <div className="shipping-info">
        <h5>{CurrentCartTitle}</h5>
        <div className="overflow-auto custom-scrollbar">
          <Table striped>
            <thead>
              <tr>
                <th scope="col">{"Product"}</th>
                <th scope="col">{"Product Detail"}</th>
                <th scope="col">{"Price"}</th>
              </tr>
            </thead>
            <tbody>
              {CurrentCartTableBodyData.map((data, index) => (
                <tr key={index}>
                  <td>
                    <Image src={`${ImagePath}/${data.imagePath}`} alt="t-shirt" width={50} height={100} unoptimized />
                  </td>
                  <td>
                    <div>
                      <h6>{data.productName}</h6>
                      <span>{data.productSum}</span>
                    </div>
                  </td>
                  <td>
                    <p>{data.price}</p>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              {CurrentCartTableFooterData.map((data, index) => (
                <tr key={index}>
                  <td>{data.footertitle}</td>
                  <td colSpan={2}>
                    {"$"}
                    {data.price}
                  </td>
                </tr>
              ))}
            </tfoot>
          </Table>
        </div>
      </div>
    </Col>
  );
};

export default CurrentCart;
