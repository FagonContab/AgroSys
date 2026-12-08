import { Injectable } from '@angular/core';
import { jsPDF } from 'jspdf';
import { autoTable } from 'jspdf-autotable';
import * as i0 from "@angular/core";
export class PdfReportService {
    generateTable(report) {
        const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
        const totalPages = '{total_pages}';
        const generatedAt = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date());
        const columnStyles = {};
        report.columns.forEach((_, index) => columnStyles[index] = {
            ...(report.columnWidths?.[index] ? { cellWidth: report.columnWidths[index] } : {}),
            ...(report.rightAlignedColumns?.includes(index) ? { halign: 'right' } : {})
        });
        autoTable(pdf, {
            startY: 38,
            margin: { top: 38, right: 12, bottom: 18, left: 12 },
            head: [report.columns],
            body: report.rows,
            foot: [report.footer],
            theme: 'grid',
            styles: { font: 'helvetica', fontSize: 8, cellPadding: 2.4, valign: 'middle', lineColor: [215, 224, 217], lineWidth: .15, overflow: 'linebreak' },
            headStyles: { fillColor: [40, 94, 62], textColor: 255, fontStyle: 'bold' },
            footStyles: { fillColor: [237, 244, 239], textColor: [35, 93, 60], fontStyle: 'bold' },
            columnStyles,
            didParseCell: hook => {
                if (hook.section !== 'body' || !report.signedColumns?.includes(hook.column.index))
                    return;
                const value = String(hook.cell.raw).trim();
                hook.cell.styles.textColor = value.startsWith('-') ? [170, 64, 56] : [39, 112, 68];
                hook.cell.styles.fontStyle = 'bold';
            },
            willDrawPage: () => {
                pdf.setTextColor(35, 64, 46);
                pdf.setFont('helvetica', 'bold');
                pdf.setFontSize(15);
                pdf.text(report.title, 12, 11);
                pdf.setFont('helvetica', 'normal');
                pdf.setFontSize(8.5);
                pdf.setTextColor(85, 100, 90);
                if (report.subtitle)
                    pdf.text(report.subtitle, 285, 11, { align: 'right' });
                pdf.text(`Produtor: ${report.producer}`, 12, 17);
                pdf.text(`Período: ${report.period}`, 12, 22);
                if (report.metadata?.length)
                    pdf.text(report.metadata.join('   |   '), 12, 27);
                if (report.metrics?.length)
                    pdf.text(report.metrics.map(metric => `${metric.label}: ${metric.value}`).join('   |   '), 12, 32);
                pdf.setDrawColor(40, 94, 62);
                pdf.setLineWidth(.5);
                pdf.line(12, 35, 285, 35);
            },
            didDrawPage: hook => {
                pdf.setDrawColor(190, 202, 193);
                pdf.setLineWidth(.2);
                pdf.line(12, 193, 285, 193);
                pdf.setFont('helvetica', 'normal');
                pdf.setFontSize(7.5);
                pdf.setTextColor(105, 118, 108);
                pdf.text(`AgroSys · Gerado em ${generatedAt}`, 12, 198);
                pdf.text(`Página ${hook.pageNumber} de ${totalPages}`, 285, 198, { align: 'right' });
            }
        });
        pdf.putTotalPages(totalPages);
        pdf.autoPrint();
        const popup = window.open(pdf.output('bloburl'), '_blank');
        if (!popup)
            pdf.save(report.filename);
    }
    static ɵfac = function PdfReportService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PdfReportService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: PdfReportService, factory: PdfReportService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PdfReportService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], null, null); })();
//# sourceMappingURL=pdf-report.service.js.map