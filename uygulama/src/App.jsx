import { useState } from 'react'
import Baslik from './components/Baslik.jsx'
import OzetSayac from './components/OzetSayac.jsx'
import TalepFormu from './components/TalepFormu.jsx'
import TalepListesi from './components/TalepListesi.jsx'
import TalepKarti from './components/TalepKarti.jsx'
import './App.css'

export default function App() {
  const [talepler, setTalepler] = useState([])

  function talepEkle(bilgiler) {
    const tarih = new Date().toLocaleDateString('tr-TR')
    setTalepler((onceki) => [
      ...onceki,
      { ...bilgiler, id: onceki.length + 1, tarih, durum: 'Bekliyor' },
    ])
  }

  return (
    <main>
      <Baslik />
      <OzetSayac talepler={talepler} />
      <p role="status">Kayıtlı talep: {talepler.length}</p>
      <TalepFormu onTalepEkle={talepEkle} />
      <TalepListesi talepler={talepler} />
      <TalepKarti />
    </main>
  )
}
