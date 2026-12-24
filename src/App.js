import { useEffect, useState } from "react";
import EmployeeTable from "./components/EmployeeTable";
import Pagination from "./components/Pagination";
import "./App.css";

const API_URL =
  "https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json";
const ROWS_PER_PAGE = 10;

function App() {
  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch(API_URL);
        // fetch only rejects on network failures, so check the HTTP status too
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        setEmployees(await response.json());
      } catch (error) {
        console.error("Error fetching employees: ", error);
        alert("failed to fetch data");
      }
    };

    fetchEmployees();
  }, []);

  const totalPages = Math.max(1, Math.ceil(employees.length / ROWS_PER_PAGE));
  const firstRow = (page - 1) * ROWS_PER_PAGE;
  const visibleEmployees = employees.slice(firstRow, firstRow + ROWS_PER_PAGE);

  return (
    <main className="app">
      <h1>Employee Data Table</h1>
      <EmployeeTable employees={visibleEmployees} />
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </main>
  );
}

export default App;
