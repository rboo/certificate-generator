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

interface FormularioCertificadoProps {
    certificadoData: CertificadoData
    actualizarCampo: (
        campo: keyof CertificadoData,
        valor: string,
    ) => void
}

function FormularioCertificado({
                                   certificadoData,
                                   actualizarCampo,
                               }: FormularioCertificadoProps) {
    return (
        <section>
            <h2>Datos del certificado</h2>

            <div>
                <label htmlFor="certificado">
                    Número de certificado
                </label>

                <input
                    id="certificado"
                    type="text"
                    value={certificadoData.certificado}
                    onChange={(event) =>
                        actualizarCampo('certificado', event.target.value)
                    }
                    placeholder="Ingrese el número"
                />
            </div>

            <p>
                Valor actual: {certificadoData.certificado || '—'}
            </p>

            <div>
                <label htmlFor="comercial">
                    Establecimiento / Local
                </label>

                <input
                    id="comercial"
                    type="text"
                    value={certificadoData.comercial}
                    onChange={(event) =>
                        actualizarCampo('comercial', event.target.value)
                    }
                    placeholder="Ingrese el nombre del establecimiento"
                />
            </div>

            <div>
                <label htmlFor="ubicacion">
                    Ubicación
                </label>

                <input
                    id="ubicacion"
                    type="text"
                    value={certificadoData.ubicacion}
                    onChange={(event) =>
                        actualizarCampo('ubicacion', event.target.value)
                    }
                    placeholder="Ingrese la ubicación"
                />
            </div>

            <div>
                <label htmlFor="razon">
                    Razón
                </label>

                <input
                    id="razon"
                    type="text"
                    value={certificadoData.razon}
                    onChange={(event) =>
                        actualizarCampo('razon', event.target.value)
                    }
                    placeholder="Ingrese la razón"
                />
            </div>

            <div>
                <label htmlFor="nombre">
                    Nombre
                </label>

                <input
                    id="nombre"
                    type="text"
                    value={certificadoData.nombre}
                    onChange={(event) =>
                        actualizarCampo('nombre', event.target.value)
                    }
                    placeholder="Ingrese el nombre"
                />
            </div>

            <div>
                <label htmlFor="aforo">
                    Capacidad máxima del local
                </label>

                <input
                    id="aforo"
                    type="text"
                    value={certificadoData.aforo}
                    onChange={(event) =>
                        actualizarCampo('aforo', event.target.value)
                    }
                    placeholder="Ingrese el aforo"
                />
            </div>

            <div>
                <label htmlFor="giro">
                    Giro o actividad
                </label>

                <input
                    id="giro"
                    type="text"
                    value={certificadoData.giro}
                    onChange={(event) =>
                        actualizarCampo('giro', event.target.value)
                    }
                    placeholder="Ingrese el giro o actividad"
                />
            </div>

            <div>
                <label htmlFor="expe">
                    Número de expediente
                </label>

                <input
                    id="expe"
                    type="text"
                    value={certificadoData.expe}
                    onChange={(event) =>
                        actualizarCampo('expe', event.target.value)
                    }
                    placeholder="Ingrese el expediente"
                />
            </div>

            <div>
                <label htmlFor="area">
                    Área
                </label>

                <input
                    id="area"
                    type="text"
                    value={certificadoData.area}
                    onChange={(event) =>
                        actualizarCampo('area', event.target.value)
                    }
                    placeholder="Ingrese el área"
                />
            </div>

            <div>
                <label htmlFor="re">
                    Número de resolución
                </label>

                <input
                    id="re"
                    type="text"
                    value={certificadoData.re}
                    onChange={(event) =>
                        actualizarCampo('re', event.target.value)
                    }
                    placeholder="Ingrese la resolución"
                />
            </div>

            <div>
                <label htmlFor="emision">
                    Fecha de expedición
                </label>

                <input
                    id="emision"
                    type="date"
                    value={certificadoData.emision}
                    onChange={(event) =>
                        actualizarCampo('emision', event.target.value)
                    }
                />
            </div>

            <div>
                <label htmlFor="renovacion">
                    Fecha de solicitud de renovación
                </label>

                <input
                    id="renovacion"
                    type="date"
                    value={certificadoData.renovacion}
                    onChange={(event) =>
                        actualizarCampo('renovacion', event.target.value)
                    }
                />
            </div>

            <div>
                <label htmlFor="caducidad">
                    Fecha de caducidad
                </label>

                <input
                    id="caducidad"
                    type="date"
                    value={certificadoData.caducidad}
                    onChange={(event) =>
                        actualizarCampo('caducidad', event.target.value)
                    }
                />
            </div>

        </section>
    )
}

export default FormularioCertificado