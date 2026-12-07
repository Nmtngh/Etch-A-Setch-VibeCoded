const container = document.querySelector(".container")
const tombolMulai = document.querySelector("#mulai")
const slider = document.querySelector("#ukuran")
const labelNilai = document.querySelector("#nilai-ukuran")

function gelapkan(kotak) {
    // tingkat kegelapan tiap kotak disimpan di data-gelap (0..1)
    const sekarang = Number(kotak.dataset.gelap) || 0
    const nilai = Math.min(Math.round((sekarang + 0.1) * 10) / 10, 1)

    kotak.dataset.gelap = nilai
    kotak.style.backgroundColor = `rgba(0, 0, 0, ${nilai})`
}

function tambahDiv(sebanyak) {
    // slider bisa mengirim string, jadi ubah ke angka dan validasi dulu
    const n = Number(sebanyak)

    if (!Number.isInteger(n) || n < 1) return
    if (n > 100) {
        alert("Maksimal 100 x 100 ya!")
        return
    }

    container.innerHTML = ""
    container.style.setProperty("--n", n)

    for (let i = 1; i <= n * n; i++) {
        const div = document.createElement("div")
        div.classList.add("newDiv")
        container.appendChild(div)
    }

    const kotakGambar = document.querySelectorAll(".newDiv")

    kotakGambar.forEach(kotak => {
        // mouse & stylus: gambar saat kursor masuk (hover).
        // sentuhan ditangani terpisah lewat pointerdown + pointermove.
        kotak.addEventListener("pointerenter", function (e) {
            if (e.pointerType === "touch") return
            gelapkan(kotak)
        })
    })
}

// --- menggambar dengan sentuhan (drag di layar sentuh) ---
let menggambar = false

function kotakDiTitik(e) {
    const el = document.elementFromPoint(e.clientX, e.clientY)
    return el && el.classList.contains("newDiv") ? el : null
}

container.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "touch") return
    e.preventDefault()
    menggambar = true
    const kotak = kotakDiTitik(e)
    if (kotak) gelapkan(kotak)
})

container.addEventListener("pointermove", function (e) {
    if (!menggambar) return
    e.preventDefault()
    const kotak = kotakDiTitik(e)
    if (kotak) gelapkan(kotak)
})

window.addEventListener("pointerup", function () {
    menggambar = false
})

window.addEventListener("pointercancel", function () {
    menggambar = false
})

// --- kontrol slider ---
function perbaruiLabel() {
    labelNilai.textContent = `${slider.value} × ${slider.value}`
}

slider.addEventListener("input", perbaruiLabel)

tombolMulai.addEventListener("click", function () {
    tambahDiv(Number(slider.value))
})

// grid awal
perbaruiLabel()
tambahDiv(Number(slider.value))
