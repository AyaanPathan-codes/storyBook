import type { Meta, StoryObj } from "@storybook/react";
import DataTable from "./DataTable.tsx";
import type { Column } from "./DataTable.ts";

import { useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}


const columns: Column<User>[] = [
  { key: "id", title: "ID", dataIndex: "id", sortable: true },
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "email", title: "Email", dataIndex: "email" }, // sortable optional
];

const sampleData: User[] = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" },
  { id: 3, name: "Charlie", email: "charlie@example.com" },
];

const meta: Meta<typeof DataTable> = {
  title: "Components/DataTable",
  component: DataTable,
};
export default meta;

type Story = StoryObj<typeof DataTable>;
export const Default: Story = {
  render: () => <DataTable<User> data={sampleData} columns={columns} />,
};
export const Loading: Story = {
  render: () => <DataTable<User> data={[]} columns={columns} loading />,
};
export const Empty: Story = {
  render: () => <DataTable<User> data={[]} columns={columns} />,
};

export const Selectable: Story = {
  render: () => {
    const [, setSelected] = useState<User[]>([]); // ignore unused variable warning
    return (
      <DataTable<User>
        data={sampleData}
        columns={columns}
        selectable
        onRowSelect={setSelected}
      />
    );
  },
};

