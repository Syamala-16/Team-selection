const teams = {
  csk: [
    "MS Dhoni", "Ruturaj Gaikwad", "Shivam Dube", "Matheesh Pathirana",
    "Rachin Ravindra", "Urvil Patel", "Ayush Mhatre", "Rahul Tripathi",
    "Shaik Rasheed", "Sam Curran", "Noor Ahmad", "Shreyas Gopal", "Ravindra Jadeja"
  ],
  rcb: [
    "Virat Kohli", "Rajat Patidar", "Yash Dayal", "Liam Livingstone",
    "Jitesh Sharma", "Josh Hazlewood", "Bhuvneshwar Kumar", "Tim David",
    "Mayank Agarwal", "Lungi Ngidi", "Suyash Sharma", "Krunal Pandya", "Rasikh Dar"
  ],
  srh: [
    "Abhishek Sharma", "Harsh Dubey", "Aiden Markram", "Nitish Kumar Reddy",
    "Ishan Kishan", "Pat Cummins", "Harshal Patel", "Kamindu Mendis",
    "Travis Head", "Heinrich Klaasen", "Aniket Verma", "Jaydev Unadkat", "Adam Zampa"
  ],
  kkr: [
    "Ajinkya Rahane", "Angkrish Raghuvanshi", "Manish Pandey", "Varun Chakravarthy",
    "Rinku Singh", "Andre Russell", "Ankul Roy", "Moeen Ali", "Sunil Narine",
    "Venkatesh Iyer", "Quinton de Kock", "Harshit Rana", "Ramandeep Singh"
  ]
};

let selectedTeam = "";
let selectedPlayers = [];

const pages = {
  page1: document.getElementById("page1"),
  page2: document.getElementById("page2"),
  page3: document.getElementById("page3"),
  page4: document.getElementById("page4")
};

// Team logo URLs for watermark background
const teamLogos = {
  csk: "https://i.pinimg.com/736x/fa/96/84/fa968407065b61b0ea135035cfa38c34.jpg",
  rcb: "https://img-cdn.publive.online/fit-in/640x430/filters:format(webp)/afaqs/media/media_files/2025/11/06/rcb-2025-11-06-01-45-08.png",
  srh: "https://upload.wikimedia.org/wikipedia/en/5/51/Sunrisers_Hyderabad_Logo.svg",
  kkr: "https://www.kkr.in/static-assets/waf-images/29/5a/53/4-3/article-584-db87d98df38ab90a2bb1f27446b99886.jpg?v=110.09&w=600"
};

// Team selection click event
document.querySelectorAll(".team").forEach(teamDiv => {
  teamDiv.addEventListener("click", () => {
    selectedTeam = teamDiv.dataset.team;
    document.body.className = selectedTeam;
    goToPage("page2");
    loadPlayers(selectedTeam);
  });
});

// Function to switch between pages
function goToPage(pageId) {
  Object.values(pages).forEach(p => p.classList.remove("active"));
  pages[pageId].classList.add("active");
}

// Load players dynamically and set watermark
function loadPlayers(team) {
  const container = document.getElementById("playerContainer");
  const teamTitle = document.getElementById("teamTitle");
  const page2 = document.getElementById("page2");

  //  Set watermark background for the selected team
  page2.style.backgroundImage = `url('${teamLogos[team]}')`;
  page2.style.backgroundSize = "cover";
  page2.style.backgroundRepeat = "no-repeat";
  page2.style.backgroundPosition = "center";
  page2.style.backgroundAttachment = "fixed";
  page2.style.opacity = "0.95";

  //  Update team title
  teamTitle.textContent = `Select 11 Players - ${team.toUpperCase()}`;

  // Clear previous players
  container.innerHTML = "";
  selectedPlayers = [];

  // Add players dynamically
  teams[team].forEach(name => {
    const div = document.createElement("div");
    div.className = "player";
    div.textContent = name;
    div.addEventListener("click", () => togglePlayer(div));
    container.appendChild(div);
  });
}

// Handle player selection logic
function togglePlayer(div) {
  const name = div.textContent;
  if (div.classList.contains("selected")) {
    div.classList.remove("selected");
    selectedPlayers = selectedPlayers.filter(p => p !== name);
  } else {
    if (selectedPlayers.length >= 11) {
      alert("You can only select 11 players!");
      return;
    }
    div.classList.add("selected");
    selectedPlayers.push(name);
  }
}

// Confirm players and go to the selected list page
document.getElementById("confirmPlayers").addEventListener("click", () => {
  if (selectedPlayers.length !== 11) {
    alert("Please select exactly 11 players!");
    return;
  }

  const list = document.getElementById("selectedList");
  list.innerHTML = "";
  selectedPlayers.forEach(p => {
    const li = document.createElement("li");
    li.textContent = p;
    list.appendChild(li);
  });

  goToPage("page3");
});

// Continue to next page
document.getElementById("continueBtn").addEventListener("click", () => {
  goToPage("page4");
});
