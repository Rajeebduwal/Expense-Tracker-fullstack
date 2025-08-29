import React, { useState, useEffect } from "react";
import styled from "styled-components";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { icons } from "../../utils/Icons";

function Form({ index, data, onChange }) {
  const handleInput = (name) => (e) => {
    onChange(index, { ...data, [name]: e.target.value });
  };

  return (
    <FormStyled>
      <div className="input-control">
        <input
          type="text"
          value={data.title || ""}
          placeholder="Salary Title"
          onChange={handleInput("title")}
        />
      </div>

      <div className="input-control">
        <input
          type="number"
          value={data.amount || ""}
          placeholder="Salary Amount"
          onChange={handleInput("amount")}
        />
      </div>

      <div className="input-control">
        <DatePicker
          placeholderText="Enter A Date"
          selected={data.date || null}
          dateFormat="dd/MM/yyyy"
          onChange={(date) => onChange(index, { ...data, date })}
        />
      </div>

      <div className="input-control">
        <textarea
          value={data.description || ""}
          placeholder="Add A Reference"
          rows="4"
          onChange={handleInput("description")}
        ></textarea>
      </div>
    </FormStyled>
  );
}

const FormStyled = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;

  input,
  textarea,
  select {
    font-family: inherit;
    font-size: inherit;
    outline: none;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 5px;
    border: 2px solid #fff;
    background: transparent;
    resize: none;
    box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
    color: rgba(34, 34, 96, 0.9);

    &::placeholder {
      color: rgba(34, 34, 96, 0.4);
    }
  }

  .input-control {
    input {
      width: 100%;
    }
  }
`;

export default Form;
