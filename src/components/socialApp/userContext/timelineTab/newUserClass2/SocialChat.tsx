import { Href, ImagePath, MoreComments } from "@/constants";
import { SocialChatsList } from "@/data/SocialApp";
import Image from "next/image";
import Link from "next/link";

const SocialChat = () => {
  return (
    <div className="social-chat">
      {SocialChatsList.map((data, index) => (
        <div className={data.class} key={index}>
          <div className="d-flex">
            <Image
              className="img-50 img-fluid m-r-20 rounded-circle"
              alt="user"
              src={`${ImagePath}/user/${data.image}`}
              width={100}
              height={100}
              unoptimized
            />
            <div className="flex-grow-1">
              <span>
                {data.title}&nbsp;
                <span>
                  {data.year} <i className="fa fa-reply font-primary" />
                </span>
              </span>
              <p>{data.text}</p>
            </div>
          </div>
        </div>
      ))}
      <div className="text-center">
        <Link href={Href}>{MoreComments}</Link>
      </div>
    </div>
  );
};

export default SocialChat;
