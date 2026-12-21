
// =====================================
// 1. DATA FASILITAS KESEHATAN
// =====================================

const facilities = [
    {
        id: 1,
        name: "RSUD Dr. Soetomo",
        category: "Rumah Sakit",
        address: "Jl. Mayjen Prof. Dr. Moestopo, Surabaya",
        description: "Rumah sakit umum daerah yang menyediakan berbagai layanan kesehatan.",
        lat: -7.2681,
        lng: 112.7580
    },
    {
        id: 2,
        name: "RS Islam Surabaya",
        category: "Rumah Sakit",
        address: "Jl. Achmad Yani, Surabaya",
        description: "Fasilitas pelayanan kesehatan rumah sakit di Surabaya.",
        lat: -7.3210,
        lng: 112.7310
    },
    {
        id: 3,
        name: "RSUD Bhakti Dharma Husada",
        category: "Rumah Sakit",
        address: "Jl. Raya Kendung, Surabaya",
        description: "Rumah sakit umum daerah yang melayani masyarakat Surabaya.",
        lat: -7.2435,
        lng: 112.6615
    },
    {
        id: 4,
        name: "Puskesmas Ketabang",
        category: "Puskesmas",
        address: "Wilayah Ketabang, Surabaya",
        description: "Pusat pelayanan kesehatan tingkat pertama.",
        lat: -7.2555,
        lng: 112.7460
    },
    {
        id: 5,
        name: "Puskesmas Jagir",
        category: "Puskesmas",
        address: "Wilayah Jagir, Surabaya",
        description: "Melayani pemeriksaan dan pelayanan kesehatan masyarakat.",
        lat: -7.3050,
        lng: 112.7470
    },
    {
        id: 6,
        name: "Puskesmas Pucang Sewu",
        category: "Puskesmas",
        address: "Wilayah Pucang Sewu, Surabaya",
        description: "Fasilitas kesehatan tingkat pertama bagi masyarakat.",
        lat: -7.2850,
        lng: 112.7550
    },
    {
        id: 7,
        name: "Klinik Pratama Surabaya",
        category: "Klinik",
        address: "Wilayah Gubeng, Surabaya",
        description: "Klinik pelayanan kesehatan umum.",
        lat: -7.2770,
        lng: 112.7520
    },
    {
        id: 8,
        name: "Klinik Kesehatan Darmo",
        category: "Klinik",
        address: "Wilayah Darmo, Surabaya",
        description: "Klinik yang menyediakan pelayanan kesehatan umum.",
        lat: -7.2910,
        lng: 112.7350
    }
];

// Catatan: koordinat di atas merupakan data contoh untuk praktikum.
// Verifikasi kembali posisi dan alamat sebelum dianggap sebagai data resmi.

// =====================================
// 2. MEMBUAT PETA LEAFLET
// =====================================

const map = L.map('map').setView(
    [-7.275, 112.735],
    12
);

L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }
).addTo(map);

// =====================================
// 3. WARNA MARKER BERDASARKAN KATEGORI
// =====================================

const markerColors = {
    "Rumah Sakit": "#e34e4e",
    "Puskesmas": "#ed973b",
    "Klinik": "#4489e8"
};

const markerIcons = {
    "Rumah Sakit": "fa-hospital",
    "Puskesmas": "fa-house-medical",
    "Klinik": "fa-stethoscope"
};

const markerGroup = L.featureGroup().addTo(map);

const markers = {};

// =====================================
// 4. MENAMBAHKAN MARKER DAN POPUP
// =====================================

facilities.forEach(function(item) {

    const icon = L.divIcon({
        className: 'custom-marker',
        html: `
            <div style="
                background:${markerColors[item.category]};
                width:34px;
                height:34px;
                border-radius:50% 50% 50% 0;
                transform:rotate(-45deg);
                display:flex;
                align-items:center;
                justify-content:center;
                border:3px solid white;
                box-shadow:0 2px 7px #0003;
            ">
                <i class="fa-solid ${markerIcons[item.category]}"
                   style="
                    color:white;
                    font-size:13px;
                    transform:rotate(45deg);
                   ">
                </i>
            </div>
        `,
        iconSize: [34, 34],
        iconAnchor: [17, 34],
        popupAnchor: [0, -34]
    });

    const marker = L.marker(
        [item.lat, item.lng],
        { icon: icon }
    ).addTo(markerGroup);

    marker.bindPopup(`
        <div class="popup-content">
            <h3>${item.name}</h3>
            <p>
                <b>Kategori:</b> ${item.category}<br>
                <b>Alamat:</b> ${item.address}<br>
                <b>Deskripsi:</b> ${item.description}
            </p>
        </div>
    `);

    markers[item.id] = marker;

});

// =====================================
// 5. MEMBUAT POLYLINE (GARIS)
// =====================================

const polyline = L.polyline(
    [
        [-7.2681, 112.7580],
        [-7.2555, 112.7460],
        [-7.2770, 112.7520],
        [-7.2850, 112.7550],
        [-7.3050, 112.7470]
    ],
    {
        color: '#2698e9',
        weight: 4,
        opacity: 0.8,
        dashArray: '8, 8'
    }
).addTo(map);

polyline.bindPopup(
    "Polyline: Contoh garis penghubung beberapa fasilitas kesehatan."
);

// =====================================
// 6. MEMBUAT POLYGON (AREA)
// =====================================

const polygon = L.polygon(
    [
        [-7.2500, 112.7400],
        [-7.2500, 112.7650],
        [-7.2750, 112.7700],
        [-7.2850, 112.7450],
        [-7.2650, 112.7350]
    ],
    {
        color: '#15965c',
        fillColor: '#25aa6b',
        fillOpacity: 0.18,
        weight: 2
    }
).addTo(map);

polygon.bindPopup(
    "Polygon: Contoh area pemetaan wilayah Surabaya."
);

// =====================================
// 7. MENAMPILKAN STATISTIK
// =====================================

function updateStatistics() {

    const totalRS = facilities.filter(
        item => item.category === "Rumah Sakit"
    ).length;

    const totalPuskesmas = facilities.filter(
        item => item.category === "Puskesmas"
    ).length;

    const totalKlinik = facilities.filter(
        item => item.category === "Klinik"
    ).length;

    document.getElementById('totalLokasi').textContent =
        facilities.length;

    document.getElementById('totalRS').textContent =
        totalRS;

    document.getElementById('totalPuskesmas').textContent =
        totalPuskesmas;

    document.getElementById('totalKlinik').textContent =
        totalKlinik;
}

updateStatistics();

// =====================================
// 8. MENAMPILKAN DAFTAR LOKASI
// =====================================

const locationList = document.getElementById('locationList');

let activeFilter = "Semua";

function displayLocations() {

    const keyword = document.getElementById('searchInput')
        .value.toLowerCase();

    const filtered = facilities.filter(item => {

        const matchesFilter =
            activeFilter === "Semua" ||
            item.category === activeFilter;

        const matchesSearch =
            item.name.toLowerCase().includes(keyword) ||
            item.address.toLowerCase().includes(keyword) ||
            item.category.toLowerCase().includes(keyword);

        return matchesFilter && matchesSearch;
    });

    document.getElementById('jumlahDaftar').textContent =
        filtered.length + " lokasi";

    locationList.innerHTML = "";

    if (filtered.length === 0) {
        locationList.innerHTML =
            '<div class="empty-message">Lokasi tidak ditemukan.</div>';
        return;
    }

    filtered.forEach(item => {

        let iconClass = "";

        if (item.category === "Rumah Sakit") {
            iconClass = "rumah-sakit";
        } else if (item.category === "Puskesmas") {
            iconClass = "puskesmas";
        } else {
            iconClass = "klinik";
        }

        const element = document.createElement('div');

        element.className = "location-item";

        element.innerHTML = `
            <div class="item-icon ${iconClass}">
                <i class="fa-solid ${markerIcons[item.category]}"></i>
            </div>

            <div class="item-details">
                <h4>${item.name}</h4>
                <p>${item.category}</p>
                <p>${item.address}</p>
            </div>
        `;

        element.addEventListener('click', function() {

            map.flyTo(
                [item.lat, item.lng],
                16,
                { duration: 1 }
            );

            markers[item.id].openPopup();

        });

        locationList.appendChild(element);

    });
}

displayLocations();

// =====================================
// 9. FITUR PENCARIAN
// =====================================

document.getElementById('searchInput')
    .addEventListener('input', displayLocations);

// =====================================
// 10. FILTER KATEGORI
// =====================================

document.querySelectorAll('.filter-btn')
    .forEach(button => {

        button.addEventListener('click', function() {

            document.querySelectorAll('.filter-btn')
                .forEach(btn => btn.classList.remove('active'));

            this.classList.add('active');

            activeFilter = this.dataset.filter;

            displayLocations();

        });

    });

// =====================================
// 11. FITUR LIHAT SEMUA LOKASI
// =====================================

function resetMap() {

    map.fitBounds(markerGroup.getBounds(), {
        padding: [30, 30]
    });

    map.closePopup();

}

// =====================================
// 12. MENAMPILKAN SEMUA FITUR PETA
// =====================================

map.on('click', function() {
    // Peta dapat diklik untuk navigasi.
});

console.log("HealthMap berhasil dijalankan!");
