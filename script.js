const disasterForm = document.getElementById("disasterForm");
const feedbackBox = document.getElementById("feedback");
const newRequestBtn = document.getElementById("newRequestBtn");
const claimRadios = document.querySelectorAll('input[name="claimMethod"]');
const dropoffNoteGroup = document.getElementById("dropoffNoteGroup");
const dropoffNoteInput = document.getElementById("dropoffNote");
const pickupDateInput = document.getElementById("pickupDate");
function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
function toggleDropoffField() {
  const selectedMethod = document.querySelector('input[name="claimMethod"]:checked').value;
  const isDropoff = selectedMethod.includes("Drop-off");
  if (isDropoff) {
    dropoffNoteGroup.classList.remove("hidden");
    dropoffNoteInput.setAttribute("required", "required");
  } else {
    dropoffNoteGroup.classList.add("hidden");
    dropoffNoteInput.removeAttribute("required");
    dropoffNoteInput.value = "";
  }
}
claimRadios.forEach(function (radio) {
  radio.addEventListener("change", toggleDropoffField);
});
disasterForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const residentName = document.getElementById("residentName").value.trim();
  const contactNumber = document.getElementById("contactNumber").value.trim();
  const purokZone = document.getElementById("purokZone").value;
  const householdSize = Number(document.getElementById("householdSize").value);
  const kitType = document.getElementById("kitType").value;
  const kitQuantity = Number(document.getElementById("kitQuantity").value);
  const pickupDate = pickupDateInput.value;
  const claimMethod = document.querySelector('input[name="claimMethod"]:checked').value;
  const dropoffNote = dropoffNoteInput.value.trim();
  const todayISO = getTodayISO();
  if (kitQuantity < 1 || kitQuantity > 2) {
    feedbackBox.className = "feedback-box feedback-error";
    feedbackBox.innerHTML =
      "<strong>Request Limit Exceeded:</strong> Each household can only request 1 to 2 kits so supplies remain available for other residents. Please adjust the quantity and submit again.";
    newRequestBtn.classList.add("hidden");
    return;
  }
  if (pickupDate < todayISO) {
    feedbackBox.className = "feedback-box feedback-error";
    feedbackBox.innerHTML =
      "<strong>Invalid Date Selected:</strong> Please choose today's date or an upcoming date for pickup or drop-off.";
    newRequestBtn.classList.add("hidden");
    return;
  }
  if (claimMethod.includes("Drop-off") && dropoffNote === "") {
    feedbackBox.className = "feedback-box feedback-error";
    feedbackBox.innerHTML =
      "<strong>Drop-off Detail Missing:</strong> Please enter a Senior/PWD ID number or clear landmark so the purok leader can locate your home.";
    newRequestBtn.classList.add("hidden");
    return;
  }
  const refCode = "BDRRMC-" + Math.floor(1000 + Math.random() * 9000);
  const dropoffLine = claimMethod.includes("Drop-off")
    ? `<br><strong>Drop-off Note:</strong> ${dropoffNote}`
    : "";
  feedbackBox.className = "feedback-box feedback-success";
  feedbackBox.innerHTML = `
<strong>Official Supply Request Logged! (${refCode})</strong><br>
<strong>Household Head:</strong> ${residentName} (${contactNumber}) • <strong>Members:</strong> ${householdSize}<br>
<strong>Location:</strong> ${purokZone}<br>
<strong>Supply Reserved:</strong> ${kitQuantity}x ${kitType}<br>
<strong>Schedule &amp; Method:</strong> ${pickupDate} — ${claimMethod}${dropoffLine}
 `;
  newRequestBtn.classList.remove("hidden");
});
newRequestBtn.addEventListener("click", function () {
  disasterForm.reset();
  toggleDropoffField();
  feedbackBox.className = "feedback-box";
  feedbackBox.innerHTML = "";
  newRequestBtn.classList.add("hidden");
  document.getElementById("residentName").focus();
});