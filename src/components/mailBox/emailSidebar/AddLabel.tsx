import { AddLabelHeading } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setModal } from "@/redux/reducers/MailBoxSlice";
import { NavItem, NavLink } from "reactstrap";

const AddLabel = () => {
  const { modal } = useAppSelector((state) => state.mailBox);
  const dispatch = useAppDispatch();

  return (
    <NavItem>
      <NavLink onClick={() => dispatch(setModal(!modal))} className="border-0">
        <i className="fa fa-plus" />
        {AddLabelHeading}
      </NavLink>
    </NavItem>
  );
};

export default AddLabel;
