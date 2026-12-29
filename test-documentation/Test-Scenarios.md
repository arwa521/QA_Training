# Test Scenarios – QA_Training Project

## 1. Login Testing

| Scenario ID | Test Scenario | Expected Result |
|---|---|---|
| TS-LOGIN-001 | Verify login with valid credentials | User should access the products page. |
| TS-LOGIN-002 | Verify login with invalid credentials | An appropriate error message should appear. |
| TS-LOGIN-003 | Verify login with a locked user account | Login should be rejected with an appropriate error message. |
| TS-LOGIN-004 | Verify login with empty username | Username required validation should be displayed. |
| TS-LOGIN-005 | Verify login with empty password | Password required validation should be displayed. |
| TS-LOGIN-006 | Verify login with both fields empty | Username required validation should be displayed. |

## 2. Products Testing

| Scenario ID | Test Scenario | Expected Result |
|---|---|---|
| TS-PROD-001 | Verify products page is displayed | Products page should appear correctly. |
| TS-PROD-002 | Verify all products are displayed | All available products should be visible. |
| TS-PROD-003 | Verify product details | Product name, image, and price should be displayed correctly. |
| TS-PROD-004 | Verify adding a product to the cart | Selected product should be added to the cart. |
| TS-PROD-005 | Verify removing a product from the cart | Selected product should be removed. |
| TS-PROD-006 | Verify product sorting functionality | Products should be sorted according to the selected option. |
| TS-PROD-007 | Verify cart badge after adding a product | Cart badge should display the correct item count. |

## 3. Shopping Cart Testing

| Scenario ID | Test Scenario | Expected Result |
|---|---|---|
| TS-CART-001 | Verify cart page is displayed | Shopping cart page should appear correctly. |
| TS-CART-002 | Verify added products appear in the cart | Selected products should appear in the cart. |
| TS-CART-003 | Verify removing products from the cart | Removed products should no longer appear. |
| TS-CART-004 | Verify empty shopping cart | Cart should display no products. |
| TS-CART-005 | Verify cart item quantity | The displayed quantity should match the selected products. |
| TS-CART-006 | Verify product price in the cart | Product price should match the price displayed on the products page. |

## 4. Checkout Testing

| Scenario ID | Test Scenario | Expected Result |
|---|---|---|
| TS-CHECKOUT-001 | Verify checkout with valid customer information | User should proceed to the order overview page. |
| TS-CHECKOUT-002 | Verify checkout with missing first name | Validation error should appear. |
| TS-CHECKOUT-003 | Verify checkout with missing last name | Validation error should appear. |
| TS-CHECKOUT-004 | Verify checkout with missing postal code | Validation error should appear. |
| TS-CHECKOUT-005 | Verify completing an order successfully | Order confirmation message should appear. |
| TS-CHECKOUT-006 | Verify canceling the checkout process | User should return to the expected previous page. |
| TS-CHECKOUT-007 | Verify order total calculation | Item total, tax, and final total should be calculated correctly. |

## 5. API Testing

| Scenario ID | Test Scenario | Expected Result |
|---|---|---|
| TS-API-001 | Verify GET request for retrieving users | API should return users data successfully. |
| TS-API-002 | Verify GET request for retrieving a specific user | API should return the requested user data. |
| TS-API-003 | Verify POST request for creating a user | API should return a successful creation response. |
| TS-API-004 | Verify PUT request for updating a user | API should return the expected update response. |
| TS-API-005 | Verify DELETE request for deleting a user | API should return the expected successful response. |
| TS-API-006 | Verify API response status codes | API should return the expected HTTP status codes. |
| TS-API-007 | Verify API response body structure | Response should contain the expected fields and data types. |
| TS-API-008 | Verify API request with missing required data | API should return the expected validation error. |
| TS-API-009 | Verify API request with invalid data | API should handle invalid input appropriately. |

## 6. Cross-Browser Testing

| Scenario ID | Test Scenario | Expected Result |
|---|---|---|
| TS-CROSS-001 | Verify login functionality on Chromium | Login should work correctly on Chromium. |
| TS-CROSS-002 | Verify login functionality on Firefox | Login should work correctly on Firefox. |
| TS-CROSS-003 | Verify login functionality on WebKit | Login should work correctly on WebKit. |
| TS-CROSS-004 | Verify products functionality across supported browsers | Products should be displayed and interactions should work correctly. |
| TS-CROSS-005 | Verify cart functionality across supported browsers | Cart operations should work correctly. |
| TS-CROSS-006 | Verify checkout functionality across supported browsers | Checkout should work correctly. |

---

**Total Test Scenarios: 40**