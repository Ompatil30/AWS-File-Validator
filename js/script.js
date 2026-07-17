// ==========================================
// AWS File Validator
// ==========================================

const API_URL = "https://spgxvm7g5h.execute-api.ap-south-1.amazonaws.com/upload";

const fileInput = document.getElementById("fileInput");
const uploadArea = document.getElementById("uploadArea");
const selectedFile = document.getElementById("selectedFile");
const uploadBtn = document.getElementById("uploadBtn");
const loader = document.getElementById("loader");
const result = document.getElementById("result");

// ==========================================
// File Selection
// ==========================================

fileInput.addEventListener("change", () => {

    if (fileInput.files.length > 0) {

        const file = fileInput.files[0];

        let icon = "📄";

        if (file.name.toLowerCase().endsWith(".pdf")) {
            icon = "📕";
        }

        if (file.name.toLowerCase().endsWith(".txt")) {
            icon = "📄";
        }

        selectedFile.innerHTML = `${icon} ${file.name}`;

    } else {

        selectedFile.innerHTML = "No file selected";

    }

});

// ==========================================
// Drag & Drop
// ==========================================

uploadArea.addEventListener("dragover", (e) => {

    e.preventDefault();

    uploadArea.style.borderColor = "#ffffff";
    uploadArea.style.background = "rgba(255,255,255,.15)";

});

uploadArea.addEventListener("dragleave", () => {

    uploadArea.style.borderColor = "rgba(255,255,255,.35)";
    uploadArea.style.background = "transparent";

});

uploadArea.addEventListener("drop", (e) => {

    e.preventDefault();

    uploadArea.style.borderColor = "rgba(255,255,255,.35)";
    uploadArea.style.background = "transparent";

    fileInput.files = e.dataTransfer.files;

    fileInput.dispatchEvent(new Event("change"));

});

// ==========================================
// Upload Function
// ==========================================

async function uploadFile() {

    result.style.display = "none";

    if (fileInput.files.length === 0) {

        showError(
            "No File Selected",
            "Please choose a PDF or TXT file."
        );

        return;

    }

    const file = fileInput.files[0];

    loader.style.display = "block";

    uploadBtn.disabled = true;

    uploadBtn.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> Uploading...';

    const reader = new FileReader();

    reader.onload = async function () {

        try {

            const base64 = reader.result.split(",")[1];

            const payload = {

                filename: file.name,

                file: base64

            };

            const response = await fetch(API_URL, {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(payload)

            });

            const data = await response.json();

            let body = data;

            if (data.body) {

                body = JSON.parse(data.body);

            }

            loader.style.display = "none";

            uploadBtn.disabled = false;

            uploadBtn.innerHTML =
                '<i class="fa-solid fa-upload"></i> Upload File';

            if (response.ok) {

                showSuccess(body);

                fileInput.value = "";

                selectedFile.innerHTML = "No file selected";

            }

            else {

                showError(

                    body.message || "Upload Failed",

                    body.reason || "Unknown Error"

                );

            }

        }

        catch (error) {

            loader.style.display = "none";

            uploadBtn.disabled = false;

            uploadBtn.innerHTML =
                '<i class="fa-solid fa-upload"></i> Upload File';

            showError(

                "Connection Error",

                error.message

            );

            console.error(error);

        }

    };

    reader.readAsDataURL(file);

}

// ==========================================
// Success Card
// ==========================================

function showSuccess(body) {

    result.style.display = "block";

    result.className = "success";

    result.innerHTML = `

        <h3>✅ ${body.message}</h3>

        <hr>

        <p><strong>Filename</strong></p>

        <p>${body.filename}</p>

        <br>

        <p><strong>Status</strong></p>

        <p>${body.status}</p>

    `;

}

// ==========================================
// Error Card
// ==========================================

function showError(title, message) {

    result.style.display = "block";

    result.className = "error";

    result.innerHTML = `

        <h3>❌ ${title}</h3>

        <hr>

        <p>${message}</p>

    `;

}