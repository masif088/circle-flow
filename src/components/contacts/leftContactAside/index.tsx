import { ContactFilter, ImagePath } from "@/constants";
import { LeftContactAsideProps } from "@/types/contact";
import Image from "next/image";
import { useState } from "react";
import { Button, Card, CardBody, Col } from "reactstrap";
import ContactNav from "./ContactNav";

export default function LeftContactAside({ activeTab, setActiveTab, changeTab }: LeftContactAsideProps) {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => {
    setIsOpen(!isOpen);
  };
  return (
    <Col xxl={3} className="box-col-6">
      <div className="md-sidebar">
        <Button color="primary" className="md-sidebar-toggle" onClick={toggle}>
          {ContactFilter}
        </Button>
        <div className={`md-sidebar-aside job-left-aside ${isOpen ? "open" : ""}`}>
          <div className="email-left-aside">
            <Card>
              <CardBody className="custom-scrollbar">
                <div className="email-app-sidebar left-bookmark">
                  <div className="common-flex align-items-center">
                    <div className="d-flex-size-email">
                      <Image
                        height={50}
                        width={50}
                        className="rounded-circle"
                        src={`${ImagePath}/user/user.png`}
                        alt="user"
                        unoptimized
                      />
                    </div>
                    <div className="flex-grow-1">
                      <h6>{"WILLIAM C. JENNINGS"}</h6>
                      <p>{"william@jourrapide.com"}</p>
                    </div>
                  </div>
                  <ContactNav activeTab={activeTab} setActiveTab={setActiveTab} changeTab={changeTab} />
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </Col>
  );
}
