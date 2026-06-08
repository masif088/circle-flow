import { ImagePath } from "@/constants";
import { setOrganizationSelectedUser, setPersonalSelectedUser } from "@/redux/reducers/ContactSlice";
import { RootState } from "@/redux/store";
import { NewContactListProps } from "@/types/contact";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { Col, Nav, NavLink } from "reactstrap";
import EmptyData from "../../common/EmptyData";

interface NewContactListPropsExtended extends NewContactListProps {
  tabType: "personal" | "organization";
}

export default function NewContactList({ users, tabType }: NewContactListPropsExtended) {
  const { personalSelectedUser, organizationSelectedUser } = useSelector((state: RootState) => state.contact);
  const selectedUser = tabType === "personal" ? personalSelectedUser : organizationSelectedUser;
  const dispatch = useDispatch();

  return (
    <Col xl={4} md={5}>
      <Nav className="flex-column" pills>
        {users.length > 0 ? (
          users.map((user) => (
            <NavLink
              className={`${selectedUser?.id === user.id ? "active" : ""}`}
              key={user.id}
              onClick={() => {
                dispatch(tabType === "personal" ? setPersonalSelectedUser(user) : setOrganizationSelectedUser(user));
              }}
            >
              <div className="d-flex">
                <Image
                  height={50}
                  width={50}
                  className="img-50 img-fluid m-r-20 rounded-circle"
                  src={`${ImagePath}/${user.avatar}`}
                  alt={user.avatar || "user"}
                  unoptimized
                />
                <div className="flex-grow-1">
                  <h6>
                    <span className="first_name_0">{user.name}</span>
                    <span className="last_name_0">{user.surname}</span>
                  </h6>
                  <p className="email_add_0">{user.email}</p>
                </div>
              </div>
            </NavLink>
          ))
        ) : (
          <EmptyData />
        )}
      </Nav>
    </Col>
  );
}
