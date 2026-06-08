import { Href, ImagePath, PortfolioTitle } from "@/constants";
import { dynamicNumber } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import { Gallery, Item } from "react-photoswipe-gallery";
import { Card, CardBody, Col, Row } from "reactstrap";

const PhotosTab = () => {
  return (
    <Row>
      <Col sm="12">
        <Card>
          <CardBody className="my-gallery gallery-with-description">
            <Row>
              <Gallery withCaption>
                {dynamicNumber(8).map((item, i) => (
                  <Col xxl="3" lg="4" sm="6" key={i} className="box-col-4">
                    <Item
                      original={`${ImagePath}/lightgallry/0${item}.jpg`}
                      caption="Using a camera's lens to record moments in time is the art form known as photography. To produce aesthetically striking photos, it entails the deft use of light, composition, and subject matter."
                      width="1600"
                      height="950"
                    >
                      {({ ref, open }) => (
                        <Link href={Href} onClick={open}>
                          <Image
                            className="img-thumbnail common-img-size border-bottom-0 p-2 rounded-0 rounded-top-1"
                            ref={ref}
                            src={`${ImagePath}/lightgallry/0${item}.jpg`}
                            alt="Image_description"
                            width={100}
                            height={100}
                            unoptimized
                          />
                          <div className="caption border-top-0">
                            <h4>{PortfolioTitle}</h4>
                            <p className="mt-1">
                              An admin theme is a visually beautiful and practical design template created especially
                              for a website&apos;s or application&apos;s backend.
                            </p>
                            <ul className="common-flex">
                              <li>
                                <i className="fa fa-heart"></i>
                                <span>2.4K</span>
                              </li>
                              <li>
                                <i className="fa fa-comments"></i>
                                <span>575</span>
                              </li>
                              <li>
                                <i className="fa fa-paper-plane"></i>
                              </li>
                            </ul>
                          </div>
                        </Link>
                      )}
                    </Item>
                  </Col>
                ))}
              </Gallery>
            </Row>
          </CardBody>
        </Card>
      </Col>
    </Row>
  );
};

export default PhotosTab;
