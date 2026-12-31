import { Injectable } from '@angular/core';
import { jsPDF } from 'jspdf';
import { autoTable, type UserOptions } from 'jspdf-autotable';
import type { EstoqueInscricao, EstoquePorIdade } from './relatorio.model';

interface RelatorioEstoqueInscricoes {
  produtor: string;
  data: string;
  inscricoes: EstoqueInscricao[];
  consolidado: EstoquePorIdade;
  filename: string;
}

export interface PdfReportMetric { label:string; value:string; }

export interface PdfTableReport {
  title:string;
  subtitle?:string;
  producer:string;
  period:string;
  metadata?:string[];
  metrics?:PdfReportMetric[];
  columns:string[];
  rows:string[][];
  footer:string[];
  resumoFinal?:string;
  filename:string;
  orientation?:'portrait'|'landscape';
  columnWidths?:Record<number,number>;
  rightAlignedColumns?:number[];
  signedColumns?:number[];
  cellPadding?:number;
  additionalTable?: Pick<PdfTableReport, 'title' | 'period' | 'columns' | 'rows' | 'columnWidths' | 'rightAlignedColumns'>;
}

@Injectable({providedIn:'root'})
export class PdfReportService {
  gerarEstoqueInscricoes(relatorio: RelatorioEstoqueInscricoes): void {
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const direita = pdf.internal.pageSize.getWidth() - 12;
    const largura = direita - 12;
    const paginas = '{total_pages}';
    const geradoEm = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date());
    const produtor = pdf.splitTextToSize(`Produtor: ${relatorio.produtor}`, largura - 45, { fontSize: 9 });
    const topo = 23 + produtor.length * 4;
    let inicio = topo;
    const desenharBloco = (estoque: EstoquePorIdade, inscricao?: EstoqueInscricao) => {
      const titulo = inscricao?.inscricao ?? 'Todas as Inscrições';
      const area = inscricao?.areaNome ?? 'Estoque ativo de toda a propriedade';
      const cor = inscricao ? '#245f91' : '#286a47';
      const borda = inscricao ? '#cbdbea' : '#86b49a';
      pdf.setFont('helvetica', 'bold');
      const nomes = pdf.splitTextToSize(titulo, largura - 50, { fontSize: 14 });
      pdf.setFont('helvetica', 'normal');
      const areas = pdf.splitTextToSize(area, largura - 50, { fontSize: 9 });
      const altura = 10 + nomes.length * 6 + areas.length * 4;
      const valores = (item: EstoquePorIdade | EstoquePorIdade['faixas'][number]) =>
        [String(item.femeas), String(item.machos), String(item.total)];

      autoTable(pdf, {
        startY: inicio,
        margin: { top: topo, left: 12, right: 12, bottom: 21 },
        pageBreak: 'avoid',
        theme: 'plain',
        tableLineColor: borda,
        tableLineWidth: 0.4,
        head: [
          [{ content: '', colSpan: 4, styles: { fillColor: cor, minCellHeight: altura } }],
          ['FAIXA DE IDADE', 'FÊMEAS', 'MACHOS', 'TOTAL']
        ],
        body: estoque.faixas.map(faixa => [faixa.faixa, ...valores(faixa)]),
        foot: [[inscricao ? 'Total da inscrição' : 'Total geral', ...valores(estoque)]],
        styles: { fontSize: 10, textColor: '#243b53', cellPadding: { top: 2, bottom: 2, left: 4, right: 4 } },
        headStyles: { fontSize: 8, fontStyle: 'bold', fillColor: '#f2f6fa', textColor: '#51677c' },
        footStyles: { fontStyle: 'bold', fillColor: inscricao ? '#eef5fb' : '#e8f3ec' },
        columnStyles: {
          0: { fontStyle: 'bold', cellWidth: largura - 90 },
          1: { cellWidth: 30 },
          2: { cellWidth: 30 },
          3: { cellWidth: 30, fontStyle: 'bold' }
        },
        didParseCell: ({ cell, column }) => {
          if (column.index > 0) cell.styles.halign = 'right';
        },
        didDrawCell: ({ cell, row, section }) => {
          if (section === 'body' && row.index > 0) {
            pdf.setDrawColor('#dce6ef');
            pdf.setLineWidth(0.2);
            pdf.line(cell.x, cell.y, cell.x + cell.width, cell.y);
          }
          if (section !== 'head' || row.index !== 0) return;
          const x = cell.x + 5;
          const y = cell.y;
          pdf.setTextColor('#ffffff');
          pdf.setFont('helvetica', 'bold');
          pdf.setFontSize(8);
          pdf.text(inscricao ? 'INSCRIÇÃO' : 'CONSOLIDADO GERAL', x, y + 5);
          pdf.setFontSize(14);
          pdf.text(nomes, x, y + 11);
          pdf.setFont('helvetica', 'normal');
          pdf.setFontSize(9);
          pdf.text(areas, x, y + 9 + nomes.length * 6);
          pdf.setFont('helvetica', 'bold');
          const meio = y + altura / 2 + 2;
          pdf.setFontSize(8);
          const unidade = estoque.total === 1 ? 'ANIMAL' : 'ANIMAIS';
          pdf.text(unidade, direita - 5, meio, { align: 'right' });
          const limite = direita - 7 - pdf.getTextWidth(unidade);
          pdf.setFontSize(18);
          pdf.text(String(estoque.total), limite, meio, { align: 'right' });
        },
        didDrawPage: ({ cursor }) => {
          if (cursor) inicio = cursor.y + 6;
        }
      });
    };

    for (const inscricao of relatorio.inscricoes) desenharBloco(inscricao, inscricao);
    desenharBloco(relatorio.consolidado);

    for (let pagina = 1; pagina <= pdf.getNumberOfPages(); pagina++) {
      pdf.setPage(pagina);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(15);
      pdf.setTextColor('#243b53');
      pdf.text('Estoque por Inscrição', 12, 12);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(9);
      pdf.text(produtor, 12, 18);
      pdf.text(`Posição em ${relatorio.data}`, direita, 18, { align: 'right' });
      this.desenharRodape(pdf, geradoEm, paginas);
    }
    this.imprimir(pdf, relatorio.filename, paginas);
  }

  generateTable(report:PdfTableReport):void {
    const pdf=new jsPDF({orientation:report.orientation??'landscape',unit:'mm',format:'a4'});
    const right=pdf.internal.pageSize.getWidth()-12;
    const footerY=pdf.internal.pageSize.getHeight()-17;
    const totalPages='{total_pages}';
    const generatedAt=new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'short'}).format(new Date());
    const drawTable = (table: PdfTableReport | NonNullable<PdfTableReport['additionalTable']>) => {
      const columnStyles: UserOptions['columnStyles'] = {};
      table.columns.forEach((_, index) => columnStyles[index] = {
        ...(table.columnWidths?.[index] ? { cellWidth: table.columnWidths[index] } : {}),
        ...(table.rightAlignedColumns?.includes(index) ? { halign: 'right' } : {})
      });
      autoTable(pdf, {
        startY:38,
        margin:{top:38,right:12,bottom:report.resumoFinal ? 33 : 18,left:12},
        head:[table.columns],
        body:table.rows,
        foot:'footer' in table ? [table.footer] : [],
        showFoot:'lastPage',
        theme:'grid',
        styles:{font:'helvetica',fontSize:8,cellPadding:report.cellPadding??2.4,valign:'middle',lineColor:[215,224,217],lineWidth:.15,overflow:'linebreak'},
        headStyles:{fillColor:[40,94,62],textColor:255,fontStyle:'bold'},
        footStyles:{fillColor:[237,244,239],textColor:[35,93,60],fontStyle:'bold'},
        columnStyles,
        didParseCell:hook=>{
          if(hook.section!=='body'||!report.signedColumns?.includes(hook.column.index))return;
          const value=String(hook.cell.raw).trim();
          hook.cell.styles.textColor=value.startsWith('-')?[170,64,56]:[39,112,68];
          hook.cell.styles.fontStyle='bold';
        },
        willDrawPage:()=>{
          pdf.setTextColor(35,64,46);pdf.setFont('helvetica','bold');pdf.setFontSize(15);pdf.text(table.title,12,11);
          pdf.setFont('helvetica','normal');pdf.setFontSize(8.5);pdf.setTextColor(85,100,90);
          if(report.subtitle)pdf.text(report.subtitle,right,11,{align:'right'});
          pdf.text(`Produtor: ${report.producer}`,12,17);
          pdf.text(`Período: ${table.period}`,12,22);
          if(report.metadata?.length)pdf.text(report.metadata.join('   |   '),12,27);
          if(report.metrics?.length)pdf.text(report.metrics.map(metric=>`${metric.label}: ${metric.value}`).join('   |   '),12,32);
          pdf.setDrawColor(40,94,62);pdf.setLineWidth(.5);pdf.line(12,35,right,35);
        },
        didDrawPage:()=>this.desenharRodape(pdf, generatedAt, totalPages)
      });
    };
    drawTable(report);
    if (report.additionalTable) {
      pdf.addPage();
      drawTable(report.additionalTable);
    }
    if (report.resumoFinal) {
      pdf.setFillColor(237,244,239);
      pdf.rect(12,footerY-14,right-12,11,'F');
      pdf.setFont('helvetica','bold');
      pdf.setFontSize(10);
      pdf.setTextColor(35,93,60);
      pdf.text(report.resumoFinal,right-4,footerY-7,{align:'right'});
    }
    this.imprimir(pdf, report.filename, totalPages);
  }

  private desenharRodape(pdf: jsPDF, geradoEm: string, paginas: string): void {
    const direita = pdf.internal.pageSize.getWidth() - 12;
    const y = pdf.internal.pageSize.getHeight() - 17;
    pdf.setDrawColor(190, 202, 193);
    pdf.setLineWidth(0.2);
    pdf.line(12, y, direita, y);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(7.5);
    pdf.setTextColor(105, 118, 108);
    pdf.text(`AgroSys · Gerado em ${geradoEm}`, 12, y + 5);
    pdf.text(`Página ${pdf.getCurrentPageInfo().pageNumber} de ${paginas}`, direita, y + 5, { align: 'right' });
  }

  private imprimir(pdf: jsPDF, filename: string, paginas: string): void {
    pdf.putTotalPages(paginas);
    pdf.autoPrint();
    const popup=window.open(pdf.output('bloburl'),'_blank');
    if(!popup)pdf.save(filename);
  }
}
