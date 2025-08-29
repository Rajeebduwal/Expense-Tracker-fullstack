import React, { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import styled from "styled-components";
import { useGlobalContext } from "../../context/globalContext";
import {
  Chart as ChartJs,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJs.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);

function Summary() {
  const {
    incomesSummary,
    getIncomesSummary,
    expensesSummary,
    getExpensesSummary,
  } = useGlobalContext();

  const [incomeChartData, setIncomeChartData] = useState({
    labels: [],
    datasets: [],
  });
  const [expenseChartData, setExpenseChartData] = useState({
    labels: [],
    datasets: [],
  });

  const [chartOptions, setChartOptions] = useState({});
  const [month, setMonth] = useState(new Date().getMonth() + 1); // default current month
  const [year, setYear] = useState(new Date().getFullYear()); // default current year

  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  // Fetch summaries whenever month/year changes
  useEffect(() => {
    getIncomesSummary({ month, year });
    getExpensesSummary({ month, year });
  }, [month, year]);

  useEffect(() => {
    // Income chart
    const incomeCategories = incomesSummary.map((item) => item.category);
    const incomeTotals = incomesSummary.map((item) => item.totalAmount);

    setIncomeChartData({
      labels: incomeCategories,
      datasets: [
        {
          label: "Income",
          data: incomeTotals,
          backgroundColor: "rgba(75, 192, 192, 0.6)",
        },
      ],
    });

    // Expense chart
    const expenseCategories = expensesSummary.map((item) => item.category);
    const expenseTotals = expensesSummary.map((item) => item.totalAmount);

    setExpenseChartData({
      labels: expenseCategories,
      datasets: [
        {
          label: "Expense",
          data: expenseTotals,
          backgroundColor: "rgba(255, 99, 132, 0.6)",
        },
      ],
    });

    // Chart options
    setChartOptions({
      responsive: true,
      plugins: {
        legend: { position: "top" },
      },
      scales: {
        y: { beginAtZero: true },
      },
    });
  }, [incomesSummary, expensesSummary]);

  return (
    <SummaryStyled>
      <h2>Summary</h2>

      {/* Filters */}
      <div className="filters">
        <select
          value={month}
          onChange={(e) => setMonth(Number(e.target.value))}
        >
          {monthNames.map((name, idx) => (
            <option key={idx} value={idx + 1}>
              {name}
            </option>
          ))}
        </select>

        <select value={year} onChange={(e) => setYear(Number(e.target.value))}>
          {Array.from({ length: 5 }, (_, i) => year - 2 + i).map((yr) => (
            <option key={yr} value={yr}>
              {yr}
            </option>
          ))}
        </select>
      </div>

      <div className="chart-container">
        <h3>Income by Category</h3>
        <Bar
          data={incomeChartData}
          options={{
            ...chartOptions,
            plugins: {
              ...chartOptions.plugins,
              title: { display: true, text: "Income by Category" },
            },
          }}
        />
      </div>

      <div className="chart-container">
        <h3>Expenses by Category</h3>
        <Bar
          data={expenseChartData}
          options={{
            ...chartOptions,
            plugins: {
              ...chartOptions.plugins,
              title: { display: true, text: "Expenses by Category" },
            },
          }}
        />
      </div>
    </SummaryStyled>
  );
}

const SummaryStyled = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  .filters {
    display: flex;
    gap: 1rem;
    margin: 1rem 0;
  }

  select {
    padding: 0.4rem 0.8rem;
    border-radius: 6px;
    border: 1px solid #ccc;
    font-size: 1rem;
    background: white;
  }

  .chart-container {
    width: 100%;
    max-width: 800px;
    margin-top: 2rem;
  }

  h3 {
    margin-bottom: 1rem;
  }
`;

export default Summary;
