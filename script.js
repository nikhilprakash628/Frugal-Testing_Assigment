const form = document.getElementById("registrationForm");
const submitBtn = document.getElementById("submitBtn");
const errorBox = document.getElementById("formError");
const successMsg = document.getElementById("successMsg");

const countrySelect = document.getElementById("country");
const stateSelect = document.getElementById("state");
const citySelect = document.getElementById("city");

const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const strengthMsg = document.getElementById("strengthMsg");

const locationData = {
    India: {
        Bihar: ["Patna", "Gaya"],
        Karnataka: ["Bangalore", "Mysore"]
    },
    USA: {
        Texas: ["Dallas", "Austin"],
        California: ["Los Angeles", "San Francisco"]
    }
};

countrySelect.addEventListener("change", () => {
    stateSelect.innerHTML = "<option value=''>Select State</option>";
    citySelect.innerHTML = "<option value=''>Select City</option>";

    if (locationData[countrySelect.value]) {
        Object.keys(locationData[countrySelect.value]).forEach(state => {
            let option = document.createElement("option");
            option.value = state;
            option.textContent = state;
            stateSelect.appendChild(option);
        });
    }
    validateForm();
});

stateSelect.addEventListener("change", () => {
    citySelect.innerHTML = "<option value=''>Select City</option>";
    let cities = locationData[countrySelect.value][stateSelect.value];
    cities.forEach(city => {
        let option = document.createElement("option");
        option.value = city;
        option.textContent = city;
        citySelect.appendChild(option);
    });
    validateForm();
});
password.addEventListener("input", () => {
    let val = password.value;
    if (val.length < 6) {
        strengthMsg.textContent = "Weak Password";
        strengthMsg.style.color = "red";
    } else if (val.match(/[A-Z]/) && val.match(/[0-9]/)) {
        strengthMsg.textContent = "Strong Password";
        strengthMsg.style.color = "green";
    } else {
        strengthMsg.textContent = "Medium Password";
        strengthMsg.style.color = "orange";
    }
    validateForm();
});
function validateForm() {
    let valid = true;
    errorBox.textContent = "";

    document.querySelectorAll("input, select").forEach(field => {
        field.classList.remove("error");
    });

    if (!firstName.value) markError(firstName);
    if (!lastName.value) markError(lastName);
    if (!email.value || email.value.includes("tempmail")) markError(email);
    if (!phone.value) markError(phone);
    if (!document.querySelector('input[name="gender"]:checked')) valid = false;
    if (!countrySelect.value) markError(countrySelect);
    if (!stateSelect.value) markError(stateSelect);
    if (!citySelect.value) markError(citySelect);
    if (!password.value || password.value !== confirmPassword.value) {
        markError(password);
        markError(confirmPassword);
    }
    if (!terms.checked) valid = false;

    submitBtn.disabled = !valid;
}

function markError(field) {
    field.classList.add("error");
}

form.addEventListener("input", validateForm);

form.addEventListener("submit", function (e) {
    e.preventDefault();
    successMsg.textContent = "Registration Successful! Your profile has been submitted successfully.";
    form.reset();
    submitBtn.disabled = true;
    strengthMsg.textContent = "";
});
