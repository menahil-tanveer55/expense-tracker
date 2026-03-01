import { ExpenseFilter } from "../types";

interface Props {
  onSelect: (id: ExpenseFilter) => void;
}

interface Category {
  id: ExpenseFilter;
  label: string;
}

const categories: Category[] = [
  {
    id: "all",
    label: "All Categories",
  },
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

const Filter = ({ onSelect }: Props) => {
  return (
    <div className="mt-4 mb-2">
      <label htmlFor="category" className="form-label">
        Category
      </label>
      <select
        className="form-select"
        id="category"
        aria-label="category"
        onChange={(ev) => onSelect(ev.target.value as ExpenseFilter)}
      >
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filter;
