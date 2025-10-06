const submitBtn = document.querySelector("button");
const successMessage = document.querySelector(".success");
const errorMessage = document.querySelectorAll("small");
const nameDiv = document.querySelectorAll(".name-div");
const emailDiv = document.querySelector(".email-div");
const form = document.querySelector("form");
const textAreaDiv = document.querySelector(".textarea-div");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Form submitted!");
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const emailName = document.getElementById("email").value.trim();
  const textArea = document.getElementById("message").value.trim();
  const queryBtn = document.querySelectorAll("#query");
  const consentBox = document.getElementById("checkbox").checked;

  let isvalid = true;
  // First Name validation
  if (firstName === "") {
    isvalid = false;
    errorMessage[0].textContent = "This field is required";
    nameDiv[0].classList.add("error");
  } else {
    errorMessage[0].textContent = "";
    nameDiv[0].classList.remove("error");
  }

  // Last Name validation
  if (lastName === "") {
    isvalid = false;
    errorMessage[1].textContent = "This field is required";
    nameDiv[1].classList.add("error");
  } else {
    errorMessage[1].textContent = "";
    nameDiv[1].classList.remove("error");
  }

  // email validation
  if (!isValidEmail(emailName)) {
    isvalid = false;
    errorMessage[2].textContent = "Please enter a valid email address";
    emailDiv.classList.add("error");
  } else {
    emailDiv.classList.remove("error");
    errorMessage[2].textContent = "";
  }

  // Query validation
  let selected = false;

  for (let radio of queryBtn) {
    if (radio.checked) {
      selected = true;
      break;
    }
  }
  if (!selected) {
    errorMessage[3].textContent = "Please select a query type";
  } else {
    errorMessage[3].textContent = "";
  }

  // message validation
  if (textArea === "") {
    isvalid = false;

    errorMessage[4].textContent = "This field is required";
    textAreaDiv.classList.add("error");
  } else {
    errorMessage[4].textContent = "";
    textAreaDiv.classList.remove("error");
  }

  //  consent validation
  if (!consentBox) {
    isvalid = false;
    errorMessage[5].textContent =
      "To submit this form, please consent to being contacted";
  } else {
    errorMessage[5].textContent = "";
  }
  // form is valid

  if (isvalid) {
    successMessage.classList.add("active");

    form.reset();
  }
});

function isValidEmail(email) {
  const emailRegex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  return emailRegex.test(email);
}

console.log(successMessage);
