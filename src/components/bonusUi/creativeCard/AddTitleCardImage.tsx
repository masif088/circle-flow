import { ImagePath } from "@/constants";
import Image from "next/image";
import { Card, CardBody, Col } from "reactstrap";

const AddTitleCardImage = () => {
  return (
    <Col xxl="6" sm="12" xl="6" className="box-col-4">
      <Card className="common-hover">
        <CardBody>
          <div className="creative-wrapper">
            <Image
              className="img-fluid"
              src={`${ImagePath}/other-images/mountain.jpg`}
              alt="background image"
              width={100}
              height={100}
              unoptimized
            />
            <div className="creative-info w-100">
              <h4 className="text-white text-truncate">Add the title of the card</h4>
              <p className="text-white">
                This is an example card for you to use. you are able to include subtitles in your according.
              </p>
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default AddTitleCardImage;
