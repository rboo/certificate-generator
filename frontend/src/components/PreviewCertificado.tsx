import type {CertificadoData} from "../types/certificado.ts";

import { numeroALetras } from '../utils/numeroALetras'
import { formatearFecha } from '../utils/formatearFecha'


interface PreviewCertificadoProps {
    certificadoData: CertificadoData
}

function PreviewCertificado({
                                certificadoData,
                            }: PreviewCertificadoProps) {
    return (
        <section className="preview-container">
            <div className="document-page" id="certificado-documento">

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
                        {' '}<span>personas</span>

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

                <div className="validity-section">

                    <div className="validity-left">
                        <strong>VIGENCIA:</strong>
                        <span>2 AÑOS</span>
                    </div>

                    <div className="validity-right">

                        <div className="place-row">
                            <strong>LUGAR:</strong>
                            <span>CHIMBOTE</span>
                        </div>

                        <div className="certificate-dates">

                            <div className="date-row">
                                <strong>FECHA DE EXPEDICIÓN:</strong>

                                <div className="date-value">
                                    <strong>
                                        {formatearFecha(certificadoData.emision)}
                                    </strong>

                                    <small>(D/M/A)</small>
                                </div>
                            </div>

                            <div className="date-row">
                                <strong>FECHA DE SOLICITUD DE RENOVACIÓN:</strong>

                                <div className="date-value">
                                    <strong>
                                        {formatearFecha(certificadoData.renovacion)}
                                    </strong>

                                    <small>(D/M/A)</small>
                                </div>
                            </div>

                            <div className="date-row">
                                <strong>FECHA DE CADUCIDAD:</strong>

                                <div className="date-value">
                                    <strong>
                                        {formatearFecha(certificadoData.caducidad)}
                                    </strong>

                                    <small>(D/M/A)</small>
                                </div>
                            </div>

                        </div>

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