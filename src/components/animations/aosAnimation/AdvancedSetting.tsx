import { Table } from "reactstrap";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { AdvancedSettings, AdvancedSettingTitle } from "@/data/animations/AosAnimation";

const AdvancedSetting = () => {
  return (
    <CommonCardWrapper heading={AdvancedSettingTitle}>
      <Table bordered striped responsive>
        <thead>
          <tr>
            <th>Attribute</th>
            <th>Description</th>
            <th>Example value</th>
            <th>Default value</th>
          </tr>
        </thead>
        <tbody>
          {AdvancedSettings.map((setting, index) => (
            <tr key={index}>
              <td>
                <em>
                  <code>{setting.attribute}</code>
                </em>
              </td>
              <td>{setting.description}</td>
              <td>{setting.example}</td>
              <td>{setting.default}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </CommonCardWrapper>
  );
};

export default AdvancedSetting;
