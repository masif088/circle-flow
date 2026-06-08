import { Href, ImagePath } from "@/constants";
import { HoverData, HoverData16 } from "@/data/Gallery";
import Image from "next/image";
import Link from "next/link";
import { Gallery, Item } from "react-photoswipe-gallery";
import { Button, Card, CardBody, Col, Container, Row } from "reactstrap";
import CommonCardHeader from "../shared/CommonCardHeader";

const GalleryHover = () => {
  return (
    <Container fluid>
      {HoverData.map((data, index) => (
        <Row key={index}>
          <Col sm="12">
            <Card>
              <CommonCardHeader title={`Hover Effect ${data.hoverEffect}`} />
              <CardBody>
                <Row className="my-gallery gallery mb-auto">
                  <Gallery>
                    {data &&
                      data.images.map((img, index) => {
                        return (
                          <figure className={`mx-0 col-md-3 col-6 img-hover hover-${data.hoverEffect}`} key={index}>
                            <Item original={`${ImagePath}/big-lightgallry/${img}`} width="1024" height="768">
                              {({ ref, open }) => (
                                <Link href={Href} onClick={open}>
                                  <div className="overflow-hidden">
                                    <Image
                                      ref={ref}
                                      src={`${ImagePath}/lightgallry/${img}`}
                                      alt={img}
                                      className="gallery-img-size"
                                      width={100}
                                      height={100}
                                      unoptimized
                                    />
                                  </div>
                                </Link>
                              )}
                            </Item>
                          </figure>
                        );
                      })}
                  </Gallery>
                </Row>
              </CardBody>
            </Card>
          </Col>
        </Row>
      ))}
      <Row>
        <Col sm="12">
          <Card>
            <CommonCardHeader title={`Hover Effect 16`} />
            <CardBody>
              <Row className="my-gallery gallery mb-auto">
                <Gallery>
                  {HoverData16.images.map((item, index) => (
                    <figure className={`mx-0 col-xxl-3 col-xl-4 col-md-6 box-col-4 img-hover`} key={index}>
                      <Item original={`${ImagePath}/big-lightgallry/${item.img}`} width="1024" height="768">
                        {({ ref, open }) => (
                          <Link href={Href} onClick={open} className="hover-16">
                            <div>
                              <Image
                                ref={ref}
                                src={`${ImagePath}/lightgallry/${item.img}`}
                                alt="item.img"
                                className="gallery-img-size"
                                width={100}
                                height={100}
                                unoptimized
                              />
                            </div>
                            <div className={item.overlayClass}>
                              <div className="overlay-content">
                                <h5>{item.title}</h5>
                                <p>{item.desc}</p>
                                <div className="common-align gap-2">
                                  <Button color={item.btn1.color}>{item.btn1.label}</Button>
                                  <Button color={item.btn2.color}>{item.btn2.label}</Button>
                                </div>
                              </div>
                            </div>
                          </Link>
                        )}
                      </Item>
                    </figure>
                  ))}
                </Gallery>
              </Row>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default GalleryHover;
