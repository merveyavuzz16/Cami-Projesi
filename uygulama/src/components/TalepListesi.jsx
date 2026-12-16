import TalepKarti from './TalepKarti.jsx'

const oncelikSirasi = { Acil: 0, Normal: 1, Düşük: 2 }

export default function TalepListesi({ talepler, onDurumDegistir }) {
  if (talepler.length === 0) {
    return <p>Gösterilecek talep yok</p>
  }

  const siraliTalepler = [...talepler].sort(
    (a, b) => oncelikSirasi[a.oncelik] - oncelikSirasi[b.oncelik] || b.id - a.id,
  )

  return (
    <section>
      <h2>Talepler</h2>
      {siraliTalepler.map((talep) => (
        <TalepKarti
          key={talep.id}
          talep={talep}
          onDurumDegistir={onDurumDegistir}
        />
      ))}
    </section>
  )
}
