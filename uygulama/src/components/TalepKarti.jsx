export default function TalepKarti({ talep, onDurumDegistir }) {
  return (
    <article className={talep.durum === 'Tamamlandı' ? 'tamamlandi' : undefined}>
      <h3>{talep.camiAdi}</h3>
      <p>Mahalle: {talep.mahalle}</p>
      <p>Arıza türü: {talep.arizaTuru}</p>
      <p>Öncelik: <strong className={`oncelik oncelik-${talep.oncelik}`}>{talep.oncelik}</strong></p>
      <p>Giriş tarihi: {talep.tarih}</p>
      {talep.aciklama?.trim() && <p>Açıklama: {talep.aciklama}</p>}
      <p>Durum: {talep.durum}</p>
      <button type="button" onClick={() => onDurumDegistir(talep.id)}>
        {talep.durum === 'Bekliyor'
          ? 'Tamamlandı olarak işaretle'
          : 'Bekliyor olarak işaretle'}
      </button>
    </article>
  )
}
