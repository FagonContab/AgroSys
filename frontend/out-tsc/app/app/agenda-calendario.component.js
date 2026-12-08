import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import * as i0 from "@angular/core";
const _forTrack0 = ($index, $item) => $item.chave;
const _forTrack1 = ($index, $item) => $item.id;
function AgendaCalendarioComponent_For_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "div");
    i0.ɵɵtext(1);
    i0.ɵɵdomElementEnd();
} if (rf & 2) {
    const nome_r1 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(nome_r1);
} }
function AgendaCalendarioComponent_For_30_For_5_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵdomElementStart(0, "div", 21)(1, "button", 22);
    i0.ɵɵdomListener("click", function AgendaCalendarioComponent_For_30_For_5_Template_button_click_1_listener() { const evento_r6 = i0.ɵɵrestoreView(_r5).$implicit; const ctx_r3 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r3.editar.emit(evento_r6)); });
    i0.ɵɵdomElementStart(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(4, "span");
    i0.ɵɵtext(5);
    i0.ɵɵdomElementEnd()();
    i0.ɵɵdomElementStart(6, "div", 23)(7, "button", 24);
    i0.ɵɵdomListener("click", function AgendaCalendarioComponent_For_30_For_5_Template_button_click_7_listener() { const evento_r6 = i0.ɵɵrestoreView(_r5).$implicit; const ctx_r3 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r3.alterarStatus.emit(evento_r6)); });
    i0.ɵɵtext(8);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(9, "button", 25);
    i0.ɵɵdomListener("click", function AgendaCalendarioComponent_For_30_For_5_Template_button_click_9_listener() { const evento_r6 = i0.ɵɵrestoreView(_r5).$implicit; const ctx_r3 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r3.excluir.emit(evento_r6)); });
    i0.ɵɵtext(10, "\u00D7");
    i0.ɵɵdomElementEnd()()();
} if (rf & 2) {
    const evento_r6 = ctx.$implicit;
    const ctx_r3 = i0.ɵɵnextContext(2);
    i0.ɵɵclassProp("completed", evento_r6.status === "CONCLUIDO")("high", evento_r6.prioridade === "ALTA")("low", evento_r6.prioridade === "BAIXA");
    i0.ɵɵadvance();
    i0.ɵɵdomProperty("title", evento_r6.descricao || evento_r6.titulo);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r3.horario(evento_r6));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(evento_r6.titulo);
    i0.ɵɵadvance(2);
    i0.ɵɵdomProperty("title", evento_r6.status === "PENDENTE" ? "Concluir" : "Reabrir");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(evento_r6.status === "PENDENTE" ? "\u2713" : "\u21B6");
} }
function AgendaCalendarioComponent_For_30_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵdomElementStart(0, "article", 16)(1, "button", 17);
    i0.ɵɵdomListener("click", function AgendaCalendarioComponent_For_30_Template_button_click_1_listener() { const dia_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.criarNoDia(dia_r3)); });
    i0.ɵɵtext(2);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(3, "div", 18);
    i0.ɵɵrepeaterCreate(4, AgendaCalendarioComponent_For_30_For_5_Template, 11, 11, "div", 19, _forTrack1);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(6, "button", 20);
    i0.ɵɵdomListener("click", function AgendaCalendarioComponent_For_30_Template_button_click_6_listener() { const dia_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r3 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r3.criarNoDia(dia_r3)); });
    i0.ɵɵtext(7, "\uFF0B adicionar");
    i0.ɵɵdomElementEnd()();
} if (rf & 2) {
    const dia_r3 = ctx.$implicit;
    i0.ɵɵclassProp("other-month", dia_r3.foraDoMes)("today", dia_r3.hoje);
    i0.ɵɵadvance();
    i0.ɵɵattribute("aria-label", "Criar tarefa no dia " + dia_r3.numero);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(dia_r3.numero);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(dia_r3.eventos);
} }
export class AgendaCalendarioComponent {
    eventos = [];
    fechar = new EventEmitter();
    novo = new EventEmitter();
    editar = new EventEmitter();
    alterarStatus = new EventEmitter();
    excluir = new EventEmitter();
    visualizacao = 'SEMANA';
    referencia = this.inicioDoDia(new Date());
    nomesDias = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    get tituloPeriodo() {
        if (this.visualizacao === 'MES') {
            const texto = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(this.referencia);
            return texto.charAt(0).toUpperCase() + texto.slice(1);
        }
        const inicio = this.inicioSemana(this.referencia);
        const fim = this.somarDias(inicio, 6);
        const inicioTexto = this.formatarDataCurta(inicio);
        const fimTexto = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).format(fim);
        return `${inicioTexto} — ${fimTexto}`;
    }
    get dias() {
        const datas = this.visualizacao === 'SEMANA' ? this.datasSemana() : this.datasMes();
        const mesReferencia = this.referencia.getMonth();
        return datas.map(data => ({
            data,
            chave: this.chaveData(data),
            numero: data.getDate(),
            foraDoMes: this.visualizacao === 'MES' && data.getMonth() !== mesReferencia,
            hoje: this.chaveData(data) === this.chaveData(new Date()),
            eventos: this.eventos
                .filter(evento => evento.dataEvento.slice(0, 10) === this.chaveData(data))
                .sort((a, b) => a.dataEvento.localeCompare(b.dataEvento))
        }));
    }
    selecionarVisualizacao(tipo) {
        this.visualizacao = tipo;
    }
    navegar(direcao) {
        this.referencia = this.visualizacao === 'SEMANA'
            ? this.somarDias(this.referencia, direcao * 7)
            : new Date(this.referencia.getFullYear(), this.referencia.getMonth() + direcao, 1);
    }
    irParaHoje() {
        this.referencia = this.inicioDoDia(new Date());
    }
    criarNoDia(dia) {
        this.novo.emit(`${dia.chave}T08:00`);
    }
    horario(evento) {
        return evento.dataEvento.slice(11, 16);
    }
    datasSemana() {
        const inicio = this.inicioSemana(this.referencia);
        return Array.from({ length: 7 }, (_, indice) => this.somarDias(inicio, indice));
    }
    datasMes() {
        const primeiro = new Date(this.referencia.getFullYear(), this.referencia.getMonth(), 1);
        const inicio = this.inicioSemana(primeiro);
        return Array.from({ length: 42 }, (_, indice) => this.somarDias(inicio, indice));
    }
    inicioSemana(data) {
        return this.somarDias(this.inicioDoDia(data), -data.getDay());
    }
    inicioDoDia(data) {
        return new Date(data.getFullYear(), data.getMonth(), data.getDate());
    }
    somarDias(data, dias) {
        return new Date(data.getFullYear(), data.getMonth(), data.getDate() + dias);
    }
    chaveData(data) {
        const ano = data.getFullYear();
        const mes = String(data.getMonth() + 1).padStart(2, '0');
        const dia = String(data.getDate()).padStart(2, '0');
        return `${ano}-${mes}-${dia}`;
    }
    formatarDataCurta(data) {
        return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' }).format(data);
    }
    static ɵfac = function AgendaCalendarioComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AgendaCalendarioComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AgendaCalendarioComponent, selectors: [["app-agenda-calendario"]], inputs: { eventos: "eventos" }, outputs: { fechar: "fechar", novo: "novo", editar: "editar", alterarStatus: "alterarStatus", excluir: "excluir" }, decls: 31, vars: 7, consts: [[1, "calendar-card"], [1, "calendar-toolbar"], [1, "calendar-kicker"], [1, "calendar-toolbar-actions"], ["aria-label", "Visualiza\u00E7\u00E3o do calend\u00E1rio", 1, "view-switch"], ["type", "button", 3, "click"], ["type", "button", 1, "calendar-button", 3, "click"], [1, "period-navigation"], ["type", "button", "aria-label", "Per\u00EDodo anterior", 3, "click"], ["type", "button", 1, "today-button", 3, "click"], ["type", "button", "aria-label", "Pr\u00F3ximo per\u00EDodo", 3, "click"], ["type", "button", 1, "new-event-button", 3, "click"], [1, "calendar-scroll"], [1, "weekdays"], [1, "calendar-grid"], [1, "calendar-day", 3, "other-month", "today"], [1, "calendar-day"], ["type", "button", 1, "day-number", 3, "click"], [1, "day-events"], [1, "calendar-event", 3, "completed", "high", "low"], ["type", "button", 1, "add-on-day", 3, "click"], [1, "calendar-event"], ["type", "button", 1, "event-main", 3, "click", "title"], [1, "event-actions"], ["type", "button", 3, "click", "title"], ["type", "button", "title", "Excluir", 1, "delete-event", 3, "click"]], template: function AgendaCalendarioComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "section", 0)(1, "header", 1)(2, "div")(3, "span", 2);
            i0.ɵɵtext(4, "Calend\u00E1rio da agenda");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(5, "h2");
            i0.ɵɵtext(6);
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(7, "div", 3)(8, "div", 4)(9, "button", 5);
            i0.ɵɵdomListener("click", function AgendaCalendarioComponent_Template_button_click_9_listener() { return ctx.selecionarVisualizacao("SEMANA"); });
            i0.ɵɵtext(10, "Semana");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(11, "button", 5);
            i0.ɵɵdomListener("click", function AgendaCalendarioComponent_Template_button_click_11_listener() { return ctx.selecionarVisualizacao("MES"); });
            i0.ɵɵtext(12, "M\u00EAs");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(13, "button", 6);
            i0.ɵɵdomListener("click", function AgendaCalendarioComponent_Template_button_click_13_listener() { return ctx.fechar.emit(); });
            i0.ɵɵtext(14, "\u2637 Lista");
            i0.ɵɵdomElementEnd()()();
            i0.ɵɵdomElementStart(15, "div", 7)(16, "button", 8);
            i0.ɵɵdomListener("click", function AgendaCalendarioComponent_Template_button_click_16_listener() { return ctx.navegar(-1); });
            i0.ɵɵtext(17, "\u2039");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(18, "button", 9);
            i0.ɵɵdomListener("click", function AgendaCalendarioComponent_Template_button_click_18_listener() { return ctx.irParaHoje(); });
            i0.ɵɵtext(19, "Hoje");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(20, "button", 10);
            i0.ɵɵdomListener("click", function AgendaCalendarioComponent_Template_button_click_20_listener() { return ctx.navegar(1); });
            i0.ɵɵtext(21, "\u203A");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(22, "button", 11);
            i0.ɵɵdomListener("click", function AgendaCalendarioComponent_Template_button_click_22_listener() { return ctx.novo.emit(""); });
            i0.ɵɵtext(23, "\uFF0B Nova tarefa");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(24, "div", 12)(25, "div", 13);
            i0.ɵɵrepeaterCreate(26, AgendaCalendarioComponent_For_27_Template, 2, 1, "div", null, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(28, "div", 14);
            i0.ɵɵrepeaterCreate(29, AgendaCalendarioComponent_For_30_Template, 8, 6, "article", 15, _forTrack0);
            i0.ɵɵdomElementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate(ctx.tituloPeriodo);
            i0.ɵɵadvance(3);
            i0.ɵɵclassProp("active", ctx.visualizacao === "SEMANA");
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("active", ctx.visualizacao === "MES");
            i0.ɵɵadvance(15);
            i0.ɵɵrepeater(ctx.nomesDias);
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("month-grid", ctx.visualizacao === "MES");
            i0.ɵɵadvance();
            i0.ɵɵrepeater(ctx.dias);
        } }, dependencies: [CommonModule], styles: ["[_nghost-%COMP%]{display:block}.calendar-card[_ngcontent-%COMP%]{overflow:hidden;border:1px solid #d8e4f2;border-radius:14px;background:#fff;box-shadow:0 8px 28px rgba(20,75,130,.08)}.calendar-toolbar[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:20px 22px;border-bottom:1px solid #e4ebf3}.calendar-kicker[_ngcontent-%COMP%]{color:#0d6efd;font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}.calendar-toolbar[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:4px 0 0;color:#173f68;font-size:21px}.calendar-toolbar-actions[_ngcontent-%COMP%], .period-navigation[_ngcontent-%COMP%], .view-switch[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px}.view-switch[_ngcontent-%COMP%]{padding:3px;border-radius:9px;background:#edf4fc}.view-switch[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .calendar-button[_ngcontent-%COMP%], .period-navigation[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{border:0;border-radius:7px;cursor:pointer;font:inherit}.view-switch[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{padding:8px 12px;color:#58718b;background:transparent}.view-switch[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%]{color:#fff;background:#0d6efd}.calendar-button[_ngcontent-%COMP%]{padding:9px 13px;color:#0d6efd;background:#e7f1ff}.period-navigation[_ngcontent-%COMP%]{padding:12px 22px;border-bottom:1px solid #e4ebf3}.period-navigation[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{min-width:34px;height:34px;color:#174a78;background:#edf4fc;font-weight:700}.period-navigation[_ngcontent-%COMP%]   .today-button[_ngcontent-%COMP%]{padding:0 15px}.period-navigation[_ngcontent-%COMP%]   .new-event-button[_ngcontent-%COMP%]{margin-left:auto;padding:0 15px;color:#fff;background:#0d6efd}.calendar-scroll[_ngcontent-%COMP%]{overflow-x:auto}.weekdays[_ngcontent-%COMP%], .calendar-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(7,minmax(135px,1fr));min-width:945px}.weekdays[_ngcontent-%COMP%]{color:#62798f;background:#f7faff}.weekdays[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{padding:10px;text-align:center;border-right:1px solid #e4ebf3;font-size:11px;font-weight:800;text-transform:uppercase}.calendar-day[_ngcontent-%COMP%]{position:relative;min-height:330px;padding:10px;border-top:1px solid #e4ebf3;border-right:1px solid #e4ebf3;background:#fff}.month-grid[_ngcontent-%COMP%]   .calendar-day[_ngcontent-%COMP%]{min-height:145px}.calendar-day.other-month[_ngcontent-%COMP%]{background:#f7f9fb}.calendar-day.other-month[_ngcontent-%COMP%]   .day-number[_ngcontent-%COMP%]{opacity:.42}.calendar-day.today[_ngcontent-%COMP%]{background:#f2f7ff;box-shadow:inset 0 3px #0d6efd}.day-number[_ngcontent-%COMP%]{display:grid;place-items:center;width:29px;height:29px;margin:0 0 8px auto;border:0;border-radius:50%;color:#34536f;background:transparent;cursor:pointer;font-weight:800}.today[_ngcontent-%COMP%]   .day-number[_ngcontent-%COMP%]{color:#fff;background:#0d6efd}.day-events[_ngcontent-%COMP%]{display:grid;gap:6px}.calendar-event[_ngcontent-%COMP%]{overflow:hidden;border-left:3px solid #f0ad2c;border-radius:7px;background:#fff3cd;box-shadow:0 1px 4px rgba(20,75,130,.08)}.calendar-event.high[_ngcontent-%COMP%]{border-left-color:#dc3545;background:#f8d7da}.calendar-event.low[_ngcontent-%COMP%]{border-left-color:#198754;background:#d1e7dd}.calendar-event.completed[_ngcontent-%COMP%]{opacity:.55}.calendar-event.completed[_ngcontent-%COMP%]   .event-main[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{text-decoration:line-through}.event-main[_ngcontent-%COMP%]{display:block;width:100%;padding:7px 8px 5px;border:0;color:#304861;background:transparent;text-align:left;cursor:pointer}.event-main[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .event-main[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:block}.event-main[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font-size:10px}.event-main[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{overflow:hidden;margin-top:2px;font-size:11px;font-weight:700;text-overflow:ellipsis;white-space:nowrap}.event-actions[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;gap:3px;padding:0 5px 5px}.event-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{display:grid;place-items:center;width:22px;height:20px;padding:0;border:0;border-radius:5px;color:#0d6efd;background:rgba(255,255,255,.7);cursor:pointer}.event-actions[_ngcontent-%COMP%]   .delete-event[_ngcontent-%COMP%]{color:#dc3545}.add-on-day[_ngcontent-%COMP%]{visibility:hidden;width:100%;margin-top:8px;padding:5px;border:1px dashed #9ec5fe;border-radius:6px;color:#0d6efd;background:transparent;cursor:pointer;font-size:10px}.calendar-day[_ngcontent-%COMP%]:hover   .add-on-day[_ngcontent-%COMP%], .add-on-day[_ngcontent-%COMP%]:focus{visibility:visible}@media(max-width:650px){.calendar-toolbar[_ngcontent-%COMP%]{align-items:flex-start;flex-direction:column}.calendar-toolbar-actions[_ngcontent-%COMP%]{width:100%;justify-content:space-between}.calendar-toolbar[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:18px}.period-navigation[_ngcontent-%COMP%]{padding:10px 12px}.weekdays[_ngcontent-%COMP%], .calendar-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(7,minmax(125px,1fr));min-width:875px}.calendar-day[_ngcontent-%COMP%]{min-height:270px}.month-grid[_ngcontent-%COMP%]   .calendar-day[_ngcontent-%COMP%]{min-height:135px}.add-on-day[_ngcontent-%COMP%]{visibility:visible}}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AgendaCalendarioComponent, [{
        type: Component,
        args: [{ selector: 'app-agenda-calendario', standalone: true, imports: [CommonModule], template: "<section class=\"calendar-card\">\n  <header class=\"calendar-toolbar\">\n    <div>\n      <span class=\"calendar-kicker\">Calend\u00E1rio da agenda</span>\n      <h2>{{ tituloPeriodo }}</h2>\n    </div>\n    <div class=\"calendar-toolbar-actions\">\n      <div class=\"view-switch\" aria-label=\"Visualiza\u00E7\u00E3o do calend\u00E1rio\">\n        <button type=\"button\" [class.active]=\"visualizacao==='SEMANA'\" (click)=\"selecionarVisualizacao('SEMANA')\">Semana</button>\n        <button type=\"button\" [class.active]=\"visualizacao==='MES'\" (click)=\"selecionarVisualizacao('MES')\">M\u00EAs</button>\n      </div>\n      <button class=\"calendar-button\" type=\"button\" (click)=\"fechar.emit()\">\u2637 Lista</button>\n    </div>\n  </header>\n\n  <div class=\"period-navigation\">\n    <button type=\"button\" aria-label=\"Per\u00EDodo anterior\" (click)=\"navegar(-1)\">\u2039</button>\n    <button class=\"today-button\" type=\"button\" (click)=\"irParaHoje()\">Hoje</button>\n    <button type=\"button\" aria-label=\"Pr\u00F3ximo per\u00EDodo\" (click)=\"navegar(1)\">\u203A</button>\n    <button class=\"new-event-button\" type=\"button\" (click)=\"novo.emit('')\">\uFF0B Nova tarefa</button>\n  </div>\n\n  <div class=\"calendar-scroll\">\n    <div class=\"weekdays\">\n      @for(nome of nomesDias; track nome){<div>{{ nome }}</div>}\n    </div>\n    <div class=\"calendar-grid\" [class.month-grid]=\"visualizacao==='MES'\">\n      @for(dia of dias; track dia.chave){\n        <article class=\"calendar-day\" [class.other-month]=\"dia.foraDoMes\" [class.today]=\"dia.hoje\">\n          <button class=\"day-number\" type=\"button\" (click)=\"criarNoDia(dia)\" [attr.aria-label]=\"'Criar tarefa no dia '+dia.numero\">{{ dia.numero }}</button>\n          <div class=\"day-events\">\n            @for(evento of dia.eventos; track evento.id){\n              <div class=\"calendar-event\" [class.completed]=\"evento.status==='CONCLUIDO'\" [class.high]=\"evento.prioridade==='ALTA'\" [class.low]=\"evento.prioridade==='BAIXA'\">\n                <button class=\"event-main\" type=\"button\" (click)=\"editar.emit(evento)\" [title]=\"evento.descricao||evento.titulo\">\n                  <strong>{{ horario(evento) }}</strong><span>{{ evento.titulo }}</span>\n                </button>\n                <div class=\"event-actions\">\n                  <button type=\"button\" (click)=\"alterarStatus.emit(evento)\" [title]=\"evento.status==='PENDENTE'?'Concluir':'Reabrir'\">{{evento.status==='PENDENTE'?'\u2713':'\u21B6'}}</button>\n                  <button type=\"button\" class=\"delete-event\" (click)=\"excluir.emit(evento)\" title=\"Excluir\">\u00D7</button>\n                </div>\n              </div>\n            }\n          </div>\n          <button class=\"add-on-day\" type=\"button\" (click)=\"criarNoDia(dia)\">\uFF0B adicionar</button>\n        </article>\n      }\n    </div>\n  </div>\n</section>\n", styles: [":host{display:block}.calendar-card{overflow:hidden;border:1px solid #d8e4f2;border-radius:14px;background:#fff;box-shadow:0 8px 28px rgba(20,75,130,.08)}.calendar-toolbar{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:20px 22px;border-bottom:1px solid #e4ebf3}.calendar-kicker{color:#0d6efd;font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}.calendar-toolbar h2{margin:4px 0 0;color:#173f68;font-size:21px}.calendar-toolbar-actions,.period-navigation,.view-switch{display:flex;align-items:center;gap:8px}.view-switch{padding:3px;border-radius:9px;background:#edf4fc}.view-switch button,.calendar-button,.period-navigation button{border:0;border-radius:7px;cursor:pointer;font:inherit}.view-switch button{padding:8px 12px;color:#58718b;background:transparent}.view-switch button.active{color:#fff;background:#0d6efd}.calendar-button{padding:9px 13px;color:#0d6efd;background:#e7f1ff}.period-navigation{padding:12px 22px;border-bottom:1px solid #e4ebf3}.period-navigation button{min-width:34px;height:34px;color:#174a78;background:#edf4fc;font-weight:700}.period-navigation .today-button{padding:0 15px}.period-navigation .new-event-button{margin-left:auto;padding:0 15px;color:#fff;background:#0d6efd}.calendar-scroll{overflow-x:auto}.weekdays,.calendar-grid{display:grid;grid-template-columns:repeat(7,minmax(135px,1fr));min-width:945px}.weekdays{color:#62798f;background:#f7faff}.weekdays div{padding:10px;text-align:center;border-right:1px solid #e4ebf3;font-size:11px;font-weight:800;text-transform:uppercase}.calendar-day{position:relative;min-height:330px;padding:10px;border-top:1px solid #e4ebf3;border-right:1px solid #e4ebf3;background:#fff}.month-grid .calendar-day{min-height:145px}.calendar-day.other-month{background:#f7f9fb}.calendar-day.other-month .day-number{opacity:.42}.calendar-day.today{background:#f2f7ff;box-shadow:inset 0 3px #0d6efd}.day-number{display:grid;place-items:center;width:29px;height:29px;margin:0 0 8px auto;border:0;border-radius:50%;color:#34536f;background:transparent;cursor:pointer;font-weight:800}.today .day-number{color:#fff;background:#0d6efd}.day-events{display:grid;gap:6px}.calendar-event{overflow:hidden;border-left:3px solid #f0ad2c;border-radius:7px;background:#fff3cd;box-shadow:0 1px 4px rgba(20,75,130,.08)}.calendar-event.high{border-left-color:#dc3545;background:#f8d7da}.calendar-event.low{border-left-color:#198754;background:#d1e7dd}.calendar-event.completed{opacity:.55}.calendar-event.completed .event-main span{text-decoration:line-through}.event-main{display:block;width:100%;padding:7px 8px 5px;border:0;color:#304861;background:transparent;text-align:left;cursor:pointer}.event-main strong,.event-main span{display:block}.event-main strong{font-size:10px}.event-main span{overflow:hidden;margin-top:2px;font-size:11px;font-weight:700;text-overflow:ellipsis;white-space:nowrap}.event-actions{display:flex;justify-content:flex-end;gap:3px;padding:0 5px 5px}.event-actions button{display:grid;place-items:center;width:22px;height:20px;padding:0;border:0;border-radius:5px;color:#0d6efd;background:rgba(255,255,255,.7);cursor:pointer}.event-actions .delete-event{color:#dc3545}.add-on-day{visibility:hidden;width:100%;margin-top:8px;padding:5px;border:1px dashed #9ec5fe;border-radius:6px;color:#0d6efd;background:transparent;cursor:pointer;font-size:10px}.calendar-day:hover .add-on-day,.add-on-day:focus{visibility:visible}@media(max-width:650px){.calendar-toolbar{align-items:flex-start;flex-direction:column}.calendar-toolbar-actions{width:100%;justify-content:space-between}.calendar-toolbar h2{font-size:18px}.period-navigation{padding:10px 12px}.weekdays,.calendar-grid{grid-template-columns:repeat(7,minmax(125px,1fr));min-width:875px}.calendar-day{min-height:270px}.month-grid .calendar-day{min-height:135px}.add-on-day{visibility:visible}}\n"] }]
    }], null, { eventos: [{
            type: Input
        }], fechar: [{
            type: Output
        }], novo: [{
            type: Output
        }], editar: [{
            type: Output
        }], alterarStatus: [{
            type: Output
        }], excluir: [{
            type: Output
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AgendaCalendarioComponent, { className: "AgendaCalendarioComponent", filePath: "src/app/agenda-calendario.component.ts", lineNumber: 21 }); })();
//# sourceMappingURL=agenda-calendario.component.js.map