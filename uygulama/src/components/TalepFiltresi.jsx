const secenekler = ['Tümü', 'Bekliyor', 'Tamamlandı']

export default function TalepFiltresi({ secili, onSec }) {
  return (
    <div
      role="group"
      aria-label="Talep durumuna göre süz"
      style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}
    >
      {secenekler.map((durum) => {
        const aktif = secili === durum
        return (
          <button
            key={durum}
            type="button"
            aria-pressed={aktif}
            onClick={() => onSec(durum)}
            style={{
              padding: '10px 16px',
              border: '1px solid #17466b',
              borderRadius: 6,
              background: aktif ? '#17466b' : 'white',
              color: aktif ? 'white' : '#17466b',
              fontWeight: aktif ? 700 : 400,
              cursor: 'pointer',
            }}
          >
            {durum}
          </button>
        )
      })}
    </div>
  )
}
