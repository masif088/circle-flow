import { CompanyCardData } from "@/data/Jobs";
import SvgIcon from "@/utils/SvgIcon";
import { Rating } from "react-simple-star-rating";
import { Button, Card, CardBody, Col, Row } from "reactstrap";

const CompaniesCards = () => {
  return (
    <Col xl="9" className="box-col-12 xl-66">
      <Row>
        {CompanyCardData.map((company, index) => (
          <Col xxl="3" md="4" sm="6" className="box-col-4 xl-50" key={index}>
            <Card>
              <CardBody>
                <div className="company-box">
                  <SvgIcon iconId={company.logo} />
                  <div className="company-name">
                    <h6>{company.companyName}</h6>
                    <div className="main-star-rating">
                      <div className="common-flex star-box justify-content-center">
                        <Rating initialValue={company.rating} size={16} readonly />
                      </div>
                    </div>
                    <p className="mb-2 c-o-light">{company.reviews}</p>
                    <div className="company-category bg-light-primary txt-primary">
                      <i className="fa fa-tag fa-flip-horizontal"></i>
                      <span>{company.category}</span>
                    </div>
                    <div className="company-desc">
                      <p>{company.description}</p>
                    </div>
                    <Button color="primary" className="btn-hover-effect" href="job_list_view">
                      Jobs Posted <span>({company.jobsPosted.toString().padStart(2, "0")})</span>
                    </Button>
                  </div>
                </div>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>
    </Col>
  );
};
export default CompaniesCards;
