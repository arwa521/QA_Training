# Database Test Report – QA_Training Project

## 1. Project Information

| Field | Details |
|---|---|
| Project Name | QA_Training |
| Database | MySQL |
| Database Name | qa_training_db |
| Tables | users, orders |
| Automation Tool | Playwright |
| Programming Language | JavaScript |
| Database Library | mysql2 |

## 2. Test Scope

Database testing was performed to verify data integrity, validation rules, CRUD operations, and relationships between database tables.

## 3. Test Results

| Test ID | Test Description | Expected Result | Status |
|---|---|---|---|
| DB-001 | Verify users count | 6 users | PASS |
| DB-002 | Verify unique emails | No duplicate emails | PASS |
| DB-003 | Verify username and email are not empty | No empty values | PASS |
| DB-004 | Verify users age range | Age between 18 and 60 | PASS |
| DB-005 | Verify UPDATE operation | User age updated successfully | PASS |
| DB-006 | Verify DELETE operation | User deleted successfully | PASS |
| DB-007 | Verify valid user status | Only active or inactive | PASS |
| DB-008 | Verify orders count | 3 orders | PASS |
| DB-009 | Verify order-user relationship | Every order belongs to an existing user | PASS |
| DB-010 | Verify order amount | Amount greater than zero | PASS |

## 4. Test Summary

| Metric | Result |
|---|---|
| Total Tests | 10 |
| Passed | 10 |
| Failed | 0 |
| Pass Rate | 100% |

## 5. Tools Used

- MySQL
- phpMyAdmin
- Playwright
- JavaScript
- Node.js
- mysql2

## 6. Conclusion

All 10 automated database tests passed successfully.

The testing verified data integrity, uniqueness constraints, null validation, CRUD operations, foreign key relationships, and data consistency.