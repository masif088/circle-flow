import { Contacts } from "@/constants";
import {
  setEditRow,
  setOrganizationSelectedUser,
  setOrganizationUsers,
  setPersonalSelectedUser,
  setPersonalUsers,
} from "@/redux/reducers/ContactSlice";
import { RootState } from "@/redux/store";
import { UserCallbackUserType } from "@/types/contact";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Card, CardBody, CardHeader, Col, Row, TabContent, TabPane } from "reactstrap";
import ContactDetails from "./contactDetails";
import NewContactList from "./newContactList";
import UpdateUserForm from "./updateUserForm";

interface PersonalTabProps {
  historyToggle: () => void;
  data: UserCallbackUserType[];
  tabType: "personal" | "organization";
}

function CommonTab({ historyToggle, data, tabType }: PersonalTabProps) {
  const { personalUsers, organizationUsers } = useSelector((state: RootState) => state.contact);
  const users = tabType === "personal" ? personalUsers : organizationUsers;
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState({});

  const userEditCallback = useCallback(
    (edit: boolean, usersData: UserCallbackUserType) => {
      setEditData(usersData);
      dispatch(tabType === "personal" ? setPersonalSelectedUser(usersData) : setOrganizationSelectedUser(usersData));
      setEditing(edit);
      dispatch(setEditRow(usersData));
    },
    [dispatch, tabType]
  );

  useEffect(() => {
    if (tabType === "personal") {
      dispatch(setPersonalUsers(data));
      if (data.length > 0) {
        dispatch(setPersonalSelectedUser(data[0]));
      }
    } else {
      dispatch(setOrganizationUsers(data));
      if (data.length > 0) {
        dispatch(setOrganizationSelectedUser(data[0]));
      }
    }
  }, [data, dispatch, tabType]);

  return (
    <Card className="mb-0">
      <CardHeader className="d-flex">
        <h5>{tabType === "personal" ? "Personal" : "Organization"}</h5>
        <span className="f-14 pull-right mt-0">{`${users.length} ${Contacts}`}</span>
      </CardHeader>
      <CardBody className="p-0">
        <Row className="list-persons g-3">
          <NewContactList users={users} tabType={tabType} />
          <Col xl={8} md={7} className="xl-50">
            {editing ? (
              <UpdateUserForm editData={editData} userEditCallback={userEditCallback} />
            ) : (
              <TabContent activeTab={0}>
                <TabPane tabId={0}>
                  <ContactDetails historyToggle={historyToggle} userEditCallback={userEditCallback} tabType={tabType} />
                </TabPane>
              </TabContent>
            )}
          </Col>
        </Row>
      </CardBody>
    </Card>
  );
}

export default CommonTab;
