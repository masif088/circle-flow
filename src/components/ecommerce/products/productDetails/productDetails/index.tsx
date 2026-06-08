import { useAppSelector } from "@/redux/hooks";
import { Card, CardBody, Col } from "reactstrap";
import { ProductColor } from "./ProductColor";
import { ProductDetailButton } from "./ProductDetailButton";
import { ProductRating } from "./ProductRating";
import { ProductSocial } from "./ProductSocial";
import { ProductTable } from "./ProductTable";
import { Quantity } from "./Quantity";

const ProductDetails = () => {
  const { symbol } = useAppSelector((state) => state.product);

  return (
    <Col xxl="5" className="box-col-12 order-xxl-0 order-1 box-ord-1">
      <Card>
        <CardBody>
          <div className="product-page-details">
            <h3>{"Women's Top"}</h3>
          </div>
          <div className="product-price">
            {symbol}350.00<del>{symbol}500.00 </del>
          </div>
          <ProductColor />
          <p>{"Rock paper scissors various dots half sleeves girl's regular fit t-shirt i 100% cotton t-shirt with half sleeve round neck i regular wear solid kids tees and black sleeve."}</p>
          <ProductTable />
          <ProductSocial />
          <Quantity />
          <ProductRating />
          <ProductDetailButton />
        </CardBody>
      </Card>
    </Col>
  );
};
export default ProductDetails;
