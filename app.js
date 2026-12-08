
// =========================
// 1. DATA MAHASISWA
// =========================

let students = [
    {
        nim: "231001",
        nama: "Andi Pratama",
        jurusan: "Informatika",
        email: "andi@mail.com"
    },
    {
        nim: "231002",
        nama: "Siti Aisyah",
        jurusan: "Sistem Informasi",
        email: "siti@mail.com"
    },
    {
        nim: "231003",
        nama: "Budi Santoso",
        jurusan: "Teknik Komputer",
        email: "budi@mail.com"
    },
    {
        nim: "231004",
        nama: "Nina Marina",
        jurusan: "Manajemen",
        email: "nina@mail.com"
    },
    {
        nim: "231005",
        nama: "Rizky Pratama",
        jurusan: "Informatika",
        email: "rizky@mail.com"
    }
];


// =========================
// 2. MENGAMBIL ELEMENT HTML
// =========================

const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const searchInput = document.getElementById("searchInput");
const cancelBtn = document.getElementById("cancelBtn");
const resetBtn = document.getElementById("resetBtn");
const tableInfo = document.getElementById("tableInfo");
const pagination = document.getElementById("pagination");

let editNim = null;
let currentPage = 1;
const rowsPerPage = 5;


// =========================
// 3. MENAMPILKAN DATA
// =========================

function displayStudents() {

    const keyword = searchInput.value.toLowerCase();

    const filteredStudents = students.filter(student =>
        student.nim.toLowerCase().includes(keyword) ||
        student.nama.toLowerCase().includes(keyword) ||
        student.jurusan.toLowerCase().includes(keyword) ||
        student.email.toLowerCase().includes(keyword)
    );

    const totalPages = Math.max(
        1,
        Math.ceil(filteredStudents.length / rowsPerPage)
    );

    if (currentPage > totalPages) {
        currentPage = totalPages;
    }

    const start = (currentPage - 1) * rowsPerPage;

    const pageStudents = filteredStudents.slice(
        start,
        start + rowsPerPage
    );

    studentTable.innerHTML = "";

    pageStudents.forEach((student, index) => {

        const row = document.createElement("tr");

        const number = start + index + 1;

        row.innerHTML = `
            <td>${number}</td>
            <td>${student.nim}</td>
            <td>${student.nama}</td>
            <td>${student.jurusan}</td>
            <td>${student.email}</td>
            <td>
                <div class="actions">
                    <button class="action edit"
                        data-nim="${student.nim}">
                        ✏️
                    </button>

                    <button class="action delete"
                        data-nim="${student.nim}">
                        🗑️
                    </button>
                </div>
            </td>
        `;

        studentTable.appendChild(row);
    });

    tableInfo.textContent =
        `Menampilkan ${filteredStudents.length === 0 ? 0 : start + 1} - ${start + pageStudents.length} dari ${filteredStudents.length} data`;

    displayPagination(totalPages);
}


// =========================
// 4. PAGINATION
// =========================

function displayPagination(totalPages) {

    pagination.innerHTML = "";

    for (let i = 1; i <= totalPages; i++) {

        const button = document.createElement("button");

        button.textContent = i;

        if (i === currentPage) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            currentPage = i;
            displayStudents();
        });

        pagination.appendChild(button);
    }
}


// =========================
// 5. TAMBAH DAN EDIT DATA
// =========================

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const nim = document.getElementById("nim").value.trim();
    const nama = document.getElementById("nama").value.trim();
    const jurusan = document.getElementById("jurusan").value;
    const email = document.getElementById("email").value.trim();

    if (editNim === null) {

        const duplicate = students.some(
            student => student.nim === nim
        );

        if (duplicate) {
            alert("NIM sudah digunakan!");
            return;
        }

        students.push({
            nim,
            nama,
            jurusan,
            email
        });

        alert("Data mahasiswa berhasil ditambahkan!");

    } else {

        const index = students.findIndex(
            student => student.nim === editNim
        );

        if (index !== -1) {
            students[index] = {
                nim: editNim,
                nama,
                jurusan,
                email
            };
        }

        alert("Data mahasiswa berhasil diperbarui!");

        editNim = null;
    }

    studentForm.reset();
    displayStudents();
});


// =========================
// 6. EDIT DAN DELETE DATA
// =========================

studentTable.addEventListener("click", function(event) {

    const nim = event.target.dataset.nim;

    if (!nim) return;

    if (event.target.classList.contains("edit")) {

        const student = students.find(
            student => student.nim === nim
        );

        if (student) {

            document.getElementById("nim").value = student.nim;
            document.getElementById("nama").value = student.nama;
            document.getElementById("jurusan").value = student.jurusan;
            document.getElementById("email").value = student.email;

            editNim = student.nim;
        }

    }

    if (event.target.classList.contains("delete")) {

        const confirmation = confirm(
            "Yakin ingin menghapus data mahasiswa ini?"
        );

        if (confirmation) {

            students = students.filter(
                student => student.nim !== nim
            );

            if (editNim === nim) {
                editNim = null;
                studentForm.reset();
            }

            displayStudents();
        }
    }
});


// =========================
// 7. SEARCH DATA
// =========================

searchInput.addEventListener("input", function() {
    currentPage = 1;
    displayStudents();
});


// =========================
// 8. RESET DAN BATAL
// =========================

cancelBtn.addEventListener("click", function() {
    studentForm.reset();
    editNim = null;
});

resetBtn.addEventListener("click", function() {
    editNim = null;
});


// =========================
// 9. MENAMPILKAN DATA AWAL
// =========================

displayStudents();
