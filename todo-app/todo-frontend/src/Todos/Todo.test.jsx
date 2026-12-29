import { render, screen, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom";
import Todo from "./Todo";

describe("<Todo />", () => {
  const todo = {
    _id: 1,
    text: "I am a Todo!",
    done: false,
  };

  const handleDelete = vi.fn();
  const handleComplete = vi.fn();

  afterEach(() => {
    cleanup();
    handleDelete.mockClear();
    handleComplete.mockClear();
  });

  test("displays todo text and done status and buttons", () => {
    render(
      <Todo
        todo={todo}
        onClickDelete={handleDelete}
        onClickComplete={handleComplete}
      />,
    );

    const text = screen.getByText(todo.text);
    const doneStatus = screen.getByText("This todo is not done");
    const deleteButton = screen.getByText("Delete");
    const completeButton = screen.getByText("Set as done");

    expect(text).toBeVisible();
    expect(doneStatus).toBeVisible();
    expect(deleteButton).toBeVisible();
    expect(completeButton).toBeVisible();
  });
});
