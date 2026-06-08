import { Href, ImagePath } from "@/constants";
import Image from "next/image";
import { useCallback, useState } from "react";
import EditDeleteLink from "./EditDeleteLink";
import PrintModal from "./PrintModal";
import { ContactDetailsProps } from "@/types/contact";
import EmptyData from "../../common/EmptyData";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

export default function ContactDetails({ userEditCallback, historyToggle, tabType }: ContactDetailsProps) {
  const { personalSelectedUser, organizationSelectedUser } = useSelector((state: RootState) => state.contact);
  const [printModal, setPrintModal] = useState(false);
  const togglePrintModal = () => setPrintModal(!printModal);
  const toggleCallback = useCallback((toggle: boolean) => {
    setPrintModal(toggle);
  }, []);

  const selectedUser = tabType === "personal" ? personalSelectedUser : organizationSelectedUser;

  return (
    <div>
      {selectedUser ? (
        <div className="profile-mail">
          <div className="d-flex">
            <Image
              height={50}
              width={100}
              className="img-100 img-fluid m-r-20 rounded-circle"
              src={`${ImagePath}/${selectedUser.avatar}`}
              alt={selectedUser.avatar || "user"}
              unoptimized
            />
            <input className="updateimg" type="file" name="img" accept="image/*" />
            <div className="flex-grow-1 mt-0">
              <h5>
                <span className="first_name_0">{selectedUser.name} </span>
                <span className="last_name_0">{selectedUser.surname}</span>
              </h5>
              <p className="email_add_0">{selectedUser.email}</p>
              <ul className="main-contact-option">
                <EditDeleteLink userEditCallback={userEditCallback} selectedUser={selectedUser} tabType={tabType} />
                <li>
                  <a href={Href} onClick={() => historyToggle()}>
                    {"History"}
                  </a>
                </li>
                <li>
                  <a href={Href} onClick={() => togglePrintModal()}>
                    {"Print"}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="email-general">
            <h6 className="mb-3">{"General"}</h6>
            <ul>
              <li>
                <span>Name</span>
                <span className="font-primary first_name_0">{selectedUser.name}</span>
              </li>
              <li>
                <span>Gender</span>
                <span className="font-primary">{selectedUser.gender}</span>
              </li>
              <li>
                <span>Birthday</span>
                <span className="font-primary">
                  <span className="birth_day_0">{selectedUser?.birthday?.day}</span>
                  <span className="birth_month_0 ms-1">{selectedUser?.birthday?.month}</span>
                  <span className="birth_year_0 ms-1">{selectedUser?.birthday?.year}</span>
                </span>
              </li>
              <li>
                <span>Personality</span>
                <span className="font-primary personality_0">{selectedUser.personality}</span>
              </li>
              <li>
                <span>City</span>
                <span className="font-primary city_0">{selectedUser.city}</span>
              </li>
              <li>
                <span>Mobile No</span>
                <span className="font-primary mobile_num_0">{selectedUser.mobile}</span>
              </li>
              <li>
                <span>Email Address</span>
                <span className="font-primary email_add_0">{selectedUser.email}</span>
              </li>
              <li>
                <span>Website</span>
                <span className="font-primary url_add_0">{selectedUser.website}</span>
              </li>
              <li>
                <span>Interest</span>
                <span className="font-primary interest_0">{selectedUser.interest}</span>
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <EmptyData />
      )}
      {selectedUser && (
        <PrintModal toggleCallback={toggleCallback} printModal={printModal} selectedUser={selectedUser} />
      )}
    </div>
  );
}
