import { FieldValues, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ExpenseFilter, ExpenseItem } from "../types";
import { useState } from "react";

// Schema
const schema = z.object({
  description: z
    .string()
    .min(3, { message: "Description must be at least 3 characters." }),
  amount: z.number().min(1, { message: "Amount is required" }),
  category: z.string({ message: "Category is required." }),
});

export type FormData = z.infer<typeof schema>;

// Categories
const categories = [
  {
    id: "groceries",
    label: "Groceries",
  },
  {
    id: "utilities",
    label: "Utilities",
  },
  {
    id: "entertainment",
    label: "Entertainment",
  },
];

interface Props {
  onSubmit: (item: ExpenseItem) => void;
}

const ExpenseForm = ({ onSubmit }: Props) => {
  const {
    handleSubmit,
    register,
    formState: { errors, isValid },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });
  const handleFormSubmit = (data: FormData) => {
    onSubmit({
      id: Date.now().toString(),
      description: data.description,
      amount: data.amount,
      category: data.category as ExpenseFilter,
    });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <label htmlFor="description">Description</label>
      <input
        {...register("description")}
        type="text"
        className="form-control"
        id="description"
        placeholder=""
      />
      {errors.description && (
        <p className="text-danger">{errors.description.message}</p>
      )}
      <label htmlFor="amount">Amount</label>
      <input
        {...register("amount", { valueAsNumber: true })}
        type="number"
        className="form-control"
        id="amount"
        placeholder="0"
      />
      {errors.amount && <p className="text-danger">{errors.amount.message}</p>}

      <label htmlFor="category" className="form-label">
        Category
      </label>
      <select
        {...register("category")}
        className="form-select"
        id="category"
        aria-label="category"
      >
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.label}
          </option>
        ))}
      </select>
      {errors.category && (
        <p className="text-danger">{errors.category.message}</p>
      )}

      <button className="btn btn-primary mt-4" type="submit">
        Submit
      </button>
    </form>
  );
};

export default ExpenseForm;
