let consoleForm = document.getElementById("consoleForm");
let requestUrl = document.getElementById("requestUrl");
let requestUrlErrMsg = document.getElementById("requestUrlErrMsg");
let requestBody = document.getElementById("requestBody");
let requestMethod = document.getElementById("requestMethod");
let responseStatus = document.getElementById("responseStatus");
let responseBody = document.getElementById("responseBody");


let reqMethod = "POST";
let httpRequest = null;
let url = null;

function getResponse(event) {
    url = requestUrl.value;
    reqMethod = requestMethod.value;
    httpRequest = requestBody.value;

    let options = {
        method: reqMethod,
        headers: {
            "Content-type": "application/json",
            Accept: "application/json",
            Authorization: "Bearer 88d52bbcb1d08c8abc4749b31118796c1f44c633b20b9ba4c4bfb18e01d1b3f0"
        },
        body: httpRequest
    };
    fetch(url, options)
        .then(function(response) {
            return response.json();
        })
        .then(function(jsonData) {
            responseStatus.value = jsonData.code;

            responseBody.textContent = JSON.stringify(jsonData);
        });
}
requestMethod.addEventListener("change", getResponse);

consoleForm.addEventListener("submit", function(event) {
    event.preventDefault();
    if (url === "") {
        requestUrlErrMsg.textContent = "Required*";
        requestUrlErrMsg.style.color = "red";
    } else {
        requestUrlErrMsg.textContent = "";
        getResponse();
    }
});
