import { ExpenseItem } from "../types";

interface Props {
  expenseItems: ExpenseItem[];
  onDelete: (id: string) => void;
}

const ExpenseList = ({ expenseItems, onDelete }: Props) => {
  return (
    <>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Description</th>
            <th scope="col">Amount</th>
            <th scope="col">Category</th>
            <th scope="col"></th>
          </tr>
        </thead>
        <tbody>
          {expenseItems.map((item) => (
            <tr key={item.id}>
              <td>{item.description}</td>
              <td>{item.amount}</td>
              <td>{item.category}</td>
              <td>
                <button
                  onClick={() => onDelete(item.id)}
                  type="button"
                  className="btn btn-outline btn-danger"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td>Total</td>
            {/* 'acc' is the bucket that holds the total value */}
            {/* 0 is the initial value of the accumulator */}
            <td>
              $
              {expenseItems
                .reduce((acc, expense) => expense.amount + acc, 0)
                .toFixed(2)}
            </td>
            <td></td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </>
  );
};

export default ExpenseList;
