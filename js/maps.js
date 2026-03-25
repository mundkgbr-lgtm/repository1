// ============================================
// Kennethateinenkleinen - Maps Page
// Centered on McDonald's Eiffestraße, Hamburg
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // McDonald's Eiffestraße Hamburg coordinates
    const CENTER = [53.5465, 10.0338];
    const DEFAULT_ZOOM = 14;

    // ---- Kanzlei Data (random locations near Eiffestraße) ----
    const kanzleien = [
        {
            id: 1,
            name: "Kanzlei Dr. Müller & Partner",
            specialty: "Familienrecht",
            specialtyKey: "familienrecht",
            address: "Eiffestraße 48, 20537 Hamburg",
            lat: 53.5478,
            lng: 10.0365,
            rating: 4.9,
            reviews: 127,
            avatar: "👩‍⚖️",
            distance: 0.3,
            availability: "Heute, 16:00",
            availType: "today"
        },
        {
            id: 2,
            name: "RA Thomas Weber",
            specialty: "Arbeitsrecht",
            specialtyKey: "arbeitsrecht",
            address: "Wandsbeker Chaussee 12, 22089 Hamburg",
            lat: 53.5722,
            lng: 10.0512,
            rating: 4.8,
            reviews: 98,
            avatar: "👨‍⚖️",
            distance: 1.2,
            availability: "Morgen, 10:00",
            availType: "week"
        },
        {
            id: 3,
            name: "Kanzlei Schneider & Koch",
            specialty: "Mietrecht",
            specialtyKey: "mietrecht",
            address: "Hammer Steindamm 74, 20535 Hamburg",
            lat: 53.5530,
            lng: 10.0450,
            rating: 4.6,
            reviews: 54,
            avatar: "👩‍⚖️",
            distance: 0.8,
            availability: "Heute, 14:30",
            availType: "today"
        },
        {
            id: 4,
            name: "Dr. Markus Braun",
            specialty: "Strafrecht",
            specialtyKey: "strafrecht",
            address: "Süderstraße 110, 20537 Hamburg",
            lat: 53.5420,
            lng: 10.0280,
            rating: 4.9,
            reviews: 203,
            avatar: "👨‍⚖️",
            distance: 0.6,
            availability: "Übermorgen, 09:00",
            availType: "week"
        },
        {
            id: 5,
            name: "RAin Lisa Hartmann",
            specialty: "Verkehrsrecht",
            specialtyKey: "verkehrsrecht",
            address: "Marckmannstraße 33, 20539 Hamburg",
            lat: 53.5390,
            lng: 10.0410,
            rating: 4.7,
            reviews: 76,
            avatar: "👩‍⚖️",
            distance: 0.9,
            availability: "Heute, 15:00",
            availType: "today"
        },
        {
            id: 6,
            name: "Kanzlei Bergmann & Schäfer",
            specialty: "Erbrecht",
            specialtyKey: "erbrecht",
            address: "Billhorner Deich 2, 20539 Hamburg",
            lat: 53.5365,
            lng: 10.0315,
            rating: 4.5,
            reviews: 42,
            avatar: "👨‍⚖️",
            distance: 1.1,
            availability: "Morgen, 11:00",
            availType: "week"
        },
        {
            id: 7,
            name: "RA Felix Neumann",
            specialty: "Handelsrecht",
            specialtyKey: "handelsrecht",
            address: "Amsinckstraße 65, 20097 Hamburg",
            lat: 53.5490,
            lng: 10.0180,
            rating: 4.8,
            reviews: 89,
            avatar: "👨‍⚖️",
            distance: 1.5,
            availability: "Heute, 17:00",
            availType: "today"
        },
        {
            id: 8,
            name: "Kanzlei Digitale Rechte",
            specialty: "IT-Recht",
            specialtyKey: "it-recht",
            address: "Spaldingstraße 210, 20097 Hamburg",
            lat: 53.5520,
            lng: 10.0150,
            rating: 4.9,
            reviews: 115,
            avatar: "👩‍⚖️",
            distance: 1.8,
            availability: "Morgen, 14:00",
            availType: "week"
        },
        {
            id: 9,
            name: "RAin Sophia Wagner",
            specialty: "Familienrecht",
            specialtyKey: "familienrecht",
            address: "Hasselbrook 47, 22089 Hamburg",
            lat: 53.5680,
            lng: 10.0480,
            rating: 4.7,
            reviews: 63,
            avatar: "👩‍⚖️",
            distance: 2.4,
            availability: "Heute, 13:00",
            availType: "today"
        },
        {
            id: 10,
            name: "Kanzlei Richter & Vogt",
            specialty: "Arbeitsrecht",
            specialtyKey: "arbeitsrecht",
            address: "Nordkanalstraße 58, 20097 Hamburg",
            lat: 53.5550,
            lng: 10.0090,
            rating: 4.6,
            reviews: 71,
            avatar: "👨‍⚖️",
            distance: 2.1,
            availability: "Übermorgen, 10:30",
            availType: "week"
        },
        {
            id: 11,
            name: "RA Christian Bauer",
            specialty: "Strafrecht",
            specialtyKey: "strafrecht",
            address: "Beim Strohhause 27, 20097 Hamburg",
            lat: 53.5560,
            lng: 10.0230,
            rating: 4.8,
            reviews: 145,
            avatar: "👨‍⚖️",
            distance: 1.4,
            availability: "Morgen, 09:30",
            availType: "week"
        },
        {
            id: 12,
            name: "RAin Maria Lorenz",
            specialty: "Mietrecht",
            specialtyKey: "mietrecht",
            address: "Grevenweg 89, 20537 Hamburg",
            lat: 53.5500,
            lng: 10.0400,
            rating: 4.4,
            reviews: 38,
            avatar: "👩‍⚖️",
            distance: 0.5,
            availability: "Heute, 16:30",
            availType: "today"
        }
    ];

    // ---- Initialize Map ----
    const map = L.map('map').setView(CENTER, DEFAULT_ZOOM);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19
    }).addTo(map);

    // McDonald's marker
    const mcdonaldsIcon = L.divIcon({
        className: 'custom-marker mcdonalds-marker',
        html: '<div style="background:#ff0000;color:white;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:bold;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);">📍</div>',
        iconSize: [32, 32],
        iconAnchor: [16, 16]
    });

    L.marker(CENTER, { icon: mcdonaldsIcon })
        .addTo(map)
        .bindPopup('<strong>Ihr Standort</strong><br>McDonald\'s Eiffestraße, Hamburg');

    // ---- Kanzlei Markers ----
    const kanzleiIcon = (color = '#0b3d91') => L.divIcon({
        className: 'custom-marker kanzlei-marker',
        html: `<div style="background:${color};color:white;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px;border:3px solid white;box-shadow:0 2px 10px rgba(0,0,0,0.3);">⚖️</div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18]
    });

    const activeIcon = kanzleiIcon('#00c9a7');
    const defaultIcon = kanzleiIcon('#0b3d91');

    let markers = {};
    let activeMarkerId = null;

    function createPopupContent(k) {
        return `
            <div class="map-popup">
                <h3>${k.name}</h3>
                <div class="popup-specialty">${k.specialty}</div>
                <div class="popup-address">📍 ${k.address}</div>
                <div class="popup-rating">
                    <span class="stars">${'★'.repeat(Math.floor(k.rating))}${'☆'.repeat(5 - Math.floor(k.rating))}</span>
                    ${k.rating} (${k.reviews} Bewertungen)
                </div>
                <div class="popup-avail">✓ Nächster Termin: ${k.availability}</div>
                <button class="popup-book-btn" onclick="openBooking(${k.id})">Termin buchen</button>
            </div>
        `;
    }

    kanzleien.forEach(k => {
        const marker = L.marker([k.lat, k.lng], { icon: defaultIcon })
            .addTo(map)
            .bindPopup(createPopupContent(k), { maxWidth: 280 });

        marker.on('click', () => {
            highlightResult(k.id);
        });

        markers[k.id] = marker;
    });

    // ---- Render Sidebar Results ----
    const resultsList = document.getElementById('resultsList');

    function renderResults(data) {
        resultsList.innerHTML = '';
        document.getElementById('resultCount').textContent = `${data.length} Kanzlei${data.length !== 1 ? 'en' : ''} gefunden`;

        data.forEach(k => {
            const card = document.createElement('div');
            card.className = 'result-card';
            card.dataset.id = k.id;
            card.innerHTML = `
                <div class="result-card-header">
                    <h3>${k.name}</h3>
                    <span class="result-distance">${k.distance} km</span>
                </div>
                <div class="result-specialty">${k.specialty}</div>
                <div class="result-address">📍 ${k.address}</div>
                <div class="result-meta">
                    <div class="result-rating">
                        <span class="stars">${'★'.repeat(Math.floor(k.rating))}${'☆'.repeat(5 - Math.floor(k.rating))}</span>
                        <span class="count">${k.rating} (${k.reviews})</span>
                    </div>
                    <div class="result-avail">
                        <span class="dot"></span>
                        ${k.availability}
                    </div>
                </div>
                <div class="result-actions">
                    <button class="btn btn-outline btn-show-on-map" data-id="${k.id}">Auf Karte</button>
                    <button class="btn btn-primary btn-book-result" data-id="${k.id}">Termin buchen</button>
                </div>
            `;

            card.addEventListener('click', (e) => {
                if (!e.target.closest('button')) {
                    flyToKanzlei(k.id);
                }
            });

            resultsList.appendChild(card);
        });

        // Event listeners for buttons
        document.querySelectorAll('.btn-show-on-map').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                flyToKanzlei(parseInt(btn.dataset.id));
            });
        });

        document.querySelectorAll('.btn-book-result').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openBooking(parseInt(btn.dataset.id));
            });
        });
    }

    function flyToKanzlei(id) {
        const k = kanzleien.find(k => k.id === id);
        if (!k) return;

        map.flyTo([k.lat, k.lng], 16, { duration: 0.8 });
        markers[id].openPopup();
        highlightResult(id);

        // On mobile, close sidebar
        if (window.innerWidth <= 768) {
            document.getElementById('sidebar').classList.add('hidden');
        }
    }

    function highlightResult(id) {
        // Reset previous active
        if (activeMarkerId && markers[activeMarkerId]) {
            markers[activeMarkerId].setIcon(defaultIcon);
        }

        // Set new active
        activeMarkerId = id;
        if (markers[id]) {
            markers[id].setIcon(activeIcon);
        }

        // Highlight in sidebar
        document.querySelectorAll('.result-card').forEach(c => c.classList.remove('active'));
        const card = document.querySelector(`.result-card[data-id="${id}"]`);
        if (card) {
            card.classList.add('active');
            card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    // ---- Filtering ----
    function getFilteredResults() {
        const specialty = document.getElementById('filterSpecialty').value;
        const distance = parseFloat(document.getElementById('filterDistance').value);
        const rating = parseFloat(document.getElementById('filterRating').value);
        const availability = document.getElementById('filterAvailability').value;

        return kanzleien.filter(k => {
            if (specialty !== 'all' && k.specialtyKey !== specialty) return false;
            if (k.distance > distance) return false;
            if (k.rating < rating) return false;
            if (availability === 'today' && k.availType !== 'today') return false;
            if (availability === 'week' && k.availType !== 'today' && k.availType !== 'week') return false;
            return true;
        });
    }

    function applyFilters() {
        const filtered = getFilteredResults();
        renderResults(filtered);

        // Show/hide markers
        kanzleien.forEach(k => {
            if (filtered.find(f => f.id === k.id)) {
                markers[k.id].addTo(map);
            } else {
                map.removeLayer(markers[k.id]);
            }
        });

        // Sort
        sortResults();
    }

    function sortResults() {
        const sortBy = document.getElementById('sortBy').value;
        const cards = Array.from(resultsList.children);
        cards.sort((a, b) => {
            const idA = parseInt(a.dataset.id);
            const idB = parseInt(b.dataset.id);
            const kA = kanzleien.find(k => k.id === idA);
            const kB = kanzleien.find(k => k.id === idB);

            if (sortBy === 'distance') return kA.distance - kB.distance;
            if (sortBy === 'rating') return kB.rating - kA.rating;
            if (sortBy === 'name') return kA.name.localeCompare(kB.name);
            return 0;
        });
        cards.forEach(c => resultsList.appendChild(c));
    }

    document.getElementById('applyFilters').addEventListener('click', applyFilters);
    document.getElementById('sortBy').addEventListener('change', sortResults);

    // ---- URL Params ----
    const urlParams = new URLSearchParams(window.location.search);
    const qParam = urlParams.get('q');
    if (qParam) {
        const specialtySelect = document.getElementById('filterSpecialty');
        const matchOption = Array.from(specialtySelect.options).find(
            o => o.value === qParam.toLowerCase() || o.text.toLowerCase().includes(qParam.toLowerCase())
        );
        if (matchOption) {
            specialtySelect.value = matchOption.value;
        }
    }

    // Initial render
    applyFilters();

    // ---- Locate Button ----
    document.getElementById('locateBtn').addEventListener('click', () => {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    map.flyTo([pos.coords.latitude, pos.coords.longitude], 15);
                    L.marker([pos.coords.latitude, pos.coords.longitude], { icon: mcdonaldsIcon })
                        .addTo(map)
                        .bindPopup('<strong>Ihr Standort</strong>')
                        .openPopup();
                },
                () => {
                    alert('Standort konnte nicht ermittelt werden. Zeige Standardstandort.');
                    map.flyTo(CENTER, DEFAULT_ZOOM);
                }
            );
        } else {
            alert('Geolocation wird von Ihrem Browser nicht unterstützt.');
        }
    });

    // ---- Toggle Sidebar (Mobile) ----
    document.getElementById('toggleSidebar').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('hidden');
    });

    // ---- Booking Modal ----
    const bookingModal = document.getElementById('mapBookingModal');

    window.openBooking = function (id) {
        const k = kanzleien.find(k => k.id === id);
        if (!k) return;

        document.getElementById('mapBookAvatar').textContent = k.avatar;
        document.getElementById('mapBookName').textContent = k.name;
        document.getElementById('mapBookSpec').textContent = k.specialty;
        document.getElementById('mapBookAddr').textContent = '📍 ' + k.address;

        const today = new Date().toISOString().split('T')[0];
        document.getElementById('mapBookDate').setAttribute('min', today);
        document.getElementById('mapBookDate').value = today;

        document.getElementById('mapBookingContent').style.display = 'block';
        document.getElementById('mapBookingSuccess').style.display = 'none';

        bookingModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    function closeBooking() {
        bookingModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    document.getElementById('closeMapBookingModal').addEventListener('click', closeBooking);
    document.getElementById('closeMapBookingSuccess').addEventListener('click', closeBooking);
    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) closeBooking();
    });

    // Time slot selection
    document.querySelectorAll('#mapTimeSlots .time-slot').forEach(slot => {
        slot.addEventListener('click', () => {
            document.querySelectorAll('#mapTimeSlots .time-slot').forEach(s => s.classList.remove('active'));
            slot.classList.add('active');
        });
    });

    // Booking form submit
    document.getElementById('mapBookingForm').addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('mapBookingContent').style.display = 'none';
        document.getElementById('mapBookingSuccess').style.display = 'block';
    });
});
