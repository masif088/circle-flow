import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/BlockUi";
import { LoaderVariant } from "@/types/bonusUi";
import Image from "next/image";
import { useEffect, useState } from "react";
import { OrbitProgress } from "react-loading-indicators";
import { Button, CardText, CardTitle, Col } from "reactstrap";

const BlockLoading = () => {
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
      <CommonCardWrapper heading={CardHeaderData.BlockLoading}>
        <div className="block-main-wrapper position-relative">
          <div className={`block-wrapper position-relative`}>
            <Image
              className="card-img-top1 img-fluid"
              src={`${ImagePath}/other-images/profile-style-img3.png`}
              alt="nature"
              width={100}
              height={100}
              unoptimized
            />
            <div className="p-t-10">
              <CardTitle>Sunrise Mountain</CardTitle>
              <CardText className="c-light">
                Ascending sunrise mountain will take you on an incredible adventure with breath-taking views around
                every corner. Savour the beauty of the natural world and find tranquilly at the top of this magnificent
                peak.
              </CardText>
            </div>

            {isLoading && (
              <div
                className={`${
                  variant === "spokes" || variant === "dotted" ? "loader-overlay-bg-dark" : "loader-overlay-bg"
                } loader-overlay rounded-0`}
              >
                <OrbitProgress
                  variant={variant}
                  color={`${variant === "spokes" || variant === "dotted" ? "white" : "#a3a4a3"}`}
                  size="small"
                />
              </div>
            )}
          </div>

          <div className="common-flex mt-3">
            <Button color="primary" onClick={() => triggerLoading(undefined)}>
              Block Loader 1
            </Button>
            <Button color="primary" onClick={() => triggerLoading("spokes")}>
              Block Loader 2
            </Button>
            <Button color="primary" onClick={() => triggerLoading("dotted")}>
              Block Loader 3
            </Button>
          </div>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default BlockLoading;
