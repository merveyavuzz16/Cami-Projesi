import { useState } from 'react'

export default function TalepFormu({ onTalepEkle }) {
  const [uyari, setUyari] = useState('')
  const [aciklama, setAciklama] = useState('')

  function gonder(olay) {
    olay.preventDefault()
    const form = olay.currentTarget
    const bilgiler = Object.fromEntries(new FormData(form))
    bilgiler.camiAdi = bilgiler.camiAdi.trim()
    bilgiler.mahalle = bilgiler.mahalle.trim()
    bilgiler.arizaTuru = bilgiler.arizaTuru.trim()

    if (!bilgiler.camiAdi || !bilgiler.mahalle || !bilgiler.arizaTuru) {
      setUyari('Uyarı: Lütfen caminin adını, mahalleyi ve arıza türünü girin.')
      return
    }

    onTalepEkle(bilgiler)
    setUyari('')
    setAciklama('')
    form.reset()
  }

  return (
    <form onSubmit={gonder} noValidate>
      <h2>Yeni talep</h2>
      <p>
        <label htmlFor="camiAdi">Caminin adı *</label>{' '}
        <input id="camiAdi" name="camiAdi" type="text" required />
      </p>
      <p>
        <label htmlFor="mahalle">Mahalle *</label>{' '}
        <input id="mahalle" name="mahalle" type="text" required />
      </p>
      <p>
        <label htmlFor="arizaTuru">Arıza türü *</label>{' '}
        <select id="arizaTuru" name="arizaTuru" defaultValue="" required>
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
        <textarea
          id="aciklama"
          name="aciklama"
          rows={4}
          maxLength={300}
          value={aciklama}
          onChange={(olay) => setAciklama(olay.target.value)}
          aria-describedby="aciklamaBilgisi"
        />
        <br />
        <small id="aciklamaBilgisi">
          {aciklama.length}/300 karakter. Kişi adı ve telefon yazmayın.
        </small>
      </p>
      <button type="submit">Talebi ekle</button>
      <p role="alert">{uyari}</p>
    </form>
  )
}
