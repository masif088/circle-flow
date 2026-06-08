import { Col, Row } from "reactstrap";
import { SimilarJobs } from "@/constants";
import RightSidebarCards from "../common/rightSidebarCards";
import ProductDesignerCard from "./ProductDesignerCard";

const JobDetailsRightCards = () => {
  return (
    <Col xl="9" className="box-col-12">
      <ProductDesignerCard />
      <div className="header-faq">
        <h4 className="mb-0 f-w-600">{SimilarJobs}</h4>
      </div>
      <Row>
        <RightSidebarCards startLimit={1} endLimit={5} colClass="col-xl-6 xl-100" pagination ribbonColor="secondary" />
        <RightSidebarCards startLimit={7} endLimit={8} colClass="col-xl-12" pagination />
      </Row>
    </Col>
  );
};
export default JobDetailsRightCards;
