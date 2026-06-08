import { Button, Card, CardBody, Col, Row } from "reactstrap";

const DiscoverCard = () => {
  return (
    <Col xxl="6" xl="4" className="custom-rs-4 explore-wrap box-col-none">
      <Card className="explore-card">
        <CardBody>
          <Row>
            <Col xxl="6" className="custom-rs-12">
              <h5 className="mb-3">Discover, Collect and sell in the largest NFTs marketplace</h5>
              <p className="mb-3 f-light">
                If you are an artist then showcase your artwork and convert your art into NFT art.
              </p>
              <div className="group-btn">
                <Button color="primary" className="f-w-500" href="seller_list">
                  Explore
                </Button>
                <Button color="white" className="f-w-500" href="seller_details">
                  Sell Now
                </Button>
              </div>
              <ul className="decore">
                <li className="dot-gradient dot-1"></li>
                <li className="dot-gradient dot-2"></li>
              </ul>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default DiscoverCard;
