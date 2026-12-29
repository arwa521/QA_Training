# Test Summary Report – QA_Training Project

## 1. Project Information

| Field | Details |
|---|---|
| Project Name | QA_Training |
| Application | SauceDemo |
| API Testing Services | JSONPlaceholder and ReqRes |
| Testing Type | Automation Testing |
| Automation Tool | Playwright |
| Programming Language | JavaScript |
| Test Environment | Windows 10 (Local) and Ubuntu (GitHub Actions CI) |
| Browsers | Chromium, Firefox, WebKit |

---

## 2. Test Execution Summary

### Automation Test Results

| Metric | Count |
|---|---:|
| Total Test Executions | 81 |
| Passed | 81 |
| Failed | 0 |
| Blocked | 0 |
| Not Executed | 0 |

**Execution Details:**

| Browser | Total Tests | Passed | Failed |
|---|---:|---:|---:|
| Chromium | 27 | 27 | 0 |
| Firefox | 27 | 27 | 0 |
| WebKit | 27 | 27 | 0 |
| **Total** | **81** | **81** | **0** |

### Test Documentation

A total of 41 test cases were documented:

| Section | Test Cases |
|---|---:|
| Login | 6 |
| Products | 7 |
| Shopping Cart | 6 |
| Checkout | 7 |
| API | 9 |
| Cross-Browser | 6 |
| **Total** | **41** |

Note: The 41 documented test cases are not all independently executed. The automation results above represent the 27 automated tests executed on each of the three browsers.

---

## 3. Testing Results

- Login Testing: Automated login tests passed, including valid and invalid credentials.
- Products Testing: Product display, details, sorting, and cart interactions passed.
- Shopping Cart Testing: Adding, removing, and verifying cart products passed.
- Checkout Testing: Checkout validation and order completion tests passed.
- API Testing: API requests and response validations passed.
- Cross-Browser Testing: All 27 automated tests passed on Chromium, Firefox, and WebKit in GitHub Actions CI.

---

## 4. Defects Summary

| Severity | Number of Bugs |
|---|---:|
| Critical | 0 |
| High | 0 Confirmed |
| Medium | 0 |
| Low | 0 |

Note: BUG-001 is a hypothetical training example used to practice bug reporting and Jira workflow. It is not a confirmed application defect and is excluded from the defect count.

---

## 5. Conclusion

- Overall Testing Status: All 81 automated test executions passed successfully.
- Known Issues: No confirmed defects were identified during the reported automation execution.
- Release Recommendation: The tested automation scope passed successfully. This result does not represent full application release approval because the complete documented manual test scope has not yet been executed.

---

**Document Version: 1.0**

**Project: QA_Training**