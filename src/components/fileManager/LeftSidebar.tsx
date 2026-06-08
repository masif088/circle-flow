import {useState} from "react"
import { Href, ImagePath } from "@/constants";
import { fileCategories, pricingPlans } from "@/data/FileManager";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import { Database } from "react-feather";
import { Button, Card, CardBody, Col, Progress } from "reactstrap";

const LeftSidebar = () => {
  const [open,setOpen] = useState(false) 

  return (
    <Col xl="3" className="box-col-6 pe-0 xl-4">
      <div className="md-sidebar">
        <Button color="primary" className="md-sidebar-toggle" href={Href} onClick={() => setOpen(pre =>!pre)}>
          file filter
        </Button>
        <div className={`md-sidebar-aside job-left-aside custom-scrollbar ${open ? "open" : ""}`}>
          <div className="file-sidebar">
            <Card>
              <CardBody>
                <div className="common-sort-card">
                  <h5 className="mb-3">Sort By File Type </h5>
                  <ul className="files-left-icons file-type-icons">
                    {fileCategories.map((category) => (
                      <li key={category.id}>
                        <a id={category.id} href={Href}>
                          <div>
                            <SvgIcon iconId={category.icon} />
                            <span>
                              {category.name}
                              <span>({category.count})</span>
                            </span>
                          </div>
                          <span>{category.size}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <hr />
                <ul>
                  <li>
                    <div className="btn btn-outline-primary">
                      <Database />
                      Storage
                    </div>
                    <div className="m-t-15">
                      <div className="progress sm-progress-bar mb-1">
                        <Progress bar color="primary" value={25}></Progress>
                      </div>
                      <p>25 GB of 128 GB used</p>
                    </div>
                  </li>
                </ul>
                <hr />
                <ul>
                  {pricingPlans.map((plan) => (
                    <li key={plan.id}>
                      <div className="pricing-plan">
                        <h5>{plan.title}</h5>
                        <h6>{plan.price}</h6>
                        <p>{plan.storage}</p>
                        <Button outline color="primary" size="xs">
                          {plan.buttonText}
                        </Button>
                        <Image className="bg-img" src={`${ImagePath}/${plan.image}`} alt="folder" width={128} height={128} unoptimized />
                      </div>
                    </li>
                  ))}
                </ul>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </Col>
  );
};
export default LeftSidebar;
