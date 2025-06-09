# E-Commerce Web Application

You have been tasked to develop an eCommerce application that allows customers to purchase products online.

## Create Frontend App In React

you need to create a frontend eCommerce application that will consume the backend services provided later in this document. The frontend application should be implemented using React. You need to create the following pages:

1. `Products Page` - This page should display all available products for purchase in either a paginated manner or in an infinite-scroll. Users should be able to filter the products based on various criteria, such as category, price range, etc. Users should also be able to add products to their cart.

2. `Checkout Page` - This page should display the items in the user's cart and allow them to finalize their order. Users should be able to modify their cart before submitting their order. Checkout forms should have proper form validation.

3. `Orders Page` - This page should display a list of all orders placed by the user. Users should be able to view details of each order, including the items purchased and the order total.

## Review Criteria

1. User Experience (filtering the data in an easily accessible form, creating an experience such that a user would like to use this service again once visited)
2. Code Structure, Quality. Follow this [Coding Practices ](https://browserstack.atlassian.net/wiki/spaces/ENG/pages/3850567820/Frontend+-+Coding+Practices).
3. Responsiveness and accuracy of data
4. Error Handling (Pages for no data found, notification prompts for what is happening in the application, etc)

## Technical requirements

- Create app in React 18 and scaffold the project with [Vite](https://vitejs.dev/)
- Use TailwindCSS for styling.
- Use Functional components
- Use [@redux/toolkit](https://redux-toolkit.js.org/) for state management. One can use RTK query if they wish to.
- Optionally one can choose to make the application responsive.
- Do not use MUI or similar fully built component library, However you can use unstyled component library like [Headless UI](https://headlessui.com/)
- Add unit-test cases as well using [Vitest](https://vitest.dev/), [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/). Minimum coverage criteria is of 70% (Make sure you cover few files of each file type e.g. Component, Hooks, API calls, Util functions).
- Please follow Web Content Accessibility Guidelines(WCAG) for components [WCAG](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Understanding_WCAG), [Accessibility](https://developer.mozilla.org/en-US/docs/Learn/Accessibility/What_is_accessibility)
- For analyzing the accessibility problems in your page. Please use chrome extension [BrowserStack Accessibility Toolkit](https://chromewebstore.google.com/detail/browserstack-accessibilit/fmkhjeeeojocenbconhndpiohohajokn?pli=1)

## Backend API Endpoints

Use the backend API endpoints from [fake eCommerce App API Service](https://fake-ecommerce-app-api.onrender.com/docs)

## Wireframes

Here are the wireframes for the pages in the application:

### Products Page

![image](https://user-images.githubusercontent.com/91934150/234762937-85fd3764-1062-4e21-b63f-4e25308267cc.png)

### Product Details Page

![image](https://user-images.githubusercontent.com/91934150/234762994-9a8a0bb7-2726-4609-a607-03c4e0ac4266.png)

### Cart Details

![image](https://user-images.githubusercontent.com/91934150/234763084-4cf05a93-649a-48e5-a17b-cb5d4e61dc4a.png)

### Checkout Page

![image](https://user-images.githubusercontent.com/91934150/234763144-e0f4b8b0-dd93-404f-a837-a139fd711031.png)
![image](https://user-images.githubusercontent.com/91934150/234763190-f08b076a-f9b7-4e4c-8894-97d0326725b4.png)

### My Orders Page

![image](https://user-images.githubusercontent.com/91934150/234763239-de144a28-b5f8-4797-8bc5-1411ff1b34bd.png)

## FAQ

### Is the provided design mandatory to follow exactly?

No, the provided design is just wireframes. You can adjust the design as long as the core functionality is maintained.

### What should I do if I encounter issues with the mock API during the assignment?

The mock API may have inconsistencies like duplicate IDs or image issues. These issues are known and are part of the mock API's limitations. Focus on handling these discrepancies in your frontend code. The APIs provide basic CRUD operations, so you can handle additional logic on the frontend as needed.

Known Issues and Solutions:

- Product Images not loading: **Use dummy public image URLs.**
- Missing details in cart API: **Maintain the cart list on the frontend.**

### Can we use external packages in our assignments?

Yes, you can request to use external packages that are frequently used in our products.

Similar Questions and Answers:

- Can I use react-toastify? - **Yes**
- Can I use react-hook-form for form handling? - **Yes**
- Can I use axios for API calls? - **Yes**
- Can I use “useSWR” for data fetching instead of async_thunk from redux/toolkit? - **No, For onboarding, use redux-toolkit to get familiar with our practices.**

### Is your API failing?

Ensure you are sending `Content-Type` as `application/json` header. If using fetch API, this header is not sent by default.

### Will my assignment be judged on the packages I use?

No, it will be based on the coding practices you follow.
