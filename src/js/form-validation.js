document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const successMessage = document.getElementById("successMessage");
  
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
  
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;
  
      if (name.value.trim() === "") {
        showError(nameError, "Lūdzu, ievadi vārdu!");
        isValid = false;
      } else hideError(nameError);
  

      const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
      if (email.value.trim() === "") {
        showError(emailError, "E-pasta lauks ir obligāts!");
        isValid = false;
      } else if (!emailRegex.test(email.value.trim())) {
        showError(emailError, "Ievadi derīgu e-pastu!");
        isValid = false;
      } else hideError(emailError);
  

      if (message.value.trim() === "") {
        showError(messageError, "Lūdzu, ieraksti ziņojumu!");
        isValid = false;
      } else hideError(messageError);
  

      if (isValid) {
        successMessage.style.display = "block";
        successMessage.textContent = "Forma veiksmīgi iesniegta!";
        form.reset();
  
        setTimeout(() => {
          successMessage.style.display = "none";
        }, 3000);
      }
    });
  
    function showError(element, text) {
      element.textContent = text;
      element.style.display = "block";
    }
  
    function hideError(element) {
      element.style.display = "none";
    }
  });
  