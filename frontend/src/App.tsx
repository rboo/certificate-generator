import { useState } from 'react'
import './App.css'


import FormularioCertificado from './components/FormularioCertificado'
import PreviewCertificado from './components/PreviewCertificado'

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

function App() {

    const [certificadoData, setCertificadoData] = useState<CertificadoData>({
        certificado: '',
        comercial: '',
        ubicacion: '',
        razon: '',
        nombre: '',
        aforo: '',
        aforoLetras: '',
        giro: '',
        expe: '',
        area: '',
        re: '',
        emision: '',
        renovacion: '',
        caducidad: '',
    })

    const actualizarCampo = (
        campo: keyof CertificadoData,
        valor: string,
    ) => {
        setCertificadoData((datosActuales) => ({
            ...datosActuales,
            [campo]: valor,
        }))
    }

    return (
        <main>
            <h1>Generador de Certificados</h1>
            <p>Municipalidad Provincial del Santa</p>

            <div className="app-layout">
                <section className="form-panel">
                    <FormularioCertificado
                        certificadoData={certificadoData}
                        actualizarCampo={actualizarCampo}
                    />
                </section>

                <section className="preview-panel">
                    <PreviewCertificado
                        certificadoData={certificadoData}
                    />
                </section>
            </div>
        </main>
    )
}

export default App