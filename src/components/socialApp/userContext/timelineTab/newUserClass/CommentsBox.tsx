import { CommentsSocialPlaceholder, ImagePath } from "@/constants";
import Image from "next/image";
import { Button, Input, InputGroup } from "reactstrap";

const CommentsBox = () => {
  return (
    <div className="comments-box">
      <div className="d-flex gap-3">
        <Image
          className="img-50 img-fluid m-r-20 rounded-circle"
          alt="user"
          src={`${ImagePath}/user/1.jpg`}
          width={100}
          height={100}
          unoptimized
        />
        <div className="flex-grow-1">
          <InputGroup className="text-box">
            <Input
              className="input-txt-bx shadow-none"
              type="text"
              name="message-to-send"
              placeholder={CommentsSocialPlaceholder}
            />
            <div className="input-group-append">
              <Button color="transparent">
                <i className="fa fa-smile-o"></i>
              </Button>
            </div>
          </InputGroup>
        </div>
      </div>
    </div>
  );
};

export default CommentsBox;
