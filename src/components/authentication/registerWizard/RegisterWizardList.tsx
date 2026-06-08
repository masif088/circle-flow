import { Href, ImagePath } from "@/constants";
import { StepperHorizontalData } from "@/data/authentication/RegisterPage";
import { RegisterWizardProp } from "@/types/authentication";
import Image from "next/image";
import CommonLogo from "../common/CommonLogo";

const RegisterWizardList: React.FC<RegisterWizardProp> = ({ level }) => {
  return (
    <ul className="anchor">
      <li>
        <CommonLogo logoClass="text-start ps-0" />
      </li>
      {StepperHorizontalData.map((item) => (
        <li key={item.id}>
          <a href={Href} className={`${level === item.id ? "selected" : level > item.id ? "done" : "disabled"}`}>
            <h4>{item.id}</h4>
            <h5>
              {item.title}
              {item.icon}
            </h5>
            <small>{item.detail}</small>
          </a>
        </li>
      ))}
      <li>
        <Image
          className="img-fluid w-100"
          src={`${ImagePath}/login/signup.png`}
          alt="login page"
          width={100}
          height={100}
          unoptimized
        />
      </li>
    </ul>
  );
};
export default RegisterWizardList;
