const familyForm = document.getElementById("familyForm");

const fatherName = document.getElementById("fatherName");
const fatherPhone = document.getElementById("fatherPhone");
const motherName = document.getElementById("motherName");
const motherPhone = document.getElementById("motherPhone");

const familyList = document.getElementById("familyList");
const submitBtn = document.getElementById("submitBtn");

let familyDetails = JSON.parse(localStorage.getItem("familyDetails")) || [];

let editIndex = null;

function displayFamilyDetails() {
    familyList.innerHTML = "";

    familyDetails.forEach((family, index) => {
        familyList.innerHTML += `
          <div class="bg-white border border-black-200 rounded-2xl shadow-md p-5">
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
              <p><strong class="text-black-">Father Name:</strong> ${family.fatherName}</p>
              <p><strong class="text-black-">Father Phone:</strong> ${family.fatherPhone}</p>
              <p><strong class="text-black-">Mother Name:</strong> ${family.motherName}</p>
              <p><strong class="text-black-">Mother Phone:</strong> ${family.motherPhone}</p>
            </div>

            <div class="flex gap-3 mt-4">
              <button
                onclick="editFamily(${index})"
                class="bg-green-400 hover:bg-green-500 text-white px-5 py-2 rounded-lg font-semibold"
              >
                Edit
              </button>

              <button
                onclick="deleteFamily(${index})"
                class="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-semibold"
              >
                Delete
              </button>
            </div>

          </div>
        `;
    });
}

familyForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const family = {
        fatherName: fatherName.value,
        fatherPhone: fatherPhone.value,
        motherName: motherName.value,
        motherPhone: motherPhone.value,
    };

    if (editIndex === null) {
        familyDetails.push(family);
    } else {
        familyDetails[editIndex] = family;
        editIndex = null;
        submitBtn.textContent = "Add Family Details";
    }

    localStorage.setItem("familyDetails", JSON.stringify(familyDetails));

    familyForm.reset();
    displayFamilyDetails();
});

function editFamily(index) {
    fatherName.value = familyDetails[index].fatherName;
    fatherPhone.value = familyDetails[index].fatherPhone;
    motherName.value = familyDetails[index].motherName;
    motherPhone.value = familyDetails[index].motherPhone;

    editIndex = index;
    submitBtn.textContent = "Update Family Details";
}

function deleteFamily(index) {
    familyDetails.splice(index, 1);

    localStorage.setItem("familyDetails", JSON.stringify(familyDetails));

    displayFamilyDetails();
}

displayFamilyDetails();
