import { useState } from 'react'
import './App.css'



import FormularioCertificado from './components/FormularioCertificado'
import PreviewCertificado from './components/PreviewCertificado'
import type { CertificadoData } from './types/certificado'
import { generarCertificado } from './pdf/generarCertificado'

function App() {

    const [certificadoData, setCertificadoData] = useState<CertificadoData>({
        certificado: '',
        comercial: '',
        ubicacion: '',
        razon: '',
        nombre: '',
        aforo: '',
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

    const handleGenerarPDF = async () => {
        const elemento = document.getElementById(
            'certificado-documento',
        )

        if (!elemento) {
            alert('No se encontró el certificado.')
            return
        }

        const numero =
            certificadoData.certificado || 'sin-numero'

        await generarCertificado(
            elemento,
            `certificado-${numero}-2026.pdf`,
        )
    }

    return (
        <main>
            <h1>Generador de Certificados</h1>
            <p>Municipalidad Provincial del Santa</p>

            <button
                type="button"
                onClick={handleGenerarPDF}
            >
                Generar PDF
            </button>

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