import React from "react";
import { Form, Select, Button, Upload, Typography, message } from "antd";
import { FileImageOutlined } from "@ant-design/icons";
const { Option } = Select;
//Form spacing
const formItemLayout = {
  labelCol: {
    span: 6,
  },
  wrapperCol: {
    span: 14,
  },
};

//Keeps a picked picture in the browser, antd would upload it at once
const keepInBrowser = () => false;

//Display file name on upload
const normFile = (e) => {
  if (Array.isArray(e)) {
    return e;
  }
  return e && e.fileList;
};

const MaintenanceRequest = () => {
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
      <Form.Item>
        <Typography.Title level={1} style={{ padding: "1rem" }}>
          Submit a maintenance request
        </Typography.Title>
      </Form.Item>
      <Form.Item
        name="what issue are you facing?"
        label="What issue are you facing?"
        hasFeedback
        rules={[
          {
            required: true,
            message: "Please select a category",
          },
        ]}
      >
        <Select placeholder="Please select request type">
          <Option value="repair">Repair</Option>
          <Option value="cleaning">AC Cleaning</Option>
          <Option value="utilities">Water/Electricity</Option>
          <Option value="structure">Structural</Option>
          <Option value="plumbing">Plumbing</Option>
        </Select>
      </Form.Item>

      <Form.Item label="Attach pictures of issue">
        <Form.Item
          name="dragger"
          valuePropName="fileList"
          getValueFromEvent={normFile}
          noStyle
        >
          <Upload.Dragger name="files" beforeUpload={keepInBrowser}>
            <p className="ant-upload-drag-icon">
              <FileImageOutlined />
            </p>
            <p className="ant-upload-text">
              Click or drag file to this area to add it
            </p>
            <p className="ant-upload-hint">
              Demo: your pictures stay on your device.
            </p>
          </Upload.Dragger>
        </Form.Item>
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

export default MaintenanceRequest;
