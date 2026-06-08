import { Href } from "@/constants";
import { DescriptionBookMarkPropsType } from "@/types/bookmarks";
import { Tag, Edit2, Link, Share2, Trash2 } from "react-feather";

const Description: React.FC<DescriptionBookMarkPropsType> = ({ data, onHandleClick, removeFromBookmark }) => {
  const { title, website_url, id } = data;

  return (
    <div className="desciption-data">
      <div className="title-bookmark">
        <h6 className="title_0">{title}</h6>
        <p className="weburl_0">{website_url}</p>
        <div className="hover-block">
          <ul>
            <li>
              <a href={Href} onClick={() => onHandleClick(data)}>
                <Edit2 />
              </a>
            </li>
            <li>
              <a href={Href}>
                <Link />
              </a>
            </li>
            <li>
              <a href={Href}>
                <Share2 />
              </a>
            </li>
            <li>
              <a href={Href} onClick={() => removeFromBookmark(id)}>
                <Trash2 />
              </a>
            </li>
            <li className="pull-right text-end">
              <a href={Href}>
                <Tag />
              </a>
            </li>
          </ul>
        </div>
        <div className="content-general">
          <p className="desc_0">{data.desc}</p>
          <span className="collection_0">{data.collection}</span>
        </div>
      </div>
    </div>
  );
};

export default Description;
