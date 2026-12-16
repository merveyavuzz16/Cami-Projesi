import { useState } from 'react'
import Baslik from './components/Baslik.jsx'
import OzetSayac from './components/OzetSayac.jsx'
import TalepFormu from './components/TalepFormu.jsx'
import TalepListesi from './components/TalepListesi.jsx'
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

  function durumDegistir(id) {
    setTalepler((onceki) =>
      onceki.map((talep) => {
        if (talep.id !== id) return talep
        const durum = talep.durum === 'Bekliyor' ? 'Tamamlandı' : 'Bekliyor'
        return { ...talep, durum }
      }),
    )
  }

  return (
    <main>
      <Baslik />
      <OzetSayac talepler={talepler} />
      <TalepFormu onTalepEkle={talepEkle} />
      <TalepListesi talepler={talepler} onDurumDegistir={durumDegistir} />
    </main>
  )
}
