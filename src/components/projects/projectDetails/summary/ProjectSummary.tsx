import { ImagePath } from "@/constants";
import { ProjectRadialBarChart } from "@/data/Projects";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Badge, Card, CardBody, Col, Row } from "reactstrap";
import CommonProjectHeader from "../common/CommonProjectHeader";
const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const ProjectSummary = () => {
  return (
    <Col xxl="8" className="box-col-12">
      <Card className="main-summary">
        <CommonProjectHeader title="Project Summary" subTitle="Due date exceeded for 24 projects" view="project_list" />
        <CardBody className="pt-0">
          <Row className="g-3">
            <Col md="8" className="order-md-0 order-1 xl-50">
              <ul className="summary-section">
                <li className="p-b-20">
                  <p>
                    The proposal&apos;s project summary is among its most crucial sections. It is probably the first
                    thing a reviewer will look at, so here is your best chance to catch their attention.
                  </p>
                </li>
                <li>
                  <ul className="common-space p-t-10">
                    <li>
                      <ul>
                        <li>
                          <p className="mb-1">{"Creation Date "}</p>
                          <span>14 March, 2024</span>
                        </li>
                        <li>
                          <p className="mb-1">{"Due Date "}</p>
                          <span>30 April, 2024</span>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <ul>
                        <li>
                          <p className="mb-1">Priority</p>
                          <Badge color="light-primary" className="badge-light-primary">
                            High
                          </Badge>
                        </li>
                        <li>
                          <p className="mb-1">Status</p>
                          <Badge color="light-success" className="badge-light-success">
                            In progress
                          </Badge>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <p className="p-t-10 mb-2">Resource</p>
                      <div className="attachment-file common-flex">
                        <div className="common-flex align-items-center">
                          <Image
                            className="img-fluid"
                            src={`${ImagePath}/project/files/pdf.png`}
                            alt="pdf"
                            width={30}
                            height={100}
                            unoptimized
                          />
                          <div className="d-block">
                            <p className="mb-0">Projects Webflow</p>
                            <p className="c-o-light">678 KB</p>
                          </div>
                        </div>
                        <Link href="../assets/pug/pages/template/text_file.pdf" download>
                          <i className="fa fa-download f-light"></i>
                        </Link>
                      </div>
                    </li>
                  </ul>
                </li>
              </ul>
            </Col>
            <Col md="4" className="xl-50">
              <div className="summary-chart-box">
                <ReactApexChart
                  options={ProjectRadialBarChart}
                  series={ProjectRadialBarChart?.series}
                  type={ProjectRadialBarChart?.chart?.type}
                />
              </div>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};
export default ProjectSummary;
