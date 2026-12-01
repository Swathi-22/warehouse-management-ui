import { test, expect } from "@playwright/test";

const adminUser = process.env.EVAL_ADMIN_USERNAME || "demo_admin";
const adminPassword = process.env.EVAL_ADMIN_PASSWORD || "";
const technicianUser = process.env.EVAL_TECHNICIAN_USERNAME || "demo_technician";
const technicianPassword = process.env.EVAL_TECHNICIAN_PASSWORD || "";

test("admin can sign in and open dashboard", async ({ page }) => {
  test.skip(!adminPassword, "Set EVAL_ADMIN_PASSWORD for local E2E tests.");
  await page.goto("/login");
  await page.getByLabel("Username").fill(adminUser);
  await page.getByLabel("Password").fill(adminPassword);
  await page.getByRole("button", { name: /sign in/i }).click();
  await expect(page.getByRole("heading", { name: /operations dashboard/i })).toBeVisible();
  await expect(page.getByText(/occupancy rate/i)).toBeVisible();
});

test("technician can view warehouse map", async ({ page }) => {
  test.skip(!technicianPassword, "Set EVAL_TECHNICIAN_PASSWORD for local E2E tests.");
  await page.goto("/login");
  await page.getByLabel("Username").fill(technicianUser);
  await page.getByLabel("Password").fill(technicianPassword);
  await page.getByRole("button", { name: /sign in/i }).click();
  await expect(page.getByRole("heading", { name: /warehouse map/i })).toBeVisible();
  await expect(page.getByRole("button", { name: /A1 transfer point/i })).toBeVisible();
});
