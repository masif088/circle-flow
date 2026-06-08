import { LooksGood } from "@/constants";
import { SelectMembersData } from "@/data/Projects";
import { projectCreateType } from "@/types/projects";
import { Select } from "antd";
import { Col, FormFeedback, FormGroup, Input, Label } from "reactstrap";

const ProjectSection: React.FC<projectCreateType> = ({ isSubmitted, getValidationClass, errors, register }) => {
  return (
    <>
      <Col lg={4} md={6}>
        <FormGroup>
          <Label for="projectCost">Cost</Label>
          <Input
            type="text"
            className={`${getValidationClass("projectCost")}`}
            placeholder="Project cost"
            {...register("projectCost", { required: "Please enter your valid projectCost" })}
          />
          {isSubmitted && errors.projectCost && <FormFeedback>{errors.projectCost.message}</FormFeedback>}
          {isSubmitted && !errors.projectCost && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </FormGroup>
      </Col>
      <Col lg={4} md={6}>
        <FormGroup>
          <Label for="projectType">Project Type</Label>
          <select
            className={`form-select ${getValidationClass("projectType")}`}
            {...register("projectType", { required: "Please provide a valid projectType" })}
          >
            <option disabled value="">
              Choose...
            </option>
            <option>Hourly</option>
            <option>Fixed</option>
          </select>
          {isSubmitted && errors.projectType && <FormFeedback>{errors.projectType.message}</FormFeedback>}
          {isSubmitted && !errors.projectType && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </FormGroup>
      </Col>
      <Col lg={4} md={6}>
        <FormGroup>
          <Label for="projectCategory">Category</Label>
          <select
            className={`form-select ${getValidationClass("projectCategory")}`}
            {...register("projectCategory", { required: "Please provide a valid projectCategory" })}
          >
            <option disabled value="">
              Choose...
            </option>
            <option>Developer</option>
            <option>Designer</option>
            <option>Analyst</option>
            <option>Scientist</option>
            <option>Architect</option>
          </select>
          {isSubmitted && errors.projectCategory && <FormFeedback>{errors.projectCategory.message}</FormFeedback>}
          {isSubmitted && !errors.projectCategory && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </FormGroup>
      </Col>
      <Col xxl={4} md={6}>
        <FormGroup>
          <Label for="projectPriority">Priority</Label>
          <select
            className={`form-select ${getValidationClass("projectPriority")}`}
            {...register("projectPriority", { required: "Please provide a valid projectPriority" })}
          >
            <option disabled value="">
              Choose...
            </option>
            <option>Urgent</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          {isSubmitted && errors.projectPriority && <FormFeedback>{errors.projectPriority.message}</FormFeedback>}
          {isSubmitted && !errors.projectPriority && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </FormGroup>
      </Col>
      <Col xxl={4} md={6}>
        <FormGroup>
          <Label for="selectTeamLeader">Select Team Leader</Label>
          <select
            className={`form-select ${getValidationClass("selectTeamLeader")}`}
            {...register("selectTeamLeader", { required: "Please provide a valid selectTeamLeader" })}
          >
            <option>Nathan Cooper</option>
            <option>Owen Davis</option>
            <option>Zoey Jenkins</option>
            <option>Alexis Taylor</option>
          </select>
          {isSubmitted && errors.selectTeamLeader && <FormFeedback>{errors.selectTeamLeader.message}</FormFeedback>}
          {isSubmitted && !errors.selectTeamLeader && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </FormGroup>
      </Col>
      <Col xxl={4} md={6}>
        <FormGroup>
          <Label for="selectMember">Select Members</Label>
          <Select
            className={`w-100  ${getValidationClass("selectTeamLeader")}`}
            mode="tags"
            defaultValue={[
              { label: "Nathan Cooper", value: "Nathan Cooper" },
              { label: "Owen Davis", value: "Owen Davis" },
              { label: "Alexis Taylor", value: "Alexis Taylor" },
            ]}
            options={SelectMembersData}
          />
          {isSubmitted && errors.SelectMembers && <FormFeedback>{errors.SelectMembers.message}</FormFeedback>}
          {isSubmitted && !errors.SelectMembers && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </FormGroup>
      </Col>
      <Col xxl={4} lg={6}>
        <FormGroup>
          <Label for="projectSize">Size</Label>
          <select
            className={`form-select ${getValidationClass("projectSize")}`}
            {...register("projectSize", { required: "Please provide a valid projectSize" })}
          >
            <option disabled value="">
              Choose...
            </option>
            <option>Small</option>
            <option>Medium</option>
            <option>Large</option>
          </select>
          {isSubmitted && errors.projectSize && <FormFeedback>{errors.projectSize.message}</FormFeedback>}
          {isSubmitted && !errors.projectSize && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </FormGroup>
      </Col>
      <Col xxl={4} md={6}>
        <FormGroup>
          <Label>Start Date</Label>
          <Input
            type="date"
            className={`${getValidationClass("startDate")}`}
            {...register("startDate", { required: "Please enter your valid startDate" })}
          />
          {isSubmitted && errors.startDate && <FormFeedback>{errors.startDate.message}</FormFeedback>}
          {isSubmitted && !errors.startDate && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </FormGroup>
      </Col>
      <Col xxl={4} md={6}>
        <FormGroup>
          <Label>End Date</Label>
          <Input
            type="date"
            className={`${getValidationClass("endDate")}`}
            {...register("endDate", { required: "Please enter your valid endDate" })}
          />
          {isSubmitted && errors.endDate && <FormFeedback>{errors.endDate.message}</FormFeedback>}
          {isSubmitted && !errors.endDate && <FormFeedback valid>{LooksGood}</FormFeedback>}
        </FormGroup>
      </Col>
    </>
  );
};
export default ProjectSection;
