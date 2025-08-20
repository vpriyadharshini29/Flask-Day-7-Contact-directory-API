const API_URL = "/api/contacts";

document.addEventListener("DOMContentLoaded", () => {
  const contactTableBody = document.querySelector("#contactTable tbody");
  const contactForm = document.querySelector("#contactForm");

  // Load contacts
  async function loadContacts() {
    const res = await fetch(API_URL);
    const contacts = await res.json();
    contactTableBody.innerHTML = "";
    contacts.forEach(c => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${c.id}</td>
        <td>${c.name}</td>
        <td>${c.phone}</td>
        <td>${c.email}</td>
        <td class="text-end">
          <button class="btn btn-sm btn-warning me-2" onclick="editContact(${c.id}, '${c.name}', '${c.phone}', '${c.email}')">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteContact(${c.id})">Delete</button>
        </td>
      `;
      contactTableBody.appendChild(row);
    });
  }

  // Add new contact
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.querySelector("#name").value;
    const phone = document.querySelector("#phone").value;
    const email = document.querySelector("#email").value;

    await fetch(API_URL, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ name, phone, email })
    });

    contactForm.reset();
    loadContacts();
  });

  // Delete contact
  window.deleteContact = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    loadContacts();
  };

  // Edit contact (prefill form)
  window.editContact = (id, name, phone, email) => {
    document.querySelector("#name").value = name;
    document.querySelector("#phone").value = phone;
    document.querySelector("#email").value = email;

    contactForm.onsubmit = async (e) => {
      e.preventDefault();
      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          name: document.querySelector("#name").value,
          phone: document.querySelector("#phone").value,
          email: document.querySelector("#email").value
        })
      });
      contactForm.reset();
      contactForm.onsubmit = addHandler; // reset to normal add
      loadContacts();
    };
  };

  // Store default handler for reuse
  const addHandler = contactForm.onsubmit;

  loadContacts();
});
