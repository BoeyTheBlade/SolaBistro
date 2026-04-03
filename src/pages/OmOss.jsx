function OmOss() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>Om oss</h1>
        <p className="about-lead">
          Velkommen til vår restaurant på Sola – en lun og stilren opplevelse
          inspirert av middelhavet, med en tydelig skandinavisk tvist.
        </p>
      </section>

      <section className="about-section">
        <h2>Vår mat</h2>
        <p>
          Menyen vår er middelhavsinspirert, med rene smaker, gode råvarer og en
          enkel, gjennomført stil.
        </p>
        <p>
          Vi serverer ukens spesial, bistromeny, à la carte og sesongbaserte
          menyer – inkludert julemeny.
        </p>
      </section>

      <section className="about-section">
        <h2>Lokasjon</h2>
        <p>
          Restauranten ligger i lokalene til Sola Golfklubb, med nærhet til
          flotte naturområder på Forus.
        </p>
      </section>

      <section className="about-section">
        <h2>Åpningstider</h2>
        <p>Mandag – Søndag: 11.00 – 18.00</p>
        <p className="muted">(Kjøkkenet stenger 30 minutter før)</p>
        <p className="muted">Andre åpningstider etter avtale</p>
      </section>

      <section className="about-section">
        <h2>Selskap & catering</h2>
        <p>
          Vi tilbyr selskap for konfirmasjon, minnestund og markering av
          spesielle anledninger.
        </p>
        <p>
          Vi tilbyr også catering og tilpasser gjerne opplevelsen etter behov.
        </p>
      </section>

      <section className="about-section">
        <h2>Kontakt</h2>
        <p>
          <a href="mailto:solabistro@lyse.net">solabistro@lyse.net</a>
        </p>
        <p>
          <a href="tel:+4791830870">+47 91 83 08 70</a>
        </p>
      </section>

      <section className="about-section about-location">
        <h2>Finn oss</h2>
        <p>Åsenvegen 281, 4050 Sola</p>

        <div className="map-shell">
          <div className="map-overlay" />
          <iframe
            title="Kart over Sola Bistro"
            src="https://www.google.com/maps?q=Åsenvegen+281,+4050+Sola&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  )
}

export default OmOss