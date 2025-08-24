import type { Meta, StoryObj } from "@storybook/react";
import InputField from "./InputField.tsx"; 
import { useState } from "react";


const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  args: {
    label: "Username",
    placeholder: "Enter username",
    variant: "outlined",
    size: "md",
  },
};
export default meta;

type Story = StoryObj<typeof InputField>;

export const Default: Story = {};
export const Error: Story = {
  args: { errorMessage: "This field is required", invalid: true },
};
export const Disabled: Story = {
  args: { disabled: true },
};
export const Loading: Story = {
  args: { loading: true },
};
export const Password: Story = {
  args: { passwordToggle: true, placeholder: "Enter password" },
};
export const Clearable: Story = {
  render: () => {
    const [username, setUsername] = useState("Clear me");

    return (
      <InputField
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        clearable
        label="Username"
        placeholder="Enter username"
      />
    );
  },
};
