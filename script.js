// Data Proyek
const projects = [
  {
    title: "Dashboard Analitik SaaS",
    category: "web",
    label: "Web App",
    desc: "Aplikasi web real-time untuk memantau metrik penjualan dan performa tim dengan transisi yang ringan dan responsif."
  },
  {
    title: "Redesign E-Commerce Lokal",
    category: "design",
    label: "UI/UX",
    desc: "Merancang ulang alur checkout sehingga lebih ringkas, meningkatkan kenyamanan pengguna mobile secara signifikan."
  },
  {
    title: "Identitas Visual Kopi Nusantara",
    category: "branding",
    label: "Branding",
    desc: "Pembuatan logo, palet warna, dan panduan gaya visual yang hangat dan modern untuk jaringan kedai kopi."
  },
  {
    title: "Landing Page Event Teknologi",
    category: "web",
    label: "Web App",
    desc: "Halaman promosi konferensi tahunan dengan animasi halus, jadwal interaktif, dan pendaftaran cepat."
  },
  {
    title: "Aplikasi Catatan Keuangan",
    category: "design",
    label: "UI/UX",
    desc: "Desain antarmuka minimalis untuk membantu pengguna mencatat pemasukan dan pengeluaran harian tanpa ribet."
  },
  {
    title: "Rebranding Studio Arsitektur",
    category: "branding",
    label: "Branding",
    desc: "Transformasi identitas visual menjadi lebih elegan dan profesional untuk menjangkau klien properti premium."
  }
];

// Data Testimoni
const testimonials = [
  {
    quote: "Website baru kami terasa jauh lebih cepat dan tampilannya sangat profesional. Tim KaryaVisual komunikatif dari awal sampai akhir.",
    name: "Andi Pratama",
    role: "Founder, RuangKarya"
  },
  {
    quote: "Hasil desain UI/UX-nya langsung memudahkan pelanggan kami saat melakukan pemesanan lewat HP. Sangat direkomendasikan!",
    name: "Siti Rahma",
    role: "Product Lead, BelanjaLokal"
  },
  {
    quote: "Identitas visual yang dibuat benar-benar mencerminkan karakter brand kami. Sederhana tapi langsung mudah diingat.",
    name: "Bima Saputra",
    role: "Creative Director, KopiNusa"
  }
];

// --- 1. Dark / Light Mode ---
const themeToggle = document.getElementById("themeToggle");
const htmlEl = document.documentElement;

themeToggle.addEventListener("click", () => {
  const isDark = htmlEl.getAttribute("data-theme") === "dark";
  const nextTheme = isDark ? "light" : "dark";
  htmlEl.setAttribute("data-theme", nextTheme);
  themeToggle.textContent = nextTheme === "dark" ? "☀️" : "🌙";
});

// --- 2. Menu Mobile ---
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// --- 3. Render & Filter Proyek ---
const projectGrid = document.getElementById("projectGrid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderProjects(filter = "all") {
  const filtered = filter === "all"
    ? projects
    : projects.filter((p) => p.category === filter);

  projectGrid.innerHTML = filtered
    .map(
      (project, index) => `
      <article class="card project-card" data-index="${index}" data-filter="${filter}">
        <span class="category-label">${project.label}</span>
        <h3>${project.title}</h3>
        <p>${project.desc}</p>
      </article>
    `
    )
    .join("");

  projectGrid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      const idx = Number(card.dataset.index);
      openModal(filtered[idx]);
    });
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

renderProjects();

// --- 4. Modal Detail Proyek ---
const modal = document.getElementById("projectModal");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeModalBtn = document.getElementById("closeModal");

function openModal(project) {
  modalCategory.textContent = project.label;
  modalTitle.textContent = project.title;
  modalDesc.textContent = project.desc;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

closeModalBtn.addEventListener("click", closeModal);
modal.querySelector(".modal-backdrop").addEventListener("click", closeModal);

// --- 5. Slider Testimoni ---
let currentTesti = 0;
const testiQuote = document.getElementById("testiQuote");
const testiName = document.getElementById("testiName");
const testiRole = document.getElementById("testiRole");

function showTestimonial(index) {
  const item = testimonials[index];
  testiQuote.textContent = `"${item.quote}"`;
  testiName.textContent = item.name;
  testiRole.textContent = item.role;
}

document.getElementById("prevTesti").addEventListener("click", () => {
  currentTesti = (currentTesti - 1 + testimonials.length) % testimonials.length;
  showTestimonial(currentTesti);
});

document.getElementById("nextTesti").addEventListener("click", () => {
  currentTesti = (currentTesti + 1) % testimonials.length;
  showTestimonial(currentTesti);
});

showTestimonial(currentTesti);

// --- 6. Validasi Formulir & Toast ---
const contactForm = document.getElementById("contactForm");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let isValid = true;

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const msgInput = document.getElementById("message");

  // Reset pesan error
  contactForm.querySelectorAll(".error-msg").forEach((el) => (el.textContent = ""));

  if (nameInput.value.trim().length < 2) {
    nameInput.nextElementSibling.textContent = "Nama minimal 2 karakter.";
    isValid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailInput.value.trim())) {
    emailInput.nextElementSibling.textContent = "Masukkan alamat email yang valid.";
    isValid = false;
  }

  if (msgInput.value.trim().length < 10) {
    msgInput.nextElementSibling.textContent = "Pesan minimal 10 karakter.";
    isValid = false;
  }

  if (isValid) {
    showToast("Pesan berhasil dikirim! Terima kasih.");
    contactForm.reset();
  }
});

// --- 7. Tombol Kembali ke Atas ---
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 350) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});