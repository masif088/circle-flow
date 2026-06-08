import { BrowseArticlesHeader, BrowseArticlesTitle, Href } from "@/constants";
import { KnowledgeBaseData } from "@/data/Knowledgebase";
import Link from "next/link";
import { Archive, ArrowRight, FileText } from "react-feather";
import { Badge, Card, CardBody, Col, Row } from "reactstrap";
import CommonCardHeader from "../shared/CommonCardHeader";

const BrowseArticles = () => {
  return (
    <Col sm="12">
      <div className="header-faq">
        <h5 className="mb-0">{BrowseArticlesTitle}</h5>
      </div>
      <Row>
        <Col sm="12">
          <Card>
            <CommonCardHeader title={BrowseArticlesHeader} />
            <CardBody>
              <Row className="browse g-sm-4 g-3">
                {KnowledgeBaseData.map((data) => (
                  <Col xl="4" className={data.id === 9 ? "xl-100" : "col-md-6"} key={data.id}>
                    <div className={`browse-articles`}>
                      <h6>
                        <span>
                          <Archive />
                        </span>
                        {data.title}
                      </h6>
                      <ul>
                        {data.knowledgeList &&
                          data.knowledgeList.map((data, index) => (
                            <li key={index}>
                              <Link href={Href}>
                                {data.fileTextIcon ? (
                                  <span>
                                    <FileText />
                                  </span>
                                ) : (
                                  <span>
                                    <ArrowRight />
                                  </span>
                                )}
                                <span>{data.text}</span>
                                {data.badge ? (
                                  <Badge color="primary" className="pull-right">
                                    {data.badge}
                                  </Badge>
                                ) : (
                                  ""
                                )}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </div>
                  </Col>
                ))}
              </Row>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Col>
  );
};
export default BrowseArticles;
