"use client";
import React from "react";
import { Form, Input, Select, DatePicker, Radio, Button, message, FormProps } from "antd";

const { TextArea } = Input;
const { Option } = Select;

// Define the type of form values
interface FormValues {
  username: string;
  password: string;
  bio?: string;
  gender: "male" | "female";
  birthday: any; // you can use Dayjs if you installed it (import dayjs.Dayjs)
  subscribe?: "yes" | "no";
}

const FormInput: React.FC = () => {
  const onFinish: FormProps<FormValues>["onFinish"] = (values) => {
    console.log("Form Values:", values);
    message.success("Form submitted successfully!");
  };

  return (
    <div style={{ maxWidth: 500, margin: "50px auto", padding: "20px", border: "1px solid #f0f0f0", borderRadius: "8px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Data Form</h2>
      <Form<FormValues> layout="vertical" onFinish={onFinish}>
        {/* Username */}
        <Form.Item
          label="Username"
          name="username"
          rules={[{ required: true, message: "Please enter your username!" }]}
        >
          <Input placeholder="Enter username" />
        </Form.Item>

        {/* Password */}
        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true, message: "Please enter your password!" }]}
        >
          <Input.Password placeholder="Enter password" />
        </Form.Item>

        {/* Bio */}
        <Form.Item label="Bio" name="bio">
          <TextArea rows={4} placeholder="Tell us about yourself (optional)" />
        </Form.Item>

        {/* Gender */}
        <Form.Item
          label="Gender"
          name="gender"
          rules={[{ required: true, message: "Please select your gender!" }]}
        >
          <Select placeholder="Select gender">
            <Option value="male">Male</Option>
            <Option value="female">Female</Option>
          </Select>
        </Form.Item>

        {/* Birthday */}
        <Form.Item
          label="Birthday"
          name="birthday"
          rules={[{ required: true, message: "Please select your birthday!" }]}
        >
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>

        {/* Subscribe */}
        <Form.Item label="Subscribe Newsletter" name="subscribe">
          <Radio.Group>
            <Radio value="yes">Yes</Radio>
            <Radio value="no">No</Radio>
          </Radio.Group>
        </Form.Item>

        {/* Submit */}
        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Submit
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default FormInput;
