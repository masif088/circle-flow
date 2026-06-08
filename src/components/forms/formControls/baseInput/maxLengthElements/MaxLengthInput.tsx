import { Props } from "@/types/forms";
import classNames from "classnames";
import React, { useState } from "react";
import { Badge, Input } from "reactstrap";

const MaxLengthInput: React.FC<Props> = ({
  maxLength,
  color = "primary",
  endColor,
  badgePosition,
  customizedText,
  type = "text",
  ...rest
}) => {
  const [value, setValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.target.value.length <= maxLength) {
      setValue(e.target.value);
    }
  };

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);

  const inputProps = {
    value,
    maxLength,
    onChange: handleChange,
    onFocus: handleFocus,
    onBlur: handleBlur,
    ...rest,
  };

  const badgeColor = value.length === maxLength ? (endColor ? endColor : "success") : color;

  return (
    <div className="maxlength-wrapper position-relative">
      {type === "textarea" ? <Input type="textarea" {...inputProps} /> : <Input type="text" {...inputProps} />}
      {isFocused && (
        <Badge color={badgeColor} className={classNames("char-count-badge", badgePosition)}>
          {customizedText && "only"}
          {value.length}/{maxLength}
          {customizedText && "Characters left"}
        </Badge>
      )}
    </div>
  );
};

export default MaxLengthInput;
