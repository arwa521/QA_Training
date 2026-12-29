# Test Cases – QA_Training Project

## 1. Login Test Cases

### TC-LOGIN-001: Verify Login with Valid Credentials

| Field | Details |
|---|---|
| Test Case ID | TC-LOGIN-001 |
| Related Scenario | TS-LOGIN-001 |
| Preconditions | User is on the login page. |
| Test Steps | 1. Enter a valid username. 2. Enter a valid password. 3. Click Login. |
| Test Data | Username: standard_user / Password: secret_sauce |
| Expected Result | User should successfully navigate to the products page. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-LOGIN-002: Verify Login with Invalid Credentials

| Field | Details |
|---|---|
| Test Case ID | TC-LOGIN-002 |
| Related Scenario | TS-LOGIN-002 |
| Preconditions | User is on the login page. |
| Test Steps | 1. Enter a valid username. 2. Enter an invalid password. 3. Click Login. |
| Test Data | Username: standard_user / Password: wrong_password |
| Expected Result | Login should fail and an appropriate error message should appear. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-LOGIN-003: Verify Login with a Locked User Account

| Field | Details |
|---|---|
| Test Case ID | TC-LOGIN-003 |
| Related Scenario | TS-LOGIN-003 |
| Preconditions | User is on the login page. |
| Test Steps | 1. Enter the locked user username. 2. Enter the valid password. 3. Click Login. |
| Test Data | Username: locked_out_user / Password: secret_sauce |
| Expected Result | Login should be rejected and an appropriate error message should appear. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-LOGIN-004: Verify Login with Empty Username

| Field | Details |
|---|---|
| Test Case ID | TC-LOGIN-004 |
| Related Scenario | TS-LOGIN-004 |
| Preconditions | User is on the login page. |
| Test Steps | 1. Leave the username field empty. 2. Enter a valid password. 3. Click Login. |
| Test Data | Username: Empty / Password: secret_sauce |
| Expected Result | Username required validation message should appear. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-LOGIN-005: Verify Login with Empty Password

| Field | Details |
|---|---|
| Test Case ID | TC-LOGIN-005 |
| Related Scenario | TS-LOGIN-005 |
| Preconditions | User is on the login page. |
| Test Steps | 1. Enter a valid username. 2. Leave the password field empty. 3. Click Login. |
| Test Data | Username: standard_user / Password: Empty |
| Expected Result | Password required validation message should appear. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-LOGIN-006: Verify Login with Both Fields Empty

| Field | Details |
|---|---|
| Test Case ID | TC-LOGIN-006 |
| Related Scenario | TS-LOGIN-006 |
| Preconditions | User is on the login page. |
| Test Steps | 1. Leave the username field empty. 2. Leave the password field empty. 3. Click Login. |
| Test Data | Username: Empty / Password: Empty |
| Expected Result | Username required validation message should appear. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

**Total Login Test Cases: 6**

---

## 2. Products Test Cases

### TC-PROD-001: Verify Products Page Display

| Field | Details |
|---|---|
| Test Case ID | TC-PROD-001 |
| Related Scenario | TS-PROD-001 |
| Preconditions | User is successfully logged in. |
| Test Steps | 1. Login with valid credentials. 2. Verify the products page. |
| Test Data | Standard user credentials. |
| Expected Result | Products page should be displayed correctly. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-PROD-002: Verify All Products Are Displayed

| Field | Details |
|---|---|
| Test Case ID | TC-PROD-002 |
| Related Scenario | TS-PROD-002 |
| Preconditions | User is on the products page. |
| Test Steps | 1. Login successfully. 2. Count the displayed products. |
| Test Data | Standard user account. |
| Expected Result | All 6 available products should be displayed. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-PROD-003: Verify Product Details

| Field | Details |
|---|---|
| Test Case ID | TC-PROD-003 |
| Related Scenario | TS-PROD-003 |
| Preconditions | User is on the products page. |
| Test Steps | 1. Select a product. 2. Verify its name, image, and price. |
| Test Data | Sauce Labs Backpack. |
| Expected Result | Product name, image, and price should be displayed correctly. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-PROD-004: Verify Adding a Product to the Cart

| Field | Details |
|---|---|
| Test Case ID | TC-PROD-004 |
| Related Scenario | TS-PROD-004 |
| Preconditions | User is on the products page. |
| Test Steps | 1. Select a product. 2. Click Add to Cart. 3. Open the cart. |
| Test Data | Sauce Labs Backpack. |
| Expected Result | Selected product should be added to the cart. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-PROD-005: Verify Removing a Product from the Cart

| Field | Details |
|---|---|
| Test Case ID | TC-PROD-005 |
| Related Scenario | TS-PROD-005 |
| Preconditions | User is on the products page and a product has been added. |
| Test Steps | 1. Click Remove for the selected product on the products page. 2. Open the cart. 3. Verify the product is not displayed. |
| Test Data | Sauce Labs Backpack. |
| Expected Result | Selected product should be removed from the cart. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-PROD-006: Verify Product Sorting Functionality

| Field | Details |
|---|---|
| Test Case ID | TC-PROD-006 |
| Related Scenario | TS-PROD-006 |
| Preconditions | User is on the products page. |
| Test Steps | 1. Open the sorting dropdown. 2. Select Price (low to high). 3. Verify product order. |
| Test Data | Sorting option: Price (low to high). |
| Expected Result | Products should be displayed in ascending price order. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-PROD-007: Verify Cart Badge After Adding a Product

| Field | Details |
|---|---|
| Test Case ID | TC-PROD-007 |
| Related Scenario | TS-PROD-007 |
| Preconditions | User is on the products page and the cart is empty. |
| Test Steps | 1. Add one product to the cart. 2. Verify the cart badge. |
| Test Data | Sauce Labs Backpack. |
| Expected Result | Cart badge should display the number 1. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

**Total Products Test Cases: 7**

---

## 3. Shopping Cart Test Cases

### TC-CART-001: Verify Cart Page Display

| Field | Details |
|---|---|
| Test Case ID | TC-CART-001 |
| Related Scenario | TS-CART-001 |
| Preconditions | User is logged in. |
| Test Steps | 1. Add a product to the cart. 2. Click the cart icon. |
| Test Data | Sauce Labs Backpack. |
| Expected Result | Shopping cart page should be displayed correctly. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-CART-002: Verify Added Products Appear in the Cart

| Field | Details |
|---|---|
| Test Case ID | TC-CART-002 |
| Related Scenario | TS-CART-002 |
| Preconditions | User is logged in and a product has been added to the cart. |
| Test Steps | 1. Open the shopping cart. 2. Verify the product name and price. |
| Test Data | Sauce Labs Backpack. |
| Expected Result | Selected product should appear correctly in the cart. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-CART-003: Verify Removing Products from the Cart

| Field | Details |
|---|---|
| Test Case ID | TC-CART-003 |
| Related Scenario | TS-CART-003 |
| Preconditions | Shopping cart contains at least one product. |
| Test Steps | 1. Open the shopping cart. 2. Click Remove. 3. Verify the product is no longer displayed. |
| Test Data | Sauce Labs Backpack. |
| Expected Result | Selected product should be removed from the cart. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-CART-004: Verify Empty Shopping Cart

| Field | Details |
|---|---|
| Test Case ID | TC-CART-004 |
| Related Scenario | TS-CART-004 |
| Preconditions | User is logged in and the cart is empty. |
| Test Steps | 1. Open the shopping cart without adding any products. 2. Verify the cart contents. |
| Test Data | Empty cart. |
| Expected Result | No products should be displayed in the cart. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-CART-005: Verify Cart Item Quantity

| Field | Details |
|---|---|
| Test Case ID | TC-CART-005 |
| Related Scenario | TS-CART-005 |
| Preconditions | User is logged in and the cart is empty. |
| Test Steps | 1. Add two different products to the cart. 2. Open the cart. 3. Verify the displayed quantities and item count. |
| Test Data | Sauce Labs Backpack and Sauce Labs Bike Light. |
| Expected Result | The cart should display two products, each with a quantity of 1, and the correct item count. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-CART-006: Verify Product Price in the Cart

| Field | Details |
|---|---|
| Test Case ID | TC-CART-006 |
| Related Scenario | TS-CART-006 |
| Preconditions | User is logged in and a product has been added to the cart. |
| Test Steps | 1. Note the product price on the products page. 2. Open the cart. 3. Compare the displayed price. |
| Test Data | Sauce Labs Backpack. |
| Expected Result | Product price in the cart should match the products page price. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

**Total Shopping Cart Test Cases: 6**

---

## 4. Checkout Test Cases

### TC-CHECKOUT-001: Verify Checkout with Valid Customer Information

| Field | Details |
|---|---|
| Test Case ID | TC-CHECKOUT-001 |
| Related Scenario | TS-CHECKOUT-001 |
| Preconditions | User is logged in and the cart contains at least one product. |
| Test Steps | 1. Open the cart. 2. Click Checkout. 3. Enter valid customer information. 4. Click Continue. |
| Test Data | First Name: Arwa / Last Name: Test / Postal Code: 12345 |
| Expected Result | User should proceed to the order overview page. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-CHECKOUT-002: Verify Checkout with Missing First Name

| Field | Details |
|---|---|
| Test Case ID | TC-CHECKOUT-002 |
| Related Scenario | TS-CHECKOUT-002 |
| Preconditions | User is on the checkout information page. |
| Test Steps | 1. Leave First Name empty. 2. Enter Last Name and Postal Code. 3. Click Continue. |
| Test Data | First Name: Empty / Last Name: Test / Postal Code: 12345 |
| Expected Result | First name required validation error should appear. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-CHECKOUT-003: Verify Checkout with Missing Last Name

| Field | Details |
|---|---|
| Test Case ID | TC-CHECKOUT-003 |
| Related Scenario | TS-CHECKOUT-003 |
| Preconditions | User is on the checkout information page. |
| Test Steps | 1. Enter First Name. 2. Leave Last Name empty. 3. Enter Postal Code. 4. Click Continue. |
| Test Data | First Name: Arwa / Last Name: Empty / Postal Code: 12345 |
| Expected Result | Last name required validation error should appear. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-CHECKOUT-004: Verify Checkout with Missing Postal Code

| Field | Details |
|---|---|
| Test Case ID | TC-CHECKOUT-004 |
| Related Scenario | TS-CHECKOUT-004 |
| Preconditions | User is on the checkout information page. |
| Test Steps | 1. Enter First Name. 2. Enter Last Name. 3. Leave Postal Code empty. 4. Click Continue. |
| Test Data | First Name: Arwa / Last Name: Test / Postal Code: Empty |
| Expected Result | Postal code required validation error should appear. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-CHECKOUT-005: Verify Completing an Order Successfully

| Field | Details |
|---|---|
| Test Case ID | TC-CHECKOUT-005 |
| Related Scenario | TS-CHECKOUT-005 |
| Preconditions | User has entered valid customer information and reached the order overview page. |
| Test Steps | 1. Review order details. 2. Click Finish. 3. Verify the confirmation message. |
| Test Data | Valid customer information and one product in the cart. |
| Expected Result | Order should be completed successfully and confirmation message should appear. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-CHECKOUT-006: Verify Canceling the Checkout Process

| Field | Details |
|---|---|
| Test Case ID | TC-CHECKOUT-006 |
| Related Scenario | TS-CHECKOUT-006 |
| Preconditions | User is on the checkout information or overview page. |
| Test Steps | 1. Start checkout. 2. Click Cancel. 3. Verify the destination page. |
| Test Data | One product in the cart. |
| Expected Result | User should return to the expected previous page without completing the order. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-CHECKOUT-007: Verify Order Total Calculation

| Field | Details |
|---|---|
| Test Case ID | TC-CHECKOUT-007 |
| Related Scenario | TS-CHECKOUT-007 |
| Preconditions | User is on the order overview page with at least one product. |
| Test Steps | 1. Review product prices. 2. Calculate the item total. 3. Verify tax. 4. Verify the final total. |
| Test Data | One or more products with known prices. |
| Expected Result | Item total, tax, and final total should be calculated correctly. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

**Total Checkout Test Cases: 7**

---

## 5. API Test Cases

### TC-API-001: Verify GET Request for Retrieving Users

| Field | Details |
|---|---|
| Test Case ID | TC-API-001 |
| Related Scenario | TS-API-001 |
| Preconditions | JSONPlaceholder API endpoint is available. |
| Test Steps | 1. Send a GET request to /users. 2. Verify the response status code. 3. Verify the response body. |
| Test Data | Method: GET / Endpoint: https://jsonplaceholder.typicode.com/users |
| Expected Result | API should return status code 200 and users data. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-API-002: Verify GET Request for Retrieving a Specific User

| Field | Details |
|---|---|
| Test Case ID | TC-API-002 |
| Related Scenario | TS-API-002 |
| Preconditions | JSONPlaceholder API endpoint is available. |
| Test Steps | 1. Send a GET request to /users/1. 2. Verify the response status code. 3. Verify the returned user ID. |
| Test Data | Method: GET / Endpoint: https://jsonplaceholder.typicode.com/users/1 |
| Expected Result | API should return status code 200 and user data with ID 1. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-API-003: Verify POST Request for Creating a User

| Field | Details |
|---|---|
| Test Case ID | TC-API-003 |
| Related Scenario | TS-API-003 |
| Preconditions | JSONPlaceholder API endpoint is available. |
| Test Steps | 1. Send a POST request with valid user data. 2. Verify the response status code. 3. Verify the response body. |
| Test Data | Name: Arwa / Username: arwa_test / Email: arwa@example.com |
| Expected Result | API should return status code 201 and a response containing the submitted user data and generated ID. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-API-004: Verify PUT Request for Updating a User

| Field | Details |
|---|---|
| Test Case ID | TC-API-004 |
| Related Scenario | TS-API-004 |
| Preconditions | JSONPlaceholder API endpoint is available. |
| Test Steps | 1. Send a PUT request to /users/1 with updated data. 2. Verify the response status code. 3. Verify the response body. |
| Test Data | User ID: 1 / Name: Arwa Updated / Username: arwa_updated |
| Expected Result | API should return the expected successful update status and updated user data. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-API-005: Verify DELETE Request for Deleting a User

| Field | Details |
|---|---|
| Test Case ID | TC-API-005 |
| Related Scenario | TS-API-005 |
| Preconditions | JSONPlaceholder API endpoint is available. |
| Test Steps | 1. Send a DELETE request to /users/1. 2. Verify the response status code. |
| Test Data | Method: DELETE / Endpoint: https://jsonplaceholder.typicode.com/users/1 |
| Expected Result | API should return the successful status code specified by the JSONPlaceholder endpoint contract. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-API-006: Verify API Response Status Codes

| Field | Details |
|---|---|
| Test Case ID | TC-API-006 |
| Related Scenario | TS-API-006 |
| Preconditions | JSONPlaceholder API endpoint is available. |
| Test Steps | 1. Send a valid GET request. 2. Capture the response status code. 3. Compare it with the expected status code. |
| Test Data | GET request to JSONPlaceholder /users |
| Expected Result | API should return HTTP status code 200 for a successful GET request. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-API-007: Verify API Response Body Structure

| Field | Details |
|---|---|
| Test Case ID | TC-API-007 |
| Related Scenario | TS-API-007 |
| Preconditions | JSONPlaceholder API endpoint is available. |
| Test Steps | 1. Send a GET request to /users. 2. Read the response body. 3. Verify required fields and data types. |
| Test Data | GET https://jsonplaceholder.typicode.com/users |
| Expected Result | Each user should contain the expected fields, such as id, name, username, and email, with appropriate data types. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-API-008: Verify API Request with Missing Required Data

| Field | Details |
|---|---|
| Test Case ID | TC-API-008 |
| Related Scenario | TS-API-008 |
| Preconditions | ReqRes API endpoint is available. |
| Test Steps | 1. Send a POST request to the login endpoint without the password field. 2. Verify the response status. 3. Verify the error message. |
| Test Data | POST https://reqres.in/api/login / Email: eve.holt@reqres.in / Password: Missing |
| Expected Result | API should return status code 400 and an appropriate missing password error. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-API-009: Verify API Request with Invalid Data

| Field | Details |
|---|---|
| Test Case ID | TC-API-009 |
| Related Scenario | TS-API-009 |
| Preconditions | ReqRes API endpoint is available. |
| Test Steps | 1. Send a POST request to the login endpoint with invalid credentials. 2. Verify the response status. 3. Verify the error response. |
| Test Data | POST https://reqres.in/api/login / Invalid email and password values. |
| Expected Result | API should reject the invalid request and return the expected error response. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

**Total API Test Cases: 9**

---

## 6. Cross-Browser Test Cases

### TC-CROSS-001: Verify Login Functionality on Chromium

| Field | Details |
|---|---|
| Test Case ID | TC-CROSS-001 |
| Related Scenario | TS-CROSS-001 |
| Preconditions | Chromium browser is installed and available. |
| Test Steps | 1. Launch Chromium. 2. Navigate to the login page. 3. Enter valid credentials. 4. Click Login. |
| Test Data | Username: standard_user / Password: secret_sauce |
| Expected Result | User should log in successfully and access the products page. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-CROSS-002: Verify Login Functionality on Firefox

| Field | Details |
|---|---|
| Test Case ID | TC-CROSS-002 |
| Related Scenario | TS-CROSS-002 |
| Preconditions | Firefox browser is installed and available. |
| Test Steps | 1. Launch Firefox. 2. Navigate to the login page. 3. Enter valid credentials. 4. Click Login. |
| Test Data | Username: standard_user / Password: secret_sauce |
| Expected Result | User should log in successfully and access the products page. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-CROSS-003: Verify Login Functionality on WebKit

| Field | Details |
|---|---|
| Test Case ID | TC-CROSS-003 |
| Related Scenario | TS-CROSS-003 |
| Preconditions | WebKit browser is installed and available. |
| Test Steps | 1. Launch WebKit. 2. Navigate to the login page. 3. Enter valid credentials. 4. Click Login. |
| Test Data | Username: standard_user / Password: secret_sauce |
| Expected Result | User should log in successfully and access the products page. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-CROSS-004: Verify Products Functionality Across Supported Browsers

| Field | Details |
|---|---|
| Test Case ID | TC-CROSS-004 |
| Related Scenario | TS-CROSS-004 |
| Preconditions | Chromium, Firefox, and WebKit are available. |
| Test Steps | 1. Run the products page test on each browser. 2. Verify products are displayed. 3. Verify product interactions. |
| Test Data | Standard user account. |
| Expected Result | Products should be displayed and product interactions should work correctly on all supported browsers. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-CROSS-005: Verify Cart Functionality Across Supported Browsers

| Field | Details |
|---|---|
| Test Case ID | TC-CROSS-005 |
| Related Scenario | TS-CROSS-005 |
| Preconditions | Chromium, Firefox, and WebKit are available. |
| Test Steps | 1. Login on each browser. 2. Add a product to the cart. 3. Open the cart. 4. Verify cart contents. |
| Test Data | Sauce Labs Backpack. |
| Expected Result | Cart operations should work correctly on all supported browsers. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

### TC-CROSS-006: Verify Checkout Functionality Across Supported Browsers

| Field | Details |
|---|---|
| Test Case ID | TC-CROSS-006 |
| Related Scenario | TS-CROSS-006 |
| Preconditions | Chromium, Firefox, and WebKit are available. |
| Test Steps | 1. Login on each browser. 2. Add a product to the cart. 3. Complete checkout using valid information. 4. Verify order confirmation. |
| Test Data | Standard user credentials and valid checkout information. |
| Expected Result | Checkout should work correctly on all supported browsers. |
| Actual Result | To be filled during execution. |
| Status | Not Executed |

**Total Cross-Browser Test Cases: 6**

---

## 7. Test Case Summary

| Section | Number of Test Cases |
|---|---:|
| Login | 6 |
| Products | 7 |
| Shopping Cart | 6 |
| Checkout | 7 |
| API | 9 |
| Cross-Browser | 6 |
| **Total** | **41** |

**Document Version: 1.1**

**Project: QA_Training**