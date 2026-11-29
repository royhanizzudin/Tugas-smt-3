export type KategoriInventaris = 'Komputer' | 'Proyektor' | 'Switch' | 'Router'

export interface BarangInventaris {
  id: number
  nama: string
  kategori: KategoriInventaris
  jumlah: number
  kondisi: 'Baik' | 'Perlu Kalibrasi' | 'Rusak'
  lokasi: string
}

export const inventarisLab: BarangInventaris[] = [
  {
    id: 1,
    nama: 'PC Workstation Dell OptiPlex 7010',
    kategori: 'Komputer',
    jumlah: 25,
    kondisi: 'Baik',
    lokasi: 'Lab Komputer 1',
  },
  {
    id: 2,
    nama: 'Proyektor Epson EB-X51',
    kategori: 'Proyektor',
    jumlah: 4,
    kondisi: 'Baik',
    lokasi: 'Lab Multimedia',
  },
  {
    id: 3,
    nama: 'Switch Cisco Catalyst 2960 24-Port',
    kategori: 'Switch',
    jumlah: 6,
    kondisi: 'Baik',
    lokasi: 'Lab Jaringan',
  },
  {
    id: 4,
    nama: 'Router MikroTik RB4011iGS+',
    kategori: 'Router',
    jumlah: 5,
    kondisi: 'Perlu Kalibrasi',
    lokasi: 'Lab Jaringan',
  },
]