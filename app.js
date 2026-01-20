const api = "https://api.adviceslip.com/advice"


const fetchAdviceBtn = document.querySelector(".btn");
const adviceContainer = document.querySelector(".advContainer");
const loadingSpinner = document.querySelector(".loadinghidden");
const errorMessage = document.querySelector(".errorhidden");

fetchAdviceBtn.addEventListener("click", getAdvice);

//async function
async function getAdvice() {
    errorMessage.textContent = " "
    errorMessage.classList.add("hidden");
    loadingSpinner.classList.remove("hidden");

    try {
        // Fetch request
        const response = await fetch(api);

        // Convert response to JSON
        const data = await response.json();

        // Check if the response is successful
        if (!response.ok) {
            throw new Error("Something went wrong, please check your network and try again later");
        }

        const adviceElement = `<p>${data.slip.advice}</p>`;
        adviceContainer.innerHTML = adviceElement;
    }
    
    catch (error) {
        errorMessage.textContent = error.message;
        errorMessage.classList.remove("hidden");
    }
    finally {
        loadingSpinner.classList.add("hidden");
    }
}


