import { ImagePath } from "@/constants";
import { dynamicNumber } from "@/utils";
import Image from "next/image";

const WarningVariation = () => {
  return (
    <li className="d-flex">
      <div className="activity-dot-warning" />
      <div className="w-100 ms-3">
        <p className="d-flex justify-content-between mb-2">
          <span className="date-content light-background">{"5th Feb, 2024"}</span>
          <span>{"Today"}</span>
        </p>
        <h6>
          {"Added New Items"}
          <span className="dot-notification" />
        </h6>
        <span className="f-light">{"Timeline showcasing historical events..."}</span>
        <div className="recent-images">
          <ul className="simple-list flex-row">
            {dynamicNumber(3).map((item, index) => (
              <li key={index}>
                <div className="recent-img-wrap">
                  <Image src={`${ImagePath}/dashboard-2/product/${item}.png`} alt="products" width={30} height={30} unoptimized />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
};
export default WarningVariation;
