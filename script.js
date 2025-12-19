var customTip='';
var isCustom = false;
function toggleCustomInput(selectElement) {
        var customInput = document.getElementById("customBrowserInput");
        // If the "customInput" option is selected, show the input field
        if (selectElement.value === "customInput") {
            document.getElementById("custom").style.display = "none";
            customInput.style.display = "block";
            customInput.value = "";
            //customInput.disabled = false; // Enable the input for user entry
            customInput.focus(); // Set focus to the new input field
            isCustom = true;
            document.querySelector('.hasValue')?.classList.remove('hasValue');
            //console.log("this is working     ");
            //customTip= customInput.value;
            //console.log("also working     " + customTip);
            //selectElement.disabled = true; // Optionally, disable the select box
           // selectElement.style.display = "none"; // Optionally, hide the select box
        } else {
            // Otherwise, hide and disable the input field
            customTip = selectElement.value;
           // console.log("pressed a button     " + customTip);
            isCustom = false;
            document.getElementById("customBrowserInput").style.display ="none";
            document.getElementById("custom").style.display = "block";
            submitFormAutomatically();
        }
        } 

       

// Get the form element
const myform = document.getElementById('inputForm');

// Get all required input fields within the form
// Use querySelectorAll to find elements with the 'required' attribute
const requiredInputs = myform.querySelectorAll('[required]');

// Function to check if all required fields are filled
function areAllFieldsFilled() {
    // Iterate over all required inputs
    for (const input of requiredInputs) {
        // If any input's value is empty, return false
        if (!input.value.trim()) {
            return false;  
        }
    }
    // If the loop finishes without returning false, all fields are filled
    return true;
}



// Function to submit the form programmatically
function submitFormAutomatically() {
    if (areAllFieldsFilled()) {

        

        var amount = Number(document.getElementById("billAmount").value);
        
        var tip = Number(customTip);

        var people = Number(document.getElementById("people").value);
        if(people == "0")
        {
            document.getElementById("notZero").style.display = "block";
            document.getElementById("people").style.outlineColor = "hsl(0, 100%, 50%)";
        }
        else{
            document.getElementById("notZero").style.display = "none";
            document.getElementById("people").style.outlineColor ="hsl(172, 67%, 45%)";
        }
         if(isCustom)
        {
            customTip = document.getElementById("customBrowserInput").value;
            tip = Number(customTip);
        }else{
            tip = Number(customTip);
        }
        //console.log("tip is " + tip);
        var tipAmount = ((amount * tip) / 100);
        var tipPerPerson = (tipAmount / people).toFixed(2);
       // console.log(amount + tipAmount );
        var totalPerPerson = ((Number(amount) + Number(tipAmount)) / people).toFixed(2);

        
        document.getElementById('exactTip').innerHTML = "$" + tipPerPerson;
        document.getElementById('exactTotal').innerHTML = "$" + totalPerPerson;
    }
}



// Add an event listener to the form itself, listening for the 'input' event
// The 'input' event fires whenever the value of an input element changes (e.g., typing)

function handleForm(event) { event.preventDefault(); } 
myform.addEventListener('submit', handleForm);
myform.addEventListener('input', submitFormAutomatically);


function resetFunction(){
    document.getElementById('inputForm').reset();
    document.getElementById('exactTip').innerHTML = "$0.00";
    document.getElementById('exactTotal').innerHTML = "$0.00";
    document.getElementById("customBrowserInput").style.display ="none";
    document.getElementById("custom").style.display = "block";
    document.getElementById("notZero").style.display = "none";
    document.querySelector('.hasValue')?.classList.remove('hasValue');

}
const inputElementList = document.querySelectorAll('.tip');

inputElementList.forEach(btnEL =>{
btnEL.addEventListener('click', () => {
  // Check if the input field has any text content
  document.querySelector('.hasValue')?.classList.remove('hasValue');
  btnEL.classList.add('hasValue');
   });
});