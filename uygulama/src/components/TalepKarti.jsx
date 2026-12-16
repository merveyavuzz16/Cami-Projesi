export default function TalepKarti({ talep }) {
  return (
    <article>
      <h3>{talep.camiAdi}</h3>
      <p>Mahalle: {talep.mahalle}</p>
      <p>Arıza türü: {talep.arizaTuru}</p>
      <p>Öncelik: <strong>{talep.oncelik}</strong></p>
      <p>Giriş tarihi: {talep.tarih}</p>
      {talep.aciklama?.trim() && <p>Açıklama: {talep.aciklama}</p>}
    </article>
  )
}
