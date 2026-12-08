import { CommonModule } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PesagemService } from './pesagem.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@angular/common";
const _forTrack0 = ($index, $item) => $item.id;
const _forTrack1 = ($index, $item) => $item.chave;
const _forTrack2 = ($index, $item) => $item.rotulo;
function PesagemAnimaisComponent_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 2);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.mensagem);
} }
function PesagemAnimaisComponent_Conditional_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 3);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.erro);
} }
function PesagemAnimaisComponent_For_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 10);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const area_r2 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", area_r2.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", area_r2.nome, " \u2014 ", area_r2.inscricao);
} }
function PesagemAnimaisComponent_For_43_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 12);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const lote_r3 = ctx.$implicit;
    i0.ɵɵproperty("value", lote_r3.chave);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(lote_r3.nome);
} }
function PesagemAnimaisComponent_For_50_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 10);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const pasto_r4 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", pasto_r4.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(pasto_r4.nome);
} }
function PesagemAnimaisComponent_For_70_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "strong");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.formatarData(ctx));
} }
function PesagemAnimaisComponent_For_70_Conditional_19_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0, "\u2014");
} }
function PesagemAnimaisComponent_For_70_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "small");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "td")(7, "strong");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "small");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "td");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "td")(14, "strong");
    i0.ɵɵtext(15);
    i0.ɵɵpipe(16, "number");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "td");
    i0.ɵɵconditionalCreate(18, PesagemAnimaisComponent_For_70_Conditional_18_Template, 2, 1, "strong")(19, PesagemAnimaisComponent_For_70_Conditional_19_Template, 1, 0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "td")(21, "input", 20);
    i0.ɵɵtwoWayListener("ngModelChange", function PesagemAnimaisComponent_For_70_Template_input_ngModelChange_21_listener($event) { const animal_r6 = i0.ɵɵrestoreView(_r5).$implicit; const ctx_r0 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r0.pesos[animal_r6.id], $event) || (ctx_r0.pesos[animal_r6.id] = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(22, "td")(23, "button", 21);
    i0.ɵɵlistener("click", function PesagemAnimaisComponent_For_70_Template_button_click_23_listener() { const animal_r6 = i0.ɵɵrestoreView(_r5).$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.salvar(animal_r6)); });
    i0.ɵɵtext(24);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    let tmp_16_0;
    const animal_r6 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(animal_r6.brinco);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r6.nome || animal_r6.raca || "Sem nome");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(animal_r6.inscricao || "Sem inscri\u00E7\u00E3o");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r6.pastoNome || "Sem pasto");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.nomeLoteAnimal(animal_r6));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(animal_r6.peso !== null ? i0.ɵɵpipeBind2(16, 11, animal_r6.peso, "1.0-2") + " kg" : "\u2014");
    i0.ɵɵadvance(3);
    i0.ɵɵconditional((tmp_16_0 = ctx_r0.dataUltimaPesagem(animal_r6)) ? 18 : 19, tmp_16_0);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.pesos[animal_r6.id]);
    i0.ɵɵproperty("name", "peso-" + animal_r6.id);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.salvandoId === animal_r6.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.salvandoId === animal_r6.id ? "Salvando..." : "Registrar");
} }
function PesagemAnimaisComponent_ForEmpty_71_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 22);
    i0.ɵɵtext(2, "Nenhum animal ativo encontrado com estes filtros.");
    i0.ɵɵelementEnd()();
} }
function PesagemAnimaisComponent_Conditional_85_For_6_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 10);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const animal_r8 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵproperty("ngValue", animal_r8.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", animal_r8.brinco, " \u2014 ", animal_r8.nome || animal_r8.raca || "Sem nome");
} }
function PesagemAnimaisComponent_Conditional_85_For_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, PesagemAnimaisComponent_Conditional_85_For_6_Conditional_0_Template, 2, 3, "option", 10);
} if (rf & 2) {
    const animal_r8 = ctx.$implicit;
    i0.ɵɵconditional(animal_r8.id ? 0 : -1);
} }
function PesagemAnimaisComponent_Conditional_85_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Animal");
    i0.ɵɵelementStart(2, "select", 9);
    i0.ɵɵtwoWayListener("ngModelChange", function PesagemAnimaisComponent_Conditional_85_Template_select_ngModelChange_2_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r0.graficoAnimalId, $event) || (ctx_r0.graficoAnimalId = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(3, "option", 10);
    i0.ɵɵtext(4, "Selecione um animal");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(5, PesagemAnimaisComponent_Conditional_85_For_6_Template, 1, 1, null, null, _forTrack0);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.graficoAnimalId);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r0.animais);
} }
function PesagemAnimaisComponent_Conditional_86_For_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 12);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const lote_r10 = ctx.$implicit;
    i0.ɵɵproperty("value", lote_r10.chave);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(lote_r10.nome);
} }
function PesagemAnimaisComponent_Conditional_86_Template(rf, ctx) { if (rf & 1) {
    const _r9 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Lote");
    i0.ɵɵelementStart(2, "select", 9);
    i0.ɵɵtwoWayListener("ngModelChange", function PesagemAnimaisComponent_Conditional_86_Template_select_ngModelChange_2_listener($event) { i0.ɵɵrestoreView(_r9); const ctx_r0 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r0.graficoLote, $event) || (ctx_r0.graficoLote = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(3, "option", 11);
    i0.ɵɵtext(4, "Selecione um lote");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(5, PesagemAnimaisComponent_Conditional_86_For_6_Template, 2, 2, "option", 12, _forTrack1);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.graficoLote);
    i0.ɵɵadvance(3);
    i0.ɵɵrepeater(ctx_r0.lotes);
} }
function PesagemAnimaisComponent_Conditional_87_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "Varia\u00E7\u00E3o ");
    i0.ɵɵelementStart(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "number");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("negative", ctx_r0.variacaoGrafico < 0);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", ctx_r0.variacaoGrafico > 0 ? "+" : "", "", i0.ɵɵpipeBind2(4, 4, ctx_r0.variacaoGrafico, "1.0-2"), " kg");
} }
function PesagemAnimaisComponent_Conditional_87_For_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(0, "circle", 27)(1, "title");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "number");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ponto_r11 = ctx.$implicit;
    i0.ɵɵattribute("cx", ponto_r11.x)("cy", ponto_r11.y);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", ponto_r11.rotulo, ": ", i0.ɵɵpipeBind2(3, 4, ponto_r11.valor, "1.0-2"), " kg");
} }
function PesagemAnimaisComponent_Conditional_87_For_20_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementStart(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "number");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ponto_r12 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ponto_r12.rotulo);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind2(4, 2, ponto_r12.valor, "1.0-1"), " kg");
} }
function PesagemAnimaisComponent_Conditional_87_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 23)(1, "span");
    i0.ɵɵtext(2, "Primeiro peso ");
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "number");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "span");
    i0.ɵɵtext(7, "\u00DAltimo peso ");
    i0.ɵɵelementStart(8, "strong");
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "number");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(11, PesagemAnimaisComponent_Conditional_87_Conditional_11_Template, 5, 7, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "div", 24);
    i0.ɵɵnamespaceSVG();
    i0.ɵɵelementStart(13, "svg", 25);
    i0.ɵɵelement(14, "line", 26)(15, "polyline");
    i0.ɵɵrepeaterCreate(16, PesagemAnimaisComponent_Conditional_87_For_17_Template, 4, 7, ":svg:circle", 27, _forTrack2);
    i0.ɵɵelementEnd();
    i0.ɵɵnamespaceHTML();
    i0.ɵɵelementStart(18, "div", 28);
    i0.ɵɵrepeaterCreate(19, PesagemAnimaisComponent_Conditional_87_For_20_Template, 5, 5, "span", null, _forTrack2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind2(5, 4, ctx_r0.pontosGrafico[0].valor, "1.0-2"), " kg");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind2(10, 7, ctx_r0.pontosGrafico.at(-1).valor, "1.0-2"), " kg");
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.variacaoGrafico !== null ? 11 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵattribute("points", ctx_r0.linhaGrafico);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r0.pontosGrafico);
    i0.ɵɵadvance(3);
    i0.ɵɵrepeater(ctx_r0.pontosGrafico);
} }
function PesagemAnimaisComponent_Conditional_88_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 18);
    i0.ɵɵtext(1, "Selecione uma op\u00E7\u00E3o com pesagens registradas para visualizar o gr\u00E1fico.");
    i0.ɵɵelementEnd();
} }
function PesagemAnimaisComponent_For_113_Template(rf, ctx) { if (rf & 1) {
    const _r13 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "td")(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "small");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "td");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "td")(11, "strong");
    i0.ɵɵtext(12);
    i0.ɵɵpipe(13, "number");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "td")(15, "button", 29);
    i0.ɵɵlistener("click", function PesagemAnimaisComponent_For_113_Template_button_click_15_listener() { const pesagem_r14 = i0.ɵɵrestoreView(_r13).$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.excluirPesagem(pesagem_r14)); });
    i0.ɵɵtext(16, "Excluir");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const pesagem_r14 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.formatarData(pesagem_r14.dataPesagem));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(pesagem_r14.brinco);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(pesagem_r14.animalNome || "Sem nome");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(pesagem_r14.inscricao || "\u2014");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind2(13, 5, pesagem_r14.peso, "1.0-2"), " kg");
} }
function PesagemAnimaisComponent_ForEmpty_114_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 30);
    i0.ɵɵtext(2, "Nenhuma pesagem registrada para esta sele\u00E7\u00E3o.");
    i0.ɵɵelementEnd()();
} }
export class PesagemAnimaisComponent {
    animais = [];
    areas = [];
    service = inject(PesagemService);
    filtroBrinco = '';
    filtroAreaId = null;
    filtroLote = '';
    filtroPastoId = null;
    dataPesagem = this.dataHoje();
    pesos = {};
    pesagens = [];
    salvandoId = null;
    mensagem = '';
    erro = '';
    modoGrafico = 'ANIMAL';
    graficoAnimalId = null;
    graficoLote = '';
    ngOnChanges() {
        if (!this.pesagens.length)
            this.carregar();
    }
    get lotes() {
        const mapa = new Map();
        for (const animal of this.animais.filter(a => a.status === 'ATIVO')) {
            const chave = this.loteDoAnimal(animal);
            if (chave)
                mapa.set(chave, animal.numeroNotaFiscal ? `NF ${animal.numeroNotaFiscal}` : `Lote ${chave}`);
        }
        return [...mapa].map(([chave, nome]) => ({ chave, nome })).sort((a, b) => a.nome.localeCompare(b.nome));
    }
    get pastos() {
        const mapa = new Map();
        for (const animal of this.animais.filter(a => a.status === 'ATIVO' && a.pastoId && a.pastoNome)) {
            mapa.set(animal.pastoId, animal.pastoNome);
        }
        return [...mapa].map(([id, nome]) => ({ id, nome })).sort((a, b) => a.nome.localeCompare(b.nome));
    }
    get animaisFiltrados() {
        const termo = this.filtroBrinco.trim().toLowerCase();
        return this.animais.filter(animal => animal.id && animal.status === 'ATIVO'
            && (!termo || animal.brinco.toLowerCase().includes(termo))
            && (!this.filtroAreaId || animal.areaId === this.filtroAreaId)
            && (!this.filtroLote || this.loteDoAnimal(animal) === this.filtroLote)
            && (!this.filtroPastoId || animal.pastoId === this.filtroPastoId));
    }
    get pesagensFiltradas() {
        const ids = new Set(this.animaisFiltrados.map(a => a.id));
        return this.pesagens.filter(p => ids.has(p.animalId));
    }
    get pontosGrafico() {
        let valores = [];
        if (this.modoGrafico === 'ANIMAL' && this.graficoAnimalId) {
            valores = this.pesagens.filter(p => p.animalId === this.graficoAnimalId).map(p => ({ data: p.dataPesagem, peso: p.peso }));
        }
        else if (this.modoGrafico === 'LOTE' && this.graficoLote) {
            const ids = new Set(this.animais.filter(a => this.loteDoAnimal(a) === this.graficoLote).map(a => a.id));
            const porData = new Map();
            for (const p of this.pesagens.filter(item => ids.has(item.animalId)))
                porData.set(p.dataPesagem, [...(porData.get(p.dataPesagem) ?? []), p.peso]);
            valores = [...porData].map(([data, pesos]) => ({ data, peso: pesos.reduce((s, p) => s + p, 0) / pesos.length }));
        }
        valores.sort((a, b) => a.data.localeCompare(b.data));
        if (!valores.length)
            return [];
        const minimo = Math.min(...valores.map(v => v.peso));
        const maximo = Math.max(...valores.map(v => v.peso));
        const amplitude = Math.max(maximo - minimo, 1);
        return valores.map((v, i) => ({
            rotulo: this.formatarData(v.data), valor: v.peso,
            x: valores.length === 1 ? 50 : 8 + (i / (valores.length - 1)) * 84,
            y: 82 - ((v.peso - minimo) / amplitude) * 64
        }));
    }
    get linhaGrafico() { return this.pontosGrafico.map(p => `${p.x},${p.y}`).join(' '); }
    get variacaoGrafico() {
        const pontos = this.pontosGrafico;
        return pontos.length > 1 ? pontos.at(-1).valor - pontos[0].valor : null;
    }
    carregar() {
        this.service.listar().subscribe({ next: d => this.pesagens = d, error: () => this.erro = 'Não foi possível carregar o histórico de pesagens.' });
    }
    salvar(animal) {
        const peso = animal.id ? Number(this.pesos[animal.id]) : 0;
        if (!animal.id || !this.dataPesagem || !Number.isFinite(peso) || peso <= 0) {
            this.erro = 'Informe a data e um peso maior que zero.';
            return;
        }
        this.erro = '';
        this.mensagem = '';
        this.salvandoId = animal.id;
        this.service.criar(animal.id, this.dataPesagem, peso).subscribe({
            next: () => { this.pesos[animal.id] = null; this.salvandoId = null; this.mensagem = `Pesagem do brinco ${animal.brinco} registrada.`; animal.peso = peso; this.carregar(); },
            error: (e) => { this.salvandoId = null; this.erro = e.error?.mensagem || 'Não foi possível registrar a pesagem.'; }
        });
    }
    excluirPesagem(pesagem) {
        if (!confirm(`Excluir a pesagem de ${this.formatarData(pesagem.dataPesagem)} do brinco ${pesagem.brinco}?`))
            return;
        this.service.excluir(pesagem.id).subscribe({ next: () => { this.mensagem = 'Pesagem excluída.'; this.carregar(); }, error: () => this.erro = 'Não foi possível excluir a pesagem.' });
    }
    loteDoAnimal(animal) {
        if (animal.numeroNotaFiscal)
            return `nf:${animal.numeroNotaFiscal}`;
        const partes = animal.brinco.match(/^(.+)-\d+$/);
        return partes ? `prefixo:${partes[1]}` : '';
    }
    nomeLoteAnimal(animal) {
        if (animal.numeroNotaFiscal)
            return `NF ${animal.numeroNotaFiscal}`;
        const chave = this.loteDoAnimal(animal);
        return chave.startsWith('prefixo:') ? `Lote ${chave.slice(8)}` : 'Individual';
    }
    dataUltimaPesagem(animal) {
        if (!animal.id)
            return null;
        const datas = this.pesagens.filter(p => p.animalId === animal.id).map(p => p.dataPesagem).sort((a, b) => b.localeCompare(a));
        return datas[0] ?? null;
    }
    formatarData(data) { const [a, m, d] = data.slice(0, 10).split('-'); return `${d}/${m}/${a}`; }
    dataHoje() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
    static ɵfac = function PesagemAnimaisComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || PesagemAnimaisComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: PesagemAnimaisComponent, selectors: [["app-pesagem-animais"]], inputs: { animais: "animais", areas: "areas" }, features: [i0.ɵɵNgOnChangesFeature], decls: 115, vars: 19, consts: [[1, "weighing-page"], [1, "weighing-hero"], [1, "weighing-alert", "success"], [1, "weighing-alert", "error"], [1, "weighing-card", "filters-card"], [1, "card-heading"], ["type", "date", 3, "ngModelChange", "ngModel"], [1, "weighing-filters", 2, "grid-template-columns", "repeat(4,minmax(0,1fr))"], ["placeholder", "Digite o n\u00FAmero do brinco", 3, "ngModelChange", "ngModel"], [3, "ngModelChange", "ngModel"], [3, "ngValue"], ["value", ""], [3, "value"], [1, "weighing-table-wrap"], [1, "weighing-card", "chart-card"], [1, "chart-mode"], ["type", "button", 3, "click"], [1, "chart-selector"], [1, "chart-empty"], [1, "weighing-card", "history-card"], ["type", "number", "min", "0.01", "step", "0.01", "placeholder", "0,00", 1, "weight-input", 3, "ngModelChange", "ngModel", "name"], ["type", "button", 1, "save-weight", 3, "click", "disabled"], ["colspan", "7", 1, "empty-row"], [1, "chart-summary"], [1, "weight-chart"], ["viewBox", "0 0 100 100", "preserveAspectRatio", "none", "aria-label", "Gr\u00E1fico de evolu\u00E7\u00E3o do peso"], ["x1", "8", "y1", "82", "x2", "94", "y2", "82"], ["r", "1.7"], [1, "chart-labels"], ["type", "button", 1, "delete-weight", 3, "click"], ["colspan", "5", 1, "empty-row"]], template: function PesagemAnimaisComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "div", 1)(2, "div")(3, "span");
            i0.ɵɵtext(4, "Controle zoot\u00E9cnico");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "h2");
            i0.ɵɵtext(6, "Pesagem de Animais");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "p");
            i0.ɵɵtext(8, "Registre pesagens e acompanhe a evolu\u00E7\u00E3o do rebanho.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(9, "div")(10, "strong");
            i0.ɵɵtext(11);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "small");
            i0.ɵɵtext(13, "animais selecionados");
            i0.ɵɵelementEnd()()();
            i0.ɵɵconditionalCreate(14, PesagemAnimaisComponent_Conditional_14_Template, 2, 1, "div", 2);
            i0.ɵɵconditionalCreate(15, PesagemAnimaisComponent_Conditional_15_Template, 2, 1, "div", 3);
            i0.ɵɵelementStart(16, "section", 4)(17, "div", 5)(18, "div")(19, "h3");
            i0.ɵɵtext(20, "Animais para pesagem");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "p");
            i0.ɵɵtext(22, "Use um ou mais filtros para localizar os animais.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(23, "label");
            i0.ɵɵtext(24, "Data da pesagem *");
            i0.ɵɵelementStart(25, "input", 6);
            i0.ɵɵtwoWayListener("ngModelChange", function PesagemAnimaisComponent_Template_input_ngModelChange_25_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.dataPesagem, $event) || (ctx.dataPesagem = $event); return $event; });
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(26, "div", 7)(27, "label");
            i0.ɵɵtext(28, "Brinco");
            i0.ɵɵelementStart(29, "input", 8);
            i0.ɵɵtwoWayListener("ngModelChange", function PesagemAnimaisComponent_Template_input_ngModelChange_29_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.filtroBrinco, $event) || (ctx.filtroBrinco = $event); return $event; });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(30, "label");
            i0.ɵɵtext(31, "Inscri\u00E7\u00E3o");
            i0.ɵɵelementStart(32, "select", 9);
            i0.ɵɵtwoWayListener("ngModelChange", function PesagemAnimaisComponent_Template_select_ngModelChange_32_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.filtroAreaId, $event) || (ctx.filtroAreaId = $event); return $event; });
            i0.ɵɵelementStart(33, "option", 10);
            i0.ɵɵtext(34, "Todas as inscri\u00E7\u00F5es");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(35, PesagemAnimaisComponent_For_36_Template, 2, 3, "option", 10, _forTrack0);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(37, "label");
            i0.ɵɵtext(38, "Lote");
            i0.ɵɵelementStart(39, "select", 9);
            i0.ɵɵtwoWayListener("ngModelChange", function PesagemAnimaisComponent_Template_select_ngModelChange_39_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.filtroLote, $event) || (ctx.filtroLote = $event); return $event; });
            i0.ɵɵelementStart(40, "option", 11);
            i0.ɵɵtext(41, "Todos os lotes");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(42, PesagemAnimaisComponent_For_43_Template, 2, 2, "option", 12, _forTrack1);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(44, "label");
            i0.ɵɵtext(45, "Pasto");
            i0.ɵɵelementStart(46, "select", 9);
            i0.ɵɵtwoWayListener("ngModelChange", function PesagemAnimaisComponent_Template_select_ngModelChange_46_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.filtroPastoId, $event) || (ctx.filtroPastoId = $event); return $event; });
            i0.ɵɵelementStart(47, "option", 10);
            i0.ɵɵtext(48, "Todos os pastos");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(49, PesagemAnimaisComponent_For_50_Template, 2, 2, "option", 10, _forTrack0);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(51, "div", 13)(52, "table")(53, "thead")(54, "tr")(55, "th");
            i0.ɵɵtext(56, "Animal");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(57, "th");
            i0.ɵɵtext(58, "Inscri\u00E7\u00E3o / Pasto");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(59, "th");
            i0.ɵɵtext(60, "Lote");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(61, "th");
            i0.ɵɵtext(62, "\u00DAltimo peso");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(63, "th");
            i0.ɵɵtext(64, "Data da \u00FAltima pesagem");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(65, "th");
            i0.ɵɵtext(66, "Novo peso (kg)");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(67, "th");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(68, "tbody");
            i0.ɵɵrepeaterCreate(69, PesagemAnimaisComponent_For_70_Template, 25, 14, "tr", null, _forTrack0, false, PesagemAnimaisComponent_ForEmpty_71_Template, 3, 0, "tr");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(72, "section", 14)(73, "div", 5)(74, "div")(75, "h3");
            i0.ɵɵtext(76, "Evolu\u00E7\u00E3o de peso");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(77, "p");
            i0.ɵɵtext(78, "Consulte um animal ou a m\u00E9dia dos animais de um lote.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(79, "div", 15)(80, "button", 16);
            i0.ɵɵlistener("click", function PesagemAnimaisComponent_Template_button_click_80_listener() { return ctx.modoGrafico = "ANIMAL"; });
            i0.ɵɵtext(81, "Por animal");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(82, "button", 16);
            i0.ɵɵlistener("click", function PesagemAnimaisComponent_Template_button_click_82_listener() { return ctx.modoGrafico = "LOTE"; });
            i0.ɵɵtext(83, "M\u00E9dia do lote");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(84, "div", 17);
            i0.ɵɵconditionalCreate(85, PesagemAnimaisComponent_Conditional_85_Template, 7, 2, "label")(86, PesagemAnimaisComponent_Conditional_86_Template, 7, 1, "label");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(87, PesagemAnimaisComponent_Conditional_87_Template, 21, 10)(88, PesagemAnimaisComponent_Conditional_88_Template, 2, 0, "div", 18);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(89, "section", 19)(90, "div", 5)(91, "div")(92, "h3");
            i0.ɵɵtext(93, "Hist\u00F3rico de pesagens");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(94, "p");
            i0.ɵɵtext(95, "Registros dos animais apresentados nos filtros acima.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(96, "strong");
            i0.ɵɵtext(97);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(98, "div", 13)(99, "table")(100, "thead")(101, "tr")(102, "th");
            i0.ɵɵtext(103, "Data");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(104, "th");
            i0.ɵɵtext(105, "Animal");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(106, "th");
            i0.ɵɵtext(107, "Inscri\u00E7\u00E3o");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(108, "th");
            i0.ɵɵtext(109, "Peso");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(110, "th");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(111, "tbody");
            i0.ɵɵrepeaterCreate(112, PesagemAnimaisComponent_For_113_Template, 17, 8, "tr", null, _forTrack0, false, PesagemAnimaisComponent_ForEmpty_114_Template, 3, 0, "tr");
            i0.ɵɵelementEnd()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(11);
            i0.ɵɵtextInterpolate(ctx.animaisFiltrados.length);
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.mensagem ? 14 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.erro ? 15 : -1);
            i0.ɵɵadvance(10);
            i0.ɵɵtwoWayProperty("ngModel", ctx.dataPesagem);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filtroBrinco);
            i0.ɵɵadvance(3);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filtroAreaId);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngValue", null);
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.areas);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filtroLote);
            i0.ɵɵadvance(3);
            i0.ɵɵrepeater(ctx.lotes);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filtroPastoId);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngValue", null);
            i0.ɵɵadvance(2);
            i0.ɵɵrepeater(ctx.pastos);
            i0.ɵɵadvance(20);
            i0.ɵɵrepeater(ctx.animaisFiltrados);
            i0.ɵɵadvance(11);
            i0.ɵɵclassProp("active", ctx.modoGrafico === "ANIMAL");
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("active", ctx.modoGrafico === "LOTE");
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.modoGrafico === "ANIMAL" ? 85 : 86);
            i0.ɵɵadvance(2);
            i0.ɵɵconditional(ctx.pontosGrafico.length ? 87 : 88);
            i0.ɵɵadvance(10);
            i0.ɵɵtextInterpolate1("", ctx.pesagensFiltradas.length, " registro(s)");
            i0.ɵɵadvance(15);
            i0.ɵɵrepeater(ctx.pesagensFiltradas);
        } }, dependencies: [CommonModule, FormsModule, i1.NgSelectOption, i1.ɵNgSelectMultipleOption, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.MinValidator, i1.NgModel, i2.DecimalPipe], styles: ["[_nghost-%COMP%]{display:block}.weighing-page[_ngcontent-%COMP%]{display:grid;gap:22px}.weighing-hero[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;padding:27px 30px;border-radius:16px;color:#fff;background:linear-gradient(125deg,#1c6542,#35a267);box-shadow:0 12px 30px rgba(28,101,66,.2)}.weighing-hero[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:10px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;opacity:.78}.weighing-hero[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:5px 0;font-size:29px}.weighing-hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;opacity:.85}.weighing-hero[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:last-child{min-width:130px;padding:15px;text-align:center;border:1px solid rgba(255,255,255,.3);border-radius:12px;background:rgba(255,255,255,.12)}.weighing-hero[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .weighing-hero[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block}.weighing-hero[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font-size:27px}.weighing-alert[_ngcontent-%COMP%]{padding:13px 16px;border-radius:9px}.weighing-alert.success[_ngcontent-%COMP%]{color:#146c43;background:#d1e7dd}.weighing-alert.error[_ngcontent-%COMP%]{color:#842029;background:#f8d7da}.weighing-card[_ngcontent-%COMP%]{overflow:hidden;border:1px solid #d9e6dd;border-radius:14px;background:#fff;box-shadow:0 7px 24px rgba(31,88,57,.07)}.card-heading[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:20px 24px;border-bottom:1px solid #e3ebe5}.card-heading[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;color:#204e36}.card-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:4px 0 0;color:#75827a;font-size:12px}.card-heading[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .weighing-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .chart-selector[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{color:#415148;font-size:11px;font-weight:700}.card-heading[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .weighing-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .weighing-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .chart-selector[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{display:block;min-width:190px;margin-top:6px;padding:9px 11px;border:1px solid #cbd8ce;border-radius:8px;background:#fff}.weighing-filters[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:15px;padding:18px 24px;background:#f7faf8}.weighing-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .weighing-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{width:100%}.weighing-table-wrap[_ngcontent-%COMP%]{overflow-x:auto}.weighing-table-wrap[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]{width:100%;border-collapse:collapse}.weighing-table-wrap[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{padding:11px 16px;color:#78837c;background:#fbfcfb;text-align:left;font-size:10px;text-transform:uppercase}.weighing-table-wrap[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{padding:13px 16px;border-top:1px solid #e7ece8;font-size:13px}.weighing-table-wrap[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .weighing-table-wrap[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block}.weighing-table-wrap[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{margin-top:3px;color:#7b8780}.weight-input[_ngcontent-%COMP%]{width:110px;padding:8px;border:1px solid #cbd8ce;border-radius:7px}.save-weight[_ngcontent-%COMP%]{padding:8px 12px;border:0;border-radius:7px;color:#fff;background:#237a4b;cursor:pointer;font-weight:700}.save-weight[_ngcontent-%COMP%]:disabled{opacity:.55}.empty-row[_ngcontent-%COMP%], .chart-empty[_ngcontent-%COMP%]{padding:35px!important;text-align:center;color:#76827a}.chart-mode[_ngcontent-%COMP%]{display:flex;padding:3px;border-radius:9px;background:#edf5f0}.chart-mode[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{padding:8px 11px;border:0;border-radius:7px;color:#52705f;background:transparent;cursor:pointer}.chart-mode[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%]{color:#fff;background:#237a4b}.chart-selector[_ngcontent-%COMP%]{padding:17px 24px}.chart-selector[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{min-width:310px}.chart-summary[_ngcontent-%COMP%]{display:flex;gap:12px;padding:0 24px 15px}.chart-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{padding:10px 13px;border-radius:8px;color:#64766a;background:#f1f7f3;font-size:10px}.chart-summary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block;margin-top:3px;color:#216640;font-size:14px}.chart-summary[_ngcontent-%COMP%]   strong.negative[_ngcontent-%COMP%]{color:#b43d35}.weight-chart[_ngcontent-%COMP%]{padding:5px 24px 23px}.weight-chart[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{width:100%;height:260px;overflow:visible;background:linear-gradient(#fff,#f7fbf8)}.weight-chart[_ngcontent-%COMP%]   line[_ngcontent-%COMP%]{stroke:#cad8ce;stroke-width:.4}.weight-chart[_ngcontent-%COMP%]   polyline[_ngcontent-%COMP%]{fill:none;stroke:#238654;stroke-width:1.3;vector-effect:non-scaling-stroke}.weight-chart[_ngcontent-%COMP%]   circle[_ngcontent-%COMP%]{fill:#fff;stroke:#238654;stroke-width:.8;vector-effect:non-scaling-stroke}.chart-labels[_ngcontent-%COMP%]{display:flex;justify-content:space-between;gap:10px;margin-top:8px;color:#75827a;font-size:9px}.chart-labels[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{text-align:center}.chart-labels[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block;color:#315d43}.history-card[_ngcontent-%COMP%] > .card-heading[_ngcontent-%COMP%] > strong[_ngcontent-%COMP%]{color:#237a4b}.delete-weight[_ngcontent-%COMP%]{padding:5px 8px;border:1px solid #efb5b5;border-radius:6px;color:#b43d35;background:#fff;cursor:pointer}@media(max-width:750px){.weighing-hero[_ngcontent-%COMP%], .card-heading[_ngcontent-%COMP%]{align-items:flex-start;flex-direction:column}.weighing-hero[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:last-child{width:100%}.weighing-filters[_ngcontent-%COMP%]{grid-template-columns:1fr}.card-heading[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .card-heading[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .chart-selector[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{width:100%;min-width:0}.chart-mode[_ngcontent-%COMP%]{width:100%}.chart-mode[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:1}.chart-summary[_ngcontent-%COMP%]{flex-wrap:wrap}.chart-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{flex:1}.weight-chart[_ngcontent-%COMP%]{min-width:680px}.chart-card[_ngcontent-%COMP%]{overflow-x:auto}}", ".weighing-filters[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n}\n\n.weighing-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], \n.weighing-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], \n.weighing-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  min-width: 0;\n}\n\n@media (max-width: 750px) {\n  .weighing-filters[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(PesagemAnimaisComponent, [{
        type: Component,
        args: [{ selector: 'app-pesagem-animais', standalone: true, imports: [CommonModule, FormsModule], template: "<section class=\"weighing-page\">\n  <div class=\"weighing-hero\"><div><span>Controle zoot\u00E9cnico</span><h2>Pesagem de Animais</h2><p>Registre pesagens e acompanhe a evolu\u00E7\u00E3o do rebanho.</p></div><div><strong>{{animaisFiltrados.length}}</strong><small>animais selecionados</small></div></div>\n  @if(mensagem){<div class=\"weighing-alert success\">{{mensagem}}</div>}@if(erro){<div class=\"weighing-alert error\">{{erro}}</div>}\n\n  <section class=\"weighing-card filters-card\">\n    <div class=\"card-heading\"><div><h3>Animais para pesagem</h3><p>Use um ou mais filtros para localizar os animais.</p></div><label>Data da pesagem *<input type=\"date\" [(ngModel)]=\"dataPesagem\"></label></div>\n    <div class=\"weighing-filters\" style=\"grid-template-columns:repeat(4,minmax(0,1fr))\">\n      <label>Brinco<input [(ngModel)]=\"filtroBrinco\" placeholder=\"Digite o n\u00FAmero do brinco\"></label>\n      <label>Inscri\u00E7\u00E3o<select [(ngModel)]=\"filtroAreaId\"><option [ngValue]=\"null\">Todas as inscri\u00E7\u00F5es</option>@for(area of areas;track area.id){<option [ngValue]=\"area.id\">{{area.nome}} \u2014 {{area.inscricao}}</option>}</select></label>\n      <label>Lote<select [(ngModel)]=\"filtroLote\"><option value=\"\">Todos os lotes</option>@for(lote of lotes;track lote.chave){<option [value]=\"lote.chave\">{{lote.nome}}</option>}</select></label>\n      <label>Pasto<select [(ngModel)]=\"filtroPastoId\"><option [ngValue]=\"null\">Todos os pastos</option>@for(pasto of pastos;track pasto.id){<option [ngValue]=\"pasto.id\">{{pasto.nome}}</option>}</select></label>\n    </div>\n    <div class=\"weighing-table-wrap\"><table><thead><tr><th>Animal</th><th>Inscri\u00E7\u00E3o / Pasto</th><th>Lote</th><th>\u00DAltimo peso</th><th>Data da \u00FAltima pesagem</th><th>Novo peso (kg)</th><th></th></tr></thead><tbody>\n      @for(animal of animaisFiltrados;track animal.id){<tr><td><strong>{{animal.brinco}}</strong><small>{{animal.nome||animal.raca||'Sem nome'}}</small></td><td><strong>{{animal.inscricao||'Sem inscri\u00E7\u00E3o'}}</strong><small>{{animal.pastoNome||'Sem pasto'}}</small></td><td>{{nomeLoteAnimal(animal)}}</td><td><strong>{{animal.peso!==null?(animal.peso|number:'1.0-2')+' kg':'\u2014'}}</strong></td><td>@if(dataUltimaPesagem(animal);as data){<strong>{{formatarData(data)}}</strong>}@else{\u2014}</td><td><input class=\"weight-input\" type=\"number\" min=\"0.01\" step=\"0.01\" [(ngModel)]=\"pesos[animal.id!]\" [name]=\"'peso-'+animal.id\" placeholder=\"0,00\"></td><td><button class=\"save-weight\" type=\"button\" (click)=\"salvar(animal)\" [disabled]=\"salvandoId===animal.id\">{{salvandoId===animal.id?'Salvando...':'Registrar'}}</button></td></tr>}\n      @empty{<tr><td colspan=\"7\" class=\"empty-row\">Nenhum animal ativo encontrado com estes filtros.</td></tr>}\n    </tbody></table></div>\n  </section>\n\n  <section class=\"weighing-card chart-card\">\n    <div class=\"card-heading\"><div><h3>Evolu\u00E7\u00E3o de peso</h3><p>Consulte um animal ou a m\u00E9dia dos animais de um lote.</p></div><div class=\"chart-mode\"><button type=\"button\" [class.active]=\"modoGrafico==='ANIMAL'\" (click)=\"modoGrafico='ANIMAL'\">Por animal</button><button type=\"button\" [class.active]=\"modoGrafico==='LOTE'\" (click)=\"modoGrafico='LOTE'\">M\u00E9dia do lote</button></div></div>\n    <div class=\"chart-selector\">@if(modoGrafico==='ANIMAL'){<label>Animal<select [(ngModel)]=\"graficoAnimalId\"><option [ngValue]=\"null\">Selecione um animal</option>@for(animal of animais;track animal.id){@if(animal.id){<option [ngValue]=\"animal.id\">{{animal.brinco}} \u2014 {{animal.nome||animal.raca||'Sem nome'}}</option>}}</select></label>}@else{<label>Lote<select [(ngModel)]=\"graficoLote\"><option value=\"\">Selecione um lote</option>@for(lote of lotes;track lote.chave){<option [value]=\"lote.chave\">{{lote.nome}}</option>}</select></label>}</div>\n    @if(pontosGrafico.length){<div class=\"chart-summary\"><span>Primeiro peso <strong>{{pontosGrafico[0].valor|number:'1.0-2'}} kg</strong></span><span>\u00DAltimo peso <strong>{{pontosGrafico.at(-1)!.valor|number:'1.0-2'}} kg</strong></span>@if(variacaoGrafico!==null){<span>Varia\u00E7\u00E3o <strong [class.negative]=\"variacaoGrafico!<0\">{{variacaoGrafico!>0?'+':''}}{{variacaoGrafico|number:'1.0-2'}} kg</strong></span>}</div><div class=\"weight-chart\"><svg viewBox=\"0 0 100 100\" preserveAspectRatio=\"none\" aria-label=\"Gr\u00E1fico de evolu\u00E7\u00E3o do peso\"><line x1=\"8\" y1=\"82\" x2=\"94\" y2=\"82\"/><polyline [attr.points]=\"linhaGrafico\"/>@for(ponto of pontosGrafico;track ponto.rotulo){<circle [attr.cx]=\"ponto.x\" [attr.cy]=\"ponto.y\" r=\"1.7\"><title>{{ponto.rotulo}}: {{ponto.valor|number:'1.0-2'}} kg</title></circle>}</svg><div class=\"chart-labels\">@for(ponto of pontosGrafico;track ponto.rotulo){<span>{{ponto.rotulo}}<strong>{{ponto.valor|number:'1.0-1'}} kg</strong></span>}</div></div>}@else{<div class=\"chart-empty\">Selecione uma op\u00E7\u00E3o com pesagens registradas para visualizar o gr\u00E1fico.</div>}\n  </section>\n\n  <section class=\"weighing-card history-card\"><div class=\"card-heading\"><div><h3>Hist\u00F3rico de pesagens</h3><p>Registros dos animais apresentados nos filtros acima.</p></div><strong>{{pesagensFiltradas.length}} registro(s)</strong></div><div class=\"weighing-table-wrap\"><table><thead><tr><th>Data</th><th>Animal</th><th>Inscri\u00E7\u00E3o</th><th>Peso</th><th></th></tr></thead><tbody>@for(pesagem of pesagensFiltradas;track pesagem.id){<tr><td>{{formatarData(pesagem.dataPesagem)}}</td><td><strong>{{pesagem.brinco}}</strong><small>{{pesagem.animalNome||'Sem nome'}}</small></td><td>{{pesagem.inscricao||'\u2014'}}</td><td><strong>{{pesagem.peso|number:'1.0-2'}} kg</strong></td><td><button class=\"delete-weight\" type=\"button\" (click)=\"excluirPesagem(pesagem)\">Excluir</button></td></tr>}@empty{<tr><td colspan=\"5\" class=\"empty-row\">Nenhuma pesagem registrada para esta sele\u00E7\u00E3o.</td></tr>}</tbody></table></div></section>\n</section>\n", styles: [":host{display:block}.weighing-page{display:grid;gap:22px}.weighing-hero{display:flex;align-items:center;justify-content:space-between;padding:27px 30px;border-radius:16px;color:#fff;background:linear-gradient(125deg,#1c6542,#35a267);box-shadow:0 12px 30px rgba(28,101,66,.2)}.weighing-hero span{font-size:10px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;opacity:.78}.weighing-hero h2{margin:5px 0;font-size:29px}.weighing-hero p{margin:0;opacity:.85}.weighing-hero>div:last-child{min-width:130px;padding:15px;text-align:center;border:1px solid rgba(255,255,255,.3);border-radius:12px;background:rgba(255,255,255,.12)}.weighing-hero strong,.weighing-hero small{display:block}.weighing-hero strong{font-size:27px}.weighing-alert{padding:13px 16px;border-radius:9px}.weighing-alert.success{color:#146c43;background:#d1e7dd}.weighing-alert.error{color:#842029;background:#f8d7da}.weighing-card{overflow:hidden;border:1px solid #d9e6dd;border-radius:14px;background:#fff;box-shadow:0 7px 24px rgba(31,88,57,.07)}.card-heading{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:20px 24px;border-bottom:1px solid #e3ebe5}.card-heading h3{margin:0;color:#204e36}.card-heading p{margin:4px 0 0;color:#75827a;font-size:12px}.card-heading label,.weighing-filters label,.chart-selector label{color:#415148;font-size:11px;font-weight:700}.card-heading input,.weighing-filters input,.weighing-filters select,.chart-selector select{display:block;min-width:190px;margin-top:6px;padding:9px 11px;border:1px solid #cbd8ce;border-radius:8px;background:#fff}.weighing-filters{display:grid;grid-template-columns:repeat(3,1fr);gap:15px;padding:18px 24px;background:#f7faf8}.weighing-filters input,.weighing-filters select{width:100%}.weighing-table-wrap{overflow-x:auto}.weighing-table-wrap table{width:100%;border-collapse:collapse}.weighing-table-wrap th{padding:11px 16px;color:#78837c;background:#fbfcfb;text-align:left;font-size:10px;text-transform:uppercase}.weighing-table-wrap td{padding:13px 16px;border-top:1px solid #e7ece8;font-size:13px}.weighing-table-wrap td strong,.weighing-table-wrap td small{display:block}.weighing-table-wrap td small{margin-top:3px;color:#7b8780}.weight-input{width:110px;padding:8px;border:1px solid #cbd8ce;border-radius:7px}.save-weight{padding:8px 12px;border:0;border-radius:7px;color:#fff;background:#237a4b;cursor:pointer;font-weight:700}.save-weight:disabled{opacity:.55}.empty-row,.chart-empty{padding:35px!important;text-align:center;color:#76827a}.chart-mode{display:flex;padding:3px;border-radius:9px;background:#edf5f0}.chart-mode button{padding:8px 11px;border:0;border-radius:7px;color:#52705f;background:transparent;cursor:pointer}.chart-mode button.active{color:#fff;background:#237a4b}.chart-selector{padding:17px 24px}.chart-selector select{min-width:310px}.chart-summary{display:flex;gap:12px;padding:0 24px 15px}.chart-summary span{padding:10px 13px;border-radius:8px;color:#64766a;background:#f1f7f3;font-size:10px}.chart-summary strong{display:block;margin-top:3px;color:#216640;font-size:14px}.chart-summary strong.negative{color:#b43d35}.weight-chart{padding:5px 24px 23px}.weight-chart svg{width:100%;height:260px;overflow:visible;background:linear-gradient(#fff,#f7fbf8)}.weight-chart line{stroke:#cad8ce;stroke-width:.4}.weight-chart polyline{fill:none;stroke:#238654;stroke-width:1.3;vector-effect:non-scaling-stroke}.weight-chart circle{fill:#fff;stroke:#238654;stroke-width:.8;vector-effect:non-scaling-stroke}.chart-labels{display:flex;justify-content:space-between;gap:10px;margin-top:8px;color:#75827a;font-size:9px}.chart-labels span{text-align:center}.chart-labels strong{display:block;color:#315d43}.history-card>.card-heading>strong{color:#237a4b}.delete-weight{padding:5px 8px;border:1px solid #efb5b5;border-radius:6px;color:#b43d35;background:#fff;cursor:pointer}@media(max-width:750px){.weighing-hero,.card-heading{align-items:flex-start;flex-direction:column}.weighing-hero>div:last-child{width:100%}.weighing-filters{grid-template-columns:1fr}.card-heading label,.card-heading input,.chart-selector select{width:100%;min-width:0}.chart-mode{width:100%}.chart-mode button{flex:1}.chart-summary{flex-wrap:wrap}.chart-summary span{flex:1}.weight-chart{min-width:680px}.chart-card{overflow-x:auto}}\n", ".weighing-filters {\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n}\n\n.weighing-filters label,\n.weighing-filters input,\n.weighing-filters select {\n  min-width: 0;\n}\n\n@media (max-width: 750px) {\n  .weighing-filters {\n    grid-template-columns: 1fr;\n  }\n}\n"] }]
    }], null, { animais: [{
            type: Input
        }], areas: [{
            type: Input
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(PesagemAnimaisComponent, { className: "PesagemAnimaisComponent", filePath: "src/app/pesagem-animais.component.ts", lineNumber: 18 }); })();
//# sourceMappingURL=pesagem-animais.component.js.map