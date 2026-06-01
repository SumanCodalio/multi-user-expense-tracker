import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Expenses from "./pages/Expenses";
import ExpensesAll from "./pages/ExpensesAll";
import ExpensesAdd from "./pages/ExpensesAdd";
import ExpensesCategories from "./pages/ExpensesCategories";
import Reports from "./pages/Reports";
import ReportsFinancial from "./pages/ReportsFinancial";
import ReportsTrends from "./pages/ReportsTrends";
import Settings from "./pages/Settings";
import SettingsUsers from "./pages/SettingsUsers";
import SettingsGeneral from "./pages/SettingsGeneral";
import SettingsBilling from "./pages/SettingsBilling";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route element={<Layout />}>
                <Route path="/" element={<Landing />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/expenses" element={<Expenses />} />
      <Route path="/expenses/all" element={<ExpensesAll />} />
      <Route path="/expenses/add" element={<ExpensesAdd />} />
      <Route path="/expenses/categories" element={<ExpensesCategories />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/reports/financial" element={<ReportsFinancial />} />
      <Route path="/reports/trends" element={<ReportsTrends />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/settings/users" element={<SettingsUsers />} />
      <Route path="/settings/general" element={<SettingsGeneral />} />
      <Route path="/settings/billing" element={<SettingsBilling />} />
      <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;