// Fakültə və ixtisas siyahısı
const faculties = {
  "İnformasiya Texnologiyaları": [
    "Kompüter mühəndisliyi",
    "İnformasiya təhlükəsizliyi",
    "Proqram mühəndisliyi"
  ],
  "Riyaziyyat və Mexanika": [
    "Tətbiqi riyaziyyat",
    "Mexanika",
    "Riyazi analiz"
  ],
  "İqtisadiyyat": [
    "Maliyyə",
    "Menecment",
    "İqtisadiyyat və idarəetmə"
  ],
  "Humanitar Elmlər": [
    "Filologiya",
    "Psixologiya",
    "Tarix"
  ]
};

// Fakültə selectini doldur
const facultySelect = document.getElementById("faculty");
const specialtySelect = document.getElementById("specialty");

for (const faculty in faculties) {
  const opt = document.createElement("option");
  opt.value = faculty;
  opt.textContent = faculty;
  facultySelect.appendChild(opt);
}

// Fakültə seçiləndə ixtisasları yenilə
facultySelect.addEventListener("change", () => {
  specialtySelect.innerHTML = '<option value="">İxtisas seçin</option>';
  const selected = facultySelect.value;
  if (selected && faculties[selected]) {
    faculties[selected].forEach(spec => {
      const opt = document.createElement("option");
      opt.value = spec;
      opt.textContent = spec;
      specialtySelect.appendChild(opt);
    });
  }
});

// Form göndərilməsi
document.getElementById("ticketForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    fullname: document.getElementById("fullname").value.trim(),
    faculty: document.getElementById("faculty").value,
    specialty: document.getElementById("specialty").value,
    group: document.getElementById("group").value.trim(),
    service: document.getElementById("service").value
  };

  if (!data.fullname || !data.faculty || !data.specialty || !data.service) {
    alert("Zəhmət olmasa bütün xanaları doldurun!");
    return;
  }

  try {
    const res = await fetch("/api/take-ticket", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const json = await res.json();
    if (json.ok) {
      document.getElementById("ticketId").textContent = json.ticket.id;
      document.getElementById("ticketName").textContent = json.ticket.fullname;
      document.getElementById("ticketService").textContent = json.ticket.service;
      document.getElementById("ticketQR").src = json.ticket.qr;
      document.getElementById("result").classList.remove("hidden");
      e.target.reset();
    } else {
      alert(json.message || "Xəta baş verdi.");
    }
  } catch (err) {
    console.error(err);
    alert("Serverə qoşulmaq mümkün olmadı.");
  }
});