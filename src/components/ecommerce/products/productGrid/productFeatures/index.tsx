import ProductSidebar from "../../productSidebar/ProductSidebar";
import ProductTotal from "./productTotal/ProductTotal";
import { Button, Row } from "reactstrap";
import { SearchBox } from "./SearchBox";

const ProductFeatures = () => {
  return (
    <div className="feature-products">
      <div className="common-f-start justify-content-md-end mb-3">
        <Button color="primary" className="f-w-500" href="add_products">
          <i className="fa fa-plus pe-2"></i>Add Products
        </Button>
      </div>
      <ProductTotal />
      <Row>
        <ProductSidebar />
        <SearchBox />
      </Row>
    </div>
  );
};

export default ProductFeatures;
