import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import {
  inventarisLab,
  type BarangInventaris,
  type KategoriInventaris,
} from './data/inventaris.js'

const app = new Hono()

const KATEGORI_VALID: KategoriInventaris[] = [
  'Komputer',
  'Proyektor',
  'Switch',
  'Router',
]

// 1. GET /api/inventaris - Mengambil daftar seluruh barang inventaris
app.get('/api/inventaris', (c) => {
  return c.json({
    sukses: true,
    total: inventarisLab.length,
    data: inventarisLab,
  })
})

// 2. GET /api/inventaris/:id - Mengambil detail satu barang berdasarkan ID
app.get('/api/inventaris/:id', (c) => {
  const id = Number(c.req.param('id'))

  if (Number.isNaN(id)) {
    return c.json({ sukses: false, pesan: 'ID harus berupa angka' }, 400)
  }

  const barang = inventarisLab.find((item) => item.id === id)

  if (!barang) {
    return c.json(
      { sukses: false, pesan: `Barang dengan ID ${id} tidak ditemukan` },
      404
    )
  }

  return c.json({
    sukses: true,
    data: barang,
  })
})

// 3. POST /api/inventaris - Menambahkan barang inventaris baru
app.post('/api/inventaris', async (c) => {
  const body = await c.req.json().catch(() => null)

  if (
    !body ||
    !body.nama ||
    !body.kategori ||
    typeof body.jumlah !== 'number' ||
    !body.kondisi ||
    !body.lokasi
  ) {
    return c.json(
      {
        sukses: false,
        pesan:
          'Field wajib tidak lengkap (nama, kategori, jumlah, kondisi, lokasi)',
      },
      400
    )
  }

  if (!KATEGORI_VALID.includes(body.kategori)) {
    return c.json(
      {
        sukses: false,
        pesan: `Kategori tidak valid. Pilihan: ${KATEGORI_VALID.join(', ')}`,
      },
      400
    )
  }

  const idBaru =
    inventarisLab.length > 0
      ? Math.max(...inventarisLab.map((item) => item.id)) + 1
      : 1

  const barangBaru: BarangInventaris = {
    id: idBaru,
    nama: String(body.nama),
    kategori: body.kategori,
    jumlah: body.jumlah,
    kondisi: body.kondisi,
    lokasi: String(body.lokasi),
  }

  inventarisLab.push(barangBaru)

  return c.json(
    {
      sukses: true,
      pesan: 'Barang inventaris berhasil ditambahkan',
      data: barangBaru,
    },
    201
  )
})

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server berjalan di http://localhost:${info.port}`)
  }
)