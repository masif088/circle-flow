import { Href, ImagePath } from "@/constants";
import { TrendingCreatorList } from "@/data/dashboard/Nft";
import Image from "next/image";
import { Card, CardBody, CardHeader, Col, Table } from "reactstrap";

const TrendingCreator = () => {
  return (
    <Col xxl="3" xl="4" md="6" className="custom-rs-4 box-col-6">
      <Card className="trending-card">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5 className="m-0">Trending Creator</h5>
            <div className="card-header-right-icon">
              <a href="seller_list">View All</a>
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0 activity-card">
          <div className="appointment-table customer-table">
            <Table borderless responsive>
              <tbody>
                {TrendingCreatorList.map((project) => (
                  <tr key={project.id}>
                    <td>
                      <Image
                        className="img-fluid img-40 rounded-circle me-2"
                        src={`${ImagePath}${project.img}`}
                        alt={project.alt}
                        width={100}
                        height={100}
                        unoptimized
                      />
                    </td>
                    <td className="img-content-box">
                      <a className="d-block f-w-500" href={Href}>
                        {project.title}
                      </a>
                      <span className="f-light">{project.items}</span>
                    </td>
                    <td className="text-end">
                      <span className="f-w-500">{project.price}</span>
                      <span className="d-block f-light">{project.currency}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default TrendingCreator;
