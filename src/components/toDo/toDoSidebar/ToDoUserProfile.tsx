import { ImagePath } from "@/constants";
import Image from "next/image";

const ToDoUserProfile = () => {
  return (
    <div className="common-flex align-items-center">
      <div className="media-size-email">
        <Image
          className="img-40 rounded-circle"
          src={`${ImagePath}/user/user.png`}
          alt="avatar"
          width={40}
          height={40}
          unoptimized
        />
      </div>
      <div className="flex-grow-1">
        <h6>{"WILLIAM C. JENNINGS"}</h6>
        <p>{"william@jourrapide.com"}</p>
      </div>
    </div>
  );
};

export default ToDoUserProfile;
