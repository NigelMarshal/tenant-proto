import React from "react";
import {
  Form,
  Radio,
  Button,
  Checkbox,
  Typography,
  DatePicker,
  message,
} from "antd";
import moment from "moment";
const formItemLayout = {
  labelCol: {
    span: 6,
  },
  wrapperCol: {
    span: 14,
  },
};

//Moves the calendar sideways where it would leave a phone screen
const calendarOverflow = { shiftX: true, adjustY: true };
const calendarPlacements = {
  bottomLeft: {
    points: ["tl", "bl"],
    offset: [0, 4],
    overflow: calendarOverflow,
  },
  topLeft: {
    points: ["bl", "tl"],
    offset: [0, -4],
    overflow: calendarOverflow,
  },
};

const MovingOutRequest = () => {
  const [form] = Form.useForm();
  const showSent = () => {
    message.success("Request sent (demo): nothing left this page.", 5);
    form.resetFields();
  };
  return (
    <Form
      form={form}
      name="validate_other"
      onFinish={showSent}
      {...formItemLayout}
    >
      <Typography.Title level={1} style={{ padding: "1rem" }}>
        Submit a move out request
      </Typography.Title>

      <Form.Item
        name="radio-paint"
        label="Re-painting process"
        rules={[
          {
            required: true,
            message: "Please select an option",
          },
        ]}
      >
        <Radio.Group>
          <Radio value="yes-paint">I will hire a painter</Radio>
          <Radio value="no-paint">
            I will pay the additional re-painting fee
          </Radio>
        </Radio.Group>
      </Form.Item>

      <Form.Item name="radio-move" label="Do you need help moving?">
        <Radio.Group>
          <Radio value="yes-help">
            Yes (Additional fee subject to items will apply)
          </Radio>
          <Radio value="no-help">No</Radio>
        </Radio.Group>
      </Form.Item>

      <Form.Item
        name="move-out-date"
        label="Move out date"
        rules={[
          {
            required: true,
            message: "Please select a date",
          },
        ]}
      >
        <DatePicker
          builtinPlacements={calendarPlacements}
          disabledDate={(current) => {
            //Prevent selecting an earlier date
            let customDate = moment().format("YYYY-MM-DD");
            return current && current < moment(customDate, "YYYY-MM-DD");
          }}
        />
      </Form.Item>

      <Form.Item
        name="agreement"
        valuePropName="checked"
        label="I am liable for any damage"
        //Custom rules for checbox validation
        rules={[
          {
            validator: (_, value) =>
              value
                ? Promise.resolve()
                : Promise.reject(new Error("Please confirm you understand")),
          },
        ]}
      >
        <Checkbox>
          I understand I am responsible for any property damage and will be
          charged
        </Checkbox>
      </Form.Item>

      <Form.Item
        wrapperCol={{
          xs: { span: 24, offset: 0 },
          sm: { span: 12, offset: 6 },
        }}
      >
        <Button type="primary" htmlType="submit">
          Submit
        </Button>
      </Form.Item>
    </Form>
  );
};

export default MovingOutRequest;
