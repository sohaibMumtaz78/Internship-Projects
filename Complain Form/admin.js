const ADMIN_PASSWORD = "admin123";
// Fresh data hamesha loadComplaints ke andar fetch karein taake update rahe
let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

const loginBtn = document.getElementById("loginBtn");
loginBtn.addEventListener("click", checkAdmin);

function checkAdmin() {
  let pass = document.getElementById("adminPassword").value;
  if (pass === ADMIN_PASSWORD) {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("adminPanel").style.display = "block";
    loadComplaints();
  } else {
    alert("Wrong Password");
  }
}

function loadComplaints() {
  let list = document.getElementById("adminComplaintList");
  list.innerHTML = "";
  // Re-fetch from localStorage to get latest updates
  complaints = JSON.parse(localStorage.getItem("complaints")) || [];

  complaints.forEach((c, index) => {
    let li = document.createElement("li");
    li.style.borderBottom = "1px solid #ccc";
    li.style.padding = "10px";

    li.innerHTML = `
            <div>
                <strong>User:</strong> ${c.name} (${c.email}) <br>
                <strong>Complaint:</strong> ${c.text} <br>
                <strong>Status:</strong> <b style="color:${
                  c.status === "Pending" ? "orange" : "green"
                }">${c.status}</b> <br>
                <strong>Reply:</strong> <span style="color: blue;">${
                  c.reply || "No reply yet"
                }</span>
            </div>
            <div style="margin-top: 10px;">
                ${
                  c.status === "Pending"
                    ? `<button onclick="resolve(${index})">Resolve</button>`
                    : ""
                }
                
                <button onclick="deleteComplaint(${index})" style="background-color: red; color: white;">Delete</button>
                
                <div style="margin-top: 5px;">
                    <input type="text" id="replyText${index}" placeholder="Type reply...">
                    <button onclick="sendReply(${index})">Send Reply</button>
                </div>
            </div>
        `;
    list.appendChild(li);
  });
}

// --- Status Resolve Function ---
function resolve(index) {
  complaints[index].status = "Resolved";
  saveAndRefresh();
}

// --- Delete Function ---
function deleteComplaint(index) {
  if (confirm("Are you sure you want to delete this?")) {
    complaints.splice(index, 1); // Array se item remove karna
    saveAndRefresh();
  }
}

function sendReply(index) {
  let replyInput = document.getElementById(`replyText${index}`);
  let replyText = replyInput.value.trim();

  if (replyText === "") {
    alert("Please enter a reply");
    return;
  }

  // 1. Fresh data uthao taake array index sahi ho
  let allComplaints = JSON.parse(localStorage.getItem("complaints")) || [];

  // 2. Reply set karo
  allComplaints[index].reply = replyText;

  // 3. Wapis LocalStorage mein save karo
  localStorage.setItem("complaints", JSON.stringify(allComplaints));

  // 4. Input clear karo
  replyInput.value = "";

  // 5. UI Refresh karo (taki admin ko foran nazar aaye)
  loadComplaints();
  alert("Reply Sent!");
}
// Helper function to save and update UI
function saveAndRefresh() {
  localStorage.setItem("complaints", JSON.stringify(complaints));
  loadComplaints();
}
