interface CertificadoData {
    certificado: string
    comercial: string
    ubicacion: string
    razon: string
    nombre: string
    aforo: string
    aforoLetras: string
    giro: string
    expe: string
    area: string
    re: string
    emision: string
    renovacion: string
    caducidad: string
}

interface PreviewCertificadoProps {
    certificadoData: CertificadoData
}

function formatearFecha(fecha: string) {
    if (!fecha) {
        return '____/____/________'
    }

    const [anio, mes, dia] = fecha.split('-')

    return `${dia}/${mes}/${anio}`
}

function PreviewCertificado({
                                certificadoData,
                            }: PreviewCertificadoProps) {
    return (
        <section className="preview-container">
            <div className="document-page">

                <header className="certificate-header">
                    <div className="certificate-top">
                        <img
                            src="/images/muni_chimbote_logo.jpg"
                            alt="Municipalidad Provincial del Santa"
                            className="certificate-logo"
                        />

                        <h1>
                            MUNICIPALIDAD PROVINCIAL DEL SANTA
                        </h1>

                        <img
                            src="/images/defensa_civil_logo.png"
                            alt="Defensa Civil"
                            className="certificate-logo"
                        />
                    </div>

                    <h1>
                        MUNICIPALIDAD PROVINCIAL DEL SANTA
                    </h1>

                    <h2>
                        CERTIFICADO DE INSPECCIÓN TÉCNICA DE SEGURIDAD EN
                        EDIFICACIONES PARA ESTABLECIMIENTOS OBJETO DE
                        INSPECCIÓN CLASIFICADOS CON NIVEL DE RIESGO MUY ALTO
                        SEGÚN LA MATRIZ DE RIESGOS
                    </h2>

                    <div className="certificate-number">
                        Nº 0{certificadoData.certificado || '—'}-2026 – ODGRD-MPS
                    </div>
                </header>

                <div className="certificate-body">

                    <p>
                        El Órgano ejecutante de la Municipalidad Provincial del Santa,
                        en cumplimiento de lo establecido en el D.S. Nº 002-2018-PCM,
                        ha realizado la Inspección Técnica de Seguridad en Edificaciones
                        de <strong>RIESGO MUY ALTO</strong> al (Inmueble/ Local Comercial /
                        Establecimiento/ Instalación):
                    </p>

                    <p className="commercial-name">
                        “{certificadoData.comercial || '________________________'}”
                    </p>

                </div>

                <p className="location-line">
                    Ubicado en:{' '}
                    <strong>
                        {certificadoData.ubicacion || '________________________'}
                    </strong>
                </p>

                <p className="location-hint">
                    (Calle, Av., Jr., Urb., Zona)
                </p>

                <p className="district-line">
                    Distrito: <strong>CHIMBOTE</strong>
                    {'  '}
                    Provincia: <strong>DEL SANTA</strong>
                    {'  '}
                    Departamento: <strong>ANCASH</strong>
                </p>

                <p className="applicant-line">
                    Solicitado por:{' '}
                    <strong>
                        {certificadoData.razon || '________________________'}
                    </strong>
                </p>

                <p className="applicant-name">
                    <strong>
                        {certificadoData.nombre || '________________________'}
                    </strong>
                </p>

                <p className="applicant-hint">
                    (Nombre del propietario, representante legal, conductor o administrador)
                </p>

                <p className="certification-intro">
                    El presente certificado se expide al establecimiento comercial
                    y/o inmueble y/o instalación, por haber cumplido con la
                    normativa vigente en materia de seguridad en edificaciones,
                    conforme se detalla:
                </p>

                <div className="certificate-details">
                    <p>
                        <strong>Aforo:</strong>{' '}
                        <span className="editable-value">
      {certificadoData.aforo || '________'}
    </span>{' '}
                        personas
                    </p>

                    <p>
                        <strong>Giro / Actividad:</strong>{' '}
                        <span className="editable-value">
      {certificadoData.giro || '________________________'}
    </span>
                    </p>
                </div>

                <p className="certificate-resolution">
                    Expediente Nº:{' '}
                    <strong>
                        00{certificadoData.expe || '________'}-2026
                    </strong>
                </p>

                <p className="certificate-resolution">
                    Área:{' '}
                    <strong>
                        {certificadoData.area || '________'}
                    </strong>{' '}
                    m2
                </p>

                <p className="certificate-resolution">
                    Resolución Nº:{' '}
                    <strong>
                        0{certificadoData.re || '________'}-2026-ITSE-RMA-OGRDS-MPS
                    </strong>
                </p>

                <div className="validity-location">
  <span>
    <strong>VIGENCIA:</strong> 2 AÑOS
  </span>

                    <span>
    <strong>LUGAR:</strong> CHIMBOTE
  </span>
                </div>

                <div className="certificate-dates">

                    <div className="date-row">
                        <strong>FECHA DE EXPEDICIÓN:</strong>
                        <span>
      {formatearFecha(certificadoData.emision)}
    </span>
                    </div>

                    <div className="date-format">
                        (D/M/A)
                    </div>

                    <div className="date-row">
                        <strong>FECHA DE SOLICITUD DE RENOVACIÓN:</strong>
                        <span>
      {formatearFecha(certificadoData.renovacion)}
    </span>
                    </div>

                    <div className="date-format">
                        (D/M/A)
                    </div>

                    <div className="date-row">
                        <strong>FECHA DE CADUCIDAD:</strong>
                        <span>
      {formatearFecha(certificadoData.caducidad)}
    </span>
                    </div>

                    <div className="date-format">
                        (D/M/A)
                    </div>

                </div>

                <div className="certificate-warning">
                    “El presente Certificado de ITSE no constituye autorización alguna
                    para el funcionamiento del objeto de la presente Inspección”.
                </div>

                <div className="certificate-notes">
                    <p className="notes-title">
                        NOTA:
                    </p>

                    <p>
                        1. ESTE CERTIFICADO DEBERÁ COLOCARSE EN UN LUGAR VISIBLE
                        DENTRO DEL RECINTO, LOCAL, ESTABLECIMIENTO O INSTALACIÓN.
                    </p>

                    <p>
                        2. DE ACUERDO A LAS NORMAS VIGENTES, EL PRESENTE CERTIFICADO
                        DEBERÁ SER FIRMADO POR LA AUTORIDAD COMPETENTE.
                    </p>

                    <p>
                        3. CUALQUIER TACHA O ENMENDADURA INVALIDA EL PRESENTE
                        CERTIFICADO.
                    </p>
                </div>

            </div>
        </section>
    )
}

export default PreviewCertificado