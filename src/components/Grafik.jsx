// Tıklanabilir sütun grafiği: bir sütuna dokununca o yıla gidilir
export default function Grafik({ baslik, veriler, secili, onSec, bicim }) {
  const enCok = Math.max(...veriler.map((v) => v.deger))
  const w = 600 / veriler.length
  const aktif = veriler.find((v) => v.yil === secili)
  return (
    <figure className="kart">
      <figcaption>
        {baslik}
        {aktif && <b>{aktif.yil}: {bicim(aktif.deger)}</b>}
      </figcaption>
      <svg viewBox="0 0 600 140" preserveAspectRatio="none">
        {veriler.map((v, i) => {
          const h = Math.max((v.deger / enCok) * 132, 2)
          return (
            <g key={v.yil} onClick={() => onSec(v.yil)} className={v.yil === secili ? 'secili' : ''}>
              <rect className="alan" x={i * w} y="0" width={w} height="140" />
              <rect className="sutun" x={i * w + w * 0.1} y={140 - h} width={w * 0.8} height={h} />
              <title>{`${v.yil}: ${bicim(v.deger)}`}</title>
            </g>
          )
        })}
      </svg>
      <div className="eksen"><span>{veriler[0].yil}</span><span>{veriler.at(-1).yil}</span></div>
    </figure>
  )
}
