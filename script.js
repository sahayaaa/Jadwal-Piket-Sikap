// Data mahasiswa (Semua Ring sudah masuk sini)
const data = [
    { n: "Tania", j: { "Senin": ["07.30-10.00", "10.00-12.30", "15.00-16.45"], "Selasa": [], "Rabu": ["07.30-10.00", "10.00-12.30"], "Kamis": ["12.30-15.00", "11.00-12.00", "15.00-17.30"], "Jumat": ["15.00-17.30"] }},
    { n: "Aisyah Fitri Amalia", j: { "Senin": ["07.30-10.00"], "Selasa": ["07.30-10.00", "10.00-12.30"], "Rabu": ["06.30-07.30", "10.00-12.30"], "Kamis": ["10.00-12.30"], "Jumat": ["07.30-10.00", "12.30-15.00"] }},
    { n: "Maharani", j: { "Senin": ["12.30-15.00", "15.00-17.30"], "Selasa": ["15.00-16.45"], "Rabu": ["07.30-10.00", "10.00-12.30"], "Kamis": ["12.30-15.00", "11.00-12.00", "15.00-17.30"], "Jumat": ["15.00-17.30"] }},
    { n: "Nihlah Amalia", j: { "Senin": ["10.00-12.30"], "Selasa": ["12.30-15.00", "15.00-17.30"], "Rabu": ["06.30-07.30", "12.30-15.00"], "Kamis": [], "Jumat": ["10.00-12.30", "12.30-15.00", "15.00-17.30"] }},
    { n: "Sahaya", j: { "Senin": ["07.30-10.00", "10.00-11.45", "15.00-16.45"], "Selasa": ["07.30-10.00", "12.30-15.00", "15.00-16.45"], "Rabu": ["10.00-12.30", "12.30-15.00"], "Kamis": [], "Jumat": ["07.30-09.15"] }},
    { n: "Rama", j: { "Senin": ["07.30-09.15"], "Selasa": [], "Rabu": ["10.00-12.30", "12.30-15.00", "15.00-16.45"], "Kamis": ["10.00-12.30", "15.00-17.30"], "Jumat": [] }},
    { n: "Dania", j: { "Senin": ["07.30-10.00", "12.30-15.00", "15.00-17.30"], "Selasa": ["07.30-10.00", "15.00-17.30"], "Rabu": ["07.30-10.00", "10.00-12.30", "16.30-18.15"], "Kamis": ["15.00-17.30"], "Jumat": [] }},
    { n: "Faiz", j: { "Senin": ["07.30-10.00", "10.00-12.30", "12.30-15.00"], "Selasa": ["07.30-10.00", "10.00-12.30", "12.30-15.00"], "Rabu": [], "Kamis": ["10.00-12.30", "12.30-15.00"], "Jumat": [] }},
    { n: "Giselle", j: { "Senin": ["07.30-10.00", "10.00-12.30", "15.00-16.45"], "Selasa": ["12.30-15.00"], "Rabu": ["07.30-09.30", "10.00-12.30", "15.00-17.30"], "Kamis": ["07.30-10.00", "10.00-12.30"], "Jumat": [] }},
    { n: "Nada", j: { "Senin": ["10.00-12.15"], "Selasa": ["07.45-10.45", "12.45-14.30", "15.15-17.45"], "Rabu": ["10.00-11.45", "12.45-15.00", "15.15-16.45"], "Kamis": ["10.00-11.45"], "Jumat": ["08.00-09.30", "10.00-11.45"] }},
    { n: "Pelangi", j: { "Senin": ["10.00-12.30", "12.30-15.00", "15.00-17.30"], "Selasa": ["10.00-12.30", "12.30-15.00"], "Rabu": ["07.30-10.00", "12.30-15.00"], "Kamis": ["12.30-15.00", "15.00-17.30"], "Jumat": [] }},
    { n: "Rifannisa", j: { "Senin": ["07.30-10.00", "12.30-15.00", "15.00-17.30"], "Selasa": ["07.30-10.00", "15.00-17.30"], "Rabu": ["07.30-10.00", "12.30-15.00", "16.30-18.15"], "Kamis": ["15.00-17.30"], "Jumat": [] }},
    { n: "Adi", j: { "Senin": ["07.30-10.00", "10.00-12.30", "12.30-15.00"], "Selasa": ["12.30-15.00"], "Rabu": ["07.30-09.30", "10.00-12.30", "14.45-16.30"], "Kamis": ["10.00-12.30", "15.00-17.30"], "Jumat": [] }},
    { n: "Agastya Wardhana", j: { "Senin": ["07.30-10.00", "15.00-17.30"], "Selasa": ["15.00-17.30"], "Rabu": ["07.30-10.00"], "Kamis": ["10.00-11.45"], "Jumat": ["07.30-09.15", "10.00-12.30"] }},
    { n: "Lili", j: { "Senin": ["10.00-12.30"], "Selasa": ["07.30-10.00", "12.30-14.30", "15.00-17.30"], "Rabu": ["10.00-11.45", "12.30-15.00", "15.00-17.30"], "Kamis": ["10.00-11.45"], "Jumat": ["07.20-09.00", "10.00-12.30"] }},
    { n: "Pandhu", j: { "Senin": ["10.00-12.30", "12.30-15.00", "17.00-19.30"], "Selasa": ["07.30-10.00"], "Rabu": [], "Kamis": ["07.30-10.00", "10.00-12.30"], "Jumat": ["07.30-10.00", "10.00-12.30", "15.00-17.30"] }},
    { n: "Putri", j: { "Senin": ["10.00-12.30", "12.30-15.00", "15.00-17.30"], "Selasa": ["10.00-12.30", "12.30-15.00", "15.00-17.30"], "Rabu": ["07.30-10.00", "10.00-12.30", "14.45-16.30"], "Kamis": [], "Jumat": [] }},
    { n: "Anggun", j: { "Senin": ["15.00-16.45"], "Selasa": ["12.30-15.00", "15.00-16.45"], "Rabu": ["07.30-10.00", "10.00-12.30", "12.30-14.15", "15.00-16.45"], "Kamis": ["15.00-16.45"], "Jumat": ["10.00-12.30", "12.30-14.15"] }},
    { n: "Irfan", j: { "Senin": ["10.00-12.30"], "Selasa": ["15.00-17.30"], "Rabu": ["10.00-12.30", "12.30-15.00", "15.00-17.30"], "Kamis": ["07.30-10.00", "12.30-15.00"], "Jumat": ["15.00-17.30"] }},
    { n: "Yuwita", j: { "Senin": ["07.30-10.00", "10.00-12.30", "12.30-15.00", "15.00-16.45"], "Selasa": ["07.30-10.00", "10.00-12.30"], "Rabu": [], "Kamis": ["07.30-10.00", "10.00-12.30", "12.30-15.00"], "Jumat": [] }},
    { n: "Kaysa", j: { "Senin": ["10.00-12.30", "12.30-15.00"], "Selasa": [], "Rabu": ["10.00-12.30", "12.30-15.00"], "Kamis": ["12.30-15.00"], "Jumat": ["07.30-10.00", "10.00-12.30", "15.00-17.30"] }},
    { n: "Salwa Azizah", j: { "Senin": ["12.30-15.00"], "Selasa": ["07.30-10.00", "10.00-12.30", "12.30-15.00"], "Rabu": ["09.00-10.00", "15.00-17.30"], "Kamis": [], "Jumat": ["07.30-10.00", "10.00-12.30"] }},
    { n: "Septia Virginia", j: { "Senin": ["10.00-12.30", "12.30-15.00"], "Selasa": [], "Rabu": ["10.00-12.30", "12.30-15.00"], "Kamis": ["07.30-10.00", "10.00-11.45"], "Jumat": ["07.30-10.00", "15.00-17.30", "17.30-19.30"] }},
    { n: "Bintang Adinda", j: { "Senin": ["10.00-12.30", "15.00-16.45"], "Selasa": ["06.30-07.30", "10.00-12.30", "12.30-15.00", "15.00-17.30"], "Rabu": [], "Kamis": ["07.30-10.00", "10.00-12.30", "12.30-15.00"], "Jumat": [] }},
    { n: "Indy", j: { "Senin": ["10.00-12.30", "13.30-14.30"], "Selasa": ["07.30-10.00", "10.00-12.30", "15.00-17.30"], "Rabu": ["10.00-12.30"], "Kamis": ["07.30-10.00", "10.00-12.30"], "Jumat": [] }},
    { n: "Nayla Enzethiana", j: { "Senin": ["10:00 - 12:30", "15:00 - 17:30"], "Selasa": ["15:00 - 16:45"], "Rabu": ["07:30 - 10:00", "10:00 - 11:45"], "Kamis": [], "Jumat": ["06:30 - 07:30", "10:00 - 12:30", "15:00 - 17:30"] }},
    { n: "Shenny Nurhidayah", j: { "Senin": ["07:30 - 10:00"], "Selasa": ["07:30 - 10:00", "10:00 - 12:30"], "Rabu": ["06:30 - 07:30", "10:00 - 12:30"], "Kamis": ["10:00 - 12:30"], "Jumat": ["07:30 - 10:00", "12:30 - 15:00"] }},
    { n: "Audrina Rustari", j: { "Senin": ["10:00 - 12:30", "15:00 - 16:45"], "Selasa": ["12:30 - 15:00", "15:00 - 17:30"], "Rabu": [], "Kamis": ["10:00 - 12:30", "12:30 - 15:00", "15:00 - 17:30"], "Jumat": ["10:00 - 12:00", "15:00 - 17:30"] }},
    { n: "Rasyid Al Hakim", j: { "Senin": ["10:00 - 12:30", "12:30 - 15:00"], "Selasa": ["06:30 - 07:30", "10:00 - 12:30", "15:00 - 17:30"], "Rabu": ["15:00 - 17:30"], "Kamis": ["10:00 - 12:30"], "Jumat": ["12:30 - 15:00", "15:00 - 16:45"] }},
    { n: "Syahrul Bisma", j: { "Senin": ["07:30 - 10:00", "10:00 - 11:45"], "Selasa": ["08:00 - 09:45"], "Rabu": ["07:30 - 10:00", "10:00 - 12:30", "15:00 - 17:30"], "Kamis": ["10:00 - 12:30"], "Jumat": ["07:30 - 09:15", "12:30 - 14:15"] }},
    { n: "Yaumiedka Vitra Naviry", j: { "Senin": ["12.30-15.00"], "Selasa": ["10.00-12.30", "15.00-17.30"], "Rabu": ["12.30-15.00", "15.00-17.30"], "Kamis": [], "Jumat": ["08.00-09.00", "10.00-12.30", "12.30-15.00", "15.00-16.45"] }},
    { n: "Anisa Nuraini Nastiti", j: { "Senin": ["07:30 - 09:30", "15:00 - 16:45"], "Selasa": ["07:30 - 10:00", "10:00 - 12:30", "15:00 - 17:30"], "Rabu": ["07:30 - 10:00"], "Kamis": ["07:30 - 10:00", "10:00 - 12:30", "15:00 - 17:30"], "Jumat": [] }},
    { n: "Siti Zahra Supriyadi", j: { "Senin": ["07:30 - 10:00", "12:30 - 15:00"], "Selasa": ["07:30 - 09:30", "10:00 - 12:30", "15:00 - 17:30"], "Rabu": ["07:30 - 10:00", "10:00 - 12:30", "14:45 - 16:30"], "Kamis": ["15:00 - 17:30"], "Jumat": [] }},
    { n: "Lydia Wahyu Melvina", j: { "Senin": ["12:30 - 15:00"], "Selasa": ["07:30 - 10:00", "12:30 - 15:00"], "Rabu": ["07:30 - 10:00", "15:00 - 17:30"], "Kamis": ["07:30 - 10:00"], "Jumat": ["07:30 - 10:00", "10:00 - 12:30"] }},
    { n: "Nofari Tazkia Aulia", j: { "Senin": ["12:30 - 15:00"], "Selasa": ["07:30 - 10:00", "15:00 - 17:30"], "Rabu": ["06:30 - 07:30"], "Kamis": ["12:30 - 15:00"], "Jumat": ["07:30 - 10:00", "12:30 - 15:00", "15:00 - 17:30"] }},
    { n: "Rizal Tsaniya Ahsan", j: { "Senin": ["10:00 - 12:30", "12:30 - 15:00"], "Selasa": ["12:30 - 14:15", "15:00 - 17:30"], "Rabu": ["07:30 - 09:15", "10:00 - 12:30", "15:00 - 17:30"], "Kamis": [], "Jumat": ["06:30 - 07:30"] }},
    { n: "Yaffa Cantika Putri", j: { "Senin": ["12:30 - 15:00", "15:00 - 17:30"], "Selasa": [], "Rabu": ["12:30 - 15:00", "15:00 - 16:45"], "Kamis": ["07:30 - 10:00", "10:00 - 12:30"], "Jumat": ["06:30 - 07:30", "13:00 - 14:45"] }},
    { n: "Amalya Azahra Agyata Paramastri", j: { "Senin": ["12:30 - 15:00"], "Selasa": ["07:30 - 10:00", "12:30 - 15:00"], "Rabu": ["09:00 - 10:00", "15:00 - 17:30"], "Kamis": ["07:30 - 10:00"], "Jumat": ["07:30 - 10:00", "10:00 - 12:30"] }},
    { n: "Sifa Annisa", j: { "Senin": ["10:00 - 12:30", "15:00 - 16:45"], "Selasa": ["12:30 - 15:00", "15:00 - 17:30"], "Rabu": ["10:00 - 12:30", "12:30 - 15:00", "15:00 - 17:30"], "Kamis": ["07:30 - 10:00", "10:00 - 12:30", "15:00 - 17:30"], "Jumat": ["10:00 - 12:00", "15:00 - 17:30"] }},
    { n: "Dinan Alfa", j: { "Senin": ["10:00 - 11:45", "12:30 - 15:00", "15:00 - 17:30"], "Selasa": ["07:30 - 10:00", "12:30 - 15:00"], "Rabu": ["07:30 - 10:00", "12:30 - 15:00", "15:00 - 17:30"], "Kamis": ["15:00 - 17:30"], "Jumat": [] }},
    { n: "Evelyne Rheiva", j: { "Senin": ["07:30 - 10:00", "12:30 - 15:00"], "Selasa": ["07:30 - 10:00", "10:00 - 12:30"], "Kamis": ["10:00 - 12:30", "12:30 - 15:00"], "Jumat": ["07:30 - 10:00", "10:00 - 12:30"] }}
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