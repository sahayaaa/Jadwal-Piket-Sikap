// Data mahasiswa (Semua Ring sudah masuk sini)
const data = [
    /*SUDAH OKE*/ { n: "Tania", j: { "Senin": ["15.00-17.30"], "Selasa": ["15.00-17.30", "07.30-10.00", "12.30-15.00"], "Rabu": [], "Kamis": ["12.30-14.15", "10.00-12.30", "07.30-10.00"], "Jumat": ["10.00-12.30", "12.30-14.30"] }},
    /*SUDAH OKE*/ { n: "Aisyah", j: { "Senin": ["12.30-15.00", "10.00-11.45"], "Selasa": ["12.30-15.00", "15.00-17.30", "10.00-12.30"], "Rabu": ["07.30-10.00", "10.00-12.30"], "Kamis": ["12.30-14.15"], "Jumat": ["07.30-09.15"] }},
    /*SUDAH OKE*/ { n: "Rani", j: { "Senin": [], "Selasa": ["07.30-10.00", "12.30-15.00", "15.00-17.30"], "Rabu": ["12.30-15.00", "15.00-17.30"], "Kamis": ["10.00-12.30", "12.30-14.15"], "Jumat": ["10.00-12.30"], "Sabtu": ["19.30-21.30"] }},
    /*SUDAH OKE*/ { n: "Nihlah", j: { "Senin": ["12.30-15.00"], "Selasa": ["07.30-09.15", "10.00-12.30", "16.45-18.30"], "Rabu": ["07.30-10.00", "12.30-15.00"], "Kamis": ["10.00-12.30"], "Jumat": ["07.30-09.15", "10.00-12.30"] }},
    /*SUDAH OKE*/ { n: "Sahaya", j: { "Senin": ["07.30-09.15", "10.00-11.45", "12.30-14.15", "15.00-16.45"], "Selasa": ["10.00-12.30", "12.30-14.15"], "Rabu": ["10.00-12.30", "12.30-14.15"], "Kamis": [], "Jumat": ["07.30-09.15", "10.00-11.45", "14.15-16.00"] }},
    /*SUDAH OKE*/ { n: "Rama", j: { "Senin": [], "Selasa": [], "Rabu": [], "Kamis": ["15.00-17.30"], "Jumat": [], "Sabtu": ["10.30-12.30"] }},
    /*SUDAH OKE*/ { n: "Dania", j: { "Senin": ["12.30-15.00", "10.00-12.30"], "Selasa": ["15.00-17.30"], "Rabu": [], "Kamis": ["10.00-12.30", "12.30-14.15", "07.30-10.00"], "Jumat": ["15.30-18.00", "12.30-14.30", "10.00-12.30"] }},
    /*SUDAH OKE*/ { n: "Faiz", j: { "Senin": ["10.00-12.30", "12.30-15.00"], "Selasa": ["07.30-10.00", "12.30-15.00"], "Rabu": [], "Kamis": ["12.30-15.00", "07.30-10.00", "15.00-17.30"], "Jumat": ["07.30-10.00"] }},
    /*SUDAH OKE*/ { n: "Giselle", j: { "Senin": ["07.30-10.00", "10.00-12.30", "12.30-15.00"], "Selasa": ["15.00-17.30"], "Rabu": ["10.00-12.30", "15.00-17.30"], "Kamis": ["10.00-12.30", "12.30-14.15"], "Jumat": [], "Sabtu": ["19.30-21.30"] }},
    /*SUDAH OKE*/ { n: "Nada", j: { "Senin": ["12.30-15.00", "15.00-17.30"], "Selasa": ["10.00-12.30"], "Rabu": ["07.30-09.15", "10.00-12.30", "16.45-18.30"], "Kamis": ["12.30-14.15"], "Jumat": ["07.30-10.00", "13.00-15.30"] }},
    /*SUDAH OKE*/ { n: "Pelangi", j: { "Senin": ["15.00-17.30"], "Selasa": ["07.30-10.00", "15.00-17.30"], "Rabu": ["10.00-12.30"], "Kamis": ["10.00-12.30", "12.30-14.15"], "Jumat": ["07.30-10.00", "10.00-12.30", "12.30-14.30"] }},
    /*SUDAH OKE*/ { n: "Rifannisa", j: { "Senin": ["10.00-12.30", "12.30-15.00"], "Selasa": ["15.00-17.30", "07.30-10.00"], "Rabu": [], "Kamis": ["12.30-14.15", "07.30-10.00"], "Jumat": ["10.00-12.30", "15.00-17.00", "07.30-10.00"] }},
    /*SUDAH OKE*/ { n: "Adi", j: { "Senin": ["12.30-15.00", "10.00-12.30", "07.30-10.00"], "Selasa": ["15.00-17.30"], "Rabu": ["15.00-17.30", "10.00-12.30"], "Kamis": ["10.00-12.30", "12.30-14.15"], "Jumat": [], "Sabtu": ["19.30-21.30"] }},
    /*SUDAH OKE*/ { n: "Lili", j: { "Senin": ["12.30-15.00", "15.00-17.30"], "Selasa": ["10.00-11.45", "12.30-15.00", "15.00-16.45"], "Rabu": ["07.30-10.00", "15.00-16.45"], "Kamis": [], "Jumat": ["10.00-12.30", "15.30-18.00"] }},
    /*SUDAH OKE*/ { n: "Pandhu", j: { "Senin": ["10.00-12.30", "15.00-16.45"], "Selasa": ["12.30-14.15"], "Rabu": ["07.30-10.00", "10.00-12.30", "15.00-17.30"], "Kamis": ["07.30-10.00", "15.00-16.45"], "Jumat": [] }},
    /*SUDAH OKE*/ { n: "Putri", j: { "Senin": ["12.30-14.15", "10.00-12.30"], "Selasa": ["15.00-17.30", "07.30-10.00"], "Rabu": [], "Kamis": ["07.30-10.00", "10.00-12.30"], "Jumat": ["13.00-15.30", "10.00-12.30"], "Sabtu": ["17.45-19.45"] }},
    /*SUDAH OKE*/ { n: "Anggun", j: { "Senin": ["12.30-14.15", "15.00-17.30", "17.30-19.15"], "Selasa": [], "Rabu": ["07.30-10.00", "10.00-12.30", "12.30-15.00", "15.00-16.45"], "Kamis": [], "Jumat": ["07.30-09.15", "13.00-15.30"] }},
    /*SUDAH OKE*/ { n: "Irfan", j: { "Senin": ["10.00-12.30", "07.30-10.00"], "Selasa": ["13.00-14.45"], "Rabu": ["12.30-15.00", "16.45-18.45", "10.00-12.30"], "Kamis": ["07.30-09.15"], "Jumat": ["13.00-15.30", "09.15-11.00"] }},
    /*SUDAH OKE*/ { n: "Yuwita", j: { "Senin": ["07.30-10.00", "10.00-12.30", "12.30-15.00"], "Selasa": [], "Rabu": [], "Kamis": ["07.30-10.00", "10.00-12.30", "12.30-14.15"], "Jumat": ["07.30-10.00", "10.00-12.30"], "Sabtu": ["07.30-09.30"] }},
    /*SUDAH OKE*/ { n: "Kaysa", j: { "Senin": ["10.00-12.30", "15.00-17.30"], "Selasa": [], "Rabu": ["10.00-12.30", "12.30-15.00"], "Kamis": ["07.30-09.15", "10.00-12.30", "12.30-14.15"], "Jumat": ["13.15-15.00"], "Sabtu": ["11.45-13.45"] }},
    /*SUDAH OKE*/ { n: "Salwa", j: { "Senin": ["12.30-15.00"], "Selasa": ["07.30-10.00", "10.00-12.30", "12.30-15.00", "15.00-16.45"], "Rabu": ["07.30-09.15", "10.00-12.30", "12.30-15.00"], "Kamis": [], "Jumat": ["07.30-09.15"] }},
    /*SUDAH OKE*/ { n: "Tia", j: { "Senin": ["15.00-16.45", "10.00-12.30", "07.30-10.00"], "Selasa": ["12.30-14.15"], "Rabu": ["15.00-17.30", "10.00-12.30"], "Kamis": ["15.00-16.45", "12.30-15.00"], "Jumat": [] }},
    /*SUDAH OKE*/ { n: "Bintang", j: { "Senin": ["12.30-15.00"], "Selasa": ["07.30-10.00", "10.00-12.30", "15.00-17.30"], "Rabu": [], "Kamis": ["10.00-12.30"], "Jumat": ["07.30-10.00", "10.00-12.30", "12.30-15.00"] }},
    /*SUDAH OKE*/ { n: "Indy", j: { "Senin": ["07.30-10.00", "10.00-12.30", "12.30-15.00"], "Selasa": ["15.00-17.30"], "Rabu": [], "Kamis": ["07.30-10.00", "10.00-11.45"], "Jumat": ["07.30-10.00", "10.00-12.30"], "Sabtu": ["11.30-13.30"] }},
    /*SUDAH OKE*/ { n: "Nayla", j: { "Senin": ["07.30-10.00", "10.00-12.30"], "Selasa": ["07.30-10.00", "10.00-12.30"], "Rabu": ["07.30-10.00", "12.30-14.15"], "Kamis": [], "Jumat": ["10.00-12.30", "13.00-15.30"] }},
    /*SUDAH OKE*/ { n: "Audri", j: { "Senin": ["15.00-17.30", "12.30-15.00", "10.00-12.30"], "Selasa": ["15.00-17.30", "12.30-15.00"], "Rabu": [], "Kamis": ["12.30-14.15", "10.00-12.30"], "Jumat": ["15.00-17.00", "10.00-12.30"] }},
    /*SUDAH OKE*/ { n: "Rasyid", j: { "Senin": [], "Selasa": ["07.00-10.00", "10.00-12.00", "12.30-15.00"], "Rabu": [], "Kamis": ["07.30-10.00", "10.00-12.00"], "Jumat": ["07.30-10.00", "10.00-12.00", "12.30-15.00"] }},
    /*SUDAH OKE*/ { n: "Vitra", j: { "Senin": [], "Selasa": ["07.30-10.00"], "Rabu": ["07.30-09.15", "10.00-12.30", "12.30-15.00", "16.45-18.30"], "Kamis": ["07.30-10.00", "15.00-16.45"], "Jumat": ["10.00-12.30", "13.00-15.30"] }},
    /*SUDAH OKE*/ { n: "Nisa", j: { "Senin": ["12.30-15.00", "15.00-17.30"], "Selasa": ["15.00-17.30"], "Rabu": ["15.00-17.30"], "Kamis": ["07.30-10.00", "10.00-11.45", "12.30-15.00"], "Jumat": ["10.00-12.30"], "Sabtu": ["17.30-19.30"] }},
    /*SUDAH OKE*/ { n: "Lydia", j: { "Senin": ["12.30-15.00"], "Selasa": ["10.00-12.30", "12.30-14.15", "15.00-17.30"], "Rabu": ["07.30-09.15", "10.00-12.30", "12.30-15.00"], "Kamis": [], "Jumat": ["07.30-09.15", "09.30-12.00"] }},
    /*SUDAH OKE*/ { n: "Siti Zahra", j: { "Senin": ["07.30-10.00"], "Selasa": ["15.00-17.30", "07.30-10.00"], "Rabu": ["12.30-15.00"], "Kamis": ["12.30-14.15", "10.00-12.30"], "Jumat": ["15.30-18.00", "07.30-10.00"], "Sabtu": ["09.45-11.45"] }},
    /*SUDAH OKE*/ { n: "Nofari", j: { "Senin": ["10.00-11.45"], "Selasa": ["16.45-18.30", "10.00-12.30", "12.30-15.00", "07.30-10.00"], "Rabu": ["10.00-12.30", "12.30-15.00"], "Kamis": ["15.00-16.45"], "Jumat": ["07.30-10.00"] }},
    /*SUDAH OKE*/ { n: "Rizal Tsaniya", j: { "Senin": ["10.00-12.30"], "Selasa": ["10.00-12.30"], "Rabu": [], "Kamis": ["07.30-10.00", "10.00-12.30", "12.30-15.00"], "Jumat": ["07.30-10.00", "10.00-12.30", "13.00-14.45"] }},
    /*SUDAH OKE*/ { n: "Rani Mantika", j: { "Senin": ["10.00-12.30", "12.30-15.00", "15.00-17.30"], "Selasa": [], "Rabu": [], "Kamis": ["10.00-12.30", "12.30-15.00"], "Jumat": ["07.30-10.00", "10.00-12.30", "13.00-14.45"] }},
    /*SUDAH OKE*/ { n: "Arfita", j: { "Senin": [], "Selasa": ["12.30-15.00", "10.00-12.30", "07.30-10.00"], "Rabu": [], "Kamis": ["12.30-15.00", "10.00-12.30", "07.30-10.00"], "Jumat": ["10.00-12.30", "07.30-10.00"] }},
    /*SUDAH OKE*/ { n: "Yaffa", j: { "Senin": ["10.00-12.30", "12.30-15.00"], "Selasa": ["15.00-17.30"], "Rabu": ["12.30-14.15", "15.00-17.30"], "Kamis": ["12.30-15.00", "07.30-10.00"], "Jumat": ["10.00-12.30"] }},
    /*SUDAH OKE*/ { n: "Ara", j: { "Senin": ["12.30-15.00"], "Selasa": ["07.30-09.15", "10.00-12.30", "12.30-15.00", "16.45-18.30"], "Rabu": ["07.30-09.15", "10.00-12.30", "12.30-15.00"], "Kamis": [], "Jumat": ["10.00-12.30"] }},
    /*SUDAH OKE*/ { n: "Sifa", j: { "Senin": ["10.00-12.30", "12.30-14.15"], "Selasa": ["10.00-12.30"], "Rabu": ["07.30-10.00", "12.30-15.00"], "Kamis": ["07.30-10.00", "10.00-12.30", "12.30-15.00"], "Jumat": [] }},
    /*SUDAH OKE*/ { n: "Syahrul", j: { "Senin": ["07.30-10.00", "10.00-11.45"], "Selasa": ["10.00-11.45"], "Rabu": ["07.30-09.15", "10.00-11.45", "12.30-14.15"], "Kamis": ["07.30-09.15"], "Jumat": ["09.30-12.00"] }},
    /*SUDAH OKE*/ { n: "Dinan", j: { "Senin": ["15.00-17.30"], "Selasa": ["10.00-11.45", "12.30-15.00", "15.00-17.30"], "Rabu": [], "Kamis": ["07.30-10.00", "10.00-12.30"], "Jumat": ["10.00-12.30", "13.00-15.30"] }},
    /*SUDAH OKE*/ { n: "Evelyne", j: { "Senin": ["10.00-12.30", "12.30-15.00", "07.30-10.00"], "Selasa": ["12.30-15.00", "10.00-12.30", "07.30-10.00"], "Rabu": [], "Kamis": ["07.30-10.00", "12.30-15.00"], "Jumat": [] }}
];

const shifts = [
    { label: "Sesi 1", range: "10.00-12.30", color: "blue" },
    { label: "Sesi 2", range: "12.30-15.00", color: "purple" },
    { label: "Sesi 3", range: "15.00-16.15", color: "pink" }
];

const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
let setPiketSelesai = new Set();

function toMins(str) {
    const [h, m] = str.replace(':', '.').split('.').map(Number);
    return h * 60 + (m || 0);
}

function canPiket(person, day, shiftRange) {
    const kuliahHariIni = person.j[day] || [];
    if (kuliahHariIni.length === 0) return false;
    if (setPiketSelesai.has(person.n)) return false;

    const [sStart, sEnd] = shiftRange.split('-').map(toMins);
    return !kuliahHariIni.some(k => {
        const [kStart, kEnd] = k.split('-').map(toMins);
        return !(kEnd <= sStart || kStart >= sEnd);
    });
}

function render() {
    const container = document.getElementById('gridJadwal');
    container.innerHTML = '';
    setPiketSelesai.clear();

    days.forEach(day => {
        let dayHtml = `
            <div class="day-card bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-lg p-5 space-y-6">
                <div class="flex items-center justify-between border-b dark:border-slate-800 pb-4">
                    <h2 class="text-xl font-black text-slate-800 dark:text-white uppercase">${day}</h2>
                    <div class="w-2 h-2 rounded-full bg-blue-500"></div>
                </div>
        `;

        shifts.forEach(s => {
            const available = data.filter(p => canPiket(p, day, s.range));
            
            // Aturan baru: 3 Orang Inti
            const inti = available.slice(0, 3);
            inti.forEach(p => setPiketSelesai.add(p.n));

            // Cadangan sisanya
            const cadangan = available.slice(3, 6);

            dayHtml += `
                <div class="space-y-3">
                    <div class="flex justify-between items-center">
                        <h3 class="text-[10px] font-black text-${s.color}-600 dark:text-${s.color}-400 uppercase tracking-widest">${s.label}</h3>
                        <span class="text-[9px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">${s.range}</span>
                    </div>
                    
                    <div class="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-3 border dark:border-slate-800">
                        <div class="space-y-2">
                            ${inti.length ? inti.map(p => `
                                <div class="flex items-center gap-2">
                                    <div class="w-1.5 h-1.5 rounded-full bg-${s.color}-500 shadow-sm shadow-${s.color}-500/50"></div>
                                    <span class="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">${p.n}</span>
                                </div>
                            `).join('') : '<p class="text-[10px] italic text-slate-400 text-center py-1">TUTUP</p>'}
                        </div>
                        
                        ${cadangan.length ? `
                        <div class="mt-3 pt-2 border-t border-slate-200 dark:border-slate-700">
                            <p class="text-[8px] font-black text-slate-400 uppercase mb-1">Cadangan</p>
                            <p class="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                                ${cadangan.map(p => p.n).join(', ')}
                            </p>
                        </div>` : ''}
                    </div>
                </div>
            `;
        });

        dayHtml += `</div>`;
        container.innerHTML += dayHtml;
    });
}

// Dark Mode Toggle Logic
const toggleBtn = document.getElementById('darkToggle');
const icon = document.getElementById('darkIcon');

function setTheme(isDark) {
    if (isDark) {
        document.documentElement.classList.add('dark');
        icon.innerText = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.classList.remove('dark');
        icon.innerText = '🌙';
        localStorage.setItem('theme', 'light');
    }
}

toggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.classList.contains('dark');
    setTheme(!isDark);
});

document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    setTheme(savedTheme === 'dark');
    render();
});
