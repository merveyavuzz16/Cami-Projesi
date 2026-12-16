const kutu = {
  flex: '1 1 120px',
  padding: 16,
  border: '1px solid #cbd5e1',
  borderRadius: 8,
  background: 'white',
  textAlign: 'center',
}

export default function OzetSayac({ talepler }) {
  const toplam = talepler.length
  const bekleyen = talepler.filter((talep) => talep.durum === 'Bekliyor').length
  const tamamlanan = toplam - bekleyen

  return (
    <section
      aria-label="Talep özeti"
      aria-live="polite"
      style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}
    >
      <div style={kutu}>Toplam: <strong>{toplam}</strong></div>
      <div style={kutu}>Bekleyen: <strong>{bekleyen}</strong></div>
      <div style={kutu}>Tamamlanan: <strong>{tamamlanan}</strong></div>
    </section>
  )
}
