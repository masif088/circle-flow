import { ImagePath } from "@/constants";
import { SocialGroupList } from "@/data/SocialApp";
import Image from "next/image";
import { UncontrolledTooltip } from "reactstrap";

const SocialGroup = () => {
  return (
    <ul>
      {SocialGroupList.map((data, index) => (
        <li className="d-inline-block" key={index}>
          <Image
            className="img-40 rounded-circle"
            src={`${ImagePath}/user/${data.imageName}`}
            alt="Img"
            id={`UncontrolledTooltipExample-${index}`}
            width={40}
            height={40}
            unoptimized
          />
          <UncontrolledTooltip placement="top" target={`UncontrolledTooltipExample-${index}`}>
            {data.userName}
          </UncontrolledTooltip>
        </li>
      ))}
    </ul>
  );
};

export default SocialGroup;
