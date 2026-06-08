import { Card, CardBody, Col } from "reactstrap";

const AddTitleCardHoverImage = () => {
  return (
    <Col xxl="3" xs="12" className="box-col-4">
      <Card className="common-hover">
        <CardBody>
          <div className="overlay-card">
            <div className="overlay">
              <div className="overlay-box" />
              <div className="overlay-box overlay-heading">
                <h5 className="light-white">Add the title of the card</h5>
                <hr />
              </div>
              <div className="overlay-box overlay-subtitle">
                <p className="overlay-pera">
                  This is an example card for you to use. you are able to include subtitles in your according.
                </p>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default AddTitleCardHoverImage;
