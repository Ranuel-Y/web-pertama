document.addEventListener("DOMContentLoaded", function () {
    const wrapper = document.querySelector(".content-wrapper");

    // Tombol tambah
    const addBtn = document.createElement("button");
    addBtn.textContent = "Tambah Box";
    addBtn.style.marginTop = "10px";

    document.querySelector(".container").appendChild(addBtn);

    // Tambah box baru
    addBtn.addEventListener("click", function () {
        createBox("Tulis sesuatu...");
    });

    // Fungsi buat box
    function createBox(text) {
        const box = document.createElement("div");
        box.className = "content-box";

        // Area teks (bisa ditulis)
        const content = document.createElement("div");
        content.contentEditable = true;
        content.textContent = text;
        content.style.marginBottom = "10px";

        // Tombol delete
        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.style.backgroundColor = "red";
        delBtn.style.color = "white";
        delBtn.style.border = "none";
        delBtn.style.padding = "5px";
        delBtn.style.cursor = "pointer";

        delBtn.addEventListener("click", function () {
            box.remove();
        });

        box.appendChild(content);
        box.appendChild(delBtn);

        wrapper.appendChild(box);
    }

    // Ubah box awal jadi editable + ada delete
    const oldBoxes = document.querySelectorAll(".content-box");
    oldBoxes.forEach(box => {
        const text = box.textContent;
        box.innerHTML = "";
        createBox(text);
        box.remove(); // hapus versi lama
    });
});