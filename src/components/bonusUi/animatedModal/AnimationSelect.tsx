import { AnimationOptions } from "@/data/bonusUi/AnimatedModal";
import React from "react";
import { Label, Row } from "reactstrap";

const AnimationSelect: React.FC<{
  label: string;
  value: string;
  type: "entrance" | "exit";
  onChange: (val: string) => void;
}> = ({ label, value, type, onChange }) => {
  return (
    <Row className="animated-modal-md-mb">
      <Label className="col-md-2 mb-0 custom-col-2">{label}</Label>
      <select className="form-select w-75" value={value} onChange={(e) => onChange(e.target.value)}>
        {Object.entries(AnimationOptions[type]).map(([group, items]) => (
          <optgroup key={group} label={group}>
            {items.map((anim) => (
              <option key={anim} value={anim}>
                {anim}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </Row>
  );
};

export default AnimationSelect;
