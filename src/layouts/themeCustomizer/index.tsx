import { Fragment, useState } from "react";
import { NavCustomizer } from "./NavCustomizer";
import { TabCustomizer } from "./TabCustomizer";
import { ToggleType } from "@/types/layout";

const ThemeCustomizer = () => {
  const [selected, setSelected] = useState("");

  const toggle: ToggleType = (select) => {
    setSelected(select);
  };
  return (
    <Fragment>
      <div className="sidebar-panel-main">
        <NavCustomizer toggle={toggle} selected={selected} />
      </div>
      <section className={`setting-sidebar ${selected == "settings-type" ? "open" : ""}`}>
        <TabCustomizer toggle={toggle} selected={selected} />
      </section>
      <section className={`layout-sidebar ${selected == "layout-type" ? "open" : ""}`}>
        <TabCustomizer toggle={toggle} selected={selected} />
      </section>
    </Fragment>
  );
};

export default ThemeCustomizer;
