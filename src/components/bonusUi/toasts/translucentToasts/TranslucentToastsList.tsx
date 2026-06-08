import { TranslucentToastsData } from "@/data/bonusUi/Toasts";
import CommonToast from "../common/CommonToast";

const TranslucentToastsList = () => {
  return (
    <>
      {TranslucentToastsData.map((data) => (
        <CommonToast
          key={data.id}
          icon={data.icon}
          strongText={data.strongText}
          smallClass={`d-sm-block d-none ${data.smallClass}`}
          smallText={data.smallText}
          bodyText={data.bodyText}
        />
      ))}
    </>
  );
};
export default TranslucentToastsList;
