export default function TalepFormu({ onTalepEkle }) {
  function gonder(olay) {
    olay.preventDefault()
    const form = olay.currentTarget
    onTalepEkle(Object.fromEntries(new FormData(form)))
    form.reset()
  }

  return (
    <form onSubmit={gonder}>
      <h2>Yeni talep</h2>
      <p>
        <label htmlFor="camiAdi">Caminin adı</label>{' '}
        <input id="camiAdi" name="camiAdi" type="text" />
      </p>
      <p>
        <label htmlFor="mahalle">Mahalle</label>{' '}
        <input id="mahalle" name="mahalle" type="text" />
      </p>
      <p>
        <label htmlFor="arizaTuru">Arıza türü</label>{' '}
        <select id="arizaTuru" name="arizaTuru" defaultValue="">
          <option value="">Seçiniz</option>
          <option>Elektrik</option>
          <option>Su ve tesisat</option>
          <option>Isıtma</option>
          <option>Ses sistemi</option>
          <option>Çatı ve yapı</option>
          <option>Diğer</option>
        </select>
      </p>
      <p>
        <label htmlFor="oncelik">Öncelik</label>{' '}
        <select id="oncelik" name="oncelik" defaultValue="Normal">
          <option>Acil</option>
          <option>Normal</option>
          <option>Düşük</option>
        </select>
      </p>
      <p>
        <label htmlFor="aciklama">Açıklama</label><br />
        <textarea id="aciklama" name="aciklama" rows={4} maxLength={300} />
      </p>
      <button type="submit">Talebi ekle</button>
    </form>
  )
}
