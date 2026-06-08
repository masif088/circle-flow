import { Cancel, Href, ImagePath, SaveThisJob, Submit, UIDesigner } from "@/constants";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Button, Card, CardBody, CardFooter, Col } from "reactstrap";
import PersonalDetails from "./PersonalDetails";
import UploadFiles from "./UploadFiles";
import YourEducation from "./YourEducation";
import YourExperience from "./YourExperience";
const Rating = dynamic(() => import("react-simple-star-rating").then((mod) => mod.Rating), {
  ssr: false,
  loading: () => <span>Loading Rating...</span>,
});

const ApplyForm = () => {
  return (
    <Col xl="9" className="box-col-12">
      <Card>
        <div className="job-search">
          <CardBody className="pb-0">
            <div className="d-flex">
              <Image
                className="img-40 img-fluid m-r-20"
                src={`${ImagePath}/job-search/1.jpg`}
                alt="jobSearch"
                width={100}
                height={100}
                unoptimized
              />
              <div className="flex-grow-1">
                <h6 className="f-w-600">
                  <a href={Href}>{UIDesigner}</a>
                  <span className="pull-right">
                    <Button color="primary">
                      <span>
                        <i className="fa fa-check text-white"></i>
                      </span>
                      {SaveThisJob}
                    </Button>
                  </span>
                </h6>
                <p>
                  {"Endless Telecom & Technologies , NY"}
                  <span>
                    <Rating className="ms-1" fillColor={"#FFAE1A"} initialValue={Math.random() * 5} size={16} />
                  </span>
                </p>
              </div>
            </div>
            <div className="job-description">
              <PersonalDetails />
              <YourEducation />
              <YourExperience />
              <UploadFiles />
            </div>
          </CardBody>
          <CardFooter className="common-flex justify-content-end">
            <Button color="primary" className="me-2">
              {Submit}
            </Button>
            <Button color="light">{Cancel}</Button>
          </CardFooter>
        </div>
      </Card>
    </Col>
  );
};
export default ApplyForm;
