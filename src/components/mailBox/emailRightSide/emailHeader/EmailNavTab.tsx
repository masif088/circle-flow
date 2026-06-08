import { EmailNavTabs } from "@/data/MailBox";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setFilterWord } from "@/redux/reducers/MailBoxSlice";
import SvgIcon from "@/utils/SvgIcon";

const EmailNavTab = () => {
  const dispatch = useAppDispatch();
  const { filterWord } = useAppSelector((state) => state.mailBox);

  return (
    <ul className="mail-filters">
      {EmailNavTabs.map((item, index) => (
        <li
          key={index}
          className={`common-align mail-header-option ${filterWord === item.id ? "active" : ""}`}
          onClick={() => dispatch(setFilterWord(item.id))}
        >
          <SvgIcon className="stroke-icon" iconId={item.icon} />
          <span>{item.title} </span>
        </li>
      ))}
    </ul>
  );
};

export default EmailNavTab;
