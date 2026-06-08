import { InputProps } from "@/types/forms";
import { FormGroup, Input, Label } from "reactstrap";

const CommonInput: React.FC<InputProps> = ({
  colClass,
  id,
  placeholder,
  required,
  title,
  inputType,
  formGroup,
  floating,
  groupClass,
  labelClass,
  inputClass,
}) => {
  return (
    <div className={colClass ? colClass : "col-12"}>
      {!formGroup ? (
        <>
          <Label htmlFor={id} className={labelClass}>
            {title}
          </Label>
          <Input
            id={id}
            type={inputType}
            placeholder={placeholder}
            required={required}
            className={inputClass}
            autoComplete="off"
          />
        </>
      ) : (
        <>
          <FormGroup floating={floating} className={groupClass}>
            <Label htmlFor={id} className={labelClass}>
              {title}
            </Label>
            <Input
              id={id}
              type={inputType}
              placeholder={placeholder}
              required={required}
              className={inputClass}
              autoComplete="off"
            />
          </FormGroup>
        </>
      )}
    </div>
  );
};

export default CommonInput;
