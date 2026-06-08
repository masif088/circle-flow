import { TimeList } from "@/data/Task";
import { useAppSelector } from "@/redux/hooks";
import { useState } from "react";
import DatePicker from "react-datepicker";
import { Col, Input, Label } from "reactstrap";

export const TaskRadioRow = () => {
  const [startDate, setStartDate] = useState<Date | null>(new Date());
  const { validation } = useAppSelector((state) => state.task);

  return (
    <>
      <Col mb="3" md="6" className="d-flex flex-column">
        <Label htmlFor="validationTextarea">Task Due Date</Label>
        <DatePicker
          className={`datepicker-here form-control ${validation ? "is-valid" : ""}`}
          selected={startDate}
          onChange={(date: Date | null) => setStartDate(date)}
        />
      </Col>
      <Col md="6" className="mb-3">
        <Label for="validationTextarea">Task Due Time</Label>
        <Input type="select" className={`${validation ? "is-valid" : ""}`}>
          {TimeList.map((item, index) => (
            <option key={index}>{item}</option>
          ))}
        </Input>
      </Col>
      <Col xs="12" className="mb-3">
        <Label className="form-label">Assign To</Label>
        <Input type="select" required>
          <option value="1">Gabriela Wright</option>
          <option value="2">Chase Russo</option>
          <option value="3">Ryland House</option>
          <option value="4">Fabian Leonard</option>
          <option value="5">Layne Hayden</option>
          <option value="6">Clare Truong</option>
          <option value="7">Shiloh Turner</option>
          <option value="8">Miller Dickerson</option>
          <option value="9">Jaylee Rios</option>
          <option value="10">Anna Sandoval</option>
          <option value="11">Gracie Ryan</option>
          <option value="12">Zayne Olson</option>
        </Input>
      </Col>
    </>
  );
};
