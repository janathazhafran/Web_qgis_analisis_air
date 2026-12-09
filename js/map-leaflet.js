/**
 * Leaflet Dual WebGIS Controller (Original Dark Theme + 99 Official Bappeda Springs)
 */

(function () {
  let mapReal;
  let mapThemed;
  let geojsonLayerReal;
  let geojsonLayerThemed;
  let mataAirLayerReal;
  let mataAirLayerThemed;
  let currentFilter = 'all';
  let currentOpacity = 0.65;
  let showMataAir = true;
  let isSyncing = false;

  const DEFAULT_CENTER = [-7.115, 110.92];
  const DEFAULT_ZOOM = 10;

  function createSatelliteLayer() {
    return L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      { attribution: '', maxZoom: 18 }
    );
  }

  function createSatelliteLabelsLayer() {
    return L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
      { attribution: '', maxZoom: 18 }
    );
  }

  function createOsmLayer() {
    return L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '',
      maxZoom: 19,
    });
  }

  function createTopoLayer() {
    return L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
      { attribution: '', maxZoom: 18 }
    );
  }

  function createEsriDarkLayer() {
    return L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
      { attribution: '', maxZoom: 16 }
    );
  }

  function initMaps() {
    const elReal = document.getElementById('leaflet-map-real');
    const elThemed = document.getElementById('leaflet-map-themed');
    if (!elReal || !elThemed) return;

    const satBaseReal = createSatelliteLayer();
    const satLabelsReal = createSatelliteLabelsLayer();
    const osmReal = createOsmLayer();
    const topoReal = createTopoLayer();

    mapReal = L.map('leaflet-map-real', {
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      layers: [satBaseReal, satLabelsReal],
      zoomControl: false,
      attributionControl: false,
    });
    L.control.zoom({ position: 'topright' }).addTo(mapReal);
    L.control
      .layers(
        {
          '🛰️ Citra Satelit Nyata': satBaseReal,
          '🗺️ OpenStreetMap': osmReal,
          '⛰️ Peta Topografi': topoReal,
        },
        { '🏷️ Nama Tempat & Jalan': satLabelsReal },
        { position: 'topright' }
      )
      .addTo(mapReal);

    const satBaseThemed = createSatelliteLayer();
    const esriDarkThemed = createEsriDarkLayer();
    const osmThemed = createOsmLayer();
    const topoThemed = createTopoLayer();

    mapThemed = L.map('leaflet-map-themed', {
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      layers: [satBaseThemed],
      zoomControl: false,
      attributionControl: false,
    });
    L.control.zoom({ position: 'topright' }).addTo(mapThemed);
    L.control
      .layers(
        {
          '🛰️ Citra Satelit': satBaseThemed,
          '🌙 Dark Canvas (Bersih)': esriDarkThemed,
          '🗺️ OpenStreetMap': osmThemed,
          '⛰️ Topografi': topoThemed,
        },
        null,
        { position: 'topright' }
      )
      .addTo(mapThemed);

    mapReal.on('move', () => {
      if (isSyncing) return;
      isSyncing = true;
      mapThemed.setView(mapReal.getCenter(), mapReal.getZoom(), { animate: false });
      isSyncing = false;
    });

    mapThemed.on('move', () => {
      if (isSyncing) return;
      isSyncing = true;
      mapReal.setView(mapThemed.getCenter(), mapThemed.getZoom(), { animate: false });
      isSyncing = false;
    });

    loadGeojsonData();
    loadMataAirData();
    setupControls();
  }

  function getSpringStyle(kategori) {
    switch (kategori) {
      case 'Masif':
        return { bg: '#06b6d4', ring: 'rgba(6, 182, 212, 0.5)', size: 30, badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40' };
      case 'Tinggi':
        return { bg: '#0ea5e9', ring: 'rgba(14, 165, 233, 0.45)', size: 27, badge: 'bg-sky-500/20 text-sky-300 border-sky-400/40' };
      case 'Menengah':
        return { bg: '#38bdf8', ring: 'rgba(56, 189, 248, 0.4)', size: 25, badge: 'bg-blue-500/20 text-blue-300 border-blue-400/40' };
      case 'Rendah':
        return { bg: '#6366f1', ring: 'rgba(99, 102, 241, 0.35)', size: 23, badge: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/40' };
      default:
        return { bg: '#334155', ring: 'rgba(148, 163, 184, 0.25)', size: 20, badge: 'bg-slate-700/40 text-slate-300 border-slate-600/50' };
    }
  }

  function createSpringDivIcon(props) {
    const st = getSpringStyle(props.kategori_debit);
    const jml = props.jumlah_mata_air || 0;
    const isZero = jml === 0;
    return L.divIcon({
      className: 'custom-spring-marker',
      html: `
        <div style="
          width:${st.size}px;
          height:${st.size}px;
          border-radius:9999px;
          background:${st.bg};
          border:2px ${isZero ? 'dashed #94a3b8' : 'solid #ffffff'};
          box-shadow:0 0 0 4px ${st.ring}, 0 4px 10px rgba(0,0,0,0.45);
          display:flex;
          align-items:center;
          justify-content:center;
          color:${isZero ? '#cbd5e1' : '#ffffff'};
          font-weight:800;
          font-size:10px;
          font-family:'Plus Jakarta Sans',sans-serif;
          cursor:pointer;
          opacity:${isZero ? '0.82' : '1'};
        " title="Mata Air Kec. ${props.WADMKC}: ${jml} Titik (${props.debit_mata_air})">
          ${isZero ? '0' : '💧' + jml}
        </div>
      `,
      iconSize: [st.size, st.size],
      iconAnchor: [st.size / 2, st.size / 2],
    });
  }

  function buildSpringPopup(p) {
    const st = getSpringStyle(p.kategori_debit);
    let statusBadge = 'badge-critical';
    if (p.Status_Air === 'Waspada') statusBadge = 'badge-warning';
    if (p.Status_Air === 'Aman') statusBadge = 'badge-safe';

    const list = Array.isArray(p.daftar_mata_air) ? p.daftar_mata_air : [];
    let listHtml = '';
    if (list.length > 0) {
      const itemsHtml = list
        .map((sp) => {
          const debText = sp.debit !== null && sp.debit !== undefined ? `${sp.debit.toLocaleString('id-ID')} L/dt` : '-';
          const mgmtColor = sp.dikelola === 'Sudah' ? 'text-emerald-400' : 'text-amber-400';
          return `
            <div class="flex items-start justify-between gap-2 py-1 border-b border-slate-800/80 last:border-0 text-[11px]">
              <div>
                <div class="font-semibold text-white">${sp.nama}</div>
                <div class="text-[10px] text-slate-400">Ds. ${sp.desa} • ${sp.peruntukan} • <span class="${mgmtColor}">${sp.dikelola} dikelola</span></div>
              </div>
              <span class="font-mono font-bold text-cyan-300 whitespace-nowrap">${debText}</span>
            </div>
          `;
        })
        .join('');

      listHtml = `
        <div class="mt-2 pt-1.5 border-t border-slate-700/80">
          <div class="text-[10px] uppercase tracking-wider text-sky-400 font-bold mb-1">
            Daftar Resmi SIMINFRA Bappeda (${list.length} Titik):
          </div>
          <div style="max-height:175px; overflow-y:auto; padding-right:4px;" class="bg-slate-900/90 rounded-lg px-2 py-1 border border-slate-800">
            ${itemsHtml}
          </div>
        </div>
      `;
    } else {
      listHtml = `
        <div class="bg-slate-900/80 border border-slate-800 rounded-lg p-2 mt-2 text-[11px] text-slate-300 leading-relaxed">
          <span class="text-amber-400 font-semibold block mb-0.5">Catatan SIMINFRA Bappeda:</span>
          Tidak terdapat titik mata air alami yang tercatat pada Kecamatan ${p.WADMKC}. Kebutuhan air mengandalkan ${p.sumber_air || 'pasokan eksternal/PDAM'}.
        </div>
      `;
    }

    return `
      <div class="p-3 font-sans min-w-[280px] max-w-[330px]">
        <div class="flex items-center justify-between gap-2 border-b border-slate-700 pb-2 mb-2">
          <div>
            <span class="text-[10px] uppercase tracking-wider text-cyan-400 font-bold block">💧 Data Resmi Mata Air Bappeda</span>
            <h4 class="font-bold text-base text-white font-heading leading-snug">Kec. ${p.WADMKC}</h4>
          </div>
          <span class="px-2 py-0.5 rounded text-xs font-semibold ${statusBadge}">${p.Status_Air}</span>
        </div>
        <div class="space-y-1.5 text-xs text-slate-300">
          <div class="flex justify-between items-center">
            <span class="text-slate-400">Mata Air Tersedia:</span>
            <span class="font-bold text-cyan-300">${p.jumlah_mata_air} Titik</span>
          </div>
          <div class="flex justify-between items-center">
            <span class="text-slate-400">Total Debit Terukur:</span>
            <span class="px-2 py-0.5 rounded text-[11px] font-semibold border ${st.badge}">${p.debit_mata_air} (${p.kategori_debit})</span>
          </div>
          <div class="flex justify-between items-center text-[11px]">
            <span class="text-slate-400">Status Pengelolaan:</span>
            <span class="text-slate-200 font-medium text-right ml-2">${p.kondisi_mata_air}</span>
          </div>
          ${listHtml}
        </div>
      </div>
    `;
  }

  function loadMataAirData() {
    if (window.mataAirData) {
      renderMataAir(window.mataAirData);
    } else {
      fetch('data/mata_air.geojson')
        .then((res) => res.json())
        .then((data) => {
          window.mataAirData = data;
          renderMataAir(data);
        })
        .catch((err) => console.warn('Fallback loading Mata Air GeoJSON:', err));
    }
  }

  function renderMataAir(data) {
    if (mataAirLayerReal) mapReal.removeLayer(mataAirLayerReal);
    if (mataAirLayerThemed) mapThemed.removeLayer(mataAirLayerThemed);

    if (!showMataAir || !data || !data.features) return;

    const markersReal = [];
    const markersThemed = [];

    data.features.forEach((feat) => {
      const p = feat.properties;
      const [lon, lat] = feat.geometry.coordinates;

      const mReal = L.marker([lat, lon], { icon: createSpringDivIcon(p), zIndexOffset: 500 });
      mReal.bindPopup(buildSpringPopup(p));
      mReal.bindTooltip(
        `<b>💧 Kec. ${p.WADMKC}</b><br><span style="font-size:11px;color:#38bdf8;">${p.jumlah_mata_air} Titik • ${p.debit_mata_air}</span>`,
        { direction: 'top', offset: [0, -10], className: 'glass-panel text-white' }
      );
      markersReal.push(mReal);

      if (currentFilter === 'all' || p.Status_Air === currentFilter) {
        const mThemed = L.marker([lat, lon], { icon: createSpringDivIcon(p), zIndexOffset: 500 });
        mThemed.bindPopup(buildSpringPopup(p));
        mThemed.bindTooltip(
          `<b>💧 Kec. ${p.WADMKC}</b><br><span style="font-size:11px;color:#38bdf8;">${p.jumlah_mata_air} Titik • ${p.debit_mata_air}</span>`,
          { direction: 'top', offset: [0, -10], className: 'glass-panel text-white' }
        );
        markersThemed.push(mThemed);
      }
    });

    mataAirLayerReal = L.layerGroup(markersReal).addTo(mapReal);
    mataAirLayerThemed = L.layerGroup(markersThemed).addTo(mapThemed);
  }

  function getColor(status) {
    switch (status) {
      case 'Kritis': return '#ef4444';
      case 'Waspada': return '#f59e0b';
      case 'Aman': return '#10b981';
      default: return '#64748b';
    }
  }

  function getBorderColor(status) {
    switch (status) {
      case 'Kritis': return '#fca5a5';
      case 'Waspada': return '#fcd34d';
      case 'Aman': return '#6ee7b7';
      default: return '#94a3b8';
    }
  }

  function styleThemedFeature(feature) {
    const status = feature.properties.Status_Air || 'N/A';
    return {
      fillColor: getColor(status),
      weight: 1.8,
      opacity: 0.95,
      color: getBorderColor(status),
      fillOpacity: currentOpacity,
    };
  }

  function styleRealFeature() {
    return {
      fillColor: '#000000',
      fillOpacity: 0.0,
      weight: 1.8,
      color: '#38bdf8',
      opacity: 0.85,
      dashArray: '3, 4',
    };
  }

  function loadGeojsonData() {
    if (window.groboganData) {
      renderGeojson(window.groboganData);
    } else {
      fetch('data/grobogan.geojson')
        .then((res) => res.json())
        .then((data) => renderGeojson(data))
        .catch((err) => console.warn('Fallback loading Grobogan GeoJSON:', err));
    }
  }

  function renderGeojson(data) {
    if (geojsonLayerReal) mapReal.removeLayer(geojsonLayerReal);
    geojsonLayerReal = L.geoJSON(data, {
      style: styleRealFeature,
      onEachFeature: (feature, layer) => {
        const p = feature.properties;
        const name = p.WADMKC || 'Kecamatan';
        layer.bindTooltip(
          `<b>Kec. ${name}</b><br><span style="font-size:11px;color:#94a3b8;">Citra Satelit Nyata</span>`,
          { sticky: true, className: 'glass-panel text-white' }
        );
      },
    }).addTo(mapReal);

    if (geojsonLayerThemed) mapThemed.removeLayer(geojsonLayerThemed);
    geojsonLayerThemed = L.geoJSON(data, {
      style: styleThemedFeature,
      filter: (feature) => {
        if (currentFilter === 'all') return true;
        return feature.properties.Status_Air === currentFilter;
      },
      onEachFeature: (feature, layer) => {
        const p = feature.properties;
        const name = p.WADMKC || 'Kecamatan';
        const status = p.Status_Air || 'N/A';
        const penduduk = p.penduduk ? p.penduduk.toLocaleString('id-ID') : '-';
        const defisit = p.defisit_air_lt
          ? (p.defisit_air_lt / 1000).toLocaleString('id-ID') + ' m³/hari'
          : '-';
        const desa = p.desa_kering || '-';
        const ndwi = p.ndwi !== undefined ? p.ndwi.toFixed(2) : '-';
        const sumberAir = p.sumber_air || '-';
        const jmlMataAir = p.jumlah_mata_air !== undefined ? p.jumlah_mata_air : 0;
        const namaMataAir = p.nama_mata_air || '-';
        const debitMataAir = p.debit_mata_air || '0 L/dt';

        let badgeClass = 'badge-critical';
        if (status === 'Waspada') badgeClass = 'badge-warning';
        if (status === 'Aman') badgeClass = 'badge-safe';

        const popupContent = `
          <div class="p-3 font-sans min-w-[260px]">
            <div class="flex items-center justify-between gap-2 border-b border-slate-700 pb-2 mb-2">
              <h4 class="font-bold text-base text-white font-heading">Kec. ${name}</h4>
              <span class="px-2 py-0.5 rounded text-xs font-semibold ${badgeClass}">${status}</span>
            </div>
            <div class="space-y-1.5 text-xs text-slate-300">
              <div class="flex justify-between items-center bg-slate-800/80 rounded px-2 py-1">
                <span class="text-sky-300 text-[11px] font-medium">Sumber Air:</span>
                <span class="font-semibold text-white text-[11px] text-right ml-2">${sumberAir}</span>
              </div>
              <div class="bg-cyan-950/60 border border-cyan-500/30 rounded-lg px-2.5 py-1.5 mb-1">
                <div class="flex justify-between items-center">
                  <span class="text-cyan-300 text-[11px] font-bold">💧 Mata Air Bappeda:</span>
                  <span class="font-bold text-white text-[11px]">${jmlMataAir} Titik</span>
                </div>
                <div class="text-[11px] text-slate-200 font-medium mt-0.5">${namaMataAir}</div>
                <div class="text-[10px] text-cyan-300 mt-0.5">Total Debit: <b>${debitMataAir}</b></div>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-400">Penduduk Terdampak:</span>
                <span class="font-semibold text-white">${penduduk} jiwa</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-400">Defisit Air Bersih:</span>
                <span class="font-semibold text-amber-300">${defisit}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-400">Desa Rawan Kering:</span>
                <span class="font-medium text-red-300">${desa} Desa</span>
              </div>
              <div class="flex justify-between border-t border-slate-800 pt-1 mt-1 text-[11px]">
                <span class="text-slate-400">Indeks NDWI:</span>
                <span class="font-mono ${p.ndwi < 0 ? 'text-red-400' : 'text-emerald-400'}">${ndwi}</span>
              </div>
            </div>
          </div>
        `;
        layer.bindPopup(popupContent);

        layer.on({
          mouseover: (e) => {
            const l = e.target;
            l.setStyle({
              weight: 3.5,
              color: '#ffffff',
              fillOpacity: Math.min(1.0, currentOpacity + 0.25),
            });
            l.bringToFront();
            updateHoverCard(p);
          },
          mouseout: (e) => {
            geojsonLayerThemed.resetStyle(e.target);
          },
        });
      },
    }).addTo(mapThemed);

    mapThemed.fitBounds(geojsonLayerThemed.getBounds(), { padding: [15, 15] });
    mapReal.fitBounds(geojsonLayerReal.getBounds(), { padding: [15, 15] });

    populateSearchOptions(data.features);
  }

  function updateHoverCard(p) {
    const infoCard = document.getElementById('map-hover-info');
    if (!infoCard) return;

    if (!p) {
      infoCard.innerHTML = '<div class="text-[11px] text-slate-400">Sorot kursor ke wilayah kecamatan pada peta.</div>';
      return;
    }

    let badgeClass = 'badge-critical';
    if (p.Status_Air === 'Waspada') badgeClass = 'badge-warning';
    if (p.Status_Air === 'Aman') badgeClass = 'badge-safe';

    const sumberAir = p.sumber_air || '-';
    const jmlMataAir = p.jumlah_mata_air !== undefined ? p.jumlah_mata_air : 0;
    const debitMataAir = p.debit_mata_air || '0 L/dt';
    infoCard.innerHTML = `
      <div class="flex items-center justify-between mb-1">
        <span class="text-xs font-bold text-white font-heading">Kec. ${p.WADMKC}</span>
        <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold ${badgeClass}">${p.Status_Air}</span>
      </div>
      <div class="text-[10px] text-sky-300 bg-slate-900/90 px-1.5 py-0.5 rounded border border-sky-900/40 truncate mb-1">
        ${sumberAir}
      </div>
      <div class="text-[10px] text-cyan-300 bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-500/30 truncate mb-1">
        💧 ${jmlMataAir} Mata Air • ${debitMataAir}
      </div>
      <div class="grid grid-cols-2 gap-1.5 text-[10px] text-slate-300">
        <div class="bg-slate-900/80 p-1 rounded">
          <span class="text-slate-400 block text-[9px]">Defisit Air:</span>
          <span class="font-semibold text-amber-300">${p.defisit_air_lt ? (p.defisit_air_lt / 1000).toLocaleString('id-ID') + ' m³' : '-'}</span>
        </div>
        <div class="bg-slate-900/80 p-1 rounded">
          <span class="text-slate-400 block text-[9px]">Desa Rawan:</span>
          <span class="font-semibold text-red-300">${p.desa_kering || '-'} Desa</span>
        </div>
      </div>
    `;
  }

  function populateSearchOptions(features) {
    const searchSelect = document.getElementById('map-search-select');
    if (!searchSelect || searchSelect.dataset.populated === 'true') return;

    searchSelect.innerHTML = '<option value="">Cari / Pilih Kecamatan...</option>';
    const sorted = [...features].sort((a, b) =>
      (a.properties.WADMKC || '').localeCompare(b.properties.WADMKC || '')
    );

    sorted.forEach((f) => {
      const opt = document.createElement('option');
      opt.value = f.properties.WADMKC;
      opt.textContent = `${f.properties.WADMKC} (${f.properties.Status_Air})`;
      searchSelect.appendChild(opt);
    });
    searchSelect.dataset.populated = 'true';

    searchSelect.addEventListener('change', (e) => {
      const selectedName = e.target.value;
      if (!selectedName) {
        mapThemed.setView(DEFAULT_CENTER, DEFAULT_ZOOM);
        return;
      }

      geojsonLayerThemed.eachLayer((layer) => {
        if (layer.feature.properties.WADMKC === selectedName) {
          mapThemed.fitBounds(layer.getBounds(), { maxZoom: 13, padding: [40, 40] });
          layer.openPopup();
          layer.setStyle({ weight: 4, color: '#ffffff', fillOpacity: 0.95 });
        } else {
          geojsonLayerThemed.resetStyle(layer);
        }
      });
    });
  }

  function setupControls() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) =>
          b.classList.remove('bg-sky-500/20', 'text-sky-400', 'border-sky-500/40')
        );
        btn.classList.add('bg-sky-500/20', 'text-sky-400', 'border-sky-500/40');

        currentFilter = btn.dataset.status;
        if (window.groboganData) renderGeojson(window.groboganData);
        if (window.mataAirData) renderMataAir(window.mataAirData);
      });
    });

    const toggleMataAirBtn = document.getElementById('btn-toggle-mata-air');
    if (toggleMataAirBtn) {
      toggleMataAirBtn.addEventListener('click', () => {
        showMataAir = !showMataAir;
        if (showMataAir) {
          toggleMataAirBtn.classList.add('bg-cyan-500/20', 'text-cyan-300', 'border-cyan-400/50');
          toggleMataAirBtn.classList.remove('bg-slate-900/60', 'text-slate-400', 'border-slate-700');
        } else {
          toggleMataAirBtn.classList.remove('bg-cyan-500/20', 'text-cyan-300', 'border-cyan-400/50');
          toggleMataAirBtn.classList.add('bg-slate-900/60', 'text-slate-400', 'border-slate-700');
        }
        if (window.mataAirData) renderMataAir(window.mataAirData);
      });
    }

    const opacitySlider = document.getElementById('polygon-opacity-slider');
    const opacityLabel = document.getElementById('opacity-val-label');
    if (opacitySlider && opacityLabel) {
      opacitySlider.addEventListener('input', (e) => {
        const val = e.target.value;
        currentOpacity = val / 100;
        opacityLabel.textContent = `${val}%`;
        if (geojsonLayerThemed) {
          geojsonLayerThemed.eachLayer((layer) => {
            layer.setStyle({ fillOpacity: currentOpacity });
          });
        }
      });
    }

    const btnSplit = document.getElementById('btn-mode-split');
    const btnThemed = document.getElementById('btn-mode-themed');
    const btnReal = document.getElementById('btn-mode-real');
    const dualWrapper = document.getElementById('dual-map-wrapper');
    const containerReal = document.getElementById('container-map-real');
    const containerThemed = document.getElementById('container-map-themed');

    function setActiveBtn(btn) {
      [btnSplit, btnThemed, btnReal].forEach((b) => {
        if (!b) return;
        b.classList.remove('bg-sky-500/20', 'text-sky-400', 'border-sky-500/50', 'font-bold');
        b.classList.add('bg-slate-900/60', 'text-slate-300', 'border-slate-700', 'font-semibold');
      });
      btn.classList.add('bg-sky-500/20', 'text-sky-400', 'border-sky-500/50', 'font-bold');
      btn.classList.remove('bg-slate-900/60', 'text-slate-300', 'border-slate-700', 'font-semibold');
    }

    if (btnSplit && btnThemed && btnReal && dualWrapper && containerReal && containerThemed) {
      btnSplit.addEventListener('click', () => {
        setActiveBtn(btnSplit);
        dualWrapper.className = 'grid grid-cols-1 lg:grid-cols-2 gap-4';
        containerReal.classList.remove('hidden');
        containerThemed.classList.remove('hidden');
        setTimeout(() => {
          mapReal.invalidateSize();
          mapThemed.invalidateSize();
        }, 150);
      });

      btnThemed.addEventListener('click', () => {
        setActiveBtn(btnThemed);
        dualWrapper.className = 'grid grid-cols-1 gap-4';
        containerReal.classList.add('hidden');
        containerThemed.classList.remove('hidden');
        setTimeout(() => mapThemed.invalidateSize(), 150);
      });

      btnReal.addEventListener('click', () => {
        setActiveBtn(btnReal);
        dualWrapper.className = 'grid grid-cols-1 gap-4';
        containerThemed.classList.add('hidden');
        containerReal.classList.remove('hidden');
        setTimeout(() => mapReal.invalidateSize(), 150);
      });
    }

    const resetBtn = document.getElementById('btn-reset-map');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (geojsonLayerThemed) {
          mapThemed.fitBounds(geojsonLayerThemed.getBounds(), { padding: [15, 15] });
        } else {
          mapThemed.setView(DEFAULT_CENTER, DEFAULT_ZOOM);
        }
      });
    }

    const tabWebGIS = document.getElementById('tab-webgis-btn');
    const tabQGIS = document.getElementById('tab-qgis-btn');
    const viewWebGIS = document.getElementById('view-webgis');
    const viewQGIS = document.getElementById('view-qgis');

    if (tabWebGIS && tabQGIS && viewWebGIS && viewQGIS) {
      tabWebGIS.addEventListener('click', () => {
        tabWebGIS.classList.add('active');
        tabQGIS.classList.remove('active');
        viewWebGIS.classList.remove('hidden');
        viewQGIS.classList.add('hidden');
        setTimeout(() => {
          mapReal && mapReal.invalidateSize();
          mapThemed && mapThemed.invalidateSize();
        }, 150);
      });

      tabQGIS.addEventListener('click', () => {
        tabQGIS.classList.add('active');
        tabWebGIS.classList.remove('active');
        viewQGIS.classList.remove('hidden');
        viewWebGIS.classList.add('hidden');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMaps);
  } else {
    initMaps();
  }
})();
