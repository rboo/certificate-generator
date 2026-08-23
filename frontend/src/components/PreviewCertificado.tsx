interface CertificadoData {
    certificado: string
    comercial: string
    ubicacion: string
    razon: string
    nombre: string
    aforo: string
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

function numeroALetras(numero: string) {
    const n = parseInt(numero, 10)

    if (isNaN(n)) {
        return ''
    }

    if (n === 0) return 'CERO'

    const unidades = [
        '',
        'UNO',
        'DOS',
        'TRES',
        'CUATRO',
        'CINCO',
        'SEIS',
        'SIETE',
        'OCHO',
        'NUEVE',
    ]

    const especiales: Record<number, string> = {
        10: 'DIEZ',
        11: 'ONCE',
        12: 'DOCE',
        13: 'TRECE',
        14: 'CATORCE',
        15: 'QUINCE',
        16: 'DIECISÉIS',
        17: 'DIECISIETE',
        18: 'DIECIOCHO',
        19: 'DIECINUEVE',
        20: 'VEINTE',
        21: 'VEINTIUNO',
        22: 'VEINTIDÓS',
        23: 'VEINTITRÉS',
        24: 'VEINTICUATRO',
        25: 'VEINTICINCO',
        26: 'VEINTISÉIS',
        27: 'VEINTISIETE',
        28: 'VEINTIOCHO',
        29: 'VEINTINUEVE',
    }

    const decenas: Record<number, string> = {
        30: 'TREINTA',
        40: 'CUARENTA',
        50: 'CINCUENTA',
        60: 'SESENTA',
        70: 'SETENTA',
        80: 'OCHENTA',
        90: 'NOVENTA',
    }

    const centenas: Record<number, string> = {
        100: 'CIEN',
        200: 'DOSCIENTOS',
        300: 'TRESCIENTOS',
        400: 'CUATROCIENTOS',
        500: 'QUINIENTOS',
        600: 'SEISCIENTOS',
        700: 'SETECIENTOS',
        800: 'OCHOCIENTOS',
        900: 'NOVECIENTOS',
    }

    function convertirMenor100(numero: number): string {
        if (numero < 10) {
            return unidades[numero]
        }

        if (especiales[numero]) {
            return especiales[numero]
        }

        const decena = Math.floor(numero / 10) * 10
        const unidad = numero % 10

        if (unidad === 0) {
            return decenas[decena]
        }

        return `${decenas[decena]} Y ${unidades[unidad]}`
    }

    function convertirMenor1000(numero: number): string {
        if (numero < 100) {
            return convertirMenor100(numero)
        }

        if (numero === 100) {
            return 'CIEN'
        }

        const centena = Math.floor(numero / 100) * 100
        const resto = numero % 100

        if (resto === 0) {
            return centenas[centena]
        }

        return `${centenas[centena].replace('CIEN', 'CIENTO')} ${convertirMenor100(resto)}`
    }

    if (n < 1000) {
        return convertirMenor1000(n)
    }

    if (n < 1000000) {
        const miles = Math.floor(n / 1000)
        const resto = n % 1000

        const textoMiles =
            miles === 1
                ? 'MIL'
                : `${convertirMenor1000(miles)} MIL`

        if (resto === 0) {
            return textoMiles
        }

        return `${textoMiles} ${convertirMenor1000(resto)}`
    }

    return n.toLocaleString('es-PE')
}

function PreviewCertificado({
                                certificadoData,
                            }: PreviewCertificadoProps) {
    return (
        <section className="preview-container">
            <div className="document-page">

                <div className="certificate-border"></div>

                <img
                    src="/images/muni_chimbote_logo.jpg"
                    alt=""
                    className="certificate-watermark"
                />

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

                <p className="certification-statement">
                    El que suscribe <strong>CERTIFICA</strong> que el objeto de la
                    Inspección antes señalado <strong>CUMPLE CON LAS CONDICIONES
                    DE SEGURIDAD</strong>, con lo dispuesto en la Normas de
                    Seguridad en Edificaciones vigentes.
                </p>

                <div className="certificate-details">
                    <p className="aforo-row">
                        <strong>Capacidad Máxima del Local:</strong>{' '}
                        <span className="editable-value">
                            {certificadoData.aforo || '________'}
                        </span>{' '}
                        <span>personas</span>

                        <span className="aforo-letras">
                            ({numeroALetras(certificadoData.aforo)})
                        </span>
                    </p>

                    <p className="aforo-labels">
                        (En números) (En letras)
                    </p>

                    <p>
                        <strong>Giro o Actividad:</strong>{' '}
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