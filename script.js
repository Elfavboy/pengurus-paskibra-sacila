// ============================================================================
// ADAPTER SERVER (GOOGLE APPS SCRIPT + FETCH WEB APP + SIMULASI LOKAL)
// ============================================================================
const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycby7CVqcX_A22inWPPLbE6ySrU8qIHHnW_R6kXJj3VuJiifL_rtn8Z3BiKxM81vHaKBnBg/exec';
const isGasEnvironment = (typeof google !== 'undefined' && google.script && google.script.run);

const mockDatabase = {
    users: [
        { id: 'USR-1', username: 'admin', password: 'admin123', nama: 'Administrator Utama', role: 'Admin', status: 'Aktif' },
        { id: 'USR-2', username: 'sekre', password: '123', nama: 'Sekretaris Paskibra', role: 'Sekretaris', status: 'Aktif' },
        { id: 'USR-3', username: 'bendahara', password: '123', nama: 'Bendahara Paskibra', role: 'Bendahara', status: 'Aktif' },
        { id: 'USR-4', username: 'peralatan', password: '123', nama: 'Logistik & Peralatan', role: 'Peralatan', status: 'Aktif' }
    ],
    anggota: [
        { id: 'ANG-1', nama: 'Ahmad Fauzi', kelas: 'XI MIPA 1', jabatan: 'Komandan Satuan', no_hp: '081234567890', status: 'Aktif' },
        { id: 'ANG-2', nama: 'Siti Nurhaliza', kelas: 'XI MIPA 2', jabatan: 'Sekretaris Umum', no_hp: '081298765432', status: 'Aktif' },
        { id: 'ANG-3', nama: 'Rizky Pratama', kelas: 'X-3', jabatan: 'Anggota', no_hp: '085712341234', status: 'Aktif' },
        { id: 'ANG-4', nama: 'Bagas Saputra', kelas: 'XI MIPA 1', jabatan: 'Bidang Peralatan', no_hp: '081355667788', status: 'Aktif' },
        { id: 'ANG-5', nama: 'Nadia Putri', kelas: 'X-3', jabatan: 'Anggota', no_hp: '085611223344', status: 'Aktif' }
    ],
    absensi: [
        { nama: 'Ahmad Fauzi', kelas: 'XI MIPA 1', '2026-11-20 - Latihan PBB Dasar': 'H', '2026-11-27 - Formasi Pengibaran': 'H', '2026-12-04 - Latihan Rutin PBB': 'H' },
        { nama: 'Siti Nurhaliza', kelas: 'XI MIPA 2', '2026-11-20 - Latihan PBB Dasar': 'H', '2026-11-27 - Formasi Pengibaran': 'I', '2026-12-04 - Latihan Rutin PBB': 'H' },
        { nama: 'Rizky Pratama', kelas: 'X-3', '2026-11-20 - Latihan PBB Dasar': 'H', '2026-11-27 - Formasi Pengibaran': 'H', '2026-12-04 - Latihan Rutin PBB': 'I' },
        { nama: 'Bagas Saputra', kelas: 'XI MIPA 1', '2026-11-20 - Latihan PBB Dasar': 'S', '2026-11-27 - Formasi Pengibaran': 'H', '2026-12-04 - Latihan Rutin PBB': 'H' },
        { nama: 'Nadia Putri', kelas: 'X-3', '2026-11-20 - Latihan PBB Dasar': 'H', '2026-11-27 - Formasi Pengibaran': 'A', '2026-12-04 - Latihan Rutin PBB': 'H' }
    ],
    surat: [
        { id: 'SRT-1', jenis: 'Masuk', nomor: '045/OSIS-SMAN1C/XI/2026', tanggal: '2026-11-28', perihal: 'Undangan Rapat Koordinasi Classmeeting', pihak: 'OSIS SMAN 1 Cilamaya', link: 'https://drive.google.com' },
        { id: 'SRT-2', jenis: 'Keluar', nomor: '014/PASKIB-SMAN1C/XII/2026', tanggal: '2026-12-01', perihal: 'Permohonan Izin Pemakaian Lapangan Upacara', pihak: 'Wakasek Sarpras', link: '' }
    ],
    notulen: [
        { id: 'NOT-1', tanggal: '2026-12-02', agenda: 'Evaluasi Latihan & Persiapan Lomba LKBB', pimpinan: 'Ahmad Fauzi', jumlah_hadir: 28, isi: 'Membahas jadwal latihan tambahan hari Kamis dan pengecekan kelengkapan atribut.', kesimpulan: 'Latihan tambahan dimulai pukul 15.30 WIB.' }
    ],
    piket: [
        { nama: 'Ahmad Fauzi', kelas: 'XI MIPA 1', '2026-11-23 - Upacara Bendera Senin': 'H', '2026-12-07 - Upacara Bendera Senin': 'J' },
        { nama: 'Siti Nurhaliza', kelas: 'XI MIPA 2', '2026-11-23 - Upacara Bendera Senin': 'H', '2026-12-07 - Upacara Bendera Senin': 'J' },
        { nama: 'Rizky Pratama', kelas: 'X-3', '2026-11-23 - Upacara Bendera Senin': 'H', '2026-12-07 - Upacara Bendera Senin': 'J' },
        { nama: 'Bagas Saputra', kelas: 'XI MIPA 1', '2026-11-23 - Upacara Bendera Senin': 'I', '2026-12-07 - Upacara Bendera Senin': 'J' },
        { nama: 'Nadia Putri', kelas: 'X-3', '2026-11-23 - Upacara Bendera Senin': '-', '2026-12-07 - Upacara Bendera Senin': '-' }
    ],
    kas: [
        { id: 'KAS-1', tanggal: '2026-12-01', jenis: 'Pemasukan', kategori: 'Iuran Kas', keterangan: 'Iuran rutin anggota bulan Desember', nominal: 450000, link_bukti: 'https://drive.google.com', dicatat_oleh: 'Bendahara' },
        { id: 'KAS-2', tanggal: '2026-12-03', jenis: 'Pengeluaran', kategori: 'Perlengkapan', keterangan: 'Pembelian sarung tangan putih 1 lusin', nominal: 120000, link_bukti: '', dicatat_oleh: 'Bendahara' }
    ],
    iuran: [
        { nama: 'Ahmad Fauzi', kelas: 'XI MIPA 1', '2026-11-20 - Iuran Rutin': 10000, '2026-12-04 - Kas Latihan': 15000 },
        { nama: 'Siti Nurhaliza', kelas: 'XI MIPA 2', '2026-11-20 - Iuran Rutin': 10000, '2026-12-04 - Kas Latihan': 15000 },
        { nama: 'Rizky Pratama', kelas: 'X-3', '2026-11-20 - Iuran Rutin': 0, '2026-12-04 - Kas Latihan': 10000 },
        { nama: 'Bagas Saputra', kelas: 'XI MIPA 1', '2026-11-20 - Iuran Rutin': 10000, '2026-12-04 - Kas Latihan': 0 },
        { nama: 'Nadia Putri', kelas: 'X-3', '2026-11-20 - Iuran Rutin': 5000, '2026-12-04 - Kas Latihan': 15000 }
    ],
    inventaris: [
        { id: 'INV-1', nama: 'Bendera Merah Putih Latihan', kategori: 'Bendera', total: 4, tersedia: 3, kondisi: 'Baik', lokasi: 'Lemari Logistik A' },
        { id: 'INV-2', nama: 'Seragam PDU Lengkap', kategori: 'Seragam', total: 18, tersedia: 18, kondisi: 'Baik', lokasi: 'Lemari Gantung 1' },
        { id: 'INV-3', nama: 'Tongkat Komando', kategori: 'Atribut', total: 2, tersedia: 2, kondisi: 'Rusak Ringan', lokasi: 'Rak Peralatan' }
    ],
    peminjaman: [
        { id: 'PJM-1', id_barang: 'INV-1', nama_barang: 'Bendera Merah Putih Latihan', jumlah: 1, peminjam: 'OSIS SMAN 1 Cilamaya', keperluan: 'Latihan Upacara Pembukaan', tgl_pinjam: '2026-12-04', tgl_kembali: '', status: 'Dipinjam' }
    ],
    kerusakan: [
        { id: 'RSK-1', tanggal: '2026-11-29', id_barang: 'INV-3', nama_barang: 'Tongkat Komando', jumlah: 1, deskripsi: 'Ujung pegangan logam sedikit penyok', tindak_lanjut: 'Menunggu' }
    ]
};

/**
 * Memanggil fungsi backend di code.gs:
 * 1. Jika dijalankan di dalam Web App Google Apps Script -> gunakan google.script.run
 * 2. Jika dijalankan dari hosting eksternal (GitHub Pages / Lokal) -> gunakan fetch POST ke GAS_WEB_APP_URL
 * 3. Jika keduanya belum dikonfigurasi -> gunakan mockDatabase untuk preview
 */
function callServer(fnName, ...args) {
    // 1. Prioritas utama: lingkungan native Google Apps Script (HtmlService)
    if (isGasEnvironment) {
        return new Promise((resolve, reject) => {
            try {
                google.script.run
                    .withSuccessHandler(res => resolve(res))
                    .withFailureHandler(err => reject(new Error(err && err.message ? err.message : String(err))))
                    [fnName](...args);
            } catch (err) {
                reject(err);
            }
        });
    }

    // 2. Hosting eksternal: kirim HTTP POST ke endpoint doPost(e) di code.gs
    if (GAS_WEB_APP_URL && GAS_WEB_APP_URL.startsWith('https://script.google.com/') && !GAS_WEB_APP_URL.includes('PASTE_ID')) {
        return fetch(GAS_WEB_APP_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8'
            },
            body: JSON.stringify({
                action: fnName,
                args: args
            })
        })
        .then(async response => {
            if (!response.ok) {
                throw new Error('HTTP Error: ' + response.status);
            }
            const text = await response.text();
            try {
                return JSON.parse(text);
            } catch (parseErr) {
                throw new Error('Respons server bukan JSON yang valid.');
            }
        });
    }

    // 3. Fallback: simulasi lokal (mockDatabase) untuk preview tanpa backend
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                if (fnName === 'loginUser') {
                    const [u, p] = args;
                    const found = mockDatabase.users.find(x => x.username.toLowerCase() === String(u).trim().toLowerCase());
                    if (!found) return resolve({ success: false, message: 'Username tidak ditemukan. (Preview: coba admin / admin123)' });
                    if (found.status !== 'Aktif') return resolve({ success: false, message: 'Akun dinonaktifkan.' });
                    if (found.password !== p) return resolve({ success: false, message: 'Password salah. (Preview: admin123)' });
                    return resolve({ success: true, message: 'Login berhasil!', token: 'MOCK-' + found.id, user: { id: found.id, username: found.username, nama: found.nama, role: found.role } });
                }
                if (fnName === 'logoutUser') return resolve({ success: true });
                if (fnName === 'getDashboardSummary') {
                    const masuk = mockDatabase.kas.filter(k => k.jenis === 'Pemasukan').reduce((s, k) => s + Number(k.nominal), 0);
                    const keluar = mockDatabase.kas.filter(k => k.jenis === 'Pengeluaran').reduce((s, k) => s + Number(k.nominal), 0);
                    const baik = mockDatabase.inventaris.filter(b => b.kondisi === 'Baik').reduce((s, b) => s + Number(b.total), 0);
                    const rusak = mockDatabase.inventaris.filter(b => b.kondisi !== 'Baik').reduce((s, b) => s + Number(b.total), 0);
                    const validAbsen = mockDatabase.absensi.filter(a => a.status && a.status !== '-');
                    const totalAbsen = validAbsen.length;
                    const hadirCount = validAbsen.filter(a => a.status === 'Hadir' || a.status === 'H').length;
                    const persenHadir = totalAbsen > 0 ? Math.round((hadirCount / totalAbsen) * 100) : 0;
                    return resolve({
                        success: true,
                        data: { totalAnggotaAktif: mockDatabase.anggota.filter(a => a.status === 'Aktif').length, persenHadir, totalMasuk: masuk, totalKeluar: keluar, saldoKas: masuk - keluar, barangBaik: baik, barangRusak: rusak }
                    });
                }
                if (fnName === 'getUsers') return resolve({ success: true, data: mockDatabase.users.map(({ password, ...r }) => r) });
                if (fnName === 'saveUser') {
                    const [, p] = args;
                    if (!p.id) mockDatabase.users.push({ id: 'USR-' + Date.now(), ...p });
                    else {
                        const i = mockDatabase.users.findIndex(x => x.id === p.id);
                        if (i > -1) mockDatabase.users[i] = { ...mockDatabase.users[i], ...p, password: p.password || mockDatabase.users[i].password };
                    }
                    return resolve({ success: true, message: 'Akun disimpan.' });
                }
                if (fnName === 'deleteUser') {
                    mockDatabase.users = mockDatabase.users.filter(x => x.id !== args[1]);
                    return resolve({ success: true, message: 'Akun dihapus.' });
                }

                // Sekretaris Mock API
                if (fnName === 'getAnggota') return resolve({ success: true, data: [...mockDatabase.anggota] });
                if (fnName === 'saveAnggota') {
                    const [, p] = args;
                    if (!p.id) mockDatabase.anggota.push({ ...p, id: 'ANG-' + Date.now() });
                    else {
                        const i = mockDatabase.anggota.findIndex(x => x.id === p.id);
                        if (i > -1) mockDatabase.anggota[i] = p;
                    }
                    return resolve({ success: true, message: 'Data anggota tersimpan.' });
                }
                if (fnName === 'deleteAnggota') {
                    mockDatabase.anggota = mockDatabase.anggota.filter(x => x.id !== args[1]);
                    return resolve({ success: true, message: 'Data anggota dihapus.' });
                }

                if (fnName === 'getAbsensi') return resolve({ success: true, data: [...mockDatabase.absensi] });
                if (fnName === 'createAbsensiSession') {
                    const [, p] = args;
                    const sessionKey = `${p.tanggal} - ${p.kegiatan}`;
                    const sudahAda = mockDatabase.absensi.some(row => Object.prototype.hasOwnProperty.call(row, sessionKey));
                    if (sudahAda) return resolve({ success: false, message: `Sesi "${p.kegiatan}" pada tanggal ${p.tanggal} sudah ada.` });
                    const aktif = mockDatabase.anggota.filter(a => a.status === 'Aktif');
                    if (aktif.length === 0) return resolve({ success: false, message: 'Tidak ada anggota aktif di database.' });
                    aktif.forEach(a => {
                        let row = mockDatabase.absensi.find(r => r.nama === a.nama);
                        if (!row) {
                            row = { nama: a.nama, kelas: a.kelas || '-' };
                            mockDatabase.absensi.push(row);
                        }
                        row[sessionKey] = '-';
                    });
                    return resolve({ success: true, message: `Sesi "${p.kegiatan}" berhasil dibuat untuk ${aktif.length} anggota.` });
                }
                if (fnName === 'saveAbsensiBatch') {
                    const [, p] = args;
                    const sessionKey = `${p.tanggal} - ${p.kegiatan}`;
                    let updated = 0;
                    p.items.forEach(it => {
                        const nama = it.nama_anggota || (mockDatabase.anggota.find(a => a.id === it.id_anggota) || {}).nama || '';
                        const kelas = (mockDatabase.anggota.find(a => a.id === it.id_anggota || a.nama === nama) || {}).kelas || '-';
                        let row = mockDatabase.absensi.find(r => r.nama === nama);
                        if (!row) {
                            row = { nama, kelas };
                            mockDatabase.absensi.push(row);
                        }
                        row[sessionKey] = it.status === '-' ? '-' : normalizeAbsenCode(it.status);
                        updated++;
                    });
                    return resolve({ success: true, message: `Berhasil menyimpan ${updated} data kehadiran sesi.` });
                }
                if (fnName === 'saveAbsensiSingle') {
                    const [, p] = args;
                    const sessionKey = `${p.tanggal} - ${p.kegiatan}`;
                    const nama = p.nama_anggota || (mockDatabase.anggota.find(a => a.id === p.id_anggota) || {}).nama || '';
                    const kelas = (mockDatabase.anggota.find(a => a.id === p.id_anggota || a.nama === nama) || {}).kelas || '-';
                    let row = mockDatabase.absensi.find(r => r.nama === nama);
                    if (!row) {
                        row = { nama, kelas };
                        mockDatabase.absensi.push(row);
                    }
                    const code = p.status === '-' ? '-' : normalizeAbsenCode(p.status);
                    row[sessionKey] = code;
                    return resolve({ success: true, message: 'Status absensi diperbarui.', item: { id: `${p.id_anggota}__${p.tanggal}__${p.kegiatan}`, id_anggota: p.id_anggota, nama_anggota: nama, kelas, tanggal: p.tanggal, kegiatan: p.kegiatan, status: code, keterangan: p.keterangan || '' } });
                }
                if (fnName === 'updateAbsensiSingle') {
                    const [, p] = args;
                    const sessionKey = `${p.tanggal} - ${p.kegiatan}`;
                    const row = mockDatabase.absensi.find(r => r.nama === p.nama_anggota);
                    if (row) row[sessionKey] = p.status === '-' ? '-' : normalizeAbsenCode(p.status);
                    return resolve({ success: true, message: 'Data absensi diperbarui.' });
                }
                if (fnName === 'deleteAbsensi') {
                    return resolve({ success: true, message: 'Catatan absensi dihapus.' });
                }
                if (fnName === 'deleteAbsensiSession') {
                    const [, tgl, keg] = args;
                    const sessionKey = `${tgl} - ${keg}`;
                    let deleted = 0;
                    mockDatabase.absensi.forEach(row => {
                        if (Object.prototype.hasOwnProperty.call(row, sessionKey)) {
                            delete row[sessionKey];
                            deleted++;
                        }
                    });
                    return resolve({ success: true, message: `Sesi "${keg}" (${deleted} kolom) dihapus.` });
                }
                if (fnName === 'saveAbsensiBatch') {
                    const [, p] = args;
                    let updated = 0;
                    p.items.forEach((it, idx) => {
                        const existingIdx = mockDatabase.absensi.findIndex(x =>
                            (it.id && x.id === it.id) ||
                            (x.tanggal === p.tanggal && x.kegiatan === p.kegiatan && x.id_anggota === it.id_anggota)
                        );
                        if (existingIdx > -1) {
                            mockDatabase.absensi[existingIdx] = {
                                ...mockDatabase.absensi[existingIdx],
                                status: it.status,
                                keterangan: it.keterangan || ''
                            };
                        } else {
                            mockDatabase.absensi.unshift({
                                id: 'ABS-' + (Date.now() + idx),
                                tanggal: p.tanggal,
                                kegiatan: p.kegiatan,
                                ...it
                            });
                        }
                        updated++;
                    });
                    return resolve({ success: true, message: `Berhasil menyimpan ${updated} data kehadiran sesi.` });
                }
                if (fnName === 'saveAbsensiSingle') {
                    const [, p] = args;
                    const idx = mockDatabase.absensi.findIndex(x =>
                        (p.id && x.id === p.id) ||
                        (x.tanggal === p.tanggal && x.kegiatan === p.kegiatan && x.id_anggota === p.id_anggota)
                    );
                    if (idx > -1) {
                        mockDatabase.absensi[idx] = { ...mockDatabase.absensi[idx], ...p };
                        return resolve({ success: true, message: 'Status absensi diperbarui.', item: mockDatabase.absensi[idx] });
                    } else {
                        const created = { id: 'ABS-' + Date.now(), ...p };
                        mockDatabase.absensi.unshift(created);
                        return resolve({ success: true, message: 'Status absensi dicatat.', item: created });
                    }
                }
                if (fnName === 'updateAbsensiSingle') {
                    const [, p] = args;
                    const i = mockDatabase.absensi.findIndex(x => x.id === p.id);
                    if (i > -1) mockDatabase.absensi[i] = { ...mockDatabase.absensi[i], ...p };
                    return resolve({ success: true, message: 'Data absensi diperbarui.' });
                }
                if (fnName === 'deleteAbsensi') {
                    mockDatabase.absensi = mockDatabase.absensi.filter(x => x.id !== args[1]);
                    return resolve({ success: true, message: 'Catatan absensi dihapus.' });
                }
                if (fnName === 'deleteAbsensiSession') {
                    const [, tgl, keg] = args;
                    const before = mockDatabase.absensi.length;
                    mockDatabase.absensi = mockDatabase.absensi.filter(x => !(x.tanggal === tgl && x.kegiatan === keg));
                    const deleted = before - mockDatabase.absensi.length;
                    return resolve({ success: true, message: `Sesi "${keg}" (${deleted} catatan) dihapus.` });
                }

                if (fnName === 'getSurat') return resolve({ success: true, data: [...mockDatabase.surat] });
                if (fnName === 'saveSurat') {
                    const [, p] = args;
                    if (!p.id) mockDatabase.surat.unshift({ ...p, id: 'SRT-' + Date.now() });
                    else {
                        const i = mockDatabase.surat.findIndex(x => x.id === p.id);
                        if (i > -1) mockDatabase.surat[i] = p;
                    }
                    return resolve({ success: true, message: 'Data surat disimpan.' });
                }
                if (fnName === 'deleteSurat') {
                    mockDatabase.surat = mockDatabase.surat.filter(x => x.id !== args[1]);
                    return resolve({ success: true, message: 'Data surat dihapus.' });
                }

                if (fnName === 'getNotulen') return resolve({ success: true, data: [...mockDatabase.notulen] });
                if (fnName === 'saveNotulen') {
                    const [, p] = args;
                    if (!p.id) mockDatabase.notulen.unshift({ ...p, id: 'NOT-' + Date.now() });
                    else {
                        const i = mockDatabase.notulen.findIndex(x => x.id === p.id);
                        if (i > -1) mockDatabase.notulen[i] = p;
                    }
                    return resolve({ success: true, message: 'Notulen disimpan.' });
                }
                if (fnName === 'deleteNotulen') {
                    mockDatabase.notulen = mockDatabase.notulen.filter(x => x.id !== args[1]);
                    return resolve({ success: true, message: 'Notulen dihapus.' });
                }

                if (fnName === 'getPiket') return resolve({ success: true, data: [...mockDatabase.piket] });
                if (fnName === 'savePiketBatch') {
                    const [, p] = args;
                    const sessionKey = `${p.tanggal} - ${p.kegiatan}`;
                    p.items.forEach(it => {
                        const nama = it.nama_anggota || (mockDatabase.anggota.find(a => a.id === it.id_anggota) || {}).nama || '';
                        const kelas = (mockDatabase.anggota.find(a => a.id === it.id_anggota || a.nama === nama) || {}).kelas || '-';
                        let row = mockDatabase.piket.find(r => r.nama === nama);
                        if (!row) {
                            row = { nama, kelas };
                            mockDatabase.piket.push(row);
                        }
                        row[sessionKey] = it.status || '-';
                    });
                    return resolve({ success: true, message: `Berhasil menyimpan ${p.items.length} data piket bendera.` });
                }
                if (fnName === 'savePiketSingle') {
                    const [, p] = args;
                    const sessionKey = `${p.tanggal} - ${p.kegiatan}`;
                    const nama = p.nama_anggota || (mockDatabase.anggota.find(a => a.id === p.id_anggota) || {}).nama || '';
                    const kelas = (mockDatabase.anggota.find(a => a.id === p.id_anggota || a.nama === nama) || {}).kelas || '-';
                    let row = mockDatabase.piket.find(r => r.nama === nama);
                    if (!row) {
                        row = { nama, kelas };
                        mockDatabase.piket.push(row);
                    }
                    row[sessionKey] = p.status || '-';
                    return resolve({ success: true, message: 'Status piket bendera diperbarui.', item: { id: `${p.id_anggota}__${p.tanggal}__${p.kegiatan}`, id_anggota: p.id_anggota, nama_anggota: nama, kelas, tanggal: p.tanggal, kegiatan: p.kegiatan, status: p.status || '-', keterangan: p.keterangan || '' } });
                }
                if (fnName === 'updatePiketSingle') {
                    const [, p] = args;
                    const sessionKey = `${p.tanggal} - ${p.kegiatan}`;
                    const row = mockDatabase.piket.find(r => r.nama === p.nama_anggota);
                    if (row) row[sessionKey] = p.status || '-';
                    return resolve({ success: true, message: 'Catatan piket bendera diperbarui.' });
                }
                if (fnName === 'deletePiket') {
                    return resolve({ success: true, message: 'Catatan piket bendera dihapus.' });
                }
                if (fnName === 'deletePiketSession') {
                    const [, tgl, keg] = args;
                    const sessionKey = `${tgl} - ${keg}`;
                    let deleted = 0;
                    mockDatabase.piket.forEach(row => {
                        if (Object.prototype.hasOwnProperty.call(row, sessionKey)) {
                            delete row[sessionKey];
                            deleted++;
                        }
                    });
                    return resolve({ success: true, message: `Sesi "${keg}" (${deleted} kolom) dihapus.` });
                }
                    });
                    return resolve({ success: true, message: `Berhasil menyimpan ${p.items.length} data piket bendera.` });
                }
                if (fnName === 'savePiketSingle') {
                    const [, p] = args;
                    const idx = mockDatabase.piket.findIndex(x =>
                        (p.id && x.id === p.id) ||
                        (x.tanggal === p.tanggal && x.kegiatan === p.kegiatan && x.id_anggota === p.id_anggota)
                    );
                    if (idx > -1) {
                        mockDatabase.piket[idx] = { ...mockDatabase.piket[idx], ...p };
                        return resolve({ success: true, message: 'Status piket bendera diperbarui.', item: mockDatabase.piket[idx] });
                    } else {
                        const created = { id: 'PKT-' + Date.now(), ...p };
                        mockDatabase.piket.unshift(created);
                        return resolve({ success: true, message: 'Status piket bendera dicatat.', item: created });
                    }
                }
                if (fnName === 'updatePiketSingle') {
                    const [, p] = args;
                    const i = mockDatabase.piket.findIndex(x => x.id === p.id);
                    if (i > -1) mockDatabase.piket[i] = { ...mockDatabase.piket[i], ...p };
                    return resolve({ success: true, message: 'Catatan piket bendera diperbarui.' });
                }
                if (fnName === 'deletePiket') {
                    mockDatabase.piket = mockDatabase.piket.filter(x => x.id !== args[1]);
                    return resolve({ success: true, message: 'Catatan piket bendera dihapus.' });
                }
                if (fnName === 'deletePiketSession') {
                    const [, tgl, keg] = args;
                    const before = mockDatabase.piket.length;
                    mockDatabase.piket = mockDatabase.piket.filter(x => !(x.tanggal === tgl && x.kegiatan === keg));
                    const deleted = before - mockDatabase.piket.length;
                    return resolve({ success: true, message: `Sesi "${keg}" (${deleted} catatan) dihapus.` });
                }

                if (fnName === 'getKas') return resolve({ success: true, data: [...mockDatabase.kas] });
                if (fnName === 'saveKas') {
                    const [, p] = args;
                    if (!p.id) mockDatabase.kas.unshift({ ...p, id: 'KAS-' + Date.now(), nominal: Number(p.nominal) });
                    else {
                        const i = mockDatabase.kas.findIndex(x => x.id === p.id);
                        if (i > -1) mockDatabase.kas[i] = { ...mockDatabase.kas[i], ...p, nominal: Number(p.nominal) };
                    }
                    return resolve({ success: true, message: 'Transaksi kas tersimpan.' });
                }
                if (fnName === 'deleteKas') {
                    mockDatabase.kas = mockDatabase.kas.filter(x => x.id !== args[1]);
                    return resolve({ success: true, message: 'Transaksi kas dihapus.' });
                }

                if (fnName === 'getIuran') return resolve({ success: true, data: [...mockDatabase.iuran] });
                if (fnName === 'saveIuran') {
                    const [, p] = args;
                    const nom = Number(p.nominal || 0);
                    const keg = (p.kegiatan || 'Iuran').trim();
                    const sessionKey = `${p.bulan_tahun} - ${keg}`;
                    const nama = p.nama_anggota || (mockDatabase.anggota.find(a => a.id === p.id_anggota) || {}).nama || '';
                    const kelas = (mockDatabase.anggota.find(a => a.id === p.id_anggota || a.nama === nama) || {}).kelas || '-';
                    let row = mockDatabase.iuran.find(r => r.nama === nama);
                    if (!row) {
                        row = { nama, kelas };
                        mockDatabase.iuran.push(row);
                    }
                    row[sessionKey] = nom;
                    return resolve({ success: true, message: 'Nominal iuran tersimpan.' });
                }
                if (fnName === 'saveIuranBatch') {
                    const [, p] = args;
                    const keg = (p.kegiatan || 'Iuran').trim();
                    const sessionKey = `${p.bulan_tahun} - ${keg}`;
                    let updated = 0;
                    p.items.forEach(it => {
                        const nom = Number(it.nominal || 0);
                        const nama = it.nama_anggota || (mockDatabase.anggota.find(a => a.id === it.id_anggota) || {}).nama || '';
                        const kelas = (mockDatabase.anggota.find(a => a.id === it.id_anggota || a.nama === nama) || {}).kelas || '-';
                        let row = mockDatabase.iuran.find(r => r.nama === nama);
                        if (!row) {
                            row = { nama, kelas };
                            mockDatabase.iuran.push(row);
                        }
                        row[sessionKey] = nom;
                        updated++;
                    });
                    return resolve({ success: true, message: `Berhasil menyimpan ${updated} data iuran sesi "${keg}".` });
                }
                if (fnName === 'generateIuranBulanan') {
                    const [, tgl, nom, kegiatan] = args;
                    const keg = (kegiatan || 'Iuran').trim();
                    const sessionKey = `${tgl} - ${keg}`;
                    let count = 0;
                    mockDatabase.anggota.filter(a => a.status === 'Aktif').forEach(a => {
                        let row = mockDatabase.iuran.find(r => r.nama === a.nama);
                        if (!row) {
                            row = { nama: a.nama, kelas: a.kelas || '-' };
                            mockDatabase.iuran.push(row);
                        }
                        if (!Object.prototype.hasOwnProperty.call(row, sessionKey)) {
                            row[sessionKey] = Number(nom || 0);
                            count++;
                        }
                    });
                    if (count === 0) return resolve({ success: false, message: `Sesi "${keg}" pada tanggal ${tgl} sudah ada untuk semua anggota aktif.` });
                    return resolve({ success: true, message: `Sesi "${keg}" (${tgl}) berhasil dibuat untuk ${count} anggota.` });
                }
                if (fnName === 'deleteIuran') {
                    return resolve({ success: true, message: 'Data iuran dihapus.' });
                }
                if (fnName === 'deleteIuranSession') {
                    const [, tgl, keg] = args;
                    const sessionKey = `${tgl} - ${keg || 'Iuran'}`;
                    let deleted = 0;
                    mockDatabase.iuran.forEach(row => {
                        if (Object.prototype.hasOwnProperty.call(row, sessionKey)) {
                            delete row[sessionKey];
                            deleted++;
                        }
                    });
                    return resolve({ success: true, message: `Sesi "${keg || 'Iuran'}" (${tgl}, ${deleted} kolom) dihapus.` });
                }
                    return resolve({ success: true, message: 'Nominal iuran tersimpan.' });
                }
                if (fnName === 'saveIuranBatch') {
                    const [, p] = args;
                    const keg = (p.kegiatan || 'Iuran').trim();
                    let updated = 0;
                    p.items.forEach((it, idx) => {
                        const nom = Number(it.nominal || 0);
                        const existingIdx = mockDatabase.iuran.findIndex(x =>
                            (it.id && x.id === it.id) ||
                            (x.bulan_tahun === p.bulan_tahun && (x.kegiatan || 'Iuran').toLowerCase() === keg.toLowerCase() && x.id_anggota === it.id_anggota)
                        );
                        if (existingIdx > -1) {
                            mockDatabase.iuran[existingIdx] = {
                                ...mockDatabase.iuran[existingIdx],
                                kegiatan: keg,
                                nominal: nom,
                                status: nom > 0 ? 'Lunas' : 'Belum',
                                tanggal_bayar: nom > 0 ? p.bulan_tahun : ''
                            };
                        } else {
                            mockDatabase.iuran.unshift({
                                id: 'IUR-' + (Date.now() + idx),
                                id_anggota: it.id_anggota,
                                nama_anggota: it.nama_anggota,
                                bulan_tahun: p.bulan_tahun,
                                kegiatan: keg,
                                nominal: nom,
                                status: nom > 0 ? 'Lunas' : 'Belum',
                                tanggal_bayar: nom > 0 ? p.bulan_tahun : '',
                                link_bukti: ''
                            });
                        }
                        updated++;
                    });
                    return resolve({ success: true, message: `Berhasil menyimpan ${updated} data iuran sesi "${keg}".` });
                }
                if (fnName === 'generateIuranBulanan') {
                    const [, tgl, nom, kegiatan] = args;
                    const keg = (kegiatan || 'Iuran').trim();
                    let count = 0;
                    mockDatabase.anggota.filter(a => a.status === 'Aktif').forEach((a, idx) => {
                        const exists = mockDatabase.iuran.some(iu =>
                            iu.id_anggota === a.id &&
                            iu.bulan_tahun === tgl &&
                            (iu.kegiatan || 'Iuran').toLowerCase() === keg.toLowerCase()
                        );
                        if (!exists) {
                            mockDatabase.iuran.unshift({
                                id: 'IUR-' + (Date.now() + idx),
                                id_anggota: a.id,
                                nama_anggota: a.nama,
                                bulan_tahun: tgl,
                                kegiatan: keg,
                                nominal: Number(nom || 0),
                                status: Number(nom || 0) > 0 ? 'Lunas' : 'Belum',
                                tanggal_bayar: Number(nom || 0) > 0 ? tgl : '',
                                link_bukti: ''
                            });
                            count++;
                        }
                    });
                    if (count === 0) return resolve({ success: false, message: `Sesi "${keg}" pada tanggal ${tgl} sudah ada untuk semua anggota aktif.` });
                    return resolve({ success: true, message: `Sesi "${keg}" (${tgl}) berhasil dibuat untuk ${count} anggota.` });
                }
                if (fnName === 'deleteIuran') {
                    mockDatabase.iuran = mockDatabase.iuran.filter(x => x.id !== args[1]);
                    return resolve({ success: true, message: 'Data iuran dihapus.' });
                }
                if (fnName === 'deleteIuranSession') {
                    const [, tgl, keg] = args;
                    const targetKeg = (keg || 'Iuran').toLowerCase();
                    const before = mockDatabase.iuran.length;
                    mockDatabase.iuran = mockDatabase.iuran.filter(x =>
                        !(x.bulan_tahun === tgl && (x.kegiatan || 'Iuran').toLowerCase() === targetKeg)
                    );
                    const deleted = before - mockDatabase.iuran.length;
                    return resolve({ success: true, message: `Sesi "${keg || 'Iuran'}" (${tgl}, ${deleted} catatan) dihapus.` });
                }

                if (fnName === 'getInventaris') return resolve({ success: true, data: [...mockDatabase.inventaris] });
                if (fnName === 'saveInventaris') {
                    const [, p] = args;
                    const tot = Number(p.total);
                    const ters = p.tersedia !== '' ? Number(p.tersedia) : tot;
                    if (!p.id) mockDatabase.inventaris.push({ ...p, id: 'INV-' + Date.now(), total: tot, tersedia: ters });
                    else {
                        const i = mockDatabase.inventaris.findIndex(x => x.id === p.id);
                        if (i > -1) mockDatabase.inventaris[i] = { ...p, total: tot, tersedia: ters };
                    }
                    return resolve({ success: true, message: 'Inventaris tersimpan.' });
                }
                if (fnName === 'deleteInventaris') {
                    mockDatabase.inventaris = mockDatabase.inventaris.filter(x => x.id !== args[1]);
                    return resolve({ success: true, message: 'Barang dihapus.' });
                }

                if (fnName === 'getPeminjaman') return resolve({ success: true, data: [...mockDatabase.peminjaman] });
                if (fnName === 'savePeminjaman') {
                    const [, p] = args;
                    const inv = mockDatabase.inventaris.find(b => b.id === p.id_barang);
                    if (!inv || Number(p.jumlah) > inv.tersedia) return resolve({ success: false, message: 'Stok tersedia tidak mencukupi!' });
                    inv.tersedia -= Number(p.jumlah);
                    mockDatabase.peminjaman.unshift({ ...p, id: 'PJM-' + Date.now(), jumlah: Number(p.jumlah), tgl_kembali: '', status: 'Dipinjam' });
                    return resolve({ success: true, message: 'Peminjaman dicatat & stok dikurangi.' });
                }
                if (fnName === 'kembalikanBarang') {
                    const pjm = mockDatabase.peminjaman.find(x => x.id === args[1]);
                    if (pjm && pjm.status === 'Dipinjam') {
                        pjm.status = 'Dikembalikan';
                        pjm.tgl_kembali = new Date().toISOString().slice(0, 10);
                        const inv = mockDatabase.inventaris.find(b => b.id === pjm.id_barang);
                        if (inv) inv.tersedia = Math.min(inv.total, inv.tersedia + pjm.jumlah);
                    }
                    return resolve({ success: true, message: 'Barang berhasil dikembalikan.' });
                }
                if (fnName === 'deletePeminjaman') {
                    const pjm = mockDatabase.peminjaman.find(x => x.id === args[1]);
                    if (pjm && pjm.status === 'Dipinjam') {
                        const inv = mockDatabase.inventaris.find(b => b.id === pjm.id_barang);
                        if (inv) inv.tersedia += pjm.jumlah;
                    }
                    mockDatabase.peminjaman = mockDatabase.peminjaman.filter(x => x.id !== args[1]);
                    return resolve({ success: true, message: 'Data peminjaman dihapus.' });
                }

                if (fnName === 'getKerusakan') return resolve({ success: true, data: [...mockDatabase.kerusakan] });
                if (fnName === 'saveKerusakan') {
                    const [, p] = args;
                    if (!p.id) mockDatabase.kerusakan.unshift({ ...p, id: 'RSK-' + Date.now(), jumlah: Number(p.jumlah) });
                    else {
                        const i = mockDatabase.kerusakan.findIndex(x => x.id === p.id);
                        if (i > -1) mockDatabase.kerusakan[i] = { ...p, jumlah: Number(p.jumlah) };
                    }
                    return resolve({ success: true, message: 'Laporan kerusakan tersimpan.' });
                }
                if (fnName === 'deleteKerusakan') {
                    mockDatabase.kerusakan = mockDatabase.kerusakan.filter(x => x.id !== args[1]);
                    return resolve({ success: true, message: 'Laporan kerusakan dihapus.' });
                }
            } catch (e) {
                reject(e);
            }
        }, 220);
    });
}

// State Aplikasi
let APP_STATE = {
    token: sessionStorage.getItem('paskibra_token') || null,
    user: JSON.parse(sessionStorage.getItem('paskibra_user') || 'null'),
    usersList: [],
    anggotaList: [],
    absensiList: [],
    suratList: [],
    notulenList: [],
    piketList: [],
    kasList: [],
    iuranList: [],
    inventarisList: [],
    peminjamanList: [],
    kerusakanList: []
};

let kasChartInstance = null;
let alatChartInstance = null;
let lastDashboardData = null;

function getPreferredTheme() {
    const savedTheme = localStorage.getItem('paskibra_theme');
    if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    localStorage.setItem('paskibra_theme', isDark ? 'dark' : 'light');

    document.querySelectorAll('.theme-toggle').forEach(button => {
        const icon = button.querySelector('i');
        if (icon) icon.className = isDark ? 'ri-sun-line' : 'ri-moon-line';
        button.title = isDark ? 'Aktifkan light mode' : 'Aktifkan dark mode';
        button.setAttribute('aria-label', button.title);
    });

    if (lastDashboardData) {
        renderDashboardCharts(lastDashboardData);
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || getPreferredTheme();
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    playNotificationSound('click');
}

function togglePasswordVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    const icon = btn.querySelector('i');
    if (icon) icon.className = show ? 'ri-eye-off-line' : 'ri-eye-line';
}

let notificationAudioContext = null;

function isNotificationSoundEnabled() {
    return localStorage.getItem('paskibra_sound') !== 'off';
}

function playNotificationSound(type = 'click') {
    if (!isNotificationSoundEnabled()) return;

    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        notificationAudioContext = notificationAudioContext || new AudioContext();

        if (notificationAudioContext.state === 'suspended') {
            notificationAudioContext.resume();
        }

        const now = notificationAudioContext.currentTime;
        const notes = type === 'error'
            ? [180, 150]
            : type === 'success'
                ? [520, 680]
                : [420];

        notes.forEach((frequency, index) => {
            const oscillator = notificationAudioContext.createOscillator();
            const gain = notificationAudioContext.createGain();
            oscillator.type = type === 'error' ? 'triangle' : 'sine';
            oscillator.frequency.setValueAtTime(frequency, now + index * 0.07);
            gain.gain.setValueAtTime(type === 'click' ? 0.018 : 0.035, now + index * 0.07);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.07 + 0.11);
            oscillator.connect(gain);
            gain.connect(notificationAudioContext.destination);
            oscillator.start(now + index * 0.07);
            oscillator.stop(now + index * 0.07 + 0.12);
        });
    } catch (error) {
        console.warn('Suara notifikasi tidak dapat diputar.', error);
    }
}

function syncSoundToggle() {
    const button = document.getElementById('soundToggle');
    const icon = document.getElementById('soundToggleIcon');
    if (!button || !icon) return;

    const enabled = isNotificationSoundEnabled();
    icon.className = enabled ? 'ri-volume-up-line' : 'ri-volume-mute-line';
    button.title = enabled ? 'Matikan suara notifikasi' : 'Aktifkan suara notifikasi';
    button.setAttribute('aria-label', button.title);
}

function toggleNotificationSound() {
    const enabled = isNotificationSoundEnabled();
    localStorage.setItem('paskibra_sound', enabled ? 'off' : 'on');
    syncSoundToggle();
    if (!enabled) playNotificationSound('success');
}

applyTheme(getPreferredTheme());

document.addEventListener('pointerdown', (event) => {
    const button = event.target.closest('.btn, .nav-item, .dock-item, .dock-center, .dock-popover-action, .sub-tab-btn, .theme-toggle, .sound-toggle, .modal-close, .mobile-toggle');
    if (!button || button.disabled) return;
    playNotificationSound('click');
});

document.addEventListener('DOMContentLoaded', () => {
    syncSoundToggle();

    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateDisplay = document.getElementById('currentDateDisplay');
    if (dateDisplay) {
        dateDisplay.textContent = new Date().toLocaleDateString('id-ID', options);
    }

    const newSessionTanggal = document.getElementById('newSessionTanggal');
    if (newSessionTanggal) {
        newSessionTanggal.valueAsDate = new Date();
    }

    const piketInputTanggal = document.getElementById('piketInputTanggal');
    if (piketInputTanggal) {
        piketInputTanggal.valueAsDate = new Date();
    }

    if (APP_STATE.token && APP_STATE.user) {
        initAppSession();
    }

    document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
        backdrop.addEventListener('click', (event) => {
            if (event.target === backdrop) backdrop.classList.add('hidden');
        });
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach(m => m.classList.add('hidden'));
            closeDockMore();
        }
    });

    document.addEventListener('click', (event) => {
        const popover = document.getElementById('dockMorePopover');
        if (!popover || popover.classList.contains('hidden')) return;
        if (!event.target.closest('#dockMorePopover') && !event.target.closest('.dock-more-btn')) {
            closeDockMore();
        }
    });
});

function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function showLoading(text = 'Memproses data...') {
    document.getElementById('loadingText').textContent = text;
    document.getElementById('loadingOverlay').classList.remove('hidden');
}
function hideLoading() {
    document.getElementById('loadingOverlay').classList.add('hidden');
}
function showToast(message, type = 'success') {
    playNotificationSound(type);
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'ri-checkbox-circle-fill' : 'ri-error-warning-fill';
    toast.innerHTML = `<i class="${icon}"></i> <span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
}
function formatRupiah(angka) {
    return 'Rp ' + Number(angka || 0).toLocaleString('id-ID');
}
function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
}

let pendingDeleteCallback = null;
function openConfirmDelete(message, onConfirm) {
    document.getElementById('confirmMessage').textContent = message;
    pendingDeleteCallback = () => {
        closeConfirmModal();
        onConfirm();
    };
    document.getElementById('confirmYesBtn').onclick = pendingDeleteCallback;
    document.getElementById('confirmModal').classList.remove('hidden');
}
function closeConfirmModal() {
    document.getElementById('confirmModal').classList.add('hidden');
}

// ============================================================================
// FITUR EKSPOR EXCEL & PDF UNTUK SEMUA TABEL
// ============================================================================
function exportTableExcel(tableId, filename) {
    const table = document.getElementById(tableId);
    const clone = table.cloneNode(true);
    clone.querySelectorAll('.no-export').forEach(el => el.remove());

    clone.querySelectorAll('select').forEach(sel => {
        const origSel = Array.from(table.querySelectorAll('select')).find(s =>
            s.dataset.anggotaId === sel.dataset.anggotaId &&
            (s.dataset.bulan ? s.dataset.bulan === sel.dataset.bulan : (s.dataset.tanggal === sel.dataset.tanggal && s.dataset.kegiatan === sel.dataset.kegiatan))
        );
        const val = origSel ? origSel.value : sel.value;
        const span = document.createElement('span');
        span.textContent = val;
        sel.parentNode.replaceChild(span, sel);
    });

    clone.querySelectorAll('input').forEach(inp => {
        const span = document.createElement('span');
        span.textContent = inp.value !== '' ? inp.value : '0';
        inp.parentNode.replaceChild(span, inp);
    });

    const html = `
        <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
        <head><meta charset="UTF-8"></head>
        <body>
          <h3>PASKIBRA SMAN 1 CILAMAYA - ${filename.replace(/_/g, ' ')}</h3>
          <table border="1">${clone.innerHTML}</table>
        </body></html>`;

    const blob = new Blob([html], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}_${new Date().toISOString().slice(0, 10)}.xls`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('File Excel berhasil diunduh.', 'success');
}

function exportTablePDF(tableId, reportTitle) {
    const table = document.getElementById(tableId);
    const clone = table.cloneNode(true);
    clone.querySelectorAll('.no-export').forEach(el => el.remove());

    clone.querySelectorAll('select').forEach(sel => {
        const origSel = Array.from(table.querySelectorAll('select')).find(s =>
            s.dataset.anggotaId === sel.dataset.anggotaId &&
            (s.dataset.bulan ? s.dataset.bulan === sel.dataset.bulan : (s.dataset.tanggal === sel.dataset.tanggal && s.dataset.kegiatan === sel.dataset.kegiatan))
        );
        const val = origSel ? origSel.value : sel.value;
        const span = document.createElement('span');
        span.style.fontWeight = 'bold';
        span.textContent = val;
        sel.parentNode.replaceChild(span, sel);
    });

    clone.querySelectorAll('input').forEach(inp => {
        const span = document.createElement('span');
        span.textContent = inp.value !== '' ? formatRupiah(inp.value) : '-';
        inp.parentNode.replaceChild(span, inp);
    });

    const printWin = window.open('', '_blank');
    printWin.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>${reportTitle}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 24px; color: #0F172A; }
            .kop { text-align: center; border-bottom: 3px solid #0F172A; padding-bottom: 12px; margin-bottom: 20px; }
            .kop h2 { margin: 0; color: #0F172A; font-size: 18px; }
            .kop p { margin: 4px 0 0; font-size: 13px; color: #475569; }
            h3 { font-size: 15px; margin-bottom: 12px; }
            table { width: 100%; border-collapse: collapse; font-size: 12px; }
            th, td { border: 1px solid #94A3B8; padding: 8px; text-align: left; }
            th { background-color: #0F172A; color: #FFFFFF; }
            .footer { margin-top: 30px; text-align: right; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="kop">
            <h2>EKSTRAKURIKULER PASKIBRA SMAN 1 CILAMAYA</h2>
            <p>Jl. Raya Cilamaya, Kabupaten Karawang, Jawa Barat</p>
          </div>
          <h3>${reportTitle}</h3>
          <table>${clone.innerHTML}</table>
          <div class="footer">
            <p>Dicetak pada: ${new Date().toLocaleDateString('id-ID', { dateStyle: 'full' })}</p>
            <br><br>
            <p><strong>Pengurus Paskibra SMAN 1 Cilamaya</strong></p>
          </div>
          <script>window.onload = function() { window.print(); };<\/script>
        </body>
        </html>
      `);
    printWin.document.close();
}

// ============================================================================
// LOGIKA LOGIN, NAVIGASI & DASHBOARD
// ============================================================================
function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    showLoading('Memverifikasi akun...');
    callServer('loginUser', username, password)
        .then(res => {
            hideLoading();
            if (res && res.success) {
                APP_STATE.token = res.token;
                APP_STATE.user = res.user;
                sessionStorage.setItem('paskibra_token', res.token);
                sessionStorage.setItem('paskibra_user', JSON.stringify(res.user));
                showToast(res.message, 'success');
                initAppSession();
            } else {
                showToast((res && res.message) || 'Login gagal.', 'error');
            }
        })
        .catch(err => {
            hideLoading();
            showToast('Gagal terhubung ke server: ' + err.message, 'error');
        });
}

function initAppSession() {
    document.getElementById('loginView').classList.add('hidden');
    document.getElementById('appView').classList.remove('hidden');

    document.getElementById('sidebarUserName').textContent = APP_STATE.user.nama;
    document.getElementById('sidebarUserRole').textContent = APP_STATE.user.role;

    const dockUserName = document.getElementById('dockUserName');
    const dockUserRole = document.getElementById('dockUserRole');
    if (dockUserName) dockUserName.textContent = APP_STATE.user.nama;
    if (dockUserRole) dockUserRole.textContent = APP_STATE.user.role;

    const initials = APP_STATE.user.nama
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map(part => part.charAt(0).toUpperCase())
        .join('') || 'AU';

    const avatar = document.getElementById('sidebarUserAvatar');
    if (avatar) avatar.textContent = initials;

    const dockAvatar = document.getElementById('dockUserAvatar');
    if (dockAvatar) dockAvatar.textContent = initials;

    const userRole = APP_STATE.user.role;
    document.querySelectorAll('.role-menu').forEach(el => {
        const allowed = el.getAttribute('data-roles').split(',');
        if (userRole === 'Admin' || allowed.includes(userRole)) {
            el.classList.remove('hidden');
        } else {
            el.classList.add('hidden');
        }
    });

    document.querySelectorAll('[data-exclude-roles]').forEach(el => {
        const excluded = el.getAttribute('data-exclude-roles').split(',');
        el.classList.toggle('hidden', excluded.includes(userRole));
    });

    closeDockMore();
    navigate('dashboard', true);
    requestAnimationFrame(() => syncSidebarGlider(true));
}

function syncSidebarGlider(instant = false) {
    const menu = document.querySelector('.sidebar-menu');
    const glider = menu ? menu.querySelector('.sidebar-glider') : null;
    const activeItem = menu ? menu.querySelector('.nav-item.active:not(.hidden)') : null;
    if (!menu || !glider) return;

    menu.classList.add('has-glider');
    if (!activeItem || activeItem.offsetHeight === 0) {
        glider.classList.remove('ready');
        return;
    }

    if (instant) glider.classList.add('no-anim');
    glider.style.height = activeItem.offsetHeight + 'px';
    glider.style.transform = `translate3d(0, ${activeItem.offsetTop}px, 0)`;
    glider.classList.add('ready');

    if (instant) {
        void glider.offsetWidth;
        glider.classList.remove('no-anim');
    }
}

function syncSubTabGlider(container, instant = false) {
    if (!container) return;
    const glider = container.querySelector('.sub-tab-glider');
    const activeBtn = container.querySelector('.sub-tab-btn.active');
    if (!glider) return;

    container.classList.add('has-glider');
    if (!activeBtn || activeBtn.offsetWidth === 0) {
        glider.classList.remove('ready');
        return;
    }

    if (instant) glider.classList.add('no-anim');
    glider.style.width = activeBtn.offsetWidth + 'px';
    glider.style.height = activeBtn.offsetHeight + 'px';
    glider.style.transform = `translate3d(${activeBtn.offsetLeft}px, ${activeBtn.offsetTop}px, 0)`;
    glider.classList.add('ready');

    if (instant) {
        void glider.offsetWidth;
        glider.classList.remove('no-anim');
    } else if (container.scrollWidth > container.clientWidth) {
        activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
}

let dockGliderSyncTimer = null;
function syncDockGlider(prevActiveEl, nextActiveEl, instant = false) {
    const dock = document.getElementById('floatingDock');
    const glider = document.getElementById('dockGlider');
    if (!dock || !glider) return;

    dock.classList.add('has-glider');
    clearTimeout(dockGliderSyncTimer);

    const centerBtn = dock.querySelector('.dock-center');
    const centerX = centerBtn
        ? (centerBtn.offsetLeft + (centerBtn.offsetWidth / 2) - 24)
        : (dock.offsetWidth / 2 - 24);

    if (!nextActiveEl || !nextActiveEl.classList.contains('dock-item')) {
        if (instant) glider.classList.add('no-anim');
        glider.style.width = '48px';
        glider.style.transform = `translate3d(${Math.max(8, centerX)}px, 0, 0) scale(0.85)`;
        glider.classList.remove('ready');
        if (instant) {
            void glider.offsetWidth;
            glider.classList.remove('no-anim');
        }
        return;
    }

    const targetWidth = nextActiveEl.offsetWidth;
    const targetLeft = nextActiveEl.offsetLeft;

    if (instant) {
        glider.classList.add('no-anim');
        glider.style.width = targetWidth + 'px';
        glider.style.transform = `translate3d(${targetLeft}px, 0, 0) scale(1)`;
        glider.classList.add('ready');
        void glider.offsetWidth;
        glider.classList.remove('no-anim');
        return;
    }

    if (!glider.classList.contains('ready')) {
        glider.classList.add('no-anim');
        glider.style.width = '48px';
        glider.style.transform = `translate3d(${Math.max(8, centerX)}px, 0, 0) scale(0.85)`;
        void glider.offsetWidth;
        glider.classList.remove('no-anim');
    }

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            glider.style.width = targetWidth + 'px';
            glider.style.transform = `translate3d(${targetLeft}px, 0, 0) scale(1)`;
            glider.classList.add('ready');
        });
    });

    dockGliderSyncTimer = setTimeout(() => {
        if (!nextActiveEl.classList.contains('active')) return;
        glider.classList.add('no-anim');
        glider.style.width = nextActiveEl.offsetWidth + 'px';
        glider.style.transform = `translate3d(${nextActiveEl.offsetLeft}px, 0, 0) scaleX(1)`;
        void glider.offsetWidth;
        glider.classList.remove('no-anim');
    }, 430);
}

window.addEventListener('resize', () => {
    syncSidebarGlider(true);
    const activeDock = document.querySelector('#floatingDock .dock-item.active, #floatingDock .dock-center.active');
    syncDockGlider(null, activeDock, true);
    document.querySelectorAll('.page-section:not(.hidden) .sub-tabs').forEach(c => syncSubTabGlider(c, true));
});

function toggleDockMore(event) {
    if (event) event.stopPropagation();
    const popover = document.getElementById('dockMorePopover');
    const btn = document.querySelector('.dock-more-btn');
    if (!popover) return;
    const prevDockActive = document.querySelector('#floatingDock .dock-item.active, #floatingDock .dock-center.active');
    const isHidden = popover.classList.contains('hidden');
    popover.classList.toggle('hidden', !isHidden);
    if (btn) {
        btn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
        btn.classList.toggle('active', isHidden);
        if (isHidden) {
            syncDockGlider(prevDockActive, btn, false);
        } else {
            const currentPageDock = document.querySelector('#floatingDock .dock-item.active, #floatingDock .dock-center.active');
            syncDockGlider(btn, currentPageDock, false);
        }
    }
}

function closeDockMore() {
    const popover = document.getElementById('dockMorePopover');
    const btn = document.querySelector('.dock-more-btn');
    const wasOpen = popover && !popover.classList.contains('hidden');
    if (popover) popover.classList.add('hidden');
    if (btn) {
        btn.setAttribute('aria-expanded', 'false');
        btn.classList.remove('active');
    }
    if (wasOpen) {
        const currentPageDock = document.querySelector('#floatingDock .dock-item.active, #floatingDock .dock-center.active');
        syncDockGlider(btn, currentPageDock, false);
    }
}

function handleLogout() {
    showLoading('Keluar dari sistem...');
    callServer('logoutUser', APP_STATE.token)
        .then(() => {
            hideLoading();
            sessionStorage.clear();
            APP_STATE.token = null;
            APP_STATE.user = null;
            document.getElementById('appView').classList.add('hidden');
            document.getElementById('loginView').classList.remove('hidden');
            document.getElementById('loginForm').reset();
            showToast('Anda telah keluar dari sistem.', 'success');
        })
        .catch(() => {
            hideLoading();
            sessionStorage.clear();
            location.reload();
        });
}

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('sidebarOverlay').classList.toggle('hidden');
}

function navigate(page, instant = false) {
    closeDockMore();

    if (window.innerWidth <= 768) {
        document.getElementById('sidebar').classList.remove('open');
        document.getElementById('sidebarOverlay').classList.add('hidden');
    }

    const prevDockActive = document.querySelector('#floatingDock .dock-item.active, #floatingDock .dock-center.active');

    document.querySelectorAll('.nav-item, .dock-item, .dock-center').forEach(el => el.classList.remove('active'));
    document.querySelectorAll(`.nav-item[data-page="${page}"], .dock-item[data-page="${page}"], .dock-center[data-page="${page}"]`).forEach(el => {
        el.classList.add('active');
    });

    const nextDockActive = document.querySelector(`#floatingDock .dock-item[data-page="${page}"], #floatingDock .dock-center[data-page="${page}"]`);

    document.querySelectorAll('.page-section').forEach(sec => sec.classList.add('hidden'));
    const targetSec = document.getElementById('sec-' + page);
    if (targetSec) targetSec.classList.remove('hidden');

    const titles = {
        dashboard: 'Dashboard Ringkasan',
        sekretaris: 'Administrasi Sekretaris',
        bendahara: 'Keuangan & Kas Bendahara',
        peralatan: 'Inventaris & Peralatan',
        users: 'Manajemen Akun & Hak Akses'
    };
    document.getElementById('headerPageTitle').textContent = titles[page] || 'Sistem Paskibra';

    requestAnimationFrame(() => {
        syncSidebarGlider(instant);
        syncDockGlider(prevDockActive, nextDockActive, instant);
    });

    if (page === 'dashboard') loadDashboard();
    if (page === 'users') loadUsers();
    if (page === 'sekretaris') switchSekreTab('anggota', true);
    if (page === 'bendahara') switchBendaharaTab('kas', true);
    if (page === 'peralatan') switchPeralatanTab('inventaris', true);
}

function animateMetricValue(el, targetValue, formatter, duration = 420) {
    if (!el) return;
    const end = Number(targetValue) || 0;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.textContent = formatter(end);
        return;
    }

    const start = 0;
    const startTime = performance.now();
    const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(start + (end - start) * eased);
        el.textContent = formatter(current);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = formatter(end);
    };
    requestAnimationFrame(step);
}

function loadDashboard() {
    callServer('getDashboardSummary', APP_STATE.token)
        .then(res => {
            hideLoading();
            if (res && res.success) {
                const d = res.data;
                animateMetricValue(document.getElementById('statAnggota'), d.totalAnggotaAktif, v => v + ' Anggota');
                animateMetricValue(document.getElementById('statHadir'), d.persenHadir, v => v + '%');
                animateMetricValue(document.getElementById('statSaldo'), d.saldoKas, v => formatRupiah(v));
                document.getElementById('statKasDetail').textContent = `Masuk: ${formatRupiah(d.totalMasuk)} | Keluar: ${formatRupiah(d.totalKeluar)}`;
                animateMetricValue(document.getElementById('statAlatBaik'), d.barangBaik, v => v + ' Unit Baik');
                document.getElementById('statAlatRusak').textContent = 'Kondisi Rusak: ' + d.barangRusak + ' Unit';
                lastDashboardData = d;
                renderDashboardCharts(d);
            } else {
                const msg = (res && res.message) || 'Gagal memuat dashboard.';
                showToast(msg, 'error');
                if (msg.includes('Sesi')) handleLogout();
            }
        })
        .catch(err => {
            hideLoading();
            showToast('Error: ' + err.message, 'error');
        });
}

function renderDashboardCharts(d) {
    if (typeof Chart === 'undefined') return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const tickColor = isDark ? '#94A3B8' : '#64748B';
    const gridColor = isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(15, 23, 42, 0.06)';
    const tooltipBg = isDark ? 'rgba(10, 17, 34, 0.96)' : 'rgba(15, 23, 42, 0.94)';
    const tooltipBorder = isDark ? 'rgba(96, 165, 250, 0.36)' : 'rgba(59, 130, 246, 0.28)';
    const surfaceColor = isDark ? '#0F172A' : '#FFFFFF';
    const primaryText = isDark ? '#F8FAFC' : '#0F172A';

    const formatCompactRp = (val) => {
        if (val >= 1000000) return 'Rp ' + (val / 1000000).toFixed(1).replace('.0', '') + ' jt';
        if (val >= 1000) return 'Rp ' + Math.round(val / 1000) + ' rb';
        return 'Rp ' + val;
    };

    const ctxKas = document.getElementById('kasChart');
    if (ctxKas) {
        if (kasChartInstance) kasChartInstance.destroy();
        const gCtx = ctxKas.getContext('2d');
        const chartH = ctxKas.parentElement?.clientHeight || 256;

        const makeBarGrad = (top, mid, bottom) => {
            const grad = gCtx.createLinearGradient(0, 0, 0, chartH);
            grad.addColorStop(0, top);
            grad.addColorStop(0.6, mid);
            grad.addColorStop(1, bottom);
            return grad;
        };

        const kasGradients = [
            makeBarGrad('#34D399', '#10B981', 'rgba(5, 150, 105, 0.3)'),
            makeBarGrad('#FB7185', '#F43F5E', 'rgba(225, 29, 72, 0.3)'),
            makeBarGrad('#60A5FA', '#4F46E5', 'rgba(67, 56, 202, 0.3)')
        ];

        const kasGlowColors = [
            'rgba(16, 185, 129, 0.42)',
            'rgba(244, 63, 94, 0.42)',
            'rgba(79, 70, 229, 0.45)'
        ];

        const barGlowPlugin = {
            id: 'barGlowPlugin',
            beforeDatasetsDraw(chart) {
                const { ctx } = chart;
                const meta = chart.getDatasetMeta(0);
                if (!meta || !meta.data) return;
                ctx.save();
                meta.data.forEach((bar, i) => {
                    ctx.save();
                    ctx.shadowColor = kasGlowColors[i] || 'rgba(59, 130, 246, 0.35)';
                    ctx.shadowBlur = 18;
                    ctx.shadowOffsetY = 6;
                    ctx.fillStyle = kasGlowColors[i] || 'rgba(59, 130, 246, 0.35)';
                    const w = Math.max(4, bar.width - 6);
                    const h = Math.max(0, bar.base - bar.y - 4);
                    if (h > 2) {
                        ctx.beginPath();
                        ctx.roundRect ? ctx.roundRect(bar.x - w / 2, bar.y + 4, w, h, 8) : ctx.rect(bar.x - w / 2, bar.y + 4, w, h);
                        ctx.fill();
                    }
                    ctx.restore();
                });
                ctx.restore();
            },
            afterDatasetsDraw(chart) {
                const { ctx, data } = chart;
                const meta = chart.getDatasetMeta(0);
                if (!meta || !meta.data) return;
                ctx.save();
                ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'bottom';
                meta.data.forEach((bar, i) => {
                    const val = Number(data.datasets[0].data[i] || 0);
                    const label = formatCompactRp(val);
                    ctx.fillStyle = isDark ? '#E2E8F0' : '#1E293B';
                    ctx.fillText(label, bar.x, bar.y - 6);
                });
                ctx.restore();
            }
        };

        kasChartInstance = new Chart(ctxKas, {
            type: 'bar',
            data: {
                labels: ['Total Pemasukan', 'Total Pengeluaran', 'Saldo Akhir'],
                datasets: [{
                    label: 'Nominal (Rp)',
                    data: [d.totalMasuk, d.totalKeluar, d.saldoKas],
                    backgroundColor: kasGradients,
                    borderColor: ['#6EE7B7', '#FDA4AF', '#93C5FD'],
                    borderWidth: 1.5,
                    borderRadius: { topLeft: 10, topRight: 10, bottomLeft: 4, bottomRight: 4 },
                    borderSkipped: false,
                    barThickness: 46,
                    hoverBorderWidth: 2,
                    hoverBorderColor: '#FFFFFF'
                }]
            },
            plugins: [barGlowPlugin],
            options: {
                responsive: true,
                maintainAspectRatio: false,
                layout: { padding: { top: 24, right: 6, left: 6 } },
                animation: {
                    duration: 850,
                    easing: 'easeOutQuart',
                    delay: (ctx) => ctx.type === 'data' && ctx.mode === 'default' ? ctx.dataIndex * 110 : 0
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: tooltipBg,
                        titleColor: '#F8FAFC',
                        bodyColor: '#E2E8F0',
                        borderColor: tooltipBorder,
                        borderWidth: 1,
                        cornerRadius: 10,
                        padding: 12,
                        displayColors: true,
                        callbacks: { label: (ctx) => ' ' + formatRupiah(ctx.parsed.y) }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        border: { display: false },
                        ticks: { color: tickColor, font: { size: 11, weight: '500' }, callback: (val) => formatCompactRp(val) },
                        grid: { color: gridColor, tickLength: 0 }
                    },
                    x: {
                        border: { display: false },
                        ticks: { color: isDark ? '#CBD5E1' : '#334155', font: { size: 12, weight: '700' } },
                        grid: { display: false }
                    }
                }
            }
        });
    }

    const ctxAlat = document.getElementById('alatChart');
    if (ctxAlat) {
        if (alatChartInstance) alatChartInstance.destroy();
        const aCtx = ctxAlat.getContext('2d');
        const baikGrad = aCtx.createLinearGradient(0, 0, 220, 220);
        baikGrad.addColorStop(0, '#34D399');
        baikGrad.addColorStop(1, '#059669');

        const rusakGrad = aCtx.createLinearGradient(0, 0, 220, 220);
        rusakGrad.addColorStop(0, '#FBBF24');
        rusakGrad.addColorStop(1, '#EA580C');

        const totalUnit = Number(d.barangBaik || 0) + Number(d.barangRusak || 0);
        const pctBaik = totalUnit > 0 ? Math.round((Number(d.barangBaik || 0) / totalUnit) * 100) : 0;

        const doughnutCenterPlugin = {
            id: 'doughnutCenterPlugin',
            afterDraw(chart) {
                const { ctx, chartArea } = chart;
                if (!chartArea) return;
                const cx = (chartArea.left + chartArea.right) / 2;
                const cy = (chartArea.top + chartArea.bottom) / 2;
                ctx.save();
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillStyle = primaryText;
                ctx.font = '800 24px "Plus Jakarta Sans", sans-serif';
                ctx.fillText(pctBaik + '%', cx, cy - 8);
                ctx.fillStyle = tickColor;
                ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
                ctx.fillText(totalUnit > 0 ? `${d.barangBaik}/${totalUnit} Layak` : 'Belum ada data', cx, cy + 14);
                ctx.restore();
            }
        };

        alatChartInstance = new Chart(ctxAlat, {
            type: 'doughnut',
            data: {
                labels: ['Kondisi Baik', 'Kondisi Rusak'],
                datasets: [{
                    data: [d.barangBaik || 0, d.barangRusak || 0],
                    backgroundColor: [baikGrad, rusakGrad],
                    borderWidth: 3,
                    borderColor: surfaceColor,
                    borderRadius: 8,
                    spacing: 4,
                    hoverOffset: 10
                }]
            },
            plugins: [doughnutCenterPlugin],
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '72%',
                animation: { animateRotate: true, animateScale: true, duration: 900, easing: 'easeOutQuart' },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            pointStyle: 'circle',
                            boxWidth: 9,
                            padding: 18,
                            color: isDark ? '#CBD5E1' : '#334155',
                            font: { size: 12, weight: '600' }
                        }
                    },
                    tooltip: {
                        backgroundColor: tooltipBg,
                        titleColor: '#F8FAFC',
                        bodyColor: '#E2E8F0',
                        borderColor: tooltipBorder,
                        borderWidth: 1,
                        cornerRadius: 10,
                        padding: 12,
                        callbacks: {
                            label: (ctx) => {
                                const val = Number(ctx.parsed || 0);
                                const pct = totalUnit > 0 ? Math.round((val / totalUnit) * 100) : 0;
                                return ` ${ctx.label}: ${val} Unit (${pct}%)`;
                            }
                        }
                    }
                }
            }
        });
    }
}

// ============================================================================
// MANAJEMEN AKUN USER (ADMIN)
// ============================================================================
function loadUsers() {
    callServer('getUsers', APP_STATE.token).then(res => {
        hideLoading();
        if (res && res.success) {
            APP_STATE.usersList = res.data;
            renderUsersTable(APP_STATE.usersList);
        } else showToast((res && res.message) || 'Gagal memuat data akun.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function renderUsersTable(list) {
    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = list.length ? '' : '<tr><td colspan="6" style="text-align:center;">Belum ada data akun.</td></tr>';
    list.forEach((u, idx) => {
        const badgeStatus = u.status === 'Aktif' ? 'badge-success' : 'badge-danger';
        tbody.innerHTML += `
          <tr>
            <td>${idx + 1}</td>
            <td><strong>${escapeHtml(u.username)}</strong></td>
            <td>${escapeHtml(u.nama)}</td>
            <td><span class="badge badge-navy">${escapeHtml(u.role)}</span></td>
            <td><span class="badge ${badgeStatus}">${escapeHtml(u.status)}</span></td>
            <td>
              <button class="btn btn-outline btn-sm" onclick='openUserModal(${JSON.stringify(u)})'><i class="ri-edit-line"></i> Edit</button>
              <button class="btn btn-danger btn-sm" onclick="confirmDeleteUser('${u.id}', '${escapeHtml(u.username)}')"><i class="ri-delete-bin-line"></i></button>
            </td>
          </tr>`;
    });
}

function filterUsersTable() {
    const q = document.getElementById('searchUser').value.toLowerCase();
    renderUsersTable(APP_STATE.usersList.filter(u =>
        u.username.toLowerCase().includes(q) || u.nama.toLowerCase().includes(q) || u.role.toLowerCase().includes(q)
    ));
}

function openUserModal(user = null) {
    document.getElementById('userForm').reset();
    if (user) {
        document.getElementById('userModalTitle').textContent = 'Edit Akun Pengurus';
        document.getElementById('formUserId').value = user.id;
        document.getElementById('formUserNama').value = user.nama;
        document.getElementById('formUserUsername').value = user.username;
        document.getElementById('formUserRole').value = user.role;
        document.getElementById('formUserStatus').value = user.status;
        document.getElementById('labelUserPassword').textContent = 'Password Baru (Kosongkan jika tetap)';
        document.getElementById('formUserPassword').required = false;
    } else {
        document.getElementById('userModalTitle').textContent = 'Tambah Akun Pengurus';
        document.getElementById('formUserId').value = '';
        document.getElementById('labelUserPassword').textContent = 'Password (Minimal 6 karakter)';
        document.getElementById('formUserPassword').required = true;
    }
    document.getElementById('userModal').classList.remove('hidden');
}

function closeUserModal() { closeModal('userModal'); }

function submitUserForm(e) {
    e.preventDefault();
    const payload = {
        id: document.getElementById('formUserId').value,
        nama: document.getElementById('formUserNama').value,
        username: document.getElementById('formUserUsername').value,
        password: document.getElementById('formUserPassword').value,
        role: document.getElementById('formUserRole').value,
        status: document.getElementById('formUserStatus').value
    };
    showLoading('Menyimpan data akun...');
    callServer('saveUser', APP_STATE.token, payload).then(res => {
        hideLoading();
        if (res && res.success) { closeUserModal(); showToast(res.message); loadUsers(); }
        else showToast((res && res.message) || 'Gagal menyimpan akun.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function confirmDeleteUser(id, username) {
    openConfirmDelete(`Hapus akun "${username}" secara permanen?`, () => {
        showLoading('Menghapus akun...');
        callServer('deleteUser', APP_STATE.token, id).then(res => {
            hideLoading();
            if (res && res.success) { showToast(res.message); loadUsers(); }
            else showToast((res && res.message) || 'Gagal menghapus akun.', 'error');
        }).catch(err => {
            hideLoading();
            showToast('Error: ' + err.message, 'error');
        });
    });
}

// ============================================================================
// MODUL SEKRETARIS
// ============================================================================
function switchSekreTab(tabName, instant = false) {
    document.querySelectorAll('[data-sekre-tab]').forEach(b => b.classList.remove('active'));
    const activeBtn = document.querySelector(`[data-sekre-tab="${tabName}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
        requestAnimationFrame(() => syncSubTabGlider(activeBtn.closest('.sub-tabs'), instant));
    }

    document.querySelectorAll('.sekre-tab-content').forEach(c => c.classList.add('hidden'));
    document.getElementById('sekre-tab-' + tabName).classList.remove('hidden');

    if (tabName === 'anggota') loadAnggota();
    if (tabName === 'absensi') loadAbsensiTab();
    if (tabName === 'surat') loadSurat();
    if (tabName === 'notulen') loadNotulen();
    if (tabName === 'piket') loadPiketTab();
}

// --- 1. DATA ANGGOTA ---
function populateKelasDropdowns() {
    const classes = [...new Set(
        APP_STATE.anggotaList
            .map(a => (a.kelas || '').trim())
            .filter(Boolean)
    )].sort((a, b) => a.localeCompare(b, 'id'));

    ['filterKelasAnggota', 'filterKelasAbsensi', 'filterKelasPiket', 'filterKelasIuran'].forEach(selectId => {
        const el = document.getElementById(selectId);
        if (!el) return;
        const current = el.value;
        el.innerHTML = '<option value="">Semua Kelas</option>' +
            classes.map(k => `<option value="${escapeHtml(k)}">${escapeHtml(k)}</option>`).join('');
        if (classes.includes(current)) el.value = current;
    });
}

function loadAnggota() {
    callServer('getAnggota', APP_STATE.token).then(res => {
        hideLoading();
        if (res && res.success) {
            APP_STATE.anggotaList = res.data;
            populateKelasDropdowns();
            filterAnggotaTable();
        } else showToast((res && res.message) || 'Gagal memuat anggota.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function renderAnggotaTable(list) {
    const tbody = document.getElementById('anggotaTableBody');
    tbody.innerHTML = list.length ? '' : '<tr><td colspan="7" style="text-align:center;">Belum ada data anggota.</td></tr>';
    list.forEach((a, i) => {
        const badge = a.status === 'Aktif' ? 'badge-success' : (a.status === 'Alumni' ? 'badge-navy' : 'badge-danger');
        tbody.innerHTML += `
          <tr>
            <td>${i + 1}</td>
            <td><strong>${escapeHtml(a.nama)}</strong></td>
            <td>${escapeHtml(a.kelas)}</td>
            <td>${escapeHtml(a.jabatan)}</td>
            <td>${escapeHtml(a.no_hp || '-')}</td>
            <td><span class="badge ${badge}">${escapeHtml(a.status)}</span></td>
            <td class="no-export">
              <button class="btn btn-outline btn-sm" onclick='openAnggotaModal(${JSON.stringify(a)})'><i class="ri-edit-line"></i></button>
              <button class="btn btn-danger btn-sm" onclick="confirmDeleteAnggota('${a.id}', '${escapeHtml(a.nama)}')"><i class="ri-delete-bin-line"></i></button>
            </td>
          </tr>`;
    });
}

function filterAnggotaTable() {
    const q = (document.getElementById('searchAnggota')?.value || '').toLowerCase();
    const kelas = document.getElementById('filterKelasAnggota')?.value || '';
    renderAnggotaTable(APP_STATE.anggotaList.filter(a => {
        const matchText = (a.nama || '').toLowerCase().includes(q) ||
            (a.kelas || '').toLowerCase().includes(q) ||
            (a.jabatan || '').toLowerCase().includes(q);
        const matchKelas = !kelas || a.kelas === kelas;
        return matchText && matchKelas;
    }));
}

function openAnggotaModal(data = null) {
    document.getElementById('anggotaForm').reset();
    if (data) {
        document.getElementById('anggotaModalTitle').textContent = 'Edit Data Anggota';
        document.getElementById('formAnggotaId').value = data.id;
        document.getElementById('formAnggotaNama').value = data.nama;
        document.getElementById('formAnggotaKelas').value = data.kelas;
        document.getElementById('formAnggotaJabatan').value = data.jabatan;
        document.getElementById('formAnggotaHp').value = data.no_hp || '';
        document.getElementById('formAnggotaStatus').value = data.status;
    } else {
        document.getElementById('anggotaModalTitle').textContent = 'Tambah Anggota Paskibra';
        document.getElementById('formAnggotaId').value = '';
    }
    document.getElementById('anggotaModal').classList.remove('hidden');
}

function submitAnggotaForm(e) {
    e.preventDefault();
    const payload = {
        id: document.getElementById('formAnggotaId').value,
        nama: document.getElementById('formAnggotaNama').value,
        kelas: document.getElementById('formAnggotaKelas').value,
        jabatan: document.getElementById('formAnggotaJabatan').value,
        no_hp: document.getElementById('formAnggotaHp').value,
        status: document.getElementById('formAnggotaStatus').value
    };
    showLoading('Menyimpan data anggota...');
    callServer('saveAnggota', APP_STATE.token, payload).then(res => {
        hideLoading();
        if (res && res.success) { closeModal('anggotaModal'); showToast(res.message); loadAnggota(); }
        else showToast((res && res.message) || 'Gagal menyimpan anggota.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function confirmDeleteAnggota(id, nama) {
    openConfirmDelete(`Hapus data anggota "${nama}"?`, () => {
        showLoading('Menghapus data...');
        callServer('deleteAnggota', APP_STATE.token, id).then(res => {
            hideLoading();
            if (res && res.success) { showToast(res.message); loadAnggota(); }
            else showToast((res && res.message) || 'Gagal menghapus anggota.', 'error');
        }).catch(err => {
            hideLoading();
            showToast('Error: ' + err.message, 'error');
        });
    });
}

// --- 2. ABSENSI LATIHAN ---
function normalizeAbsenCode(status) {
    const s = (status || '').toString().trim().toUpperCase();
    if (s === '-' || s === '') return '-';
    if (s === 'H' || s === 'HADIR') return 'H';
    if (s === 'I' || s === 'IZIN') return 'I';
    if (s === 'S' || s === 'SAKIT') return 'S';
    if (s === 'A' || s === 'ALPA') return 'A';
    return '-';
}

function absenCodeToFull(code) {
    const map = { '-': '-', H: 'Hadir', I: 'Izin', S: 'Sakit', A: 'Alpa' };
    return map[code] || 'Hadir';
}

/**
 * Mengubah format data spreadsheet horizontal (nama | kelas | sesi1 | sesi2 | ...)
 * menjadi array catatan standar agar kompatibel dengan UI matriks & backend.
 */
function parseSessionHeader(headerText) {
    const raw = String(headerText || '').trim();
    // Format umum: "2026-12-04 - Latihan PBB" atau "2026-12-04__Latihan PBB" atau "2026-12-04 Latihan"
    const sepMatch = raw.match(/^(\d{4}-\d{2}-\d{2})(?:\s*(?:—|--|__|-|\|)\s*|\s+)(.+)$/);
    if (sepMatch) {
        return { tanggal: sepMatch[1], kegiatan: sepMatch[2].trim() };
    }
    const dateOnly = raw.match(/^(\d{4}-\d{2}-\d{2})$/);
    if (dateOnly) {
        return { tanggal: dateOnly[1], kegiatan: 'Sesi' };
    }
    return { tanggal: '', kegiatan: raw };
}

function flattenMatrixResponse(rows, defaultKegiatan = 'Sesi') {
    if (!Array.isArray(rows) || rows.length === 0) return [];
    const sample = rows[0];
    // Deteksi apakah data sudah berbentuk matriks (punya kolom nama & kelas, tanpa id_anggota/tanggal)
    const isMatrixShape = sample && (
        ('nama' in sample || 'Nama' in sample) &&
        ('kelas' in sample || 'Kelas' in sample) &&
        !('id_anggota' in sample) &&
        !('tanggal' in sample) &&
        !('bulan_tahun' in sample)
    );
    if (!isMatrixShape) return rows;

    const fixedKeys = new Set(['id', 'id_anggota', 'nama', 'Nama', 'kelas', 'Kelas', 'nama_anggota']);
    const result = [];
    rows.forEach((row, rIdx) => {
        const nama = row.nama || row.Nama || row.nama_anggota || '';
        const kelas = row.kelas || row.Kelas || '-';
        const idAnggota = row.id_anggota || row.id || ('ANG-ROW-' + (rIdx + 1));
        Object.keys(row).forEach(key => {
            if (fixedKeys.has(key)) return;
            const parsed = parseSessionHeader(key);
            result.push({
                id: `${idAnggota}__${parsed.tanggal || key}__${parsed.kegiatan || defaultKegiatan}`,
                id_anggota: idAnggota,
                nama_anggota: nama,
                kelas: kelas,
                tanggal: parsed.tanggal || key,
                bulan_tahun: parsed.tanggal || key,
                kegiatan: parsed.kegiatan || defaultKegiatan,
                status: row[key] === '' || row[key] === null || row[key] === undefined ? '-' : row[key],
                nominal: Number(row[key]) || 0,
                keterangan: ''
            });
        });
    });
    return result;
}
    });
    return Array.from(sessionMap.values()).sort((a, b) => {
        const cmpDate = (b.tanggal || '').localeCompare(a.tanggal || '');
        return cmpDate !== 0 ? cmpDate : (a.kegiatan || '').localeCompare(b.kegiatan || '', 'id');
    });
}

function openCreateSessionModal() {
    const form = document.getElementById('createSessionForm');
    if (form) form.reset();
    const tglInput = document.getElementById('newSessionTanggal');
    if (tglInput) tglInput.valueAsDate = new Date();
    document.getElementById('createSessionModal').classList.remove('hidden');
    setTimeout(() => {
        const kegInput = document.getElementById('newSessionKegiatan');
        if (kegInput) kegInput.focus();
    }, 60);
}

function submitCreateSessionForm(e) {
    e.preventDefault();
    const tanggal = document.getElementById('newSessionTanggal').value;
    const kegiatan = document.getElementById('newSessionKegiatan').value.trim();
    if (!tanggal || !kegiatan) {
        return showToast('Tanggal dan nama sesi latihan wajib diisi.', 'error');
    }

    const aktifCount = APP_STATE.anggotaList.filter(a => a.status === 'Aktif').length;
    if (aktifCount === 0) {
        return showToast('Data anggota aktif di database kosong. Tambahkan anggota terlebih dahulu.', 'error');
    }

    showLoading('Membuat sesi latihan dari database anggota...');
    callServer('createAbsensiSession', APP_STATE.token, { tanggal, kegiatan })
        .then(res => {
            hideLoading();
            if (res && res.success) {
                closeModal('createSessionModal');
                showToast(res.message, 'success');
                const sessionKey = `${tanggal}__${kegiatan}`;
                loadAbsensiTab(sessionKey, false);
            } else {
                showToast((res && res.message) || 'Gagal membuat sesi.', 'error');
            }
        })
        .catch(err => {
            hideLoading();
            showToast('Gagal membuat sesi: ' + err.message, 'error');
        });
}

function toggleAbsensiInputForm(forceState = null, preselectSessionKey = null) {
    const card = document.getElementById('absensiInputCard');
    if (!card) return;
    const shouldShow = forceState === null ? card.classList.contains('hidden') : Boolean(forceState);

    if (shouldShow) {
        const sessions = getUniqueAbsensiSessions();
        if (sessions.length === 0) {
            showToast('Belum ada sesi latihan. Silakan klik "Buat Sesi" terlebih dahulu.', 'error');
            openCreateSessionModal();
            return;
        }
        populateAbsensiSessionDropdown(preselectSessionKey);
        onAbsenSessionSelected();
    }

    card.classList.toggle('hidden', !shouldShow);
}

function populateAbsensiSessionDropdown(preferredKey = null) {
    const sel = document.getElementById('absenSelectSession');
    if (!sel) return;
    const sessions = getUniqueAbsensiSessions();
    const prevValue = preferredKey || sel.value;

    sel.innerHTML = sessions.map(s =>
        `<option value="${escapeHtml(s.key)}">${escapeHtml(s.tanggal)} — ${escapeHtml(s.kegiatan)}</option>`
    ).join('');

    if (prevValue && sessions.some(s => s.key === prevValue)) {
        sel.value = prevValue;
    } else if (sessions.length > 0) {
        sel.value = sessions[0].key;
    }
}

function onAbsenSessionSelected() {
    const sel = document.getElementById('absenSelectSession');
    const sessionKey = sel ? sel.value : '';
    const aktifList = APP_STATE.anggotaList.filter(a => a.status === 'Aktif');
    renderAbsenChecklist(aktifList, sessionKey);
}

function loadAbsensiTab(preselectSessionKey = null, openCatatForm = false) {
    Promise.all([
        callServer('getAnggota', APP_STATE.token),
        callServer('getAbsensi', APP_STATE.token)
    ]).then(([resAng, resAbs]) => {
        hideLoading();
        if (resAng && resAng.success) {
            APP_STATE.anggotaList = resAng.data;
            populateKelasDropdowns();
        }
        if (resAbs && resAbs.success) {
            APP_STATE.absensiList = flattenMatrixResponse(resAbs.data, 'Latihan');
        }

        renderAbsensiMatrix();
        populateAbsensiSessionDropdown(preselectSessionKey);

        if (openCatatForm) {
            toggleAbsensiInputForm(true, preselectSessionKey);
        } else {
            const card = document.getElementById('absensiInputCard');
            if (card && !card.classList.contains('hidden')) {
                onAbsenSessionSelected();
            }
        }
    }).catch(err => {
        hideLoading();
        showToast('Gagal memuat absensi: ' + err.message, 'error');
    });
}

function renderAbsenChecklist(aktifList, sessionKey = '') {
    const tbody = document.getElementById('absenChecklistBody');
    if (!tbody) return;

    if (!aktifList.length) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">Tidak ada anggota aktif di database.</td></tr>';
        return;
    }

    const [tanggal, ...kegParts] = sessionKey.split('__');
    const kegiatan = kegParts.join('__');

    const existingMap = new Map();
    if (tanggal && kegiatan) {
        APP_STATE.absensiList.forEach(ab => {
            if (ab.tanggal === tanggal && ab.kegiatan === kegiatan) {
                existingMap.set(ab.id_anggota, ab);
            }
        });
    }

    const statusMeta = {
        '-': 'st-none',
        H: 'st-hadir',
        I: 'st-izin',
        S: 'st-sakit',
        A: 'st-alpa'
    };

    tbody.innerHTML = aktifList.map((a, i) => {
        const rec = existingMap.get(a.id);
        const currentCode = rec ? normalizeAbsenCode(rec.status) : '-';
        const recId = rec ? rec.id : '';
        const cls = statusMeta[currentCode] || 'st-none';

        return `
          <tr data-absen-id="${escapeHtml(recId)}" data-anggota-id="${escapeHtml(a.id)}" data-anggota-nama="${escapeHtml(a.nama)}">
            <td>${i + 1}</td>
            <td><strong>${escapeHtml(a.nama)}</strong></td>
            <td>${escapeHtml(a.kelas || '-')}</td>
            <td>
              <select class="matrix-select abs-status-select ${cls}" style="width: 115px; padding: 0 22px 0 8px; text-align: left; text-align-last: left;"
                onchange="updateChecklistSelectColor(this)">
                <option value="-" ${currentCode === '-' ? 'selected' : ''}>- (Belum)</option>
                <option value="H" ${currentCode === 'H' ? 'selected' : ''}>H (Hadir)</option>
                <option value="I" ${currentCode === 'I' ? 'selected' : ''}>I (Izin)</option>
                <option value="S" ${currentCode === 'S' ? 'selected' : ''}>S (Sakit)</option>
                <option value="A" ${currentCode === 'A' ? 'selected' : ''}>A (Alpa)</option>
              </select>
            </td>
          </tr>`;
    }).join('');
}

function updateChecklistSelectColor(selectEl) {
    const map = { '-': 'st-none', H: 'st-hadir', I: 'st-izin', S: 'st-sakit', A: 'st-alpa' };
    selectEl.classList.remove('st-none', 'st-hadir', 'st-izin', 'st-sakit', 'st-alpa');
    selectEl.classList.add(map[selectEl.value] || 'st-none');
}

function setAllAbsenHadir() {
    document.querySelectorAll('#absenChecklistBody select.abs-status-select').forEach(sel => {
        sel.value = 'H';
        updateChecklistSelectColor(sel);
    });
    showToast('Semua anggota ditandai H (Hadir).');
}

function submitAbsensiBatch() {
    const sel = document.getElementById('absenSelectSession');
    const sessionKey = sel ? sel.value : '';
    if (!sessionKey) {
        return showToast('Pilih sesi latihan terlebih dahulu atau buat sesi baru.', 'error');
    }

    const [tanggal, ...kegParts] = sessionKey.split('__');
    const kegiatan = kegParts.join('__');

    const items = [];
    document.querySelectorAll('#absenChecklistBody tr[data-anggota-id]').forEach(tr => {
        const id = tr.getAttribute('data-absen-id') || '';
        const id_anggota = tr.getAttribute('data-anggota-id');
        const nama_anggota = tr.getAttribute('data-anggota-nama');
        const statusSel = tr.querySelector('select.abs-status-select');
        const code = statusSel ? statusSel.value : '-';

        items.push({
            id,
            id_anggota,
            nama_anggota,
            status: code === '-' ? '-' : absenCodeToFull(code),
            keterangan: ''
        });
    });

    if (items.length === 0) return showToast('Tidak ada anggota untuk dicatat kehadirannya.', 'error');

    showLoading('Menyimpan kehadiran sesi...');
    callServer('saveAbsensiBatch', APP_STATE.token, { tanggal, kegiatan, items }).then(res => {
        hideLoading();
        if (res && res.success) {
            showToast(res.message);
            toggleAbsensiInputForm(false);
            loadAbsensiTab();
        } else showToast((res && res.message) || 'Gagal menyimpan absensi.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function formatShortDate(isoDate) {
    if (!isoDate) return '-';
    const parts = isoDate.split('-');
    if (parts.length !== 3) return isoDate;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const monthIdx = parseInt(parts[1], 10) - 1;
    return `${parts[2]} ${months[monthIdx] || parts[1]} ${parts[0].slice(2)}`;
}

function renderAbsensiMatrix() {
    const thead = document.getElementById('absensiTableHead');
    const tbody = document.getElementById('absensiTableBody');
    const tfoot = document.getElementById('absensiTableFoot');

    const q = (document.getElementById('searchAbsensi')?.value || '').toLowerCase();
    const kelasFilter = document.getElementById('filterKelasAbsensi')?.value || '';
    const statusFilter = document.getElementById('filterStatusAbsensi')?.value || '';
    const bulanFilter = document.getElementById('filterBulanAbsensi')?.value || '';

    const sessionMap = new Map();
    APP_STATE.absensiList.forEach(ab => {
        if (bulanFilter && !(ab.tanggal || '').startsWith(bulanFilter)) return;
        const keg = ab.kegiatan || 'Latihan';
        const key = `${ab.tanggal}__${keg}`;
        if (!sessionMap.has(key)) {
            sessionMap.set(key, { key, tanggal: ab.tanggal, kegiatan: keg });
        }
    });

    const sessions = Array.from(sessionMap.values()).sort((a, b) => {
        const cmpDate = (a.tanggal || '').localeCompare(b.tanggal || '');
        return cmpDate !== 0 ? cmpDate : (a.kegiatan || '').localeCompare(b.kegiatan || '', 'id');
    });

    const recordMap = new Map();
    APP_STATE.absensiList.forEach(ab => {
        const keg = ab.kegiatan || 'Latihan';
        const sKey = `${ab.tanggal}__${keg}`;
        const rKey = `${ab.id_anggota}__${sKey}`;
        if (!recordMap.has(rKey)) recordMap.set(rKey, { ...ab, kegiatan: keg });
    });

    const memberMap = new Map();
    APP_STATE.anggotaList.forEach(a => {
        if (a.status === 'Aktif') {
            memberMap.set(a.id, { id: a.id, nama: a.nama, kelas: a.kelas || '-' });
        } else {
            const hasRecord = sessions.some(s => recordMap.has(`${a.id}__${s.key}`));
            if (hasRecord) memberMap.set(a.id, { id: a.id, nama: a.nama, kelas: a.kelas || '-' });
        }
    });

    APP_STATE.absensiList.forEach(ab => {
        if (bulanFilter && !(ab.tanggal || '').startsWith(bulanFilter)) return;
        if (ab.id_anggota && !memberMap.has(ab.id_anggota)) {
            memberMap.set(ab.id_anggota, { id: ab.id_anggota, nama: ab.nama_anggota, kelas: '-' });
        }
    });

    const members = Array.from(memberMap.values())
        .filter(m => {
            const matchText = (m.nama || '').toLowerCase().includes(q) || (m.kelas || '').toLowerCase().includes(q);
            const matchKelas = !kelasFilter || m.kelas === kelasFilter;
            if (!matchText || !matchKelas) return false;

            if (statusFilter) {
                return sessions.some(s => {
                    const rec = recordMap.get(`${m.id}__${s.key}`);
                    const code = rec ? normalizeAbsenCode(rec.status) : '-';
                    return code === statusFilter;
                });
            }
            return true;
        });

    const sessionHeadersHtml = sessions.map(s => `
        <th class="matrix-session-th">
          <div class="matrix-session-head">
            <div class="matrix-session-top">
              <span>${escapeHtml(formatShortDate(s.tanggal))}</span>
              <button type="button" class="session-del-btn no-export"
                data-tanggal="${escapeHtml(s.tanggal)}"
                data-kegiatan="${escapeHtml(s.kegiatan)}"
                title="Hapus seluruh sesi ${escapeHtml(s.kegiatan)}"
                onclick="confirmDeleteAbsensiSession(this.dataset.tanggal, this.dataset.kegiatan)">
                <i class="ri-delete-bin-line"></i>
              </button>
            </div>
            <span class="matrix-session-title" title="${escapeHtml(s.kegiatan)}">${escapeHtml(s.kegiatan)}</span>
          </div>
        </th>`).join('');

    thead.innerHTML = `
        <tr>
          <th class="matrix-col-sticky-no">No</th>
          <th class="matrix-col-sticky-nama">Nama Anggota</th>
          <th class="matrix-col-sticky-kelas">Kelas</th>
          ${sessionHeadersHtml}
          <th class="matrix-stat-th matrix-stat-divider" title="Hadir">H</th>
          <th class="matrix-stat-th" title="Izin">I</th>
          <th class="matrix-stat-th" title="Sakit">S</th>
          <th class="matrix-stat-th" title="Alpa">A</th>
          <th class="matrix-stat-th" title="Persentase Kehadiran">%</th>
        </tr>`;

    const totalCols = 8 + sessions.length;
    if (members.length === 0 || sessions.length === 0) {
        const emptyMsg = sessions.length === 0
            ? 'Belum ada sesi latihan. Klik "Buat Sesi" untuk membuat sesi baru, lalu klik "Catat Sesi" untuk mengisi kehadiran (H, I, S, A).'
            : 'Tidak ada anggota yang sesuai dengan filter.';
        tbody.innerHTML = `<tr><td colspan="${totalCols}" style="text-align:center; padding: 26px; color: var(--text-muted);">${emptyMsg}</td></tr>`;
        tfoot.innerHTML = '';
        return;
    }

    const statusMeta = {
        '-': { cls: 'st-none', label: 'Belum Diisi' },
        H: { cls: 'st-hadir', label: 'Hadir' },
        I: { cls: 'st-izin', label: 'Izin' },
        S: { cls: 'st-sakit', label: 'Sakit' },
        A: { cls: 'st-alpa', label: 'Alpa' }
    };

    const sessionTotals = sessions.map(() => ({ hadir: 0, recorded: 0 }));

    tbody.innerHTML = members.map((m, idx) => {
        let hCount = 0, iCount = 0, sCount = 0, aCount = 0;

        const cellsHtml = sessions.map((s, sIdx) => {
            const rec = recordMap.get(`${m.id}__${s.key}`);
            const code = rec ? normalizeAbsenCode(rec.status) : '-';
            const meta = statusMeta[code] || statusMeta['-'];

            if (rec && code !== '-') {
                sessionTotals[sIdx].recorded++;
                if (code === 'H') { hCount++; sessionTotals[sIdx].hadir++; }
                else if (code === 'I') iCount++;
                else if (code === 'S') sCount++;
                else if (code === 'A') aCount++;
            }

            const hasNote = rec && rec.keterangan && rec.keterangan.trim() !== '';
            const tip = `${meta.label}${hasNote ? ': ' + rec.keterangan : ''}`;

            return `
            <td class="matrix-cell-center">
              <div class="matrix-cell-wrap">
                <select class="matrix-select ${meta.cls}"
                  aria-label="Status absensi ${escapeHtml(m.nama)} pada ${escapeHtml(s.kegiatan)}"
                  title="${escapeHtml(tip)}"
                  data-absen-id="${rec ? escapeHtml(rec.id) : ''}"
                  data-anggota-id="${escapeHtml(m.id)}"
                  data-anggota-nama="${escapeHtml(m.nama)}"
                  data-tanggal="${escapeHtml(s.tanggal)}"
                  data-kegiatan="${escapeHtml(s.kegiatan)}"
                  onchange="handleAbsensiSelectChange(this)">
                  <option value="-" ${code === '-' ? 'selected' : ''}>-</option>
                  <option value="H" ${code === 'H' ? 'selected' : ''}>H</option>
                  <option value="I" ${code === 'I' ? 'selected' : ''}>I</option>
                  <option value="S" ${code === 'S' ? 'selected' : ''}>S</option>
                  <option value="A" ${code === 'A' ? 'selected' : ''}>A</option>
                </select>
              </div>
            </td>`;
        }).join('');

        const totalRec = hCount + iCount + sCount + aCount;
        const pct = totalRec > 0 ? Math.round((hCount / totalRec) * 100) : 0;

        return `
          <tr>
            <td class="matrix-col-sticky-no">${idx + 1}</td>
            <td class="matrix-col-sticky-nama"><strong>${escapeHtml(m.nama)}</strong></td>
            <td class="matrix-col-sticky-kelas">${escapeHtml(m.kelas)}</td>
            ${cellsHtml}
            <td class="matrix-stat-td matrix-stat-divider"><strong>${hCount}</strong></td>
            <td class="matrix-stat-td">${iCount}</td>
            <td class="matrix-stat-td">${sCount}</td>
            <td class="matrix-stat-td">${aCount}</td>
            <td class="matrix-stat-td"><strong>${pct}%</strong></td>
          </tr>`;
    }).join('');

    const footerCells = sessionTotals.map(t =>
        `<td class="matrix-cell-center">${t.hadir}/${t.recorded}</td>`
    ).join('');

    tfoot.innerHTML = `
        <tr>
          <td class="matrix-col-sticky-no"></td>
          <td class="matrix-col-sticky-nama">Total Hadir / Sesi</td>
          <td class="matrix-col-sticky-kelas">${members.length} Org</td>
          ${footerCells}
          <td class="matrix-stat-td matrix-stat-divider" colspan="5">${sessions.length} Sesi</td>
        </tr>`;
}

function handleAbsensiSelectChange(selectEl) {
    const code = selectEl.value;
    const fullStatus = code === '-' ? '-' : absenCodeToFull(code);
    const id = selectEl.dataset.absenId || '';
    const existing = id ? APP_STATE.absensiList.find(x => x.id === id) : null;

    const payload = {
        id,
        tanggal: selectEl.dataset.tanggal,
        kegiatan: selectEl.dataset.kegiatan,
        id_anggota: selectEl.dataset.anggotaId,
        nama_anggota: selectEl.dataset.anggotaNama,
        status: fullStatus,
        keterangan: existing ? (existing.keterangan || '') : ''
    };

    selectEl.disabled = true;
    callServer('saveAbsensiSingle', APP_STATE.token, payload)
        .then(res => {
            selectEl.disabled = false;
            if (res && res.success) {
                if (res.item) {
                    const idx = APP_STATE.absensiList.findIndex(x => x.id === res.item.id);
                    if (idx > -1) APP_STATE.absensiList[idx] = res.item;
                    else APP_STATE.absensiList.unshift(res.item);
                } else if (existing) {
                    existing.status = fullStatus;
                }
                renderAbsensiMatrix();
                showToast(`${payload.nama_anggota}: ${code === '-' ? 'Belum diisi' : `${code} (${fullStatus})`}`);
            } else {
                showToast((res && res.message) || 'Gagal menyimpan status.', 'error');
                renderAbsensiMatrix();
            }
        })
        .catch(err => {
            selectEl.disabled = false;
            showToast('Gagal menyimpan status: ' + err.message, 'error');
            renderAbsensiMatrix();
        });
}

function filterAbsensiTable() {
    renderAbsensiMatrix();
}

function openEditAbsensiById(id) {
    const rec = APP_STATE.absensiList.find(x => x.id === id);
    if (rec) openEditAbsensiModal(rec);
}

function openEditAbsensiModal(ab) {
    document.getElementById('editAbsenId').value = ab.id;
    document.getElementById('editAbsenNama').value = ab.nama_anggota;
    document.getElementById('editAbsenTanggal').value = ab.tanggal;
    document.getElementById('editAbsenKegiatan').value = ab.kegiatan;
    const code = normalizeAbsenCode(ab.status);
    document.getElementById('editAbsenStatus').value = code === '-' ? 'Hadir' : absenCodeToFull(code);
    document.getElementById('editAbsenKet').value = ab.keterangan || '';
    document.getElementById('absensiEditModal').classList.remove('hidden');
}

function submitEditAbsensi(e) {
    e.preventDefault();
    const payload = {
        id: document.getElementById('editAbsenId').value,
        tanggal: document.getElementById('editAbsenTanggal').value,
        kegiatan: document.getElementById('editAbsenKegiatan').value,
        status: document.getElementById('editAbsenStatus').value,
        keterangan: document.getElementById('editAbsenKet').value
    };
    showLoading('Memperbarui absensi...');
    callServer('updateAbsensiSingle', APP_STATE.token, payload).then(res => {
        hideLoading();
        if (res && res.success) { closeModal('absensiEditModal'); showToast(res.message); loadAbsensiTab(); }
        else showToast((res && res.message) || 'Gagal memperbarui absensi.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function confirmDeleteAbsensiFromModal() {
    const id = document.getElementById('editAbsenId').value;
    const nama = document.getElementById('editAbsenNama').value;
    if (!id) return;
    closeModal('absensiEditModal');
    confirmDeleteAbsensi(id, nama);
}

function confirmDeleteAbsensi(id, nama) {
    openConfirmDelete(`Hapus catatan absensi untuk "${nama}"?`, () => {
        showLoading('Menghapus catatan...');
        callServer('deleteAbsensi', APP_STATE.token, id).then(res => {
            hideLoading();
            if (res && res.success) { showToast(res.message); loadAbsensiTab(); }
            else showToast((res && res.message) || 'Gagal menghapus catatan.', 'error');
        }).catch(err => {
            hideLoading();
            showToast('Error: ' + err.message, 'error');
        });
    });
}

function confirmDeleteAbsensiSession(tanggal, kegiatan) {
    openConfirmDelete(`Hapus seluruh catatan absensi pada sesi "${kegiatan}" (${tanggal})?`, () => {
        showLoading('Menghapus sesi absensi...');
        callServer('deleteAbsensiSession', APP_STATE.token, tanggal, kegiatan).then(res => {
            hideLoading();
            if (res && res.success) { showToast(res.message); loadAbsensiTab(); }
            else showToast((res && res.message) || 'Gagal menghapus sesi.', 'error');
        }).catch(err => {
            hideLoading();
            showToast('Error: ' + err.message, 'error');
        });
    });
}

// --- 3. SURAT MASUK & KELUAR ---
function loadSurat() {
    callServer('getSurat', APP_STATE.token).then(res => {
        hideLoading();
        if (res && res.success) {
            APP_STATE.suratList = res.data;
            renderSuratTable(APP_STATE.suratList);
        } else showToast((res && res.message) || 'Gagal memuat surat.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function renderSuratTable(list) {
    const tbody = document.getElementById('suratTableBody');
    tbody.innerHTML = list.length ? '' : '<tr><td colspan="8" style="text-align:center;">Belum ada agenda surat.</td></tr>';
    list.forEach((s, i) => {
        const badge = s.jenis === 'Masuk' ? 'badge-success' : 'badge-navy';
        const linkHtml = s.link ? `<a href="${escapeHtml(s.link)}" target="_blank" style="color:var(--navy-accent);font-weight:600;">Buka File</a>` : '-';
        tbody.innerHTML += `
          <tr>
            <td>${i + 1}</td>
            <td><span class="badge ${badge}">${escapeHtml(s.jenis)}</span></td>
            <td><strong>${escapeHtml(s.nomor)}</strong></td>
            <td>${escapeHtml(s.tanggal)}</td>
            <td>${escapeHtml(s.perihal)}</td>
            <td>${escapeHtml(s.pihak)}</td>
            <td>${linkHtml}</td>
            <td class="no-export">
              <button class="btn btn-outline btn-sm" onclick='openSuratModal(${JSON.stringify(s)})'><i class="ri-edit-line"></i></button>
              <button class="btn btn-danger btn-sm" onclick="confirmDeleteSurat('${s.id}', '${escapeHtml(s.nomor)}')"><i class="ri-delete-bin-line"></i></button>
            </td>
          </tr>`;
    });
}

function filterSuratTable() {
    const q = document.getElementById('searchSurat').value.toLowerCase();
    const jn = document.getElementById('filterJenisSurat').value;
    renderSuratTable(APP_STATE.suratList.filter(s => {
        const matchText = s.nomor.toLowerCase().includes(q) || s.perihal.toLowerCase().includes(q) || s.pihak.toLowerCase().includes(q);
        const matchJenis = !jn || s.jenis === jn;
        return matchText && matchJenis;
    }));
}

function openSuratModal(data = null) {
    document.getElementById('suratForm').reset();
    if (data) {
        document.getElementById('suratModalTitle').textContent = 'Edit Agenda Surat';
        document.getElementById('formSuratId').value = data.id;
        document.getElementById('formSuratJenis').value = data.jenis;
        document.getElementById('formSuratTanggal').value = data.tanggal;
        document.getElementById('formSuratNomor').value = data.nomor;
        document.getElementById('formSuratPerihal').value = data.perihal;
        document.getElementById('formSuratPihak').value = data.pihak;
        document.getElementById('formSuratLink').value = data.link || '';
    } else {
        document.getElementById('suratModalTitle').textContent = 'Catat Agenda Surat';
        document.getElementById('formSuratId').value = '';
        document.getElementById('formSuratTanggal').valueAsDate = new Date();
    }
    document.getElementById('suratModal').classList.remove('hidden');
}

function submitSuratForm(e) {
    e.preventDefault();
    const payload = {
        id: document.getElementById('formSuratId').value,
        jenis: document.getElementById('formSuratJenis').value,
        tanggal: document.getElementById('formSuratTanggal').value,
        nomor: document.getElementById('formSuratNomor').value,
        perihal: document.getElementById('formSuratPerihal').value,
        pihak: document.getElementById('formSuratPihak').value,
        link: document.getElementById('formSuratLink').value
    };
    showLoading('Menyimpan surat...');
    callServer('saveSurat', APP_STATE.token, payload).then(res => {
        hideLoading();
        if (res && res.success) { closeModal('suratModal'); showToast(res.message); loadSurat(); }
        else showToast((res && res.message) || 'Gagal menyimpan surat.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function confirmDeleteSurat(id, nomor) {
    openConfirmDelete(`Hapus agenda surat nomor "${nomor}"?`, () => {
        showLoading('Menghapus surat...');
        callServer('deleteSurat', APP_STATE.token, id).then(res => {
            hideLoading();
            if (res && res.success) { showToast(res.message); loadSurat(); }
            else showToast((res && res.message) || 'Gagal menghapus surat.', 'error');
        }).catch(err => {
            hideLoading();
            showToast('Error: ' + err.message, 'error');
        });
    });
}

// --- 4. NOTULEN RAPAT ---
function loadNotulen() {
    callServer('getNotulen', APP_STATE.token).then(res => {
        hideLoading();
        if (res && res.success) {
            APP_STATE.notulenList = res.data;
            renderNotulenTable(APP_STATE.notulenList);
        } else showToast((res && res.message) || 'Gagal memuat notulen.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function renderNotulenTable(list) {
    const tbody = document.getElementById('notulenTableBody');
    tbody.innerHTML = list.length ? '' : '<tr><td colspan="7" style="text-align:center;">Belum ada notulen rapat.</td></tr>';
    list.forEach((n, i) => {
        tbody.innerHTML += `
          <tr>
            <td>${i + 1}</td>
            <td>${escapeHtml(n.tanggal)}</td>
            <td><strong>${escapeHtml(n.agenda)}</strong></td>
            <td>${escapeHtml(n.pimpinan)}</td>
            <td>${escapeHtml(n.jumlah_hadir)} Org</td>
            <td><small><strong>Isi:</strong> ${escapeHtml(n.isi)}<br><strong>Kesimpulan:</strong> ${escapeHtml(n.kesimpulan)}</small></td>
            <td class="no-export">
              <button class="btn btn-outline btn-sm" onclick='openNotulenModal(${JSON.stringify(n)})'><i class="ri-edit-line"></i></button>
              <button class="btn btn-danger btn-sm" onclick="confirmDeleteNotulen('${n.id}', '${escapeHtml(n.agenda)}')"><i class="ri-delete-bin-line"></i></button>
            </td>
          </tr>`;
    });
}

function filterNotulenTable() {
    const q = document.getElementById('searchNotulen').value.toLowerCase();
    renderNotulenTable(APP_STATE.notulenList.filter(n =>
        n.agenda.toLowerCase().includes(q) || n.pimpinan.toLowerCase().includes(q) || n.isi.toLowerCase().includes(q)
    ));
}

function openNotulenModal(data = null) {
    document.getElementById('notulenForm').reset();
    if (data) {
        document.getElementById('notulenModalTitle').textContent = 'Edit Notulen Rapat';
        document.getElementById('formNotulenId').value = data.id;
        document.getElementById('formNotulenTanggal').value = data.tanggal;
        document.getElementById('formNotulenHadir').value = data.jumlah_hadir;
        document.getElementById('formNotulenAgenda').value = data.agenda;
        document.getElementById('formNotulenPimpinan').value = data.pimpinan;
        document.getElementById('formNotulenIsi').value = data.isi;
        document.getElementById('formNotulenKesimpulan').value = data.kesimpulan;
    } else {
        document.getElementById('notulenModalTitle').textContent = 'Tambah Notulen Rapat';
        document.getElementById('formNotulenId').value = '';
        document.getElementById('formNotulenTanggal').valueAsDate = new Date();
    }
    document.getElementById('notulenModal').classList.remove('hidden');
}

function submitNotulenForm(e) {
    e.preventDefault();
    const payload = {
        id: document.getElementById('formNotulenId').value,
        tanggal: document.getElementById('formNotulenTanggal').value,
        jumlah_hadir: document.getElementById('formNotulenHadir').value,
        agenda: document.getElementById('formNotulenAgenda').value,
        pimpinan: document.getElementById('formNotulenPimpinan').value,
        isi: document.getElementById('formNotulenIsi').value,
        kesimpulan: document.getElementById('formNotulenKesimpulan').value
    };
    showLoading('Menyimpan notulen...');
    callServer('saveNotulen', APP_STATE.token, payload).then(res => {
        hideLoading();
        if (res && res.success) { closeModal('notulenModal'); showToast(res.message); loadNotulen(); }
        else showToast((res && res.message) || 'Gagal menyimpan notulen.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function confirmDeleteNotulen(id, agenda) {
    openConfirmDelete(`Hapus notulen rapat "${agenda}"?`, () => {
        showLoading('Menghapus notulen...');
        callServer('deleteNotulen', APP_STATE.token, id).then(res => {
            hideLoading();
            if (res && res.success) { showToast(res.message); loadNotulen(); }
            else showToast((res && res.message) || 'Gagal menghapus notulen.', 'error');
        }).catch(err => {
            hideLoading();
            showToast('Error: ' + err.message, 'error');
        });
    });
}

// --- 5. PIKET PENGIBARAN / PIKET BENDERA ---
function normalizePiketCode(status) {
    const s = (status || '').toString().trim().toUpperCase();
    if (s === '-' || s === 'TIDAK DIJADWALKAN' || s === 'LIBUR' || s === '') return '-';
    if (s === 'J' || s === 'JADWAL' || s === 'DIJADWALKAN') return 'J';
    if (s === 'H' || s === 'HADIR') return 'H';
    if (s === 'I' || s === 'IZIN') return 'I';
    if (s === 'S' || s === 'SAKIT') return 'S';
    if (s === 'A' || s === 'ALPA') return 'A';
    return '-';
}

function piketCodeLabel(code) {
    const map = { '-': 'Tidak Dijadwalkan', 'J': 'Dijadwalkan', 'H': 'Hadir', 'I': 'Izin', 'S': 'Sakit', 'A': 'Alpa' };
    return map[code] || 'Tidak Dijadwalkan';
}

function togglePiketCreateSessionForm(forceState) {
    const createCard = document.getElementById('piketCreateSessionCard');
    const inputCard = document.getElementById('piketInputCard');
    if (!createCard) return;

    const isHidden = createCard.classList.contains('hidden');
    const show = typeof forceState === 'boolean' ? forceState : isHidden;

    if (show && inputCard) inputCard.classList.add('hidden');
    createCard.classList.toggle('hidden', !show);
    if (show) {
        const tglEl = document.getElementById('piketNewSessionTanggal');
        const kegEl = document.getElementById('piketNewSessionKegiatan');
        if (tglEl && !tglEl.value) tglEl.value = new Date().toISOString().split('T')[0];
        if (kegEl) kegEl.focus();
    }
}

async function submitPiketCreateSession() {
    const tanggal = (document.getElementById('piketNewSessionTanggal')?.value || '').trim();
    const kegiatan = (document.getElementById('piketNewSessionKegiatan')?.value || '').trim();

    if (!tanggal || !kegiatan) {
        showToast('Tanggal dan jenis upacara/nama sesi wajib diisi.', 'error');
        return;
    }

    const anggotaAktif = (APP_STATE.anggotaList || []).filter(a => (a.status || 'Aktif').toLowerCase() === 'aktif');
    if (anggotaAktif.length === 0) {
        showToast('Belum ada anggota aktif untuk membuat sesi piket.', 'error');
        return;
    }

    const items = anggotaAktif.map(m => ({ id: '', id_anggota: m.id, nama_anggota: m.nama, status: '-', keterangan: '' }));
    const payload = { tanggal, kegiatan, items };
    showLoading('Membuat sesi piket baru...');
    try {
        const res = await callServer('savePiketBatch', APP_STATE.token, payload);
        hideLoading();
        if (res && res.success) {
            showToast(`Sesi "${kegiatan}" berhasil dibuat.`, 'success');
            const kegEl = document.getElementById('piketNewSessionKegiatan');
            if (kegEl) kegEl.value = '';
            togglePiketCreateSessionForm(false);
            loadPiketTab();
        } else {
            showToast((res && res.message) || 'Gagal membuat sesi piket baru.', 'error');
        }
    } catch (err) {
        hideLoading();
        showToast('Gagal membuat sesi piket: ' + err.message, 'error');
    }
}

function togglePiketInputForm(forceState) {
    const card = document.getElementById('piketInputCard');
    const createCard = document.getElementById('piketCreateSessionCard');
    if (!card) return;

    const isHidden = card.classList.contains('hidden');
    const show = typeof forceState === 'boolean' ? forceState : isHidden;

    if (show && createCard) createCard.classList.add('hidden');
    card.classList.toggle('hidden', !show);
    if (show) {
        const tglEl = document.getElementById('piketInputTanggal');
        if (tglEl && !tglEl.value) tglEl.value = new Date().toISOString().split('T')[0];
        renderPiketChecklist();
    }
}

function openPiketNewSession() {
    const tglEl = document.getElementById('piketInputTanggal');
    const kegEl = document.getElementById('piketInputKegiatan');
    if (tglEl) tglEl.value = new Date().toISOString().split('T')[0];
    if (kegEl) kegEl.value = '';
    togglePiketInputForm(true);
    if (kegEl) kegEl.focus();
}

function loadPiketTab() {
    Promise.all([
        callServer('getAnggota', APP_STATE.token),
        callServer('getPiket', APP_STATE.token)
    ]).then(([resAng, resPkt]) => {
        hideLoading();
        if (resAng && resAng.success) {
            APP_STATE.anggotaList = resAng.data;
            populateKelasDropdowns();
            renderPiketChecklist(APP_STATE.anggotaList.filter(a => a.status === 'Aktif'));
        }
        if (resPkt && resPkt.success) {
            APP_STATE.piketList = flattenMatrixResponse(resPkt.data, 'Upacara Bendera');
            renderPiketMatrix();
        } else showToast((resPkt && resPkt.message) || 'Gagal memuat piket.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Gagal memuat piket: ' + err.message, 'error');
    });
}

function renderPiketChecklist(listOverride = null) {
    const tbody = document.getElementById('piketChecklistBody');
    if (!tbody) return;

    const anggotaAktif = Array.isArray(listOverride)
        ? listOverride
        : (APP_STATE.anggotaList || []).filter(a => (a.status || 'Aktif').toLowerCase() === 'aktif');

    if (anggotaAktif.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">Belum ada anggota aktif.</td></tr>';
        return;
    }

    tbody.innerHTML = anggotaAktif.map((m, idx) => `
        <tr data-id-anggota="${escapeHtml(m.id)}" data-nama-anggota="${escapeHtml(m.nama)}" data-record-id="">
            <td>${idx + 1}</td>
            <td>${escapeHtml(m.nama || '-')}</td>
            <td>${escapeHtml(m.kelas || '-')}</td>
            <td>
                <select class="form-control piket-status-input">
                    <option value="-" selected>- · Tdk Dijadwalkan</option>
                    <option value="J">J · Dijadwalkan</option>
                    <option value="H">H · Hadir</option>
                    <option value="I">I · Izin</option>
                    <option value="S">S · Sakit</option>
                    <option value="A">A · Alpa</option>
                </select>
            </td>
        </tr>
    `).join('');
}

function setAllPiketDefault() {
    document.querySelectorAll('#piketChecklistBody .piket-status-input').forEach(sel => { sel.value = '-'; });
}

async function submitPiketBatch() {
    const tanggal = (document.getElementById('piketInputTanggal')?.value || '').trim();
    const kegiatan = (document.getElementById('piketInputKegiatan')?.value || '').trim();

    if (!tanggal || !kegiatan) {
        showToast('Tanggal dan jenis upacara/sesi piket wajib diisi.', 'error');
        return;
    }

    const rows = document.querySelectorAll('#piketChecklistBody tr[data-id-anggota]');
    const items = [];
    rows.forEach(tr => {
        const id_anggota = tr.getAttribute('data-id-anggota');
        const nama_anggota = tr.getAttribute('data-nama-anggota') || '';
        const id = tr.getAttribute('data-record-id') || '';
        const status = tr.querySelector('.piket-status-input')?.value || '-';
        items.push({ id, id_anggota, nama_anggota, status, keterangan: '' });
    });

    if (items.length === 0) {
        showToast('Tidak ada data anggota untuk disimpan.', 'error');
        return;
    }

    const payload = { tanggal, kegiatan, items };
    showLoading('Menyimpan sesi piket...');
    try {
        const res = await callServer('savePiketBatch', APP_STATE.token, payload);
        hideLoading();
        if (res && res.success) {
            showToast(res.message || 'Sesi piket berhasil disimpan.', 'success');
            togglePiketInputForm(false);
            loadPiketTab();
        } else {
            showToast((res && res.message) || 'Gagal menyimpan sesi piket.', 'error');
        }
    } catch (err) {
        hideLoading();
        showToast('Gagal menyimpan sesi piket: ' + err.message, 'error');
    }
}

function renderPiketMatrix() {
    const thead = document.getElementById('piketTableHead');
    const tbody = document.getElementById('piketTableBody');
    const tfoot = document.getElementById('piketTableFoot');

    const q = (document.getElementById('searchPiket')?.value || '').toLowerCase();
    const kelasFilter = document.getElementById('filterKelasPiket')?.value || '';
    const statusFilter = document.getElementById('filterStatusPiket')?.value || '';
    const bulanFilter = document.getElementById('filterBulanPiket')?.value || '';

    const sessionMap = new Map();
    APP_STATE.piketList.forEach(pk => {
        if (bulanFilter && !(pk.tanggal || '').startsWith(bulanFilter)) return;
        const keg = pk.kegiatan || pk.jenis || 'Upacara Bendera';
        const key = `${pk.tanggal}__${keg}`;
        if (!sessionMap.has(key)) sessionMap.set(key, { key, tanggal: pk.tanggal, kegiatan: keg });
    });

    const sessions = Array.from(sessionMap.values()).sort((a, b) => {
        const cmpDate = (a.tanggal || '').localeCompare(b.tanggal || '');
        return cmpDate !== 0 ? cmpDate : (a.kegiatan || '').localeCompare(b.kegiatan || '', 'id');
    });

    const recordMap = new Map();
    APP_STATE.piketList.forEach(pk => {
        const keg = pk.kegiatan || pk.jenis || 'Upacara Bendera';
        const sKey = `${pk.tanggal}__${keg}`;
        const rKey = `${pk.id_anggota}__${sKey}`;
        if (!recordMap.has(rKey)) recordMap.set(rKey, { ...pk, kegiatan: keg });
    });

    const memberMap = new Map();
    APP_STATE.anggotaList.forEach(a => {
        if (a.status === 'Aktif') memberMap.set(a.id, { id: a.id, nama: a.nama, kelas: a.kelas || '-' });
        else if (sessions.some(s => recordMap.has(`${a.id}__${s.key}`))) memberMap.set(a.id, { id: a.id, nama: a.nama, kelas: a.kelas || '-' });
    });

    APP_STATE.piketList.forEach(pk => {
        if (bulanFilter && !(pk.tanggal || '').startsWith(bulanFilter)) return;
        if (pk.id_anggota && !memberMap.has(pk.id_anggota)) memberMap.set(pk.id_anggota, { id: pk.id_anggota, nama: pk.nama_anggota, kelas: '-' });
    });

    const members = Array.from(memberMap.values()).filter(m => {
        const matchText = (m.nama || '').toLowerCase().includes(q) || (m.kelas || '').toLowerCase().includes(q);
        const matchKelas = !kelasFilter || m.kelas === kelasFilter;
        if (!matchText || !matchKelas) return false;
        if (statusFilter) {
            return sessions.some(s => {
                const rec = recordMap.get(`${m.id}__${s.key}`);
                return (rec ? normalizePiketCode(rec.status) : '-') === statusFilter;
            });
        }
        return true;
    });

    const sessionHeadersHtml = sessions.map(s => `
        <th class="matrix-session-th">
          <div class="matrix-session-head">
            <div class="matrix-session-top">
              <span>${escapeHtml(formatShortDate(s.tanggal))}</span>
              <button type="button" class="session-del-btn no-export"
                data-tanggal="${escapeHtml(s.tanggal)}"
                data-kegiatan="${escapeHtml(s.kegiatan)}"
                title="Hapus seluruh sesi ${escapeHtml(s.kegiatan)}"
                onclick="confirmDeletePiketSession(this.dataset.tanggal, this.dataset.kegiatan)">
                <i class="ri-delete-bin-line"></i>
              </button>
            </div>
            <span class="matrix-session-title" title="${escapeHtml(s.kegiatan)}">${escapeHtml(s.kegiatan)}</span>
          </div>
        </th>`).join('');

    thead.innerHTML = `
        <tr>
          <th class="matrix-col-sticky-no">No</th>
          <th class="matrix-col-sticky-nama">Nama Anggota</th>
          <th class="matrix-col-sticky-kelas">Kelas</th>
          ${sessionHeadersHtml}
          <th class="matrix-stat-th matrix-stat-divider" title="Dijadwalkan">J</th>
          <th class="matrix-stat-th" title="Hadir">H</th>
          <th class="matrix-stat-th" title="Izin">I</th>
          <th class="matrix-stat-th" title="Sakit">S</th>
          <th class="matrix-stat-th" title="Alpa">A</th>
          <th class="matrix-stat-th" title="Persentase Kehadiran Piket">%</th>
        </tr>`;

    const totalCols = 9 + sessions.length;
    if (members.length === 0 || sessions.length === 0) {
        const emptyMsg = sessions.length === 0
            ? 'Belum ada sesi piket bendera tercatat. Klik "Catat Sesi" untuk menambahkan jadwal & absensi piket.'
            : 'Tidak ada anggota yang sesuai dengan filter.';
        tbody.innerHTML = `<tr><td colspan="${totalCols}" style="text-align:center; padding: 26px; color: var(--text-muted);">${emptyMsg}</td></tr>`;
        tfoot.innerHTML = '';
        return;
    }

    const piketMeta = {
        '-': { cls: 'st-none', label: 'Tidak Dijadwalkan' },
        'J': { cls: 'st-jadwal', label: 'Dijadwalkan' },
        'H': { cls: 'st-hadir', label: 'Hadir' },
        'I': { cls: 'st-izin', label: 'Izin' },
        'S': { cls: 'st-sakit', label: 'Sakit' },
        'A': { cls: 'st-alpa', label: 'Alpa' }
    };

    const sessionTotals = sessions.map(() => ({ aktif: 0, hadir: 0 }));

    tbody.innerHTML = members.map((m, idx) => {
        let jCount = 0, hCount = 0, iCount = 0, sCount = 0, aCount = 0;

        const cellsHtml = sessions.map((s, sIdx) => {
            const rec = recordMap.get(`${m.id}__${s.key}`);
            const code = rec ? normalizePiketCode(rec.status) : '-';
            const meta = piketMeta[code] || piketMeta['-'];

            if (code !== '-') {
                sessionTotals[sIdx].aktif++;
                if (code === 'J') jCount++;
                else if (code === 'H') { hCount++; sessionTotals[sIdx].hadir++; }
                else if (code === 'I') iCount++;
                else if (code === 'S') sCount++;
                else if (code === 'A') aCount++;
            }

            const hasNote = rec && rec.keterangan && rec.keterangan.trim() !== '';
            const tip = `${meta.label}${hasNote ? ': ' + rec.keterangan : ''}`;

            return `
            <td class="matrix-cell-center">
              <div class="matrix-cell-wrap">
                <select class="matrix-select ${meta.cls}"
                  aria-label="Status piket bendera ${escapeHtml(m.nama)} pada ${escapeHtml(s.kegiatan)}"
                  title="${escapeHtml(tip)}"
                  data-piket-id="${rec ? escapeHtml(rec.id) : ''}"
                  data-anggota-id="${escapeHtml(m.id)}"
                  data-anggota-nama="${escapeHtml(m.nama)}"
                  data-tanggal="${escapeHtml(s.tanggal)}"
                  data-kegiatan="${escapeHtml(s.kegiatan)}"
                  onchange="handlePiketSelectChange(this)">
                  <option value="-" ${code === '-' ? 'selected' : ''}>-</option>
                  <option value="J" ${code === 'J' ? 'selected' : ''}>J</option>
                  <option value="H" ${code === 'H' ? 'selected' : ''}>H</option>
                  <option value="I" ${code === 'I' ? 'selected' : ''}>I</option>
                  <option value="S" ${code === 'S' ? 'selected' : ''}>S</option>
                  <option value="A" ${code === 'A' ? 'selected' : ''}>A</option>
                </select>
              </div>
            </td>`;
        }).join('');

        const totalRealisasi = hCount + iCount + sCount + aCount;
        const pct = totalRealisasi > 0 ? Math.round((hCount / totalRealisasi) * 100) : 0;

        return `
          <tr>
            <td class="matrix-col-sticky-no">${idx + 1}</td>
            <td class="matrix-col-sticky-nama"><strong>${escapeHtml(m.nama)}</strong></td>
            <td class="matrix-col-sticky-kelas">${escapeHtml(m.kelas)}</td>
            ${cellsHtml}
            <td class="matrix-stat-td matrix-stat-divider">${jCount}</td>
            <td class="matrix-stat-td"><strong>${hCount}</strong></td>
            <td class="matrix-stat-td">${iCount}</td>
            <td class="matrix-stat-td">${sCount}</td>
            <td class="matrix-stat-td">${aCount}</td>
            <td class="matrix-stat-td"><strong>${pct}%</strong></td>
          </tr>`;
    }).join('');

    const footerCells = sessionTotals.map(t => `<td class="matrix-cell-center" title="Hadir / Total Dijadwalkan">${t.hadir}/${t.aktif}</td>`).join('');

    tfoot.innerHTML = `
        <tr>
          <td class="matrix-col-sticky-no"></td>
          <td class="matrix-col-sticky-nama">Hadir / Petugas Sesi</td>
          <td class="matrix-col-sticky-kelas">${members.length} Org</td>
          ${footerCells}
          <td class="matrix-stat-td matrix-stat-divider" colspan="6">${sessions.length} Sesi</td>
        </tr>`;
}

function handlePiketSelectChange(selectEl) {
    const code = selectEl.value;
    const id = selectEl.dataset.piketId || '';
    const existing = id ? APP_STATE.piketList.find(x => x.id === id) : null;

    const payload = {
        id,
        tanggal: selectEl.dataset.tanggal,
        kegiatan: selectEl.dataset.kegiatan,
        id_anggota: selectEl.dataset.anggotaId,
        nama_anggota: selectEl.dataset.anggotaNama,
        status: code,
        keterangan: existing ? (existing.keterangan || '') : ''
    };

    selectEl.disabled = true;
    callServer('savePiketSingle', APP_STATE.token, payload)
        .then(res => {
            selectEl.disabled = false;
            if (res && res.success) {
                if (res.item) {
                    const idx = APP_STATE.piketList.findIndex(x => x.id === res.item.id);
                    if (idx > -1) APP_STATE.piketList[idx] = res.item;
                    else APP_STATE.piketList.unshift(res.item);
                } else if (existing) {
                    existing.status = code;
                }
                renderPiketMatrix();
                showToast(`${payload.nama_anggota}: ${code} (${piketCodeLabel(code)})`);
            } else {
                showToast((res && res.message) || 'Gagal menyimpan piket.', 'error');
                renderPiketMatrix();
            }
        })
        .catch(err => {
            selectEl.disabled = false;
            showToast('Gagal menyimpan piket bendera: ' + err.message, 'error');
            renderPiketMatrix();
        });
}

function filterPiketTable() { renderPiketMatrix(); }

function openEditPiketById(id) {
    const rec = APP_STATE.piketList.find(x => x.id === id);
    if (rec) openEditPiketModal(rec);
}

function openEditPiketModal(pk) {
    document.getElementById('editPiketId').value = pk.id;
    document.getElementById('editPiketNama').value = pk.nama_anggota;
    document.getElementById('editPiketTanggal').value = pk.tanggal;
    document.getElementById('editPiketKegiatan').value = pk.kegiatan || pk.jenis || '';
    document.getElementById('editPiketStatus').value = normalizePiketCode(pk.status);
    document.getElementById('editPiketKet').value = pk.keterangan || '';
    document.getElementById('piketEditModal').classList.remove('hidden');
}

function submitEditPiket(e) {
    e.preventDefault();
    const payload = {
        id: document.getElementById('editPiketId').value,
        tanggal: document.getElementById('editPiketTanggal').value,
        kegiatan: document.getElementById('editPiketKegiatan').value,
        status: document.getElementById('editPiketStatus').value,
        keterangan: document.getElementById('editPiketKet').value
    };
    showLoading('Memperbarui catatan piket bendera...');
    callServer('updatePiketSingle', APP_STATE.token, payload).then(res => {
        hideLoading();
        if (res && res.success) { closeModal('piketEditModal'); showToast(res.message); loadPiketTab(); }
        else showToast((res && res.message) || 'Gagal memperbarui piket.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function confirmDeletePiketFromModal() {
    const id = document.getElementById('editPiketId').value;
    const nama = document.getElementById('editPiketNama').value;
    if (!id) return;
    closeModal('piketEditModal');
    confirmDeletePiket(id, nama);
}

function confirmDeletePiket(id, nama) {
    openConfirmDelete(`Hapus catatan piket bendera untuk "${nama}"?`, () => {
        showLoading('Menghapus catatan...');
        callServer('deletePiket', APP_STATE.token, id).then(res => {
            hideLoading();
            if (res && res.success) { showToast(res.message); loadPiketTab(); }
            else showToast((res && res.message) || 'Gagal menghapus catatan.', 'error');
        }).catch(err => {
            hideLoading();
            showToast('Error: ' + err.message, 'error');
        });
    });
}

function confirmDeletePiketSession(tanggal, kegiatan) {
    openConfirmDelete(`Hapus seluruh catatan piket bendera pada sesi "${kegiatan}" (${tanggal})?`, () => {
        showLoading('Menghapus sesi piket bendera...');
        callServer('deletePiketSession', APP_STATE.token, tanggal, kegiatan).then(res => {
            hideLoading();
            if (res && res.success) { showToast(res.message); loadPiketTab(); }
            else showToast((res && res.message) || 'Gagal menghapus sesi piket.', 'error');
        }).catch(err => {
            hideLoading();
            showToast('Error: ' + err.message, 'error');
        });
    });
}

// ============================================================================
// MODUL BENDAHARA
// ============================================================================
function switchBendaharaTab(tabName, instant = false) {
    document.querySelectorAll('[data-bendahara-tab]').forEach(b => b.classList.remove('active'));
    const activeBtn = document.querySelector(`[data-bendahara-tab="${tabName}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
        requestAnimationFrame(() => syncSubTabGlider(activeBtn.closest('.sub-tabs'), instant));
    }

    document.querySelectorAll('.bendahara-tab-content').forEach(c => c.classList.add('hidden'));
    document.getElementById('bendahara-tab-' + tabName).classList.remove('hidden');

    if (tabName === 'kas') loadKas();
    if (tabName === 'iuran') loadIuranTab();
    if (tabName === 'laporan') {
        const nowMonth = new Date().toISOString().slice(0, 7);
        const inp = document.getElementById('laporanBulanInput');
        if (!inp.value) inp.value = nowMonth;
        loadKas(true);
    }
}

// --- 1. KAS MASUK & KELUAR ---
function loadKas(renderLaporanAfter = false) {
    callServer('getKas', APP_STATE.token).then(res => {
        hideLoading();
        if (res && res.success) {
            APP_STATE.kasList = res.data;
            updateKasSummaryCards(APP_STATE.kasList);
            renderKasTable(APP_STATE.kasList);
            if (renderLaporanAfter) renderLaporanBulanan();
        } else showToast((res && res.message) || 'Gagal memuat kas.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function updateKasSummaryCards(list) {
    let masuk = 0, keluar = 0;
    list.forEach(k => {
        if (k.jenis === 'Pemasukan') masuk += Number(k.nominal);
        else keluar += Number(k.nominal);
    });
    document.getElementById('kasTotalMasuk').textContent = formatRupiah(masuk);
    document.getElementById('kasTotalKeluar').textContent = formatRupiah(keluar);
    document.getElementById('kasSaldoAkhir').textContent = formatRupiah(masuk - keluar);
}

function renderKasTable(list) {
    const tbody = document.getElementById('kasTableBody');
    tbody.innerHTML = list.length ? '' : '<tr><td colspan="8" style="text-align:center;">Belum ada transaksi kas.</td></tr>';
    list.forEach((k, i) => {
        const badge = k.jenis === 'Pemasukan' ? 'badge-success' : 'badge-danger';
        const tanda = k.jenis === 'Pemasukan' ? '+' : '-';
        const color = k.jenis === 'Pemasukan' ? 'var(--success)' : 'var(--danger)';
        const link = k.link_bukti ? `<a href="${escapeHtml(k.link_bukti)}" target="_blank" style="color:var(--navy-accent);font-weight:600;">Lihat</a>` : '-';
        tbody.innerHTML += `
          <tr>
            <td>${i + 1}</td>
            <td>${escapeHtml(k.tanggal)}</td>
            <td><span class="badge ${badge}">${escapeHtml(k.jenis)}</span></td>
            <td>${escapeHtml(k.kategori)}</td>
            <td>${escapeHtml(k.keterangan)}</td>
            <td style="font-weight:700; color:${color};">${tanda} ${formatRupiah(k.nominal)}</td>
            <td>${link}</td>
            <td class="no-export">
              <button class="btn btn-outline btn-sm" onclick='openKasModal(${JSON.stringify(k)})'><i class="ri-edit-line"></i></button>
              <button class="btn btn-danger btn-sm" onclick="confirmDeleteKas('${k.id}', '${escapeHtml(k.keterangan)}')"><i class="ri-delete-bin-line"></i></button>
            </td>
          </tr>`;
    });
}

function filterKasTable() {
    const q = document.getElementById('searchKas').value.toLowerCase();
    const jn = document.getElementById('filterJenisKas').value;
    renderKasTable(APP_STATE.kasList.filter(k => {
        const matchText = k.keterangan.toLowerCase().includes(q) || k.kategori.toLowerCase().includes(q);
        const matchJenis = !jn || k.jenis === jn;
        return matchText && matchJenis;
    }));
}

function openKasModal(data = null) {
    document.getElementById('kasForm').reset();
    if (data) {
        document.getElementById('kasModalTitle').textContent = 'Edit Transaksi Kas';
        document.getElementById('formKasId').value = data.id;
        document.getElementById('formKasJenis').value = data.jenis;
        document.getElementById('formKasTanggal').value = data.tanggal;
        document.getElementById('formKasKategori').value = data.kategori;
        document.getElementById('formKasNominal').value = data.nominal;
        document.getElementById('formKasKeterangan').value = data.keterangan;
        document.getElementById('formKasBukti').value = data.link_bukti || '';
    } else {
        document.getElementById('kasModalTitle').textContent = 'Catat Transaksi Kas';
        document.getElementById('formKasId').value = '';
        document.getElementById('formKasTanggal').valueAsDate = new Date();
    }
    document.getElementById('kasModal').classList.remove('hidden');
}

function submitKasForm(e) {
    e.preventDefault();
    const payload = {
        id: document.getElementById('formKasId').value,
        jenis: document.getElementById('formKasJenis').value,
        tanggal: document.getElementById('formKasTanggal').value,
        kategori: document.getElementById('formKasKategori').value,
        nominal: document.getElementById('formKasNominal').value,
        keterangan: document.getElementById('formKasKeterangan').value,
        link_bukti: document.getElementById('formKasBukti').value
    };
    showLoading('Menyimpan transaksi...');
    callServer('saveKas', APP_STATE.token, payload).then(res => {
        hideLoading();
        if (res && res.success) { closeModal('kasModal'); showToast(res.message); loadKas(); }
        else showToast((res && res.message) || 'Gagal menyimpan transaksi.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function confirmDeleteKas(id, ket) {
    openConfirmDelete(`Hapus transaksi "${ket}"?`, () => {
        showLoading('Menghapus transaksi...');
        callServer('deleteKas', APP_STATE.token, id).then(res => {
            hideLoading();
            if (res && res.success) { showToast(res.message); loadKas(); }
            else showToast((res && res.message) || 'Gagal menghapus transaksi.', 'error');
        }).catch(err => {
            hideLoading();
            showToast('Error: ' + err.message, 'error');
        });
    });
}

// --- 2. IURAN PER ANGGOTA ---
function getUniqueIuranSessions() {
    const sessionMap = new Map();
    APP_STATE.iuranList.forEach(iu => {
        const tgl = iu.bulan_tahun || iu.tanggal;
        if (!tgl) return;
        const keg = (iu.kegiatan || 'Iuran').trim();
        const key = `${tgl}__${keg}`;
        if (!sessionMap.has(key)) {
            sessionMap.set(key, {
                key,
                tanggal: tgl,
                kegiatan: keg
            });
        }
    });
    return Array.from(sessionMap.values()).sort((a, b) => {
        const cmpDate = (b.tanggal || '').localeCompare(a.tanggal || '');
        return cmpDate !== 0 ? cmpDate : (a.kegiatan || '').localeCompare(b.kegiatan || '', 'id');
    });
}

function loadIuranTab(preselectSessionKey = null, openCatatForm = false) {
    if (APP_STATE.anggotaList.length > 0 && APP_STATE.iuranList.length > 0) {
        populateKelasDropdowns();
        populateIuranYearFilter();
        renderIuranMatrix();
        populateIuranSessionDropdown(preselectSessionKey);
        if (openCatatForm) toggleIuranInputForm(true, preselectSessionKey);
    }

    const fetchTasks = [
        callServer('getAnggota', APP_STATE.token),
        callServer('getIuran', APP_STATE.token)
    ];

    Promise.all(fetchTasks).then(([resAng, resIur]) => {
        hideLoading();
        if (resAng && resAng.success) {
            APP_STATE.anggotaList = resAng.data;
            populateKelasDropdowns();
            const sel = document.getElementById('formIuranAnggota');
            if (sel) {
                sel.innerHTML = APP_STATE.anggotaList.map(a =>
                    `<option value="${a.id}" data-nama="${escapeHtml(a.nama)}">${escapeHtml(a.nama)} (${escapeHtml(a.kelas)})</option>`
                ).join('');
            }
        }
        if (resIur && resIur.success) {
            APP_STATE.iuranList = flattenMatrixResponse(resIur.data, 'Iuran');
            populateIuranYearFilter();
            renderIuranMatrix();
            populateIuranSessionDropdown(preselectSessionKey);
        }

        if (openCatatForm) {
            toggleIuranInputForm(true, preselectSessionKey);
        } else {
            const card = document.getElementById('iuranInputCard');
            if (card && !card.classList.contains('hidden')) {
                onIuranSessionSelected();
            }
        }
    }).catch(err => {
        hideLoading();
        showToast('Gagal memuat data iuran: ' + err.message, 'error');
    });
}

function toggleIuranInputForm(forceState = null, preselectSessionKey = null) {
    const card = document.getElementById('iuranInputCard');
    if (!card) return;
    const shouldShow = forceState === null ? card.classList.contains('hidden') : Boolean(forceState);

    if (shouldShow) {
        const sessions = getUniqueIuranSessions();
        if (sessions.length === 0) {
            showToast('Belum ada sesi iuran. Silakan klik "Buat Sesi" terlebih dahulu.', 'error');
            openGenerateIuranModal();
            return;
        }
        populateIuranSessionDropdown(preselectSessionKey);
        onIuranSessionSelected();
    }

    card.classList.toggle('hidden', !shouldShow);
}

function populateIuranSessionDropdown(preferredKey = null) {
    const sel = document.getElementById('iuranSelectSession');
    if (!sel) return;
    const sessions = getUniqueIuranSessions();
    const prevValue = preferredKey || sel.value;

    sel.innerHTML = sessions.map(s =>
        `<option value="${escapeHtml(s.key)}">${escapeHtml(formatShortDate(s.tanggal))} — ${escapeHtml(s.kegiatan)}</option>`
    ).join('');

    if (prevValue && sessions.some(s => s.key === prevValue)) {
        sel.value = prevValue;
    } else if (sessions.length > 0) {
        sel.value = sessions[0].key;
    }
}

function onIuranSessionSelected() {
    const sel = document.getElementById('iuranSelectSession');
    const sessionKey = sel ? sel.value : '';
    const aktifList = APP_STATE.anggotaList.filter(a => a.status === 'Aktif');
    renderIuranChecklist(aktifList, sessionKey);
}

function renderIuranChecklist(aktifList, sessionKey = '') {
    const tbody = document.getElementById('iuranChecklistBody');
    if (!tbody) return;

    if (!aktifList.length) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">Tidak ada anggota aktif di database.</td></tr>';
        return;
    }

    const [tanggalSesi, ...kegParts] = sessionKey.split('__');
    const kegiatanSesi = kegParts.join('__') || 'Iuran';

    const existingMap = new Map();
    if (tanggalSesi) {
        APP_STATE.iuranList.forEach(iu => {
            const tgl = iu.bulan_tahun || iu.tanggal;
            const keg = (iu.kegiatan || 'Iuran').trim();
            if (tgl === tanggalSesi && keg.toLowerCase() === kegiatanSesi.toLowerCase()) {
                existingMap.set(iu.id_anggota, iu);
            }
        });
    }

    tbody.innerHTML = aktifList.map((a, i) => {
        const rec = existingMap.get(a.id);
        const recId = rec ? rec.id : '';
        const nom = rec && Number(rec.nominal) > 0 ? Number(rec.nominal) : '';

        return `
          <tr data-iuran-id="${escapeHtml(recId)}" data-anggota-id="${escapeHtml(a.id)}" data-anggota-nama="${escapeHtml(a.nama)}">
            <td>${i + 1}</td>
            <td><strong>${escapeHtml(a.nama)}</strong></td>
            <td>${escapeHtml(a.kelas || '-')}</td>
            <td>
              <input type="number" class="form-control iuran-nominal-input" style="height: 34px; font-size: 0.88rem;" placeholder="0" value="${nom}" min="0" step="500">
            </td>
          </tr>`;
    }).join('');
}

function submitIuranBatch() {
    const sel = document.getElementById('iuranSelectSession');
    const sessionKey = sel ? sel.value : '';
    if (!sessionKey) {
        return showToast('Pilih sesi iuran terlebih dahulu atau klik "Buat Sesi".', 'error');
    }

    const [bulan_tahun, ...kegParts] = sessionKey.split('__');
    const kegiatan = kegParts.join('__') || 'Iuran';

    const items = [];
    document.querySelectorAll('#iuranChecklistBody tr[data-anggota-id]').forEach(tr => {
        const id = tr.getAttribute('data-iuran-id') || '';
        const id_anggota = tr.getAttribute('data-anggota-id');
        const nama_anggota = tr.getAttribute('data-anggota-nama');
        const nomInp = tr.querySelector('input.iuran-nominal-input');
        const nominal = Number(nomInp && nomInp.value !== '' ? nomInp.value : 0);

        items.push({
            id,
            id_anggota,
            nama_anggota,
            nominal,
            status: nominal > 0 ? 'Lunas' : 'Belum'
        });
    });

    if (items.length === 0) return showToast('Tidak ada anggota untuk dicatat.', 'error');

    showLoading('Menyimpan nominal iuran sesi...');
    callServer('saveIuranBatch', APP_STATE.token, { bulan_tahun, kegiatan, items }).then(res => {
        hideLoading();
        if (res && res.success) {
            showToast(res.message);
            toggleIuranInputForm(false);
            loadIuranTab(sessionKey, false);
        } else {
            showToast((res && res.message) || 'Gagal menyimpan iuran sesi.', 'error');
        }
    }).catch(err => {
        hideLoading();
        showToast('Gagal menyimpan iuran sesi: ' + err.message, 'error');
    });
}

function populateIuranYearFilter() {
    const sel = document.getElementById('filterTahunIuran');
    if (!sel) return;
    const current = sel.value;
    const years = [...new Set(
        APP_STATE.iuranList
            .map(iu => (iu.bulan_tahun || iu.tanggal || '').slice(0, 4))
            .filter(y => /^\d{4}$/.test(y))
    )].sort((a, b) => a.localeCompare(b));

    sel.innerHTML = '<option value="">Semua Tahun</option>' +
        years.map(y => `<option value="${y}">Tahun ${y}</option>`).join('');
    if (years.includes(current)) sel.value = current;
}

function renderIuranMatrix() {
    const thead = document.getElementById('iuranTableHead');
    const tbody = document.getElementById('iuranTableBody');
    const tfoot = document.getElementById('iuranTableFoot');

    const q = (document.getElementById('searchIuran')?.value || '').toLowerCase();
    const kelasFilter = document.getElementById('filterKelasIuran')?.value || '';
    const tahunFilter = document.getElementById('filterTahunIuran')?.value || '';

    const sessionMap = new Map();
    APP_STATE.iuranList.forEach(iu => {
        const tgl = iu.bulan_tahun || iu.tanggal;
        if (!tgl) return;
        if (tahunFilter && !tgl.startsWith(tahunFilter)) return;
        const keg = (iu.kegiatan || 'Iuran').trim();
        const key = `${tgl}__${keg}`;
        if (!sessionMap.has(key)) sessionMap.set(key, { key, tanggal: tgl, kegiatan: keg });
    });

    const sessions = Array.from(sessionMap.values()).sort((a, b) => {
        const cmpDate = (a.tanggal || '').localeCompare(b.tanggal || '');
        return cmpDate !== 0 ? cmpDate : (a.kegiatan || '').localeCompare(b.kegiatan || '', 'id');
    });

    const recordMap = new Map();
    APP_STATE.iuranList.forEach(iu => {
        const tgl = iu.bulan_tahun || iu.tanggal;
        if (!tgl) return;
        const keg = (iu.kegiatan || 'Iuran').trim();
        const key = `${iu.id_anggota}__${tgl}__${keg}`;
        if (!recordMap.has(key)) recordMap.set(key, { ...iu, kegiatan: keg });
    });

    const memberMap = new Map();
    APP_STATE.anggotaList.forEach(a => {
        if (a.status === 'Aktif') memberMap.set(a.id, { id: a.id, nama: a.nama, kelas: a.kelas || '-' });
        else if (sessions.some(s => recordMap.has(`${a.id}__${s.key}`))) memberMap.set(a.id, { id: a.id, nama: a.nama, kelas: a.kelas || '-' });
    });

    APP_STATE.iuranList.forEach(iu => {
        const tgl = iu.bulan_tahun || iu.tanggal || '';
        if (tahunFilter && !tgl.startsWith(tahunFilter)) return;
        if (iu.id_anggota && !memberMap.has(iu.id_anggota)) {
            memberMap.set(iu.id_anggota, { id: iu.id_anggota, nama: iu.nama_anggota, kelas: '-' });
        }
    });

    const members = Array.from(memberMap.values()).filter(m => {
        const matchText = (m.nama || '').toLowerCase().includes(q) || (m.kelas || '').toLowerCase().includes(q);
        const matchKelas = !kelasFilter || m.kelas === kelasFilter;
        return matchText && matchKelas;
    });

    const sessionHeadersHtml = sessions.map(s => `
      <th class="matrix-session-th">
        <div class="matrix-session-head">
          <div class="matrix-session-top">
            <span>${escapeHtml(formatShortDate(s.tanggal))}</span>
            <button type="button" class="session-del-btn no-export"
              data-bulan="${escapeHtml(s.tanggal)}"
              data-kegiatan="${escapeHtml(s.kegiatan)}"
              title="Hapus seluruh sesi ${escapeHtml(s.kegiatan)} (${escapeHtml(s.tanggal)})"
              onclick="confirmDeleteIuranSession(this.dataset.bulan, this.dataset.kegiatan)">
              <i class="ri-delete-bin-line"></i>
            </button>
          </div>
          <span class="matrix-session-title" title="${escapeHtml(s.kegiatan)}">${escapeHtml(s.kegiatan)}</span>
        </div>
      </th>`).join('');

    thead.innerHTML = `
      <tr>
        <th class="matrix-col-sticky-no">No</th>
        <th class="matrix-col-sticky-nama">Nama Anggota</th>
        <th class="matrix-col-sticky-kelas">Kelas</th>
        ${sessionHeadersHtml}
        <th class="matrix-stat-th matrix-stat-divider" style="min-width: 115px;">Total Terbayar</th>
      </tr>`;

    const totalCols = 4 + sessions.length;
    if (members.length === 0 || sessions.length === 0) {
        const emptyMsg = sessions.length === 0
            ? 'Belum ada sesi iuran tercatat. Klik "Buat Sesi" untuk menambahkan sesi baru.'
            : 'Tidak ada anggota yang sesuai dengan filter.';
        tbody.innerHTML = `<tr><td colspan="${totalCols}" style="text-align:center; padding: 26px; color: var(--text-muted);">${emptyMsg}</td></tr>`;
        tfoot.innerHTML = '';
        return;
    }

    const sessionTotals = sessions.map(() => 0);
    let grandTotalBayar = 0;

    tbody.innerHTML = members.map((m, idx) => {
        let totalTerbayar = 0;

        const cellsHtml = sessions.map((s, sIdx) => {
            const rec = recordMap.get(`${m.id}__${s.key}`);
            const nom = rec && Number(rec.nominal) > 0 ? Number(rec.nominal) : 0;
            if (nom > 0) {
                totalTerbayar += nom;
                sessionTotals[sIdx] += nom;
            }

            return `
            <td class="matrix-cell-center" style="min-width: 110px;">
              <span style="font-size: 0.84rem; font-weight: ${nom > 0 ? '600' : '400'}; color: ${nom > 0 ? 'inherit' : 'var(--text-muted)'};">
                ${nom > 0 ? formatRupiah(nom) : '-'}
              </span>
            </td>`;
        }).join('');

        grandTotalBayar += totalTerbayar;

        return `
          <tr>
            <td class="matrix-col-sticky-no">${idx + 1}</td>
            <td class="matrix-col-sticky-nama"><strong>${escapeHtml(m.nama)}</strong></td>
            <td class="matrix-col-sticky-kelas">${escapeHtml(m.kelas)}</td>
            ${cellsHtml}
            <td class="matrix-stat-td matrix-stat-divider"><strong>${formatRupiah(totalTerbayar)}</strong></td>
          </tr>`;
    }).join('');

    const footerCells = sessionTotals.map(sum => `<td class="matrix-cell-center"><strong>${formatRupiah(sum)}</strong></td>`).join('');

    tfoot.innerHTML = `
      <tr>
        <td class="matrix-col-sticky-no"></td>
        <td class="matrix-col-sticky-nama">Total per Sesi</td>
        <td class="matrix-col-sticky-kelas">${members.length} Org</td>
        ${footerCells}
        <td class="matrix-stat-td matrix-stat-divider"><strong>${formatRupiah(grandTotalBayar)}</strong></td>
      </tr>`;
}

function filterIuranTable() {
    renderIuranMatrix();
}

function openIuranModal(data = null) {
    document.getElementById('iuranForm').reset();
    const delBtn = document.getElementById('btnDeleteIuranModal');
    if (data) {
        document.getElementById('iuranModalTitle').textContent = 'Edit Nominal Iuran';
        document.getElementById('formIuranId').value = data.id;
        document.getElementById('formIuranAnggota').value = data.id_anggota;
        document.getElementById('formIuranBulan').value = data.bulan_tahun;
        document.getElementById('formIuranNominal').value = data.nominal;
        document.getElementById('formIuranBukti').value = data.link_bukti || '';
        if (delBtn) delBtn.classList.remove('hidden');
    } else {
        document.getElementById('iuranModalTitle').textContent = 'Catat Iuran Anggota';
        document.getElementById('formIuranId').value = '';
        document.getElementById('formIuranBulan').valueAsDate = new Date();
        if (delBtn) delBtn.classList.add('hidden');
    }
    document.getElementById('iuranModal').classList.remove('hidden');
}

function submitIuranForm(e) {
    e.preventDefault();
    const selAng = document.getElementById('formIuranAnggota');
    const namaAnggota = selAng.options[selAng.selectedIndex]?.getAttribute('data-nama') || '';
    const nom = Number(document.getElementById('formIuranNominal').value || 0);
    const tgl = document.getElementById('formIuranBulan').value;
    const payload = {
        id: document.getElementById('formIuranId').value,
        id_anggota: selAng.value,
        nama_anggota: namaAnggota,
        bulan_tahun: tgl,
        kegiatan: 'Iuran',
        nominal: nom,
        status: nom > 0 ? 'Lunas' : 'Belum',
        tanggal_bayar: nom > 0 ? tgl : '',
        link_bukti: document.getElementById('formIuranBukti').value
    };
    showLoading('Menyimpan data iuran...');
    callServer('saveIuran', APP_STATE.token, payload).then(res => {
        hideLoading();
        if (res && res.success) { closeModal('iuranModal'); showToast(res.message); loadIuranTab(); }
        else showToast((res && res.message) || 'Gagal menyimpan iuran.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function confirmDeleteIuranFromModal() {
    const id = document.getElementById('formIuranId').value;
    const selAng = document.getElementById('formIuranAnggota');
    const nama = selAng.options[selAng.selectedIndex]?.getAttribute('data-nama') || 'anggota ini';
    if (!id) return;
    closeModal('iuranModal');
    confirmDeleteIuran(id, nama);
}

function confirmDeleteIuranSession(tgl, kegiatan = 'Iuran') {
    const targetKeg = (kegiatan || 'Iuran').trim();
    openConfirmDelete(`Hapus seluruh data iuran untuk sesi "${targetKeg}" (${formatShortDate(tgl)})?`, () => {
        showLoading('Menghapus sesi iuran...');
        const backupIuran = [...APP_STATE.iuranList];

        APP_STATE.iuranList = APP_STATE.iuranList.filter(x => {
            const rowTgl = String(x.bulan_tahun || x.tanggal || '').trim();
            const rowKeg = String(x.kegiatan || 'Iuran').trim().toLowerCase();
            return !(rowTgl === String(tgl).trim() && rowKeg === targetKeg.toLowerCase());
        });
        renderIuranMatrix();
        populateIuranSessionDropdown();

        callServer('deleteIuranSession', APP_STATE.token, tgl, targetKeg)
            .then(res => {
                hideLoading();
                if (res && res.success) {
                    showToast(res.message, 'success');
                } else {
                    APP_STATE.iuranList = backupIuran;
                    renderIuranMatrix();
                    showToast((res && res.message) || 'Gagal menghapus sesi iuran.', 'error');
                }
            })
            .catch(err => {
                hideLoading();
                APP_STATE.iuranList = backupIuran;
                renderIuranMatrix();
                showToast('Gagal menghapus sesi: ' + err.message, 'error');
            });
    });
}

function openGenerateIuranModal() {
    const tglInput = document.getElementById('genIuranTanggal');
    const kegInput = document.getElementById('genIuranKegiatan');
    if (tglInput) tglInput.valueAsDate = new Date();
    if (kegInput) kegInput.value = '';
    document.getElementById('genIuranModal').classList.remove('hidden');
    setTimeout(() => {
        if (kegInput) kegInput.focus();
    }, 60);
}

function submitGenerateIuran(e) {
    e.preventDefault();
    const tgl = document.getElementById('genIuranTanggal').value;
    const keg = (document.getElementById('genIuranKegiatan')?.value || '').trim();
    if (!tgl || !keg) return showToast('Tanggal dan nama kegiatan sesi iuran wajib diisi.', 'error');

    showLoading('Membuat sesi iuran baru...');
    callServer('generateIuranBulanan', APP_STATE.token, tgl, 0, keg).then(res => {
        hideLoading();
        if (res && res.success) {
            closeModal('genIuranModal');
            showToast(res.message);
            loadIuranTab(`${tgl}__${keg}`, false);
        } else {
            showToast((res && res.message) || 'Gagal membuat sesi iuran.', 'error');
        }
    }).catch(err => {
        hideLoading();
        showToast('Gagal membuat sesi iuran: ' + err.message, 'error');
    });
}

function confirmDeleteIuran(id, nama) {
    openConfirmDelete(`Hapus catatan iuran untuk "${nama}"?`, () => {
        showLoading('Menghapus...');
        callServer('deleteIuran', APP_STATE.token, id).then(res => {
            hideLoading();
            if (res && res.success) { showToast(res.message); loadIuranTab(); }
            else showToast((res && res.message) || 'Gagal menghapus.', 'error');
        }).catch(err => {
            hideLoading();
            showToast('Error: ' + err.message, 'error');
        });
    });
}

// --- 3. LAPORAN KEUANGAN BULANAN ---
function renderLaporanBulanan() {
    const bulan = document.getElementById('laporanBulanInput').value;
    const filtered = APP_STATE.kasList.filter(k => (k.tanggal || '').startsWith(bulan));
    let masuk = 0, keluar = 0;
    const tbody = document.getElementById('laporanBulananBody');
    tbody.innerHTML = filtered.length ? '' : '<tr><td colspan="6" style="text-align:center;">Tidak ada transaksi pada bulan ini.</td></tr>';

    filtered.forEach((k, i) => {
        const nom = Number(k.nominal);
        if (k.jenis === 'Pemasukan') masuk += nom; else keluar += nom;
        const badge = k.jenis === 'Pemasukan' ? 'badge-success' : 'badge-danger';
        tbody.innerHTML += `
          <tr>
            <td>${i + 1}</td>
            <td>${escapeHtml(k.tanggal)}</td>
            <td><span class="badge ${badge}">${escapeHtml(k.jenis)}</span></td>
            <td>${escapeHtml(k.kategori)}</td>
            <td>${escapeHtml(k.keterangan)}</td>
            <td><strong>${formatRupiah(nom)}</strong></td>
          </tr>`;
    });

    document.getElementById('lapBulanMasuk').textContent = formatRupiah(masuk);
    document.getElementById('lapBulanKeluar').textContent = formatRupiah(keluar);
    const selisih = masuk - keluar;
    const elSel = document.getElementById('lapBulanSelisih');
    elSel.textContent = formatRupiah(selisih);
    elSel.style.color = selisih >= 0 ? 'var(--navy-primary)' : 'var(--danger)';
}

function exportLaporanBulananPDF() {
    const bulan = document.getElementById('laporanBulanInput').value || 'Semua';
    exportTablePDF('laporanBulananTable', `Laporan Keuangan Bulanan Paskibra (Periode: ${bulan})`);
}

// ============================================================================
// MODUL PERALATAN
// ============================================================================
function switchPeralatanTab(tabName, instant = false) {
    document.querySelectorAll('[data-peralatan-tab]').forEach(b => b.classList.remove('active'));
    const activeBtn = document.querySelector(`[data-peralatan-tab="${tabName}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
        requestAnimationFrame(() => syncSubTabGlider(activeBtn.closest('.sub-tabs'), instant));
    }

    document.querySelectorAll('.peralatan-tab-content').forEach(c => c.classList.add('hidden'));
    document.getElementById('peralatan-tab-' + tabName).classList.remove('hidden');

    if (tabName === 'inventaris') loadInventaris();
    if (tabName === 'peminjaman') loadPeminjamanTab();
    if (tabName === 'kerusakan') loadKerusakanTab();
}

// --- 1. INVENTARIS ---
function loadInventaris() {
    callServer('getInventaris', APP_STATE.token).then(res => {
        hideLoading();
        if (res && res.success) {
            APP_STATE.inventarisList = res.data;
            renderInvTable(APP_STATE.inventarisList);
        } else showToast((res && res.message) || 'Gagal memuat inventaris.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function renderInvTable(list) {
    const tbody = document.getElementById('invTableBody');
    tbody.innerHTML = list.length ? '' : '<tr><td colspan="8" style="text-align:center;">Belum ada barang inventaris.</td></tr>';
    list.forEach((b, i) => {
        const badge = b.kondisi === 'Baik' ? 'badge-success' : (b.kondisi === 'Rusak Ringan' ? 'badge-warning' : 'badge-danger');
        tbody.innerHTML += `
          <tr>
            <td>${i + 1}</td>
            <td><strong>${escapeHtml(b.nama)}</strong></td>
            <td>${escapeHtml(b.kategori)}</td>
            <td>${b.total}</td>
            <td><strong>${b.tersedia}</strong></td>
            <td><span class="badge ${badge}">${escapeHtml(b.kondisi)}</span></td>
            <td>${escapeHtml(b.lokasi)}</td>
            <td class="no-export">
              <button class="btn btn-outline btn-sm" onclick='openInvModal(${JSON.stringify(b)})'><i class="ri-edit-line"></i></button>
              <button class="btn btn-danger btn-sm" onclick="confirmDeleteInv('${b.id}', '${escapeHtml(b.nama)}')"><i class="ri-delete-bin-line"></i></button>
            </td>
          </tr>`;
    });
}

function filterInvTable() {
    const q = document.getElementById('searchInv').value.toLowerCase();
    const knd = document.getElementById('filterKondisiInv').value;
    renderInvTable(APP_STATE.inventarisList.filter(b => {
        const matchText = b.nama.toLowerCase().includes(q) || b.lokasi.toLowerCase().includes(q);
        const matchKondisi = !knd || b.kondisi === knd;
        return matchText && matchKondisi;
    }));
}

function openInvModal(data = null) {
    document.getElementById('invForm').reset();
    if (data) {
        document.getElementById('invModalTitle').textContent = 'Edit Barang Inventaris';
        document.getElementById('formInvId').value = data.id;
        document.getElementById('formInvKategori').value = data.kategori;
        document.getElementById('formInvNama').value = data.nama;
        document.getElementById('formInvTotal').value = data.total;
        document.getElementById('formInvTersedia').value = data.tersedia;
        document.getElementById('formInvKondisi').value = data.kondisi;
        document.getElementById('formInvLokasi').value = data.lokasi;
    } else {
        document.getElementById('invModalTitle').textContent = 'Tambah Barang Inventaris';
        document.getElementById('formInvId').value = '';
    }
    document.getElementById('invModal').classList.remove('hidden');
}

function submitInvForm(e) {
    e.preventDefault();
    const payload = {
        id: document.getElementById('formInvId').value,
        kategori: document.getElementById('formInvKategori').value,
        nama: document.getElementById('formInvNama').value,
        total: document.getElementById('formInvTotal').value,
        tersedia: document.getElementById('formInvTersedia').value,
        kondisi: document.getElementById('formInvKondisi').value,
        lokasi: document.getElementById('formInvLokasi').value
    };
    showLoading('Menyimpan barang...');
    callServer('saveInventaris', APP_STATE.token, payload).then(res => {
        hideLoading();
        if (res && res.success) { closeModal('invModal'); showToast(res.message); loadInventaris(); }
        else showToast((res && res.message) || 'Gagal menyimpan barang.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function confirmDeleteInv(id, nama) {
    openConfirmDelete(`Hapus barang "${nama}" dari inventaris?`, () => {
        showLoading('Menghapus barang...');
        callServer('deleteInventaris', APP_STATE.token, id).then(res => {
            hideLoading();
            if (res && res.success) { showToast(res.message); loadInventaris(); }
            else showToast((res && res.message) || 'Gagal menghapus barang.', 'error');
        }).catch(err => {
            hideLoading();
            showToast('Error: ' + err.message, 'error');
        });
    });
}

// --- 2. PEMINJAMAN & PENGEMBALIAN ---
function loadPeminjamanTab() {
    Promise.all([
        callServer('getInventaris', APP_STATE.token),
        callServer('getPeminjaman', APP_STATE.token)
    ]).then(([resInv, resPjm]) => {
        hideLoading();
        if (resInv && resInv.success) {
            APP_STATE.inventarisList = resInv.data;
            const sel = document.getElementById('formPinjamBarang');
            sel.innerHTML = APP_STATE.inventarisList.map(b =>
                `<option value="${b.id}" data-nama="${escapeHtml(b.nama)}">${escapeHtml(b.nama)} (Tersedia: ${b.tersedia})</option>`
            ).join('');
        }
        if (resPjm && resPjm.success) {
            APP_STATE.peminjamanList = resPjm.data;
            renderPinjamTable(APP_STATE.peminjamanList);
        }
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function renderPinjamTable(list) {
    const tbody = document.getElementById('pinjamTableBody');
    tbody.innerHTML = list.length ? '' : '<tr><td colspan="9" style="text-align:center;">Belum ada catatan peminjaman.</td></tr>';
    list.forEach((p, i) => {
        const isDipinjam = p.status === 'Dipinjam';
        const badge = isDipinjam ? 'badge-warning' : 'badge-success';
        const returnBtn = isDipinjam ? `<button class="btn btn-success btn-sm" onclick="handleKembalikan('${p.id}', '${escapeHtml(p.nama_barang)}')"><i class="ri-arrow-go-back-line"></i> Kembalikan</button>` : '';
        tbody.innerHTML += `
          <tr>
            <td>${i + 1}</td>
            <td><strong>${escapeHtml(p.nama_barang)}</strong></td>
            <td>${p.jumlah} Unit</td>
            <td>${escapeHtml(p.peminjam)}</td>
            <td>${escapeHtml(p.keperluan)}</td>
            <td>${escapeHtml(p.tgl_pinjam)}</td>
            <td>${escapeHtml(p.tgl_kembali || '-')}</td>
            <td><span class="badge ${badge}">${escapeHtml(p.status)}</span></td>
            <td class="no-export">
              ${returnBtn}
              <button class="btn btn-danger btn-sm" onclick="confirmDeletePinjam('${p.id}', '${escapeHtml(p.nama_barang)}')"><i class="ri-delete-bin-line"></i></button>
            </td>
          </tr>`;
    });
}

function filterPinjamTable() {
    const q = document.getElementById('searchPinjam').value.toLowerCase();
    const st = document.getElementById('filterStatusPinjam').value;
    renderPinjamTable(APP_STATE.peminjamanList.filter(p => {
        const matchText = p.nama_barang.toLowerCase().includes(q) || p.peminjam.toLowerCase().includes(q);
        const matchStatus = !st || p.status === st;
        return matchText && matchStatus;
    }));
}

function openPinjamModal() {
    document.getElementById('pinjamForm').reset();
    document.getElementById('formPinjamTanggal').valueAsDate = new Date();
    document.getElementById('pinjamModal').classList.remove('hidden');
}

function submitPinjamForm(e) {
    e.preventDefault();
    const sel = document.getElementById('formPinjamBarang');
    const namaBarang = sel.options[sel.selectedIndex]?.getAttribute('data-nama') || '';
    const payload = {
        id_barang: sel.value,
        nama_barang: namaBarang,
        jumlah: document.getElementById('formPinjamJumlah').value,
        tgl_pinjam: document.getElementById('formPinjamTanggal').value,
        peminjam: document.getElementById('formPinjamPeminjam').value,
        keperluan: document.getElementById('formPinjamKeperluan').value
    };
    showLoading('Mencatat peminjaman...');
    callServer('savePeminjaman', APP_STATE.token, payload).then(res => {
        hideLoading();
        if (res && res.success) { closeModal('pinjamModal'); showToast(res.message); loadPeminjamanTab(); }
        else showToast((res && res.message) || 'Gagal mencatat peminjaman.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function handleKembalikan(id, nama) {
    showLoading('Memproses pengembalian...');
    callServer('kembalikanBarang', APP_STATE.token, id).then(res => {
        hideLoading();
        if (res && res.success) { showToast(res.message); loadPeminjamanTab(); }
        else showToast((res && res.message) || 'Gagal memproses pengembalian.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function confirmDeletePinjam(id, nama) {
    openConfirmDelete(`Hapus riwayat peminjaman "${nama}"?`, () => {
        showLoading('Menghapus...');
        callServer('deletePeminjaman', APP_STATE.token, id).then(res => {
            hideLoading();
            if (res && res.success) { showToast(res.message); loadPeminjamanTab(); }
            else showToast((res && res.message) || 'Gagal menghapus.', 'error');
        }).catch(err => {
            hideLoading();
            showToast('Error: ' + err.message, 'error');
        });
    });
}

// --- 3. RIWAYAT KERUSAKAN ---
function loadKerusakanTab() {
    Promise.all([
        callServer('getInventaris', APP_STATE.token),
        callServer('getKerusakan', APP_STATE.token)
    ]).then(([resInv, resRsk]) => {
        hideLoading();
        if (resInv && resInv.success) {
            APP_STATE.inventarisList = resInv.data;
            const sel = document.getElementById('formRusakBarang');
            sel.innerHTML = APP_STATE.inventarisList.map(b =>
                `<option value="${b.id}" data-nama="${escapeHtml(b.nama)}">${escapeHtml(b.nama)}</option>`
            ).join('');
        }
        if (resRsk && resRsk.success) {
            APP_STATE.kerusakanList = resRsk.data;
            renderRusakTable(APP_STATE.kerusakanList);
        }
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function renderRusakTable(list) {
    const tbody = document.getElementById('rusakTableBody');
    tbody.innerHTML = list.length ? '' : '<tr><td colspan="7" style="text-align:center;">Belum ada laporan kerusakan.</td></tr>';
    list.forEach((r, i) => {
        const badge = r.tindak_lanjut === 'Diperbaiki' ? 'badge-success' : (r.tindak_lanjut === 'Menunggu' ? 'badge-warning' : 'badge-danger');
        tbody.innerHTML += `
          <tr>
            <td>${i + 1}</td>
            <td>${escapeHtml(r.tanggal)}</td>
            <td><strong>${escapeHtml(r.nama_barang)}</strong></td>
            <td>${r.jumlah} Unit</td>
            <td>${escapeHtml(r.deskripsi)}</td>
            <td><span class="badge ${badge}">${escapeHtml(r.tindak_lanjut)}</span></td>
            <td class="no-export">
              <button class="btn btn-outline btn-sm" onclick='openRusakModal(${JSON.stringify(r)})'><i class="ri-edit-line"></i></button>
              <button class="btn btn-danger btn-sm" onclick="confirmDeleteRusak('${r.id}', '${escapeHtml(r.nama_barang)}')"><i class="ri-delete-bin-line"></i></button>
            </td>
          </tr>`;
    });
}

function filterRusakTable() {
    const q = document.getElementById('searchRusak').value.toLowerCase();
    const st = document.getElementById('filterStatusRusak').value;
    renderRusakTable(APP_STATE.kerusakanList.filter(r => {
        const matchText = r.nama_barang.toLowerCase().includes(q) || r.deskripsi.toLowerCase().includes(q);
        const matchStatus = !st || r.tindak_lanjut === st;
        return matchText && matchStatus;
    }));
}

function openRusakModal(data = null) {
    document.getElementById('rusakForm').reset();
    if (data) {
        document.getElementById('rusakModalTitle').textContent = 'Update Laporan Kerusakan';
        document.getElementById('formRusakId').value = data.id;
        document.getElementById('formRusakBarang').value = data.id_barang;
        document.getElementById('formRusakTanggal').value = data.tanggal;
        document.getElementById('formRusakJumlah').value = data.jumlah;
        document.getElementById('formRusakDeskripsi').value = data.deskripsi;
        document.getElementById('formRusakTindak').value = data.tindak_lanjut;
    } else {
        document.getElementById('rusakModalTitle').textContent = 'Lapor Kerusakan Peralatan';
        document.getElementById('formRusakId').value = '';
        document.getElementById('formRusakTanggal').valueAsDate = new Date();
    }
    document.getElementById('rusakModal').classList.remove('hidden');
}

function submitRusakForm(e) {
    e.preventDefault();
    const sel = document.getElementById('formRusakBarang');
    const namaBarang = sel.options[sel.selectedIndex]?.getAttribute('data-nama') || '';
    const payload = {
        id: document.getElementById('formRusakId').value,
        id_barang: sel.value,
        nama_barang: namaBarang,
        tanggal: document.getElementById('formRusakTanggal').value,
        jumlah: document.getElementById('formRusakJumlah').value,
        deskripsi: document.getElementById('formRusakDeskripsi').value,
        tindak_lanjut: document.getElementById('formRusakTindak').value
    };
    showLoading('Menyimpan laporan kerusakan...');
    callServer('saveKerusakan', APP_STATE.token, payload).then(res => {
        hideLoading();
        if (res && res.success) { closeModal('rusakModal'); showToast(res.message); loadKerusakanTab(); }
        else showToast((res && res.message) || 'Gagal menyimpan laporan.', 'error');
    }).catch(err => {
        hideLoading();
        showToast('Error: ' + err.message, 'error');
    });
}

function confirmDeleteRusak(id, nama) {
    openConfirmDelete(`Hapus laporan kerusakan untuk "${nama}"?`, () => {
        showLoading('Menghapus...');
        callServer('deleteKerusakan', APP_STATE.token, id).then(res => {
            hideLoading();
            if (res && res.success) { showToast(res.message); loadKerusakanTab(); }
            else showToast((res && res.message) || 'Gagal menghapus.', 'error');
        }).catch(err => {
            hideLoading();
            showToast('Error: ' + err.message, 'error');
        });
    });
}
