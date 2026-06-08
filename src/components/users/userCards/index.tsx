import { ImagePath } from "@/constants";
import { SocialLinks, UserProfiles } from "@/data/Users";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import Link from "next/link";
import { CardBody, Col, Row } from "reactstrap";

const UserCards = () => {
  return (
    <Row>
      {UserProfiles.map((profile, index) => (
        <Col xl="4" sm="6" xxl="3" className="col-ed-4 box-col-4" key={index}>
          <div className="card social-profile">
            <CardBody>
              <div className="social-img-wrap">
                <div className="social-img">
                  <Image
                    className="img-fluid"
                    src={`${ImagePath}/${profile.image}`}
                    alt="profile"
                    width={70}
                    height={100}
                    unoptimized
                  />
                </div>
                <div className="edit-icon">
                  <SvgIcon iconId="profile-check" />
                </div>
              </div>

              <div className="social-details">
                <h5 className="mb-1">
                  <Link href="user_profile">{profile.name}</Link>
                </h5>
                <span className="c-o-light">{profile.username}</span>

                <ul className="card-social">
                  {SocialLinks.map((link, i) => (
                    <li key={i}>
                      <Link href={link.href} target="_blank">
                        <i className={`fa ${link.icon} ${link.solid ? "fa" : ""}`}></i>
                      </Link>
                    </li>
                  ))}
                </ul>
                <ul className="social-follow">
                  <li>
                    <h5 className="mb-0">{profile.posts}</h5>
                    <span className="c-o-light">Posts</span>
                  </li>
                  <li>
                    <h5 className="mb-0">{profile.followers}</h5>
                    <span className="c-o-light">Followers</span>
                  </li>
                  <li>
                    <h5 className="mb-0">{profile.following}</h5>
                    <span className="c-o-light">Following</span>
                  </li>
                </ul>
              </div>
            </CardBody>
          </div>
        </Col>
      ))}
    </Row>
  );
};

export default UserCards;
