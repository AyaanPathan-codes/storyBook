import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import DataTable from "./DataTable";

interface User {
  id: number;
  name: string;
}

// Define Column interface inline to avoid import issues
interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

const columns: Column<User>[] = [
  { key: "id", title: "ID", dataIndex: "id", sortable: true },
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
];

const data: User[] = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];

test("renders table with data", () => {
  render(<DataTable data={data} columns={columns} />);
  expect(screen.getByText("Alice")).toBeInTheDocument();
  expect(screen.getByText("Bob")).toBeInTheDocument();
});