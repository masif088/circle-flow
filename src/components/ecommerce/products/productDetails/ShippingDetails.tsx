import { ProductBrandData } from "@/data/ecommerce/Products";
import { Card, CardBody } from "reactstrap";

export const ShippingDetails = () => {
  return (
    <Card>
      <CardBody>
        <div className="collection-filter-block">
          <ul className="pro-services">
            {ProductBrandData.map((item, index) => (
              <li key={index}>
                <div className="d-flex">
                  {item.icon}
                  <div className="flex-grow-1">
                    <h6>{item.text}</h6>
                    <span>{item.span}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </CardBody>
    </Card>
  );
};
