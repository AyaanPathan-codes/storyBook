jest.mock('../../index.css', () => ({}));

import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import InputField from "./InputField";

describe("InputField", () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders with label and placeholder", () => {
    render(
      <InputField
        label="Username"
        placeholder="Enter your username"
        value=""
        onChange={mockOnChange}
      />
    );

    expect(screen.getByText("Username")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter your username")).toBeInTheDocument();
  });

  test("calls onChange when input value changes", () => {
    render(<InputField value="" onChange={mockOnChange} />);
    
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: "test" } });
    
    expect(mockOnChange).toHaveBeenCalledTimes(1);
  });

  test("shows error message when invalid", () => {
    render(
      <InputField
        value=""
        onChange={mockOnChange}
        invalid={true}
        errorMessage="This field is required"
      />
    );

    expect(screen.getByText("This field is required")).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveClass("border-red-500");
  });

  test("shows helper text", () => {
    render(
      <InputField
        value=""
        onChange={mockOnChange}
        helperText="Enter your email address"
      />
    );

    expect(screen.getByText("Enter your email address")).toBeInTheDocument();
  });

  test("disables input when disabled prop is true", () => {
    render(<InputField value="" onChange={mockOnChange} disabled={true} />);
    
    const input = screen.getByRole('textbox');
    expect(input).toBeDisabled();
    expect(input).toHaveClass("opacity-50", "cursor-not-allowed");
  });

  test("shows loading spinner when loading", () => {
    render(<InputField value="" onChange={mockOnChange} loading={true} />);
    
    // Use the animate-spin class to find the loader
    const loader = document.querySelector('.animate-spin');
    expect(loader).toBeInTheDocument();
  });

  test("clear button clears input", () => {
    render(<InputField value="test" onChange={mockOnChange} clearable={true} />);
    
    const clearButton = screen.getByRole("button");
    fireEvent.click(clearButton);
    
    expect(mockOnChange).toHaveBeenCalledWith(expect.objectContaining({
      target: { value: "" }
    }));
  });

  test("password toggle shows/hides password", () => {
    render(<InputField value="password123" onChange={mockOnChange} passwordToggle={true} />);
    
    const input = screen.getByDisplayValue("password123");
    expect(input).toHaveAttribute("type", "password");
    
    const toggleButton = screen.getByRole("button");
    fireEvent.click(toggleButton);
    
    expect(input).toHaveAttribute("type", "text");
    
    fireEvent.click(toggleButton);
    expect(input).toHaveAttribute("type", "password");
  });

  test("does not show clear button when value is empty", () => {
    render(<InputField value="" onChange={mockOnChange} clearable={true} />);
    
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  test("does not show clear button when disabled", () => {
    render(<InputField value="test" onChange={mockOnChange} clearable={true} disabled={true} />);
    
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  test("applies correct size classes", () => {
    const { rerender } = render(<InputField value="" onChange={mockOnChange} size="sm" />);
    expect(screen.getByRole('textbox')).toHaveClass("text-sm", "py-1");
    
    rerender(<InputField value="" onChange={mockOnChange} size="md" />);
    expect(screen.getByRole('textbox')).toHaveClass("text-base", "py-2");
    
    rerender(<InputField value="" onChange={mockOnChange} size="lg" />);
    expect(screen.getByRole('textbox')).toHaveClass("text-lg", "py-3");
  });

  test("applies correct variant classes", () => {
    const { rerender } = render(<InputField value="" onChange={mockOnChange} variant="outlined" />);
    expect(screen.getByRole('textbox')).toHaveClass("border", "border-gray-300");
    
    rerender(<InputField value="" onChange={mockOnChange} variant="filled" />);
    expect(screen.getByRole('textbox')).toHaveClass("bg-gray-100");
    
    rerender(<InputField value="" onChange={mockOnChange} variant="ghost" />);
    expect(screen.getByRole('textbox')).toHaveClass("bg-transparent", "border-b");
  });
});