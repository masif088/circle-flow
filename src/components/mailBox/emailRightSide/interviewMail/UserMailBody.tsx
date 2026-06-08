import { useAppSelector } from "@/redux/hooks";

const UserMailBody = () => {
  const { openEmail } = useAppSelector((state) => state.mailBox);
  return (
    <div className="user-body">
      <p>Dear Customer,</p>
      <p>{openEmail?.subMessage}</p>
      <div className="mail-subcontent">
        <p>Yours faithfully,</p>
        <p>Account Security Team</p>
      </div>
    </div>
  );
};

export default UserMailBody;
