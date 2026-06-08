import CommonCardWrapper from "@/components/shared/CardWrapper";
import { AnimationCategories, AnimationListTitle } from "@/data/animations/AosAnimation";

const AnimationList = () => {
  return (
    <CommonCardWrapper heading={AnimationListTitle}>
      <ul className="line">
        {AnimationCategories.map((category, index) => (
          <li key={index}>
            <h6>{category.title}</h6>
            <ol className="ps-4 mb-4">
              {category.items.map((item, itemIndex) => (
                <li key={itemIndex}>{item}</li>
              ))}
            </ol>
          </li>
        ))}
      </ul>
    </CommonCardWrapper>
  );
};

export default AnimationList;
