// Set the current year in the footer
document.getElementById('year').textContent = new Date().getFullYear();

// Set the last modified date
document.getElementById('lastModified').textContent = document.lastModified;

// Store all members data
let members = [];

// Fetch the members data from JSON file
async function loadMembers() {
  try {
    const response = await fetch('data/members.json');
    members = await response.json();
    displayMembers('grid');
  } catch (error) {
    console.error('Error loading members:', error);
  }
}

// Display members in grid or list view
function displayMembers(viewType) {
  const directory = document.getElementById('directory');
  directory.innerHTML = '';
  
  members.forEach(member => {
    const memberCard = createMemberCard(member);
    directory.appendChild(memberCard);
  });
  
  // Update the display class
  directory.className = viewType === 'grid' ? 'grid-view' : 'list-view';
}

// Create a member card element
function createMemberCard(member) {
  const card = document.createElement('div');
  card.className = 'member-card';
  
  card.innerHTML = `
    <img src="images/${member.image}" alt="${member.name}" />
    <div class="member-info">
      <h3>${member.name}</h3>
      <p><strong>Phone:</strong> ${member.phone}</p>
      <p><strong>Address:</strong> ${member.address}</p>
      <p><a href="${member.website}" target="_blank">Website</a></p>
      <p class="membership-level">Membership: Level ${member.membership}</p>
    </div>
  `;
  
  return card;
}

// Toggle between grid and list view
document.getElementById('gridBtn').addEventListener('click', () => {
  displayMembers('grid');
});

document.getElementById('listBtn').addEventListener('click', () => {
  displayMembers('list');
});

// Load members when page loads
loadMembers();
