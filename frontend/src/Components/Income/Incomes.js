import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useGlobalContext } from "../../context/globalContext";
import { InnerLayout } from "../../styles/Layouts";
import { rupee } from "../../utils/Icons";
import IncomeItem from "../IncomeItem/IncomeItem";
import Form from "./../Form/Form";

function Incomes() {
  const {
    incomes,
    getIncomes,
    deleteIncome,
    totalIncome,
    addIncome,
    addBulkIncome,
  } = useGlobalContext();

  const [incomeForms, setIncomeForms] = useState([{}]);

  useEffect(() => {
    getIncomes();
  }, []);

  const handleAddMore = () => {
    setIncomeForms([...incomeForms, {}]);
  };

  const handleFormChange = (index, data) => {
    const updated = [...incomeForms];
    updated[index] = data;
    setIncomeForms(updated);
  };

  const handleSubmitAll = () => {
    addBulkIncome(incomeForms);
    setIncomeForms([{}]); // reset after submit
  };

  return (
    <IncomeStyled>
      <InnerLayout>
        <h1>Incomes</h1>
        <h2 className="total-income">
          Total Income: <span>{rupee}{totalIncome()}</span>
        </h2>
        <div className="income-content">
          <div className="form-container">
            {incomeForms.map((formData, index) => (
              <Form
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
            {incomes.map((income) => {
              const { _id, title, amount, date, category, description, type } =
                income;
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
                  deleteItem={deleteIncome}
                />
              );
            })}
          </div>
        </div>
      </InnerLayout>
    </IncomeStyled>
  );
}

const IncomeStyled = styled.div`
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

export default Incomes;
