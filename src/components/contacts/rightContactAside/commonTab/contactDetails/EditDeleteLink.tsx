import { Href } from "@/constants";
import { deletedUser, setTempId } from "@/redux/reducers/ContactSlice";
import { EditDeleteLinkProps, UserCallbackUserType } from "@/types/contact";
import { useDispatch } from "react-redux";
import SweetAlert from "sweetalert2";



export default function EditDeleteLink({ userEditCallback, selectedUser, tabType }: EditDeleteLinkProps) {
  const dispatch = useDispatch();
  const editUsers = (usersData: UserCallbackUserType) => {
    if (usersData.id !== undefined) {
      dispatch(setTempId(usersData.id));
      userEditCallback(true, usersData as UserCallbackUserType);
    }
  };
  const onDeleteUser = (userId: number | undefined) => {
    if (userId !== undefined) {
      SweetAlert.fire({
        title: "Are you sure?",
        text: "Once deleted, you will not be able to recover this imaginary file!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Ok",
        cancelButtonText: "cancel",
        reverseButtons: true,
      }).then((result) => {
        if (result.value) {
          dispatch(deletedUser({ userId: selectedUser.id, tabType }));
          SweetAlert.fire("Deleted!", "Your file has been deleted.", "success");
        } else {
          SweetAlert.fire("Your imaginary file is safe!");
        }
      });
    } else {
      console.error("User ID is undefined");
    }
  };
  return (
    <>
      <li>
        <a href={Href} onClick={() => editUsers(selectedUser)}>
          {"Edit"}
        </a>
      </li>
      <li>
        <a href={Href} onClick={() => onDeleteUser(selectedUser.id)}>
          {"Delete"}
        </a>
      </li>
    </>
  );
}
