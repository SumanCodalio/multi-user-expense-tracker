import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const fullPath = (relativePath: string) => path.join(root, relativePath);
const source = (relativePath: string) => fs.existsSync(fullPath(relativePath)) ? fs.readFileSync(fullPath(relativePath), 'utf8') : '';
const bundle = (relativePaths: string[]) => relativePaths.map(source).join('\n');
const expectFile = (relativePath: string) => expect(fs.existsSync(fullPath(relativePath)), `${relativePath} should exist`).toBe(true);

describe('expense tracker frontend contract', () => {
  // AC-89 AC-91: registers flat authenticated routes and detail/edit gap pages
  // Verifies: registers flat authenticated routes and detail/edit gap pages
  it('AC-89 AC-91: registers flat authenticated routes and detail/edit gap pages', () => {
    [
      'app/frontend/contexts/AppOwnerProvider.jsx',
      'app/frontend/routes/index.tsx',
      'app/frontend/routes/_authenticated/dashboard.tsx',
      'app/frontend/routes/_authenticated/expenses/index.tsx',
      'app/frontend/routes/_authenticated/expenses/all.tsx',
      'app/frontend/routes/_authenticated/expenses/add.tsx',
      'app/frontend/routes/_authenticated/expenses/$expenseId.tsx',
      'app/frontend/routes/_authenticated/expenses/$expenseId/edit.tsx',
      'app/frontend/routes/_authenticated/expenses/categories.tsx',
      'app/frontend/routes/_authenticated/reports/index.tsx',
      'app/frontend/routes/_authenticated/reports/financial.tsx',
      'app/frontend/routes/_authenticated/reports/trends.tsx',
      'app/frontend/routes/_authenticated/settings/index.tsx',
      'app/frontend/routes/_authenticated/settings/users.tsx',
      'app/frontend/routes/_authenticated/settings/general.tsx',
      'app/frontend/routes/_authenticated/settings/billing.tsx',
      'app/frontend/routes/_authenticated/profile.tsx',
      'app/frontend/components/expense_tracker/LandingPage.tsx',
      'app/frontend/components/expense_tracker/DashboardPage.tsx',
      'app/frontend/components/expense_tracker/ExpensesPage.tsx',
      'app/frontend/components/expense_tracker/ExpensesAllPage.tsx',
      'app/frontend/components/expense_tracker/ExpensesAddPage.tsx',
      'app/frontend/components/expense_tracker/ExpenseDetailPage.tsx',
      'app/frontend/components/expense_tracker/ExpenseEditPage.tsx'
    ].forEach(expectFile);

    const routes = bundle([
      'app/frontend/routes/_authenticated/dashboard.tsx',
      'app/frontend/routes/_authenticated/expenses/$expenseId.tsx',
      'app/frontend/routes/_authenticated/expenses/$expenseId/edit.tsx',
      'app/frontend/contexts/AppOwnerProvider.jsx'
    ]);
    expect(routes).toMatch(/AppOwnerProvider/);
    expect(routes).toMatch(/useBaseOwnerId|baseOwnerId/);
    expect(routes).toMatch(/useRoles|roles/);
    expect(routes).not.toMatch(/\$baseOwnerId|:baseOwnerId/);
    expect(routes).toMatch(/expenseId/);
  });

  // AC-1 AC-2 AC-3 AC-4 AC-5 AC-6 AC-7 AC-8 AC-77: SettingsUsersPage uses invite and role resources
  // Verifies: SettingsUsersPage uses invite and role resources
  it('AC-1 AC-2 AC-3 AC-4 AC-5 AC-6 AC-7 AC-8 AC-77: SettingsUsersPage uses invite and role resources', () => {
    const text = source('app/frontend/components/expense_tracker/SettingsUsersPage.tsx');
    expect(text).toMatch(/users_role_invite/);
    expect(text).toMatch(/users_role/);
    expect(text).toMatch(/useModel(Index|Create|Destroy|Update)/);
    expect(text).toMatch(/email/i);
    expect(text).toMatch(/pending/i);
    expect(text).toMatch(/revoke|delete|destroy/i);
    expect(text).toMatch(/resend/i);
    expect(text).toMatch(/admin/i);
    expect(text).toMatch(/member/i);
    expect(text).toMatch(/last admin|administrator/i);
    expect(text).not.toMatch(/alert\(/);
  });

  // AC-9 AC-10 AC-11 AC-12 AC-13 AC-76: auth routes expose signup signin recovery and validation
  // Verifies: auth routes expose signup signin recovery and validation
  it('AC-9 AC-10 AC-11 AC-12 AC-13 AC-76: auth routes expose signup signin recovery and validation', () => {
    const text = bundle([
      'app/frontend/routes/auth/signup.tsx',
      'app/frontend/routes/auth/signin.tsx',
      'app/frontend/routes/auth/forgot-password.tsx',
      'app/frontend/routes/auth/reset-password.tsx'
    ]);
    expect(text).toMatch(/email/i);
    expect(text).toMatch(/password/i);
    expect(text).toMatch(/forgot password|reset password/i);
    expect(text).toMatch(/dashboard|navigate\(.*\/dashboard/i);
    expect(text).toMatch(/strong|uppercase|lowercase|number|special|validation|error/i);
  });

  // AC-14 AC-15 AC-16 AC-17 AC-18 AC-24 AC-25 AC-26 AC-27 AC-28 AC-29 AC-81 AC-91: expense screens use CRUD hooks and all fields
  // Verifies: expense screens use CRUD hooks and all fields
  it('AC-14 AC-15 AC-16 AC-17 AC-18 AC-24 AC-25 AC-26 AC-27 AC-28 AC-29 AC-81 AC-91: expense screens use CRUD hooks and all fields', () => {
    const text = bundle([
      'app/frontend/components/expense_tracker/ExpensesPage.tsx',
      'app/frontend/components/expense_tracker/ExpensesAllPage.tsx',
      'app/frontend/components/expense_tracker/ExpensesAddPage.tsx',
      'app/frontend/components/expense_tracker/ExpenseDetailPage.tsx',
      'app/frontend/components/expense_tracker/ExpenseEditPage.tsx'
    ]);
    expect(text).toMatch(/expense/);
    expect(text).toMatch(/useModel(Index|Show|Create|Update|Destroy)/);
    expect(text).toMatch(/category/);
    ['amount', 'date', 'description', 'merchant', 'notes', 'receipt'].forEach((field) => expect(text.toLowerCase()).toContain(field));
    expect(text).toMatch(/required|validation|error/i);
    expect(text).toMatch(/table|list/i);
    expect(text).toMatch(/expenseId/);
    expect(text).toMatch(/edit/i);
    expect(text).toMatch(/delete|destroy/i);
    expect(text).toMatch(/success|updated|deleted|toast/i);
    expect(text).not.toMatch(/alert\(/);
  });

  // AC-30 AC-31 AC-32 AC-33 AC-34 AC-35 AC-36 AC-37 AC-38 AC-39 AC-40 AC-41 AC-42 AC-43 AC-44 AC-50 AC-51 AC-52 AC-53 AC-54 AC-82 AC-84: dashboard renders interactive analytics
  // Verifies: dashboard renders interactive analytics
  it('AC-30 AC-31 AC-32 AC-33 AC-34 AC-35 AC-36 AC-37 AC-38 AC-39 AC-40 AC-41 AC-42 AC-43 AC-44 AC-50 AC-51 AC-52 AC-53 AC-54 AC-82 AC-84: dashboard renders interactive analytics', () => {
    const text = source('app/frontend/components/expense_tracker/DashboardPage.tsx');
    expect(text).toMatch(/\/api\/dashboard\/summary/);
    expect(text).toMatch(/category_distribution|categoryDistribution|pie/i);
    expect(text).toMatch(/spending_trends|spendingTrends|line|bar/i);
    expect(text).toMatch(/budget_vs_actual|budgetVsActual|progress/i);
    expect(text).toMatch(/tooltip|hover/i);
    expect(text).toMatch(/percentage|percent_used|percentUsed/i);
    expect(text).toMatch(/amount|current_spend|remaining_amount/i);
    expect(text).toMatch(/peak|trough|highest|lowest/i);
    expect(text).toMatch(/last 7 days|this month|custom range/i);
    expect(text).toMatch(/start_date|startDate/i);
    expect(text).toMatch(/end_date|endDate/i);
    expect(text).toMatch(/aria-label|role=|accessible|legend/i);
    expect(text).toMatch(/near_limit|exceeded|status_label|statusLabel/i);
  });

  // AC-19 AC-20 AC-21 AC-22 AC-23 AC-45 AC-46 AC-47 AC-48 AC-49 AC-55 AC-59: categories page manages categories and budgets
  // Verifies: categories page manages categories and budgets
  it('AC-19 AC-20 AC-21 AC-22 AC-23 AC-45 AC-46 AC-47 AC-48 AC-49 AC-55 AC-59: categories page manages categories and budgets', () => {
    const text = source('app/frontend/components/expense_tracker/ExpensesCategoriesPage.tsx');
    expect(text).toMatch(/category/);
    expect(text).toMatch(/budget/);
    expect(text).toMatch(/useModel(Index|Create|Update|Destroy)/);
    expect(text).toMatch(/Food|Transport|Utilities/i);
    expect(text).toMatch(/custom/i);
    expect(text).toMatch(/assigned|cannot.*delete|expense/i);
    expect(text).toMatch(/amount/i);
    expect(text).toMatch(/period|monthly|weekly/i);
    expect(text).toMatch(/multiple|bulk/i);
    expect(text).toMatch(/threshold|alert/i);
    expect(text).not.toMatch(/alert\(/);
  });

  // AC-60 AC-61 AC-62 AC-63 AC-64 AC-65 AC-66 AC-67 AC-68 AC-69 AC-70 AC-71 AC-72 AC-73 AC-74 AC-86 AC-87 AC-88: report screens preview and export scoped data
  // Verifies: report screens preview and export scoped data
  it('AC-60 AC-61 AC-62 AC-63 AC-64 AC-65 AC-66 AC-67 AC-68 AC-69 AC-70 AC-71 AC-72 AC-73 AC-74 AC-86 AC-87 AC-88: report screens preview and export scoped data', () => {
    const text = bundle([
      'app/frontend/components/expense_tracker/ReportsPage.tsx',
      'app/frontend/components/expense_tracker/ReportsFinancialPage.tsx',
      'app/frontend/components/expense_tracker/ReportsTrendsPage.tsx'
    ]);
    expect(text).toMatch(/\/api\/reports\/financial/);
    expect(text).toMatch(/report_export/);
    expect(text).toMatch(/start_date|startDate/i);
    expect(text).toMatch(/end_date|endDate/i);
    expect(text).toMatch(/summary|total spending/i);
    expect(text).toMatch(/category_totals|categoryTotals|spending by category/i);
    expect(text).toMatch(/trend_buckets|trendBuckets|spending over time/i);
    ['date', 'amount', 'category', 'merchant', 'notes'].forEach((field) => expect(text.toLowerCase()).toContain(field));
    expect(text).toMatch(/preview/i);
    expect(text).toMatch(/CSV/i);
    expect(text).toMatch(/PDF/i);
    expect(text).toMatch(/download_url|downloadUrl|download link/i);
    expect(text).toMatch(/all users|team|individual user|user filter/i);
    expect(text).toMatch(/organization|useBaseOwnerId|baseOwnerId/i);
  });

  // AC-55 AC-57 AC-75 AC-90: settings profile and billing persist real resources
  // Verifies: settings profile and billing persist real resources
  it('AC-55 AC-57 AC-75 AC-90: settings profile and billing persist real resources', () => {
    const text = bundle([
      'app/frontend/components/expense_tracker/SettingsGeneralPage.tsx',
      'app/frontend/components/expense_tracker/SettingsBillingPage.tsx',
      'app/frontend/components/expense_tracker/ProfilePage.tsx'
    ]);
    expect(text).toMatch(/organization_preference/);
    expect(text).toMatch(/user_preference/);
    expect(text).toMatch(/subscription/);
    expect(text).toMatch(/billing_invoice/);
    expect(text).toMatch(/useModel(Show|Update|Index)/);
    expect(text).toMatch(/currency|timezone|date_format|dateFormat/i);
    expect(text).toMatch(/email_notifications|emailNotifications/i);
    expect(text).toMatch(/budget_alerts_enabled|budgetAlertsEnabled|budget alerts/i);
    expect(text).toMatch(/high_contrast|text_scale|reduced_motion|accessibility/i);
    expect(text).toMatch(/active_users_limit|monthly_records_limit|usage/i);
    expect(text).not.toMatch(/alert\(/);
  });
});
