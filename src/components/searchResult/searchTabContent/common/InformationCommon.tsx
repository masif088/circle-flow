import { Href } from "@/constants";
import { InformationCommonPropsType } from "@/types/searchResult";
import Link from "next/link";
import { Rating } from "react-simple-star-rating";

const InformationCommon: React.FC<InformationCommonPropsType> = ({ item }) => {
  return (
    <div className="info-block">
      <Link href={Href}>{item.url}</Link>
      <h6>
        <Link href={item.url}> {item.title} </Link>
      </h6>
      <p>{item.detail}</p>
      <div className="star-ratings">
        <ul className="search-info">
          <li>
            <Rating initialValue={item.star} size={17} className="mt-1" />
          </li>
          <li>{item.vote}</li>
          <li>{item.news}</li>
        </ul>
      </div>
    </div>
  );
};

export default InformationCommon;
