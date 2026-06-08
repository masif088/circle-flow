import { UserSocialList } from "@/data/SocialApp";
import Link from "next/link";

const SocialMediaIcons = () => {
  return (
    <ul className="card-social simple-list flex-row">
      {UserSocialList.map((data, index) => (
        <li key={index}>
          <Link href={data.link} target="_blank">
            <i className={`${data.icon} me-0`}></i>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default SocialMediaIcons;
