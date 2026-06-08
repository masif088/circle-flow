import { Href, ImagePath } from "@/constants";
import { TopCardList } from "@/data/dashboard/Nft";
import Image from "next/image";
import React from "react";
import { UserPlus } from "react-feather";
import { Card, CardHeader, CardBody, Table, Button } from "reactstrap";

const TopNftCard = () => {
  return (
    <>
      {TopCardList.map((card) => (
        <div
          key={card.id}
          className={`${
            card.title === "Recent Activity" ? "col-xl-4 d-xxl-block d-xl-none d-block" : "col-xxl-4 col-xl-6 col-sm-6"
          }`}
        >
          <Card className="papernote-wrap statistics-card widget-hover">
            <CardHeader className="card-no-border">
              <div className="header-top d-flex justify-between">
                <h5>{card.title}</h5>
                <a className="f-light d-flex align-items-center gap-1" href={Href}>
                  {card.linkText} <i className="f-w-700 icon-arrow-right"></i>
                </a>
              </div>
            </CardHeader>
            <CardBody className={`pt-0 ${card.title === "Recent Activity" ? "activity-table" : "artist-table"}`}>
              <div className="appointment-table customer-table">
                <Table responsive borderless>
                  <tbody>
                    {card.users.map((user, i) => (
                      <tr key={i}>
                        <td>
                          <Image
                            className="img-fluid img-40 rounded-circle me-2"
                            src={`${ImagePath}/${user.img}`}
                            alt={user.name}
                            width={40}
                            height={40}
                            unoptimized
                          />
                        </td>
                        <td className="img-content-box">
                          <a className="d-block f-w-500" href={Href}>
                            {user.name}
                          </a>
                          <span className="f-light">{user.subText}</span>
                        </td>
                        <td className="text-end">
                          {user.action === "follow" && (
                            <Button color="light-primary" className="button-primary">
                              <UserPlus className="me-1" />
                              <span>Follow</span>
                            </Button>
                          )}
                          {user.badgeImg && (
                            <Image
                              className="img-fluid medal-img"
                              src={`${ImagePath}/${user.badgeImg}`}
                              alt="Batch icon"
                              width={20}
                              height={20}
                              unoptimized
                            />
                          )}
                          {user.status && (
                            <div className="d-flex align-items-center justify-content-end">
                              <span className={`status-${user.status} me-2`} />
                              <span className="f-light">{user.timeAgo}</span>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </CardBody>
          </Card>
        </div>
      ))}
    </>
  );
};

export default TopNftCard;
