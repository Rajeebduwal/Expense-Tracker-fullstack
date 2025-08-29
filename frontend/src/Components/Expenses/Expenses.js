import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useGlobalContext } from "../../context/globalContext";
import { InnerLayout } from "../../styles/Layouts";
import IncomeItem from "../IncomeItem/IncomeItem";
import ExpenseForm from "./ExpenseForm";
import { rupee } from "../../utils/Icons";

function Expenses() {
  const {
    expenses,
    getExpenses,
    deleteExpense,
    totalExpenses,
    addExpense,
    addBulkExpense,
  } = useGlobalContext();

  const [expenseForms, setExpenseForms] = useState([{}]);

  useEffect(() => {
    getExpenses();
  }, []);

  const handleAddMore = () => {
    setExpenseForms([...expenseForms, {}]);
  };

  const handleFormChange = (index, data) => {
    const updated = [...expenseForms];
    updated[index] = data;
    setExpenseForms(updated);
  };

  const handleSubmitAll = () => {
    addBulkExpense(expenseForms);
    setExpenseForms([{}]); // reset
  };

  return (
    <ExpenseStyled>
      <InnerLayout>
        <h1>Expenses</h1>
        <h2 className="total-income">
          Total Expense: <span>{rupee}{totalExpenses()}</span>
        </h2>

        <div className="income-content">
          <div className="form-container">
            {expenseForms.map((formData, index) => (
              <ExpenseForm
                key={index}
                index={index}
                data={formData}
                onChange={handleFormChange}
              />
            ))}

            <div className="buttons">
              <button className="add-more" onClick={handleAddMore}>
                + Add More
              </button>
              <button className="submit-all" onClick={handleSubmitAll}>
                Submit All
              </button>
            </div>
          </div>

          <div className="incomes">
            {expenses.map((expense) => {
              const { _id, title, amount, date, category, description, type } =
                expense;
              return (
                <IncomeItem
                  
                  key={_id}
                  id={_id}
                  title={title}
                  description={description}
                  amount={amount}
                  date={date}
                  type={type}
                  category={category}
                  indicatorColor="var(--color-green)"
                  deleteItem={deleteExpense}
                />
              );
            })}
          </div>
        </div>
      </InnerLayout>
    </ExpenseStyled>
  );
}

const ExpenseStyled = styled.div`
  display: flex;
  overflow: auto;
  .total-income {
    display: flex;
    justify-content: center;
    align-items: center;
    background: #fcf6f9;
    border: 2px solid #ffffff;
    box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
    border-radius: 20px;
    padding: 1rem;
    margin: 1rem 0;
    font-size: 2rem;
    gap: 0.5rem;
    span {
      font-size: 2.5rem;
      font-weight: 800;
      color: var(--color-green);
    }
  }
  .income-content {
    display: flex;
    gap: 2rem;
    .incomes {
      flex: 1;
    }
  }
  .buttons {
    margin-top: 1rem;
    display: flex;
    gap: 1rem;

    button {
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 10px;
      cursor: pointer;
      font-weight: 600;
      color: white;
    }

    .add-more {
      background: #e63946; /* red */
    }

    .submit-all {
      background: #2a9d8f; /* green */
    }

    .add-more:hover {
      background: #d62828;
    }

    .submit-all:hover {
      background: #21867a;
    }
  }
`;

export default Expenses;
