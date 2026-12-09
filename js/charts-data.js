/**
 * Chart.js Visualizations & Interactive Data Table (Original Dark Theme + 99 Bappeda Springs)
 */

(function () {
  let tableData = [];
  let sortColumn = 'WADMKC';
  let sortAsc = true;

  document.addEventListener('DOMContentLoaded', () => {
    initCharts();
    initDataTable();
    initBappeda99Table();
  });

  function initCharts() {
    initVulnerabilityPie();
    initRainfallChart();
    initWaterDeficitChart();
    initMataAirChart();
    initRadarRiskChart();
  }

  function initVulnerabilityPie() {
    const ctx = document.getElementById('chart-status-pie');
    if (!ctx) return;

    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Kritis (42.1%)', 'Waspada (36.8%)', 'Aman (21.1%)'],
        datasets: [
          {
            data: [8, 7, 4],
            backgroundColor: ['#ef4444', '#f59e0b', '#10b981'],
            borderColor: '#0f172a',
            borderWidth: 3,
            hoverOffset: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: '#cbd5e1',
              font: { family: 'Plus Jakarta Sans', size: 12 },
              padding: 16,
              usePointStyle: true,
            },
          },
          tooltip: {
            callbacks: { label: (item) => ` ${item.label}: ${item.raw} Kecamatan` },
          },
        },
        cutout: '70%',
      },
    });
  }

  function initRainfallChart() {
    const ctx = document.getElementById('chart-rainfall');
    if (!ctx) return;

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
        datasets: [
          {
            type: 'line',
            label: 'Curah Hujan Normal (mm)',
            data: [320, 290, 240, 160, 95, 55, 30, 20, 35, 90, 190, 280],
            borderColor: '#38bdf8',
            backgroundColor: 'rgba(56, 189, 248, 0.1)',
            tension: 0.3,
            fill: true,
            borderWidth: 2,
            pointBackgroundColor: '#38bdf8',
          },
          {
            type: 'bar',
            label: 'Curah Hujan Terukur 2026 (mm)',
            data: [260, 220, 170, 90, 35, 12, 4, 2, 8, 30, 110, 210],
            backgroundColor: 'rgba(249, 115, 22, 0.75)',
            borderColor: '#f97316',
            borderWidth: 1,
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: '#cbd5e1', font: { family: 'Plus Jakarta Sans', size: 12 } } },
          tooltip: { backgroundColor: 'rgba(15, 23, 42, 0.95)', borderColor: 'rgba(56, 189, 248, 0.3)', borderWidth: 1 },
        },
        scales: {
          x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#94a3b8' },
            title: { display: true, text: 'Curah Hujan (mm)', color: '#94a3b8' },
          },
        },
      },
    });
  }

  function initWaterDeficitChart() {
    const ctx = document.getElementById('chart-water-tank');
    if (!ctx) return;

    const criticalDistricts = ['Purwodadi', 'Toroh', 'Geyer', 'Wirosari', 'Kradenan', 'Kedungjati', 'Grobogan', 'Tawangharjo'];
    const tankNeedsPerWeek = [175, 154, 133, 128, 123, 119, 117, 109];

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: criticalDistricts,
        datasets: [
          {
            label: 'Kebutuhan Tangki Air (Tangki / Minggu)',
            data: tankNeedsPerWeek,
            backgroundColor: 'rgba(239, 68, 68, 0.7)',
            borderColor: '#ef4444',
            borderWidth: 1,
            borderRadius: 6,
          },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { afterLabel: () => 'Estimasi kapasitas 5.000 L / tangki' } },
        },
        scales: {
          x: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#94a3b8' },
            title: { display: true, text: 'Jumlah Armada Tangki Air Bersih', color: '#94a3b8' },
          },
          y: { grid: { display: false }, ticks: { color: '#f1f5f9', font: { weight: '600' } } },
        },
      },
    });
  }

  function initMataAirChart() {
    const ctx = document.getElementById('chart-mata-air');
    if (!ctx) return;

    const features =
      window.groboganData && window.groboganData.features
        ? window.groboganData.features.map((f) => f.properties)
        : [];
    if (features.length === 0) return;

    const sorted = [...features].sort((a, b) => (b.jumlah_mata_air || 0) - (a.jumlah_mata_air || 0));
    const labels = sorted.map((d) => d.WADMKC);
    const counts = sorted.map((d) => d.jumlah_mata_air || 0);
    const colors = sorted.map((d) => {
      if (d.kategori_debit === 'Masif') return 'rgba(6, 182, 212, 0.85)';
      if (d.kategori_debit === 'Tinggi') return 'rgba(14, 165, 233, 0.85)';
      if (d.kategori_debit === 'Menengah') return 'rgba(56, 189, 248, 0.75)';
      if (d.kategori_debit === 'Rendah') return 'rgba(99, 102, 241, 0.7)';
      return 'rgba(100, 116, 139, 0.5)';
    });

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Jumlah Titik Mata Air Aktif',
            data: counts,
            backgroundColor: colors,
            borderColor: 'rgba(255, 255, 255, 0.2)',
            borderWidth: 1,
            borderRadius: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.96)',
            borderColor: 'rgba(6, 182, 212, 0.45)',
            borderWidth: 1,
            callbacks: {
              title: (items) => `Kecamatan ${items[0].label}`,
              label: (item) => ` Mata Air Tersedia: ${item.raw} Titik`,
              afterLabel: (item) => {
                const row = sorted[item.dataIndex];
                return [
                  ` Total Debit Bappeda: ${row.debit_mata_air || '0 L/dt'} (${row.kategori_debit || '-'})`,
                  ` Pengelolaan: ${row.kondisi_mata_air || '-'}`,
                  ` Status Kerentanan: ${row.Status_Air || '-'}`,
                ];
              },
            },
          },
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#cbd5e1', font: { size: 11 } } },
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(255, 255, 255, 0.06)' },
            ticks: { color: '#94a3b8', stepSize: 4 },
            title: { display: true, text: 'Jumlah Titik Mata Air', color: '#38bdf8' },
          },
        },
      },
    });
  }

  function initRadarRiskChart() {
    const ctx = document.getElementById('chart-radar-risk');
    if (!ctx) return;

    new Chart(ctx, {
      type: 'radar',
      data: {
        labels: [
          'Defisit Curah Hujan (30%)',
          'Geologi Karst/Kapur (25%)',
          'Indeks Kebasahan NDWI (25%)',
          'Suhu Permukaan LST (20%)',
        ],
        datasets: [
          {
            label: 'Wilayah Kritis (Selatan & Timur)',
            data: [92, 88, 90, 86],
            backgroundColor: 'rgba(239, 68, 68, 0.25)',
            borderColor: '#ef4444',
            borderWidth: 2,
            pointBackgroundColor: '#ef4444',
          },
          {
            label: 'Rata-Rata Kabupaten',
            data: [65, 58, 60, 62],
            backgroundColor: 'rgba(56, 189, 248, 0.2)',
            borderColor: '#38bdf8',
            borderWidth: 2,
            pointBackgroundColor: '#38bdf8',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
            grid: { color: 'rgba(255, 255, 255, 0.08)' },
            pointLabels: { color: '#cbd5e1', font: { family: 'Plus Jakarta Sans', size: 11 } },
            ticks: { display: false, max: 100 },
          },
        },
        plugins: {
          legend: { position: 'bottom', labels: { color: '#cbd5e1', font: { size: 11 } } },
        },
      },
    });
  }

  function initDataTable() {
    const tableBody = document.getElementById('table-district-body');
    if (!tableBody) return;

    if (window.groboganData && window.groboganData.features) {
      tableData = window.groboganData.features.map((f) => f.properties);
    }

    renderTable();
    setupTableListeners();
  }

  function renderTable() {
    const tbody = document.getElementById('table-district-body');
    const searchVal = (document.getElementById('table-search-input')?.value || '').toLowerCase();
    const statusFilter = document.getElementById('table-status-filter')?.value || 'all';

    let filtered = tableData.filter((item) => {
      const matchSearch =
        (item.WADMKC || '').toLowerCase().includes(searchVal) ||
        (item.nama_mata_air || '').toLowerCase().includes(searchVal) ||
        (item.debit_mata_air || '').toLowerCase().includes(searchVal) ||
        (item.sumber_air || '').toLowerCase().includes(searchVal);
      const matchStatus = statusFilter === 'all' || item.Status_Air === statusFilter;
      return matchSearch && matchStatus;
    });

    filtered.sort((a, b) => {
      let valA = a[sortColumn];
      let valB = b[sortColumn];
      if (typeof valA === 'string') {
        return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      return sortAsc ? (valA || 0) - (valB || 0) : (valB || 0) - (valA || 0);
    });

    tbody.innerHTML = '';

    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="9" class="text-center py-6 text-slate-400">Tidak ada data kecamatan atau mata air yang sesuai kriteria pencarian.</td></tr>';
      return;
    }

    filtered.forEach((row, idx) => {
      let badgeClass = 'badge-critical';
      let priorityText = 'Prioritas 1 (Mendesak)';
      if (row.Status_Air === 'Waspada') {
        badgeClass = 'badge-warning';
        priorityText = 'Prioritas 2 (Siaga)';
      }
      if (row.Status_Air === 'Aman') {
        badgeClass = 'badge-safe';
        priorityText = 'Prioritas 3 (Pemantauan)';
      }

      const waterSource = row.sumber_air || '-';
      const jmlMataAir = row.jumlah_mata_air !== undefined ? row.jumlah_mata_air : 0;
      const namaMataAir = row.nama_mata_air || '-';
      const debitMataAir = row.debit_mata_air || '0 L/dt';
      let debitPill = 'bg-slate-800 text-slate-300 border-slate-700';
      if (row.kategori_debit === 'Masif' || row.kategori_debit === 'Tinggi') {
        debitPill = 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40';
      } else if (row.kategori_debit === 'Menengah') {
        debitPill = 'bg-sky-500/15 text-sky-300 border-sky-500/40';
      } else if (row.kategori_debit === 'Rendah') {
        debitPill = 'bg-indigo-500/15 text-indigo-300 border-indigo-500/40';
      }

      const tr = document.createElement('tr');
      tr.className = 'border-b border-slate-800/80 hover:bg-slate-800/40 transition-colors text-sm';
      tr.innerHTML = `
        <td class="py-3 px-4 text-slate-400">${idx + 1}</td>
        <td class="py-3 px-4 font-semibold text-white whitespace-nowrap">Kec. ${row.WADMKC || '-'}</td>
        <td class="py-3 px-4 min-w-[230px]">
          <div class="flex items-center gap-1.5 mb-1">
            <span class="px-2 py-0.5 rounded-md text-[11px] font-bold border ${debitPill}">💧 ${jmlMataAir} Titik</span>
            <span class="text-[11px] text-cyan-300/90 font-medium">${debitMataAir}</span>
          </div>
          <div class="text-xs text-slate-300 leading-snug">${namaMataAir}</div>
        </td>
        <td class="py-3 px-4 text-sky-300 text-xs font-medium">${waterSource}</td>
        <td class="py-3 px-4">
          <span class="px-2.5 py-1 rounded text-xs font-semibold ${badgeClass}">${row.Status_Air}</span>
        </td>
        <td class="py-3 px-4 text-slate-300 whitespace-nowrap">${(row.penduduk || 0).toLocaleString('id-ID')} jiwa</td>
        <td class="py-3 px-4 text-amber-300 font-medium whitespace-nowrap">${row.defisit_air_lt ? (row.defisit_air_lt / 1000).toLocaleString('id-ID') + ' m³/hari' : '-'}</td>
        <td class="py-3 px-4 text-red-300 whitespace-nowrap">${row.desa_kering || '-'} Desa</td>
        <td class="py-3 px-4 text-xs text-slate-400">${priorityText}</td>
      `;
      tbody.appendChild(tr);
    });

    const countLabel = document.getElementById('table-count-label');
    if (countLabel) {
      countLabel.textContent = `Menampilkan ${filtered.length} dari ${tableData.length} Kecamatan`;
    }
  }

  function setupTableListeners() {
    const searchInput = document.getElementById('table-search-input');
    const filterSelect = document.getElementById('table-status-filter');

    if (searchInput) searchInput.addEventListener('input', renderTable);
    if (filterSelect) filterSelect.addEventListener('change', renderTable);

    document.querySelectorAll('.table-sort-header').forEach((th) => {
      th.addEventListener('click', () => {
        const col = th.dataset.col;
        if (sortColumn === col) {
          sortAsc = !sortAsc;
        } else {
          sortColumn = col;
        }
        renderTable();
      });
    });

    const exportBtn = document.getElementById('btn-export-csv');
    if (exportBtn) exportBtn.addEventListener('click', exportToCSV);
  }

  function exportToCSV() {
    if (!tableData || tableData.length === 0) return;

    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'No,Kecamatan,Jumlah_Mata_Air,Total_Debit_Lt_Dt,Nama_Mata_Air,Sumber_Air_Utama,Status_Kekeringan,Penduduk,Defisit_Air_Liter_Hari,Desa_Terdampak\n';

    tableData.forEach((row, idx) => {
      csvContent += `${idx + 1},"${row.WADMKC}",${row.jumlah_mata_air || 0},${row.total_debit_lt_dt || 0},"${row.nama_mata_air || '-'}","${row.sumber_air || '-'}","${row.Status_Air}",${row.penduduk || 0},${row.defisit_air_lt || 0},${row.desa_kering || 0}\n`;
    });

    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', 'Data_Kerentanan_dan_MataAir_Grobogan_2026.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('File CSV berhasil diunduh!');
  }

  function initBappeda99Table() {
    const btnKec = document.getElementById('btn-tab-kecamatan');
    const btn99 = document.getElementById('btn-tab-bappeda99');
    const panelKec = document.getElementById('panel-tab-kecamatan');
    const panel99 = document.getElementById('panel-tab-bappeda99');

    if (btnKec && btn99 && panelKec && panel99) {
      btnKec.addEventListener('click', () => {
        panelKec.classList.remove('hidden');
        panel99.classList.add('hidden');
        btnKec.className = 'px-4 py-2 rounded-xl text-xs font-bold bg-sky-500/20 text-sky-300 border border-sky-400/50 transition-all';
        btn99.className = 'px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900/70 text-slate-300 border border-slate-700 hover:border-cyan-400/50 hover:text-cyan-300 transition-all';
      });
      btn99.addEventListener('click', () => {
        panel99.classList.remove('hidden');
        panelKec.classList.add('hidden');
        btn99.className = 'px-4 py-2 rounded-xl text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 transition-all';
        btnKec.className = 'px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900/70 text-slate-300 border border-slate-700 hover:border-sky-400/50 hover:text-sky-300 transition-all';
      });
    }

    const springs = window.mataAirBappeda99 || [];
    const kecSelect = document.getElementById('bappeda99-kec-filter');
    if (kecSelect && springs.length > 0) {
      const uniqueKec = [...new Set(springs.map((s) => s.kecamatan))].sort();
      uniqueKec.forEach((kc) => {
        const cnt = springs.filter((s) => s.kecamatan === kc).length;
        const opt = document.createElement('option');
        opt.value = kc;
        opt.textContent = `Kec. ${kc} (${cnt} titik)`;
        kecSelect.appendChild(opt);
      });
    }

    const searchInput = document.getElementById('bappeda99-search-input');
    const mgmtSelect = document.getElementById('bappeda99-mgmt-filter');

    function renderBappeda99() {
      const tbody = document.getElementById('table-bappeda99-body');
      if (!tbody) return;
      const q = (searchInput?.value || '').toLowerCase();
      const kcFilter = kecSelect?.value || 'all';
      const mgmtFilter = mgmtSelect?.value || 'all';

      const filtered = springs.filter((s) => {
        const matchQ =
          (s.nama || '').toLowerCase().includes(q) ||
          (s.desa || '').toLowerCase().includes(q) ||
          (s.kecamatan || '').toLowerCase().includes(q) ||
          (s.peruntukan || '').toLowerCase().includes(q);
        const matchKc = kcFilter === 'all' || s.kecamatan === kcFilter;
        const matchMgmt = mgmtFilter === 'all' || s.dikelola === mgmtFilter;
        return matchQ && matchKc && matchMgmt;
      });

      const totalDeb = filtered.reduce((acc, s) => acc + (typeof s.debit === 'number' ? s.debit : 0), 0);
      const countLbl = document.getElementById('bappeda99-count-label');
      if (countLbl) {
        countLbl.textContent = `Menampilkan ${filtered.length} dari ${springs.length} titik mata air resmi Bappeda • Total Debit Terpilih: ${totalDeb.toLocaleString('id-ID', { maximumFractionDigits: 1 })} L/dt`;
      }

      if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center py-6 text-slate-400">Tidak ada mata air yang cocok dengan filter.</td></tr>';
        return;
      }

      tbody.innerHTML = filtered
        .map((s) => {
          const debText = typeof s.debit === 'number' ? s.debit.toLocaleString('id-ID', { maximumFractionDigits: 1 }) : '-';
          const mgmtBadge =
            s.dikelola === 'Sudah'
              ? '<span class="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">Sudah</span>'
              : '<span class="px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">Belum</span>';
          return `
            <tr class="border-b border-slate-800/70 hover:bg-slate-800/40 transition-colors text-xs">
              <td class="py-2.5 px-4 text-slate-400 font-mono">${s.no}</td>
              <td class="py-2.5 px-4 font-semibold text-white">${s.nama}</td>
              <td class="py-2.5 px-4 text-slate-300">${s.desa}</td>
              <td class="py-2.5 px-4 text-sky-300 font-medium">${s.kecamatan}</td>
              <td class="py-2.5 px-4 text-right font-mono font-bold text-cyan-300">${debText}</td>
              <td class="py-2.5 px-4 text-slate-300">${s.peruntukan}</td>
              <td class="py-2.5 px-4">${mgmtBadge}</td>
              <td class="py-2.5 px-4 text-slate-400">${s.sumber}</td>
            </tr>
          `;
        })
        .join('');
    }

    if (searchInput) searchInput.addEventListener('input', renderBappeda99);
    if (kecSelect) kecSelect.addEventListener('change', renderBappeda99);
    if (mgmtSelect) mgmtSelect.addEventListener('change', renderBappeda99);
    renderBappeda99();
  }

  function showToast(message) {
    const toast = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }
})();
