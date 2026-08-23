import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export async function generarCertificado(
    elemento: HTMLElement,
    nombreArchivo: string,
) {
    // Esperamos a que el navegador termine de renderizar
    await new Promise((resolve) => requestAnimationFrame(resolve))

    console.log('CERTIFICADO:', {
        width: elemento.offsetWidth,
        height: elemento.offsetHeight,
        scrollWidth: elemento.scrollWidth,
        scrollHeight: elemento.scrollHeight,
    })

    const canvas = await html2canvas(elemento, {
        scale: 3,
        useCORS: true,
        backgroundColor: '#ffffff',

        // Capturamos exactamente el tamaño real del certificado
        width: elemento.scrollWidth,
        height: elemento.scrollHeight,

        // Importante:
        // NO usamos offsetWidth/offsetHeight como viewport.
        windowWidth: document.documentElement.clientWidth,
        windowHeight: document.documentElement.clientHeight,

        scrollX: 0,
        scrollY: 0,
    })

    const imagen = canvas.toDataURL('image/png', 1.0)

    const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true,
    })

    const anchoA4 = 210
    const altoA4 = 297

    pdf.addImage(
        imagen,
        'PNG',
        0,
        0,
        anchoA4,
        altoA4,
        undefined,
        'FAST',
    )

    pdf.save(nombreArchivo)
}