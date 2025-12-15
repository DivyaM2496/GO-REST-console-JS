# 🌐 API Request Console App

## 📌 Overview

The **API Request Console App** is a web-based tool that allows users to send HTTP requests and view responses directly from the browser. It helps in testing APIs by providing a form to input the request URL, request body, and HTTP method (GET, POST, etc.).

This project practices **fetch API**, **DOM manipulation**, **form handling**, and **basic error validation** in JavaScript.

---

## 🧩 Features

* Enter API URL and request method (GET, POST, etc.)
* Input request body for POST or PUT requests
* Fetch response using `fetch` API
* Display response status code and JSON response body
* Form validation for empty URL input

---

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript (Fetch API)

---

## ⚙️ How It Works

1. User fills out the API form with URL, HTTP method, and request body.
2. On form submission, the input URL is validated:

   * If empty, display "Required*" error message
3. Fetch request is sent using `fetch` with options including method, headers, and body.
4. JSON response is parsed and displayed in the response fields.

---

## 📂 Project Structure

```
api-request-console-app/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## 🧪 JavaScript Logic

```js
consoleForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (requestUrl.value === "") {
        requestUrlErrMsg.textContent = "Required*";
        requestUrlErrMsg.style.color = "red";
    } else {
        requestUrlErrMsg.textContent = "";
        getResponse();
    }
});

function getResponse() {
    let url = requestUrl.value;
    let reqMethod = requestMethod.value;
    let httpRequest = requestBody.value;

    let options = {
        method: reqMethod,
        headers: {
            "Content-type": "application/json",
            Accept: "application/json",
            Authorization: "Bearer YOUR_API_KEY_HERE"
        },
        body: httpRequest
    };

    fetch(url, options)
        .then(response => response.json())
        .then(jsonData => {
            responseStatus.value = jsonData.code;
            responseBody.textContent = JSON.stringify(jsonData);
        });
}

requestMethod.addEventListener("change", getResponse);
```

---

## 📚 Concepts Covered

* Event handling (`submit`, `change`)
* Fetch API for making HTTP requests
* Dynamic form validation
* DOM manipulation to display responses
* Handling JSON data

---

## 🚀 Future Improvements

* Add support for more HTTP methods (PUT, DELETE, PATCH)
* Show error messages for failed requests
* Add loading spinner during API calls
* Allow saving frequently used API requests
* Syntax highlighting for JSON response display

---

## 👩‍💻 Author

Created as a practice project to strengthen **API testing skills**, **JavaScript fetch API**, and **form handling**.

---

⭐ If you find this project use
