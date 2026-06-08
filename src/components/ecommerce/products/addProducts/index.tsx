import { useCallback, useState } from "react";
import { Card, CardBody, CardHeader, Col, Row, TabContent, TabPane } from "reactstrap";
import AddProductDetails from "./AddProductDetails";
import AddProductLeftSide from "./AddProductLeftSide";
import ProductGallery from "./ProductGallery";
import AdditionalOptions from "./additionalOptions";
import ProductCategories from "./productCategories";
import ProductPriceDiscount from "./productPriceDiscount";

const AddProduct = () => {
  const [steps, setSteps] = useState(1);
  const activeCallBack = useCallback((tab: number) => setSteps(tab), []);

  return (
    <Col xs="12">
      <Card>
        <CardHeader>
          <h5>Product Form</h5>
        </CardHeader>
        <CardBody>
          <Row className="g-xl-5 g-3">
            <AddProductLeftSide activeCallBack={activeCallBack} steps={steps} />
            <Col xxl="9" xl="8" className="box-col-8 position-relative">
              <TabContent className="custom-input" activeTab={steps}>
                <TabPane tabId={1}>
                  <AddProductDetails activeCallBack={activeCallBack} />
                </TabPane>
                <TabPane tabId={2}>
                  <ProductGallery activeCallBack={activeCallBack} />
                </TabPane>
                <TabPane tabId={3}>
                  <ProductCategories activeCallBack={activeCallBack} />
                </TabPane>
                <TabPane tabId={4}>
                  <ProductPriceDiscount activeCallBack={activeCallBack} />
                </TabPane>
                <TabPane tabId={5}>
                  <AdditionalOptions activeCallBack={activeCallBack} />
                </TabPane>
              </TabContent>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};
export default AddProduct;
