import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/BlockUi";
import { LoaderVariant } from "@/types/bonusUi";
import Image from "next/image";
import { useEffect, useState } from "react";
import { OrbitProgress } from "react-loading-indicators";
import { Button, CardText, CardTitle, Col } from "reactstrap";

const CardLoading = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [variant, setVariant] = useState<LoaderVariant>(undefined);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isLoading) {
      timer = setTimeout(() => {
        setIsLoading(false);
        setVariant(undefined);
      }, 1500);
    }
    return () => clearTimeout(timer);
  }, [isLoading]);

  const triggerLoading = (loaderVariant?: LoaderVariant) => {
    setIsLoading(true);
    setVariant(loaderVariant);
  };

  return (
    <Col xl="6">
      <CommonCardWrapper
        heading={CardHeaderData.CardLoading}
        className={`card-block-wrapper position-Relative-loading`}
      >
        <div className={`block-wrapper position-relative `}>
          <div className="card-block-wrapper">
            <Image
              className="card-img-top2 img-fluid"
              src={`${ImagePath}/other-images/sea.jpg`}
              alt="nature"
              width={100}
              height={100}
              unoptimized
            />
            <div className="p-10">
              <CardTitle>Discover the Majesty!</CardTitle>
              <CardText className="c-light">
                With our assortment of mountain stones, take a trip through untamed environments and historic
                structures. Each item infuses your area with the unadulterated beauty of nature while telling a tale of
                perseverance and time. Strength and tranquilly contained in these classic pieces.
              </CardText>
            </div>
          </div>

          <div className="common-flex">
            <Button className="block-btn-4" color="primary" onClick={() => triggerLoading(undefined)}>
              Card Loader 1
            </Button>
            <Button className="block-btn-5" color="primary" onClick={() => triggerLoading("spokes")}>
              Card Loader 2
            </Button>
            <Button className="block-btn-6" color="primary" onClick={() => triggerLoading("dotted")}>
              Card Loader 3
            </Button>
          </div>
        </div>
        {isLoading && (
          <div
            className={`${
              variant === "spokes" || variant === "dotted" ? "loader-overlay-bg-dark" : "loader-overlay-bg"
            } loader-overlay`}
          >
            <OrbitProgress
              variant={variant}
              color={`${variant === "spokes" || variant === "dotted" ? "white" : "#a3a4a3"}`}
              size="small"
            />
          </div>
        )}
      </CommonCardWrapper>
    </Col>
  );
};

export default CardLoading;
