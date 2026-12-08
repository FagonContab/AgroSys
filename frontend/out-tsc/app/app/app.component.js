import { CommonModule } from '@angular/common';
import { Component, HostListener, inject } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AnimalService } from './animal.service';
import { AgendaService } from './agenda.service';
import { AgendaCalendarioComponent } from './agenda-calendario.component';
import { PesagemAnimaisComponent } from './pesagem-animais.component';
import { LocalizacaoService } from './localizacao.service';
import { RelatorioService } from './relatorio.service';
import { FinanceiroService } from './financeiro.service';
import { createWorker } from 'tesseract.js';
import * as pdfjsLib from 'pdfjs-dist';
import { VendaService } from './venda.service';
import { MoedaDirective } from './moeda.directive';
import { AnoQuatroDirective } from './ano-quatro.directive';
import { AuthService } from './auth.service';
import { PdfReportService } from './pdf-report.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/forms";
const _c0 = () => ({ standalone: true });
const _c1 = () => ["RECEITA", "CUSTO", "DESPESA"];
const _forTrack0 = ($index, $item) => $item.id;
const _forTrack1 = ($index, $item) => $item.pastoId;
const _forTrack2 = ($index, $item) => $item.mes;
function _forTrack3($index, $item) { return this.chaveLocal($item); }
const _forTrack4 = ($index, $item) => $item.areaId;
const _forTrack5 = ($index, $item) => $item.areaId + "-" + $item.pastoId;
const _forTrack6 = ($index, $item) => $item.data;
const _forTrack7 = ($index, $item) => $item.faixa;
const _forTrack8 = ($index, $item) => $item.chave;
const _forTrack9 = ($index, $item) => $item.categoria;
function AppComponent_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 2);
    i0.ɵɵtext(1, "Carregando AgroSys...");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_1_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.erroLogin);
} }
function AppComponent_Conditional_1_Conditional_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.mensagemLogin);
} }
function AppComponent_Conditional_1_Conditional_26_For_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const produtor_r4 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", produtor_r4.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(produtor_r4.nome);
} }
function AppComponent_Conditional_1_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Cliente");
    i0.ɵɵelementStart(2, "select", 16);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_1_Conditional_26_Template_select_ngModelChange_2_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.produtorLoginId, $event) || (ctx_r1.produtorLoginId = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵrepeaterCreate(3, AppComponent_Conditional_1_Conditional_26_For_4_Template, 2, 2, "option", 17, _forTrack0);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.produtorLoginId);
    i0.ɵɵproperty("ngModelOptions", i0.ɵɵpureFunction0(2, _c0));
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.produtoresLogin);
} }
function AppComponent_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "main", 3)(1, "section", 4)(2, "div", 5)(3, "span", 6);
    i0.ɵɵtext(4, "A");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div")(6, "strong");
    i0.ɵɵtext(7, "AgroSys");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "small");
    i0.ɵɵtext(9, "Gest\u00E3o do rebanho");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(10, "h1");
    i0.ɵɵtext(11, "Entrar no sistema");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "p");
    i0.ɵɵtext(13, "Acesse os dados do seu produtor.");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(14, AppComponent_Conditional_1_Conditional_14_Template, 2, 1, "div", 7);
    i0.ɵɵconditionalCreate(15, AppComponent_Conditional_1_Conditional_15_Template, 2, 1, "div", 8);
    i0.ɵɵelementStart(16, "form", 9);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_1_Template_form_ngSubmit_16_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.entrar()); });
    i0.ɵɵelementStart(17, "label");
    i0.ɵɵtext(18, "Login");
    i0.ɵɵelement(19, "input", 10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "label");
    i0.ɵɵtext(21, "Senha");
    i0.ɵɵelementStart(22, "span", 11);
    i0.ɵɵelement(23, "input", 12);
    i0.ɵɵelementStart(24, "button", 13);
    i0.ɵɵlistener("click", function AppComponent_Conditional_1_Template_button_click_24_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.senhaVisivel = !ctx_r1.senhaVisivel); });
    i0.ɵɵtext(25);
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(26, AppComponent_Conditional_1_Conditional_26_Template, 5, 3, "label");
    i0.ɵɵelementStart(27, "button", 14);
    i0.ɵɵlistener("click", function AppComponent_Conditional_1_Template_button_click_27_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.solicitarNovaSenha()); });
    i0.ɵɵtext(28);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "button", 15);
    i0.ɵɵtext(30);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(14);
    i0.ɵɵconditional(ctx_r1.erroLogin ? 14 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.mensagemLogin ? 15 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r1.formularioLogin);
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("type", ctx_r1.senhaVisivel ? "text" : "password");
    i0.ɵɵadvance();
    i0.ɵɵattribute("aria-label", ctx_r1.senhaVisivel ? "Ocultar senha" : "Visualizar senha");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.senhaVisivel ? "Ocultar" : "Mostrar");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.produtoresLogin.length ? 26 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.recuperandoSenha);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.recuperandoSenha ? "Enviando..." : "Esqueci minha senha");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.entrando);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.entrando ? "Entrando..." : "Entrar");
} }
function AppComponent_Conditional_2_Conditional_184_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 50);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.lembretesAtivos.length);
} }
function AppComponent_Conditional_2_Conditional_201_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "a", 331);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_201_Template_a_click_0_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.abrirPagina("produtor-usuarios")); });
    i0.ɵɵelementStart(1, "span", 53);
    i0.ɵɵtext(2, "U");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span")(4, "strong");
    i0.ɵɵtext(5, "Gerenciar usu\u00E1rios");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "small");
    i0.ɵɵtext(7, "Acessos ao cliente");
    i0.ɵɵelementEnd()()();
} }
function AppComponent_Conditional_2_Conditional_202_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "a", 332);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_202_Template_a_click_0_listener() { i0.ɵɵrestoreView(_r7); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.abrirPagina("plataforma-clientes")); });
    i0.ɵɵelementStart(1, "span", 53);
    i0.ɵɵtext(2, "C");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span")(4, "strong");
    i0.ɵɵtext(5, "Gerenciar clientes");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "small");
    i0.ɵɵtext(7, "Administra\u00E7\u00E3o da plataforma");
    i0.ɵɵelementEnd()()();
} }
function AppComponent_Conditional_2_For_312_For_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementStart(2, "b");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r8 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", item_r8.faixa, ": ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r8.total);
} }
function AppComponent_Conditional_2_For_312_ForEmpty_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "\u2014");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_For_312_For_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementStart(2, "b");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r9 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", item_r9.faixa, ": ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r9.total);
} }
function AppComponent_Conditional_2_For_312_ForEmpty_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "\u2014");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_For_312_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "td", 333);
    i0.ɵɵrepeaterCreate(5, AppComponent_Conditional_2_For_312_For_6_Template, 4, 2, "span", null, _forTrack7, false, AppComponent_Conditional_2_For_312_ForEmpty_7_Template, 2, 0, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "td", 333);
    i0.ɵɵrepeaterCreate(9, AppComponent_Conditional_2_For_312_For_10_Template, 4, 2, "span", null, _forTrack7, false, AppComponent_Conditional_2_For_312_ForEmpty_11_Template, 2, 0, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "td", 75)(13, "strong");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const pasto_r10 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(pasto_r10.pastoNome);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.resumoIdadePastoTabela(pasto_r10.pastoId, "F"));
    i0.ɵɵadvance(4);
    i0.ɵɵrepeater(ctx_r1.resumoIdadePastoTabela(pasto_r10.pastoId, "M"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(pasto_r10.total);
} }
function AppComponent_Conditional_2_ForEmpty_313_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 334);
    i0.ɵɵtext(2, "Nenhum animal vinculado a pasto.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_323_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.erroPerfil);
} }
function AppComponent_Conditional_2_Conditional_324_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.mensagemPerfil);
} }
function AppComponent_Conditional_2_Conditional_372_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.erroUsuarios);
} }
function AppComponent_Conditional_2_Conditional_373_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.mensagemUsuarios);
} }
function AppComponent_Conditional_2_Conditional_407_Template(rf, ctx) { if (rf & 1) {
    const _r11 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 78)(1, "div", 79)(2, "div")(3, "h2");
    i0.ɵɵtext(4, "Editar usu\u00E1rio");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(5, "form", 9);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Conditional_407_Template_form_ngSubmit_5_listener() { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.salvarEdicaoUsuario()); });
    i0.ɵɵelementStart(6, "div", 80)(7, "label");
    i0.ɵɵtext(8, "Nome *");
    i0.ɵɵelement(9, "input", 81);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "label");
    i0.ɵɵtext(11, "E-mail *");
    i0.ɵɵelement(12, "input", 108);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "label");
    i0.ɵɵtext(14, "Perfil *");
    i0.ɵɵelementStart(15, "select", 92)(16, "option", 93);
    i0.ɵɵtext(17, "Usu\u00E1rio");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "option", 94);
    i0.ɵɵtext(19, "Administrador");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(20, "label", 335);
    i0.ɵɵelement(21, "input", 336);
    i0.ɵɵtext(22, " Acesso ativo");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(23, "div", 84)(24, "button", 85);
    i0.ɵɵtext(25, "Salvar altera\u00E7\u00F5es");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_407_Template_button_click_26_listener() { i0.ɵɵrestoreView(_r11); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.cancelarEdicaoUsuario()); });
    i0.ɵɵtext(27, "Cancelar");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("formGroup", ctx_r1.formularioEditarUsuario);
} }
function AppComponent_Conditional_2_Conditional_408_Template(rf, ctx) { if (rf & 1) {
    const _r12 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 78)(1, "div", 79)(2, "div")(3, "h2");
    i0.ɵɵtext(4, "Redefinir senha");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(5, "form", 9);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Conditional_408_Template_form_ngSubmit_5_listener() { i0.ɵɵrestoreView(_r12); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.redefinirSenhaUsuario()); });
    i0.ɵɵelementStart(6, "div", 80)(7, "label");
    i0.ɵɵtext(8, "Nova senha *");
    i0.ɵɵelement(9, "input", 337);
    i0.ɵɵelementStart(10, "small");
    i0.ɵɵtext(11, "M\u00EDnimo de 8 caracteres.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(12, "div", 84)(13, "button", 85);
    i0.ɵɵtext(14, "Redefinir senha");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_408_Template_button_click_15_listener() { i0.ɵɵrestoreView(_r12); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.senhaUsuarioId = null); });
    i0.ɵɵtext(16, "Cancelar");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("formGroup", ctx_r1.formularioSenhaUsuario);
} }
function AppComponent_Conditional_2_For_432_Template(rf, ctx) { if (rf & 1) {
    const _r13 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "small");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "td");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "td");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "td")(11, "span", 338);
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "td", 339)(14, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_For_432_Template_button_click_14_listener() { const usuario_r14 = i0.ɵɵrestoreView(_r13).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.editarUsuario(usuario_r14)); });
    i0.ɵɵtext(15, "Editar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_For_432_Template_button_click_16_listener() { const usuario_r14 = i0.ɵɵrestoreView(_r13).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.abrirRedefinicaoSenha(usuario_r14)); });
    i0.ɵɵtext(17, "Redefinir senha");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const usuario_r14 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(usuario_r14.nome);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(usuario_r14.email);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(usuario_r14.login);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(usuario_r14.perfil === "ADMIN" ? "Administrador" : "Usu\u00E1rio");
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("ativo", usuario_r14.ativo);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(usuario_r14.ativo ? "Ativo" : "Inativo");
} }
function AppComponent_Conditional_2_ForEmpty_433_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 340);
    i0.ɵɵtext(2, "Nenhum usu\u00E1rio encontrado.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_435_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.erroClientes);
} }
function AppComponent_Conditional_2_Conditional_436_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.mensagemClientes);
} }
function AppComponent_Conditional_2_Conditional_465_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Data de nascimento");
    i0.ɵɵelement(2, "input", 218);
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_466_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Data de abertura");
    i0.ɵɵelement(2, "input", 341);
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_For_596_Conditional_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const cliente_r16 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(cliente_r16.motivoInativacao);
} }
function AppComponent_Conditional_2_For_596_Template(rf, ctx) { if (rf & 1) {
    const _r15 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "small");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "td");
    i0.ɵɵtext(7);
    i0.ɵɵelementStart(8, "small");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "td");
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "td")(13, "span", 338);
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(15, AppComponent_Conditional_2_For_596_Conditional_15_Template, 2, 1, "small");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "td", 339)(17, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_For_596_Template_button_click_17_listener() { const cliente_r16 = i0.ɵɵrestoreView(_r15).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.editarCliente(cliente_r16)); });
    i0.ɵɵtext(18, "Editar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_For_596_Template_button_click_19_listener() { const cliente_r16 = i0.ɵɵrestoreView(_r15).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.abrirUsuariosCliente(cliente_r16)); });
    i0.ɵɵtext(20, "Usu\u00E1rios");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_For_596_Template_button_click_21_listener() { const cliente_r16 = i0.ɵɵrestoreView(_r15).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.alternarCliente(cliente_r16)); });
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const cliente_r16 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(cliente_r16.nome);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(cliente_r16.tipoPessoa === "PJ" ? cliente_r16.nomeFantasia || "Pessoa jur\u00EDdica" : "Pessoa f\u00EDsica");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(cliente_r16.cpfCnpj || "Documento pendente");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(cliente_r16.email || cliente_r16.whatsapp || cliente_r16.telefone || "Contato pendente");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(cliente_r16.totalUsuarios);
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("ativo", cliente_r16.ativo);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(cliente_r16.ativo ? "Ativo" : "Inativo");
    i0.ɵɵadvance();
    i0.ɵɵconditional(!cliente_r16.ativo && cliente_r16.motivoInativacao ? 15 : -1);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(cliente_r16.ativo ? "Desativar" : "Ativar");
} }
function AppComponent_Conditional_2_ForEmpty_597_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 340);
    i0.ɵɵtext(2, "Nenhum cliente cadastrado.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_598_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.erroUsuariosCliente);
} }
function AppComponent_Conditional_2_Conditional_598_Conditional_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 346);
    i0.ɵɵtext(1, "Carregando usu\u00E1rios...");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_598_Conditional_12_For_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "small");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "td");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "td");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "td")(11, "span", 338);
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const usuario_r18 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(usuario_r18.nome);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(usuario_r18.email || "E-mail n\u00E3o informado");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(usuario_r18.login);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(usuario_r18.perfil === "ADMIN" ? "Administrador" : "Usu\u00E1rio");
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("ativo", usuario_r18.ativo);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(usuario_r18.ativo ? "Ativo" : "Inativo");
} }
function AppComponent_Conditional_2_Conditional_598_Conditional_12_ForEmpty_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 334);
    i0.ɵɵtext(2, "Nenhum usu\u00E1rio cadastrado para este produtor.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_598_Conditional_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 97)(1, "table")(2, "thead")(3, "tr")(4, "th");
    i0.ɵɵtext(5, "Nome");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "th");
    i0.ɵɵtext(7, "Login");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "th");
    i0.ɵɵtext(9, "Perfil");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "th");
    i0.ɵɵtext(11, "Status");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(12, "tbody");
    i0.ɵɵrepeaterCreate(13, AppComponent_Conditional_2_Conditional_598_Conditional_12_For_14_Template, 13, 7, "tr", null, _forTrack0, false, AppComponent_Conditional_2_Conditional_598_Conditional_12_ForEmpty_15_Template, 3, 0, "tr");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(13);
    i0.ɵɵrepeater(ctx_r1.usuariosCliente);
} }
function AppComponent_Conditional_2_Conditional_598_Template(rf, ctx) { if (rf & 1) {
    const _r17 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 342);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_598_Template_div_click_0_listener() { i0.ɵɵrestoreView(_r17); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.fecharUsuariosCliente()); });
    i0.ɵɵelementStart(1, "section", 343);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_598_Template_section_click_1_listener($event) { i0.ɵɵrestoreView(_r17); return i0.ɵɵresetView($event.stopPropagation()); });
    i0.ɵɵelementStart(2, "header")(3, "div")(4, "small");
    i0.ɵɵtext(5, "Produtor");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "h2", 344);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "button", 345);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_598_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r17); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.fecharUsuariosCliente()); });
    i0.ɵɵtext(9, "\u00D7");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(10, AppComponent_Conditional_2_Conditional_598_Conditional_10_Template, 2, 1, "div", 7);
    i0.ɵɵconditionalCreate(11, AppComponent_Conditional_2_Conditional_598_Conditional_11_Template, 2, 0, "p", 346)(12, AppComponent_Conditional_2_Conditional_598_Conditional_12_Template, 16, 1, "div", 97);
    i0.ɵɵelementStart(13, "footer")(14, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_598_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r17); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.fecharUsuariosCliente()); });
    i0.ɵɵtext(15, "Fechar");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate1("Usu\u00E1rios de ", ctx_r1.clienteUsuariosAberto.nome);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.erroUsuariosCliente ? 10 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.carregandoUsuariosCliente ? 11 : !ctx_r1.erroUsuariosCliente ? 12 : -1);
} }
function AppComponent_Conditional_2_Conditional_599_Conditional_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Data de nascimento");
    i0.ɵɵelement(2, "input", 218);
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_599_Conditional_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Data de abertura");
    i0.ɵɵelement(2, "input", 341);
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_599_Template(rf, ctx) { if (rf & 1) {
    const _r19 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 342);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_599_Template_div_click_0_listener() { i0.ɵɵrestoreView(_r19); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.fecharEdicaoCliente()); });
    i0.ɵɵelementStart(1, "section", 347);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_599_Template_section_click_1_listener($event) { i0.ɵɵrestoreView(_r19); return i0.ɵɵresetView($event.stopPropagation()); });
    i0.ɵɵelementStart(2, "header")(3, "div")(4, "small");
    i0.ɵɵtext(5, "Cadastro do produtor");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "h2", 348);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "button", 345);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_599_Template_button_click_8_listener() { i0.ɵɵrestoreView(_r19); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.fecharEdicaoCliente()); });
    i0.ɵɵtext(9, "\u00D7");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "form", 349);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Conditional_599_Template_form_ngSubmit_10_listener() { i0.ɵɵrestoreView(_r19); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.salvarEdicaoCliente()); });
    i0.ɵɵelementStart(11, "fieldset")(12, "legend");
    i0.ɵɵtext(13, "Identifica\u00E7\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "div", 80)(15, "label");
    i0.ɵɵtext(16, "Tipo *");
    i0.ɵɵelementStart(17, "select", 100)(18, "option", 101);
    i0.ɵɵtext(19, "Pessoa f\u00EDsica");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "option", 102);
    i0.ɵɵtext(21, "Pessoa jur\u00EDdica");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(22, "label");
    i0.ɵɵtext(23, "CPF/CNPJ *");
    i0.ɵɵelement(24, "input", 350);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "label");
    i0.ɵɵtext(26, "Nome/Raz\u00E3o social *");
    i0.ɵɵelement(27, "input", 81);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "label");
    i0.ɵɵtext(29, "Nome fantasia");
    i0.ɵɵelement(30, "input", 104);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(31, AppComponent_Conditional_2_Conditional_599_Conditional_31_Template, 3, 0, "label")(32, AppComponent_Conditional_2_Conditional_599_Conditional_32_Template, 3, 0, "label");
    i0.ɵɵelementStart(33, "label");
    i0.ɵɵtext(34, "Inscri\u00E7\u00E3o estadual");
    i0.ɵɵelement(35, "input", 105);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(36, "fieldset")(37, "legend");
    i0.ɵɵtext(38, "Contato e respons\u00E1vel");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(39, "div", 80)(40, "label");
    i0.ɵɵtext(41, "Telefone");
    i0.ɵɵelement(42, "input", 106);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(43, "label");
    i0.ɵɵtext(44, "WhatsApp");
    i0.ɵɵelement(45, "input", 107);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(46, "label");
    i0.ɵɵtext(47, "E-mail");
    i0.ɵɵelement(48, "input", 108);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(49, "label");
    i0.ɵɵtext(50, "E-mail financeiro");
    i0.ɵɵelement(51, "input", 109);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(52, "label");
    i0.ɵɵtext(53, "Respons\u00E1vel");
    i0.ɵɵelement(54, "input", 117);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(55, "label");
    i0.ɵɵtext(56, "CPF do respons\u00E1vel");
    i0.ɵɵelement(57, "input", 118);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(58, "label");
    i0.ɵɵtext(59, "Telefone do respons\u00E1vel");
    i0.ɵɵelement(60, "input", 119);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(61, "label");
    i0.ɵɵtext(62, "E-mail do respons\u00E1vel");
    i0.ɵɵelement(63, "input", 120);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(64, "fieldset")(65, "legend");
    i0.ɵɵtext(66, "Endere\u00E7o");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(67, "div", 80)(68, "label");
    i0.ɵɵtext(69, "CEP");
    i0.ɵɵelement(70, "input", 351);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(71, "label");
    i0.ɵɵtext(72, "Logradouro");
    i0.ɵɵelement(73, "input", 111);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(74, "label");
    i0.ɵɵtext(75, "N\u00FAmero");
    i0.ɵɵelement(76, "input", 112);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(77, "label");
    i0.ɵɵtext(78, "Complemento");
    i0.ɵɵelement(79, "input", 113);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(80, "label");
    i0.ɵɵtext(81, "Bairro");
    i0.ɵɵelement(82, "input", 114);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(83, "label");
    i0.ɵɵtext(84, "Cidade");
    i0.ɵɵelement(85, "input", 115);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(86, "label");
    i0.ɵɵtext(87, "UF");
    i0.ɵɵelement(88, "input", 116);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(89, "fieldset")(90, "legend");
    i0.ɵɵtext(91, "Contrato e faturamento");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(92, "div", 80)(93, "label");
    i0.ɵɵtext(94, "Plano");
    i0.ɵɵelement(95, "input", 121);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(96, "label");
    i0.ɵɵtext(97, "Valor mensal");
    i0.ɵɵelement(98, "input", 122);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(99, "label");
    i0.ɵɵtext(100, "Dia do vencimento");
    i0.ɵɵelement(101, "input", 123);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(102, "label");
    i0.ɵɵtext(103, "Forma de pagamento");
    i0.ɵɵelement(104, "input", 124);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(105, "label");
    i0.ɵɵtext(106, "In\u00EDcio");
    i0.ɵɵelement(107, "input", 125);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(108, "label");
    i0.ɵɵtext(109, "Fim");
    i0.ɵɵelement(110, "input", 126);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(111, "label", 127);
    i0.ɵɵtext(112, "Observa\u00E7\u00F5es");
    i0.ɵɵelement(113, "textarea", 128);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(114, "div", 84)(115, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_599_Template_button_click_115_listener() { i0.ɵɵrestoreView(_r19); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.fecharEdicaoCliente()); });
    i0.ɵɵtext(116, "Cancelar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(117, "button", 15);
    i0.ɵɵtext(118);
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate1("Editar ", ctx_r1.clienteEditando.nome);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("formGroup", ctx_r1.formularioEditarCliente);
    i0.ɵɵadvance(21);
    i0.ɵɵconditional(ctx_r1.formularioEditarCliente.controls.tipoPessoa.value === "PF" ? 31 : 32);
    i0.ɵɵadvance(86);
    i0.ɵɵproperty("disabled", ctx_r1.salvandoCliente);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.salvandoCliente ? "Salvando..." : "Salvar altera\u00E7\u00F5es");
} }
function AppComponent_Conditional_2_Conditional_620_For_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "date");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const evento_r20 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", evento_r20.titulo, " \u00B7 ", i0.ɵɵpipeBind2(2, 2, evento_r20.dataEvento, "dd/MM/yyyy HH:mm"));
} }
function AppComponent_Conditional_2_Conditional_620_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 136)(1, "div", 352);
    i0.ɵɵtext(2, "!");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div")(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(6, AppComponent_Conditional_2_Conditional_620_For_7_Template, 3, 5, "span", null, _forTrack0);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1("", ctx_r1.lembretesAtivos.length, " lembrete(s) requerem aten\u00E7\u00E3o");
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.lembretesAtivos);
} }
function AppComponent_Conditional_2_Conditional_621_Template(rf, ctx) { if (rf & 1) {
    const _r21 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 137)(1, "div", 79)(2, "div")(3, "span", 353);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "div")(6, "h2");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "p");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(10, "form", 9);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Conditional_621_Template_form_ngSubmit_10_listener() { i0.ɵɵrestoreView(_r21); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.salvarEvento()); });
    i0.ɵɵelementStart(11, "div", 80)(12, "label");
    i0.ɵɵtext(13, "T\u00EDtulo do evento *");
    i0.ɵɵelement(14, "input", 354);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "label");
    i0.ɵɵtext(16, "Data e hor\u00E1rio *");
    i0.ɵɵelement(17, "input", 355);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "label");
    i0.ɵɵtext(19, "Prioridade *");
    i0.ɵɵelementStart(20, "select", 356)(21, "option", 357);
    i0.ɵɵtext(22, "Baixa");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "option", 358);
    i0.ɵɵtext(24, "M\u00E9dia");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "option", 359);
    i0.ɵɵtext(26, "Alta");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(27, "label");
    i0.ɵɵtext(28, "Recorr\u00EAncia *");
    i0.ɵɵelementStart(29, "select", 360)(30, "option", 361);
    i0.ɵɵtext(31, "N\u00E3o repetir");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "option", 362);
    i0.ɵɵtext(33, "Di\u00E1ria");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "option", 363);
    i0.ɵɵtext(35, "Semanal");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(36, "option", 364);
    i0.ɵɵtext(37, "Mensal");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(38, "option", 365);
    i0.ɵɵtext(39, "Anual");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(40, "label");
    i0.ɵɵtext(41, "Avisar com anteced\u00EAncia *");
    i0.ɵɵelementStart(42, "select", 366)(43, "option", 17);
    i0.ɵɵtext(44, "No hor\u00E1rio");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(45, "option", 17);
    i0.ɵɵtext(46, "1 hora antes");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(47, "option", 17);
    i0.ɵɵtext(48, "1 dia antes");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(49, "option", 17);
    i0.ɵɵtext(50, "3 dias antes");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(51, "option", 17);
    i0.ɵɵtext(52, "7 dias antes");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(53, "label", 127);
    i0.ɵɵtext(54, "Descri\u00E7\u00E3o ou instru\u00E7\u00F5es");
    i0.ɵɵelement(55, "textarea", 367);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(56, "div", 84)(57, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_621_Template_button_click_57_listener() { i0.ɵɵrestoreView(_r21); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.cancelarEdicaoEvento()); });
    i0.ɵɵtext(58, "Cancelar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(59, "button", 368);
    i0.ɵɵtext(60);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.eventoAgendaEditandoId !== null ? "\u270E" : "\uFF0B");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.eventoAgendaEditandoId !== null ? "Editar evento" : "Novo evento");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.eventoAgendaEditandoId !== null ? "Atualize os dados do compromisso selecionado." : "Cadastre uma atividade, procedimento ou compromisso importante.");
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r1.formularioAgenda);
    i0.ɵɵadvance(33);
    i0.ɵɵproperty("ngValue", 0);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngValue", 60);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngValue", 1440);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngValue", 4320);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngValue", 10080);
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate(ctx_r1.eventoAgendaEditandoId !== null ? "\u2713 Salvar altera\u00E7\u00F5es" : "\uFF0B Salvar evento");
} }
function AppComponent_Conditional_2_Conditional_622_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r22 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-agenda-calendario", 371);
    i0.ɵɵlistener("fechar", function AppComponent_Conditional_2_Conditional_622_Conditional_0_Template_app_agenda_calendario_fechar_0_listener() { i0.ɵɵrestoreView(_r22); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.exibindoCalendarioAgenda = false); })("novo", function AppComponent_Conditional_2_Conditional_622_Conditional_0_Template_app_agenda_calendario_novo_0_listener($event) { i0.ɵɵrestoreView(_r22); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.novoEvento($event)); })("editar", function AppComponent_Conditional_2_Conditional_622_Conditional_0_Template_app_agenda_calendario_editar_0_listener($event) { i0.ɵɵrestoreView(_r22); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.editarEvento($event)); })("alterarStatus", function AppComponent_Conditional_2_Conditional_622_Conditional_0_Template_app_agenda_calendario_alterarStatus_0_listener($event) { i0.ɵɵrestoreView(_r22); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.alternarStatusEvento($event)); })("excluir", function AppComponent_Conditional_2_Conditional_622_Conditional_0_Template_app_agenda_calendario_excluir_0_listener($event) { i0.ɵɵrestoreView(_r22); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.excluirEvento($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵproperty("eventos", ctx_r1.eventosAgenda);
} }
function AppComponent_Conditional_2_Conditional_622_Conditional_1_For_16_Template(rf, ctx) { if (rf & 1) {
    const _r25 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article")(1, "div", 379)(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "small");
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "div", 380)(12, "span", 381);
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "h3");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "p");
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "small");
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(20, "div", 382)(21, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_622_Conditional_1_For_16_Template_button_click_21_listener() { const evento_r26 = i0.ɵɵrestoreView(_r25).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.editarEvento(evento_r26)); });
    i0.ɵɵtext(22, "Editar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "button", 383);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_622_Conditional_1_For_16_Template_button_click_23_listener() { const evento_r26 = i0.ɵɵrestoreView(_r25).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.alternarStatusEvento(evento_r26)); });
    i0.ɵɵtext(24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "button", 384);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_622_Conditional_1_For_16_Template_button_click_25_listener() { const evento_r26 = i0.ɵɵrestoreView(_r25).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.excluirEvento(evento_r26)); });
    i0.ɵɵtext(26, "Excluir");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const evento_r26 = ctx.$implicit;
    i0.ɵɵclassProp("completed-event", evento_r26.status === "CONCLUIDO")("high-priority", evento_r26.prioridade === "ALTA");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(4, 16, evento_r26.dataEvento, "MMM"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(7, 19, evento_r26.dataEvento, "dd"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(10, 22, evento_r26.dataEvento, "HH:mm"));
    i0.ɵɵadvance(3);
    i0.ɵɵclassProp("priority-high", evento_r26.prioridade === "ALTA")("priority-low", evento_r26.prioridade === "BAIXA");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(evento_r26.prioridade);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(evento_r26.titulo);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(evento_r26.descricao || "Sem descri\u00E7\u00E3o adicional.");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(evento_r26.recorrencia === "NENHUMA" ? "Evento \u00FAnico" : "Recorr\u00EAncia " + evento_r26.recorrencia.toLowerCase());
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(evento_r26.status === "PENDENTE" ? "\u2713 Concluir" : "\u21B6 Reabrir");
} }
function AppComponent_Conditional_2_Conditional_622_Conditional_1_ForEmpty_17_Template(rf, ctx) { if (rf & 1) {
    const _r24 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 378)(1, "span");
    i0.ɵɵtext(2, "\u2713");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "h3");
    i0.ɵɵtext(4, "Sua agenda est\u00E1 livre");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6, "Adicione um evento para come\u00E7ar a organizar suas atividades.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "button", 375);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_622_Conditional_1_ForEmpty_17_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r24); const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.novoEvento()); });
    i0.ɵɵtext(8, "\uFF0B Novo cadastro");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_622_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r23 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 370)(1, "div", 73)(2, "div")(3, "h2");
    i0.ɵɵtext(4, "Pr\u00F3ximos eventos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6, "Atividades pendentes organizadas por data.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "div", 372)(8, "span", 373);
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "button", 374);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_622_Conditional_1_Template_button_click_10_listener() { i0.ɵɵrestoreView(_r23); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.exibindoCalendarioAgenda = true); });
    i0.ɵɵtext(11, "\u25A6 Calend\u00E1rio");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "button", 375);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_622_Conditional_1_Template_button_click_12_listener() { i0.ɵɵrestoreView(_r23); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.novoEvento()); });
    i0.ɵɵtext(13, "\uFF0B Novo cadastro");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(14, "div", 376);
    i0.ɵɵrepeaterCreate(15, AppComponent_Conditional_2_Conditional_622_Conditional_1_For_16_Template, 27, 25, "article", 377, _forTrack0, false, AppComponent_Conditional_2_Conditional_622_Conditional_1_ForEmpty_17_Template, 9, 0, "div", 378);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate1("", ctx_r1.eventosAgenda.length, " registro(s)");
    i0.ɵɵadvance(6);
    i0.ɵɵrepeater(ctx_r1.eventosAgenda);
} }
function AppComponent_Conditional_2_Conditional_622_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, AppComponent_Conditional_2_Conditional_622_Conditional_0_Template, 1, 1, "app-agenda-calendario", 369)(1, AppComponent_Conditional_2_Conditional_622_Conditional_1_Template, 18, 2, "section", 370);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵconditional(ctx_r1.exibindoCalendarioAgenda ? 0 : 1);
} }
function AppComponent_Conditional_2_For_639_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 143)(1, "div", 385)(2, "span", 386)(3, "b");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "span", 387)(6, "b");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(8, "small");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r27 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("height", ctx_r1.alturaBarra(item_r27.aquisicoes), "%");
    i0.ɵɵproperty("title", item_r27.aquisicoes + " aquisi\u00E7\u00F5es");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r27.aquisicoes || "");
    i0.ɵɵadvance();
    i0.ɵɵstyleProp("height", ctx_r1.alturaBarra(item_r27.vendas), "%");
    i0.ɵɵproperty("title", item_r27.vendas + " vendas");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r27.vendas || "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.mesLabel(item_r27.mes));
} }
function AppComponent_Conditional_2_Conditional_640_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.mensagem);
} }
function AppComponent_Conditional_2_Conditional_641_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.erro);
} }
function AppComponent_Conditional_2_Conditional_643_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.erroVenda);
} }
function AppComponent_Conditional_2_Conditional_644_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 8);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.mensagemVenda);
} }
function AppComponent_Conditional_2_Conditional_658_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Arquivo: ", ctx_r1.arquivoNotaFiscalVenda);
} }
function AppComponent_Conditional_2_small_685_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 388);
    i0.ɵɵtext(1, "Informe um valor total maior que zero.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_small_689_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 388);
    i0.ɵɵtext(1, "A data de vencimento \u00E9 obrigat\u00F3ria.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_For_699_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const conta_r28 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", conta_r28.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", conta_r28.nome, " \u2014 ", conta_r28.banco);
} }
function AppComponent_Conditional_2_For_713_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const area_r29 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", area_r29.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", area_r29.nome, " \u2014 ", area_r29.inscricao);
} }
function AppComponent_Conditional_2_Conditional_733_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 165);
    i0.ɵɵtext(1, "A nota informa ");
    i0.ɵɵelementStart(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4, " animal(is), mas h\u00E1 ");
    i0.ɵɵelementStart(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(7, " brinco(s) selecionado(s). Ajuste a sele\u00E7\u00E3o para continuar.");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.quantidadeNotaVenda);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.animaisSelecionadosVenda.size);
} }
function AppComponent_Conditional_2_For_736_Template(rf, ctx) { if (rf & 1) {
    const _r30 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label")(1, "input", 389);
    i0.ɵɵlistener("change", function AppComponent_Conditional_2_For_736_Template_input_change_1_listener($event) { const animal_r31 = i0.ɵɵrestoreView(_r30).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(animal_r31.id && ctx_r1.alternarAnimalVenda(animal_r31.id, $event.target.checked)); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(2, "span")(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "small");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const animal_r31 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵproperty("checked", animal_r31.id && ctx_r1.animaisSelecionadosVenda.has(animal_r31.id));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(animal_r31.brinco);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r31.nome || animal_r31.raca || "Animal sem nome");
} }
function AppComponent_Conditional_2_ForEmpty_737_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 167);
    i0.ɵɵtext(1, "Selecione uma inscri\u00E7\u00E3o com animais ativos.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_739_Template(rf, ctx) { if (rf & 1) {
    const _r32 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_739_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r32); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.cancelarEdicaoVenda()); });
    i0.ɵɵtext(1, "Sair");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_740_Template(rf, ctx) { if (rf & 1) {
    const _r33 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 317);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_740_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r33); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.baixarAnimaisVenda()); });
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r1.salvandoVenda);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.salvandoVenda ? "Baixando..." : "1. Baixar animais");
} }
function AppComponent_Conditional_2_Conditional_741_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "button", 170);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("disabled", ctx_r1.salvandoVenda);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.salvandoVenda ? "Concluindo..." : "2. Concluir venda");
} }
function AppComponent_Conditional_2_For_752_Template(rf, ctx) { if (rf & 1) {
    const _r34 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article")(1, "div")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "div", 390)(8, "span");
    i0.ɵɵtext(9, "Nota ");
    i0.ɵɵelementStart(10, "b");
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "span");
    i0.ɵɵtext(13, "Quantidade ");
    i0.ɵɵelementStart(14, "b");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "span");
    i0.ɵɵtext(17, "Valor ");
    i0.ɵɵelementStart(18, "b");
    i0.ɵɵtext(19);
    i0.ɵɵpipe(20, "currency");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(21, "div", 391)(22, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_For_752_Template_button_click_22_listener() { const rascunho_r35 = i0.ɵɵrestoreView(_r34).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.carregarRascunhoVenda(rascunho_r35.id)); });
    i0.ɵɵtext(23, "Completar venda");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "button", 384);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_For_752_Template_button_click_24_listener() { const rascunho_r35 = i0.ɵɵrestoreView(_r34).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.excluirRascunhoVenda(rascunho_r35.id)); });
    i0.ɵɵtext(25, "Excluir");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const rascunho_r35 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵclassProp("current-draft", rascunho_r35.id === ctx_r1.rascunhoVendaAtualId);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(rascunho_r35.dados.compradorNome || "Comprador n\u00E3o identificado");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", rascunho_r35.arquivo, " \u00B7 ", i0.ɵɵpipeBind2(6, 8, rascunho_r35.criadoEm, "dd/MM/yyyy HH:mm"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(rascunho_r35.dados.numeroNotaFiscal || "\u2014");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(rascunho_r35.quantidade ?? "\u2014");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(rascunho_r35.dados.valorTotal !== null ? i0.ɵɵpipeBind2(20, 11, rascunho_r35.dados.valorTotal, "BRL") : "Pendente");
} }
function AppComponent_Conditional_2_ForEmpty_753_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 174);
    i0.ɵɵtext(1, "Nenhuma nota de venda pendente.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_For_780_Template(rf, ctx) { if (rf & 1) {
    const _r36 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "td")(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "td");
    i0.ɵɵtext(8);
    i0.ɵɵelementStart(9, "small");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "td");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "td");
    i0.ɵɵtext(14);
    i0.ɵɵelementStart(15, "small");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "td", 75);
    i0.ɵɵtext(18);
    i0.ɵɵpipe(19, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "td", 75)(21, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_For_780_Template_button_click_21_listener() { const venda_r37 = i0.ɵɵrestoreView(_r36).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.editarVenda(venda_r37)); });
    i0.ɵɵtext(22, "Alterar");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const venda_r37 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(3, 8, venda_r37.dataEmissao, "dd/MM/yyyy"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(venda_r37.numeroNotaFiscal);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(venda_r37.compradorNome);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(venda_r37.compradorDocumento);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(venda_r37.inscricao);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(venda_r37.animais.length);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(venda_r37.animais.length ? venda_r37.animais[0].brinco : "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(venda_r37.valorTotal !== null ? i0.ɵɵpipeBind2(19, 11, venda_r37.valorTotal, "BRL") : "Pendente");
} }
function AppComponent_Conditional_2_ForEmpty_781_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 392);
    i0.ɵɵtext(2, "Nenhuma venda registrada.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_For_796_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 179);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const pasto_r38 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("value", ctx_r1.chaveLocal(pasto_r38));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate3("", pasto_r38.areaNome, " \u2014 ", pasto_r38.nome, " (", pasto_r38.inscricao, ")");
} }
function AppComponent_Conditional_2_For_803_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 179);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const pasto_r39 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("value", ctx_r1.chaveLocal(pasto_r39));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate3("", pasto_r39.areaNome, " \u2014 ", pasto_r39.nome, " (", pasto_r39.inscricao, ")");
} }
function AppComponent_Conditional_2_For_831_Template(rf, ctx) { if (rf & 1) {
    const _r40 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td", 182)(2, "input", 389);
    i0.ɵɵlistener("change", function AppComponent_Conditional_2_For_831_Template_input_change_2_listener($event) { const animal_r41 = i0.ɵɵrestoreView(_r40).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(animal_r41.id && ctx_r1.alternarAnimalTransferencia(animal_r41.id, $event.target.checked)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(3, "td")(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "small");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "td");
    i0.ɵɵtext(9);
    i0.ɵɵelementStart(10, "small");
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "td");
    i0.ɵɵtext(13);
    i0.ɵɵelementStart(14, "small");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "td");
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "td");
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const animal_r41 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵclassProp("selected-row", animal_r41.id && ctx_r1.animaisSelecionadosTransferencia.has(animal_r41.id));
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("checked", animal_r41.id && ctx_r1.animaisSelecionadosTransferencia.has(animal_r41.id));
    i0.ɵɵattribute("aria-label", "Selecionar animal " + animal_r41.brinco);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(animal_r41.nome || "Sem nome");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Brinco ", animal_r41.brinco);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r41.areaNome);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r41.pastoNome);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r41.especie);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r41.raca || "Ra\u00E7a n\u00E3o informada");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r41.sexo === "F" ? "F\u00EAmea" : "Macho");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.faixaIdadeAnimal(animal_r41) || "N\u00E3o informada");
} }
function AppComponent_Conditional_2_ForEmpty_832_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 393);
    i0.ɵɵtext(2, "Nenhum animal ativo encontrado neste pasto.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_850_Template(rf, ctx) { if (rf & 1) {
    const _r42 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_850_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r42); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.cancelarEdicaoArea()); });
    i0.ɵɵtext(1, "Cancelar");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_853_For_2_For_11_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "number");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const pasto_r46 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind2(2, 1, pasto_r46.areaHa, "1.0-4"), " ha");
} }
function AppComponent_Conditional_2_Conditional_853_For_2_For_11_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const pasto_r46 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(pasto_r46.observacoes);
} }
function AppComponent_Conditional_2_Conditional_853_For_2_For_11_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    const _r47 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_853_For_2_For_11_Conditional_5_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r47); const pasto_r46 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.abrirLinkGps(pasto_r46.linkGps)); });
    i0.ɵɵtext(1, "Abrir mapa");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_853_For_2_For_11_Template(rf, ctx) { if (rf & 1) {
    const _r45 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "span")(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(3, AppComponent_Conditional_2_Conditional_853_For_2_For_11_Conditional_3_Template, 3, 4, "small");
    i0.ɵɵconditionalCreate(4, AppComponent_Conditional_2_Conditional_853_For_2_For_11_Conditional_4_Template, 2, 1, "small");
    i0.ɵɵconditionalCreate(5, AppComponent_Conditional_2_Conditional_853_For_2_For_11_Conditional_5_Template, 2, 0, "button", 394);
    i0.ɵɵelementStart(6, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_853_For_2_For_11_Template_button_click_6_listener() { const pasto_r46 = i0.ɵɵrestoreView(_r45).$implicit; const area_r44 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.editarPasto(pasto_r46, area_r44.id)); });
    i0.ɵɵtext(7, "Editar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "button", 395);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_853_For_2_For_11_Template_button_click_8_listener() { const pasto_r46 = i0.ɵɵrestoreView(_r45).$implicit; const ctx_r1 = i0.ɵɵnextContext(4); return i0.ɵɵresetView(ctx_r1.excluirPasto(pasto_r46)); });
    i0.ɵɵtext(9, "Excluir");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const pasto_r46 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", pasto_r46.nome, " \u00B7 ", pasto_r46.totalAnimais, " animal(is)");
    i0.ɵɵadvance();
    i0.ɵɵconditional(pasto_r46.areaHa ? 3 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(pasto_r46.observacoes ? 4 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(pasto_r46.linkGps ? 5 : -1);
} }
function AppComponent_Conditional_2_Conditional_853_For_2_ForEmpty_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "em");
    i0.ɵɵtext(1, "Nenhum pasto cadastrado");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_853_For_2_Template(rf, ctx) { if (rf & 1) {
    const _r43 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article")(1, "header")(2, "span")(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "small");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_853_For_2_Template_button_click_7_listener() { const area_r44 = i0.ɵɵrestoreView(_r43).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.editarArea(area_r44)); });
    i0.ɵɵtext(8, "Editar \u00E1rea");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div");
    i0.ɵɵrepeaterCreate(10, AppComponent_Conditional_2_Conditional_853_For_2_For_11_Template, 10, 5, "span", null, _forTrack0, false, AppComponent_Conditional_2_Conditional_853_For_2_ForEmpty_12_Template, 2, 0, "em");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const area_r44 = ctx.$implicit;
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(area_r44.nome);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Inscri\u00E7\u00E3o: ", area_r44.inscricao);
    i0.ɵɵadvance(4);
    i0.ɵɵrepeater(area_r44.pastos);
} }
function AppComponent_Conditional_2_Conditional_853_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 194);
    i0.ɵɵrepeaterCreate(1, AppComponent_Conditional_2_Conditional_853_For_2_Template, 13, 3, "article", null, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.areas);
} }
function AppComponent_Conditional_2_Conditional_861_For_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const area_r49 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", area_r49.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", area_r49.nome, " \u2014 ", area_r49.inscricao);
} }
function AppComponent_Conditional_2_Conditional_861_Template(rf, ctx) { if (rf & 1) {
    const _r48 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 396);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Conditional_861_Template_form_ngSubmit_0_listener() { i0.ɵɵrestoreView(_r48); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.salvarPasto()); });
    i0.ɵɵelementStart(1, "h3");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "label");
    i0.ɵɵtext(4, "Nome do pasto *");
    i0.ɵɵelement(5, "input", 397);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "label");
    i0.ɵɵtext(7, "Capacidade de animais");
    i0.ɵɵelement(8, "input", 398);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "label");
    i0.ɵɵtext(10, "\u00C1rea (ha)");
    i0.ɵɵelement(11, "input", 399);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "label");
    i0.ɵɵtext(13, "Link GPS");
    i0.ɵɵelementStart(14, "div", 400);
    i0.ɵɵelement(15, "input", 401);
    i0.ɵɵelementStart(16, "button", 317);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_861_Template_button_click_16_listener() { i0.ɵɵrestoreView(_r48); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.abrirLinkGps(ctx_r1.formularioPasto.controls.linkGps.value)); });
    i0.ɵɵtext(17, "Abrir");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(18, "small");
    i0.ɵɵtext(19, "Use um link iniciado por https://.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(20, "label", 402);
    i0.ɵɵtext(21, "Inscri\u00E7\u00F5es vinculadas *");
    i0.ɵɵelementStart(22, "select", 403);
    i0.ɵɵrepeaterCreate(23, AppComponent_Conditional_2_Conditional_861_For_24_Template, 2, 3, "option", 17, _forTrack0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "small");
    i0.ɵɵtext(26, "Use Ctrl para selecionar mais de uma inscri\u00E7\u00E3o.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(27, "label", 404);
    i0.ɵɵtext(28, "Observa\u00E7\u00F5es");
    i0.ɵɵelement(29, "textarea", 405);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "div", 406)(31, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_861_Template_button_click_31_listener() { i0.ɵɵrestoreView(_r48); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.cancelarEdicaoPasto()); });
    i0.ɵɵtext(32, "Cancelar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(33, "button", 170);
    i0.ɵɵtext(34);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("formGroup", ctx_r1.formularioPasto);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.editandoPastoId ? "Editar pasto" : "Novo pasto");
    i0.ɵɵadvance(14);
    i0.ɵɵproperty("disabled", !ctx_r1.formularioPasto.controls.linkGps.value || ctx_r1.formularioPasto.controls.linkGps.invalid);
    i0.ɵɵadvance(7);
    i0.ɵɵrepeater(ctx_r1.areas);
    i0.ɵɵadvance(10);
    i0.ɵɵproperty("disabled", !ctx_r1.areas.length);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.editandoPastoId ? "Salvar altera\u00E7\u00F5es" : "Cadastrar pasto");
} }
function AppComponent_Conditional_2_Conditional_862_For_27_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const pasto_r53 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(pasto_r53.observacoes);
} }
function AppComponent_Conditional_2_Conditional_862_For_27_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    const _r54 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 410);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_862_For_27_Conditional_5_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r54); const pasto_r53 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.abrirLinkGps(pasto_r53.linkGps)); });
    i0.ɵɵtext(1, "Abrir mapa");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_862_For_27_Template(rf, ctx) { if (rf & 1) {
    const _r52 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(4, AppComponent_Conditional_2_Conditional_862_For_27_Conditional_4_Template, 2, 1, "small");
    i0.ɵɵconditionalCreate(5, AppComponent_Conditional_2_Conditional_862_For_27_Conditional_5_Template, 2, 0, "button", 408);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "td");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "td");
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "number");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "td");
    i0.ɵɵtext(12);
    i0.ɵɵelementStart(13, "small");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(15, "td")(16, "span", 338);
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(18, "td", 409)(19, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_862_For_27_Template_button_click_19_listener() { const pasto_r53 = i0.ɵɵrestoreView(_r52).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.editarPasto(pasto_r53, pasto_r53.areaId || 0)); });
    i0.ɵɵtext(20, "Editar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_862_For_27_Template_button_click_21_listener() { const pasto_r53 = i0.ɵɵrestoreView(_r52).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.alterarStatusPasto(pasto_r53)); });
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "button", 395);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_862_For_27_Template_button_click_23_listener() { const pasto_r53 = i0.ɵɵrestoreView(_r52).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.excluirPasto(pasto_r53)); });
    i0.ɵɵtext(24, "Remover");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const pasto_r53 = ctx.$implicit;
    i0.ɵɵclassProp("disabled-row", pasto_r53.ativo === false);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(pasto_r53.nome);
    i0.ɵɵadvance();
    i0.ɵɵconditional(pasto_r53.observacoes ? 4 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(pasto_r53.linkGps ? 5 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(pasto_r53.capacidade ?? "\u2014");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(pasto_r53.areaHa ? i0.ɵɵpipeBind2(10, 15, pasto_r53.areaHa, "1.0-4") + " ha" : "\u2014");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(pasto_r53.areaNome || "\u2014");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(pasto_r53.inscricao || "");
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("ativo", pasto_r53.ativo !== false)("inativo", pasto_r53.ativo === false);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(pasto_r53.ativo === false ? "Desabilitado" : "Ativo");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(pasto_r53.ativo === false ? "Habilitar" : "Desabilitar");
} }
function AppComponent_Conditional_2_Conditional_862_ForEmpty_28_Template(rf, ctx) { if (rf & 1) {
    const _r51 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td", 393);
    i0.ɵɵtext(2, "Nenhum pasto cadastrado.");
    i0.ɵɵelement(3, "br");
    i0.ɵɵelementStart(4, "button", 296);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_862_ForEmpty_28_Template_button_click_4_listener() { i0.ɵɵrestoreView(_r51); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.novoPasto()); });
    i0.ɵɵtext(5, "+ Novo Pasto");
    i0.ɵɵelementEnd()()();
} }
function AppComponent_Conditional_2_Conditional_862_Template(rf, ctx) { if (rf & 1) {
    const _r50 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 197)(1, "div", 73)(2, "div")(3, "h2");
    i0.ɵɵtext(4, "Pastos cadastrados");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "button", 296);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_862_Template_button_click_7_listener() { i0.ɵɵrestoreView(_r50); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.novoPasto()); });
    i0.ɵɵtext(8, "+ Novo Pasto");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "div", 97)(10, "table")(11, "thead")(12, "tr")(13, "th");
    i0.ɵɵtext(14, "Pasto");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "th");
    i0.ɵɵtext(16, "Capacidade");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "th");
    i0.ɵɵtext(18, "\u00C1rea");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "th");
    i0.ɵɵtext(20, "Inscri\u00E7\u00F5es");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "th");
    i0.ɵɵtext(22, "Status");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "th");
    i0.ɵɵtext(24, "A\u00E7\u00F5es");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(25, "tbody");
    i0.ɵɵrepeaterCreate(26, AppComponent_Conditional_2_Conditional_862_For_27_Template, 25, 18, "tr", 407, _forTrack0, false, AppComponent_Conditional_2_Conditional_862_ForEmpty_28_Template, 6, 0, "tr");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1("", ctx_r1.catalogoPastos.length, " registro(s)");
    i0.ɵɵadvance(20);
    i0.ɵɵrepeater(ctx_r1.catalogoPastos);
} }
function AppComponent_Conditional_2_Conditional_870_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 199);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.mensagemLote);
} }
function AppComponent_Conditional_2_Conditional_877_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Arquivo: ", ctx_r1.arquivoNotaFiscal);
} }
function AppComponent_Conditional_2_Conditional_881_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span", 200);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.progressoLeituraNota);
} }
function AppComponent_Conditional_2_For_972_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const conta_r55 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", conta_r55.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", conta_r55.nome, " \u2014 ", conta_r55.banco);
} }
function AppComponent_Conditional_2_Conditional_988_For_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const conta_r56 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", conta_r56.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", conta_r56.nome, " \u2014 ", conta_r56.banco);
} }
function AppComponent_Conditional_2_Conditional_988_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Valor da venda *");
    i0.ɵɵelement(2, "input", 411);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "label");
    i0.ɵɵtext(4, "Conta de recebimento *");
    i0.ɵɵelementStart(5, "select", 160)(6, "option", 17);
    i0.ɵɵtext(7, "Selecione");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(8, AppComponent_Conditional_2_Conditional_988_For_9_Template, 2, 3, "option", 17, _forTrack0);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.contasBancarias);
} }
function AppComponent_Conditional_2_For_995_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const area_r57 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", area_r57.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", area_r57.nome, " \u2014 ", area_r57.inscricao);
} }
function AppComponent_Conditional_2_small_996_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 388);
    i0.ɵɵtext(1, "A inscri\u00E7\u00E3o propriet\u00E1ria \u00E9 obrigat\u00F3ria.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_For_1003_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const pasto_r58 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", pasto_r58.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(pasto_r58.nome);
} }
function AppComponent_Conditional_2_small_1004_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 388);
    i0.ɵɵtext(1, "O pasto de entrada \u00E9 obrigat\u00F3rio.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_1013_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0, " Valor unit\u00E1rio: ");
    i0.ɵɵelementStart(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(4, ". ");
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(3, 1, ctx_r1.valorUnitarioLote, "BRL"));
} }
function AppComponent_Conditional_2_For_1031_Template(rf, ctx) { if (rf & 1) {
    const _r59 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article")(1, "div")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "div", 390)(8, "span");
    i0.ɵɵtext(9, "Nota ");
    i0.ɵɵelementStart(10, "b");
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "span");
    i0.ɵɵtext(13, "Quantidade ");
    i0.ɵɵelementStart(14, "b");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "span");
    i0.ɵɵtext(17, "Valor ");
    i0.ɵɵelementStart(18, "b");
    i0.ɵɵtext(19);
    i0.ɵɵpipe(20, "currency");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(21, "div", 391)(22, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_For_1031_Template_button_click_22_listener() { const rascunho_r60 = i0.ɵɵrestoreView(_r59).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.editarRascunhoLote(rascunho_r60.id)); });
    i0.ɵɵtext(23, "Completar dados");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "button", 384);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_For_1031_Template_button_click_24_listener() { const rascunho_r60 = i0.ɵɵrestoreView(_r59).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.excluirRascunhoLote(rascunho_r60.id)); });
    i0.ɵɵtext(25, "Excluir");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const rascunho_r60 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵclassProp("current-draft", rascunho_r60.id === ctx_r1.rascunhoLoteAtualId);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(rascunho_r60.dados["fornecedor"] || "Fornecedor n\u00E3o identificado");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("", rascunho_r60.arquivo, " \u00B7 ", i0.ɵɵpipeBind2(6, 8, rascunho_r60.criadoEm, "dd/MM/yyyy HH:mm"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(rascunho_r60.dados["numeroNotaFiscal"] || "\u2014");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(rascunho_r60.dados["quantidade"] || "\u2014");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(rascunho_r60.dados["valorCompra"] ? i0.ɵɵpipeBind2(20, 11, rascunho_r60.dados["valorCompra"], "BRL") : "Pendente");
} }
function AppComponent_Conditional_2_ForEmpty_1032_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 174);
    i0.ɵɵtext(1, "Nenhuma entrada em lote aguardando confirma\u00E7\u00E3o.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_1034_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 412)(1, "strong");
    i0.ɵɵtext(2, "Revise o formul\u00E1rio antes de salvar.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "span");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("Campos obrigat\u00F3rios pendentes: ", ctx_r1.camposObrigatoriosPendentes.join(", "), ".");
} }
function AppComponent_Conditional_2_Conditional_1034_small_12_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 388);
    i0.ɵɵtext(1, "O n\u00FAmero do brinco \u00E9 obrigat\u00F3rio.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_1034_small_29_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 388);
    i0.ɵɵtext(1, "A esp\u00E9cie \u00E9 obrigat\u00F3ria.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_1034_small_54_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 388);
    i0.ɵɵtext(1, "O sexo \u00E9 obrigat\u00F3rio.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_1034_Conditional_77_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Data de vencimento *");
    i0.ɵɵelement(2, "input", 426);
    i0.ɵɵelementStart(3, "small");
    i0.ɵɵtext(4, "Ser\u00E1 criada uma obriga\u00E7\u00E3o no financeiro.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_1034_Conditional_77_Conditional_7_For_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const conta_r62 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", conta_r62.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", conta_r62.nome, " \u2014 ", conta_r62.banco);
} }
function AppComponent_Conditional_2_Conditional_1034_Conditional_77_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Conta de pagamento *");
    i0.ɵɵelementStart(2, "select", 427)(3, "option", 17);
    i0.ɵɵtext(4, "Selecione");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(5, AppComponent_Conditional_2_Conditional_1034_Conditional_77_Conditional_7_For_6_Template, 2, 3, "option", 17, _forTrack0);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.contasBancarias);
} }
function AppComponent_Conditional_2_Conditional_1034_Conditional_77_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Data da compra *");
    i0.ɵɵelement(2, "input", 424);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(3, AppComponent_Conditional_2_Conditional_1034_Conditional_77_Conditional_3_Template, 5, 0, "label");
    i0.ɵɵelementStart(4, "label");
    i0.ɵɵtext(5, "Valor da compra *");
    i0.ɵɵelement(6, "input", 425);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(7, AppComponent_Conditional_2_Conditional_1034_Conditional_77_Conditional_7_Template, 7, 1, "label");
    i0.ɵɵelementStart(8, "label");
    i0.ɵɵtext(9, "Fornecedor *");
    i0.ɵɵelement(10, "input", 227);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "label");
    i0.ɵɵtext(12, "N\u00FAmero da nota fiscal");
    i0.ɵɵelement(13, "input", 228);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(!ctx_r1.editandoId ? 3 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵconditional(!ctx_r1.editandoId ? 7 : -1);
} }
function AppComponent_Conditional_2_Conditional_1034_small_90_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 388);
    i0.ɵɵtext(1, "O status \u00E9 obrigat\u00F3rio.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_1034_Conditional_91_For_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const conta_r63 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", conta_r63.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", conta_r63.nome, " \u2014 ", conta_r63.banco);
} }
function AppComponent_Conditional_2_Conditional_1034_Conditional_91_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Valor da venda *");
    i0.ɵɵelement(2, "input", 411);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "label");
    i0.ɵɵtext(4, "Conta de recebimento *");
    i0.ɵɵelementStart(5, "select", 160)(6, "option", 17);
    i0.ɵɵtext(7, "Selecione");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(8, AppComponent_Conditional_2_Conditional_1034_Conditional_91_For_9_Template, 2, 3, "option", 17, _forTrack0);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.contasBancarias);
} }
function AppComponent_Conditional_2_Conditional_1034_For_98_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const area_r64 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", area_r64.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", area_r64.nome, " \u2014 ", area_r64.inscricao);
} }
function AppComponent_Conditional_2_Conditional_1034_For_105_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const pasto_r65 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", pasto_r65.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(pasto_r65.nome);
} }
function AppComponent_Conditional_2_Conditional_1034_small_106_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "small", 388);
    i0.ɵɵtext(1, "O pasto \u00E9 obrigat\u00F3rio.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_1034_Template(rf, ctx) { if (rf & 1) {
    const _r61 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 79)(1, "div")(2, "h2");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5, "Os campos marcados com * s\u00E3o obrigat\u00F3rios.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(6, "form", 9);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Conditional_1034_Template_form_ngSubmit_6_listener() { i0.ɵɵrestoreView(_r61); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.salvar()); });
    i0.ɵɵconditionalCreate(7, AppComponent_Conditional_2_Conditional_1034_Conditional_7_Template, 5, 1, "div", 412);
    i0.ɵɵelementStart(8, "div", 80)(9, "label");
    i0.ɵɵtext(10, "Brinco *");
    i0.ɵɵelement(11, "input", 413);
    i0.ɵɵtemplate(12, AppComponent_Conditional_2_Conditional_1034_small_12_Template, 2, 0, "small", 157);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "label");
    i0.ɵɵtext(14, "Nome");
    i0.ɵɵelement(15, "input", 414);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "label");
    i0.ɵɵtext(17, "Esp\u00E9cie *");
    i0.ɵɵelementStart(18, "select", 415)(19, "option");
    i0.ɵɵtext(20, "Bovino");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "option");
    i0.ɵɵtext(22, "Equino");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "option");
    i0.ɵɵtext(24, "Ovino");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "option");
    i0.ɵɵtext(26, "Caprino");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "option");
    i0.ɵɵtext(28, "Su\u00EDno");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(29, AppComponent_Conditional_2_Conditional_1034_small_29_Template, 2, 0, "small", 157);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "label");
    i0.ɵɵtext(31, "Ra\u00E7a");
    i0.ɵɵelementStart(32, "select", 208)(33, "option", 178);
    i0.ɵɵtext(34, "Selecione");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(35, "option", 209);
    i0.ɵɵtext(36, "Nelore");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(37, "option", 210);
    i0.ɵɵtext(38, "Nelorado");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(39, "option", 211);
    i0.ɵɵtext(40, "Nelorada");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(41, "option", 212);
    i0.ɵɵtext(42, "Ccruzado");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(43, "option", 213);
    i0.ɵɵtext(44, "Cruzada");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(45, "option", 214);
    i0.ɵɵtext(46, "Cruzamento Ind");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(47, "label");
    i0.ɵɵtext(48, "Sexo *");
    i0.ɵɵelementStart(49, "select", 416)(50, "option", 216);
    i0.ɵɵtext(51, "F\u00EAmea");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(52, "option", 217);
    i0.ɵɵtext(53, "Macho");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(54, AppComponent_Conditional_2_Conditional_1034_small_54_Template, 2, 0, "small", 157);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(55, "label");
    i0.ɵɵtext(56, "Origem do animal *");
    i0.ɵɵelementStart(57, "select", 417);
    i0.ɵɵlistener("change", function AppComponent_Conditional_2_Conditional_1034_Template_select_change_57_listener() { i0.ɵɵrestoreView(_r61); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.alterarOrigemAnimal()); });
    i0.ɵɵelementStart(58, "option", 418);
    i0.ɵɵtext(59, "Compra");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(60, "option", 419);
    i0.ɵɵtext(61, "Nascimento na fazenda");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(62, "option", 420);
    i0.ɵɵtext(63, "Doa\u00E7\u00E3o");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(64, "small");
    i0.ɵɵtext(65, "Somente a origem Compra gera movimenta\u00E7\u00E3o financeira.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(66, "label");
    i0.ɵɵtext(67, "Data de nascimento");
    i0.ɵɵelement(68, "input", 218);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(69, "label");
    i0.ɵɵtext(70, "Idade (meses)");
    i0.ɵɵelement(71, "input", 219);
    i0.ɵɵelementStart(72, "small");
    i0.ɵɵtext(73, "Calculada pela data de nascimento.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(74, "label");
    i0.ɵɵtext(75, "Faixa et\u00E1ria");
    i0.ɵɵelement(76, "input", 220);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(77, AppComponent_Conditional_2_Conditional_1034_Conditional_77_Template, 14, 2);
    i0.ɵɵelementStart(78, "label");
    i0.ɵɵtext(79, "Peso (kg)");
    i0.ɵɵelement(80, "input", 421);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(81, "label");
    i0.ɵɵtext(82, "Status *");
    i0.ɵɵelementStart(83, "select", 229)(84, "option", 230);
    i0.ɵɵtext(85, "Ativo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(86, "option", 231);
    i0.ɵɵtext(87, "Vendido");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(88, "option", 232);
    i0.ɵɵtext(89, "Morto");
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(90, AppComponent_Conditional_2_Conditional_1034_small_90_Template, 2, 0, "small", 157);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(91, AppComponent_Conditional_2_Conditional_1034_Conditional_91_Template, 10, 1);
    i0.ɵɵelementStart(92, "label");
    i0.ɵɵtext(93, "Inscri\u00E7\u00E3o do produtor *");
    i0.ɵɵelementStart(94, "select", 422);
    i0.ɵɵlistener("change", function AppComponent_Conditional_2_Conditional_1034_Template_select_change_94_listener() { i0.ɵɵrestoreView(_r61); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.formulario.controls.pastoId.setValue(null)); });
    i0.ɵɵelementStart(95, "option", 17);
    i0.ɵɵtext(96, "Selecione a inscri\u00E7\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(97, AppComponent_Conditional_2_Conditional_1034_For_98_Template, 2, 3, "option", 17, _forTrack0);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(99, "label");
    i0.ɵɵtext(100, "Pasto *");
    i0.ɵɵelementStart(101, "select", 234)(102, "option", 17);
    i0.ɵɵtext(103, "Selecione o pasto");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(104, AppComponent_Conditional_2_Conditional_1034_For_105_Template, 2, 2, "option", 17, _forTrack0);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(106, AppComponent_Conditional_2_Conditional_1034_small_106_Template, 2, 0, "small", 157);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(107, "label", 127);
    i0.ɵɵtext(108, "Observa\u00E7\u00F5es");
    i0.ɵɵelement(109, "textarea", 423);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(110, "div", 84)(111, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1034_Template_button_click_111_listener() { i0.ɵɵrestoreView(_r61); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.cancelarEdicao()); });
    i0.ɵɵtext(112, "Cancelar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(113, "button", 170);
    i0.ɵɵtext(114);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.editandoId ? "Editar animal" : "Novo animal");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("formGroup", ctx_r1.formulario);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.tentouSalvar && ctx_r1.camposObrigatoriosPendentes.length ? 7 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("invalid-field", ctx_r1.formulario.controls.brinco.touched && ctx_r1.formulario.controls.brinco.invalid);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r1.formulario.controls.brinco.touched && ctx_r1.formulario.controls.brinco.invalid);
    i0.ɵɵadvance(4);
    i0.ɵɵclassProp("invalid-field", ctx_r1.formulario.controls.especie.touched && ctx_r1.formulario.controls.especie.invalid);
    i0.ɵɵadvance(13);
    i0.ɵɵproperty("ngIf", ctx_r1.formulario.controls.especie.touched && ctx_r1.formulario.controls.especie.invalid);
    i0.ɵɵadvance(18);
    i0.ɵɵclassProp("invalid-field", ctx_r1.formulario.controls.sexo.touched && ctx_r1.formulario.controls.sexo.invalid);
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("ngIf", ctx_r1.formulario.controls.sexo.touched && ctx_r1.formulario.controls.sexo.invalid);
    i0.ɵɵadvance();
    i0.ɵɵclassProp("invalid-field", ctx_r1.formulario.controls.origem.touched && ctx_r1.formulario.controls.origem.invalid);
    i0.ɵɵadvance(16);
    i0.ɵɵproperty("value", ctx_r1.idadeMeses ?? "");
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("value", ctx_r1.faixaIdade);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.formulario.controls.origem.value === "COMPRA" ? 77 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵclassProp("invalid-field", ctx_r1.formulario.controls.status.touched && ctx_r1.formulario.controls.status.invalid);
    i0.ɵɵadvance(9);
    i0.ɵɵproperty("ngIf", ctx_r1.formulario.controls.status.touched && ctx_r1.formulario.controls.status.invalid);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.formulario.controls.status.value === "VENDIDO" ? 91 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.areas);
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("invalid-field", ctx_r1.formulario.controls.pastoId.touched && ctx_r1.formulario.controls.pastoId.invalid);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", !ctx_r1.formulario.controls.areaId.value);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.pastosProprietarioAnimal);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.formulario.controls.pastoId.touched && ctx_r1.formulario.controls.pastoId.invalid);
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("disabled", ctx_r1.salvando);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.salvando ? "Salvando..." : ctx_r1.editandoId ? "Salvar altera\u00E7\u00F5es" : "Cadastrar animal");
} }
function AppComponent_Conditional_2_Conditional_1035_For_38_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r67 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr", 431)(1, "td")(2, "button", 432);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1035_For_38_Conditional_0_Template_button_click_2_listener() { i0.ɵɵrestoreView(_r67); const grupo_r68 = i0.ɵɵnextContext().$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.alternarLote(grupo_r68.chave)); });
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "td");
    i0.ɵɵtext(7);
    i0.ɵɵelementStart(8, "small");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "td");
    i0.ɵɵtext(11);
    i0.ɵɵelementStart(12, "small");
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "td");
    i0.ɵɵtext(15);
    i0.ɵɵpipe(16, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "td");
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "td", 75)(20, "strong");
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(22, "td", 75);
    i0.ɵɵtext(23);
    i0.ɵɵpipe(24, "currency");
    i0.ɵɵelementStart(25, "small");
    i0.ɵɵtext(26, "Valor total do lote");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(27, "td")(28, "span", 433);
    i0.ɵɵtext(29, "Lote");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(30, "td");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const grupo_r68 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵattribute("aria-expanded", ctx_r1.lotesAbertos.has(grupo_r68.chave))("aria-label", ctx_r1.lotesAbertos.has(grupo_r68.chave) ? "Fechar lote" : "Abrir lote");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.lotesAbertos.has(grupo_r68.chave) ? "\u25BE" : "\u25B8");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Lote ", grupo_r68.prefixo);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(grupo_r68.animais[0].areaNome);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(grupo_r68.animais[0].pastoNome);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(grupo_r68.animais[0].especie);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(grupo_r68.animais[0].raca || "Ra\u00E7a n\u00E3o informada");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(grupo_r68.animais[0].dataCompra ? i0.ɵɵpipeBind2(16, 12, grupo_r68.animais[0].dataCompra, "dd/MM/yyyy") : "\u2014");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(grupo_r68.animais[0].numeroNotaFiscal || "\u2014");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(grupo_r68.animais.length);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.valorTotalGrupo(grupo_r68.animais) !== null ? i0.ɵɵpipeBind2(24, 15, ctx_r1.valorTotalGrupo(grupo_r68.animais), "BRL") : "\u2014");
} }
function AppComponent_Conditional_2_Conditional_1035_For_38_Conditional_1_For_1_Conditional_34_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr", 434)(1, "td", 435)(2, "div")(3, "span")(4, "small");
    i0.ɵɵtext(5, "Sexo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "strong");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "span")(9, "small");
    i0.ɵɵtext(10, "Nascimento");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "strong");
    i0.ɵɵtext(12);
    i0.ɵɵpipe(13, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "span")(15, "small");
    i0.ɵɵtext(16, "Idade");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "strong");
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "span")(20, "small");
    i0.ɵɵtext(21, "Faixa et\u00E1ria");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "strong");
    i0.ɵɵtext(23);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(24, "span")(25, "small");
    i0.ɵɵtext(26, "Data da compra");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "strong");
    i0.ɵɵtext(28);
    i0.ɵɵpipe(29, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(30, "span")(31, "small");
    i0.ɵɵtext(32, "Valor unit\u00E1rio");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(33, "strong");
    i0.ɵɵtext(34);
    i0.ɵɵpipe(35, "currency");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(36, "span")(37, "small");
    i0.ɵɵtext(38, "Fornecedor");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(39, "strong");
    i0.ɵɵtext(40);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(41, "span")(42, "small");
    i0.ɵɵtext(43, "Nota fiscal");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(44, "strong");
    i0.ɵɵtext(45);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(46, "span")(47, "small");
    i0.ɵɵtext(48, "Peso");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(49, "strong");
    i0.ɵɵtext(50);
    i0.ɵɵpipe(51, "number");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(52, "span")(53, "small");
    i0.ɵɵtext(54, "Inscri\u00E7\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(55, "strong");
    i0.ɵɵtext(56);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(57, "span", 436)(58, "small");
    i0.ɵɵtext(59, "Observa\u00E7\u00F5es");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(60, "strong");
    i0.ɵɵtext(61);
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const animal_r70 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(animal_r70.sexo === "F" ? "F\u00EAmea" : "Macho");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(animal_r70.dataNascimento ? i0.ɵɵpipeBind2(13, 11, animal_r70.dataNascimento, "dd/MM/yyyy") : "N\u00E3o informado");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r1.idadeMesesAnimal(animal_r70) !== null ? ctx_r1.idadeMesesAnimal(animal_r70) + " meses" : "N\u00E3o informada");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.faixaIdadeAnimal(animal_r70) || "N\u00E3o informada");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(animal_r70.dataCompra ? i0.ɵɵpipeBind2(29, 14, animal_r70.dataCompra, "dd/MM/yyyy") : "N\u00E3o informada");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(animal_r70.valorCompra ? i0.ɵɵpipeBind2(35, 17, animal_r70.valorCompra, "BRL") : "N\u00E3o informado");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(animal_r70.fornecedor || "N\u00E3o informado");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(animal_r70.numeroNotaFiscal || "N\u00E3o informada");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(animal_r70.peso ? i0.ɵɵpipeBind2(51, 20, animal_r70.peso, "1.0-2") + " kg" : "N\u00E3o informado");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(animal_r70.inscricao);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(animal_r70.observacoes || "Nenhuma observa\u00E7\u00E3o");
} }
function AppComponent_Conditional_2_Conditional_1035_For_38_Conditional_1_For_1_Template(rf, ctx) { if (rf & 1) {
    const _r69 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "small");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "td");
    i0.ɵɵtext(7);
    i0.ɵɵelementStart(8, "small");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(10, "td");
    i0.ɵɵtext(11);
    i0.ɵɵelementStart(12, "small");
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "td");
    i0.ɵɵtext(15);
    i0.ɵɵpipe(16, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "td");
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "td", 75);
    i0.ɵɵtext(20, "1");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "td", 75);
    i0.ɵɵtext(22);
    i0.ɵɵpipe(23, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "td")(25, "span", 338);
    i0.ɵɵtext(26);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(27, "td", 339)(28, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1035_For_38_Conditional_1_For_1_Template_button_click_28_listener() { const animal_r70 = i0.ɵɵrestoreView(_r69).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.visualizarAnimal(animal_r70)); });
    i0.ɵɵtext(29);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1035_For_38_Conditional_1_For_1_Template_button_click_30_listener() { const animal_r70 = i0.ɵɵrestoreView(_r69).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.editar(animal_r70)); });
    i0.ɵɵtext(31, "Alterar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "button", 395);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1035_For_38_Conditional_1_For_1_Template_button_click_32_listener() { const animal_r70 = i0.ɵɵrestoreView(_r69).$implicit; const ctx_r1 = i0.ɵɵnextContext(5); return i0.ɵɵresetView(ctx_r1.excluir(animal_r70)); });
    i0.ɵɵtext(33, "Excluir");
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(34, AppComponent_Conditional_2_Conditional_1035_For_38_Conditional_1_For_1_Conditional_34_Template, 62, 23, "tr", 434);
} if (rf & 2) {
    const animal_r70 = ctx.$implicit;
    const grupo_r68 = i0.ɵɵnextContext(2).$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵclassProp("batch-animal-row", grupo_r68.ehLote);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(animal_r70.nome || "Sem nome");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Brinco ", animal_r70.brinco);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r70.areaNome);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r70.pastoNome);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r70.especie);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r70.raca || "Ra\u00E7a n\u00E3o informada");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r70.dataCompra ? i0.ɵɵpipeBind2(16, 16, animal_r70.dataCompra, "dd/MM/yyyy") : "\u2014");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(animal_r70.numeroNotaFiscal || "\u2014");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(animal_r70.valorCompra !== null && animal_r70.valorCompra !== undefined ? i0.ɵɵpipeBind2(23, 19, animal_r70.valorCompra, "BRL") : "\u2014");
    i0.ɵɵadvance(3);
    i0.ɵɵclassMap("badge " + animal_r70.status.toLowerCase());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.statusLabel(animal_r70.status));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.animalVisualizadoId === animal_r70.id ? "Ocultar" : "Visualizar");
    i0.ɵɵadvance(5);
    i0.ɵɵconditional(ctx_r1.animalVisualizadoId === animal_r70.id ? 34 : -1);
} }
function AppComponent_Conditional_2_Conditional_1035_For_38_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵrepeaterCreate(0, AppComponent_Conditional_2_Conditional_1035_For_38_Conditional_1_For_1_Template, 35, 22, null, null, _forTrack0);
} if (rf & 2) {
    const grupo_r68 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵrepeater(grupo_r68.animais);
} }
function AppComponent_Conditional_2_Conditional_1035_For_38_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, AppComponent_Conditional_2_Conditional_1035_For_38_Conditional_0_Template, 31, 18, "tr", 431);
    i0.ɵɵconditionalCreate(1, AppComponent_Conditional_2_Conditional_1035_For_38_Conditional_1_Template, 2, 0);
} if (rf & 2) {
    const grupo_r68 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵconditional(grupo_r68.ehLote ? 0 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(!grupo_r68.ehLote || ctx_r1.lotesAbertos.has(grupo_r68.chave) ? 1 : -1);
} }
function AppComponent_Conditional_2_Conditional_1035_ForEmpty_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 437);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.carregando ? "Carregando..." : "Nenhum animal encontrado.");
} }
function AppComponent_Conditional_2_Conditional_1035_Template(rf, ctx) { if (rf & 1) {
    const _r66 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 240)(1, "div", 73)(2, "div")(3, "h2");
    i0.ɵɵtext(4, "Visualizar ou alterar animais");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6, "Inclui animais cadastrados individualmente e por lote.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "div", 428)(8, "form", 429);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Conditional_1035_Template_form_ngSubmit_8_listener() { i0.ɵɵrestoreView(_r66); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.listar()); });
    i0.ɵɵelementStart(9, "input", 430);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Conditional_1035_Template_input_ngModelChange_9_listener($event) { i0.ɵɵrestoreView(_r66); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.busca, $event) || (ctx_r1.busca = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "button", 147);
    i0.ɵɵtext(11, "Buscar");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "button", 296);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1035_Template_button_click_12_listener() { i0.ɵɵrestoreView(_r66); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.novoAnimal()); });
    i0.ɵɵtext(13, "+ Novo Animal");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(14, "div", 97)(15, "table")(16, "thead")(17, "tr")(18, "th");
    i0.ɵɵtext(19, "Animal");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "th");
    i0.ɵɵtext(21, "\u00C1rea / pasto");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "th");
    i0.ɵɵtext(23, "Esp\u00E9cie / ra\u00E7a");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "th");
    i0.ɵɵtext(25, "Data de aquisi\u00E7\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "th");
    i0.ɵɵtext(27, "Nota fiscal");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "th", 75);
    i0.ɵɵtext(29, "Quantidade");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "th", 75);
    i0.ɵɵtext(31, "Valor");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "th");
    i0.ɵɵtext(33, "Status");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "th", 75);
    i0.ɵɵtext(35, "Op\u00E7\u00F5es");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(36, "tbody");
    i0.ɵɵrepeaterCreate(37, AppComponent_Conditional_2_Conditional_1035_For_38_Template, 2, 2, null, null, _forTrack8, false, AppComponent_Conditional_2_Conditional_1035_ForEmpty_39_Template, 3, 1, "tr");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(9);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.busca);
    i0.ɵɵproperty("ngModelOptions", i0.ɵɵpureFunction0(3, _c0));
    i0.ɵɵadvance(28);
    i0.ɵɵrepeater(ctx_r1.gruposAnimais);
} }
function AppComponent_Conditional_2_Conditional_1054_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 7);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.erroControle);
} }
function AppComponent_Conditional_2_Conditional_1055_For_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "td", 441);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "td", 442);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "td", 75)(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const linha_r72 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(3, 4, linha_r72.data, "dd/MM/yyyy"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(linha_r72.entradas);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(linha_r72.saidas);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(linha_r72.saldo);
} }
function AppComponent_Conditional_2_Conditional_1055_ForEmpty_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 334);
    i0.ɵɵtext(2, "Nenhuma movimenta\u00E7\u00E3o no per\u00EDodo informado.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_1055_Conditional_26_For_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "td");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "td");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "td", 75)(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const linha_r73 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(3, 4, linha_r73.data, "dd/MM/yyyy"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.resumoFaixasControle(linha_r73.machos));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.resumoFaixasControle(linha_r73.femeas));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(linha_r73.saldo);
} }
function AppComponent_Conditional_2_Conditional_1055_Conditional_26_ForEmpty_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 334);
    i0.ɵɵtext(2, "Nenhuma movimenta\u00E7\u00E3o no per\u00EDodo informado.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_1055_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 97)(1, "table", 443)(2, "thead")(3, "tr")(4, "th");
    i0.ɵɵtext(5, "Data");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "th");
    i0.ɵɵtext(7, "Machos por faixa et\u00E1ria");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "th");
    i0.ɵɵtext(9, "F\u00EAmeas por faixa et\u00E1ria");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "th", 75);
    i0.ɵɵtext(11, "Saldo final do dia");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(12, "tbody");
    i0.ɵɵrepeaterCreate(13, AppComponent_Conditional_2_Conditional_1055_Conditional_26_For_14_Template, 11, 7, "tr", null, _forTrack6, false, AppComponent_Conditional_2_Conditional_1055_Conditional_26_ForEmpty_15_Template, 3, 0, "tr");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(13);
    i0.ɵɵrepeater(ctx_r1.controleAnimais.linhas);
} }
function AppComponent_Conditional_2_Conditional_1055_Template(rf, ctx) { if (rf & 1) {
    const _r71 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 438)(1, "span");
    i0.ɵɵtext(2, "Saldo anterior ao per\u00EDodo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "small");
    i0.ɵɵtext(6, "animal(is)");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "div", 97)(8, "table", 439)(9, "thead")(10, "tr")(11, "th");
    i0.ɵɵtext(12, "Data");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "th", 75);
    i0.ɵɵtext(14, "Entradas (compras)");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "th", 75);
    i0.ɵɵtext(16, "Sa\u00EDdas (vendas)");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "th", 75);
    i0.ɵɵtext(18, "Saldo final do dia");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(19, "tbody");
    i0.ɵɵrepeaterCreate(20, AppComponent_Conditional_2_Conditional_1055_For_21_Template, 11, 7, "tr", null, _forTrack6, false, AppComponent_Conditional_2_Conditional_1055_ForEmpty_22_Template, 3, 0, "tr");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(23, "div", 440)(24, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1055_Template_button_click_24_listener() { i0.ɵɵrestoreView(_r71); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.exibirControleFaixas = !ctx_r1.exibirControleFaixas); });
    i0.ɵɵtext(25);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(26, AppComponent_Conditional_2_Conditional_1055_Conditional_26_Template, 16, 1, "div", 97);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.controleAnimais.saldoAnterior);
    i0.ɵɵadvance(16);
    i0.ɵɵrepeater(ctx_r1.controleAnimais.linhas);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.exibirControleFaixas ? "Ocultar saldo por sexo e idade" : "Ver saldo por sexo e idade");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.exibirControleFaixas ? 26 : -1);
} }
function AppComponent_Conditional_2_For_1072_For_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "td", 75);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "td", 75);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "td", 75)(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const faixa_r74 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(faixa_r74.faixa);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(faixa_r74.femeas);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(faixa_r74.machos);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(faixa_r74.total);
} }
function AppComponent_Conditional_2_For_1072_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 250)(1, "div", 444)(2, "span")(3, "small");
    i0.ɵɵtext(4, "Inscri\u00E7\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h3");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementStart(11, "small");
    i0.ɵɵtext(12, "animais");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(13, "div", 97)(14, "table", 443)(15, "thead")(16, "tr")(17, "th");
    i0.ɵɵtext(18, "Faixa de idade");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "th", 75);
    i0.ɵɵtext(20, "F\u00EAmeas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "th", 75);
    i0.ɵɵtext(22, "Machos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "th", 75);
    i0.ɵɵtext(24, "Total");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(25, "tbody");
    i0.ɵɵrepeaterCreate(26, AppComponent_Conditional_2_For_1072_For_27_Template, 11, 4, "tr", null, _forTrack7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "tfoot")(29, "tr")(30, "td")(31, "strong");
    i0.ɵɵtext(32, "Total da inscri\u00E7\u00E3o");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(33, "td", 75)(34, "strong");
    i0.ɵɵtext(35);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(36, "td", 75)(37, "strong");
    i0.ɵɵtext(38);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(39, "td", 75)(40, "strong");
    i0.ɵɵtext(41);
    i0.ɵɵelementEnd()()()()()()();
} if (rf & 2) {
    const estoque_r75 = ctx.$implicit;
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(estoque_r75.inscricao);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(estoque_r75.areaNome);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(estoque_r75.total);
    i0.ɵɵadvance(16);
    i0.ɵɵrepeater(estoque_r75.faixas);
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate(estoque_r75.femeas);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(estoque_r75.machos);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(estoque_r75.total);
} }
function AppComponent_Conditional_2_ForEmpty_1073_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 167);
    i0.ɵɵtext(1, "Nenhum animal ativo encontrado nas inscri\u00E7\u00F5es.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_1074_For_27_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "td", 75);
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "td", 75);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "td", 75)(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const faixa_r76 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(faixa_r76.faixa);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(faixa_r76.femeas);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(faixa_r76.machos);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(faixa_r76.total);
} }
function AppComponent_Conditional_2_Conditional_1074_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 251)(1, "div", 444)(2, "span")(3, "small");
    i0.ɵɵtext(4, "Consolidado geral");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "h3");
    i0.ɵɵtext(6, "Todas as Inscri\u00E7\u00F5es");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "p");
    i0.ɵɵtext(8, "Estoque ativo de toda a propriedade");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementStart(11, "small");
    i0.ɵɵtext(12, "animais");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(13, "div", 97)(14, "table", 443)(15, "thead")(16, "tr")(17, "th");
    i0.ɵɵtext(18, "Faixa de idade");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "th", 75);
    i0.ɵɵtext(20, "F\u00EAmeas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "th", 75);
    i0.ɵɵtext(22, "Machos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "th", 75);
    i0.ɵɵtext(24, "Total");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(25, "tbody");
    i0.ɵɵrepeaterCreate(26, AppComponent_Conditional_2_Conditional_1074_For_27_Template, 11, 4, "tr", null, _forTrack7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "tfoot")(29, "tr")(30, "td")(31, "strong");
    i0.ɵɵtext(32, "Total geral");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(33, "td", 75)(34, "strong");
    i0.ɵɵtext(35);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(36, "td", 75)(37, "strong");
    i0.ɵɵtext(38);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(39, "td", 75)(40, "strong");
    i0.ɵɵtext(41);
    i0.ɵɵelementEnd()()()()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(10);
    i0.ɵɵtextInterpolate(ctx_r1.estoqueTodasInscricoes.total);
    i0.ɵɵadvance(16);
    i0.ɵɵrepeater(ctx_r1.estoqueTodasInscricoes.faixas);
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate(ctx_r1.estoqueTodasInscricoes.femeas);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.estoqueTodasInscricoes.machos);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.estoqueTodasInscricoes.total);
} }
function AppComponent_Conditional_2_For_1090_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const area_r77 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", area_r77.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", area_r77.nome, " \u2014 ", area_r77.inscricao);
} }
function AppComponent_Conditional_2_For_1127_For_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementStart(2, "b");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r79 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", item_r79.faixa, ": ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r79.total);
} }
function AppComponent_Conditional_2_For_1127_ForEmpty_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "\u2014");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_For_1127_For_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵelementStart(2, "b");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r80 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", item_r80.faixa, ": ");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r80.total);
} }
function AppComponent_Conditional_2_For_1127_ForEmpty_11_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "\u2014");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_For_1127_Conditional_18_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Carregando animais...");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_For_1127_Conditional_18_For_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article")(1, "span")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "small");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "span")(7, "small");
    i0.ɵɵtext(8, "Sexo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "span")(12, "small");
    i0.ɵɵtext(13, "Idade");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "strong");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "span")(17, "small");
    i0.ɵɵtext(18, "Faixa et\u00E1ria");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "strong");
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const animal_r82 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(4);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(animal_r82.nome || "Sem nome");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Brinco ", animal_r82.brinco);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(animal_r82.sexo === "M" ? "Macho" : "F\u00EAmea");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.idadeMesesAnimal(animal_r82) !== null ? ctx_r1.idadeMesesAnimal(animal_r82) + " meses" : "N\u00E3o informada");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.faixaIdadeAnimal(animal_r82) || "N\u00E3o informada");
} }
function AppComponent_Conditional_2_For_1127_Conditional_18_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Nenhum animal vinculado a este pasto.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_For_1127_Conditional_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr", 446)(1, "td", 447)(2, "h4", 448);
    i0.ɵɵtext(3, "Rela\u00E7\u00E3o dos animais ");
    i0.ɵɵelementStart(4, "b");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "div", 449);
    i0.ɵɵconditionalCreate(7, AppComponent_Conditional_2_For_1127_Conditional_18_Conditional_7_Template, 2, 0, "p");
    i0.ɵɵrepeaterCreate(8, AppComponent_Conditional_2_For_1127_Conditional_18_For_9_Template, 21, 5, "article", null, _forTrack0);
    i0.ɵɵconditionalCreate(10, AppComponent_Conditional_2_For_1127_Conditional_18_Conditional_10_Template, 2, 0, "p");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.animaisPastoRelatorio.length);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.carregandoAnimaisPastoRelatorio ? 7 : -1);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.animaisPastoRelatorio);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(!ctx_r1.carregandoAnimaisPastoRelatorio && !ctx_r1.animaisPastoRelatorio.length ? 10 : -1);
} }
function AppComponent_Conditional_2_For_1127_Template(rf, ctx) { if (rf & 1) {
    const _r78 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "td", 333);
    i0.ɵɵrepeaterCreate(5, AppComponent_Conditional_2_For_1127_For_6_Template, 4, 2, "span", null, _forTrack7, false, AppComponent_Conditional_2_For_1127_ForEmpty_7_Template, 2, 0, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "td", 333);
    i0.ɵɵrepeaterCreate(9, AppComponent_Conditional_2_For_1127_For_10_Template, 4, 2, "span", null, _forTrack7, false, AppComponent_Conditional_2_For_1127_ForEmpty_11_Template, 2, 0, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "td", 75)(13, "strong");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(15, "td", 75)(16, "button", 445);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_For_1127_Template_button_click_16_listener() { const pasto_r81 = i0.ɵɵrestoreView(_r78).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.visualizarAnimaisPasto(pasto_r81)); });
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(18, AppComponent_Conditional_2_For_1127_Conditional_18_Template, 11, 3, "tr", 446);
} if (rf & 2) {
    const pasto_r81 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(pasto_r81.pastoNome);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.resumoIdadePastoTabela(pasto_r81.pastoId, "F"));
    i0.ɵɵadvance(4);
    i0.ɵɵrepeater(ctx_r1.resumoIdadePastoTabela(pasto_r81.pastoId, "M"));
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(pasto_r81.total);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.pastoRelatorioExpandidoId === pasto_r81.pastoId.toString() ? "Fechar" : "Abrir animais");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.pastoRelatorioExpandidoId === pasto_r81.pastoId.toString() ? 18 : -1);
} }
function AppComponent_Conditional_2_ForEmpty_1128_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 340);
    i0.ɵɵtext(2, "Nenhum pasto encontrado para o filtro.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_1132_For_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "td")(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "small");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(9, "td", 75);
    i0.ɵɵtext(10);
    i0.ɵɵpipe(11, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "td");
    i0.ɵɵtext(13);
    i0.ɵɵelementStart(14, "small");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "td");
    i0.ɵɵtext(17);
    i0.ɵɵelementStart(18, "small");
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(20, "td");
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r83 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(3, 9, item_r83.movimentadoEm, "dd/MM/yyyy HH:mm"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(item_r83.animalNome || "Sem nome");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Brinco ", item_r83.brinco);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r83.valorCompra !== null && item_r83.valorCompra !== undefined ? i0.ɵɵpipeBind2(11, 12, item_r83.valorCompra, "BRL") : "\u2014");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(item_r83.pastoOrigem || "\u2014");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r83.inscricaoOrigem || "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r83.pastoDestino || "\u2014");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r83.inscricaoDestino || "");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r83.observacao);
} }
function AppComponent_Conditional_2_Conditional_1132_ForEmpty_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 393);
    i0.ɵɵtext(2, "Nenhuma movimenta\u00E7\u00E3o encontrada no per\u00EDodo.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_1132_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 257)(1, "h3");
    i0.ɵɵtext(2, "Hist\u00F3rico de movimenta\u00E7\u00F5es");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 97)(4, "table", 450)(5, "thead")(6, "tr")(7, "th");
    i0.ɵɵtext(8, "Data");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "th");
    i0.ɵɵtext(10, "Animal");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "th", 75);
    i0.ɵɵtext(12, "Valor da compra");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "th");
    i0.ɵɵtext(14, "Origem");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "th");
    i0.ɵɵtext(16, "Destino");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "th");
    i0.ɵɵtext(18, "Movimenta\u00E7\u00E3o");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(19, "tbody");
    i0.ɵɵrepeaterCreate(20, AppComponent_Conditional_2_Conditional_1132_For_21_Template, 22, 15, "tr", null, _forTrack0, false, AppComponent_Conditional_2_Conditional_1132_ForEmpty_22_Template, 3, 0, "tr");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(20);
    i0.ɵɵrepeater(ctx_r1.historico);
} }
function AppComponent_Conditional_2_Conditional_1134_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 260);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.erroFinanceiro);
} }
function AppComponent_Conditional_2_Conditional_1135_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 261);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.mensagemFinanceiro);
} }
function AppComponent_Conditional_2_Conditional_1167_Template(rf, ctx) { if (rf & 1) {
    const _r84 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1167_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r84); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.cancelarEdicaoConta()); });
    i0.ɵɵtext(1, "Cancelar");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_For_1172_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "em", 451);
    i0.ɵɵtext(1, "Principal");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_For_1172_Template(rf, ctx) { if (rf & 1) {
    const _r85 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "article")(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong");
    i0.ɵɵtext(4);
    i0.ɵɵconditionalCreate(5, AppComponent_Conditional_2_For_1172_Conditional_5_Template, 2, 0, "em", 451);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "small");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "b");
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_For_1172_Template_button_click_11_listener() { const conta_r86 = i0.ɵɵrestoreView(_r85).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.editarConta(conta_r86)); });
    i0.ɵɵtext(12, "Alterar dados");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const conta_r86 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(conta_r86.banco);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", conta_r86.nome, " ");
    i0.ɵɵadvance();
    i0.ɵɵconditional(conta_r86.principal ? 5 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("Ag. ", conta_r86.agencia || "\u2014", " \u00B7 Conta ", conta_r86.conta || "\u2014");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(10, 6, conta_r86.saldo, "BRL"));
} }
function AppComponent_Conditional_2_For_1206_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const conta_r87 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", conta_r87.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(conta_r87.nome);
} }
function AppComponent_Conditional_2_Conditional_1218_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "select", 279)(1, "option", 178);
    i0.ɵɵtext(2, "Selecione");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "option");
    i0.ɵɵtext(4, "Venda de animais");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "option");
    i0.ɵɵtext(6, "Bezerra");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "option");
    i0.ɵɵtext(8, "Novilha");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "option");
    i0.ɵɵtext(10, "Vaca");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "option");
    i0.ɵɵtext(12, "Bezerro");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "option");
    i0.ɵɵtext(14, "Garrote");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "option");
    i0.ɵɵtext(16, "Boi");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_1219_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "select", 279)(1, "option", 178);
    i0.ɵɵtext(2, "Selecione");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "option");
    i0.ɵɵtext(4, "Aquisi\u00E7\u00E3o de animais");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "option");
    i0.ɵɵtext(6, "Bezerro");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "option");
    i0.ɵɵtext(8, "Bezerra");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "option");
    i0.ɵɵtext(10, "Garrote");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "option");
    i0.ɵɵtext(12, "Novilha");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "option");
    i0.ɵɵtext(14, "Vaca");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "option");
    i0.ɵɵtext(16, "Boi");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_1220_For_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 179);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const categoria_r88 = ctx.$implicit;
    i0.ɵɵproperty("value", categoria_r88.nome);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(categoria_r88.nome);
} }
function AppComponent_Conditional_2_Conditional_1220_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "select", 279)(1, "option", 178);
    i0.ɵɵtext(2, "Selecione");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(3, AppComponent_Conditional_2_Conditional_1220_For_4_Template, 2, 2, "option", 179, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵrepeater(ctx_r1.categoriasDespesa);
} }
function AppComponent_Conditional_2_Conditional_1226_Conditional_3_For_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const categoria_r91 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", categoria_r91.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(categoria_r91.nome);
} }
function AppComponent_Conditional_2_Conditional_1226_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r90 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "select", 455);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Conditional_1226_Conditional_3_Template_select_ngModelChange_0_listener($event) { i0.ɵɵrestoreView(_r90); const ctx_r1 = i0.ɵɵnextContext(3); i0.ɵɵtwoWayBindingSet(ctx_r1.categoriaDespesaSelecionadaId, $event) || (ctx_r1.categoriaDespesaSelecionadaId = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function AppComponent_Conditional_2_Conditional_1226_Conditional_3_Template_select_ngModelChange_0_listener() { i0.ɵɵrestoreView(_r90); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.selecionarCategoriaDespesaParaEditar()); });
    i0.ɵɵelementStart(1, "option", 17);
    i0.ɵɵtext(2, "Escolha a categoria que deseja editar");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(3, AppComponent_Conditional_2_Conditional_1226_Conditional_3_For_4_Template, 2, 2, "option", 17, _forTrack0);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.categoriaDespesaSelecionadaId);
    i0.ɵɵproperty("ngModelOptions", i0.ɵɵpureFunction0(3, _c0));
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.categoriasDespesa);
} }
function AppComponent_Conditional_2_Conditional_1226_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    const _r92 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1226_Conditional_9_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r92); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.editarCategoriaDespesa()); });
    i0.ɵɵtext(1, "Editar categoria");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_1226_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    const _r93 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1226_Conditional_10_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r93); const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.cancelarEdicaoCategoriaDespesa()); });
    i0.ɵɵtext(1, "Cancelar edi\u00E7\u00E3o");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_1226_Template(rf, ctx) { if (rf & 1) {
    const _r89 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "label", 281)(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(3, AppComponent_Conditional_2_Conditional_1226_Conditional_3_Template, 5, 4, "select", 452);
    i0.ɵɵelementStart(4, "div")(5, "input", 453);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Conditional_1226_Template_input_ngModelChange_5_listener($event) { i0.ɵɵrestoreView(_r89); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.novaCategoriaDespesa, $event) || (ctx_r1.novaCategoriaDespesa = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 317);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1226_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r89); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.salvarCategoriaDespesa()); });
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "div", 454);
    i0.ɵɵconditionalCreate(9, AppComponent_Conditional_2_Conditional_1226_Conditional_9_Template, 2, 0, "button", 394)(10, AppComponent_Conditional_2_Conditional_1226_Conditional_10_Template, 2, 0, "button", 394);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.selecionandoCategoriaDespesa ? "Editar categoria de despesa" : "Nova categoria de despesa");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.selecionandoCategoriaDespesa ? 3 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.novaCategoriaDespesa);
    i0.ɵɵproperty("ngModelOptions", i0.ɵɵpureFunction0(9, _c0))("placeholder", ctx_r1.selecionandoCategoriaDespesa ? "Escolha acima e altere o nome" : "Ex.: Energia el\u00E9trica")("disabled", ctx_r1.selecionandoCategoriaDespesa && !ctx_r1.editandoCategoriaDespesaId);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.selecionandoCategoriaDespesa && !ctx_r1.editandoCategoriaDespesaId);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.selecionandoCategoriaDespesa ? "Salvar altera\u00E7\u00E3o" : "Criar");
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(!ctx_r1.selecionandoCategoriaDespesa ? 9 : 10);
} }
function AppComponent_Conditional_2_Conditional_1227_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "input", 457);
    i0.ɵɵelementStart(1, "datalist", 458);
    i0.ɵɵelement(2, "option", 459);
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_1227_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "input", 456);
} }
function AppComponent_Conditional_2_Conditional_1227_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Descri\u00E7\u00E3o * ");
    i0.ɵɵconditionalCreate(2, AppComponent_Conditional_2_Conditional_1227_Conditional_2_Template, 3, 0)(3, AppComponent_Conditional_2_Conditional_1227_Conditional_3_Template, 1, 0, "input", 456);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.formularioLancamento.controls.tipo.value === "ENTRADA" ? 2 : 3);
} }
function AppComponent_Conditional_2_Conditional_1247_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label");
    i0.ɵɵtext(1, "Quantidade de meses *");
    i0.ɵɵelement(2, "input", 159);
    i0.ɵɵelementStart(3, "small");
    i0.ɵɵtext(4, "Inclui o m\u00EAs do primeiro vencimento.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_1247_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "label", 460)(1, "span");
    i0.ɵɵelement(2, "input", 461);
    i0.ɵɵtext(3, " Programar esta despesa por v\u00E1rios meses");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "small");
    i0.ɵɵtext(5, "Repete o valor mensalmente, no mesmo dia de vencimento, deixando os pr\u00F3ximos pagamentos em aberto.");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(6, AppComponent_Conditional_2_Conditional_1247_Conditional_6_Template, 5, 0, "label");
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(6);
    i0.ɵɵconditional(ctx_r1.formularioLancamento.controls.recorrente.value ? 6 : -1);
} }
function AppComponent_Conditional_2_For_1254_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const area_r94 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", area_r94.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", area_r94.nome, " \u2014 ", area_r94.inscricao);
} }
function AppComponent_Conditional_2_For_1261_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const pasto_r95 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", pasto_r95.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", pasto_r95.nome, " \u2014 ", pasto_r95.totalAnimais, " animal(is)");
} }
function AppComponent_Conditional_2_Conditional_1263_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.pastosAreaLancamento.length, " pasto(s) nesta \u00E1rea. ");
} }
function AppComponent_Conditional_2_Conditional_1264_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0, " Selecione uma \u00E1rea primeiro. ");
} }
function AppComponent_Conditional_2_Conditional_1270_For_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 179);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const categoria_r97 = ctx.$implicit;
    i0.ɵɵproperty("value", categoria_r97);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(categoria_r97);
} }
function AppComponent_Conditional_2_Conditional_1270_For_81_Conditional_26_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr", 434)(1, "td", 474)(2, "div")(3, "span")(4, "small");
    i0.ɵɵtext(5, "Tipo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "strong");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "span")(9, "small");
    i0.ɵɵtext(10, "Categoria");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "strong");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "span")(14, "small");
    i0.ɵɵtext(15, "Fornecedor / cliente");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "strong");
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(18, "span")(19, "small");
    i0.ɵɵtext(20, "Data de emiss\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "strong");
    i0.ɵɵtext(22);
    i0.ɵɵpipe(23, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(24, "span")(25, "small");
    i0.ɵɵtext(26, "Data de vencimento");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "strong");
    i0.ɵɵtext(28);
    i0.ɵɵpipe(29, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(30, "span")(31, "small");
    i0.ɵɵtext(32, "Data de pagamento/recebimento");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(33, "strong");
    i0.ɵɵtext(34);
    i0.ɵɵpipe(35, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(36, "span")(37, "small");
    i0.ɵɵtext(38, "Animal");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(39, "strong");
    i0.ɵɵtext(40);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(41, "span")(42, "small");
    i0.ɵɵtext(43, "\u00C1rea");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(44, "strong");
    i0.ɵɵtext(45);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(46, "span")(47, "small");
    i0.ɵɵtext(48, "Pasto");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(49, "strong");
    i0.ɵɵtext(50);
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const l_r99 = i0.ɵɵnextContext().$implicit;
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(l_r99.tipo === "ENTRADA" ? "Receita" : l_r99.tipo === "COMPRA_GADO" ? "Compra de gado" : "Despesa");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(l_r99.categoria);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(l_r99.fornecedorCliente);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(23, 9, l_r99.dataLancamento, "dd/MM/yyyy"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(29, 12, l_r99.dataVencimento, "dd/MM/yyyy"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(l_r99.dataEfetivacao ? i0.ɵɵpipeBind2(35, 15, l_r99.dataEfetivacao, "dd/MM/yyyy") : "Em aberto");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(l_r99.brinco || "Sem v\u00EDnculo");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(l_r99.areaNome || "Sem v\u00EDnculo");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(l_r99.pastoNome || "Sem v\u00EDnculo");
} }
function AppComponent_Conditional_2_Conditional_1270_For_81_Template(rf, ctx) { if (rf & 1) {
    const _r98 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "small");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "td");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "td");
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "td", 471)(11, "strong");
    i0.ɵɵtext(12);
    i0.ɵɵpipe(13, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "small");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(16, "td", 75);
    i0.ɵɵtext(17);
    i0.ɵɵpipe(18, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "td", 339)(20, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1270_For_81_Template_button_click_20_listener() { const l_r99 = i0.ɵɵrestoreView(_r98).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.visualizarLancamento(l_r99)); });
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1270_For_81_Template_button_click_22_listener() { const l_r99 = i0.ɵɵrestoreView(_r98).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.editarLancamento(l_r99)); });
    i0.ɵɵtext(23, "Editar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "button", 395);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1270_For_81_Template_button_click_24_listener() { const l_r99 = i0.ɵɵrestoreView(_r98).$implicit; const ctx_r1 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r1.excluirLancamento(l_r99)); });
    i0.ɵɵtext(25, "Excluir");
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(26, AppComponent_Conditional_2_Conditional_1270_For_81_Conditional_26_Template, 51, 18, "tr", 434);
} if (rf & 2) {
    const l_r99 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(l_r99.descricao);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(l_r99.categoria);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(l_r99.fornecedorCliente || "\u2014");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(l_r99.contaNome);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(13, 14, l_r99.dataVencimento, "dd/MM/yyyy"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(l_r99.dataEfetivacao ? l_r99.tipo === "ENTRADA" ? "Recebido" : "Pago" : "Em aberto");
    i0.ɵɵadvance();
    i0.ɵɵclassProp("finance-out", l_r99.tipo !== "ENTRADA")("finance-in", l_r99.tipo === "ENTRADA");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", l_r99.tipo === "ENTRADA" ? "+" : "-", " ", i0.ɵɵpipeBind2(18, 17, l_r99.valor, "BRL"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.lancamentoVisualizadoId === l_r99.id ? "Ocultar" : "Visualizar");
    i0.ɵɵadvance(5);
    i0.ɵɵconditional(ctx_r1.lancamentoVisualizadoId === l_r99.id ? 26 : -1);
} }
function AppComponent_Conditional_2_Conditional_1270_ForEmpty_82_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 393);
    i0.ɵɵtext(2, "Nenhum lan\u00E7amento financeiro.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_1270_Template(rf, ctx) { if (rf & 1) {
    const _r96 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 462)(1, "label");
    i0.ɵɵtext(2, "Descri\u00E7\u00E3o");
    i0.ɵɵelementStart(3, "input", 463);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Conditional_1270_Template_input_ngModelChange_3_listener($event) { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroMovimento.texto, $event) || (ctx_r1.filtroMovimento.texto = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function AppComponent_Conditional_2_Conditional_1270_Template_input_ngModelChange_3_listener() { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.aplicarFiltroMovimentos()); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "label");
    i0.ɵɵtext(5, "Fornecedor / cliente");
    i0.ɵɵelementStart(6, "input", 464);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Conditional_1270_Template_input_ngModelChange_6_listener($event) { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroMovimento.fornecedor, $event) || (ctx_r1.filtroMovimento.fornecedor = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function AppComponent_Conditional_2_Conditional_1270_Template_input_ngModelChange_6_listener() { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.aplicarFiltroMovimentos()); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "label");
    i0.ɵɵtext(8, "Tipo");
    i0.ɵɵelementStart(9, "select", 177);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Conditional_1270_Template_select_ngModelChange_9_listener($event) { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroMovimento.tipo, $event) || (ctx_r1.filtroMovimento.tipo = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function AppComponent_Conditional_2_Conditional_1270_Template_select_ngModelChange_9_listener() { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.aplicarFiltroMovimentos()); });
    i0.ɵɵelementStart(10, "option", 465);
    i0.ɵɵtext(11, "Todos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "option", 276);
    i0.ɵɵtext(13, "Despesa");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "option", 277);
    i0.ɵɵtext(15, "Receita");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "option", 278);
    i0.ɵɵtext(17, "Compra de gado");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(18, "label");
    i0.ɵɵtext(19, "Categoria");
    i0.ɵɵelementStart(20, "select", 177);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Conditional_1270_Template_select_ngModelChange_20_listener($event) { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroMovimento.categoria, $event) || (ctx_r1.filtroMovimento.categoria = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function AppComponent_Conditional_2_Conditional_1270_Template_select_ngModelChange_20_listener() { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.aplicarFiltroMovimentos()); });
    i0.ɵɵelementStart(21, "option", 178);
    i0.ɵɵtext(22, "Todas");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(23, AppComponent_Conditional_2_Conditional_1270_For_24_Template, 2, 2, "option", 179, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(25, "label");
    i0.ɵɵtext(26, "Vencimento inicial");
    i0.ɵɵelementStart(27, "input", 295);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Conditional_1270_Template_input_ngModelChange_27_listener($event) { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroMovimento.dataInicio, $event) || (ctx_r1.filtroMovimento.dataInicio = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function AppComponent_Conditional_2_Conditional_1270_Template_input_ngModelChange_27_listener() { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.aplicarFiltroMovimentos()); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(28, "label");
    i0.ɵɵtext(29, "Vencimento final");
    i0.ɵɵelementStart(30, "input", 295);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Conditional_1270_Template_input_ngModelChange_30_listener($event) { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroMovimento.dataFim, $event) || (ctx_r1.filtroMovimento.dataFim = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function AppComponent_Conditional_2_Conditional_1270_Template_input_ngModelChange_30_listener() { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.aplicarFiltroMovimentos()); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(31, "label");
    i0.ɵɵtext(32, "Valor m\u00EDnimo");
    i0.ɵɵelementStart(33, "input", 466);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Conditional_1270_Template_input_ngModelChange_33_listener($event) { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroMovimento.valorMinimo, $event) || (ctx_r1.filtroMovimento.valorMinimo = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function AppComponent_Conditional_2_Conditional_1270_Template_input_ngModelChange_33_listener() { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.aplicarFiltroMovimentos()); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(34, "label");
    i0.ɵɵtext(35, "Valor m\u00E1ximo");
    i0.ɵɵelementStart(36, "input", 466);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Conditional_1270_Template_input_ngModelChange_36_listener($event) { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroMovimento.valorMaximo, $event) || (ctx_r1.filtroMovimento.valorMaximo = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function AppComponent_Conditional_2_Conditional_1270_Template_input_ngModelChange_36_listener() { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.aplicarFiltroMovimentos()); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(37, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1270_Template_button_click_37_listener() { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.limparFiltrosMovimentos()); });
    i0.ɵɵtext(38, "Limpar filtros");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(39, "div", 467)(40, "button", 468);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1270_Template_button_click_40_listener() { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.novoLancamento()); });
    i0.ɵɵtext(41, "Novo Lan\u00E7amento");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(42, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1270_Template_button_click_42_listener() { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.filtrarMovimentos("TODOS")); });
    i0.ɵɵelementStart(43, "span", 64);
    i0.ɵɵtext(44, "\u2637");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(45, " Todos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(46, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1270_Template_button_click_46_listener() { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.filtrarMovimentos("PAGOS")); });
    i0.ɵɵelementStart(47, "span", 64);
    i0.ɵɵtext(48, "\u2713");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(49, " Pagos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(50, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1270_Template_button_click_50_listener() { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.filtrarMovimentos("A_PAGAR")); });
    i0.ɵɵelementStart(51, "span", 64);
    i0.ɵɵtext(52, "\u25F7");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(53, " A pagar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(54, "button", 469);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1270_Template_button_click_54_listener() { i0.ɵɵrestoreView(_r96); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.imprimirMovimentacoesFinanceiras()); });
    i0.ɵɵelementStart(55, "span", 64);
    i0.ɵɵtext(56, "\u25A3");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(57, " Gerar PDF / Imprimir");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(58, "section", 470)(59, "div", 73)(60, "div")(61, "h2");
    i0.ɵɵtext(62, "Movimenta\u00E7\u00F5es financeiras");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(63, "div", 97)(64, "table")(65, "thead")(66, "tr")(67, "th");
    i0.ɵɵtext(68, "Descri\u00E7\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(69, "th");
    i0.ɵɵtext(70, "Fornecedor / cliente");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(71, "th");
    i0.ɵɵtext(72, "Conta");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(73, "th", 471);
    i0.ɵɵtext(74, "Data de vencimento");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(75, "th", 75);
    i0.ɵɵtext(76, "Valor");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(77, "th", 75);
    i0.ɵɵtext(78, "Op\u00E7\u00F5es");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(79, "tbody");
    i0.ɵɵrepeaterCreate(80, AppComponent_Conditional_2_Conditional_1270_For_81_Template, 27, 20, null, null, _forTrack0, false, AppComponent_Conditional_2_Conditional_1270_ForEmpty_82_Template, 3, 0, "tr");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(83, "tfoot")(84, "tr", 472)(85, "td", 473)(86, "strong");
    i0.ɵɵtext(87, "Total da listagem do per\u00EDodo");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(88, "td")(89, "strong");
    i0.ɵɵtext(90);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(91, "td", 75)(92, "strong");
    i0.ɵɵtext(93);
    i0.ɵɵpipe(94, "currency");
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(95, "td");
    i0.ɵɵelementEnd()()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroMovimento.texto);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroMovimento.fornecedor);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroMovimento.tipo);
    i0.ɵɵadvance(11);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroMovimento.categoria);
    i0.ɵɵadvance(3);
    i0.ɵɵrepeater(ctx_r1.categoriasFiltroMovimentos);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroMovimento.dataInicio);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroMovimento.dataFim);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroMovimento.valorMinimo);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroMovimento.valorMaximo);
    i0.ɵɵadvance(6);
    i0.ɵɵclassProp("active", ctx_r1.filtroSituacaoMovimentos === "TODOS");
    i0.ɵɵadvance(4);
    i0.ɵɵclassProp("active", ctx_r1.filtroSituacaoMovimentos === "PAGOS");
    i0.ɵɵadvance(4);
    i0.ɵɵclassProp("active", ctx_r1.filtroSituacaoMovimentos === "A_PAGAR");
    i0.ɵɵadvance(30);
    i0.ɵɵrepeater(ctx_r1.lancamentosFinanceiros);
    i0.ɵɵadvance(10);
    i0.ɵɵtextInterpolate1("", ctx_r1.lancamentosFinanceiros.length, " registro(s)");
    i0.ɵɵadvance();
    i0.ɵɵclassProp("finance-in", ctx_r1.totalMovimentosFinanceiros >= 0)("finance-out", ctx_r1.totalMovimentosFinanceiros < 0);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(94, 21, ctx_r1.totalMovimentosFinanceiros, "BRL"));
} }
function AppComponent_Conditional_2_For_1300_Conditional_14_For_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article")(1, "span")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "small");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "span")(7, "small");
    i0.ɵɵtext(8, "\u00C1rea");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "span")(12, "small");
    i0.ɵɵtext(13, "Pasto");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "strong");
    i0.ɵɵtext(15);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const animal_r102 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(animal_r102.nome || "Sem nome");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Brinco ", animal_r102.brinco);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(animal_r102.areaNome);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(animal_r102.pastoNome);
} }
function AppComponent_Conditional_2_For_1300_Conditional_14_ForEmpty_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Nenhum animal nesta localiza\u00E7\u00E3o.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_For_1300_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr", 446)(1, "td", 447)(2, "div", 449);
    i0.ɵɵrepeaterCreate(3, AppComponent_Conditional_2_For_1300_Conditional_14_For_4_Template, 16, 4, "article", null, _forTrack0, false, AppComponent_Conditional_2_For_1300_Conditional_14_ForEmpty_5_Template, 2, 0, "p");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(3);
    i0.ɵɵrepeater(ctx_r1.animaisCusto);
} }
function AppComponent_Conditional_2_For_1300_Template(rf, ctx) { if (rf & 1) {
    const _r100 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "tr")(1, "td");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "td");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "td");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "td", 75)(8, "strong");
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "currency");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "td", 75)(12, "button", 445);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_For_1300_Template_button_click_12_listener() { const custo_r101 = i0.ɵɵrestoreView(_r100).$implicit; const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.analisarAnimaisCusto(custo_r101)); });
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(14, AppComponent_Conditional_2_For_1300_Conditional_14_Template, 6, 1, "tr", 446);
} if (rf & 2) {
    const custo_r101 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(custo_r101.inscricao);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(custo_r101.areaNome);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(custo_r101.pastoNome || "Geral da \u00E1rea");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(10, 6, custo_r101.custo, "BRL"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.localizacaoFinanceiraAberta === custo_r101.areaId + "-" + (custo_r101.pastoId ?? "area") ? "Ocultar animais" : "Visualizar animais");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.localizacaoFinanceiraAberta === custo_r101.areaId + "-" + (custo_r101.pastoId ?? "area") ? 14 : -1);
} }
function AppComponent_Conditional_2_ForEmpty_1301_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 340);
    i0.ɵɵtext(2, "Nenhuma despesa lan\u00E7ada.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_For_1355_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵpipe(4, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "td", 475);
    i0.ɵɵtext(6);
    i0.ɵɵpipe(7, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "td", 476);
    i0.ɵɵtext(9);
    i0.ɵɵpipe(10, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "td", 75)(12, "strong");
    i0.ɵɵtext(13);
    i0.ɵɵpipe(14, "currency");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const dia_r103 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(4, 8, dia_r103.data, "dd/MM/yyyy"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(7, 11, dia_r103.receber, "BRL"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(10, 14, dia_r103.pagar, "BRL"));
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("finance-in", dia_r103.saldo >= 0)("finance-out", dia_r103.saldo < 0);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(14, 17, dia_r103.saldo, "BRL"));
} }
function AppComponent_Conditional_2_ForEmpty_1356_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 334);
    i0.ɵɵtext(2, "Nenhum valor no per\u00EDodo consultado.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_For_1374_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "span", 477);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "td");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "td");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "td", 75)(10, "strong");
    i0.ɵɵtext(11);
    i0.ɵɵpipe(12, "currency");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const conta_r104 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("receive", conta_r104.entrada)("pay", !conta_r104.entrada);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(conta_r104.tipo);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(6, 8, conta_r104.dataVencimento, "dd/MM/yyyy"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(conta_r104.nome);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(12, 11, conta_r104.valor, "BRL"));
} }
function AppComponent_Conditional_2_ForEmpty_1375_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 334);
    i0.ɵɵtext(2, "Nenhuma conta encontrada no per\u00EDodo selecionado.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_1387_For_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "span", 477);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "td");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "td");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "td", 75)(10, "strong");
    i0.ɵɵtext(11);
    i0.ɵɵpipe(12, "currency");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const conta_r105 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("receive", conta_r105.entrada)("pay", !conta_r105.entrada);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(conta_r105.tipo);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(6, 8, conta_r105.dataVencimento, "dd/MM/yyyy"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(conta_r105.nome);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(12, 11, conta_r105.valor, "BRL"));
} }
function AppComponent_Conditional_2_Conditional_1387_ForEmpty_18_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 334);
    i0.ɵɵtext(2, "Nenhum valor anterior em aberto.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_1387_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 304)(1, "h3");
    i0.ɵɵtext(2, "Valores anteriores em aberto");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 97)(4, "table")(5, "thead")(6, "tr")(7, "th");
    i0.ɵɵtext(8, "Tipo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "th");
    i0.ɵɵtext(10, "Vencimento");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "th");
    i0.ɵɵtext(12, "Fornecedor / cliente");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "th", 75);
    i0.ɵɵtext(14, "Valor");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(15, "tbody");
    i0.ɵɵrepeaterCreate(16, AppComponent_Conditional_2_Conditional_1387_For_17_Template, 13, 14, "tr", null, _forTrack0, false, AppComponent_Conditional_2_Conditional_1387_ForEmpty_18_Template, 3, 0, "tr");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(16);
    i0.ɵɵrepeater(ctx_r1.contasAnterioresPeriodo);
} }
function AppComponent_Conditional_2_For_1402_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 17);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const conta_r106 = ctx.$implicit;
    i0.ɵɵproperty("ngValue", conta_r106.id);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("", conta_r106.nome, " \u2014 ", conta_r106.banco);
} }
function AppComponent_Conditional_2_Conditional_1411_For_49_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "td")(5, "strong");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "td");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "td", 476);
    i0.ɵɵtext(10);
    i0.ɵɵpipe(11, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "td", 475);
    i0.ɵɵtext(13);
    i0.ɵɵpipe(14, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "td", 75)(16, "strong");
    i0.ɵɵtext(17);
    i0.ɵɵpipe(18, "currency");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const movimento_r107 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(3, 6, movimento_r107.data, "dd/MM/yyyy"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(movimento_r107.descricao);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(movimento_r107.favorecido);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(movimento_r107.saida ? i0.ɵɵpipeBind2(11, 9, movimento_r107.saida, "BRL") : "\u2014");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(movimento_r107.entrada ? i0.ɵɵpipeBind2(14, 12, movimento_r107.entrada, "BRL") : "\u2014");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(18, 15, movimento_r107.saldo, "BRL"));
} }
function AppComponent_Conditional_2_Conditional_1411_ForEmpty_50_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 393);
    i0.ɵɵtext(2, "Nenhuma movimenta\u00E7\u00E3o paga ou recebida no per\u00EDodo.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_1411_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 478)(1, "div")(2, "small");
    i0.ɵɵtext(3, "Conta selecionada");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "span");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "div")(9, "small");
    i0.ɵɵtext(10, "Saldo inicial do per\u00EDodo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "strong");
    i0.ɵɵtext(12);
    i0.ɵɵpipe(13, "currency");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(14, "div")(15, "small");
    i0.ɵɵtext(16, "Saldo final");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "strong");
    i0.ɵɵtext(18);
    i0.ɵɵpipe(19, "currency");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(20, "div", 97)(21, "table", 479)(22, "thead")(23, "tr")(24, "th");
    i0.ɵɵtext(25, "Data");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "th");
    i0.ɵɵtext(27, "Hist\u00F3rico");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "th");
    i0.ɵɵtext(29, "Fornecedor / cliente");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "th", 75);
    i0.ɵɵtext(31, "Sa\u00EDda");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "th", 75);
    i0.ɵɵtext(33, "Entrada");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "th", 75);
    i0.ɵɵtext(35, "Saldo");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(36, "tbody")(37, "tr", 480)(38, "td");
    i0.ɵɵtext(39);
    i0.ɵɵpipe(40, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(41, "td", 481)(42, "strong");
    i0.ɵɵtext(43, "Saldo inicial");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(44, "td", 75)(45, "strong");
    i0.ɵɵtext(46);
    i0.ɵɵpipe(47, "currency");
    i0.ɵɵelementEnd()()();
    i0.ɵɵrepeaterCreate(48, AppComponent_Conditional_2_Conditional_1411_For_49_Template, 19, 18, "tr", null, _forTrack0, false, AppComponent_Conditional_2_Conditional_1411_ForEmpty_50_Template, 3, 0, "tr");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(51, "tfoot")(52, "tr")(53, "td", 447)(54, "strong");
    i0.ɵɵtext(55, "Saldo final do per\u00EDodo");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(56, "td", 75)(57, "strong");
    i0.ɵɵtext(58);
    i0.ɵɵpipe(59, "currency");
    i0.ɵɵelementEnd()()()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate2("", ctx_r1.extratoBancario.conta.nome, " \u2014 ", ctx_r1.extratoBancario.conta.banco);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("Ag\u00EAncia ", ctx_r1.extratoBancario.conta.agencia || "\u2014", " \u00B7 Conta ", ctx_r1.extratoBancario.conta.numero || "\u2014");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(13, 10, ctx_r1.extratoBancario.saldoInicial, "BRL"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(19, 13, ctx_r1.extratoBancario.saldoFinal, "BRL"));
    i0.ɵɵadvance(21);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(40, 16, ctx_r1.filtroExtratoInicio, "dd/MM/yyyy"));
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(47, 19, ctx_r1.extratoBancario.saldoInicial, "BRL"));
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.extratoBancario.movimentos);
    i0.ɵɵadvance(10);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(59, 22, ctx_r1.extratoBancario.saldoFinal, "BRL"));
} }
function AppComponent_Conditional_2_Conditional_1436_For_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 484)(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong", 301);
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "currency");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r108 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r108.categoria);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(5, 2, item_r108.valor, "BRL"));
} }
function AppComponent_Conditional_2_Conditional_1436_ForEmpty_25_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 167);
    i0.ɵɵtext(1, "Nenhuma receita no per\u00EDodo.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_1436_For_36_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 484)(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "strong", 302);
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "currency");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const item_r109 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(item_r109.categoria);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(5, 2, item_r109.valor, "BRL"));
} }
function AppComponent_Conditional_2_Conditional_1436_ForEmpty_37_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 167);
    i0.ɵɵtext(1, "Nenhuma despesa no per\u00EDodo.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_1436_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 482)(1, "article")(2, "span");
    i0.ɵɵtext(3, "Receita total");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "strong");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "currency");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "article")(8, "span");
    i0.ɵɵtext(9, "Despesas totais");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "strong");
    i0.ɵɵtext(11);
    i0.ɵɵpipe(12, "currency");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "article")(14, "span");
    i0.ɵɵtext(15, "Resultado l\u00EDquido");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "strong");
    i0.ɵɵtext(17);
    i0.ɵɵpipe(18, "currency");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(19, "div", 483)(20, "section")(21, "h3");
    i0.ɵɵtext(22, "Receitas");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(23, AppComponent_Conditional_2_Conditional_1436_For_24_Template, 6, 5, "div", 484, _forTrack9, false, AppComponent_Conditional_2_Conditional_1436_ForEmpty_25_Template, 2, 0, "p", 167);
    i0.ɵɵelementStart(26, "div", 485)(27, "span");
    i0.ɵɵtext(28, "Total das receitas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "strong");
    i0.ɵɵtext(30);
    i0.ɵɵpipe(31, "currency");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(32, "section")(33, "h3");
    i0.ɵɵtext(34, "Despesas");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(35, AppComponent_Conditional_2_Conditional_1436_For_36_Template, 6, 5, "div", 484, _forTrack9, false, AppComponent_Conditional_2_Conditional_1436_ForEmpty_37_Template, 2, 0, "p", 167);
    i0.ɵɵelementStart(38, "div", 485)(39, "span");
    i0.ɵɵtext(40, "Total das despesas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(41, "strong");
    i0.ɵɵtext(42);
    i0.ɵɵpipe(43, "currency");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(44, "div", 486)(45, "span");
    i0.ɵɵtext(46, "Resultado l\u00EDquido do per\u00EDodo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(47, "strong");
    i0.ɵɵtext(48);
    i0.ɵɵpipe(49, "currency");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(6, 12, ctx_r1.dre.totalReceitas, "BRL"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(12, 15, ctx_r1.dre.totalDespesas, "BRL"));
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("negative-result", ctx_r1.dre.resultado < 0);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(18, 18, ctx_r1.dre.resultado, "BRL"));
    i0.ɵɵadvance(6);
    i0.ɵɵrepeater(ctx_r1.dre.receitas);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(31, 21, ctx_r1.dre.totalReceitas, "BRL"));
    i0.ɵɵadvance(5);
    i0.ɵɵrepeater(ctx_r1.dre.despesas);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(43, 24, ctx_r1.dre.totalDespesas, "BRL"));
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("negative-result", ctx_r1.dre.resultado < 0);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(49, 27, ctx_r1.dre.resultado, "BRL"));
} }
function AppComponent_Conditional_2_Conditional_1437_For_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "th", 75);
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "date");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const mes_r113 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(2, 1, mes_r113 + "-01", "MMM/yy"));
} }
function AppComponent_Conditional_2_Conditional_1437_For_17_For_5_For_5_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 496)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "span");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "number");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "small");
    i0.ɵɵtext(8);
    i0.ɵɵpipe(9, "number");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const celula_r115 = ctx;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(3, 3, celula_r115.valor, "BRL"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("AV ", i0.ɵɵpipeBind2(6, 6, celula_r115.vertical, "1.2-2"), "%");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("AH ", celula_r115.horizontal === null ? "\u2014" : i0.ɵɵpipeBind2(9, 9, celula_r115.horizontal, "1.2-2") + "%");
} }
function AppComponent_Conditional_2_Conditional_1437_For_17_For_5_For_5_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "\u2014");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_1437_For_17_For_5_For_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 75);
    i0.ɵɵconditionalCreate(1, AppComponent_Conditional_2_Conditional_1437_For_17_For_5_For_5_Conditional_1_Template, 10, 12)(2, AppComponent_Conditional_2_Conditional_1437_For_17_For_5_For_5_Conditional_2_Template, 2, 0, "span");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    let tmp_34_0;
    const mes_r116 = ctx.$implicit;
    const categoria_r117 = i0.ɵɵnextContext().$implicit;
    const grupo_r114 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_34_0 = ctx_r1.celulaDreAnalise(grupo_r114, categoria_r117, mes_r116)) ? 1 : 2, tmp_34_0);
} }
function AppComponent_Conditional_2_Conditional_1437_For_17_For_5_For_7_For_5_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1);
    i0.ɵɵpipe(2, "currency");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const mes_r118 = i0.ɵɵnextContext().$implicit;
    const detalhe_r119 = i0.ɵɵnextContext().$implicit;
    const categoria_r117 = i0.ɵɵnextContext().$implicit;
    const grupo_r114 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(2, 1, ctx_r1.valorDetalheDreAnalise(grupo_r114, categoria_r117, detalhe_r119, mes_r118), "BRL"));
} }
function AppComponent_Conditional_2_Conditional_1437_For_17_For_5_For_7_For_5_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "\u2014");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_1437_For_17_For_5_For_7_For_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 75);
    i0.ɵɵconditionalCreate(1, AppComponent_Conditional_2_Conditional_1437_For_17_For_5_For_7_For_5_Conditional_1_Template, 3, 4, "span")(2, AppComponent_Conditional_2_Conditional_1437_For_17_For_5_For_7_For_5_Conditional_2_Template, 2, 0, "span");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const mes_r118 = ctx.$implicit;
    const detalhe_r119 = i0.ɵɵnextContext().$implicit;
    const categoria_r117 = i0.ɵɵnextContext().$implicit;
    const grupo_r114 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.valorDetalheDreAnalise(grupo_r114, categoria_r117, detalhe_r119, mes_r118) !== null ? 1 : 2);
} }
function AppComponent_Conditional_2_Conditional_1437_For_17_For_5_For_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr", 495)(1, "td")(2, "span");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵrepeaterCreate(4, AppComponent_Conditional_2_Conditional_1437_For_17_For_5_For_7_For_5_Template, 3, 1, "td", 75, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const detalhe_r119 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(5);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(detalhe_r119);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.dreAnalise.meses);
} }
function AppComponent_Conditional_2_Conditional_1437_For_17_For_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr", 494)(1, "td")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵrepeaterCreate(4, AppComponent_Conditional_2_Conditional_1437_For_17_For_5_For_5_Template, 3, 1, "td", 75, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(6, AppComponent_Conditional_2_Conditional_1437_For_17_For_5_For_7_Template, 6, 1, "tr", 495, i0.ɵɵrepeaterTrackByIdentity);
} if (rf & 2) {
    const categoria_r117 = ctx.$implicit;
    const grupo_r114 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(categoria_r117);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.dreAnalise.meses);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.detalhesDreAnalise(grupo_r114, categoria_r117));
} }
function AppComponent_Conditional_2_Conditional_1437_For_17_ForEmpty_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 167);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const grupo_r114 = i0.ɵɵnextContext().$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵattribute("colspan", ctx_r1.dreAnalise.meses.length + 1);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Nenhuma ", grupo_r114 === "RECEITA" ? "receita" : grupo_r114 === "CUSTO" ? "custo" : "despesa", " no per\u00EDodo.");
} }
function AppComponent_Conditional_2_Conditional_1437_For_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr", 493)(1, "td")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()()();
    i0.ɵɵrepeaterCreate(4, AppComponent_Conditional_2_Conditional_1437_For_17_For_5_Template, 8, 1, null, null, i0.ɵɵrepeaterTrackByIdentity, false, AppComponent_Conditional_2_Conditional_1437_For_17_ForEmpty_6_Template, 3, 2, "tr");
} if (rf & 2) {
    const grupo_r114 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance();
    i0.ɵɵattribute("colspan", ctx_r1.dreAnalise.meses.length + 1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(grupo_r114 === "RECEITA" ? "Receitas" : grupo_r114 === "CUSTO" ? "Custos" : "Despesas");
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.categoriasDreAnalise(grupo_r114));
} }
function AppComponent_Conditional_2_Conditional_1437_For_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 75)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "currency");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const mes_r120 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵclassProp("negative-value", ctx_r1.resultadoMesDreAnalise(mes_r120) < 0);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(3, 3, ctx_r1.resultadoMesDreAnalise(mes_r120), "BRL"));
} }
function AppComponent_Conditional_2_Conditional_1437_For_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "td", 75)(1, "strong");
    i0.ɵɵtext(2);
    i0.ɵɵpipe(3, "currency");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const mes_r121 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵclassProp("negative-value", ctx_r1.resultadoAcumuladoDreAnalise(mes_r121) < 0);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(3, 3, ctx_r1.resultadoAcumuladoDreAnalise(mes_r121), "BRL"));
} }
function AppComponent_Conditional_2_Conditional_1437_Template(rf, ctx) { if (rf & 1) {
    const _r110 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 318)(1, "h3");
    i0.ɵɵtext(2, "An\u00E1lise vertical e horizontal");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p");
    i0.ɵɵtext(4);
    i0.ɵɵpipe(5, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 487, 0);
    i0.ɵɵlistener("scroll", function AppComponent_Conditional_2_Conditional_1437_Template_div_scroll_6_listener() { i0.ɵɵrestoreView(_r110); const dreTableWrap_r111 = i0.ɵɵreference(7); const dreFixedScroll_r112 = i0.ɵɵreference(32); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.sincronizarRolagemDre(dreTableWrap_r111, dreFixedScroll_r112)); });
    i0.ɵɵelementStart(8, "table", 488)(9, "thead")(10, "tr")(11, "th");
    i0.ɵɵtext(12, "Categoria / composi\u00E7\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(13, AppComponent_Conditional_2_Conditional_1437_For_14_Template, 3, 4, "th", 75, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(15, "tbody");
    i0.ɵɵrepeaterCreate(16, AppComponent_Conditional_2_Conditional_1437_For_17_Template, 7, 3, null, null, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "tfoot")(19, "tr", 489)(20, "td")(21, "strong");
    i0.ɵɵtext(22, "Resultado do m\u00EAs");
    i0.ɵɵelementEnd()();
    i0.ɵɵrepeaterCreate(23, AppComponent_Conditional_2_Conditional_1437_For_24_Template, 4, 6, "td", 490, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "tr", 491)(26, "td")(27, "strong");
    i0.ɵɵtext(28, "Resultado acumulado");
    i0.ɵɵelementEnd()();
    i0.ɵɵrepeaterCreate(29, AppComponent_Conditional_2_Conditional_1437_For_30_Template, 4, 6, "td", 490, i0.ɵɵrepeaterTrackByIdentity);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(31, "div", 492, 1);
    i0.ɵɵlistener("scroll", function AppComponent_Conditional_2_Conditional_1437_Template_div_scroll_31_listener() { i0.ɵɵrestoreView(_r110); const dreTableWrap_r111 = i0.ɵɵreference(7); const dreFixedScroll_r112 = i0.ɵɵreference(32); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.sincronizarRolagemDre(dreFixedScroll_r112, dreTableWrap_r111)); });
    i0.ɵɵelement(33, "div");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1("Categorias nas linhas e meses nas colunas, de janeiro at\u00E9 ", i0.ɵɵpipeBind2(5, 9, ctx_r1.dreAnalise.mesFinal + "-01", "MMMM/yyyy"), ". AV = participa\u00E7\u00E3o no grupo do m\u00EAs; AH = varia\u00E7\u00E3o em rela\u00E7\u00E3o ao m\u00EAs anterior com movimento. As linhas recuadas mostram os valores que comp\u00F5em cada categoria.");
    i0.ɵɵadvance(9);
    i0.ɵɵrepeater(ctx_r1.dreAnalise.meses);
    i0.ɵɵadvance(3);
    i0.ɵɵrepeater(i0.ɵɵpureFunction0(12, _c1));
    i0.ɵɵadvance(7);
    i0.ɵɵrepeater(ctx_r1.dreAnalise.meses);
    i0.ɵɵadvance(6);
    i0.ɵɵrepeater(ctx_r1.dreAnalise.meses);
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("left", ctx_r1.esquerdaBarraDre, "px")("width", ctx_r1.larguraBarraDre, "px");
    i0.ɵɵclassProp("visible", ctx_r1.exibirBarraDre);
    i0.ɵɵadvance(2);
    i0.ɵɵstyleProp("width", ctx_r1.larguraMatrizDre, "px");
} }
function AppComponent_Conditional_2_Conditional_1445_Template(rf, ctx) { if (rf & 1) {
    const _r122 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 497);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Conditional_1445_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r122); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.imprimirRelatorioVendasDre()); });
    i0.ɵɵtext(1, "Imprimir / salvar em PDF");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_1455_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 324);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.erroDemonstrativo);
} }
function AppComponent_Conditional_2_Conditional_1456_For_30_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td")(2, "strong");
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(4, "td");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "td");
    i0.ɵɵtext(7);
    i0.ɵɵpipe(8, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "td");
    i0.ɵɵtext(10);
    i0.ɵɵpipe(11, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "td", 75);
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "td", 75);
    i0.ɵɵtext(15);
    i0.ɵɵpipe(16, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "td", 75);
    i0.ɵɵtext(18);
    i0.ɵɵpipe(19, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "td", 75)(21, "strong");
    i0.ɵɵtext(22);
    i0.ɵɵpipe(23, "currency");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const animal_r123 = ctx.$implicit;
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(animal_r123.brinco);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r123.sexo === "M" ? "Macho" : "F\u00EAmea");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r123.dataCompra ? i0.ɵɵpipeBind2(8, 8, animal_r123.dataCompra, "dd/MM/yyyy") : "\u2014");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(11, 11, animal_r123.dataVenda, "dd/MM/yyyy"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(animal_r123.idadeMeses !== null ? animal_r123.idadeMeses + " meses" : "\u2014");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(16, 14, animal_r123.valorCompra, "BRL"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(19, 17, animal_r123.valorVenda, "BRL"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(23, 20, animal_r123.resultado, "BRL"));
} }
function AppComponent_Conditional_2_Conditional_1456_ForEmpty_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 499);
    i0.ɵɵtext(2, "Nenhum animal vendido no per\u00EDodo informado.");
    i0.ɵɵelementEnd()();
} }
function AppComponent_Conditional_2_Conditional_1456_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 325)(1, "div", 498)(2, "h2");
    i0.ɵɵtext(3, "Demonstrativo de vendas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "p");
    i0.ɵɵtext(5);
    i0.ɵɵpipe(6, "date");
    i0.ɵɵpipe(7, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "div", 97)(9, "table")(10, "thead")(11, "tr")(12, "th");
    i0.ɵɵtext(13, "Brinco");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "th");
    i0.ɵɵtext(15, "Sexo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "th");
    i0.ɵɵtext(17, "Compra");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "th");
    i0.ɵɵtext(19, "Venda");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "th", 75);
    i0.ɵɵtext(21, "Idade");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "th", 75);
    i0.ɵɵtext(23, "Custo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "th", 75);
    i0.ɵɵtext(25, "Venda");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "th", 75);
    i0.ɵɵtext(27, "Resultado");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(28, "tbody");
    i0.ɵɵrepeaterCreate(29, AppComponent_Conditional_2_Conditional_1456_For_30_Template, 24, 23, "tr", null, _forTrack0, false, AppComponent_Conditional_2_Conditional_1456_ForEmpty_31_Template, 3, 0, "tr");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "tfoot")(33, "tr")(34, "td", 447)(35, "strong");
    i0.ɵɵtext(36, "Totais");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(37, "td", 75)(38, "strong");
    i0.ɵɵtext(39);
    i0.ɵɵpipe(40, "currency");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(41, "td", 75)(42, "strong");
    i0.ɵɵtext(43);
    i0.ɵɵpipe(44, "currency");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(45, "td", 75)(46, "strong");
    i0.ɵɵtext(47);
    i0.ɵɵpipe(48, "currency");
    i0.ɵɵelementEnd()()()()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate2("Per\u00EDodo: ", i0.ɵɵpipeBind2(6, 6, ctx_r1.demonstrativoVendas.dataInicio, "dd/MM/yyyy"), " a ", i0.ɵɵpipeBind2(7, 9, ctx_r1.demonstrativoVendas.dataFim, "dd/MM/yyyy"));
    i0.ɵɵadvance(24);
    i0.ɵɵrepeater(ctx_r1.demonstrativoVendas.animais);
    i0.ɵɵadvance(10);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(40, 12, ctx_r1.demonstrativoVendas.totalCompras, "BRL"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(44, 15, ctx_r1.demonstrativoVendas.totalVendas, "BRL"));
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(48, 18, ctx_r1.demonstrativoVendas.totalResultado, "BRL"));
} }
function AppComponent_Conditional_2_Conditional_1478_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 7);
    i0.ɵɵtext(1, "Somente o administrador pode alterar a trava.");
    i0.ɵɵelementEnd();
} }
function AppComponent_Conditional_2_Conditional_1479_For_56_Template(rf, ctx) { if (rf & 1) {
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
    i0.ɵɵelementStart(13, "small");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(15, "td");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "td");
    i0.ɵɵtext(18);
    i0.ɵɵpipe(19, "number");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "td", 75);
    i0.ɵɵtext(21);
    i0.ɵɵpipe(22, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "td")(24, "span", 338);
    i0.ɵɵtext(25);
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const animal_r125 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(animal_r125.nome || "Sem nome");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Brinco ", animal_r125.brinco);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(animal_r125.pastoNome || "Sem pasto");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r125.areaNome ? animal_r125.areaNome + " \u00B7 " + animal_r125.inscricao : "Localiza\u00E7\u00E3o n\u00E3o informada");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r125.especie);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r125.raca || "Ra\u00E7a n\u00E3o informada");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r125.sexo === "F" ? "F\u00EAmea" : "Macho");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(animal_r125.peso ? i0.ɵɵpipeBind2(19, 12, animal_r125.peso, "1.0-2") + " kg" : "\u2014");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(animal_r125.valorCompra !== null && animal_r125.valorCompra !== undefined ? i0.ɵɵpipeBind2(22, 15, animal_r125.valorCompra, "BRL") : "\u2014");
    i0.ɵɵadvance(3);
    i0.ɵɵclassMap("badge " + animal_r125.status.toLowerCase());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.statusLabel(animal_r125.status));
} }
function AppComponent_Conditional_2_Conditional_1479_ForEmpty_57_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 392);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(3);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.carregando ? "Carregando..." : "Nenhum animal cadastrado.");
} }
function AppComponent_Conditional_2_Conditional_1479_Template(rf, ctx) { if (rf & 1) {
    const _r124 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "section", 330)(1, "div", 73)(2, "div")(3, "h2");
    i0.ɵɵtext(4, "Animais cadastrados");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "p");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "form", 429);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Conditional_1479_Template_form_ngSubmit_7_listener() { i0.ɵɵrestoreView(_r124); const ctx_r1 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r1.listar()); });
    i0.ɵɵelementStart(8, "select", 500);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Conditional_1479_Template_select_ngModelChange_8_listener($event) { i0.ɵɵrestoreView(_r124); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroStatusAnimaisRelatorio, $event) || (ctx_r1.filtroStatusAnimaisRelatorio = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(9, "option", 230);
    i0.ɵɵtext(10, "Animais ativos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "option", 231);
    i0.ɵɵtext(12, "Animais vendidos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "option", 465);
    i0.ɵɵtext(14, "Todos os animais");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(15, "input", 501);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Conditional_1479_Template_input_ngModelChange_15_listener($event) { i0.ɵɵrestoreView(_r124); const ctx_r1 = i0.ɵɵnextContext(2); i0.ɵɵtwoWayBindingSet(ctx_r1.busca, $event) || (ctx_r1.busca = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "button", 147);
    i0.ɵɵtext(17, "Buscar");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(18, "div", 502)(19, "article")(20, "span");
    i0.ɵɵtext(21, "Animais filtrados");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "strong");
    i0.ɵɵtext(23);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(24, "article")(25, "span");
    i0.ɵɵtext(26, "Peso total");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "strong");
    i0.ɵɵtext(28);
    i0.ɵɵpipe(29, "number");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(30, "article")(31, "span");
    i0.ɵɵtext(32, "Valor total de aquisi\u00E7\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(33, "strong");
    i0.ɵɵtext(34);
    i0.ɵɵpipe(35, "currency");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(36, "div", 97)(37, "table")(38, "thead")(39, "tr")(40, "th");
    i0.ɵɵtext(41, "Animal");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(42, "th");
    i0.ɵɵtext(43, "Localiza\u00E7\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(44, "th");
    i0.ɵɵtext(45, "Esp\u00E9cie / ra\u00E7a");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(46, "th");
    i0.ɵɵtext(47, "Sexo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(48, "th");
    i0.ɵɵtext(49, "Peso");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(50, "th", 75);
    i0.ɵɵtext(51, "Valor unit\u00E1rio");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(52, "th");
    i0.ɵɵtext(53, "Status");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(54, "tbody");
    i0.ɵɵrepeaterCreate(55, AppComponent_Conditional_2_Conditional_1479_For_56_Template, 26, 18, "tr", null, _forTrack0, false, AppComponent_Conditional_2_Conditional_1479_ForEmpty_57_Template, 3, 1, "tr");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate1("", ctx_r1.animaisRelatorioFiltrados.length, " registro(s) encontrado(s)");
    i0.ɵɵadvance(2);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroStatusAnimaisRelatorio);
    i0.ɵɵadvance(7);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.busca);
    i0.ɵɵproperty("ngModelOptions", i0.ɵɵpureFunction0(14, _c0));
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(ctx_r1.animaisRelatorioFiltrados.length);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1("", i0.ɵɵpipeBind2(29, 8, ctx_r1.pesoTotalAnimaisRelatorio, "1.0-2"), " kg");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(35, 11, ctx_r1.valorTotalAnimaisRelatorio, "BRL"));
    i0.ɵɵadvance(21);
    i0.ɵɵrepeater(ctx_r1.animaisRelatorioFiltrados);
} }
function AppComponent_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "header", 18)(1, "div", 19)(2, "span", 6);
    i0.ɵɵtext(3, "A");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "div")(5, "strong");
    i0.ɵɵtext(6, "AgroSys");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "small");
    i0.ɵɵtext(8, "Gest\u00E3o do rebanho");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(9, "nav", 20)(10, "a", 21);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_10_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("inicio")); });
    i0.ɵɵtext(11, "In\u00EDcio");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "details", 22)(13, "summary");
    i0.ɵɵtext(14, "Entrada ");
    i0.ɵɵelementStart(15, "span", 23);
    i0.ɵɵtext(16, "\u2304");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(17, "div", 24)(18, "span", 25);
    i0.ɵɵtext(19, "Entrada");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "a", 26);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_20_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("cadastro-animais")); });
    i0.ɵɵelementStart(21, "span", 27);
    i0.ɵɵtext(22, "A");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "span")(24, "strong");
    i0.ɵɵtext(25, "Animais");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "small");
    i0.ɵɵtext(27, "Dados e identifica\u00E7\u00E3o do rebanho");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(28, "a", 28);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_28_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("cadastro-lote")); });
    i0.ɵɵelementStart(29, "span", 27);
    i0.ɵɵtext(30, "L");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(31, "span")(32, "strong");
    i0.ɵɵtext(33, "Aquisi\u00E7\u00E3o em lote");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(34, "small");
    i0.ɵɵtext(35, "Entrada de v\u00E1rios animais pelo peso m\u00E9dio");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(36, "a", 29);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_36_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("cadastro-pastos")); });
    i0.ɵɵelementStart(37, "span", 27);
    i0.ɵɵtext(38, "P");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(39, "span")(40, "strong");
    i0.ɵɵtext(41, "Pastos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(42, "small");
    i0.ɵɵtext(43, "Cadastro e gest\u00E3o dos pastos");
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵelementStart(44, "a", 30);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_44_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("vendas")); });
    i0.ɵɵtext(45, "Vendas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(46, "details", 22)(47, "summary");
    i0.ɵɵtext(48, "Estoque ");
    i0.ɵɵelementStart(49, "span", 23);
    i0.ɵɵtext(50, "\u2304");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(51, "div", 24)(52, "span", 25);
    i0.ɵɵtext(53, "Estoque");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(54, "a", 31);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_54_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("cadastro-localizacoes")); });
    i0.ɵɵelementStart(55, "span", 27);
    i0.ɵɵtext(56, "I");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(57, "span")(58, "strong");
    i0.ɵɵtext(59, "Cadastro de Inscri\u00E7\u00F5es");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(60, "small");
    i0.ɵɵtext(61, "Inscri\u00E7\u00F5es da propriedade");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(62, "a", 32);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_62_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("relatorio-pastos")); });
    i0.ɵɵelementStart(63, "span", 33);
    i0.ɵɵtext(64, "P");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(65, "span")(66, "strong");
    i0.ɵɵtext(67, "Estoque de Gado por Pasto");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(68, "small");
    i0.ɵɵtext(69, "Hist\u00F3rico e consolidado por pasto");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(70, "a", 34);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_70_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); ctx_r1.abrirPagina("controle-animais"); return i0.ɵɵresetView(ctx_r1.gerarControleAnimais()); });
    i0.ɵɵelementStart(71, "span", 33);
    i0.ɵɵtext(72, "C");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(73, "span")(74, "strong");
    i0.ɵɵtext(75, "Controle de animais");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(76, "small");
    i0.ɵɵtext(77, "Entradas, sa\u00EDdas e saldo di\u00E1rio");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(78, "a", 35);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_78_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("estoque-inscricao")); });
    i0.ɵɵelementStart(79, "span", 33);
    i0.ɵɵtext(80, "I");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(81, "span")(82, "strong");
    i0.ɵɵtext(83, "Estoque por Inscri\u00E7\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(84, "small");
    i0.ɵɵtext(85, "Machos e f\u00EAmeas por faixa de idade");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(86, "a", 36);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_86_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("pesagem-animais")); });
    i0.ɵɵelementStart(87, "span", 33);
    i0.ɵɵtext(88, "P");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(89, "span")(90, "strong");
    i0.ɵɵtext(91, "Pesagem de Animais");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(92, "small");
    i0.ɵɵtext(93, "Hist\u00F3rico e evolu\u00E7\u00E3o de peso");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(94, "a", 37);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_94_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirRelatorioAnimais()); });
    i0.ɵɵelementStart(95, "span", 33);
    i0.ɵɵtext(96, "R");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(97, "span")(98, "strong");
    i0.ɵɵtext(99, "Animais cadastrados");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(100, "small");
    i0.ɵɵtext(101, "Consulta geral do rebanho");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(102, "a", 38);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_102_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("transferencia-pastos")); });
    i0.ɵɵelementStart(103, "span", 39);
    i0.ɵɵtext(104, "T");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(105, "span")(106, "strong");
    i0.ɵɵtext(107, "Transfer\u00EAncia entre pastos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(108, "small");
    i0.ɵɵtext(109, "Mova v\u00E1rios animais para um novo pasto");
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵelementStart(110, "details", 22)(111, "summary");
    i0.ɵɵtext(112, "Financeiro ");
    i0.ɵɵelementStart(113, "span", 23);
    i0.ɵɵtext(114, "\u2304");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(115, "div", 24)(116, "span", 25);
    i0.ɵɵtext(117, "Financeiro");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(118, "a", 40);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_118_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("financeiro-contas")); });
    i0.ɵɵelementStart(119, "span", 27);
    i0.ɵɵtext(120, "B");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(121, "span")(122, "strong");
    i0.ɵɵtext(123, "Contas banc\u00E1rias");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(124, "small");
    i0.ɵɵtext(125, "Cadastro de bancos e saldos");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(126, "a", 41);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_126_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("financeiro-lancamentos")); });
    i0.ɵɵelementStart(127, "span", 27);
    i0.ɵɵtext(128, "L");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(129, "span")(130, "strong");
    i0.ɵɵtext(131, "Lan\u00E7amentos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(132, "small");
    i0.ɵɵtext(133, "Receitas e despesas");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(134, "a", 42);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_134_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("financeiro-investimentos")); });
    i0.ɵɵelementStart(135, "span", 27);
    i0.ɵɵtext(136, "I");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(137, "span")(138, "strong");
    i0.ɵɵtext(139, "Investimentos por \u00C1rea e Pasto");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(140, "small");
    i0.ɵɵtext(141, "Custos consolidados por localiza\u00E7\u00E3o");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(142, "a", 43);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_142_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("financeiro-fluxo")); });
    i0.ɵɵelementStart(143, "span", 33);
    i0.ɵɵtext(144, "F");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(145, "span")(146, "strong");
    i0.ɵɵtext(147, "Fluxo de caixa");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(148, "small");
    i0.ɵɵtext(149, "A pagar, a receber e saldo di\u00E1rio");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(150, "a", 44);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_150_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("financeiro-extrato")); });
    i0.ɵɵelementStart(151, "span", 39);
    i0.ɵɵtext(152, "E");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(153, "span")(154, "strong");
    i0.ɵɵtext(155, "Extrato banc\u00E1rio");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(156, "small");
    i0.ɵɵtext(157, "Entradas, sa\u00EDdas e saldo por conta");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(158, "a", 45);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_158_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("financeiro-dre")); });
    i0.ɵɵelementStart(159, "span", 46);
    i0.ɵɵtext(160, "D");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(161, "span")(162, "strong");
    i0.ɵɵtext(163, "DRE");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(164, "small");
    i0.ɵɵtext(165, "Receitas, despesas e resultado");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(166, "a", 47);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_166_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); ctx_r1.abrirPagina("financeiro-demonstrativo-vendas"); return i0.ɵɵresetView(ctx_r1.gerarDemonstrativoVendas()); });
    i0.ɵɵelementStart(167, "span", 33);
    i0.ɵɵtext(168, "V");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(169, "span")(170, "strong");
    i0.ɵɵtext(171, "Demonstrativo de vendas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(172, "small");
    i0.ɵɵtext(173, "Resultado por animal vendido");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(174, "a", 48);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_174_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("financeiro-trava")); });
    i0.ɵɵelementStart(175, "span", 27);
    i0.ɵɵtext(176, "T");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(177, "span")(178, "strong");
    i0.ɵɵtext(179, "Trava");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(180, "small");
    i0.ɵɵtext(181, "Bloqueio de per\u00EDodos encerrados");
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵelementStart(182, "a", 49);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_182_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("agenda")); });
    i0.ɵɵtext(183, "Agenda ");
    i0.ɵɵconditionalCreate(184, AppComponent_Conditional_2_Conditional_184_Template, 2, 1, "span", 50);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(185, "details", 51)(186, "summary");
    i0.ɵɵtext(187);
    i0.ɵɵelementStart(188, "span", 23);
    i0.ɵɵtext(189, "\u2304");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(190, "div", 24)(191, "span", 25);
    i0.ɵɵtext(192);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(193, "a", 52);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_a_click_193_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.abrirPagina("meu-perfil")); });
    i0.ɵɵelementStart(194, "span", 53);
    i0.ɵɵtext(195, "P");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(196, "span")(197, "strong");
    i0.ɵɵtext(198, "Meu perfil");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(199, "small");
    i0.ɵɵtext(200, "Dados pessoais e senha");
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(201, AppComponent_Conditional_2_Conditional_201_Template, 8, 0, "a", 54);
    i0.ɵɵconditionalCreate(202, AppComponent_Conditional_2_Conditional_202_Template, 8, 0, "a", 55);
    i0.ɵɵelementStart(203, "button", 56);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_button_click_203_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.sair()); });
    i0.ɵɵtext(204, "Sair do sistema");
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵelementStart(205, "main", 57)(206, "section", 58)(207, "div")(208, "p", 59);
    i0.ɵɵtext(209, "VIS\u00C3O GERAL");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(210, "h1");
    i0.ɵɵtext(211, "Dashboard da propriedade");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(212, "p");
    i0.ɵɵtext(213, "Acompanhe o financeiro, as inscri\u00E7\u00F5es, os pastos e o rebanho.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(214, "div", 60)(215, "article")(216, "span");
    i0.ɵɵtext(217, "F\u00EAmeas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(218, "strong");
    i0.ɵɵtext(219);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(220, "article")(221, "span");
    i0.ɵɵtext(222, "Machos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(223, "strong");
    i0.ɵɵtext(224);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(225, "article")(226, "span");
    i0.ɵɵtext(227, "Total");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(228, "strong");
    i0.ɵɵtext(229);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(230, "section", 61)(231, "div", 62)(232, "button", 63);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_button_click_232_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.valoresDashboardVisiveis = !ctx_r1.valoresDashboardVisiveis); });
    i0.ɵɵelementStart(233, "span", 64);
    i0.ɵɵtext(234);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(235);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(236, "div", 65)(237, "article", 66)(238, "span");
    i0.ɵɵtext(239, "Valores a receber");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(240, "strong");
    i0.ɵɵtext(241);
    i0.ɵɵpipe(242, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(243, "small");
    i0.ɵɵtext(244, "Receitas ainda n\u00E3o recebidas");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(245, "article", 67)(246, "span");
    i0.ɵɵtext(247, "Valores a pagar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(248, "strong");
    i0.ɵɵtext(249);
    i0.ɵɵpipe(250, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(251, "small");
    i0.ɵɵtext(252, "Obriga\u00E7\u00F5es ainda n\u00E3o pagas");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(253, "article", 68)(254, "span");
    i0.ɵɵtext(255, "Saldo em contas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(256, "strong");
    i0.ɵɵtext(257);
    i0.ɵɵpipe(258, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(259, "small");
    i0.ɵɵtext(260);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(261, "article", 69)(262, "span");
    i0.ɵɵtext(263, "Saldo total consolidado");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(264, "strong");
    i0.ɵɵtext(265);
    i0.ɵɵpipe(266, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(267, "small");
    i0.ɵɵtext(268, "Banco + a receber \u2212 a pagar");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(269, "div", 70)(270, "article", 71)(271, "span");
    i0.ɵɵtext(272, "Inscri\u00E7\u00F5es");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(273, "strong");
    i0.ɵɵtext(274);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(275, "small");
    i0.ɵɵtext(276, "\u00E1rea(s) cadastrada(s)");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(277, "article", 71)(278, "span");
    i0.ɵɵtext(279, "Pastos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(280, "strong");
    i0.ɵɵtext(281);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(282, "small");
    i0.ɵɵtext(283, "pasto(s) cadastrado(s)");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(284, "article", 71)(285, "span");
    i0.ɵɵtext(286, "Animais");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(287, "strong");
    i0.ɵɵtext(288);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(289, "small");
    i0.ɵɵtext(290, "animal(is) no cadastro");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(291, "section", 72)(292, "div", 73)(293, "div")(294, "h2");
    i0.ɵɵtext(295, "Estoque de Gado por Pasto");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(296, "p");
    i0.ɵɵtext(297, "Consolidado geral por pasto.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(298, "div", 74)(299, "table")(300, "thead")(301, "tr")(302, "th");
    i0.ɵɵtext(303, "Pasto");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(304, "th");
    i0.ɵɵtext(305, "F\u00EAmeas por idade");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(306, "th");
    i0.ɵɵtext(307, "Machos por idade");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(308, "th", 75);
    i0.ɵɵtext(309, "Total");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(310, "tbody");
    i0.ɵɵrepeaterCreate(311, AppComponent_Conditional_2_For_312_Template, 15, 4, "tr", null, _forTrack1, false, AppComponent_Conditional_2_ForEmpty_313_Template, 3, 0, "tr");
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵelementStart(314, "section", 76)(315, "div")(316, "p", 59);
    i0.ɵɵtext(317, "AGROSYS");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(318, "h1");
    i0.ɵɵtext(319);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(320, "p");
    i0.ɵɵtext(321);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(322, "section", 77);
    i0.ɵɵconditionalCreate(323, AppComponent_Conditional_2_Conditional_323_Template, 2, 1, "div", 7);
    i0.ɵɵconditionalCreate(324, AppComponent_Conditional_2_Conditional_324_Template, 2, 1, "div", 8);
    i0.ɵɵelementStart(325, "section", 78)(326, "div", 79)(327, "div")(328, "h2");
    i0.ɵɵtext(329, "Dados pessoais");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(330, "p");
    i0.ɵɵtext(331, "Estes dados identificam voc\u00EA em todos os clientes aos quais possui acesso.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(332, "form", 9);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Template_form_ngSubmit_332_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.salvarPerfil()); });
    i0.ɵɵelementStart(333, "div", 80)(334, "label");
    i0.ɵɵtext(335, "Nome *");
    i0.ɵɵelement(336, "input", 81);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(337, "label");
    i0.ɵɵtext(338, "Login");
    i0.ɵɵelement(339, "input", 82);
    i0.ɵɵelementStart(340, "small");
    i0.ɵɵtext(341, "O login n\u00E3o pode ser alterado.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(342, "label");
    i0.ɵɵtext(343, "E-mail *");
    i0.ɵɵelement(344, "input", 83);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(345, "div", 84)(346, "button", 85);
    i0.ɵɵtext(347, "Salvar perfil");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(348, "section", 78)(349, "div", 79)(350, "div")(351, "h2");
    i0.ɵɵtext(352, "Alterar senha");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(353, "p");
    i0.ɵɵtext(354, "Confirme a senha atual antes de definir uma nova.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(355, "form", 9);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Template_form_ngSubmit_355_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.alterarMinhaSenha()); });
    i0.ɵɵelementStart(356, "div", 80)(357, "label");
    i0.ɵɵtext(358, "Senha atual *");
    i0.ɵɵelement(359, "input", 86);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(360, "label");
    i0.ɵɵtext(361, "Nova senha *");
    i0.ɵɵelement(362, "input", 87);
    i0.ɵɵelementStart(363, "small");
    i0.ɵɵtext(364, "M\u00EDnimo de 8 caracteres.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(365, "label");
    i0.ɵɵtext(366, "Confirmar nova senha *");
    i0.ɵɵelement(367, "input", 88);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(368, "div", 84)(369, "button", 85);
    i0.ɵɵtext(370, "Alterar senha");
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵelementStart(371, "section", 89);
    i0.ɵɵconditionalCreate(372, AppComponent_Conditional_2_Conditional_372_Template, 2, 1, "div", 7);
    i0.ɵɵconditionalCreate(373, AppComponent_Conditional_2_Conditional_373_Template, 2, 1, "div", 8);
    i0.ɵɵelementStart(374, "section", 78)(375, "div", 79)(376, "div")(377, "h2");
    i0.ɵɵtext(378, "Novo usu\u00E1rio");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(379, "p");
    i0.ɵɵtext(380);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(381, "form", 9);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Template_form_ngSubmit_381_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.salvarUsuarioProdutor()); });
    i0.ɵɵelementStart(382, "div", 80)(383, "label");
    i0.ɵɵtext(384, "Nome *");
    i0.ɵɵelement(385, "input", 81);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(386, "label");
    i0.ɵɵtext(387, "Login *");
    i0.ɵɵelement(388, "input", 90);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(389, "label");
    i0.ɵɵtext(390, "E-mail para recupera\u00E7\u00E3o *");
    i0.ɵɵelement(391, "input", 91);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(392, "label");
    i0.ɵɵtext(393, "Perfil *");
    i0.ɵɵelementStart(394, "select", 92)(395, "option", 93);
    i0.ɵɵtext(396, "Usu\u00E1rio");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(397, "option", 94);
    i0.ɵɵtext(398, "Administrador");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(399, "label");
    i0.ɵɵtext(400, "Senha inicial *");
    i0.ɵɵelement(401, "input", 95);
    i0.ɵɵelementStart(402, "small");
    i0.ɵɵtext(403, "M\u00EDnimo de 8 caracteres.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(404, "div", 84)(405, "button", 85);
    i0.ɵɵtext(406, "Criar acesso");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵconditionalCreate(407, AppComponent_Conditional_2_Conditional_407_Template, 28, 1, "section", 78);
    i0.ɵɵconditionalCreate(408, AppComponent_Conditional_2_Conditional_408_Template, 17, 1, "section", 78);
    i0.ɵɵelementStart(409, "section", 96)(410, "div", 73)(411, "div")(412, "h2");
    i0.ɵɵtext(413, "Usu\u00E1rios com acesso");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(414, "p");
    i0.ɵɵtext(415);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(416, "div", 97)(417, "table")(418, "thead")(419, "tr")(420, "th");
    i0.ɵɵtext(421, "Nome");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(422, "th");
    i0.ɵɵtext(423, "Login");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(424, "th");
    i0.ɵɵtext(425, "Perfil");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(426, "th");
    i0.ɵɵtext(427, "Status");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(428, "th", 75);
    i0.ɵɵtext(429, "Op\u00E7\u00F5es");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(430, "tbody");
    i0.ɵɵrepeaterCreate(431, AppComponent_Conditional_2_For_432_Template, 18, 7, "tr", null, _forTrack0, false, AppComponent_Conditional_2_ForEmpty_433_Template, 3, 0, "tr");
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵelementStart(434, "section", 98);
    i0.ɵɵconditionalCreate(435, AppComponent_Conditional_2_Conditional_435_Template, 2, 1, "div", 7);
    i0.ɵɵconditionalCreate(436, AppComponent_Conditional_2_Conditional_436_Template, 2, 1, "div", 8);
    i0.ɵɵelementStart(437, "section", 78)(438, "div", 79)(439, "div")(440, "h2");
    i0.ɵɵtext(441, "Novo cliente");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(442, "p");
    i0.ɵɵtext(443, "Cadastre o produtor e seu primeiro administrador.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(444, "form", 99);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Template_form_ngSubmit_444_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.salvarCliente()); });
    i0.ɵɵelementStart(445, "fieldset")(446, "legend");
    i0.ɵɵtext(447, "Identifica\u00E7\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(448, "div", 80)(449, "label");
    i0.ɵɵtext(450, "Tipo de pessoa *");
    i0.ɵɵelementStart(451, "select", 100)(452, "option", 101);
    i0.ɵɵtext(453, "Pessoa f\u00EDsica");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(454, "option", 102);
    i0.ɵɵtext(455, "Pessoa jur\u00EDdica");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(456, "label");
    i0.ɵɵtext(457, "CPF/CNPJ *");
    i0.ɵɵelement(458, "input", 103);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(459, "label");
    i0.ɵɵtext(460, "Nome/Raz\u00E3o social *");
    i0.ɵɵelement(461, "input", 81);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(462, "label");
    i0.ɵɵtext(463, "Nome fantasia");
    i0.ɵɵelement(464, "input", 104);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(465, AppComponent_Conditional_2_Conditional_465_Template, 3, 0, "label")(466, AppComponent_Conditional_2_Conditional_466_Template, 3, 0, "label");
    i0.ɵɵelementStart(467, "label");
    i0.ɵɵtext(468, "Inscri\u00E7\u00E3o estadual");
    i0.ɵɵelement(469, "input", 105);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(470, "fieldset")(471, "legend");
    i0.ɵɵtext(472, "Contato");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(473, "div", 80)(474, "label");
    i0.ɵɵtext(475, "Telefone");
    i0.ɵɵelement(476, "input", 106);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(477, "label");
    i0.ɵɵtext(478, "WhatsApp");
    i0.ɵɵelement(479, "input", 107);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(480, "label");
    i0.ɵɵtext(481, "E-mail principal");
    i0.ɵɵelement(482, "input", 108);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(483, "label");
    i0.ɵɵtext(484, "E-mail financeiro");
    i0.ɵɵelement(485, "input", 109);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(486, "fieldset")(487, "legend");
    i0.ɵɵtext(488, "Endere\u00E7o");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(489, "div", 80)(490, "label");
    i0.ɵɵtext(491, "CEP");
    i0.ɵɵelement(492, "input", 110);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(493, "label");
    i0.ɵɵtext(494, "Logradouro");
    i0.ɵɵelement(495, "input", 111);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(496, "label");
    i0.ɵɵtext(497, "N\u00FAmero");
    i0.ɵɵelement(498, "input", 112);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(499, "label");
    i0.ɵɵtext(500, "Complemento");
    i0.ɵɵelement(501, "input", 113);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(502, "label");
    i0.ɵɵtext(503, "Bairro");
    i0.ɵɵelement(504, "input", 114);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(505, "label");
    i0.ɵɵtext(506, "Cidade");
    i0.ɵɵelement(507, "input", 115);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(508, "label");
    i0.ɵɵtext(509, "UF");
    i0.ɵɵelement(510, "input", 116);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(511, "fieldset")(512, "legend");
    i0.ɵɵtext(513, "Respons\u00E1vel principal");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(514, "div", 80)(515, "label");
    i0.ɵɵtext(516, "Nome");
    i0.ɵɵelement(517, "input", 117);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(518, "label");
    i0.ɵɵtext(519, "CPF");
    i0.ɵɵelement(520, "input", 118);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(521, "label");
    i0.ɵɵtext(522, "Telefone");
    i0.ɵɵelement(523, "input", 119);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(524, "label");
    i0.ɵɵtext(525, "E-mail");
    i0.ɵɵelement(526, "input", 120);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(527, "fieldset")(528, "legend");
    i0.ɵɵtext(529, "Contrato e faturamento");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(530, "div", 80)(531, "label");
    i0.ɵɵtext(532, "Plano");
    i0.ɵɵelement(533, "input", 121);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(534, "label");
    i0.ɵɵtext(535, "Valor mensal");
    i0.ɵɵelement(536, "input", 122);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(537, "label");
    i0.ɵɵtext(538, "Dia do vencimento");
    i0.ɵɵelement(539, "input", 123);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(540, "label");
    i0.ɵɵtext(541, "Forma de pagamento");
    i0.ɵɵelement(542, "input", 124);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(543, "label");
    i0.ɵɵtext(544, "In\u00EDcio do contrato");
    i0.ɵɵelement(545, "input", 125);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(546, "label");
    i0.ɵɵtext(547, "Fim do contrato");
    i0.ɵɵelement(548, "input", 126);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(549, "label", 127);
    i0.ɵɵtext(550, "Observa\u00E7\u00F5es");
    i0.ɵɵelement(551, "textarea", 128);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(552, "fieldset")(553, "legend");
    i0.ɵɵtext(554, "Administrador inicial");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(555, "div", 80)(556, "label");
    i0.ɵɵtext(557, "Nome do administrador *");
    i0.ɵɵelement(558, "input", 129);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(559, "label");
    i0.ɵɵtext(560, "Login *");
    i0.ɵɵelement(561, "input", 90);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(562, "label");
    i0.ɵɵtext(563, "E-mail *");
    i0.ɵɵelement(564, "input", 130);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(565, "label");
    i0.ɵɵtext(566, "Senha inicial *");
    i0.ɵɵelement(567, "input", 95);
    i0.ɵɵelementStart(568, "small");
    i0.ɵɵtext(569, "M\u00EDnimo de 8 caracteres.");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(570, "div", 84)(571, "button", 15);
    i0.ɵɵtext(572);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(573, "section", 96)(574, "div", 73)(575, "div")(576, "h2");
    i0.ɵɵtext(577, "Clientes cadastrados");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(578, "p");
    i0.ɵɵtext(579);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(580, "div", 97)(581, "table")(582, "thead")(583, "tr")(584, "th");
    i0.ɵɵtext(585, "Cliente");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(586, "th");
    i0.ɵɵtext(587, "Documento/contato");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(588, "th");
    i0.ɵɵtext(589, "Usu\u00E1rios");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(590, "th");
    i0.ɵɵtext(591, "Status");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(592, "th", 75);
    i0.ɵɵtext(593, "Op\u00E7\u00F5es");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(594, "tbody");
    i0.ɵɵrepeaterCreate(595, AppComponent_Conditional_2_For_596_Template, 23, 10, "tr", null, _forTrack0, false, AppComponent_Conditional_2_ForEmpty_597_Template, 3, 0, "tr");
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵconditionalCreate(598, AppComponent_Conditional_2_Conditional_598_Template, 16, 3, "div", 131);
    i0.ɵɵconditionalCreate(599, AppComponent_Conditional_2_Conditional_599_Template, 119, 5, "div", 131);
    i0.ɵɵelementStart(600, "section", 132)(601, "div", 133)(602, "div")(603, "span", 134);
    i0.ɵɵtext(604, "Organiza\u00E7\u00E3o e produtividade");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(605, "h2");
    i0.ɵɵtext(606, "Minha agenda");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(607, "p");
    i0.ɵɵtext(608, "Planeje procedimentos e acompanhe tudo o que precisa ser lembrado.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(609, "div", 135)(610, "article")(611, "strong");
    i0.ɵɵtext(612);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(613, "span");
    i0.ɵɵtext(614, "Eventos");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(615, "article")(616, "strong");
    i0.ɵɵtext(617);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(618, "span");
    i0.ɵɵtext(619, "Lembretes");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵconditionalCreate(620, AppComponent_Conditional_2_Conditional_620_Template, 8, 1, "div", 136);
    i0.ɵɵconditionalCreate(621, AppComponent_Conditional_2_Conditional_621_Template, 61, 10, "section", 137)(622, AppComponent_Conditional_2_Conditional_622_Template, 2, 1);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(623, "section", 138)(624, "div", 79)(625, "div")(626, "h2");
    i0.ɵɵtext(627, "Aquisi\u00E7\u00F5es e vendas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(628, "p");
    i0.ɵɵtext(629, "Movimenta\u00E7\u00E3o mensal dos \u00FAltimos 12 meses");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(630, "div", 139)(631, "span");
    i0.ɵɵelement(632, "i", 140);
    i0.ɵɵtext(633, "Aquisi\u00E7\u00F5es");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(634, "span");
    i0.ɵɵelement(635, "i", 141);
    i0.ɵɵtext(636, "Vendas");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(637, "div", 142);
    i0.ɵɵrepeaterCreate(638, AppComponent_Conditional_2_For_639_Template, 10, 9, "div", 143, _forTrack2);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(640, AppComponent_Conditional_2_Conditional_640_Template, 2, 1, "div", 8);
    i0.ɵɵconditionalCreate(641, AppComponent_Conditional_2_Conditional_641_Template, 2, 1, "div", 7);
    i0.ɵɵelementStart(642, "section", 144);
    i0.ɵɵconditionalCreate(643, AppComponent_Conditional_2_Conditional_643_Template, 2, 1, "div", 7);
    i0.ɵɵconditionalCreate(644, AppComponent_Conditional_2_Conditional_644_Template, 2, 1, "div", 8);
    i0.ɵɵelementStart(645, "section", 145)(646, "div", 79)(647, "div")(648, "h2");
    i0.ɵɵtext(649);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(650, "p");
    i0.ɵɵtext(651, "Os dados fiscais e do comprador s\u00E3o obrigat\u00F3rios. O recebimento pode ser informado depois.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(652, "div", 146)(653, "div")(654, "strong");
    i0.ɵɵtext(655, "Carregar notas fiscais de venda");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(656, "span");
    i0.ɵɵtext(657, "Selecione um ou v\u00E1rios PDFs ou imagens. Cada nota ficar\u00E1 pendente para completar a baixa.");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(658, AppComponent_Conditional_2_Conditional_658_Template, 2, 1, "small");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(659, "label", 147);
    i0.ɵɵtext(660);
    i0.ɵɵelementStart(661, "input", 148);
    i0.ɵɵlistener("change", function AppComponent_Conditional_2_Template_input_change_661_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.carregarNotaFiscalVenda($event)); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(662, "form", 9);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Template_form_ngSubmit_662_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.salvarVenda()); });
    i0.ɵɵelementStart(663, "div", 149)(664, "label");
    i0.ɵɵtext(665, "N\u00FAmero da nota fiscal *");
    i0.ɵɵelement(666, "input", 150);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(667, "label");
    i0.ɵɵtext(668, "Data de emiss\u00E3o / venda *");
    i0.ɵɵelementStart(669, "input", 151);
    i0.ɵɵlistener("change", function AppComponent_Conditional_2_Template_input_change_669_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.sincronizarVencimentoVenda()); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(670, "label");
    i0.ɵɵtext(671, "Nome / raz\u00E3o social do comprador *");
    i0.ɵɵelement(672, "input", 152);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(673, "label");
    i0.ɵɵtext(674, "CPF / CNPJ do comprador *");
    i0.ɵɵelement(675, "input", 153);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(676, "label");
    i0.ɵɵtext(677, "Telefone");
    i0.ɵɵelement(678, "input", 154);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(679, "label");
    i0.ɵɵtext(680, "Endere\u00E7o do comprador");
    i0.ɵɵelement(681, "input", 155);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(682, "label");
    i0.ɵɵtext(683, "Valor total a receber *");
    i0.ɵɵelement(684, "input", 156);
    i0.ɵɵtemplate(685, AppComponent_Conditional_2_small_685_Template, 2, 0, "small", 157);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(686, "label");
    i0.ɵɵtext(687, "Primeiro vencimento *");
    i0.ɵɵelement(688, "input", 158);
    i0.ɵɵtemplate(689, AppComponent_Conditional_2_small_689_Template, 2, 0, "small", 157);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(690, "label");
    i0.ɵɵtext(691, "Parcelas");
    i0.ɵɵelement(692, "input", 159);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(693, "label");
    i0.ɵɵtext(694, "Conta para recebimento");
    i0.ɵɵelementStart(695, "select", 160)(696, "option", 17);
    i0.ɵɵtext(697, "Definir posteriormente");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(698, AppComponent_Conditional_2_For_699_Template, 2, 3, "option", 17, _forTrack0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(700, "small");
    i0.ɵɵtext(701, "As parcelas abertas alimentar\u00E3o o fluxo de caixa.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(702, "label", 127);
    i0.ɵɵtext(703, "Observa\u00E7\u00F5es");
    i0.ɵɵelement(704, "textarea", 161);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(705, "div", 162)(706, "div", 163)(707, "label");
    i0.ɵɵtext(708, "Inscri\u00E7\u00E3o que far\u00E1 a venda *");
    i0.ɵɵelementStart(709, "select", 164);
    i0.ɵɵlistener("change", function AppComponent_Conditional_2_Template_select_change_709_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.alterarInscricaoVenda()); });
    i0.ɵɵelementStart(710, "option", 17);
    i0.ɵɵtext(711, "Selecione");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(712, AppComponent_Conditional_2_For_713_Template, 2, 3, "option", 17, _forTrack0);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(714, "span")(715, "small");
    i0.ɵɵtext(716, "Vendedor identificado na nota");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(717, "strong");
    i0.ɵɵtext(718);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(719, "span")(720, "small");
    i0.ɵɵtext(721, "Quantidade da nota");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(722, "strong");
    i0.ɵɵtext(723);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(724, "span")(725, "small");
    i0.ɵɵtext(726, "Brincos selecionados");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(727, "strong");
    i0.ɵɵtext(728);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(729, "h3");
    i0.ɵɵtext(730, "Baixa dos animais por brinco *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(731, "p");
    i0.ɵɵtext(732, "S\u00E3o exibidos animais ativos de qualquer lote pertencentes \u00E0 inscri\u00E7\u00E3o selecionada.");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(733, AppComponent_Conditional_2_Conditional_733_Template, 8, 2, "div", 165);
    i0.ɵɵelementStart(734, "div", 166);
    i0.ɵɵrepeaterCreate(735, AppComponent_Conditional_2_For_736_Template, 7, 3, "label", null, _forTrack0, false, AppComponent_Conditional_2_ForEmpty_737_Template, 2, 0, "p", 167);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(738, "div", 84);
    i0.ɵɵconditionalCreate(739, AppComponent_Conditional_2_Conditional_739_Template, 2, 0, "button", 168);
    i0.ɵɵconditionalCreate(740, AppComponent_Conditional_2_Conditional_740_Template, 2, 2, "button", 169)(741, AppComponent_Conditional_2_Conditional_741_Template, 2, 2, "button", 170);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(742, "section", 171)(743, "div", 172)(744, "div")(745, "h3");
    i0.ɵɵtext(746, "Notas de venda pendentes");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(747, "p");
    i0.ɵɵtext(748, "Selecione uma nota para completar os dados e vincular os brincos.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(749, "strong");
    i0.ɵɵtext(750);
    i0.ɵɵelementEnd()();
    i0.ɵɵrepeaterCreate(751, AppComponent_Conditional_2_For_752_Template, 26, 14, "article", 173, _forTrack0, false, AppComponent_Conditional_2_ForEmpty_753_Template, 2, 0, "div", 174);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(754, "section", 96)(755, "div", 73)(756, "div")(757, "h2");
    i0.ɵɵtext(758, "Vendas realizadas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(759, "p");
    i0.ɵɵtext(760, "Notas, animais baixados e situa\u00E7\u00E3o dos valores a receber.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(761, "div", 97)(762, "table")(763, "thead")(764, "tr")(765, "th");
    i0.ɵɵtext(766, "Emiss\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(767, "th");
    i0.ɵɵtext(768, "Nota fiscal");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(769, "th");
    i0.ɵɵtext(770, "Comprador");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(771, "th");
    i0.ɵɵtext(772, "Inscri\u00E7\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(773, "th");
    i0.ɵɵtext(774, "Animais");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(775, "th", 75);
    i0.ɵɵtext(776, "Valor");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(777, "th");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(778, "tbody");
    i0.ɵɵrepeaterCreate(779, AppComponent_Conditional_2_For_780_Template, 23, 14, "tr", null, _forTrack0, false, AppComponent_Conditional_2_ForEmpty_781_Template, 3, 0, "tr");
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵelementStart(782, "section", 175)(783, "div", 79)(784, "div")(785, "h2");
    i0.ɵɵtext(786, "Transferir gado entre pastos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(787, "p");
    i0.ɵɵtext(788, "Escolha o pasto de origem, marque os animais e selecione o destino.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(789, "div", 176)(790, "label");
    i0.ɵɵtext(791, "Pasto de origem");
    i0.ɵɵelementStart(792, "select", 177);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Template_select_ngModelChange_792_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.localOrigemTransferencia, $event) || (ctx_r1.localOrigemTransferencia = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function AppComponent_Conditional_2_Template_select_ngModelChange_792_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.alterarPastoOrigemTransferencia()); });
    i0.ɵɵelementStart(793, "option", 178);
    i0.ɵɵtext(794, "Todos os pastos");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(795, AppComponent_Conditional_2_For_796_Template, 2, 4, "option", 179, _forTrack3, true);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(797, "label");
    i0.ɵɵtext(798, "Pasto de destino *");
    i0.ɵɵelementStart(799, "select", 177);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Template_select_ngModelChange_799_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.localDestinoTransferencia, $event) || (ctx_r1.localDestinoTransferencia = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(800, "option", 178);
    i0.ɵɵtext(801, "Selecione o novo pasto");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(802, AppComponent_Conditional_2_For_803_Template, 2, 4, "option", 179, _forTrack3, true);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(804, "div", 180)(805, "strong");
    i0.ɵɵtext(806);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(807, "span");
    i0.ɵɵtext(808);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(809, "strong");
    i0.ɵɵtext(810);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(811, "span");
    i0.ɵɵtext(812, "animal(is) selecionado(s)");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(813, "div", 97)(814, "table", 181)(815, "thead")(816, "tr")(817, "th", 182)(818, "input", 183);
    i0.ɵɵlistener("change", function AppComponent_Conditional_2_Template_input_change_818_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.alternarTodosAnimaisTransferencia($event.target.checked)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(819, "th");
    i0.ɵɵtext(820, "Animal");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(821, "th");
    i0.ɵɵtext(822, "Localiza\u00E7\u00E3o atual");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(823, "th");
    i0.ɵɵtext(824, "Esp\u00E9cie / ra\u00E7a");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(825, "th");
    i0.ɵɵtext(826, "Sexo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(827, "th");
    i0.ɵɵtext(828, "Faixa et\u00E1ria");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(829, "tbody");
    i0.ɵɵrepeaterCreate(830, AppComponent_Conditional_2_For_831_Template, 20, 12, "tr", 184, _forTrack0, false, AppComponent_Conditional_2_ForEmpty_832_Template, 3, 0, "tr");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(833, "div", 185)(834, "span");
    i0.ɵɵtext(835, "Todos os animais marcados ser\u00E3o transferidos em uma \u00FAnica opera\u00E7\u00E3o.");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(836, "button", 186);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_button_click_836_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.transferirAnimais()); });
    i0.ɵɵtext(837);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(838, "section", 187)(839, "div", 188)(840, "form", 189);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Template_form_ngSubmit_840_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.salvarArea()); });
    i0.ɵɵelementStart(841, "h3");
    i0.ɵɵtext(842);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(843, "label");
    i0.ɵɵtext(844, "Produtor / propriedade *");
    i0.ɵɵelement(845, "input", 190);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(846, "label");
    i0.ɵɵtext(847, "Inscri\u00E7\u00E3o *");
    i0.ɵɵelement(848, "input", 191);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(849, "div", 192);
    i0.ɵɵconditionalCreate(850, AppComponent_Conditional_2_Conditional_850_Template, 2, 0, "button", 168);
    i0.ɵɵelementStart(851, "button", 193);
    i0.ɵɵtext(852);
    i0.ɵɵelementEnd()()()();
    i0.ɵɵconditionalCreate(853, AppComponent_Conditional_2_Conditional_853_Template, 3, 0, "div", 194);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(854, "section", 195)(855, "div", 79)(856, "div")(857, "h2");
    i0.ɵɵtext(858, "Cadastro de pastos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(859, "p");
    i0.ɵɵtext(860, "Crie, edite, remova ou desabilite os pastos da propriedade.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(861, AppComponent_Conditional_2_Conditional_861_Template, 35, 5, "form", 196)(862, AppComponent_Conditional_2_Conditional_862_Template, 29, 2, "div", 197);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(863, "section", 198)(864, "div", 79)(865, "div")(866, "h2");
    i0.ɵɵtext(867, "Aquisi\u00E7\u00E3o de animais em lote");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(868, "p");
    i0.ɵɵtext(869, "Informe os dados comuns; os brincos ser\u00E3o criados em sequ\u00EAncia.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(870, AppComponent_Conditional_2_Conditional_870_Template, 2, 1, "div", 199);
    i0.ɵɵelementStart(871, "div", 146)(872, "div")(873, "strong");
    i0.ɵɵtext(874, "Importar notas fiscais");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(875, "span");
    i0.ɵɵtext(876, "Selecione um ou v\u00E1rios PDFs, JPGs ou PNGs. Cada nota ser\u00E1 salva como uma entrada pendente separada.");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(877, AppComponent_Conditional_2_Conditional_877_Template, 2, 1, "small");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(878, "label", 147);
    i0.ɵɵtext(879);
    i0.ɵɵelementStart(880, "input", 148);
    i0.ɵɵlistener("change", function AppComponent_Conditional_2_Template_input_change_880_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.carregarNotaFiscal($event)); });
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(881, AppComponent_Conditional_2_Conditional_881_Template, 2, 1, "span", 200);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(882, "form", 9);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Template_form_ngSubmit_882_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.salvarLote()); });
    i0.ɵɵelementStart(883, "div", 201)(884, "label");
    i0.ɵɵtext(885, "Quantidade *");
    i0.ɵɵelement(886, "input", 202);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(887, "label");
    i0.ɵɵtext(888, "Prefixo dos brincos *");
    i0.ɵɵelement(889, "input", 203);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(890, "label");
    i0.ɵɵtext(891, "N\u00FAmero inicial *");
    i0.ɵɵelement(892, "input", 204);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(893, "label");
    i0.ɵɵtext(894, "Nome");
    i0.ɵɵelement(895, "input", 205);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(896, "label");
    i0.ɵɵtext(897, "Peso m\u00E9dio (kg) *");
    i0.ɵɵelement(898, "input", 206);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(899, "label");
    i0.ɵɵtext(900, "Esp\u00E9cie *");
    i0.ɵɵelementStart(901, "select", 207)(902, "option");
    i0.ɵɵtext(903, "Bovino");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(904, "option");
    i0.ɵɵtext(905, "Equino");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(906, "option");
    i0.ɵɵtext(907, "Ovino");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(908, "option");
    i0.ɵɵtext(909, "Caprino");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(910, "option");
    i0.ɵɵtext(911, "Su\u00EDno");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(912, "label");
    i0.ɵɵtext(913, "Ra\u00E7a");
    i0.ɵɵelementStart(914, "select", 208)(915, "option", 178);
    i0.ɵɵtext(916, "Selecione");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(917, "option", 209);
    i0.ɵɵtext(918, "Nelore");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(919, "option", 210);
    i0.ɵɵtext(920, "Nelorado");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(921, "option", 211);
    i0.ɵɵtext(922, "Nelorada");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(923, "option", 212);
    i0.ɵɵtext(924, "Ccruzado");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(925, "option", 213);
    i0.ɵɵtext(926, "Cruzada");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(927, "option", 214);
    i0.ɵɵtext(928, "Cruzamento Ind");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(929, "label");
    i0.ɵɵtext(930, "Sexo *");
    i0.ɵɵelementStart(931, "select", 215)(932, "option", 216);
    i0.ɵɵtext(933, "F\u00EAmea");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(934, "option", 217);
    i0.ɵɵtext(935, "Macho");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(936, "label");
    i0.ɵɵtext(937, "Data de nascimento");
    i0.ɵɵelement(938, "input", 218);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(939, "label");
    i0.ɵɵtext(940, "Idade (meses)");
    i0.ɵɵelement(941, "input", 219);
    i0.ɵɵelementStart(942, "small");
    i0.ɵɵtext(943, "Calculada pela data de nascimento.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(944, "label");
    i0.ɵɵtext(945, "Faixa et\u00E1ria");
    i0.ɵɵelement(946, "input", 220);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(947, "label");
    i0.ɵɵtext(948, "Data da compra");
    i0.ɵɵelement(949, "input", 221);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(950, "label", 222)(951, "span")(952, "input", 223);
    i0.ɵɵlistener("change", function AppComponent_Conditional_2_Template_input_change_952_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.atualizarConfirmacaoFinanceira()); });
    i0.ɵɵelementEnd();
    i0.ɵɵtext(953, " Confirmar valor a pagar posteriormente");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(954, "small");
    i0.ɵɵtext(955, "Os animais ser\u00E3o cadastrados agora, sem criar o lan\u00E7amento financeiro. Depois, confirme o valor no Financeiro.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(956, "label");
    i0.ɵɵtext(957);
    i0.ɵɵelement(958, "input", 224);
    i0.ɵɵelementStart(959, "small");
    i0.ɵɵtext(960);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(961, "label");
    i0.ɵɵtext(962);
    i0.ɵɵelement(963, "input", 225);
    i0.ɵɵelementStart(964, "small");
    i0.ɵɵtext(965, "Valor de todos os animais; ser\u00E1 dividido pelo tamanho do lote.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(966, "label");
    i0.ɵɵtext(967);
    i0.ɵɵelementStart(968, "select", 226)(969, "option", 17);
    i0.ɵɵtext(970, "Selecione");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(971, AppComponent_Conditional_2_For_972_Template, 2, 3, "option", 17, _forTrack0);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(973, "label");
    i0.ɵɵtext(974, "Fornecedor *");
    i0.ɵɵelement(975, "input", 227);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(976, "label");
    i0.ɵɵtext(977, "N\u00FAmero da nota fiscal");
    i0.ɵɵelement(978, "input", 228);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(979, "label");
    i0.ɵɵtext(980, "Status *");
    i0.ɵɵelementStart(981, "select", 229)(982, "option", 230);
    i0.ɵɵtext(983, "Ativo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(984, "option", 231);
    i0.ɵɵtext(985, "Vendido");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(986, "option", 232);
    i0.ɵɵtext(987, "Morto");
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(988, AppComponent_Conditional_2_Conditional_988_Template, 10, 1);
    i0.ɵɵelementStart(989, "label");
    i0.ɵɵtext(990, "Inscri\u00E7\u00E3o do propriet\u00E1rio *");
    i0.ɵɵelementStart(991, "select", 233);
    i0.ɵɵlistener("change", function AppComponent_Conditional_2_Template_select_change_991_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.formularioLote.controls.pastoId.setValue(null)); });
    i0.ɵɵelementStart(992, "option", 17);
    i0.ɵɵtext(993, "Selecione a inscri\u00E7\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(994, AppComponent_Conditional_2_For_995_Template, 2, 3, "option", 17, _forTrack0);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(996, AppComponent_Conditional_2_small_996_Template, 2, 0, "small", 157);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(997, "label");
    i0.ɵɵtext(998, "Pasto de entrada *");
    i0.ɵɵelementStart(999, "select", 234)(1000, "option", 17);
    i0.ɵɵtext(1001, "Selecione o pasto");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(1002, AppComponent_Conditional_2_For_1003_Template, 2, 2, "option", 17, _forTrack0);
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(1004, AppComponent_Conditional_2_small_1004_Template, 2, 0, "small", 157);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1005, "label", 127);
    i0.ɵɵtext(1006, "Observa\u00E7\u00F5es");
    i0.ɵɵelement(1007, "textarea", 235);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1008, "div", 236);
    i0.ɵɵtext(1009, "Exemplo dos brincos: ");
    i0.ɵɵelementStart(1010, "strong");
    i0.ɵɵtext(1011);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(1012, " em diante. ");
    i0.ɵɵconditionalCreate(1013, AppComponent_Conditional_2_Conditional_1013_Template, 5, 4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1014, "div", 84)(1015, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_button_click_1015_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.salvarRascunhoLote()); });
    i0.ɵɵtext(1016, "Salvar para completar depois");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1017, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_button_click_1017_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.adicionarItemNota()); });
    i0.ɵɵtext(1018, "Adicionar outro item da nota");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1019, "button", 170);
    i0.ɵɵtext(1020);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1021, "section", 238)(1022, "div", 172)(1023, "div")(1024, "h3");
    i0.ɵɵtext(1025, "Entradas em lote pendentes");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1026, "p");
    i0.ɵɵtext(1027, "Notas lidas ou formul\u00E1rios salvos que ainda n\u00E3o deram entrada nos animais.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1028, "strong");
    i0.ɵɵtext(1029);
    i0.ɵɵelementEnd()();
    i0.ɵɵrepeaterCreate(1030, AppComponent_Conditional_2_For_1031_Template, 26, 14, "article", 173, _forTrack0, false, AppComponent_Conditional_2_ForEmpty_1032_Template, 2, 0, "div", 174);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1033, "section", 239);
    i0.ɵɵconditionalCreate(1034, AppComponent_Conditional_2_Conditional_1034_Template, 115, 29)(1035, AppComponent_Conditional_2_Conditional_1035_Template, 40, 4, "div", 240);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1036, "section", 241)(1037, "div", 242)(1038, "div")(1039, "h2");
    i0.ɵɵtext(1040, "Controle de animais");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1041, "p");
    i0.ɵɵtext(1042, "Quantidade di\u00E1ria de compras, vendas e saldo acumulado do rebanho.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1043, "form", 243);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Template_form_ngSubmit_1043_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.gerarControleAnimais()); });
    i0.ɵɵelementStart(1044, "label");
    i0.ɵɵtext(1045, "Data inicial");
    i0.ɵɵelementStart(1046, "input", 244);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Template_input_ngModelChange_1046_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroControleInicio, $event) || (ctx_r1.filtroControleInicio = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1047, "label");
    i0.ɵɵtext(1048, "Data final");
    i0.ɵɵelementStart(1049, "input", 245);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Template_input_ngModelChange_1049_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroControleFim, $event) || (ctx_r1.filtroControleFim = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1050, "button", 170);
    i0.ɵɵtext(1051);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1052, "p", 246);
    i0.ɵɵtext(1053, "O saldo anterior considera todas as compras e vendas anteriores \u00E0 data inicial.");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(1054, AppComponent_Conditional_2_Conditional_1054_Template, 2, 1, "div", 7);
    i0.ɵɵconditionalCreate(1055, AppComponent_Conditional_2_Conditional_1055_Template, 27, 4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1056, "section", 247)(1057, "div", 242)(1058, "div")(1059, "h2");
    i0.ɵɵtext(1060, "Estoque por Inscri\u00E7\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1061, "p");
    i0.ɵɵtext(1062, "Gado ativo separado por sexo e faixa de idade em cada inscri\u00E7\u00E3o.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1063, "div", 248)(1064, "span");
    i0.ɵɵtext(1065, "Total em estoque");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1066, "strong");
    i0.ɵɵtext(1067);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1068, "small");
    i0.ɵɵtext(1069, "animal(is) ativo(s)");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1070, "div", 249);
    i0.ɵɵrepeaterCreate(1071, AppComponent_Conditional_2_For_1072_Template, 42, 6, "div", 250, _forTrack4, false, AppComponent_Conditional_2_ForEmpty_1073_Template, 2, 0, "p", 167);
    i0.ɵɵconditionalCreate(1074, AppComponent_Conditional_2_Conditional_1074_Template, 42, 4, "div", 251);
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(1075, "app-pesagem-animais", 252);
    i0.ɵɵelementStart(1076, "section", 253)(1077, "div", 242)(1078, "div")(1079, "h2");
    i0.ɵɵtext(1080, "Estoque de Gado por Pasto");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1081, "p");
    i0.ɵɵtext(1082, "Consolidado por pasto e hist\u00F3rico de movimenta\u00E7\u00F5es");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1083, "form", 243);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Template_form_ngSubmit_1083_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.gerarRelatorios()); });
    i0.ɵɵelementStart(1084, "label");
    i0.ɵɵtext(1085, "\u00C1rea / inscri\u00E7\u00E3o");
    i0.ɵɵelementStart(1086, "select", 254);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Template_select_ngModelChange_1086_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroRelatorio.areaId, $event) || (ctx_r1.filtroRelatorio.areaId = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(1087, "option", 17);
    i0.ɵɵtext(1088, "Todas as inscri\u00E7\u00F5es");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(1089, AppComponent_Conditional_2_For_1090_Template, 2, 3, "option", 17, _forTrack0);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1091, "label");
    i0.ɵɵtext(1092, "Data inicial");
    i0.ɵɵelementStart(1093, "input", 255);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Template_input_ngModelChange_1093_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroRelatorio.dataInicio, $event) || (ctx_r1.filtroRelatorio.dataInicio = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1094, "label");
    i0.ɵɵtext(1095, "Data final");
    i0.ɵɵelementStart(1096, "input", 256);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Template_input_ngModelChange_1096_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroRelatorio.dataFim, $event) || (ctx_r1.filtroRelatorio.dataFim = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1097, "button", 193);
    i0.ɵɵtext(1098, "Gerar relat\u00F3rio");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1099, "p", 246);
    i0.ɵɵtext(1100, "Sem filtros, o relat\u00F3rio consolida automaticamente todas as \u00E1reas e inscri\u00E7\u00F5es.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1101, "div", 248)(1102, "span");
    i0.ɵɵtext(1103, "Total na sele\u00E7\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1104, "strong");
    i0.ɵɵtext(1105);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1106, "small");
    i0.ɵɵtext(1107, "animal(is)");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1108, "div", 257)(1109, "h3");
    i0.ɵɵtext(1110, "Consolidado por pasto");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1111, "div", 97)(1112, "table")(1113, "thead")(1114, "tr")(1115, "th");
    i0.ɵɵtext(1116, "Pasto");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1117, "th");
    i0.ɵɵtext(1118, "F\u00EAmeas por idade");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1119, "th");
    i0.ɵɵtext(1120, "Machos por idade");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1121, "th", 75);
    i0.ɵɵtext(1122, "Total");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1123, "th", 75);
    i0.ɵɵtext(1124, "Animais");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1125, "tbody");
    i0.ɵɵrepeaterCreate(1126, AppComponent_Conditional_2_For_1127_Template, 19, 6, null, null, _forTrack1, false, AppComponent_Conditional_2_ForEmpty_1128_Template, 3, 0, "tr");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(1129, "div", 258)(1130, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_button_click_1130_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.alternarHistorico()); });
    i0.ɵɵtext(1131);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(1132, AppComponent_Conditional_2_Conditional_1132_Template, 23, 1, "div", 257);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1133, "section", 259);
    i0.ɵɵconditionalCreate(1134, AppComponent_Conditional_2_Conditional_1134_Template, 2, 1, "div", 260);
    i0.ɵɵconditionalCreate(1135, AppComponent_Conditional_2_Conditional_1135_Template, 2, 1, "div", 261);
    i0.ɵɵelementStart(1136, "section", 262)(1137, "div", 79)(1138, "h2");
    i0.ɵɵtext(1139);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1140, "p");
    i0.ɵɵtext(1141, "Cadastre ou altere banco, ag\u00EAncia, conta e saldo inicial.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1142, "form", 9);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Template_form_ngSubmit_1142_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.salvarConta()); });
    i0.ɵɵelementStart(1143, "div", 80)(1144, "label");
    i0.ɵɵtext(1145, "Nome da conta *");
    i0.ɵɵelement(1146, "input", 81);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1147, "label");
    i0.ɵɵtext(1148, "Banco *");
    i0.ɵɵelement(1149, "input", 263);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1150, "label");
    i0.ɵɵtext(1151, "Ag\u00EAncia");
    i0.ɵɵelement(1152, "input", 264);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1153, "label");
    i0.ɵɵtext(1154, "Conta");
    i0.ɵɵelement(1155, "input", 265);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1156, "label");
    i0.ɵɵtext(1157, "Saldo inicial");
    i0.ɵɵelement(1158, "input", 266);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1159, "label", 267);
    i0.ɵɵelement(1160, "input", 268);
    i0.ɵɵelementStart(1161, "span")(1162, "strong");
    i0.ɵɵtext(1163, "Principal");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1164, "small");
    i0.ɵɵtext(1165, "Usar como padr\u00E3o em novos lan\u00E7amentos financeiros.");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(1166, "div", 84);
    i0.ɵɵconditionalCreate(1167, AppComponent_Conditional_2_Conditional_1167_Template, 2, 0, "button", 168);
    i0.ɵɵelementStart(1168, "button", 85);
    i0.ɵɵtext(1169);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1170, "div", 269);
    i0.ɵɵrepeaterCreate(1171, AppComponent_Conditional_2_For_1172_Template, 13, 9, "article", null, _forTrack0);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1173, "div", 270)(1174, "div", 271)(1175, "article")(1176, "span");
    i0.ɵɵtext(1177, "Saldo total");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1178, "strong");
    i0.ɵɵtext(1179);
    i0.ɵɵpipe(1180, "currency");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1181, "article")(1182, "span");
    i0.ɵɵtext(1183, "Contas banc\u00E1rias");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1184, "strong");
    i0.ɵɵtext(1185);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1186, "article")(1187, "span");
    i0.ɵɵtext(1188, "Lan\u00E7amentos");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1189, "strong");
    i0.ɵɵtext(1190);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1191, "div", 272)(1192, "section", 273)(1193, "div", 79)(1194, "h2");
    i0.ɵɵtext(1195);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1196, "p");
    i0.ɵɵtext(1197, "\u00C1rea obrigat\u00F3ria para receitas; opcional para despesas.");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1198, "form", 9);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Template_form_ngSubmit_1198_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.salvarLancamento()); });
    i0.ɵɵelementStart(1199, "div", 274)(1200, "label");
    i0.ɵɵtext(1201, "Conta banc\u00E1ria *");
    i0.ɵɵelementStart(1202, "select", 160)(1203, "option", 17);
    i0.ɵɵtext(1204, "Selecione");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(1205, AppComponent_Conditional_2_For_1206_Template, 2, 2, "option", 17, _forTrack0);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1207, "label");
    i0.ɵɵtext(1208, "Tipo *");
    i0.ɵɵelementStart(1209, "select", 275);
    i0.ɵɵlistener("change", function AppComponent_Conditional_2_Template_select_change_1209_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); ctx_r1.formularioLancamento.controls.categoria.setValue(""); return i0.ɵɵresetView(ctx_r1.formularioLancamento.controls.descricao.setValue("")); });
    i0.ɵɵelementStart(1210, "option", 276);
    i0.ɵɵtext(1211, "Despesa");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1212, "option", 277);
    i0.ɵɵtext(1213, "Receita");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1214, "option", 278);
    i0.ɵɵtext(1215, "Compra de gado");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1216, "label");
    i0.ɵɵtext(1217, "Categoria * ");
    i0.ɵɵconditionalCreate(1218, AppComponent_Conditional_2_Conditional_1218_Template, 17, 0, "select", 279)(1219, AppComponent_Conditional_2_Conditional_1219_Template, 17, 0, "select", 279)(1220, AppComponent_Conditional_2_Conditional_1220_Template, 5, 0, "select", 279);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1221, "label");
    i0.ɵɵtext(1222, "Subcategoria (opcional)");
    i0.ɵɵelement(1223, "input", 280);
    i0.ɵɵelementStart(1224, "small");
    i0.ɵɵtext(1225, "Ser\u00E1 repetida em todos os meses programados.");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(1226, AppComponent_Conditional_2_Conditional_1226_Template, 11, 10, "label", 281);
    i0.ɵɵconditionalCreate(1227, AppComponent_Conditional_2_Conditional_1227_Template, 4, 1, "label");
    i0.ɵɵelementStart(1228, "label");
    i0.ɵɵtext(1229, "Fornecedor ou cliente *");
    i0.ɵɵelement(1230, "input", 282);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1231, "label");
    i0.ɵɵtext(1232);
    i0.ɵɵelement(1233, "input", 283);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1234, "label");
    i0.ɵɵtext(1235, "Data de emiss\u00E3o *");
    i0.ɵɵelement(1236, "input", 284);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1237, "label")(1238, "span", 285);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_span_click_1238_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.copiarEmissaoParaVencimento()); })("keydown.enter", function AppComponent_Conditional_2_Template_span_keydown_enter_1238_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.copiarEmissaoParaVencimento()); })("keydown.space", function AppComponent_Conditional_2_Template_span_keydown_space_1238_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); $event.preventDefault(); return i0.ɵɵresetView(ctx_r1.copiarEmissaoParaVencimento()); });
    i0.ɵɵtext(1239, "Data de vencimento *");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(1240, "input", 286);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1241, "label")(1242, "span", 287);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_span_click_1242_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.copiarVencimentoParaEfetivacao()); })("keydown.enter", function AppComponent_Conditional_2_Template_span_keydown_enter_1242_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.copiarVencimentoParaEfetivacao()); })("keydown.space", function AppComponent_Conditional_2_Template_span_keydown_space_1242_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); $event.preventDefault(); return i0.ɵɵresetView(ctx_r1.copiarVencimentoParaEfetivacao()); });
    i0.ɵɵtext(1243);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(1244, "input", 288);
    i0.ɵɵelementStart(1245, "small");
    i0.ɵɵtext(1246, "Preencha somente quando ocorrer.");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(1247, AppComponent_Conditional_2_Conditional_1247_Template, 7, 1);
    i0.ɵɵelementStart(1248, "label");
    i0.ɵɵtext(1249);
    i0.ɵɵelementStart(1250, "select", 164);
    i0.ɵɵlistener("change", function AppComponent_Conditional_2_Template_select_change_1250_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.formularioLancamento.controls.pastoId.setValue(null)); });
    i0.ɵɵelementStart(1251, "option", 17);
    i0.ɵɵtext(1252, "Sem v\u00EDnculo com \u00E1rea");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(1253, AppComponent_Conditional_2_For_1254_Template, 2, 3, "option", 17, _forTrack0);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1255, "label");
    i0.ɵɵtext(1256, "Pasto");
    i0.ɵɵelementStart(1257, "select", 289)(1258, "option", 17);
    i0.ɵɵtext(1259, "Custo geral da \u00E1rea");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(1260, AppComponent_Conditional_2_For_1261_Template, 2, 3, "option", 17, _forTrack0);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1262, "small");
    i0.ɵɵconditionalCreate(1263, AppComponent_Conditional_2_Conditional_1263_Template, 1, 1)(1264, AppComponent_Conditional_2_Conditional_1264_Template, 1, 0);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1265, "div", 84)(1266, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_button_click_1266_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.cancelarEdicaoLancamento()); });
    i0.ɵɵtext(1267, "Cancelar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1268, "button", 85);
    i0.ɵɵtext(1269);
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵconditionalCreate(1270, AppComponent_Conditional_2_Conditional_1270_Template, 96, 24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1271, "section", 290)(1272, "div", 73)(1273, "div")(1274, "h2");
    i0.ɵɵtext(1275, "Investimentos por \u00E1rea e pasto");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1276, "p");
    i0.ɵɵtext(1277, "Investimentos consolidados e animais por localiza\u00E7\u00E3o");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1278, "div", 291)(1279, "small");
    i0.ɵɵtext(1280, "Investimento total");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1281, "strong");
    i0.ɵɵtext(1282);
    i0.ɵɵpipe(1283, "currency");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1284, "div", 97)(1285, "table")(1286, "thead")(1287, "tr")(1288, "th");
    i0.ɵɵtext(1289, "Inscri\u00E7\u00E3o");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1290, "th");
    i0.ɵɵtext(1291, "\u00C1rea");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1292, "th");
    i0.ɵɵtext(1293, "Pasto");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1294, "th", 75);
    i0.ɵɵtext(1295, "Investimento");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1296, "th", 75);
    i0.ɵɵtext(1297, "An\u00E1lise");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1298, "tbody");
    i0.ɵɵrepeaterCreate(1299, AppComponent_Conditional_2_For_1300_Template, 15, 9, null, null, _forTrack5, false, AppComponent_Conditional_2_ForEmpty_1301_Template, 3, 0, "tr");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(1302, "section", 292)(1303, "div", 293)(1304, "div")(1305, "strong");
    i0.ɵɵtext(1306, "Analisar per\u00EDodo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1307, "small");
    i0.ɵɵtext(1308, "Filtro pela data de vencimento");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1309, "label");
    i0.ɵɵtext(1310, "Data inicial");
    i0.ɵɵelementStart(1311, "input", 294);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Template_input_ngModelChange_1311_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroFluxoInicio, $event) || (ctx_r1.filtroFluxoInicio = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("change", function AppComponent_Conditional_2_Template_input_change_1311_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.definirFimDoMes()); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1312, "label");
    i0.ɵɵtext(1313, "Data final");
    i0.ɵɵelementStart(1314, "input", 295);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Template_input_ngModelChange_1314_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroFluxoFim, $event) || (ctx_r1.filtroFluxoFim = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1315, "button", 296);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_button_click_1315_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.consultarPeriodoFluxo()); });
    i0.ɵɵtext(1316, "Consultar per\u00EDodo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1317, "button", 237);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_button_click_1317_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.limparPeriodoFluxo()); });
    i0.ɵɵtext(1318, "Restaurar per\u00EDodo");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1319, "div", 297)(1320, "article")(1321, "span");
    i0.ɵɵtext(1322, "A receber");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1323, "strong");
    i0.ɵɵtext(1324);
    i0.ɵɵpipe(1325, "currency");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1326, "article")(1327, "span");
    i0.ɵɵtext(1328, "A pagar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1329, "strong");
    i0.ɵɵtext(1330);
    i0.ɵɵpipe(1331, "currency");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1332, "article")(1333, "span");
    i0.ɵɵtext(1334, "Saldo projetado");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1335, "strong");
    i0.ɵɵtext(1336);
    i0.ɵɵpipe(1337, "currency");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1338, "div", 298)(1339, "h3");
    i0.ɵɵtext(1340, "Valores por dia");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1341, "div", 97)(1342, "table")(1343, "thead")(1344, "tr")(1345, "th");
    i0.ɵɵtext(1346, "Data de vencimento");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1347, "th", 75);
    i0.ɵɵtext(1348, "A receber");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1349, "th", 75);
    i0.ɵɵtext(1350, "A pagar");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1351, "th", 75);
    i0.ɵɵtext(1352, "Saldo do dia");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1353, "tbody");
    i0.ɵɵrepeaterCreate(1354, AppComponent_Conditional_2_For_1355_Template, 15, 20, "tr", null, _forTrack6, false, AppComponent_Conditional_2_ForEmpty_1356_Template, 3, 0, "tr");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(1357, "div", 299)(1358, "h3");
    i0.ɵɵtext(1359, "Contas do per\u00EDodo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1360, "div", 97)(1361, "table")(1362, "thead")(1363, "tr")(1364, "th");
    i0.ɵɵtext(1365, "Tipo");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1366, "th");
    i0.ɵɵtext(1367, "Data de vencimento");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1368, "th");
    i0.ɵɵtext(1369, "Fornecedor / cliente");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1370, "th", 75);
    i0.ɵɵtext(1371, "Valor");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1372, "tbody");
    i0.ɵɵrepeaterCreate(1373, AppComponent_Conditional_2_For_1374_Template, 13, 14, "tr", null, _forTrack0, false, AppComponent_Conditional_2_ForEmpty_1375_Template, 3, 0, "tr");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(1376, "div", 300)(1377, "span");
    i0.ɵɵtext(1378, "Per\u00EDodos anteriores em aberto:");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1379, "strong", 301);
    i0.ɵɵtext(1380);
    i0.ɵɵpipe(1381, "currency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1382, "strong", 302);
    i0.ɵɵtext(1383);
    i0.ɵɵpipe(1384, "currency");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1385, "button", 303);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_button_click_1385_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.exibirPendenciasAnteriores = !ctx_r1.exibirPendenciasAnteriores); });
    i0.ɵɵtext(1386);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(1387, AppComponent_Conditional_2_Conditional_1387_Template, 19, 1, "div", 304);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1388, "section", 305)(1389, "div", 73)(1390, "div")(1391, "h2");
    i0.ɵɵtext(1392, "Extrato banc\u00E1rio");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1393, "p");
    i0.ɵɵtext(1394, "Movimenta\u00E7\u00F5es pela data efetiva de pagamento ou recebimento");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1395, "form", 306);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Template_form_ngSubmit_1395_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.gerarExtrato()); });
    i0.ɵɵelementStart(1396, "label");
    i0.ɵɵtext(1397, "Conta banc\u00E1ria *");
    i0.ɵɵelementStart(1398, "select", 307);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Template_select_ngModelChange_1398_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroExtratoContaId, $event) || (ctx_r1.filtroExtratoContaId = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(1399, "option", 17);
    i0.ɵɵtext(1400, "Selecione a conta");
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(1401, AppComponent_Conditional_2_For_1402_Template, 2, 3, "option", 17, _forTrack0);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1403, "label");
    i0.ɵɵtext(1404, "Data inicial *");
    i0.ɵɵelementStart(1405, "input", 308);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Template_input_ngModelChange_1405_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroExtratoInicio, $event) || (ctx_r1.filtroExtratoInicio = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1406, "label");
    i0.ɵɵtext(1407, "Data final *");
    i0.ɵɵelementStart(1408, "input", 309);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Template_input_ngModelChange_1408_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroExtratoFim, $event) || (ctx_r1.filtroExtratoFim = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1409, "button", 170);
    i0.ɵɵtext(1410);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(1411, AppComponent_Conditional_2_Conditional_1411_Template, 60, 25);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1412, "section", 310)(1413, "div", 73)(1414, "div")(1415, "h2");
    i0.ɵɵtext(1416, "Demonstra\u00E7\u00E3o do Resultado do Exerc\u00EDcio");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1417, "p");
    i0.ɵɵtext(1418, "Receitas e despesas reconhecidas pelo crit\u00E9rio de data selecionado");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1419, "form", 311);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Template_form_ngSubmit_1419_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.gerarDre()); });
    i0.ɵɵelementStart(1420, "label");
    i0.ɵɵtext(1421, "M\u00EAs analisado *");
    i0.ɵɵelementStart(1422, "input", 312);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Template_input_ngModelChange_1422_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroDreMes, $event) || (ctx_r1.filtroDreMes = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1423, "label");
    i0.ɵɵtext(1424, "Data considerada *");
    i0.ɵɵelementStart(1425, "select", 313);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Template_select_ngModelChange_1425_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.criterioDataDre, $event) || (ctx_r1.criterioDataDre = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function AppComponent_Conditional_2_Template_select_ngModelChange_1425_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); ctx_r1.dre = null; return i0.ɵɵresetView(ctx_r1.dreAnalise = null); });
    i0.ɵɵelementStart(1426, "option", 314);
    i0.ɵɵtext(1427, "Data de lan\u00E7amento");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1428, "option", 315);
    i0.ɵɵtext(1429, "Data de vencimento");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1430, "option", 316);
    i0.ɵɵtext(1431, "Data de pagamento/recebimento");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1432, "button", 170);
    i0.ɵɵtext(1433);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1434, "button", 317);
    i0.ɵɵlistener("click", function AppComponent_Conditional_2_Template_button_click_1434_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.gerarDreAnalise()); });
    i0.ɵɵtext(1435);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(1436, AppComponent_Conditional_2_Conditional_1436_Template, 50, 30);
    i0.ɵɵconditionalCreate(1437, AppComponent_Conditional_2_Conditional_1437_Template, 34, 13, "section", 318);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1438, "section", 319)(1439, "div", 73)(1440, "div")(1441, "h2");
    i0.ɵɵtext(1442, "Demonstrativo de vendas");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1443, "p");
    i0.ɵɵtext(1444, "Resultado individual dos animais vendidos no per\u00EDodo.");
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(1445, AppComponent_Conditional_2_Conditional_1445_Template, 2, 0, "button", 320);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1446, "form", 321);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Template_form_ngSubmit_1446_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.gerarDemonstrativoVendas()); });
    i0.ɵɵelementStart(1447, "label");
    i0.ɵɵtext(1448, "Data inicial *");
    i0.ɵɵelementStart(1449, "input", 322);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Template_input_ngModelChange_1449_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroDemonstrativoInicio, $event) || (ctx_r1.filtroDemonstrativoInicio = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1450, "label");
    i0.ɵɵtext(1451, "Data final *");
    i0.ɵɵelementStart(1452, "input", 323);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Template_input_ngModelChange_1452_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.filtroDemonstrativoFim, $event) || (ctx_r1.filtroDemonstrativoFim = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1453, "button", 15);
    i0.ɵɵtext(1454);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(1455, AppComponent_Conditional_2_Conditional_1455_Template, 2, 1, "div", 324);
    i0.ɵɵconditionalCreate(1456, AppComponent_Conditional_2_Conditional_1456_Template, 49, 21, "div", 325);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1457, "section", 326)(1458, "div", 79)(1459, "div")(1460, "h2");
    i0.ɵɵtext(1461, "Trava financeira");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1462, "p");
    i0.ɵɵtext(1463, "Depois de definida, nenhuma movimenta\u00E7\u00E3o com data igual ou anterior poder\u00E1 ser inclu\u00EDda, alterada ou exclu\u00EDda.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1464, "div", 327)(1465, "span");
    i0.ɵɵtext(1466, "Per\u00EDodo atualmente travado at\u00E9");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(1467, "strong");
    i0.ɵɵtext(1468);
    i0.ɵɵpipe(1469, "date");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(1470, "form", 328);
    i0.ɵɵlistener("ngSubmit", function AppComponent_Conditional_2_Template_form_ngSubmit_1470_listener() { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.salvarTravaFinanceira()); });
    i0.ɵɵelementStart(1471, "div", 80)(1472, "label");
    i0.ɵɵtext(1473, "Travar movimenta\u00E7\u00F5es at\u00E9 *");
    i0.ɵɵelementStart(1474, "input", 329);
    i0.ɵɵtwoWayListener("ngModelChange", function AppComponent_Conditional_2_Template_input_ngModelChange_1474_listener($event) { i0.ɵɵrestoreView(_r5); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.dataTravaFinanceira, $event) || (ctx_r1.dataTravaFinanceira = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(1475, "div", 84)(1476, "button", 15);
    i0.ɵɵtext(1477);
    i0.ɵɵelementEnd()()();
    i0.ɵɵconditionalCreate(1478, AppComponent_Conditional_2_Conditional_1478_Template, 2, 0, "div", 7);
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(1479, AppComponent_Conditional_2_Conditional_1479_Template, 58, 15, "section", 330);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(184);
    i0.ɵɵconditional(ctx_r1.lembretesAtivos.length ? 184 : -1);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", ctx_r1.sessao.usuario.nome, " ");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate2("Cliente: ", ctx_r1.sessao.produtor.nome, " \u00B7 ", ctx_r1.sessao.perfil === "ADMIN" ? "Administrador" : "Usu\u00E1rio");
    i0.ɵɵadvance(9);
    i0.ɵɵconditional(ctx_r1.sessao.perfil === "ADMIN" ? 201 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.sessao.administradorPlataforma ? 202 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "inicio");
    i0.ɵɵadvance(13);
    i0.ɵɵtextInterpolate(ctx_r1.femeas);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.machos);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.total);
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "inicio");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.valoresDashboardVisiveis ? "\u25C9" : "\u25C9\u0338");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.valoresDashboardVisiveis ? "Ocultar valores" : "Exibir valores");
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r1.valoresDashboardVisiveis ? i0.ɵɵpipeBind2(242, 240, ctx_r1.totalPendenteReceber, "BRL") : "\u2022\u2022\u2022\u2022\u2022\u2022");
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(ctx_r1.valoresDashboardVisiveis ? i0.ɵɵpipeBind2(250, 243, ctx_r1.totalPendentePagar, "BRL") : "\u2022\u2022\u2022\u2022\u2022\u2022");
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate(ctx_r1.valoresDashboardVisiveis ? i0.ɵɵpipeBind2(258, 246, ctx_r1.saldoTotal, "BRL") : "\u2022\u2022\u2022\u2022\u2022\u2022");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("", ctx_r1.contasBancarias.length, " conta(s) banc\u00E1ria(s)");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.valoresDashboardVisiveis ? i0.ɵɵpipeBind2(266, 249, ctx_r1.saldoTotalConsolidado, "BRL") : "\u2022\u2022\u2022\u2022\u2022\u2022");
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate(ctx_r1.areas.length);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(ctx_r1.totalPastos);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(ctx_r1.total);
    i0.ɵɵadvance(23);
    i0.ɵɵrepeater(ctx_r1.consolidadoPorPasto);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva === "inicio");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.tituloPagina);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.subtituloPagina);
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "meu-perfil");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.erroPerfil ? 323 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.mensagemPerfil ? 324 : -1);
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("formGroup", ctx_r1.formularioPerfil);
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("value", (ctx_r1.perfilUsuario == null ? null : ctx_r1.perfilUsuario.login) || ctx_r1.sessao.usuario.login);
    i0.ɵɵadvance(16);
    i0.ɵɵproperty("formGroup", ctx_r1.formularioSenha);
    i0.ɵɵadvance(16);
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "produtor-usuarios");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.erroUsuarios ? 372 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.mensagemUsuarios ? 373 : -1);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate1("O usu\u00E1rio receber\u00E1 acesso aos dados do cliente ", ctx_r1.sessao.produtor.nome, ".");
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r1.formularioUsuario);
    i0.ɵɵadvance(26);
    i0.ɵɵconditional(ctx_r1.editandoUsuarioId ? 407 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.senhaUsuarioId ? 408 : -1);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate1("", ctx_r1.usuariosProdutor.length, " usu\u00E1rio(s) vinculado(s) ao cliente.");
    i0.ɵɵadvance(16);
    i0.ɵɵrepeater(ctx_r1.usuariosProdutor);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "plataforma-clientes");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.erroClientes ? 435 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.mensagemClientes ? 436 : -1);
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("formGroup", ctx_r1.formularioCliente);
    i0.ɵɵadvance(21);
    i0.ɵɵconditional(ctx_r1.formularioCliente.controls.tipoPessoa.value === "PF" ? 465 : 466);
    i0.ɵɵadvance(106);
    i0.ɵɵproperty("disabled", ctx_r1.salvandoCliente);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.salvandoCliente ? "Salvando..." : "Cadastrar cliente");
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate1("", ctx_r1.clientesPlataforma.length, " cliente(s) na plataforma.");
    i0.ɵɵadvance(16);
    i0.ɵɵrepeater(ctx_r1.clientesPlataforma);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.clienteUsuariosAberto ? 598 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.clienteEditando ? 599 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "agenda");
    i0.ɵɵadvance(12);
    i0.ɵɵtextInterpolate(ctx_r1.eventosAgenda.length);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.lembretesAtivos.length);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.lembretesAtivos.length ? 620 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.exibindoFormularioAgenda ? 621 : 622);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "inicio");
    i0.ɵɵadvance(15);
    i0.ɵɵrepeater(ctx_r1.graficoAquisicoesVendas);
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.mensagem ? 640 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.erro ? 641 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "vendas");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.erroVenda ? 643 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.mensagemVenda ? 644 : -1);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.editandoVendaId ? "Alterar venda" : "Nova venda");
    i0.ɵɵadvance(9);
    i0.ɵɵconditional(ctx_r1.arquivoNotaFiscalVenda ? 658 : -1);
    i0.ɵɵadvance();
    i0.ɵɵclassProp("disabled", ctx_r1.lendoNotaFiscalVenda);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.lendoNotaFiscalVenda ? "Lendo notas..." : "Selecionar notas fiscais");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.lendoNotaFiscalVenda || ctx_r1.baixaVendaRealizada);
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r1.formularioVenda);
    i0.ɵɵadvance(20);
    i0.ɵɵclassProp("invalid-field", ctx_r1.formularioVenda.controls.valorTotal.touched && ctx_r1.formularioVenda.controls.valorTotal.invalid);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r1.formularioVenda.controls.valorTotal.touched && ctx_r1.formularioVenda.controls.valorTotal.invalid);
    i0.ɵɵadvance();
    i0.ɵɵclassProp("invalid-field", ctx_r1.formularioVenda.controls.dataPrimeiroVencimento.touched && ctx_r1.formularioVenda.controls.dataPrimeiroVencimento.invalid);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", ctx_r1.formularioVenda.controls.dataPrimeiroVencimento.touched && ctx_r1.formularioVenda.controls.dataPrimeiroVencimento.invalid);
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.contasBancarias);
    i0.ɵɵadvance(12);
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.areas);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r1.vendedorNotaVenda || "N\u00E3o identificado");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.quantidadeNotaVenda ?? "N\u00E3o identificada");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.animaisSelecionadosVenda.size);
    i0.ɵɵadvance(5);
    i0.ɵɵconditional(ctx_r1.divergenciaQuantidadeVenda ? 733 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.animaisDisponiveisVenda);
    i0.ɵɵadvance(4);
    i0.ɵɵconditional(ctx_r1.editandoVendaId ? 739 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(!ctx_r1.baixaVendaRealizada ? 740 : 741);
    i0.ɵɵadvance(10);
    i0.ɵɵtextInterpolate(ctx_r1.rascunhosVenda.length);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.rascunhosVenda);
    i0.ɵɵadvance(28);
    i0.ɵɵrepeater(ctx_r1.vendas);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "transferencia-pastos");
    i0.ɵɵadvance(10);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.localOrigemTransferencia);
    i0.ɵɵadvance(3);
    i0.ɵɵrepeater(ctx_r1.pastosDisponiveis);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.localDestinoTransferencia);
    i0.ɵɵadvance(3);
    i0.ɵɵrepeater(ctx_r1.pastosDestinoTransferencia);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.animaisTransferencia.length);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("animal(is) existente(s) ", ctx_r1.localOrigemTransferencia ? "neste pasto" : "nos pastos");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.animaisSelecionadosTransferencia.size);
    i0.ɵɵadvance(8);
    i0.ɵɵproperty("checked", ctx_r1.todosAnimaisTransferenciaSelecionados);
    i0.ɵɵadvance(12);
    i0.ɵɵrepeater(ctx_r1.animaisTransferencia);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("disabled", ctx_r1.transferindo || !ctx_r1.animaisSelecionadosTransferencia.size || !ctx_r1.localDestinoTransferencia);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.transferindo ? "Transferindo..." : "Transferir selecionados");
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "cadastro-localizacoes");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("formGroup", ctx_r1.formularioArea);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.editandoAreaId ? "Retificar inscri\u00E7\u00E3o de produtor" : "Nova inscri\u00E7\u00E3o de produtor");
    i0.ɵɵadvance(8);
    i0.ɵɵconditional(ctx_r1.editandoAreaId ? 850 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.editandoAreaId ? "Salvar altera\u00E7\u00F5es" : "Cadastrar inscri\u00E7\u00E3o");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.areas.length ? 853 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "cadastro-pastos");
    i0.ɵɵadvance(7);
    i0.ɵɵconditional(ctx_r1.exibindoFormularioPasto ? 861 : 862);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "cadastro-lote");
    i0.ɵɵadvance(7);
    i0.ɵɵconditional(ctx_r1.mensagemLote ? 870 : -1);
    i0.ɵɵadvance(7);
    i0.ɵɵconditional(ctx_r1.arquivoNotaFiscal ? 877 : -1);
    i0.ɵɵadvance();
    i0.ɵɵclassProp("disabled", ctx_r1.lendoNotaFiscal);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.lendoNotaFiscal ? "Lendo notas..." : "Selecionar arquivos");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.lendoNotaFiscal);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.progressoLeituraNota ? 881 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("formGroup", ctx_r1.formularioLote);
    i0.ɵɵadvance(59);
    i0.ɵɵproperty("value", ctx_r1.idadeMesesLote ?? "");
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("value", ctx_r1.faixaIdadeLote);
    i0.ɵɵadvance(11);
    i0.ɵɵtextInterpolate1("Data de vencimento", ctx_r1.formularioLote.controls.financeiroPendente.value ? "" : " *");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.formularioLote.controls.financeiroPendente.value ? "Pode ser informada posteriormente." : "Ser\u00E1 criada uma obriga\u00E7\u00E3o no financeiro.");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("Valor total da compra", ctx_r1.formularioLote.controls.financeiroPendente.value ? "" : " *");
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate1("Conta de pagamento", ctx_r1.formularioLote.controls.financeiroPendente.value ? "" : " *");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.contasBancarias);
    i0.ɵɵadvance(17);
    i0.ɵɵconditional(ctx_r1.formularioLote.controls.status.value === "VENDIDO" ? 988 : -1);
    i0.ɵɵadvance();
    i0.ɵɵclassProp("invalid-field", ctx_r1.formularioLote.controls.areaProprietarioId.touched && ctx_r1.formularioLote.controls.areaProprietarioId.invalid);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.areas);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.formularioLote.controls.areaProprietarioId.touched && ctx_r1.formularioLote.controls.areaProprietarioId.invalid);
    i0.ɵɵadvance();
    i0.ɵɵclassProp("invalid-field", ctx_r1.formularioLote.controls.pastoId.touched && ctx_r1.formularioLote.controls.pastoId.invalid);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", !ctx_r1.formularioLote.controls.areaProprietarioId.value);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.pastosProprietarioLote);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r1.formularioLote.controls.pastoId.touched && ctx_r1.formularioLote.controls.pastoId.invalid);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate2("", ctx_r1.formularioLote.value.prefixoBrinco || "PREFIXO", "-", (ctx_r1.formularioLote.value.numeroInicial || 1).toString().padStart(3, "0"));
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r1.valorUnitarioLote !== null ? 1013 : -1);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("disabled", ctx_r1.salvando);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.salvando ? "Cadastrando item..." : "Dar entrada neste item");
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate(ctx_r1.rascunhosLote.length);
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.rascunhosLote);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "cadastro-animais");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.exibindoFormularioAnimal ? 1034 : 1035);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "controle-animais");
    i0.ɵɵadvance(10);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroControleInicio);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroControleFim);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.carregandoControle);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.carregandoControle ? "Gerando..." : "Filtrar per\u00EDodo");
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.erroControle ? 1054 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.controleAnimais ? 1055 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "estoque-inscricao");
    i0.ɵɵadvance(11);
    i0.ɵɵtextInterpolate(ctx_r1.totalEstoqueInscricoes);
    i0.ɵɵadvance(4);
    i0.ɵɵrepeater(ctx_r1.estoquePorInscricao);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.estoqueTodasInscricoes.total > 0 ? 1074 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "pesagem-animais")("animais", ctx_r1.animais)("areas", ctx_r1.areas);
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "relatorio-pastos");
    i0.ɵɵadvance(10);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroRelatorio.areaId);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.areas);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroRelatorio.dataInicio);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroRelatorio.dataFim);
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate(ctx_r1.totalConsolidado);
    i0.ɵɵadvance(21);
    i0.ɵɵrepeater(ctx_r1.consolidadoPorPasto);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.historicoVisivel ? "Ocultar hist\u00F3rico de movimenta\u00E7\u00F5es" : "Visualizar hist\u00F3rico de movimenta\u00E7\u00F5es");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.historicoVisivel ? 1132 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "financeiro-contas" && ctx_r1.paginaAtiva !== "financeiro-lancamentos" && ctx_r1.paginaAtiva !== "financeiro-investimentos" && ctx_r1.paginaAtiva !== "financeiro-fluxo" && ctx_r1.paginaAtiva !== "financeiro-extrato" && ctx_r1.paginaAtiva !== "financeiro-dre" && ctx_r1.paginaAtiva !== "financeiro-demonstrativo-vendas" && ctx_r1.paginaAtiva !== "financeiro-trava");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.erroFinanceiro ? 1134 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.mensagemFinanceiro ? 1135 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "financeiro-contas");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.editandoContaId ? "Alterar conta banc\u00E1ria" : "Nova conta banc\u00E1ria");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("formGroup", ctx_r1.formularioConta);
    i0.ɵɵadvance(25);
    i0.ɵɵconditional(ctx_r1.editandoContaId ? 1167 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r1.editandoContaId ? "Salvar altera\u00E7\u00F5es" : "Salvar conta");
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.contasBancarias);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "financeiro-lancamentos");
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", ctx_r1.exibindoFormularioLancamento);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(1180, 252, ctx_r1.saldoTotal, "BRL"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r1.contasBancarias.length);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.lancamentosFinanceiros.length);
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", !ctx_r1.exibindoFormularioLancamento);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r1.editandoLancamentoId ? "Editar lan\u00E7amento" : "Novo lan\u00E7amento");
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("formGroup", ctx_r1.formularioLancamento);
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.contasBancarias);
    i0.ɵɵadvance(13);
    i0.ɵɵconditional(ctx_r1.formularioLancamento.controls.tipo.value === "ENTRADA" ? 1218 : ctx_r1.formularioLancamento.controls.tipo.value === "COMPRA_GADO" ? 1219 : 1220);
    i0.ɵɵadvance(8);
    i0.ɵɵconditional(ctx_r1.formularioLancamento.controls.tipo.value === "SAIDA" ? 1226 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.formularioLancamento.controls.tipo.value !== "COMPRA_GADO" ? 1227 : -1);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate(ctx_r1.formularioLancamento.controls.tipo.value === "COMPRA_GADO" ? "Valor total da compra *" : "Valor *");
    i0.ɵɵadvance(11);
    i0.ɵɵtextInterpolate(ctx_r1.formularioLancamento.controls.tipo.value === "ENTRADA" ? "Data do recebimento" : "Data do pagamento");
    i0.ɵɵadvance(4);
    i0.ɵɵconditional(!ctx_r1.editandoLancamentoId && ctx_r1.formularioLancamento.controls.tipo.value === "SAIDA" ? 1247 : -1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("\u00C1rea ", ctx_r1.formularioLancamento.controls.tipo.value === "ENTRADA" ? "*" : "(opcional)");
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.areas);
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("disabled", !ctx_r1.formularioLancamento.controls.areaId.value);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.pastosAreaLancamento);
    i0.ɵɵadvance(3);
    i0.ɵɵconditional(ctx_r1.formularioLancamento.controls.areaId.value ? 1263 : 1264);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(ctx_r1.editandoLancamentoId ? "Salvar altera\u00E7\u00F5es" : "Salvar lan\u00E7amento");
    i0.ɵɵadvance();
    i0.ɵɵconditional(!ctx_r1.exibindoFormularioLancamento ? 1270 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "financeiro-investimentos");
    i0.ɵɵadvance(11);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(1283, 255, ctx_r1.totalInvestimentos, "BRL"));
    i0.ɵɵadvance(17);
    i0.ɵɵrepeater(ctx_r1.custosLocalizacao);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "financeiro-fluxo");
    i0.ɵɵadvance(9);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroFluxoInicio);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroFluxoFim);
    i0.ɵɵadvance(10);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(1325, 258, ctx_r1.totalReceber, "BRL"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(1331, 261, ctx_r1.totalPagar, "BRL"));
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(1337, 264, ctx_r1.saldoProjetado, "BRL"));
    i0.ɵɵadvance(18);
    i0.ɵɵrepeater(ctx_r1.fluxoCaixaDiario);
    i0.ɵɵadvance(19);
    i0.ɵɵrepeater(ctx_r1.contasDoPeriodo);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate1("A receber ", i0.ɵɵpipeBind2(1381, 267, ctx_r1.totalAnteriorReceber, "BRL"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate1("A pagar ", i0.ɵɵpipeBind2(1384, 270, ctx_r1.totalAnteriorPagar, "BRL"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r1.exibirPendenciasAnteriores ? "Ocultar per\u00EDodos anteriores" : "Ver valores anteriores ao per\u00EDodo");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.exibirPendenciasAnteriores ? 1387 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "financeiro-extrato");
    i0.ɵɵadvance(10);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroExtratoContaId);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngValue", null);
    i0.ɵɵadvance(2);
    i0.ɵɵrepeater(ctx_r1.contasBancarias);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroExtratoInicio);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroExtratoFim);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.carregandoExtrato);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.carregandoExtrato ? "Gerando..." : "Gerar extrato");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.extratoBancario ? 1411 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "financeiro-dre");
    i0.ɵɵadvance(10);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroDreMes);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.criterioDataDre);
    i0.ɵɵadvance(7);
    i0.ɵɵproperty("disabled", ctx_r1.carregandoDre);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.carregandoDre ? "Gerando..." : "Gerar DRE mensal");
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.carregandoDreAnalise);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.carregandoDreAnalise ? "Analisando..." : "DRE an\u00E1lise Vert. / Horiz.");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.dre ? 1436 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.dreAnalise ? 1437 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "financeiro-demonstrativo-vendas");
    i0.ɵɵadvance(7);
    i0.ɵɵconditional(ctx_r1.demonstrativoVendas ? 1445 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroDemonstrativoInicio);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.filtroDemonstrativoFim);
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.carregandoDemonstrativo);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.carregandoDemonstrativo ? "Gerando..." : "Gerar demonstrativo");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.erroDemonstrativo ? 1455 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.demonstrativoVendas ? 1456 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("hidden", ctx_r1.paginaAtiva !== "financeiro-trava");
    i0.ɵɵadvance(11);
    i0.ɵɵtextInterpolate(ctx_r1.travaFinanceiraAtual ? i0.ɵɵpipeBind2(1469, 273, ctx_r1.travaFinanceiraAtual, "dd/MM/yyyy") : "Nenhuma trava definida");
    i0.ɵɵadvance(6);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.dataTravaFinanceira);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.salvandoTrava || ctx_r1.sessao.perfil !== "ADMIN");
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.salvandoTrava ? "Salvando..." : "Aplicar trava");
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.sessao.perfil !== "ADMIN" ? 1478 : -1);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r1.relatorioAnimaisVisivel ? 1479 : -1);
} }
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
export class AppComponent {
    fb = inject(FormBuilder);
    service = inject(AnimalService);
    localizacaoService = inject(LocalizacaoService);
    relatorioService = inject(RelatorioService);
    financeiroService = inject(FinanceiroService);
    pdfReportService = inject(PdfReportService);
    agendaService = inject(AgendaService);
    vendaService = inject(VendaService);
    authService = inject(AuthService);
    workerNotaFiscal = null;
    atualizacaoAutomaticaId = null;
    fechamentoMenuId = null;
    atualizarAoFocar = () => this.atualizarTudo();
    ultimaDataEmissaoLancamento = this.dataLocalHoje();
    animais = [];
    sessao = null;
    verificandoSessao = true;
    erroLogin = '';
    mensagemLogin = '';
    entrando = false;
    senhaVisivel = false;
    recuperandoSenha = false;
    produtoresLogin = [];
    produtorLoginId = null;
    usuariosProdutor = [];
    erroUsuarios = '';
    mensagemUsuarios = '';
    perfilUsuario = null;
    clientesPlataforma = [];
    clienteUsuariosAberto = null;
    clienteEditando = null;
    usuariosCliente = [];
    carregandoUsuariosCliente = false;
    salvandoCliente = false;
    erroUsuariosCliente = '';
    erroPerfil = '';
    mensagemPerfil = '';
    erroClientes = '';
    mensagemClientes = '';
    editandoUsuarioId = null;
    senhaUsuarioId = null;
    formularioLogin = this.fb.nonNullable.group({ login: ['', Validators.required], senha: ['', Validators.required] });
    formularioUsuario = this.fb.nonNullable.group({ nome: ['', Validators.required], login: ['', Validators.required], email: ['', [Validators.required, Validators.email]], senha: ['', [Validators.required, Validators.minLength(8)]], perfil: ['USUARIO', Validators.required] });
    formularioEditarUsuario = this.fb.nonNullable.group({ nome: ['', Validators.required], email: ['', [Validators.required, Validators.email]], perfil: ['USUARIO', Validators.required], ativo: [true] });
    formularioSenhaUsuario = this.fb.nonNullable.group({ novaSenha: ['', [Validators.required, Validators.minLength(8)]] });
    formularioPerfil = this.fb.nonNullable.group({ nome: ['', Validators.required], email: ['', [Validators.required, Validators.email]] });
    formularioSenha = this.fb.nonNullable.group({ senhaAtual: ['', Validators.required], novaSenha: ['', [Validators.required, Validators.minLength(8)]], confirmacao: ['', Validators.required] });
    formularioCliente = this.fb.nonNullable.group({ nome: ['', Validators.required], tipoPessoa: ['PF', Validators.required], cpfCnpj: ['', Validators.required], nomeFantasia: [''], dataNascimento: [''], dataAbertura: [''], inscricaoEstadual: [''], telefone: [''], whatsapp: [''], email: ['', Validators.email], emailFinanceiro: ['', Validators.email], responsavelNome: [''], responsavelCpf: [''], responsavelTelefone: [''], responsavelEmail: ['', Validators.email], cep: [''], logradouro: [''], numero: [''], complemento: [''], bairro: [''], cidade: [''], uf: [''], diaVencimento: [null, [Validators.min(1), Validators.max(31)]], plano: [''], valorMensal: [null, Validators.min(0)], inicioContrato: [''], fimContrato: [''], formaPagamento: [''], observacoes: [''], adminNome: ['', Validators.required], login: ['', Validators.required], adminEmail: ['', [Validators.required, Validators.email]], senha: ['', [Validators.required, Validators.minLength(8)]] });
    formularioEditarCliente = this.fb.nonNullable.group({ nome: ['', Validators.required], tipoPessoa: ['PF', Validators.required], cpfCnpj: ['', Validators.required], nomeFantasia: [''], dataNascimento: [''], dataAbertura: [''], inscricaoEstadual: [''], telefone: [''], whatsapp: [''], email: ['', Validators.email], emailFinanceiro: ['', Validators.email], responsavelNome: [''], responsavelCpf: [''], responsavelTelefone: [''], responsavelEmail: ['', Validators.email], cep: [''], logradouro: [''], numero: [''], complemento: [''], bairro: [''], cidade: [''], uf: [''], diaVencimento: [null, [Validators.min(1), Validators.max(31)]], plano: [''], valorMensal: [null, Validators.min(0)], inicioContrato: [''], fimContrato: [''], formaPagamento: [''], observacoes: [''] });
    busca = '';
    editandoId = null;
    exibindoFormularioAnimal = false;
    carregando = false;
    salvando = false;
    tentouSalvar = false;
    mensagem = '';
    erro = '';
    mensagemLote = '';
    lendoNotaFiscal = false;
    lendoNotaFiscalVenda = false;
    arquivoNotaFiscalVenda = '';
    progressoNotaVenda = '';
    arquivoNotaFiscal = '';
    progressoLeituraNota = '';
    rascunhosLote = [];
    rascunhoLoteAtualId = null;
    erroFinanceiro = '';
    mensagemFinanceiro = '';
    editandoLancamentoId = null;
    exibindoFormularioLancamento = false;
    lancamentoVisualizadoId = null;
    areas = [];
    pastosDisponiveis = [];
    catalogoPastos = [];
    editandoAreaId = null;
    editandoPastoId = null;
    exibindoFormularioPasto = false;
    consolidado = [];
    historico = [];
    filtroRelatorio = { areaId: null, dataInicio: '', dataFim: '' };
    relatorioAnimaisVisivel = false;
    filtroStatusAnimaisRelatorio = 'ATIVO';
    paginaAtiva = 'inicio';
    contasBancarias = [];
    editandoContaId = null;
    dataTravaFinanceira = '';
    travaFinanceiraAtual = null;
    salvandoTrava = false;
    categoriasDespesa = [];
    novaCategoriaDespesa = '';
    editandoCategoriaDespesaId = null;
    selecionandoCategoriaDespesa = false;
    categoriaDespesaSelecionadaId = null;
    ordenacaoLancamentos = 'dataVencimento';
    direcaoLancamentos = 'asc';
    filtroSituacaoMovimentos = 'A_PAGAR';
    valoresDashboardVisiveis = false;
    filtroMovimento = { texto: '', fornecedor: '', tipo: 'TODOS', categoria: '', subcategoria: '', dataInicio: '', dataFim: '', valorMinimo: null, valorMaximo: null };
    tentouSalvarLancamento = false;
    lancamentosFinanceiros = [];
    todosLancamentosFinanceiros = [];
    custosLocalizacao = [];
    titulosFinanceiros = [];
    filtroFluxoInicio = this.dataLocalHoje();
    filtroFluxoFim = this.fimPeriodoPadrao(this.filtroFluxoInicio);
    periodoFluxoInicio = this.filtroFluxoInicio;
    periodoFluxoFim = this.filtroFluxoFim;
    filtroExtratoContaId = null;
    filtroExtratoInicio = `${this.dataLocalHoje().slice(0, 7)}-01`;
    filtroExtratoFim = this.dataLocalHoje();
    extratoBancario = null;
    carregandoExtrato = false;
    filtroDreInicio = `${this.dataLocalHoje().slice(0, 7)}-01`;
    filtroDreFim = this.dataLocalHoje();
    filtroDreMes = this.dataLocalHoje().slice(0, 7);
    criterioDataDre = 'LANCAMENTO';
    dreAnalise = null;
    carregandoDreAnalise = false;
    larguraMatrizDre = 0;
    larguraBarraDre = 0;
    esquerdaBarraDre = 0;
    exibirBarraDre = false;
    dre = null;
    filtroDemonstrativoInicio = `${this.dataLocalHoje().slice(0, 7)}-01`;
    filtroDemonstrativoFim = this.dataLocalHoje();
    demonstrativoVendas = null;
    carregandoDemonstrativo = false;
    erroDemonstrativo = '';
    carregandoDre = false;
    exibirPendenciasAnteriores = false;
    localizacaoFinanceiraAberta = '';
    animaisCusto = [];
    areaExpandidaId = null;
    animaisArea = [];
    carregandoAnimaisArea = false;
    pastoRelatorioExpandidoId = null;
    animaisPastoRelatorio = [];
    carregandoAnimaisPastoRelatorio = false;
    animalVisualizadoId = null;
    lotesAbertos = new Set();
    historicoVisivel = false;
    graficoAquisicoesVendas = [];
    filtroControleInicio = `${this.dataLocalHoje().slice(0, 7)}-01`;
    filtroControleFim = this.dataLocalHoje();
    controleAnimais = null;
    carregandoControle = false;
    erroControle = '';
    exibirControleFaixas = false;
    localOrigemTransferencia = '';
    localDestinoTransferencia = '';
    animaisSelecionadosTransferencia = new Set();
    transferindo = false;
    eventosAgenda = [];
    eventoAgendaEditandoId = null;
    exibindoFormularioAgenda = false;
    exibindoCalendarioAgenda = false;
    vendas = [];
    editandoVendaId = null;
    animaisSelecionadosVenda = new Set();
    salvandoVenda = false;
    erroVenda = '';
    mensagemVenda = '';
    baixaVendaRealizada = false;
    quantidadeNotaVenda = null;
    vendedorNotaVenda = '';
    tentouSalvarVenda = false;
    rascunhosVenda = [];
    rascunhoVendaAtualId = null;
    formularioAgenda = this.fb.group({ titulo: ['', Validators.required], descricao: [''], dataEvento: ['', Validators.required], prioridade: ['MEDIA', Validators.required], recorrencia: ['NENHUMA', Validators.required], antecedenciaMinutos: [1440, [Validators.required, Validators.min(0)]] });
    get tituloPagina() {
        const titulos = {
            inicio: 'Visão geral do rebanho',
            agenda: 'Agenda e Lembretes',
            vendas: 'Vendas e baixa de animais',
            'meu-perfil': 'Meu Perfil',
            'produtor-usuarios': 'Usuários do Produtor',
            'plataforma-clientes': 'Administração de Clientes',
            'cadastro-animais': 'Cadastro de Animais',
            'cadastro-lote': 'Aquisição de Lote',
            'transferencia-pastos': 'Transferência de Gado entre Pastos',
            'cadastro-localizacoes': 'Cadastro de Inscrições',
            'cadastro-pastos': 'Cadastro de Pastos',
            'relatorio-pastos': 'Estoque de Gado por Pasto',
            'relatorio-animais': 'Animais Cadastrados',
            'controle-animais': 'Controle de Animais',
            'estoque-inscricao': 'Estoque por Inscrição',
            'pesagem-animais': 'Pesagem de Animais',
            'financeiro-lancamentos': 'Lançamentos Financeiros',
            'financeiro-investimentos': 'Investimentos por Área e Pasto',
            'financeiro-contas': 'Contas Bancárias',
            'financeiro-fluxo': 'Fluxo de Caixa',
            'financeiro-extrato': 'Extrato Bancário',
            'financeiro-dre': 'DRE',
            'financeiro-demonstrativo-vendas': 'Demonstrativo de vendas',
            'financeiro-trava': 'Trava Financeira'
        };
        return titulos[this.paginaAtiva];
    }
    get subtituloPagina() {
        const subtitulos = {
            inicio: 'Acompanhe os principais indicadores da sua propriedade.',
            agenda: 'Organize eventos, procedimentos e atividades importantes.',
            vendas: 'Emita a venda, baixe os brincos e gere os valores a receber.',
            'meu-perfil': 'Atualize seus dados pessoais e sua senha de acesso.',
            'produtor-usuarios': 'Cadastre as pessoas que podem acessar os dados deste produtor.',
            'plataforma-clientes': 'Cadastre e gerencie os clientes da plataforma.',
            'cadastro-animais': 'Registre e acompanhe os animais da sua propriedade.',
            'cadastro-lote': 'Cadastre vários animais em sequência pelo peso médio.',
            'transferencia-pastos': 'Selecione os animais e mova todos para um novo pasto.',
            'cadastro-localizacoes': 'Organize as áreas, inscrições e pastos da propriedade.',
            'cadastro-pastos': 'Crie e gerencie os pastos da propriedade.',
            'relatorio-pastos': 'Consulte o rebanho por inscrição, área e pasto.',
            'relatorio-animais': 'Consulte todos os animais cadastrados no rebanho.',
            'controle-animais': 'Acompanhe diariamente entradas, saídas e o saldo do rebanho.',
            'estoque-inscricao': 'Consulte o gado de cada inscrição por sexo e faixa de idade.',
            'pesagem-animais': 'Registre pesagens e acompanhe a evolução individual ou por lote.',
            'financeiro-lancamentos': 'Registre receitas, despesas e contas bancárias.',
            'financeiro-investimentos': 'Consulte os investimentos consolidados por área e pasto.',
            'financeiro-contas': 'Cadastre e consulte as contas bancárias da propriedade.',
            'financeiro-fluxo': 'Acompanhe valores a pagar, a receber e o saldo projetado.',
            'financeiro-extrato': 'Consulte entradas, saídas e saldo bancário por período.',
            'financeiro-dre': 'Analise receitas, despesas e o resultado do período.',
            'financeiro-demonstrativo-vendas': 'Consulte o resultado de cada animal vendido.',
            'financeiro-trava': 'Bloqueie alterações financeiras anteriores à data definida.'
        };
        return subtitulos[this.paginaAtiva];
    }
    formularioArea = this.fb.nonNullable.group({ nome: ['', Validators.required], inscricao: ['', Validators.required] });
    formularioPasto = this.fb.group({ areaIds: [[], Validators.required], nome: ['', Validators.required], capacidade: [null, Validators.min(1)], linkGps: ['', [Validators.maxLength(2048), Validators.pattern(/^https?:\/\/.+/i)]], areaHa: [null, Validators.min(0.0001)], observacoes: ['', Validators.maxLength(5000)] });
    formularioLote = this.fb.group({
        quantidade: [null, [Validators.required, Validators.min(1), Validators.max(1000)]],
        prefixoBrinco: ['', Validators.required], numeroInicial: [1, [Validators.required, Validators.min(1)]],
        nome: ['', Validators.maxLength(100)],
        especie: ['Bovino', Validators.required], raca: [''], sexo: ['F', Validators.required],
        dataNascimento: [''], dataCompra: [''], financeiroPendente: [true], dataVencimentoCompra: [''],
        contaPagamentoId: [null],
        valorCompra: [null, [Validators.min(0.01), Validators.max(9999999999.99)]],
        fornecedor: ['', [Validators.required, Validators.maxLength(150)]], numeroNotaFiscal: ['', Validators.maxLength(60)],
        pesoMedio: [null, [Validators.required, Validators.min(0.01)]],
        status: ['ATIVO', Validators.required],
        valorVenda: [null], contaBancariaId: [null],
        areaProprietarioId: [null, Validators.required], pastoId: [null, Validators.required], observacoes: ['', Validators.maxLength(2000)]
    });
    formularioConta = this.fb.group({ nome: ['', Validators.required], banco: ['', Validators.required], agencia: [''], conta: [''], saldoInicial: [0], principal: [false] });
    formularioLancamento = this.fb.group({ contaBancariaId: [null, Validators.required], tipo: ['SAIDA', Validators.required], categoria: ['', Validators.required], subcategoria: ['', Validators.maxLength(100)], descricao: [''], fornecedorCliente: ['', Validators.required], valor: [null, [Validators.required, Validators.min(.01)]], dataLancamento: [this.dataLocalHoje(), Validators.required], dataVencimento: ['', Validators.required], dataEfetivacao: [''], recorrente: [false], quantidadeParcelas: [1, [Validators.required, Validators.min(1), Validators.max(120)]], areaId: [null], pastoId: [null] });
    formularioTitulo = this.fb.group({ tipo: ['PAGAR', Validators.required], fornecedor: ['', Validators.required], dataVencimento: ['', Validators.required], valor: [null, [Validators.required, Validators.min(.01)]] });
    formularioVenda = this.fb.group({ areaId: [null, Validators.required], numeroNotaFiscal: ['', Validators.required], compradorNome: ['', Validators.required], compradorDocumento: ['', Validators.required], compradorTelefone: [''], compradorEndereco: [''], dataEmissao: [this.dataLocalHoje(), Validators.required], valorTotal: [null, [Validators.required, Validators.min(.01)]], dataPrimeiroVencimento: [this.dataLocalHoje(), Validators.required], quantidadeParcelas: [1, [Validators.min(1), Validators.max(120)]], contaBancariaId: [null], observacoes: [''] });
    formulario = this.fb.nonNullable.group({
        brinco: ['', [Validators.required, Validators.maxLength(30)]],
        nome: ['', Validators.maxLength(100)],
        especie: ['Bovino', [Validators.required, Validators.maxLength(50)]],
        raca: ['', Validators.maxLength(80)],
        sexo: ['F', Validators.required],
        origem: ['COMPRA', Validators.required],
        dataNascimento: [''],
        dataCompra: [''], dataVencimentoCompra: ['', Validators.required],
        contaPagamentoId: [null, Validators.required],
        valorCompra: [null, [Validators.required, Validators.min(0.01), Validators.max(9999999999.99)]],
        fornecedor: ['', [Validators.required, Validators.maxLength(150)]],
        numeroNotaFiscal: ['', Validators.maxLength(60)],
        peso: [null, [Validators.min(0.01), Validators.max(99999999.99)]],
        status: ['ATIVO', Validators.required],
        areaId: [null, Validators.required],
        pastoId: [null, Validators.required],
        valorVenda: [null], contaBancariaId: [null],
        observacoes: ['', Validators.maxLength(2000)]
    });
    ngOnInit() {
        this.alterarOrigemAnimal();
        this.formularioLogin.controls.login.setValue(localStorage.getItem('agrosys-ultimo-login') ?? '');
        this.carregarRascunhosLote();
        try {
            this.rascunhosVenda = JSON.parse(localStorage.getItem('agrosys-vendas-pendentes') || '[]');
        }
        catch {
            this.rascunhosVenda = [];
        }
        this.atualizarConfirmacaoFinanceira();
        this.authService.sessao().subscribe({ next: s => { this.sessao = s; this.verificandoSessao = false; this.iniciarAplicacaoAutenticada(); }, error: () => this.verificandoSessao = false });
    }
    iniciarAplicacaoAutenticada() {
        this.ultimaDataEmissaoLancamento = this.dataLocalHoje();
        this.formularioLancamento.controls.dataLancamento.setValue(this.ultimaDataEmissaoLancamento);
        this.atualizarTudo();
        window.addEventListener('focus', this.atualizarAoFocar);
        this.atualizacaoAutomaticaId = setInterval(() => this.atualizarTudo(), 60000);
    }
    entrar() { if (this.formularioLogin.invalid) {
        this.formularioLogin.markAllAsTouched();
        return;
    } if (this.produtoresLogin.length && !this.produtorLoginId) {
        this.erroLogin = 'Selecione o cliente que deseja acessar.';
        return;
    } this.entrando = true; this.erroLogin = ''; this.mensagemLogin = ''; const v = this.formularioLogin.getRawValue(); this.authService.login(v.login, v.senha, this.produtorLoginId).subscribe({ next: s => { localStorage.setItem('agrosys-ultimo-login', s.usuario.login); this.sessao = s; this.entrando = false; this.produtoresLogin = []; this.produtorLoginId = null; this.formularioLogin.reset({ login: s.usuario.login, senha: '' }); this.iniciarAplicacaoAutenticada(); }, error: (e) => { const produtores = Array.isArray(e.error?.produtores) ? e.error.produtores : []; if (e.status === 409 && produtores.length) {
            this.produtoresLogin = produtores;
            this.produtorLoginId = produtores[0].id;
            this.erroLogin = 'Este usuário possui acesso a mais de um cliente. Selecione qual deseja acessar.';
        }
        else {
            this.produtoresLogin = [];
            this.produtorLoginId = null;
            this.erroLogin = this.mensagemApi(e, 'Não foi possível entrar.');
        } this.entrando = false; } }); }
    solicitarNovaSenha() { const login = this.formularioLogin.controls.login.value.trim(); if (!login) {
        this.erroLogin = 'Informe seu login para solicitar uma nova senha.';
        return;
    } this.recuperandoSenha = true; this.erroLogin = ''; this.mensagemLogin = ''; this.authService.esqueciSenha(login).subscribe({ next: r => { this.mensagemLogin = r.mensagem; this.recuperandoSenha = false; }, error: (e) => { this.erroLogin = this.mensagemApi(e, 'Não foi possível solicitar uma nova senha.'); this.recuperandoSenha = false; } }); }
    sair() { this.authService.logout().subscribe({ next: () => { this.sessao = null; this.paginaAtiva = 'inicio'; this.usuariosProdutor = []; if (this.atualizacaoAutomaticaId) {
            clearInterval(this.atualizacaoAutomaticaId);
            this.atualizacaoAutomaticaId = null;
        } window.removeEventListener('focus', this.atualizarAoFocar); } }); }
    carregarUsuariosProdutor() { if (this.sessao?.perfil !== 'ADMIN')
        return; this.authService.usuarios().subscribe({ next: d => this.usuariosProdutor = d, error: (e) => this.erroUsuarios = this.mensagemApi(e, 'Não foi possível carregar os usuários.') }); }
    salvarUsuarioProdutor() { if (this.formularioUsuario.invalid) {
        this.formularioUsuario.markAllAsTouched();
        return;
    } this.erroUsuarios = ''; this.mensagemUsuarios = ''; this.authService.criarUsuario(this.formularioUsuario.getRawValue()).subscribe({ next: () => { this.mensagemUsuarios = 'Usuário criado com acesso ao produtor.'; this.formularioUsuario.reset(); this.carregarUsuariosProdutor(); }, error: (e) => this.erroUsuarios = this.mensagemApi(e, 'Não foi possível criar o usuário. Verifique se o login já existe.') }); }
    editarUsuario(usuario) { this.editandoUsuarioId = usuario.id; this.senhaUsuarioId = null; this.formularioEditarUsuario.setValue({ nome: usuario.nome, email: usuario.email ?? '', perfil: usuario.perfil, ativo: usuario.ativo }); }
    cancelarEdicaoUsuario() { this.editandoUsuarioId = null; this.formularioEditarUsuario.reset(); }
    salvarEdicaoUsuario() { if (!this.editandoUsuarioId || this.formularioEditarUsuario.invalid) {
        this.formularioEditarUsuario.markAllAsTouched();
        return;
    } this.erroUsuarios = ''; this.authService.atualizarUsuario(this.editandoUsuarioId, this.formularioEditarUsuario.getRawValue()).subscribe({ next: () => { this.mensagemUsuarios = 'Usuário atualizado com sucesso.'; this.cancelarEdicaoUsuario(); this.carregarUsuariosProdutor(); }, error: (e) => this.erroUsuarios = this.mensagemApi(e, 'Não foi possível atualizar o usuário.') }); }
    abrirRedefinicaoSenha(usuario) { this.senhaUsuarioId = usuario.id; this.editandoUsuarioId = null; this.formularioSenhaUsuario.reset(); }
    redefinirSenhaUsuario() { if (!this.senhaUsuarioId || this.formularioSenhaUsuario.invalid) {
        this.formularioSenhaUsuario.markAllAsTouched();
        return;
    } this.authService.redefinirSenhaUsuario(this.senhaUsuarioId, this.formularioSenhaUsuario.controls.novaSenha.value).subscribe({ next: r => { this.mensagemUsuarios = r.mensagem; this.senhaUsuarioId = null; this.formularioSenhaUsuario.reset(); }, error: (e) => this.erroUsuarios = this.mensagemApi(e, 'Não foi possível redefinir a senha.') }); }
    carregarPerfil() { this.authService.perfil().subscribe({ next: p => { this.perfilUsuario = p; this.formularioPerfil.setValue({ nome: p.nome, email: p.email ?? '' }); }, error: (e) => this.erroPerfil = this.mensagemApi(e, 'Não foi possível carregar o perfil.') }); }
    salvarPerfil() { if (this.formularioPerfil.invalid) {
        this.formularioPerfil.markAllAsTouched();
        return;
    } this.erroPerfil = ''; this.authService.atualizarPerfil(this.formularioPerfil.getRawValue()).subscribe({ next: () => { this.mensagemPerfil = 'Perfil atualizado com sucesso.'; if (this.sessao)
            this.sessao = { ...this.sessao, usuario: { ...this.sessao.usuario, nome: this.formularioPerfil.controls.nome.value } }; }, error: (e) => this.erroPerfil = this.mensagemApi(e, 'Não foi possível atualizar o perfil.') }); }
    alterarMinhaSenha() { const v = this.formularioSenha.getRawValue(); if (this.formularioSenha.invalid) {
        this.formularioSenha.markAllAsTouched();
        return;
    } if (v.novaSenha !== v.confirmacao) {
        this.erroPerfil = 'A confirmação da nova senha não confere.';
        return;
    } this.erroPerfil = ''; this.authService.alterarSenha(v.senhaAtual, v.novaSenha).subscribe({ next: r => { this.mensagemPerfil = r.mensagem; this.formularioSenha.reset(); }, error: (e) => this.erroPerfil = this.mensagemApi(e, 'Não foi possível alterar a senha.') }); }
    carregarClientes() { if (!this.sessao?.administradorPlataforma)
        return; this.authService.clientes().subscribe({ next: d => this.clientesPlataforma = d, error: (e) => this.erroClientes = this.mensagemApi(e, 'Não foi possível carregar os clientes.') }); }
    abrirUsuariosCliente(cliente) { this.clienteUsuariosAberto = cliente; this.usuariosCliente = []; this.erroUsuariosCliente = ''; this.carregandoUsuariosCliente = true; this.authService.usuariosCliente(cliente.id).subscribe({ next: d => { this.usuariosCliente = d; this.carregandoUsuariosCliente = false; }, error: (e) => { this.erroUsuariosCliente = this.mensagemApi(e, 'Não foi possível carregar os usuários deste produtor.'); this.carregandoUsuariosCliente = false; } }); }
    fecharUsuariosCliente() { this.clienteUsuariosAberto = null; this.usuariosCliente = []; this.erroUsuariosCliente = ''; this.carregandoUsuariosCliente = false; }
    salvarCliente() { if (this.formularioCliente.invalid) {
        this.formularioCliente.markAllAsTouched();
        this.erroClientes = 'Revise os campos obrigatórios e os e-mails informados.';
        return;
    } this.erroClientes = ''; this.salvandoCliente = true; this.authService.criarCliente(this.formularioCliente.getRawValue()).subscribe({ next: () => { this.mensagemClientes = 'Cliente e administrador criados com sucesso.'; this.formularioCliente.reset({ tipoPessoa: 'PF' }); this.salvandoCliente = false; this.carregarClientes(); }, error: (e) => { this.erroClientes = this.mensagemApi(e, 'Não foi possível cadastrar o cliente.'); this.salvandoCliente = false; } }); }
    editarCliente(cliente) { this.clienteEditando = cliente; this.erroClientes = ''; this.formularioEditarCliente.setValue({ nome: cliente.nome, tipoPessoa: cliente.tipoPessoa, cpfCnpj: cliente.cpfCnpj ?? '', nomeFantasia: cliente.nomeFantasia ?? '', dataNascimento: cliente.dataNascimento ?? '', dataAbertura: cliente.dataAbertura ?? '', inscricaoEstadual: cliente.inscricaoEstadual ?? '', telefone: cliente.telefone ?? '', whatsapp: cliente.whatsapp ?? '', email: cliente.email ?? '', emailFinanceiro: cliente.emailFinanceiro ?? '', responsavelNome: cliente.responsavelNome ?? '', responsavelCpf: cliente.responsavelCpf ?? '', responsavelTelefone: cliente.responsavelTelefone ?? '', responsavelEmail: cliente.responsavelEmail ?? '', cep: cliente.cep ?? '', logradouro: cliente.logradouro ?? '', numero: cliente.numero ?? '', complemento: cliente.complemento ?? '', bairro: cliente.bairro ?? '', cidade: cliente.cidade ?? '', uf: cliente.uf ?? '', diaVencimento: cliente.diaVencimento, plano: cliente.plano ?? '', valorMensal: cliente.valorMensal, inicioContrato: cliente.inicioContrato ?? '', fimContrato: cliente.fimContrato ?? '', formaPagamento: cliente.formaPagamento ?? '', observacoes: cliente.observacoes ?? '' }); }
    fecharEdicaoCliente() { this.clienteEditando = null; this.formularioEditarCliente.reset({ tipoPessoa: 'PF' }); }
    salvarEdicaoCliente() { if (!this.clienteEditando || this.formularioEditarCliente.invalid) {
        this.formularioEditarCliente.markAllAsTouched();
        return;
    } this.salvandoCliente = true; this.authService.atualizarCliente(this.clienteEditando.id, { ...this.formularioEditarCliente.getRawValue(), ativo: this.clienteEditando.ativo, motivoInativacao: this.clienteEditando.motivoInativacao }).subscribe({ next: () => { this.mensagemClientes = 'Cadastro do produtor atualizado com sucesso.'; this.salvandoCliente = false; this.fecharEdicaoCliente(); this.carregarClientes(); }, error: (e) => { this.erroClientes = this.mensagemApi(e, 'Não foi possível atualizar o produtor.'); this.salvandoCliente = false; } }); }
    alternarCliente(cliente) { let motivo = cliente.motivoInativacao; if (cliente.ativo) {
        if (!window.confirm(`Deseja realmente desativar o produtor "${cliente.nome}"?\n\nOs usuários desse produtor perderão o acesso ao sistema. Somente um administrador geral poderá acessá-lo para uma futura reativação.`))
            return;
        motivo = window.prompt('Informe o motivo da desativação:', '')?.trim() || null;
        if (!motivo) {
            window.alert('O motivo da desativação é obrigatório.');
            return;
        }
    } this.erroClientes = ''; this.mensagemClientes = ''; this.authService.atualizarStatusCliente(cliente.id, !cliente.ativo, cliente.ativo ? motivo : null).subscribe({ next: () => { this.mensagemClientes = `Cliente ${cliente.ativo ? 'desativado' : 'ativado'} com sucesso.`; this.carregarClientes(); }, error: (e) => this.erroClientes = this.mensagemApi(e, 'Não foi possível alterar o cliente.') }); }
    ngOnDestroy() {
        window.removeEventListener('focus', this.atualizarAoFocar);
        if (this.atualizacaoAutomaticaId)
            clearInterval(this.atualizacaoAutomaticaId);
        if (this.fechamentoMenuId)
            clearTimeout(this.fechamentoMenuId);
    }
    controlarSaidaMenus(evento) { const alvo = evento.target; if (alvo?.closest('.nav-menu')) {
        if (this.fechamentoMenuId) {
            clearTimeout(this.fechamentoMenuId);
            this.fechamentoMenuId = null;
        }
        return;
    } if (!this.fechamentoMenuId && document.querySelector('.nav-menu[open]'))
        this.fechamentoMenuId = setTimeout(() => { this.fecharMenus(); this.fechamentoMenuId = null; }, 350); }
    atualizarBarraDre() { const secao = document.getElementById('dre-analise'), area = secao?.querySelector('.table-wrap'), tabela = area?.querySelector('.dre-matrix'); if (!secao || !area || !tabela) {
        this.exibirBarraDre = false;
        return;
    } const limite = secao.getBoundingClientRect(), posicao = area.getBoundingClientRect(); this.larguraMatrizDre = tabela.scrollWidth; this.larguraBarraDre = posicao.width; this.esquerdaBarraDre = posicao.left; this.exibirBarraDre = tabela.scrollWidth > area.clientWidth && limite.top < window.innerHeight && limite.bottom > 22; }
    atualizarTudo() {
        this.listar();
        this.listarAreas();
        this.listarPastos();
        this.gerarRelatorios();
        this.carregarGrafico();
        this.carregarFinanceiro();
        this.carregarAgenda();
        this.carregarVendas();
    }
    carregarVendas() { this.vendaService.listar().subscribe({ next: d => this.vendas = d, error: () => this.erroVenda = 'Não foi possível carregar as vendas. Execute a migration 013_vendas.sql se necessário.' }); }
    get animaisDisponiveisVenda() { const areaId = this.formularioVenda.controls.areaId.value; return this.animais.filter(a => !!a.id && a.areaId === areaId && (a.status === 'ATIVO' || this.animaisSelecionadosVenda.has(a.id))); }
    alternarAnimalVenda(id, marcado) { marcado ? this.animaisSelecionadosVenda.add(id) : this.animaisSelecionadosVenda.delete(id); }
    alterarInscricaoVenda() { this.animaisSelecionadosVenda.clear(); }
    sincronizarVencimentoVenda() { const emissao = this.formularioVenda.controls.dataEmissao.value; if (emissao)
        this.formularioVenda.controls.dataPrimeiroVencimento.setValue(emissao); }
    pastosDaInscricao(areaId) {
        if (!areaId)
            return [];
        const vinculados = [...this.pastosDisponiveis, ...this.catalogoPastos].filter(p => p.ativo !== false && (Number(p.areaId) === Number(areaId) || (p.areaIds ?? []).map(Number).includes(Number(areaId))));
        return [...new Map(vinculados.map(p => [p.id, p])).values()].sort((a, b) => a.nome.localeCompare(b.nome));
    }
    get pastosProprietarioLote() { return this.pastosDaInscricao(this.formularioLote.controls.areaProprietarioId.value); }
    get pastosProprietarioAnimal() { return this.pastosDaInscricao(this.formulario.controls.areaId.value); }
    dadosVenda() { return { ...this.formularioVenda.getRawValue(), quantidadeNotaFiscal: this.quantidadeNotaVenda, animalIds: [...this.animaisSelecionadosVenda] }; }
    get divergenciaQuantidadeVenda() { return this.quantidadeNotaVenda !== null && this.quantidadeNotaVenda !== this.animaisSelecionadosVenda.size; }
    vendaValida() { if (this.divergenciaQuantidadeVenda) {
        this.erroVenda = `A nota informa ${this.quantidadeNotaVenda} animal(is), mas foram selecionados ${this.animaisSelecionadosVenda.size} brincos para baixa.`;
        return false;
    } if (this.formularioVenda.invalid || !this.animaisSelecionadosVenda.size) {
        this.formularioVenda.markAllAsTouched();
        this.erroVenda = 'Preencha os campos obrigatórios destacados e selecione ao menos um brinco.';
        return false;
    } return true; }
    baixarAnimaisVenda() { this.tentouSalvarVenda = true; this.erroVenda = ''; this.mensagemVenda = ''; if (this.editandoVendaId || !this.vendaValida())
        return; this.salvandoVenda = true; this.vendaService.baixarAnimais(this.dadosVenda()).subscribe({ next: r => { this.editandoVendaId = r.id; this.baixaVendaRealizada = true; this.mensagemVenda = 'Animais baixados. Revise os dados e clique em Concluir venda.'; this.listar(); this.carregarVendas(); this.salvandoVenda = false; }, error: (e) => { this.erroVenda = this.mensagemApi(e, 'Não foi possível baixar os animais.'); this.salvandoVenda = false; } }); }
    salvarVenda() { this.tentouSalvarVenda = true; this.erroVenda = ''; this.mensagemVenda = ''; if (!this.baixaVendaRealizada || !this.editandoVendaId) {
        this.erroVenda = 'Primeiro clique em Baixar animais para confirmar os brincos da venda.';
        return;
    } if (!this.vendaValida())
        return; this.salvandoVenda = true; this.vendaService.atualizar(this.editandoVendaId, this.dadosVenda()).subscribe({ next: () => { if (this.rascunhoVendaAtualId) {
            this.rascunhosVenda = this.rascunhosVenda.filter(r => r.id !== this.rascunhoVendaAtualId);
            this.salvarRascunhosVenda();
        } this.cancelarEdicaoVenda(false); this.mensagemVenda = 'Venda concluída com sucesso.'; this.atualizarTudo(); this.salvandoVenda = false; }, error: (e) => { this.erroVenda = this.mensagemApi(e, 'Não foi possível concluir a venda.'); this.salvandoVenda = false; } }); }
    editarVenda(v) { this.editandoVendaId = v.id; this.baixaVendaRealizada = true; this.quantidadeNotaVenda = v.animais.length; this.animaisSelecionadosVenda = new Set(v.animais.map(a => a.id)); this.formularioVenda.setValue({ areaId: v.areaId, numeroNotaFiscal: v.numeroNotaFiscal, compradorNome: v.compradorNome, compradorDocumento: v.compradorDocumento, compradorTelefone: v.compradorTelefone ?? '', compradorEndereco: v.compradorEndereco ?? '', dataEmissao: v.dataEmissao, valorTotal: v.valorTotal, dataPrimeiroVencimento: v.dataPrimeiroVencimento ?? v.dataEmissao, quantidadeParcelas: v.quantidadeParcelas ?? 1, contaBancariaId: v.contaBancariaId, observacoes: v.observacoes ?? '' }); document.getElementById('formulario-venda')?.scrollIntoView({ behavior: 'smooth' }); }
    cancelarEdicaoVenda(limpar = true) { this.editandoVendaId = null; this.baixaVendaRealizada = false; this.tentouSalvarVenda = false; this.rascunhoVendaAtualId = null; this.quantidadeNotaVenda = null; this.vendedorNotaVenda = ''; this.animaisSelecionadosVenda.clear(); this.arquivoNotaFiscalVenda = ''; const hoje = this.dataLocalHoje(); this.formularioVenda.reset({ areaId: null, numeroNotaFiscal: '', compradorNome: '', compradorDocumento: '', compradorTelefone: '', compradorEndereco: '', dataEmissao: hoje, valorTotal: null, dataPrimeiroVencimento: hoje, quantidadeParcelas: 1, contaBancariaId: null, observacoes: '' }); if (limpar) {
        this.erroVenda = '';
        this.mensagemVenda = '';
    } }
    carregarAgenda() { this.agendaService.listar().subscribe({ next: d => this.eventosAgenda = d, error: () => this.erro = 'Não foi possível carregar a agenda.' }); }
    novoEvento(dataEvento = '') { this.eventoAgendaEditandoId = null; this.exibindoFormularioAgenda = true; this.erro = ''; this.mensagem = ''; this.formularioAgenda.reset({ titulo: '', descricao: '', dataEvento, prioridade: 'MEDIA', recorrencia: 'NENHUMA', antecedenciaMinutos: 1440 }); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    salvarEvento() { if (this.formularioAgenda.invalid) {
        this.formularioAgenda.markAllAsTouched();
        this.erro = 'Preencha título, data e configurações do lembrete.';
        return;
    } const editando = this.eventoAgendaEditandoId !== null; const requisicao = editando ? this.agendaService.atualizar(this.eventoAgendaEditandoId, this.formularioAgenda.getRawValue()) : this.agendaService.criar(this.formularioAgenda.getRawValue()); requisicao.subscribe({ next: () => { this.cancelarEdicaoEvento(false); this.mensagem = editando ? 'Evento atualizado com sucesso.' : 'Evento salvo na agenda.'; this.carregarAgenda(); }, error: (e) => this.erro = this.mensagemApi(e, editando ? 'Não foi possível atualizar o evento.' : 'Não foi possível salvar o evento.') }); }
    editarEvento(evento) { this.eventoAgendaEditandoId = evento.id; this.exibindoFormularioAgenda = true; this.erro = ''; this.mensagem = ''; this.formularioAgenda.setValue({ titulo: evento.titulo, descricao: evento.descricao ?? '', dataEvento: evento.dataEvento, prioridade: evento.prioridade, recorrencia: evento.recorrencia, antecedenciaMinutos: evento.antecedenciaMinutos }); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    cancelarEdicaoEvento(limparMensagens = true) { this.eventoAgendaEditandoId = null; this.exibindoFormularioAgenda = false; this.formularioAgenda.reset({ titulo: '', descricao: '', dataEvento: '', prioridade: 'MEDIA', recorrencia: 'NENHUMA', antecedenciaMinutos: 1440 }); if (limparMensagens) {
        this.erro = '';
        this.mensagem = '';
    } window.scrollTo({ top: 0, behavior: 'smooth' }); }
    alternarStatusEvento(evento) { this.agendaService.alterarStatus(evento.id, evento.status === 'PENDENTE' ? 'CONCLUIDO' : 'PENDENTE').subscribe({ next: () => this.carregarAgenda(), error: () => this.erro = 'Não foi possível alterar o evento.' }); }
    excluirEvento(evento) { if (!confirm(`Excluir o evento "${evento.titulo}"?`))
        return; this.agendaService.excluir(evento.id).subscribe({ next: () => this.carregarAgenda(), error: () => this.erro = 'Não foi possível excluir o evento.' }); }
    get lembretesAtivos() { const agora = Date.now(); return this.eventosAgenda.filter(e => e.status === 'PENDENTE' && new Date(e.dataEvento).getTime() - e.antecedenciaMinutos * 60000 <= agora); }
    carregarFinanceiro() {
        this.financeiroService.contas().subscribe({ next: d => { this.contasBancarias = d; if (!this.filtroExtratoContaId && d.length)
                this.filtroExtratoContaId = d[0].id; if (this.exibindoFormularioLancamento && !this.editandoLancamentoId && !this.formularioLancamento.controls.contaBancariaId.value)
                this.formularioLancamento.controls.contaBancariaId.setValue(d.find(c => c.principal)?.id ?? null); } });
        this.financeiroService.lancamentos().subscribe({ next: d => { this.todosLancamentosFinanceiros = d; this.aplicarFiltroMovimentos(); } });
        this.financeiroService.custos().subscribe({ next: d => this.custosLocalizacao = d });
        this.financeiroService.fluxoCaixa().subscribe({ next: d => this.titulosFinanceiros = d });
        this.financeiroService.categoriasDespesa().subscribe({ next: d => this.categoriasDespesa = d });
    }
    salvarCategoriaDespesa() { const nome = this.novaCategoriaDespesa.trim(); if (!nome) {
        this.erroFinanceiro = 'Informe o nome da categoria.';
        return;
    } const editando = !!this.editandoCategoriaDespesaId; const requisicao = this.editandoCategoriaDespesaId ? this.financeiroService.atualizarCategoriaDespesa(this.editandoCategoriaDespesaId, nome) : this.financeiroService.criarCategoriaDespesa(nome); requisicao.subscribe({ next: c => { this.categoriasDespesa = editando ? this.categoriasDespesa.map(item => item.id === c.id ? c : item).sort((a, b) => a.nome.localeCompare(b.nome)) : [...this.categoriasDespesa, c].sort((a, b) => a.nome.localeCompare(b.nome)); this.formularioLancamento.controls.categoria.setValue(c.nome); this.cancelarEdicaoCategoriaDespesa(); this.mensagemFinanceiro = editando ? 'Categoria alterada com sucesso.' : 'Categoria criada com sucesso.'; this.carregarFinanceiro(); }, error: (e) => this.erroFinanceiro = this.mensagemApi(e, 'Não foi possível salvar a categoria. Talvez esse nome já exista.') }); }
    editarCategoriaDespesa() { this.selecionandoCategoriaDespesa = true; this.categoriaDespesaSelecionadaId = null; this.editandoCategoriaDespesaId = null; this.novaCategoriaDespesa = ''; this.erroFinanceiro = ''; }
    selecionarCategoriaDespesaParaEditar() { const categoria = this.categoriasDespesa.find(item => item.id === this.categoriaDespesaSelecionadaId); this.editandoCategoriaDespesaId = categoria?.id ?? null; this.novaCategoriaDespesa = categoria?.nome ?? ''; }
    cancelarEdicaoCategoriaDespesa() { this.editandoCategoriaDespesaId = null; this.categoriaDespesaSelecionadaId = null; this.selecionandoCategoriaDespesa = false; this.novaCategoriaDespesa = ''; }
    ordenarLancamentos(campo) { if (this.ordenacaoLancamentos === campo)
        this.direcaoLancamentos = this.direcaoLancamentos === 'asc' ? 'desc' : 'asc';
    else {
        this.ordenacaoLancamentos = campo;
        this.direcaoLancamentos = 'asc';
    } }
    get lancamentosOrdenados() { const fator = this.direcaoLancamentos === 'asc' ? 1 : -1; return [...this.lancamentosFinanceiros].sort((a, b) => { const va = campoValor(a, this.ordenacaoLancamentos), vb = campoValor(b, this.ordenacaoLancamentos); return (va < vb ? -1 : va > vb ? 1 : 0) * fator; }); function campoValor(l, campo) { return campo === 'valor' ? l.valor : (l[campo] ?? '9999-12-31'); } }
    get movimentosFinanceirosFiltrados() { return this.lancamentosOrdenados.filter(l => this.filtroSituacaoMovimentos === 'TODOS' || (this.filtroSituacaoMovimentos === 'PAGOS' ? !!l.dataEfetivacao : !l.dataEfetivacao)); }
    filtrarMovimentos(situacao) { this.filtroSituacaoMovimentos = situacao; this.aplicarFiltroMovimentos(); }
    aplicarFiltroMovimentos() { const f = this.filtroMovimento, texto = f.texto.trim().toLocaleLowerCase(), fornecedor = f.fornecedor.trim().toLocaleLowerCase(), subcategoria = f.subcategoria.trim().toLocaleLowerCase(); this.lancamentosFinanceiros = this.todosLancamentosFinanceiros.filter(l => (this.filtroSituacaoMovimentos === 'TODOS' || (this.filtroSituacaoMovimentos === 'PAGOS' ? !!l.dataEfetivacao : !l.dataEfetivacao)) && (!texto || l.descricao.toLocaleLowerCase().includes(texto)) && (!fornecedor || l.fornecedorCliente.toLocaleLowerCase().includes(fornecedor)) && (!subcategoria || (l.subcategoria ?? '').toLocaleLowerCase().includes(subcategoria)) && (f.tipo === 'TODOS' || l.tipo === f.tipo) && (!f.categoria || l.categoria === f.categoria) && (!f.dataInicio || l.dataVencimento >= f.dataInicio) && (!f.dataFim || l.dataVencimento <= f.dataFim) && (f.valorMinimo === null || l.valor >= f.valorMinimo) && (f.valorMaximo === null || l.valor <= f.valorMaximo)); }
    get totalMovimentosFinanceiros() { return this.lancamentosFinanceiros.reduce((total, l) => total + (l.tipo === 'ENTRADA' ? l.valor : -l.valor), 0); }
    get categoriasFiltroMovimentos() { return [...new Set([...this.categoriasDespesa.map(c => c.nome), ...this.todosLancamentosFinanceiros.map(l => l.categoria)])].sort((a, b) => a.localeCompare(b)); }
    limparFiltrosMovimentos() { this.filtroMovimento = { texto: '', fornecedor: '', tipo: 'TODOS', categoria: '', subcategoria: '', dataInicio: '', dataFim: '', valorMinimo: null, valorMaximo: null }; this.filtroSituacaoMovimentos = 'TODOS'; this.aplicarFiltroMovimentos(); }
    gerarExtrato() {
        if (!this.filtroExtratoContaId || !this.filtroExtratoInicio || !this.filtroExtratoFim || this.filtroExtratoInicio > this.filtroExtratoFim) {
            this.erroFinanceiro = 'Selecione a conta e informe um período válido para gerar o extrato.';
            return;
        }
        this.erroFinanceiro = '';
        this.carregandoExtrato = true;
        this.extratoBancario = null;
        this.financeiroService.extrato(this.filtroExtratoContaId, this.filtroExtratoInicio, this.filtroExtratoFim).subscribe({ next: d => { this.extratoBancario = d; this.carregandoExtrato = false; }, error: (e) => { this.erroFinanceiro = this.mensagemApi(e, 'Não foi possível gerar o extrato bancário.'); this.carregandoExtrato = false; } });
    }
    gerarDre() {
        if (!/^\d{4}-\d{2}$/.test(this.filtroDreMes)) {
            this.erroFinanceiro = 'Informe um mês válido para gerar a DRE.';
            return;
        }
        this.filtroDreInicio = `${this.filtroDreMes}-01`;
        this.filtroDreFim = this.fimDoMes(this.filtroDreInicio);
        this.erroFinanceiro = '';
        this.carregandoDre = true;
        this.dre = null;
        this.financeiroService.dre(this.filtroDreInicio, this.filtroDreFim, this.criterioDataDre).subscribe({ next: d => { this.dre = d; this.carregandoDre = false; }, error: (e) => { this.erroFinanceiro = this.mensagemApi(e, 'Não foi possível gerar a DRE.'); this.carregandoDre = false; } });
    }
    gerarDreAnalise() { if (!/^\d{4}-\d{2}$/.test(this.filtroDreMes)) {
        this.erroFinanceiro = 'Informe um mês válido.';
        return;
    } this.erroFinanceiro = ''; this.carregandoDreAnalise = true; this.financeiroService.dreAnalise(this.filtroDreMes, this.criterioDataDre).subscribe({ next: d => { this.dreAnalise = d; this.carregandoDreAnalise = false; setTimeout(() => { this.atualizarBarraDre(); document.getElementById('dre-analise')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }); }, error: (e) => { this.erroFinanceiro = this.mensagemApi(e, 'Não foi possível gerar a análise vertical/horizontal.'); this.carregandoDreAnalise = false; } }); }
    sincronizarRolagemDre(origem, destino) { if (Math.abs(destino.scrollLeft - origem.scrollLeft) > 1)
        destino.scrollLeft = origem.scrollLeft; }
    categoriasDreAnalise(grupo) { return [...new Set((this.dreAnalise?.dados ?? []).filter(d => d.grupo === grupo).map(d => d.categoria))].sort(); }
    celulaDreAnalise(grupo, categoria, mes) { return this.dreAnalise?.dados.find(d => d.grupo === grupo && d.categoria === categoria && d.mes === mes) ?? null; }
    detalhesDreAnalise(grupo, categoria) { return [...new Set((this.dreAnalise?.detalhes ?? []).filter(d => d.grupo === grupo && d.categoria === categoria).map(d => d.detalhe))].sort((a, b) => a.localeCompare(b)); }
    valorDetalheDreAnalise(grupo, categoria, detalhe, mes) { const item = this.dreAnalise?.detalhes?.find(d => d.grupo === grupo && d.categoria === categoria && d.detalhe === detalhe && d.mes === mes); return item ? item.valor : null; }
    resultadoMesDreAnalise(mes) { return (this.dreAnalise?.dados ?? []).filter(d => d.mes === mes).reduce((total, d) => total + (d.grupo === 'RECEITA' ? d.valor : -d.valor), 0); }
    resultadoAcumuladoDreAnalise(mes) { const meses = this.dreAnalise?.meses ?? [], indice = meses.indexOf(mes); return indice < 0 ? 0 : meses.slice(0, indice + 1).reduce((total, item) => total + this.resultadoMesDreAnalise(item), 0); }
    salvarConta() {
        this.erroFinanceiro = '';
        this.mensagemFinanceiro = '';
        if (this.formularioConta.invalid) {
            this.formularioConta.markAllAsTouched();
            this.erroFinanceiro = 'Não foi possível salvar a conta. Preencha: Nome da conta e Banco.';
            return;
        }
        const requisicao = this.editandoContaId ? this.financeiroService.atualizarConta(this.editandoContaId, this.formularioConta.getRawValue()) : this.financeiroService.criarConta(this.formularioConta.getRawValue());
        requisicao.subscribe({ next: () => { this.mensagemFinanceiro = this.editandoContaId ? 'Conta bancária alterada com sucesso.' : 'Conta bancária salva com sucesso.'; this.cancelarEdicaoConta(false); this.carregarFinanceiro(); }, error: (e) => this.erroFinanceiro = this.mensagemApi(e, 'Não foi possível salvar a conta.') });
    }
    editarConta(conta) { this.editandoContaId = conta.id; this.erroFinanceiro = ''; this.mensagemFinanceiro = ''; this.formularioConta.setValue({ nome: conta.nome, banco: conta.banco, agencia: conta.agencia ?? '', conta: conta.conta ?? '', saldoInicial: conta.saldoInicial, principal: conta.principal }); document.getElementById('financeiro-contas')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    cancelarEdicaoConta(limparMensagens = true) { this.editandoContaId = null; this.formularioConta.reset({ nome: '', banco: '', agencia: '', conta: '', saldoInicial: 0, principal: false }); if (limparMensagens) {
        this.erroFinanceiro = '';
        this.mensagemFinanceiro = '';
    } }
    salvarLancamento() {
        this.erroFinanceiro = '';
        this.mensagemFinanceiro = '';
        this.tentouSalvarLancamento = true;
        const descricaoObrigatoria = this.formularioLancamento.controls.tipo.value !== 'COMPRA_GADO' && !this.formularioLancamento.controls.descricao.value?.trim();
        if (descricaoObrigatoria)
            this.formularioLancamento.controls.descricao.setErrors({ required: true });
        if (this.formularioLancamento.invalid || descricaoObrigatoria) {
            this.formularioLancamento.markAllAsTouched();
            const p = [];
            const c = this.formularioLancamento.controls;
            if (c.contaBancariaId.invalid)
                p.push('Conta bancária');
            if (c.tipo.invalid)
                p.push('Tipo');
            if (c.categoria.invalid)
                p.push('Categoria');
            if (descricaoObrigatoria)
                p.push('Descrição');
            if (c.fornecedorCliente.invalid)
                p.push('Fornecedor ou cliente');
            if (c.valor.invalid)
                p.push('Valor total maior que zero');
            if (c.dataLancamento.invalid)
                p.push('Data de emissão');
            if (c.dataVencimento.invalid)
                p.push('Data de vencimento');
            if (c.recorrente.value && c.quantidadeParcelas.invalid)
                p.push('Quantidade de meses entre 1 e 120');
            this.erroFinanceiro = `Não foi possível ${this.editandoLancamentoId ? 'salvar as alterações' : 'salvar o lançamento'}. Preencha os campos destacados: ${p.join(', ')}.`;
            setTimeout(() => { const campo = document.querySelector('#formulario-lancamento input.ng-invalid,#formulario-lancamento select.ng-invalid,#formulario-lancamento textarea.ng-invalid'); campo?.scrollIntoView({ behavior: 'smooth', block: 'center' }); campo?.focus(); });
            return;
        }
        if (this.formularioLancamento.controls.tipo.value === 'ENTRADA' && !this.formularioLancamento.controls.areaId.value) {
            this.erroFinanceiro = 'Não foi possível salvar a receita. A área é obrigatória para venda de gado e demais receitas.';
            return;
        }
        const emissao = this.formularioLancamento.controls.dataLancamento.value, efetivacao = this.formularioLancamento.controls.dataEfetivacao.value;
        if (emissao && efetivacao && efetivacao < emissao) {
            this.erroFinanceiro = 'A data de pagamento ou recebimento não pode ser menor que a data de emissão.';
            return;
        }
        const estavaEditando = !!this.editandoLancamentoId, registrandoPagamento = estavaEditando && !!this.formularioLancamento.controls.dataEfetivacao.value;
        const requisicao = this.editandoLancamentoId ? this.financeiroService.atualizarLancamento(this.editandoLancamentoId, this.formularioLancamento.getRawValue()) : this.financeiroService.criarLancamento(this.formularioLancamento.getRawValue());
        const meses = this.formularioLancamento.controls.recorrente.value ? Number(this.formularioLancamento.controls.quantidadeParcelas.value) : 1;
        requisicao.subscribe({ next: () => { if (emissao)
                this.ultimaDataEmissaoLancamento = emissao; this.mensagemFinanceiro = registrandoPagamento ? 'Pagamento registrado e lançamento baixado com sucesso.' : estavaEditando ? 'Lançamento atualizado com sucesso.' : meses > 1 ? `Despesa programada por ${meses} meses. As ocorrências futuras ficaram sem data de pagamento.` : 'Lançamento financeiro salvo com sucesso.'; this.tentouSalvarLancamento = false; this.cancelarEdicaoLancamento(false); this.carregarFinanceiro(); setTimeout(() => document.querySelector('.finance-feedback')?.scrollIntoView({ behavior: 'smooth', block: 'center' })); }, error: (e) => { this.erroFinanceiro = this.mensagemApi(e, 'Não foi possível salvar o lançamento.'); setTimeout(() => document.querySelector('.finance-feedback')?.scrollIntoView({ behavior: 'smooth', block: 'center' })); } });
    }
    visualizarLancamento(l) { this.lancamentoVisualizadoId = this.lancamentoVisualizadoId === l.id ? null : l.id; }
    copiarEmissaoParaVencimento() { const c = this.formularioLancamento.controls; if (!c.dataVencimento.value && c.dataLancamento.value)
        c.dataVencimento.setValue(c.dataLancamento.value); }
    copiarVencimentoParaEfetivacao() { const c = this.formularioLancamento.controls; if (!c.dataEfetivacao.value && c.dataVencimento.value)
        c.dataEfetivacao.setValue(c.dataVencimento.value); }
    novoLancamento() { this.cancelarEdicaoLancamento(); this.formularioLancamento.controls.contaBancariaId.setValue(this.contasBancarias.find(c => c.principal)?.id ?? null); this.exibindoFormularioLancamento = true; window.scrollTo({ top: 0, behavior: 'smooth' }); }
    editarLancamento(l) { this.editandoLancamentoId = l.id; this.exibindoFormularioLancamento = true; this.tentouSalvarLancamento = false; this.erroFinanceiro = ''; this.mensagemFinanceiro = ''; this.formularioLancamento.setValue({ contaBancariaId: l.contaBancariaId, tipo: l.tipo, categoria: l.categoria, subcategoria: l.subcategoria ?? '', descricao: l.descricao, fornecedorCliente: l.fornecedorCliente, valor: l.valor, dataLancamento: l.dataLancamento, dataVencimento: l.dataVencimento, dataEfetivacao: l.dataEfetivacao ?? '', recorrente: false, quantidadeParcelas: 1, areaId: l.areaId, pastoId: l.pastoId }); setTimeout(() => this.formularioLancamento.controls.categoria.setValue(l.categoria)); window.scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(() => document.getElementById('data-efetivacao-lancamento')?.focus(), 350); }
    cancelarEdicaoLancamento(limparMensagens = true) { this.editandoLancamentoId = null; this.exibindoFormularioLancamento = false; this.formularioLancamento.reset({ contaBancariaId: null, tipo: 'SAIDA', categoria: '', subcategoria: '', descricao: '', fornecedorCliente: '', valor: null, dataLancamento: this.ultimaDataEmissaoLancamento, dataVencimento: '', dataEfetivacao: '', recorrente: false, quantidadeParcelas: 1, areaId: null, pastoId: null }); if (limparMensagens) {
        this.erroFinanceiro = '';
        this.mensagemFinanceiro = '';
    } window.scrollTo({ top: 0, behavior: 'smooth' }); }
    carregarTravaFinanceira() { this.financeiroService.trava().subscribe({ next: t => { this.travaFinanceiraAtual = t.dataTrava; this.dataTravaFinanceira = t.dataTrava ?? ''; }, error: (e) => this.erroFinanceiro = this.mensagemApi(e, 'Não foi possível carregar a trava financeira.') }); }
    salvarTravaFinanceira() { if (!this.dataTravaFinanceira) {
        this.erroFinanceiro = 'Informe a data da trava.';
        return;
    } this.salvandoTrava = true; this.erroFinanceiro = ''; this.financeiroService.salvarTrava(this.dataTravaFinanceira).subscribe({ next: t => { this.travaFinanceiraAtual = t.dataTrava; this.mensagemFinanceiro = `Período travado até ${this.dataTravaFinanceira}.`; this.salvandoTrava = false; }, error: (e) => { this.erroFinanceiro = this.mensagemApi(e, 'Não foi possível salvar a trava.'); this.salvandoTrava = false; } }); }
    excluirLancamento(l) { if (!confirm(`Deseja realmente excluir o lançamento "${l.descricao}"?`))
        return; this.erroFinanceiro = ''; this.mensagemFinanceiro = ''; this.financeiroService.excluirLancamento(l.id).subscribe({ next: () => { if (this.editandoLancamentoId === l.id)
            this.cancelarEdicaoLancamento(false); if (this.lancamentoVisualizadoId === l.id)
            this.lancamentoVisualizadoId = null; this.mensagemFinanceiro = 'Lançamento excluído com sucesso.'; this.carregarFinanceiro(); }, error: (e) => this.erroFinanceiro = this.mensagemApi(e, 'Não foi possível excluir o lançamento.') }); }
    get saldoTotal() { return this.contasBancarias.reduce((t, c) => t + c.saldo, 0); }
    get saldoTotalConsolidado() { return this.saldoTotal + this.totalPendenteReceber - this.totalPendentePagar; }
    get totalPendenteReceber() { return this.titulosFinanceiros.filter(t => t.tipo === 'RECEBER').reduce((s, t) => s + t.valor, 0) + this.todosLancamentosFinanceiros.filter(l => l.tipo === 'ENTRADA' && !l.dataEfetivacao).reduce((s, l) => s + l.valor, 0); }
    get totalPendentePagar() { return this.titulosFinanceiros.filter(t => t.tipo === 'PAGAR').reduce((s, t) => s + t.valor, 0) + this.todosLancamentosFinanceiros.filter(l => l.tipo !== 'ENTRADA' && !l.dataEfetivacao).reduce((s, l) => s + l.valor, 0); }
    get totalPastos() { return new Set(this.areas.flatMap(area => area.pastos.map(pasto => pasto.id))).size; }
    percentualOcupacaoPasto(pasto) { return pasto.capacidade ? Math.min(100, (pasto.totalAnimais / pasto.capacidade) * 100) : 0; }
    get pastosAreaLancamento() {
        return this.areas.find(area => area.id === this.formularioLancamento.controls.areaId.value)?.pastos ?? [];
    }
    get titulosFluxoFiltrados() { return this.titulosFinanceiros.filter(t => (!this.periodoFluxoInicio || t.dataVencimento >= this.periodoFluxoInicio) && (!this.periodoFluxoFim || t.dataVencimento <= this.periodoFluxoFim)); }
    get lancamentosFluxoFiltrados() { return this.todosLancamentosFinanceiros.filter(l => !l.dataEfetivacao && l.dataVencimento && (!this.periodoFluxoInicio || l.dataVencimento >= this.periodoFluxoInicio) && (!this.periodoFluxoFim || l.dataVencimento <= this.periodoFluxoFim)); }
    get totalReceber() { return this.titulosFluxoFiltrados.filter(t => t.tipo === 'RECEBER').reduce((s, t) => s + t.valor, 0) + this.lancamentosFluxoFiltrados.filter(l => l.tipo === 'ENTRADA').reduce((s, l) => s + l.valor, 0); }
    get totalPagar() { return this.titulosFluxoFiltrados.filter(t => t.tipo === 'PAGAR').reduce((s, t) => s + t.valor, 0) + this.lancamentosFluxoFiltrados.filter(l => l.tipo !== 'ENTRADA').reduce((s, l) => s + l.valor, 0); }
    get saldoProjetado() { return this.saldoTotal + this.totalReceber - this.totalPagar; }
    get fluxoCaixaDiario() {
        const dias = new Map();
        if (this.periodoFluxoInicio && this.periodoFluxoFim) {
            const cursor = new Date(`${this.periodoFluxoInicio}T12:00:00`);
            const fim = new Date(`${this.periodoFluxoFim}T12:00:00`);
            while (cursor <= fim) {
                const data = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`;
                dias.set(data, { data, receber: 0, pagar: 0, saldo: 0 });
                cursor.setDate(cursor.getDate() + 1);
            }
        }
        for (const titulo of this.titulosFluxoFiltrados) {
            const dia = dias.get(titulo.dataVencimento) ?? { data: titulo.dataVencimento, receber: 0, pagar: 0, saldo: 0 };
            if (titulo.tipo === 'RECEBER')
                dia.receber += titulo.valor;
            else
                dia.pagar += titulo.valor;
            dia.saldo = dia.receber - dia.pagar;
            dias.set(titulo.dataVencimento, dia);
        }
        for (const lancamento of this.lancamentosFluxoFiltrados) {
            const dia = dias.get(lancamento.dataVencimento) ?? { data: lancamento.dataVencimento, receber: 0, pagar: 0, saldo: 0 };
            if (lancamento.tipo === 'ENTRADA')
                dia.receber += lancamento.valor;
            else
                dia.pagar += lancamento.valor;
            dias.set(lancamento.dataVencimento, dia);
        }
        const resultado = [...dias.values()].sort((a, b) => a.data.localeCompare(b.data));
        let saldoAcumulado = this.saldoTotal;
        for (const dia of resultado) {
            saldoAcumulado += dia.receber - dia.pagar;
            dia.saldo = saldoAcumulado;
        }
        return resultado;
    }
    get contasDoPeriodo() {
        const titulos = this.titulosFluxoFiltrados.map(t => ({ id: `t-${t.id}`, tipo: t.tipo === 'RECEBER' ? 'Receita' : 'Despesa', dataVencimento: t.dataVencimento, nome: t.fornecedor, valor: t.valor, entrada: t.tipo === 'RECEBER' }));
        const lancamentos = this.lancamentosFluxoFiltrados.map(l => ({ id: `l-${l.id}`, tipo: l.tipo === 'ENTRADA' ? 'Receita' : l.tipo === 'COMPRA_GADO' ? 'Compra de gado' : 'Despesa', dataVencimento: l.dataVencimento, nome: l.fornecedorCliente || l.descricao, valor: l.valor, entrada: l.tipo === 'ENTRADA' }));
        return [...titulos, ...lancamentos].sort((a, b) => a.dataVencimento.localeCompare(b.dataVencimento));
    }
    get contasAnterioresPeriodo() { const inicio = this.periodoFluxoInicio; const titulos = this.titulosFinanceiros.filter(t => !!inicio && t.dataVencimento < inicio).map(t => ({ id: `ta-${t.id}`, tipo: t.tipo === 'RECEBER' ? 'Receita' : 'Despesa', dataVencimento: t.dataVencimento, nome: t.fornecedor, valor: t.valor, entrada: t.tipo === 'RECEBER' })); const lancamentos = this.todosLancamentosFinanceiros.filter(l => !l.dataEfetivacao && !!inicio && l.dataVencimento < inicio).map(l => ({ id: `la-${l.id}`, tipo: l.tipo === 'ENTRADA' ? 'Receita' : l.tipo === 'COMPRA_GADO' ? 'Compra de gado' : 'Despesa', dataVencimento: l.dataVencimento, nome: l.fornecedorCliente || l.descricao, valor: l.valor, entrada: l.tipo === 'ENTRADA' })); return [...titulos, ...lancamentos].sort((a, b) => a.dataVencimento.localeCompare(b.dataVencimento)); }
    get totalAnteriorReceber() { return this.contasAnterioresPeriodo.filter(c => c.entrada).reduce((s, c) => s + c.valor, 0); }
    get totalAnteriorPagar() { return this.contasAnterioresPeriodo.filter(c => !c.entrada).reduce((s, c) => s + c.valor, 0); }
    get totalInvestimentos() { return this.custosLocalizacao.reduce((s, c) => s + c.custo, 0); }
    definirFimDoMes() { if (this.filtroFluxoInicio)
        this.filtroFluxoFim = this.fimPeriodoPadrao(this.filtroFluxoInicio); }
    consultarPeriodoFluxo() { if (!this.filtroFluxoInicio || !this.filtroFluxoFim) {
        this.erroFinanceiro = 'Informe a data inicial e a data final do período.';
        return;
    } if (this.filtroFluxoInicio > this.filtroFluxoFim) {
        this.erroFinanceiro = 'A data inicial não pode ser posterior à data final.';
        return;
    } this.erroFinanceiro = ''; this.periodoFluxoInicio = this.filtroFluxoInicio; this.periodoFluxoFim = this.filtroFluxoFim; }
    limparPeriodoFluxo() { this.filtroFluxoInicio = this.dataLocalHoje(); this.filtroFluxoFim = this.fimPeriodoPadrao(this.filtroFluxoInicio); this.consultarPeriodoFluxo(); }
    dataLocalHoje() { const hoje = new Date(); return `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}-${String(hoje.getDate()).padStart(2, '0')}`; }
    dataAposDias(dias) { const data = new Date(); data.setDate(data.getDate() + dias); return `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, '0')}-${String(data.getDate()).padStart(2, '0')}`; }
    fimDoMes(data) { const [ano, mes] = data.split('-').map(Number); const ultimo = new Date(ano, mes, 0).getDate(); return `${ano}-${String(mes).padStart(2, '0')}-${String(ultimo).padStart(2, '0')}`; }
    fimPeriodoPadrao(data) { const hoje = this.dataLocalHoje(); if (data.slice(0, 7) !== hoje.slice(0, 7))
        return this.fimDoMes(data); const [ano, mes, dia] = data.split('-').map(Number); const fim = new Date(ano, mes - 1, dia + 15); return `${fim.getFullYear()}-${String(fim.getMonth() + 1).padStart(2, '0')}-${String(fim.getDate()).padStart(2, '0')}`; }
    salvarTitulo() {
        this.erroFinanceiro = '';
        this.mensagemFinanceiro = '';
        if (this.formularioTitulo.invalid) {
            this.formularioTitulo.markAllAsTouched();
            this.erroFinanceiro = 'Não foi possível salvar. Informe: Tipo, Fornecedor, Data de vencimento e Valor maior que zero.';
            return;
        }
        this.financeiroService.criarTitulo(this.formularioTitulo.getRawValue()).subscribe({ next: () => { this.mensagemFinanceiro = 'Conta do fluxo de caixa salva com sucesso.'; this.formularioTitulo.reset({ tipo: 'PAGAR', fornecedor: '', dataVencimento: '', valor: null }); this.carregarFinanceiro(); }, error: (e) => this.erroFinanceiro = this.mensagemApi(e, 'Não foi possível salvar a conta do fluxo de caixa.') });
    }
    analisarAnimaisCusto(custo) {
        const chave = `${custo.areaId}-${custo.pastoId ?? 'area'}`;
        if (this.localizacaoFinanceiraAberta === chave) {
            this.localizacaoFinanceiraAberta = '';
            this.animaisCusto = [];
            return;
        }
        this.localizacaoFinanceiraAberta = chave;
        this.service.listarPorArea(custo.areaId).subscribe({
            next: (animais) => this.animaisCusto = custo.pastoId ? animais.filter(a => a.pastoId === custo.pastoId) : animais,
            error: (e) => this.erro = this.mensagemApi(e, 'Não foi possível carregar os animais da localização.')
        });
    }
    carregarGrafico() {
        this.relatorioService.aquisicoesVendas().subscribe({ next: (dados) => this.graficoAquisicoesVendas = dados });
    }
    get maiorValorGrafico() {
        return Math.max(1, ...this.graficoAquisicoesVendas.flatMap((item) => [item.aquisicoes, item.vendas]));
    }
    alturaBarra(valor) { return valor ? Math.max(5, (valor / this.maiorValorGrafico) * 100) : 0; }
    mesLabel(mes) {
        const [ano, numeroMes] = mes.split('-');
        return `${['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'][Number(numeroMes) - 1]}/${ano.slice(2)}`;
    }
    gerarRelatorios() {
        this.relatorioService.consolidado(this.filtroRelatorio.areaId).subscribe({ next: (dados) => this.consolidado = dados, error: () => this.erro = 'Não foi possível gerar o relatório consolidado.' });
        this.relatorioService.historico(this.filtroRelatorio).subscribe({ next: (dados) => this.historico = dados, error: () => this.erro = 'Não foi possível gerar o histórico por pasto.' });
    }
    gerarControleAnimais() {
        if (!this.filtroControleInicio || !this.filtroControleFim || this.filtroControleInicio > this.filtroControleFim) {
            this.erroControle = 'Informe um período válido.';
            return;
        }
        this.erroControle = '';
        this.carregandoControle = true;
        this.relatorioService.controleAnimais(this.filtroControleInicio, this.filtroControleFim).subscribe({ next: d => { this.controleAnimais = d; this.carregandoControle = false; }, error: (e) => { this.erroControle = this.mensagemApi(e, 'Não foi possível gerar o controle de animais.'); this.carregandoControle = false; } });
    }
    resumoFaixasControle(faixas) { return ['0 a 12 meses', '13 a 24 meses', '25 a 36 meses', '37 a 48 meses', 'Acima de 48 meses', 'Idade não informada'].filter(f => faixas[f]).map(f => `${f}: ${faixas[f]}`).join(' · ') || 'Nenhum'; }
    abrirRelatorioAnimais() {
        this.paginaAtiva = 'relatorio-animais';
        this.filtroStatusAnimaisRelatorio = 'ATIVO';
        this.relatorioAnimaisVisivel = true;
        this.listar();
        this.fecharMenus();
        setTimeout(() => document.getElementById('relatorio-animais')?.scrollIntoView({ behavior: 'smooth' }));
    }
    ocultarRelatorioAnimais() { this.relatorioAnimaisVisivel = false; }
    abrirPagina(pagina) {
        this.paginaAtiva = pagina;
        this.erro = '';
        this.mensagem = '';
        this.relatorioAnimaisVisivel = pagina === 'relatorio-animais';
        if (pagina === 'agenda')
            this.cancelarEdicaoEvento(false);
        if (pagina === 'cadastro-pastos')
            this.cancelarEdicaoPasto();
        if (pagina === 'cadastro-animais')
            this.cancelarEdicao();
        if (pagina === 'financeiro-lancamentos') {
            this.cancelarEdicaoLancamento(false);
            this.filtroSituacaoMovimentos = 'A_PAGAR';
            this.filtroMovimento.dataFim = this.dataAposDias(7);
        }
        if (pagina === 'relatorio-animais')
            this.filtroStatusAnimaisRelatorio = 'ATIVO';
        this.atualizarTudo();
        if (pagina === 'meu-perfil')
            this.carregarPerfil();
        if (pagina === 'produtor-usuarios')
            this.carregarUsuariosProdutor();
        if (pagina === 'plataforma-clientes')
            this.carregarClientes();
        if (pagina === 'financeiro-trava')
            this.carregarTravaFinanceira();
        if (pagina === 'financeiro-extrato') {
            if (!this.filtroExtratoContaId && this.contasBancarias.length)
                this.filtroExtratoContaId = this.contasBancarias[0].id;
        }
        this.fecharMenus();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    fecharMenus() {
        document.querySelectorAll('.nav-menu[open]').forEach((menu) => menu.removeAttribute('open'));
    }
    get totalConsolidado() { return this.consolidado.reduce((total, item) => total + item.total, 0); }
    get totalEstoqueInscricoes() { return this.animais.filter((animal) => animal.status === 'ATIVO').length; }
    get estoqueTodasInscricoes() {
        const animais = this.animais.filter((animal) => animal.status === 'ATIVO');
        const ordem = ['0 a 12 meses', '13 a 24 meses', '25 a 36 meses', '37 a 48 meses', 'Acima de 48 meses', 'Idade não informada'];
        const faixas = ordem.map((faixa) => {
            const animaisFaixa = animais.filter((animal) => (this.faixaIdadeAnimal(animal) || 'Idade não informada') === faixa);
            const femeas = animaisFaixa.filter((animal) => animal.sexo === 'F').length;
            const machos = animaisFaixa.filter((animal) => animal.sexo === 'M').length;
            return { faixa, femeas, machos, total: femeas + machos };
        }).filter((faixa) => faixa.total > 0);
        const femeas = animais.filter((animal) => animal.sexo === 'F').length;
        const machos = animais.filter((animal) => animal.sexo === 'M').length;
        return { femeas, machos, total: femeas + machos, faixas };
    }
    get estoquePorInscricao() {
        const ordem = ['0 a 12 meses', '13 a 24 meses', '25 a 36 meses', '37 a 48 meses', 'Acima de 48 meses', 'Idade não informada'];
        return this.areas.map((area) => {
            const animais = this.animais.filter((animal) => animal.status === 'ATIVO' && animal.areaId === area.id);
            const faixas = ordem.map((faixa) => {
                const animaisFaixa = animais.filter((animal) => (this.faixaIdadeAnimal(animal) || 'Idade não informada') === faixa);
                const femeas = animaisFaixa.filter((animal) => animal.sexo === 'F').length;
                const machos = animaisFaixa.filter((animal) => animal.sexo === 'M').length;
                return { faixa, femeas, machos, total: femeas + machos };
            });
            const femeas = animais.filter((animal) => animal.sexo === 'F').length;
            const machos = animais.filter((animal) => animal.sexo === 'M').length;
            return { areaId: area.id, areaNome: area.nome, inscricao: area.inscricao, femeas, machos, total: femeas + machos, faixas: faixas.filter((faixa) => faixa.total > 0) };
        }).filter((estoque) => estoque.total > 0);
    }
    get consolidadoPorPasto() {
        const pastos = new Map();
        for (const item of this.consolidado) {
            const atual = pastos.get(item.pastoId);
            if (atual) {
                atual.total += item.total;
                atual.femeas += item.femeas;
                atual.machos += item.machos;
                atual.ativos += item.ativos;
                atual.vendidos += item.vendidos;
                atual.mortos += item.mortos;
                atual.pesoTotal += item.pesoTotal;
            }
            else {
                pastos.set(item.pastoId, { ...item });
            }
        }
        return [...pastos.values()].filter((pasto) => pasto.total > 0);
    }
    visualizarAnimaisArea(areaId) {
        if (this.areaExpandidaId === areaId) {
            this.areaExpandidaId = null;
            this.animaisArea = [];
            return;
        }
        this.areaExpandidaId = areaId;
        this.animaisArea = [];
        this.carregandoAnimaisArea = true;
        this.service.listarPorArea(areaId).subscribe({
            next: (animais) => { this.animaisArea = animais; this.carregandoAnimaisArea = false; },
            error: (e) => { this.erro = this.mensagemApi(e, 'Não foi possível carregar os animais da área.'); this.carregandoAnimaisArea = false; }
        });
    }
    visualizarAnimaisPasto(pasto) {
        const chave = String(pasto.pastoId);
        if (this.pastoRelatorioExpandidoId === chave) {
            this.pastoRelatorioExpandidoId = null;
            this.animaisPastoRelatorio = [];
            return;
        }
        this.pastoRelatorioExpandidoId = chave;
        this.animaisPastoRelatorio = this.animais.filter((animal) => animal.pastoId === pasto.pastoId && animal.status === 'ATIVO' && (!this.filtroRelatorio.areaId || animal.areaId === this.filtroRelatorio.areaId));
        this.carregandoAnimaisPastoRelatorio = false;
    }
    get machosPastoRelatorio() { return this.animaisPastoRelatorio.filter((animal) => animal.sexo === 'M').length; }
    get femeasPastoRelatorio() { return this.animaisPastoRelatorio.filter((animal) => animal.sexo === 'F').length; }
    resumoIdadePasto(sexo) {
        const ordem = ['0 a 12 meses', '13 a 24 meses', '25 a 36 meses', '37 a 48 meses', 'Acima de 48 meses', 'Idade não informada'];
        const totais = new Map();
        for (const animal of this.animaisPastoRelatorio.filter((item) => item.sexo === sexo)) {
            const faixa = this.faixaIdadeAnimal(animal) || 'Idade não informada';
            totais.set(faixa, (totais.get(faixa) ?? 0) + 1);
        }
        return ordem.filter((faixa) => totais.has(faixa)).map((faixa) => ({ faixa, total: totais.get(faixa) }));
    }
    resumoIdadePastoTabela(pastoId, sexo) {
        const ordem = ['0 a 12 meses', '13 a 24 meses', '25 a 36 meses', '37 a 48 meses', 'Acima de 48 meses', 'Idade não informada'];
        const totais = new Map();
        for (const animal of this.animais.filter((item) => item.pastoId === pastoId && item.status === 'ATIVO' && item.sexo === sexo && (!this.filtroRelatorio.areaId || item.areaId === this.filtroRelatorio.areaId))) {
            const faixa = this.faixaIdadeAnimal(animal) || 'Idade não informada';
            totais.set(faixa, (totais.get(faixa) ?? 0) + 1);
        }
        return ordem.filter((faixa) => totais.has(faixa)).map((faixa) => ({ faixa, total: totais.get(faixa) }));
    }
    alternarHistorico() { this.historicoVisivel = !this.historicoVisivel; }
    listarAreas() {
        this.localizacaoService.listarAreas().subscribe({ next: (areas) => this.areas = areas, error: () => this.erro = 'Não foi possível carregar as áreas e os pastos.' });
    }
    listarPastos() {
        this.localizacaoService.listarCatalogoPastos().subscribe({ next: pastos => this.catalogoPastos = pastos, error: () => this.catalogoPastos = [] });
        this.localizacaoService.listarPastos().subscribe({
            next: (pastos) => this.pastosDisponiveis = pastos,
            error: () => {
                this.pastosDisponiveis = [];
                this.erro = 'NÃ£o foi possÃ­vel carregar os pastos para seleÃ§Ã£o.';
            }
        });
    }
    salvarArea() {
        if (this.formularioArea.invalid) {
            this.formularioArea.markAllAsTouched();
            this.erro = 'Não foi possível salvar a área. Preencha os campos obrigatórios: Nome da área e Inscrição.';
            return;
        }
        this.erro = '';
        const area = this.formularioArea.getRawValue();
        const requisicao = this.editandoAreaId
            ? this.localizacaoService.atualizarArea(this.editandoAreaId, area)
            : this.localizacaoService.criarArea(area);
        requisicao.subscribe({
            next: () => { this.cancelarEdicaoArea(); this.listarAreas(); this.gerarRelatorios(); },
            error: (e) => this.erro = this.mensagemApi(e, 'Não foi possível salvar a área.')
        });
    }
    editarArea(area) {
        this.editandoAreaId = area.id;
        this.formularioArea.setValue({ nome: area.nome, inscricao: area.inscricao });
        document.getElementById('formulario-area')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    cancelarEdicaoArea() {
        this.editandoAreaId = null;
        this.formularioArea.reset({ nome: '', inscricao: '' });
    }
    salvarPasto() {
        if (this.formularioPasto.invalid) {
            this.formularioPasto.markAllAsTouched();
            this.erro = 'Não foi possível salvar o pasto. Selecione a inscrição, informe o nome e verifique os campos numéricos e o link GPS.';
            return;
        }
        this.erro = '';
        const valor = this.formularioPasto.getRawValue();
        const pasto = { areaIds: (valor.areaIds ?? []).map(Number), nome: valor.nome ?? '', capacidade: valor.capacidade, linkGps: valor.linkGps?.trim() || null, areaHa: valor.areaHa, observacoes: valor.observacoes?.trim() || null };
        const requisicao = this.editandoPastoId ? this.localizacaoService.atualizarPasto(this.editandoPastoId, pasto) : this.localizacaoService.criarPasto(pasto);
        requisicao.subscribe({
            next: () => { const editando = !!this.editandoPastoId; this.cancelarEdicaoPasto(); this.mensagem = editando ? 'Pasto atualizado com sucesso.' : 'Pasto cadastrado com sucesso.'; this.listarAreas(); this.listarPastos(); this.gerarRelatorios(); },
            error: (e) => this.erro = this.mensagemApi(e, 'Não foi possível salvar o pasto.')
        });
    }
    novoPasto() {
        this.editandoPastoId = null;
        this.exibindoFormularioPasto = true;
        this.erro = '';
        this.mensagem = '';
        this.formularioPasto.reset({ areaIds: [], nome: '', capacidade: null, linkGps: '', areaHa: null, observacoes: '' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    editarPasto(pasto, _areaId) {
        this.paginaAtiva = 'cadastro-pastos';
        this.editandoPastoId = pasto.id;
        this.exibindoFormularioPasto = true;
        this.erro = '';
        const areaIds = pasto.areaIds?.length ? pasto.areaIds : this.pastosDisponiveis.filter(item => item.id === pasto.id).map(item => item.areaId).filter((id, index, todos) => todos.indexOf(id) === index);
        this.formularioPasto.setValue({ areaIds, nome: pasto.nome, capacidade: pasto.capacidade, linkGps: pasto.linkGps ?? '', areaHa: pasto.areaHa ?? null, observacoes: pasto.observacoes ?? '' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    cancelarEdicaoPasto() {
        this.editandoPastoId = null;
        this.exibindoFormularioPasto = false;
        this.formularioPasto.reset({ areaIds: [], nome: '', capacidade: null, linkGps: '', areaHa: null, observacoes: '' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    abrirLinkGps(link) { const valor = link?.trim(); if (!valor)
        return; try {
        const url = new URL(valor);
        if (!['http:', 'https:'].includes(url.protocol))
            throw new Error();
        window.open(url.toString(), '_blank', 'noopener,noreferrer');
    }
    catch {
        this.erro = 'Informe um Link GPS válido, iniciado por http:// ou https://.';
    } }
    excluirPasto(pasto) {
        if (!confirm(`Excluir o pasto "${pasto.nome}"? Esta ação não poderá ser desfeita.`))
            return;
        this.erro = '';
        this.localizacaoService.excluirPasto(pasto.id).subscribe({
            next: () => {
                if (this.editandoPastoId === pasto.id)
                    this.cancelarEdicaoPasto();
                this.listarAreas();
                this.listarPastos();
                this.gerarRelatorios();
            },
            error: (e) => this.erro = this.mensagemApi(e, 'Não foi possível excluir o pasto.')
        });
    }
    alterarStatusPasto(pasto) {
        const ativo = !pasto.ativo;
        const acao = ativo ? 'habilitar' : 'desabilitar';
        if (!confirm(`Deseja ${acao} o pasto "${pasto.nome}"?`))
            return;
        this.erro = '';
        this.localizacaoService.alterarStatusPasto(pasto.id, ativo).subscribe({
            next: () => { if (!ativo && this.editandoPastoId === pasto.id)
                this.cancelarEdicaoPasto(); this.listarAreas(); this.listarPastos(); },
            error: (e) => this.erro = this.mensagemApi(e, `Não foi possível ${acao} o pasto.`)
        });
    }
    atualizarConfirmacaoFinanceira() {
        const pendente = this.formularioLote.controls.financeiroPendente.value !== false;
        const obrigatorio = pendente ? [] : [Validators.required];
        this.formularioLote.controls.dataVencimentoCompra.setValidators(obrigatorio);
        this.formularioLote.controls.contaPagamentoId.setValidators(obrigatorio);
        this.formularioLote.controls.valorCompra.setValidators(pendente ? [Validators.min(0.01), Validators.max(9999999999.99)] : [Validators.required, Validators.min(0.01), Validators.max(9999999999.99)]);
        this.formularioLote.controls.dataVencimentoCompra.updateValueAndValidity({ emitEvent: false });
        this.formularioLote.controls.contaPagamentoId.updateValueAndValidity({ emitEvent: false });
        this.formularioLote.controls.valorCompra.updateValueAndValidity({ emitEvent: false });
    }
    async carregarNotaFiscal(evento) {
        const input = evento.target;
        const arquivos = Array.from(input.files ?? []);
        if (!arquivos.length)
            return;
        this.erro = '';
        this.mensagemLote = '';
        this.lendoNotaFiscal = true;
        let reconhecidas = 0;
        let revisar = 0;
        let duplicadas = 0;
        let mesmaPessoa = 0;
        let salvas = 0;
        for (const [indice, arquivo] of arquivos.entries()) {
            this.progressoLeituraNota = `Preparando nota ${indice + 1} de ${arquivos.length}...`;
            this.arquivoNotaFiscal = arquivo.name;
            this.rascunhoLoteAtualId = null;
            this.formularioLote.reset({ quantidade: null, prefixoBrinco: '', numeroInicial: 1, nome: '', especie: 'Bovino', raca: '', sexo: 'F', dataNascimento: '', dataCompra: '', financeiroPendente: true, dataVencimentoCompra: '', contaPagamentoId: null, valorCompra: null, fornecedor: '', numeroNotaFiscal: '', pesoMedio: null, status: 'ATIVO', valorVenda: null, contaBancariaId: null, pastoId: null, observacoes: '' });
            this.atualizarConfirmacaoFinanceira();
            try {
                const texto = arquivo.type === 'application/pdf' || arquivo.name.toLowerCase().endsWith('.pdf')
                    ? await this.lerPdfNota(arquivo)
                    : await this.lerImagemNota(arquivo);
                if (!texto.trim())
                    throw new Error('TEXTO_NAO_ENCONTRADO');
                if (this.notaComMesmaPessoa(texto))
                    throw new Error('NOTA_MESMA_PESSOA');
                const itensDaNota = this.aplicarDadosDaNota(texto);
                const numeroNota = String(this.formularioLote.controls.numeroNotaFiscal.value ?? '').replace(/\D/g, '');
                const fornecedor = String(this.formularioLote.controls.fornecedor.value ?? '').trim().toLocaleLowerCase();
                const notaJaCadastrada = numeroNota && this.animais.some((animal) => String(animal.numeroNotaFiscal ?? '').replace(/\D/g, '') === numeroNota
                    && String(animal.fornecedor ?? '').trim().toLocaleLowerCase() === fornecedor);
                const notaJaPendente = numeroNota && this.rascunhosLote.some((rascunho) => String(rascunho.dados['numeroNotaFiscal'] ?? '').replace(/\D/g, '') === numeroNota
                    && String(rascunho.dados['fornecedor'] ?? '').trim().toLocaleLowerCase() === fornecedor);
                if (notaJaCadastrada || notaJaPendente) {
                    duplicadas++;
                    continue;
                }
                reconhecidas++;
                for (const [indiceItem, item] of itensDaNota.entries()) {
                    this.rascunhoLoteAtualId = null;
                    this.formularioLote.patchValue(item);
                    this.salvarRascunhoLote(true);
                    salvas++;
                }
                if (itensDaNota.length)
                    continue;
            }
            catch (erroNota) {
                if (erroNota instanceof Error && erroNota.message === 'NOTA_MESMA_PESSOA') {
                    mesmaPessoa++;
                    continue;
                }
                revisar++;
            }
            this.salvarRascunhoLote(true);
            salvas++;
        }
        this.lendoNotaFiscal = false;
        this.progressoLeituraNota = '';
        input.value = '';
        this.mensagemLote = `${salvas} nota(s) salva(s) nas entradas pendentes; ${reconhecidas} reconhecida(s) automaticamente.`;
        if (revisar)
            this.erro = `${revisar} nota(s) não tiveram todos os dados reconhecidos e precisam de preenchimento manual.`;
        if (duplicadas)
            this.erro = `${duplicadas} nota(s) ignorada(s) porque já foram lançadas ou estão nas entradas pendentes.${revisar ? ` ${revisar} precisam de preenchimento manual.` : ''}`;
        if (mesmaPessoa)
            this.erro = `${mesmaPessoa} nota(s) não importada(s): remetente e destinatário são a mesma pessoa.${this.erro ? ` ${this.erro}` : ''}`;
    }
    notaComMesmaPessoa(texto) { const documentos = [...texto.matchAll(/\b(?:\d{3}\.\d{3}\.\d{3}-\d{2}|\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2})\b/g)].map(m => m[0].replace(/\D/g, '')); return documentos.length >= 2 && documentos[0] === documentos[1]; }
    areaProprietariaDaNota(texto, ...nomes) { const normalizar = (v) => v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/gi, '').toLowerCase(), conteudo = normalizar(texto); const porInscricao = this.areas.find(a => { const inscricao = normalizar(a.inscricao ?? ''); return inscricao.length >= 3 && conteudo.includes(inscricao); }); if (porInscricao)
        return porInscricao; const chaves = nomes.filter((n) => !!n).map(normalizar).filter(n => n.length >= 3); return this.areas.find(a => { const nome = normalizar(a.nome); return nome.length >= 3 && (conteudo.includes(nome) || chaves.some(chave => nome.includes(chave) || chave.includes(nome))); }); }
    async carregarNotaFiscalVenda(evento) { const input = evento.target, arquivos = Array.from(input.files ?? []); if (!arquivos.length)
        return; this.erroVenda = ''; this.mensagemVenda = ''; this.lendoNotaFiscalVenda = true; let salvas = 0, ignoradas = 0; for (const arquivo of arquivos) {
        this.arquivoNotaFiscalVenda = arquivo.name;
        this.cancelarEdicaoVenda(false);
        this.arquivoNotaFiscalVenda = arquivo.name;
        try {
            const texto = arquivo.type === 'application/pdf' || arquivo.name.toLowerCase().endsWith('.pdf') ? await this.lerPdfNota(arquivo) : await this.lerImagemNota(arquivo);
            if (!texto.trim())
                throw new Error('TEXTO_NAO_ENCONTRADO');
            if (this.notaComMesmaPessoa(texto))
                throw new Error('NOTA_MESMA_PESSOA');
            this.aplicarDadosNotaVenda(texto);
            const id = `venda-${Date.now()}-${Math.random().toString(36).slice(2)}`;
            this.rascunhosVenda.push({ id, arquivo: arquivo.name, criadoEm: new Date().toISOString(), quantidade: this.quantidadeNotaVenda, vendedor: this.vendedorNotaVenda, dados: this.formularioVenda.getRawValue() });
            salvas++;
        }
        catch (erroNota) {
            ignoradas++;
            if (erroNota instanceof Error && erroNota.message === 'NOTA_MESMA_PESSOA')
                this.erroVenda = 'Uma ou mais notas não foram importadas porque remetente e destinatário são a mesma pessoa.';
        }
    } this.salvarRascunhosVenda(); this.lendoNotaFiscalVenda = false; this.progressoNotaVenda = ''; input.value = ''; this.mensagemVenda = `${salvas} nota(s) de venda salva(s) para completar.${ignoradas ? ` ${ignoradas} ignorada(s).` : ''}`; if (salvas)
        this.carregarRascunhoVenda(this.rascunhosVenda.at(-1).id); }
    salvarRascunhosVenda() { localStorage.setItem('agrosys-vendas-pendentes', JSON.stringify(this.rascunhosVenda)); }
    carregarRascunhoVenda(id) { const r = this.rascunhosVenda.find(item => item.id === id); if (!r)
        return; this.cancelarEdicaoVenda(false); this.rascunhoVendaAtualId = id; this.arquivoNotaFiscalVenda = r.arquivo; this.quantidadeNotaVenda = r.quantidade; this.vendedorNotaVenda = r.vendedor; this.formularioVenda.patchValue(r.dados); document.getElementById('formulario-venda')?.scrollIntoView({ behavior: 'smooth' }); }
    excluirRascunhoVenda(id) { this.rascunhosVenda = this.rascunhosVenda.filter(r => r.id !== id); if (this.rascunhoVendaAtualId === id)
        this.cancelarEdicaoVenda(false); this.salvarRascunhosVenda(); }
    aplicarDadosNotaVenda(textoOriginal) {
        const texto = textoOriginal.replace(/\s+/g, ' ').trim(), capturar = (...rs) => rs.map(r => texto.match(r)?.[1]?.trim()).find(Boolean);
        const numeroNota = capturar(/NFA-e\s+(\d{2,3}(?:\.\d{3}){2})/i, /(?:N[º°o.]?|número)\s*(?:da\s*)?(?:NF-e|nota fiscal)?\s*[:#-]?\s*(\d{3,12})/i, /NF-e\s*(?:n[º°o.]?)?\s*[:#-]?\s*(\d{3,12})/i);
        const dataTexto = capturar(/(?:data (?:de )?emiss[aã]o|emitida em)\s*[:\-]?\s*(\d{2}\/\d{2}\/\d{2,4})/i);
        const vendedor = capturar(/(?:emitente|vendedor|nome\s*\/\s*nome empresarial)\s*[:\-]?\s*(.{3,150}?)(?=\s+(?:CNPJ|CPF|endere[cç]o|inscri[cç][aã]o|IE)\b)/i, /NFA-e\s+\d{2,3}(?:\.\d{3}){2}\s+VENDA\s+(.{3,150}?)\s+\d{3}\.\d{3}\.\d{3}-\d{2}/i);
        const pessoasCpf = [...texto.matchAll(/([A-ZÀ-Ý][A-ZÀ-Ý\s.'-]{3,120}?)\s+(\d{3}\.\d{3}\.\d{3}-\d{2}|\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2})/g)], pessoaDestinataria = pessoasCpf.length > 1 ? pessoasCpf[1] : pessoasCpf[0];
        const nomeDestinatario = pessoaDestinataria?.[1]?.replace(/^.*?\b(?:VENDA|COMPRA)\s+/i, '').replace(/\s{2,}/g, ' ').trim();
        const comprador = capturar(/(?:destinat[aá]rio|comprador|cliente)\s*[:\-]?\s*(.{3,150}?)(?=\s+(?:CNPJ|CPF|endere[cç]o|inscri[cç][aã]o|IE)\b)/i) ?? nomeDestinatario;
        const documento = pessoaDestinataria?.[2] ?? capturar(/(?:destinat[aá]rio|comprador|cliente)[\s\S]{0,180}?(?:CNPJ|CPF)\s*[:\-]?\s*([\d.\/-]{11,18})/i);
        const totalRotulo = capturar(/(?:valor total (?:da (?:nota|nf-e)|dos produtos)|v\.?\s*total da nf|total da nota|valor a receber|valor total)\s*[:\-]?\s*R?\$?\s*([\d.,]+(?:,|\.)\d{2})/i, /\bTOTAL\s+R\$\s*([\d.,]+(?:,|\.)\d{2})/i);
        const valoresReais = [...texto.matchAll(/R\$\s*([\d.]+,\d{2})/gi)].map(m => m[1]);
        const numeroMoeda = (v) => Number(v.includes(',') ? v.replace(/\./g, '').replace(',', '.') : v), total = totalRotulo ?? valoresReais.sort((a, b) => numeroMoeda(b) - numeroMoeda(a))[0];
        const quantidadesItens = [...texto.matchAll(/\b(?:CB|CAB|UN(?:ID)?\.?)\s+(\d{1,4}(?:[.,]\d{1,4})?)/gi)].map(m => Number(m[1].replace(',', '.')));
        const quantidadeItens = quantidadesItens.length ? String(quantidadesItens.reduce((s, q) => s + q, 0)) : undefined;
        const quantidade = quantidadeItens ?? capturar(/(?:quantidade|qtd\.?|qtde\.?)\s*(?:de animais|cabe[cç]as|cab)?\s*[:\-]?\s*(\d{1,4})/i, /\b(\d{1,4})\s*(?:cabe[cç]as|animais|bovinos)\b/i);
        const endereco = capturar(/(?:endere[cç]o do destinat[aá]rio|endere[cç]o do comprador)\s*[:\-]?\s*(.{5,255}?)(?=\s+(?:munic[ií]pio|cidade|CEP|telefone|fone)\b)/i);
        const trechoDestinatario = documento ? texto.slice(Math.max(0, texto.indexOf(documento) + documento.length), texto.indexOf(documento) + documento.length + 350) : '';
        const telefoneDestinatario = trechoDestinatario.match(/\b(?:\d{2}\s*)?\d{8,9}\b/)?.[0]?.replace(/\s/g, '');
        const dataIso = (v) => { if (!v)
            return null; const [d, m, a] = v.split('/'); return `${a.length === 2 ? '20' + a : a}-${m}-${d}`; }, numero = (v) => v ? Number(v.includes(',') ? v.replace(/\./g, '').replace(',', '.') : v) : null;
        this.vendedorNotaVenda = vendedor ?? '';
        this.quantidadeNotaVenda = quantidade ? Math.trunc(Number(quantidade)) : null;
        {
            const area = this.areaProprietariaDaNota(texto, vendedor);
            if (area)
                this.formularioVenda.controls.areaId.setValue(area.id);
        }
        const dataEmissao = dataIso(dataTexto) ?? this.formularioVenda.controls.dataEmissao.value;
        this.formularioVenda.patchValue({ numeroNotaFiscal: numeroNota ?? this.formularioVenda.controls.numeroNotaFiscal.value, compradorNome: comprador ?? this.formularioVenda.controls.compradorNome.value, compradorDocumento: documento ?? this.formularioVenda.controls.compradorDocumento.value, compradorTelefone: telefoneDestinatario ?? this.formularioVenda.controls.compradorTelefone.value, compradorEndereco: endereco ?? this.formularioVenda.controls.compradorEndereco.value, dataEmissao, valorTotal: numero(total) ?? this.formularioVenda.controls.valorTotal.value, dataPrimeiroVencimento: dataEmissao });
    }
    async lerImagemNota(arquivo) {
        const imagem = arquivo instanceof File ? await this.otimizarImagemNota(arquivo) : arquivo;
        const worker = await this.obterWorkerNotaFiscal();
        return (await worker.recognize(imagem)).data.text;
    }
    obterWorkerNotaFiscal() {
        if (!this.workerNotaFiscal) {
            this.progressoLeituraNota = 'Preparando leitor de notas (somente na primeira vez)...';
            this.workerNotaFiscal = createWorker('por', 1, { logger: (evento) => {
                    if (evento.status === 'recognizing text') {
                        this.progressoLeituraNota = `Reconhecendo dados: ${Math.round(evento.progress * 100)}%`;
                    }
                } }).catch((erro) => { this.workerNotaFiscal = null; throw erro; });
        }
        return this.workerNotaFiscal;
    }
    async otimizarImagemNota(arquivo) {
        this.progressoLeituraNota = 'Otimizando imagem...';
        const bitmap = await createImageBitmap(arquivo);
        const limite = 1800;
        const escala = Math.min(1, limite / Math.max(bitmap.width, bitmap.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(bitmap.width * escala));
        canvas.height = Math.max(1, Math.round(bitmap.height * escala));
        const contexto = canvas.getContext('2d', { alpha: false });
        if (!contexto) {
            bitmap.close();
            throw new Error('CANVAS_INDISPONIVEL');
        }
        contexto.fillStyle = '#fff';
        contexto.fillRect(0, 0, canvas.width, canvas.height);
        contexto.filter = 'grayscale(1) contrast(1.15)';
        contexto.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        bitmap.close();
        return canvas;
    }
    async lerPdfNota(arquivo) {
        const pdf = await pdfjsLib.getDocument({ data: await arquivo.arrayBuffer() }).promise;
        let texto = '';
        const paginas = Math.min(pdf.numPages, 4);
        for (let numero = 1; numero <= paginas; numero++) {
            this.progressoLeituraNota = `Lendo página ${numero} de ${paginas}...`;
            const pagina = await pdf.getPage(numero);
            const conteudo = await pagina.getTextContent();
            texto += `\n${conteudo.items.map((item) => 'str' in item ? item.str : '').join(' ')}`;
        }
        if (texto.replace(/\s/g, '').length > 80)
            return texto;
        const pagina = await pdf.getPage(1);
        const viewportInicial = pagina.getViewport({ scale: 1 });
        const escala = Math.min(2, 1800 / Math.max(viewportInicial.width, viewportInicial.height));
        const viewport = pagina.getViewport({ scale: escala });
        const canvas = document.createElement('canvas');
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const contexto = canvas.getContext('2d');
        if (!contexto)
            return texto;
        await pagina.render({ canvasContext: contexto, viewport }).promise;
        return `${texto}\n${await this.lerImagemNota(canvas)}`;
    }
    aplicarDadosDaNota(textoOriginal) {
        const linhas = textoOriginal.split(/\r?\n/).map((linha) => linha.replace(/\s+/g, ' ').trim()).filter(Boolean);
        const texto = linhas.join(' ');
        const capturar = (...expressoes) => expressoes.map((r) => texto.match(r)?.[1]?.trim()).find(Boolean);
        const numeroNota = capturar(/NFA-e\s+(\d{2,3}(?:\.\d{3}){2})/i, /N[º°o.:\s]+(\d{2,3}(?:\.\d{3}){2})/i, /(?:N[º°o.]?|número)\s*(?:da\s*)?(?:NF-e|nota fiscal)?\s*[:#-]?\s*(\d{3,12})/i, /NF-e\s*(?:n[º°o.]?)?\s*[:#-]?\s*(\d{3,12})/i);
        const fornecedor = capturar(/NFA-e\s+\d{2,3}(?:\.\d{3}){2}\s+(?:VENDA|COMPRA|TRANSFER[ÊE]NCIA|REMESSA)\s+(.{3,150}?)\s+\d{3}\.\d{3}\.\d{3}-\d{2}/i, /nome\s*\/\s*nome empresarial\s*[:\-]?\s*(.{3,150}?)(?=\s+(?:CNPJ|CPF|IE|inscri(?:ç|c)[aã]o|endereço|nome fantasia)\b)/i, /(?:raz[aã]o social|emitente|fornecedor)\s*[:\-]?\s*(.{3,150}?)(?=\s+(?:CNPJ|CPF|IE|inscri|endereço|data)\b)/i);
        const dataTexto = capturar(/(?:data (?:de )?emiss[aã]o|data da nota(?: fiscal)?(?: de entrada)?|emitida em|entrada)\s*[:\-]?\s*(\d{2}\/\d{2}\/\d{2,4})/i) ?? texto.match(/\b\d{2}\/\d{2}\/\d{4}\b/)?.[0];
        const vencimentoTexto = capturar(/(?:data(?:s)? (?:de )?vencimento|vencimento(?:s)?|vence em)\s*[:\-]?\s*(\d{2}\/\d{2}\/\d{2,4})/i);
        const linhaItem = linhas.find((linha) => /\b(gado|bezerros?|bezerras?|bois?|bovinos?|vacas?|novilh[ao]s?|garrotes?|touros?|animais?)\b/i.test(linha));
        const itensNfa = [...texto.matchAll(/\b((?:GADO|BEZERROS?|BEZERRAS?|BOIS?|BOVINOS?|VACAS?|NOVILH[AO]S?|GARROTES?|TOUROS?|ANIMAIS?)[\p{L}\d /-]{2,100}?)\s+\d{1,3}\s+(?:CB|CAB|UN(?:ID)?\.?)\s+(\d{1,4}(?:[.,]\d{1,4})?)\s+(?:R\$\s*)?(\d{1,3}(?:\.\d{3})*,\d{2})/giu)];
        const itemNfa = itensNfa[0];
        const descricaoItem = itemNfa?.[1]?.trim() ?? linhaItem?.match(/\b(gado|bezerros?|bezerras?|bois?|bovinos?|vacas?|novilh[ao]s?|garrotes?|touros?|animais?)\b/i)?.[1];
        const inicioItem = linhaItem && descricaoItem ? linhaItem.toLocaleLowerCase().indexOf(descricaoItem.toLocaleLowerCase()) : -1;
        // Em PDFs o extrator pode devolver a página toda em uma única linha. Limitar o trecho evita capturar impostos/totais posteriores.
        const trechoItem = linhaItem && inicioItem >= 0 ? linhaItem.slice(inicioItem, inicioItem + 300) : linhaItem;
        const valoresItem = trechoItem?.match(/(?:R\$\s*)?\d{1,3}(?:\.\d{3})*,\d{2,4}|(?:R\$\s*)?\d+,\d{2,4}/g) ?? [];
        const totalItens = itensNfa.length ? itensNfa.reduce((total, item) => total + Number(item[3].replace(/\./g, '').replace(',', '.')), 0) : null;
        const quantidadeItens = itensNfa.length ? itensNfa.reduce((total, item) => total + Number(item[2].replace(',', '.')), 0) : null;
        const totalTexto = totalItens !== null ? totalItens.toFixed(2).replace('.', ',') : (valoresItem.length ? valoresItem.at(-1).replace(/R\$\s*/i, '') : capturar(/(?:valor total (?:da nota|dos produtos)|total da nota)\s*R?\$?\s*([\d.]+,\d{2})/i, /valor a pagar\s*R?\$?\s*([\d.]+,\d{2})/i));
        const quantidadeTexto = quantidadeItens !== null ? String(quantidadeItens) : trechoItem?.match(/\b(\d{1,4}(?:[.,]0+)?)\s*(?:CAB|CB|UN(?:ID)?\.?|CABE(?:Ç|C)AS?)\b/i)?.[1]
            ?? trechoItem?.match(/\b(?:QTD\.?|QTDE\.?|QUANTIDADE)\s*[:\-]?\s*(\d{1,4}(?:[.,]0+)?)/i)?.[1]
            ?? capturar(/(?:quantidade|qtd\.?|qtde\.?)\s*(?:de animais|cabeças|cab)?\s*[:\-]?\s*(\d{1,4})/i, /(\d{1,4})\s*(?:cabeças|animais|bovinos)\b/i);
        const pesoTexto = capturar(/(?:peso (?:médio|unitário))\s*[:\-]?\s*([\d.]+,?\d*)\s*kg/i);
        const numero = (valor) => valor ? Number(valor.replace(/\./g, '').replace(',', '.')) : null;
        const dataIso = (valor) => {
            if (!valor)
                return null;
            const [dia, mes, anoCurto] = valor.split('/');
            return `${anoCurto.length === 2 ? `20${anoCurto}` : anoCurto}-${mes}-${dia}`;
        };
        const nascimentoMedio = (dataReferencia, descricao) => {
            if (!descricao)
                return null;
            const faixa = descricao.match(/\b(\d{1,2})\s*(?:\/|-|A)\s*(\d{1,2})\s*M(?:ESES?)?\b/i)
                ?? descricao.match(/\bDE\s+(\d{1,2})\s+A\s+(\d{1,2})\s+MESES?\b/i);
            let mesesMedios;
            if (faixa) {
                const minimo = Number(faixa[1]);
                const maximo = Number(faixa[2]);
                if (minimo < 0 || maximo < minimo || maximo > 120)
                    return null;
                mesesMedios = (minimo + maximo) / 2;
            }
            else {
                // Estimativas zootécnicas usadas somente quando a nota não informa uma faixa de idade.
                const idadeTipica = /\bBEZERR[AO]S?\b/i.test(descricao) ? 8
                    : /\bGARROTES?\b/i.test(descricao) ? 18
                        : /\bRECRIA\b/i.test(descricao) ? 9
                            : /\bNOVILH[AO]S?\b/i.test(descricao) ? 24
                                : /\bBOIS?\b/i.test(descricao) ? 30
                                    : /\bTOUROS?\b/i.test(descricao) ? 36
                                        : /\bVACAS?\b/i.test(descricao) ? 48
                                            : null;
                if (idadeTipica === null)
                    return null;
                mesesMedios = idadeTipica;
            }
            const [ano, mes, dia] = dataReferencia.split('-').map(Number);
            const nascimento = new Date(Date.UTC(ano, mes - 1, dia));
            nascimento.setUTCMonth(nascimento.getUTCMonth() - Math.floor(mesesMedios));
            if (!Number.isInteger(mesesMedios))
                nascimento.setUTCDate(nascimento.getUTCDate() - 15);
            return nascimento.toISOString().slice(0, 10);
        };
        const atualizacao = {};
        if (numeroNota)
            atualizacao['numeroNotaFiscal'] = numeroNota;
        if (fornecedor) {
            const nomeFornecedor = fornecedor.replace(/\s{2,}/g, ' ').trim();
            atualizacao['fornecedor'] = nomeFornecedor;
            const area = this.areaProprietariaDaNota(texto, nomeFornecedor);
            if (area)
                atualizacao['areaProprietarioId'] = area.id;
        }
        else {
            const area = this.areaProprietariaDaNota(texto);
            if (area)
                atualizacao['areaProprietarioId'] = area.id;
        }
        if (totalTexto)
            atualizacao['valorCompra'] = numero(totalTexto);
        if (quantidadeTexto && numero(quantidadeTexto))
            atualizacao['quantidade'] = Math.trunc(numero(quantidadeTexto));
        if (pesoTexto)
            atualizacao['pesoMedio'] = numero(pesoTexto);
        const dataCompra = dataIso(dataTexto);
        if (dataCompra) {
            atualizacao['dataCompra'] = dataCompra;
            atualizacao['dataVencimentoCompra'] = dataIso(vencimentoTexto) ?? dataCompra;
            if (descricaoItem)
                atualizacao['prefixoBrinco'] = `${dataCompra.slice(8, 10)}${dataCompra.slice(5, 7)}${descricaoItem.charAt(0).toUpperCase()}`;
            const dataNascimento = nascimentoMedio(dataCompra, descricaoItem);
            if (dataNascimento)
                atualizacao['dataNascimento'] = dataNascimento;
            if (descricaoItem && /\b(BEZERRA|NOVILHA|VACA)S?\b/i.test(descricaoItem))
                atualizacao['sexo'] = 'F';
            else if (descricaoItem && /\b(BEZERRO|GARROTE|BOI|TOURO)S?\b/i.test(descricaoItem))
                atualizacao['sexo'] = 'M';
        }
        // Uma nota com valor e vencimento identificados deve gerar a obrigação financeira.
        // A conta permanece obrigatória antes da confirmação da entrada do lote.
        if (atualizacao['valorCompra'] && atualizacao['dataVencimentoCompra'])
            atualizacao['financeiroPendente'] = false;
        this.formularioLote.patchValue(atualizacao);
        this.atualizarConfirmacaoFinanceira();
        if (itensNfa.length <= 1)
            return [];
        return itensNfa.map((item, indice) => {
            const descricao = item[1].trim(), quantidade = Math.trunc(numero(item[2]) ?? 0), valor = numero(item[3]);
            const dados = { ...atualizacao, quantidade, valorCompra: valor,
                prefixoBrinco: `${String(atualizacao['prefixoBrinco'] ?? 'ITEM')}-I${indice + 1}` };
            if (dataCompra) {
                const nascimento = nascimentoMedio(dataCompra, descricao);
                dados['dataNascimento'] = nascimento ?? '';
            }
            if (/\b(BEZERRA|NOVILHA|VACA)S?\b/i.test(descricao))
                dados['sexo'] = 'F';
            else if (/\b(BEZERRO|GARROTE|BOI|TOURO)S?\b/i.test(descricao))
                dados['sexo'] = 'M';
            return dados;
        });
    }
    imprimirRelatorioVendasDre() {
        const demonstrativo = this.demonstrativoVendas;
        if (!demonstrativo)
            return;
        const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
        const data = (valor) => valor ? new Intl.DateTimeFormat('pt-BR').format(new Date(`${valor}T12:00:00`)) : '—';
        const resultado = (valor) => `${valor >= 0 ? '+' : ''}${moeda.format(valor)}`;
        this.pdfReportService.generateTable({
            title: 'Demonstrativo de Vendas',
            subtitle: 'Resultado individual dos animais vendidos',
            producer: this.sessao?.produtor.nome ?? '—',
            period: `${data(demonstrativo.dataInicio)} a ${data(demonstrativo.dataFim)}`,
            metadata: [`${demonstrativo.animais.length} animal(is) vendido(s)`],
            metrics: [
                { label: 'Custo total', value: moeda.format(demonstrativo.totalCompras) },
                { label: 'Venda total', value: moeda.format(demonstrativo.totalVendas) },
                { label: 'Resultado', value: moeda.format(demonstrativo.totalResultado) }
            ],
            columns: ['Brinco', 'Sexo', 'Compra', 'Venda', 'Idade', 'Custo', 'Valor da venda', 'Resultado'],
            rows: demonstrativo.animais.map(animal => [
                animal.brinco, animal.sexo === 'M' ? 'Macho' : 'Fêmea', data(animal.dataCompra), data(animal.dataVenda),
                animal.idadeMeses !== null ? `${animal.idadeMeses} meses` : '—', moeda.format(animal.valorCompra),
                moeda.format(animal.valorVenda), resultado(animal.resultado)
            ]),
            footer: ['Totais', '', '', '', `${demonstrativo.animais.length} registro(s)`, moeda.format(demonstrativo.totalCompras), moeda.format(demonstrativo.totalVendas), moeda.format(demonstrativo.totalResultado)],
            filename: `demonstrativo-vendas-${demonstrativo.dataInicio}-${demonstrativo.dataFim}.pdf`,
            columnWidths: { 0: 30, 1: 20, 2: 29, 3: 29, 4: 25, 5: 45, 6: 45, 7: 50 },
            rightAlignedColumns: [4, 5, 6, 7],
            signedColumns: [7]
        });
    }
    imprimirMovimentacoesFinanceiras() {
        const movimentos = this.lancamentosFinanceiros;
        const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
        const data = (valor) => valor ? new Intl.DateTimeFormat('pt-BR').format(new Date(`${valor}T12:00:00`)) : 'Em aberto';
        const entradas = movimentos.filter(l => l.tipo === 'ENTRADA').reduce((total, l) => total + l.valor, 0);
        const saidas = movimentos.filter(l => l.tipo !== 'ENTRADA').reduce((total, l) => total + l.valor, 0);
        const situacao = this.filtroSituacaoMovimentos === 'A_PAGAR' ? 'A pagar' : this.filtroSituacaoMovimentos === 'PAGOS' ? 'Pagos' : 'Todos';
        const periodo = this.filtroMovimento.dataInicio
            ? `${data(this.filtroMovimento.dataInicio)} a ${data(this.filtroMovimento.dataFim)}`
            : this.filtroMovimento.dataFim ? `Até ${data(this.filtroMovimento.dataFim)}` : 'Todos os vencimentos';
        this.pdfReportService.generateTable({
            title: 'Relatório de Movimentações Financeiras',
            subtitle: 'Listagem financeira filtrada',
            producer: this.sessao?.produtor.nome ?? '—',
            period: periodo,
            metadata: [`Situação: ${situacao}`, `${movimentos.length} registro(s)`],
            metrics: [
                { label: 'Entradas', value: moeda.format(entradas) },
                { label: 'Saídas', value: moeda.format(saidas) },
                { label: 'Saldo', value: moeda.format(entradas - saidas) }
            ],
            columns: ['Descrição', 'Fornecedor / cliente', 'Conta', 'Vencimento', 'Situação', 'Valor'],
            rows: movimentos.map(l => [
                `${l.descricao}\n${l.tipo === 'COMPRA_GADO' ? 'Compra de gado' : l.categoria}`,
                l.fornecedorCliente || '—', l.contaNome, data(l.dataVencimento),
                l.dataEfetivacao ? (l.tipo === 'ENTRADA' ? 'Recebido' : 'Pago') : 'Em aberto',
                `${l.tipo === 'ENTRADA' ? '+' : '-'} ${moeda.format(l.valor)}`
            ]),
            footer: ['Total líquido da listagem', '', '', `${movimentos.length} registro(s)`, '', moeda.format(entradas - saidas)],
            filename: `movimentacoes-financeiras-${this.dataLocalHoje()}.pdf`,
            columnWidths: { 0: 61, 1: 54, 2: 43, 3: 30, 4: 27, 5: 42 },
            rightAlignedColumns: [5],
            signedColumns: [5]
        });
    }
    gerarDemonstrativoVendas() { this.erroDemonstrativo = ''; this.carregandoDemonstrativo = true; this.financeiroService.demonstrativoVendas(this.filtroDemonstrativoInicio, this.filtroDemonstrativoFim).subscribe({ next: d => { this.demonstrativoVendas = d; this.carregandoDemonstrativo = false; }, error: (e) => { this.erroDemonstrativo = this.mensagemApi(e, 'Não foi possível gerar o demonstrativo de vendas.'); this.carregandoDemonstrativo = false; } }); }
    totalCompraAnimaisDre() { return (this.dre?.animaisVendidos ?? []).reduce((t, a) => t + a.valorCompra, 0); }
    totalVendaAnimaisDre() { return (this.dre?.animaisVendidos ?? []).reduce((t, a) => t + a.valorVenda, 0); }
    totalResultadoAnimaisDre() { return (this.dre?.animaisVendidos ?? []).reduce((t, a) => t + a.resultado, 0); }
    carregarRascunhosLote() {
        try {
            this.rascunhosLote = JSON.parse(localStorage.getItem('agrosys-entradas-lote-pendentes') || '[]');
        }
        catch {
            this.rascunhosLote = [];
        }
    }
    salvarRascunhoLote(automatico = false) {
        const dados = this.formularioLote.getRawValue();
        const id = this.rascunhoLoteAtualId ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
        const anterior = this.rascunhosLote.find((item) => item.id === id);
        const rascunho = { id, criadoEm: anterior?.criadoEm ?? new Date().toISOString(), arquivo: this.arquivoNotaFiscal || anterior?.arquivo || 'Preenchimento manual', dados };
        this.rascunhosLote = [rascunho, ...this.rascunhosLote.filter((item) => item.id !== id)];
        this.rascunhoLoteAtualId = id;
        localStorage.setItem('agrosys-entradas-lote-pendentes', JSON.stringify(this.rascunhosLote));
        if (!automatico)
            this.mensagemLote = 'Entrada em lote salva para preenchimento e confirmação posterior.';
    }
    adicionarItemNota() {
        const atual = this.formularioLote.getRawValue();
        this.salvarRascunhoLote(true);
        const prefixoBase = String(atual.prefixoBrinco || 'ITEM').replace(/-ITEM-?\d+$/i, '');
        const quantidadeItens = this.rascunhosLote.filter(r => r.dados['numeroNotaFiscal'] === atual.numeroNotaFiscal && r.dados['fornecedor'] === atual.fornecedor).length;
        this.rascunhoLoteAtualId = null;
        this.formularioLote.patchValue({
            quantidade: null, prefixoBrinco: `${prefixoBase}-ITEM-${quantidadeItens + 1}`, numeroInicial: 1,
            nome: '', raca: '', sexo: 'F', dataNascimento: '', pesoMedio: null,
            // A obrigação financeira pertence à nota inteira e não deve ser criada novamente em cada item.
            financeiroPendente: true, valorCompra: null, dataVencimentoCompra: '', contaPagamentoId: null,
            observacoes: ''
        });
        this.atualizarConfirmacaoFinanceira();
        this.mensagemLote = 'Novo item criado. Informe a quantidade, o sexo, a idade e os demais dados deste item.';
    }
    editarRascunhoLote(id) {
        const rascunho = this.rascunhosLote.find((item) => item.id === id);
        if (!rascunho)
            return;
        this.rascunhoLoteAtualId = id;
        this.arquivoNotaFiscal = rascunho.arquivo;
        const d = rascunho.dados;
        const numero = (chave) => d[chave] === null || d[chave] === '' || d[chave] === undefined ? null : Number(d[chave]);
        const texto = (chave, padrao = '') => typeof d[chave] === 'string' ? d[chave] : padrao;
        this.formularioLote.reset({
            quantidade: numero('quantidade'), prefixoBrinco: texto('prefixoBrinco'), numeroInicial: numero('numeroInicial') ?? 1,
            nome: texto('nome'), especie: texto('especie', 'Bovino'), raca: texto('raca'), sexo: d['sexo'] === 'M' ? 'M' : 'F',
            dataNascimento: texto('dataNascimento'), dataCompra: texto('dataCompra'), financeiroPendente: d['financeiroPendente'] !== false,
            dataVencimentoCompra: texto('dataVencimentoCompra'), contaPagamentoId: numero('contaPagamentoId'), valorCompra: numero('valorCompra'),
            fornecedor: texto('fornecedor'), numeroNotaFiscal: texto('numeroNotaFiscal'), pesoMedio: numero('pesoMedio'),
            status: d['status'] === 'VENDIDO' || d['status'] === 'MORTO' ? d['status'] : 'ATIVO',
            valorVenda: numero('valorVenda'), contaBancariaId: numero('contaBancariaId'), pastoId: numero('pastoId'), observacoes: texto('observacoes')
        });
        this.atualizarConfirmacaoFinanceira();
        this.formularioLote.markAllAsTouched();
        this.mensagemLote = 'Entrada pendente carregada. Complete os campos e clique em “Dar entrada no lote”.';
        document.getElementById('cadastro-lote')?.scrollIntoView({ behavior: 'smooth' });
    }
    excluirRascunhoLote(id, confirmar = true) {
        if (confirmar && !confirm('Excluir esta entrada em lote pendente?'))
            return;
        this.rascunhosLote = this.rascunhosLote.filter((item) => item.id !== id);
        if (this.rascunhoLoteAtualId === id)
            this.rascunhoLoteAtualId = null;
        localStorage.setItem('agrosys-entradas-lote-pendentes', JSON.stringify(this.rascunhosLote));
    }
    salvarLote() {
        this.mensagemLote = '';
        if (this.formularioLote.invalid) {
            this.formularioLote.markAllAsTouched();
            this.salvarRascunhoLote(true);
            const pendentes = [];
            const c = this.formularioLote.controls;
            if (c.quantidade.invalid)
                pendentes.push('Quantidade (1 a 1.000)');
            if (c.prefixoBrinco.invalid)
                pendentes.push('Prefixo dos brincos');
            if (c.numeroInicial.invalid)
                pendentes.push('Número inicial');
            if (c.valorCompra.invalid)
                pendentes.push('Valor total da compra');
            if (c.dataVencimentoCompra.invalid)
                pendentes.push('Data de vencimento');
            if (c.contaPagamentoId.invalid)
                pendentes.push('Conta de pagamento');
            if (c.fornecedor.invalid)
                pendentes.push('Fornecedor');
            if (c.pesoMedio.invalid)
                pendentes.push('Peso médio maior que zero');
            if (c.especie.invalid)
                pendentes.push('Espécie');
            if (c.sexo.invalid)
                pendentes.push('Sexo');
            if (c.areaProprietarioId.invalid)
                pendentes.push('Inscrição do proprietário');
            if (c.pastoId.invalid)
                pendentes.push('Pasto de entrada');
            this.erro = `A entrada foi salva como pendente. Para cadastrar os animais, complete: ${pendentes.join(', ')}.`;
            return;
        }
        if (this.formularioLote.controls.status.value === 'VENDIDO' && (!this.formularioLote.controls.valorVenda.value || !this.formularioLote.controls.contaBancariaId.value)) {
            this.erro = 'Para cadastrar o lote como vendido, informe o valor da venda e a conta bancária de recebimento.';
            return;
        }
        this.erro = '';
        const valor = this.formularioLote.getRawValue();
        this.salvando = true;
        this.service.criarLote({
            quantidade: Number(valor.quantidade), prefixoBrinco: valor.prefixoBrinco?.trim() ?? '',
            numeroInicial: Number(valor.numeroInicial), especie: valor.especie ?? 'Bovino',
            nome: valor.nome?.trim() || null, raca: valor.raca?.trim() || null, sexo: valor.sexo ?? 'F', pesoMedio: Number(valor.pesoMedio),
            dataNascimento: valor.dataNascimento || null, dataCompra: valor.dataCompra || null,
            financeiroPendente: valor.financeiroPendente !== false,
            dataVencimentoCompra: valor.dataVencimentoCompra || null, contaPagamentoId: valor.contaPagamentoId,
            valorCompra: valor.valorCompra, fornecedor: valor.fornecedor?.trim() || null,
            numeroNotaFiscal: valor.numeroNotaFiscal?.trim() || null,
            status: valor.status ?? 'ATIVO', valorVenda: valor.valorVenda, contaBancariaId: valor.contaBancariaId,
            areaId: Number(valor.areaProprietarioId), pastoId: valor.pastoId, observacoes: valor.observacoes?.trim() || null
        }).subscribe({
            next: (resultado) => {
                this.mensagem = `${resultado.quantidade} animais cadastrados com sucesso.`;
                const prefixoAjustado = resultado.prefixoBrinco && resultado.prefixoBrinco !== valor.prefixoBrinco
                    ? ` A letra do brinco foi alterada automaticamente de ${valor.prefixoBrinco} para ${resultado.prefixoBrinco}, pois já existia um brinco igual.`
                    : '';
                this.mensagemLote = `Lote salvo com sucesso: ${resultado.quantidade} animais foram cadastrados.${prefixoAjustado}`;
                this.salvando = false;
                if (this.rascunhoLoteAtualId)
                    this.excluirRascunhoLote(this.rascunhoLoteAtualId, false);
                this.formularioLote.reset({ quantidade: null, prefixoBrinco: '', numeroInicial: 1, nome: '', especie: 'Bovino', raca: '', sexo: 'F', dataNascimento: '', dataCompra: '', financeiroPendente: true, dataVencimentoCompra: '', contaPagamentoId: null, valorCompra: null, fornecedor: '', numeroNotaFiscal: '', pesoMedio: null, status: 'ATIVO', valorVenda: null, contaBancariaId: null, pastoId: null, observacoes: '' });
                this.arquivoNotaFiscal = '';
                this.atualizarConfirmacaoFinanceira();
                this.listar();
                this.listarAreas();
                this.listarPastos();
                this.gerarRelatorios();
                this.carregarFinanceiro();
            },
            error: (e) => { this.erro = this.mensagemApi(e, 'Não foi possível cadastrar o lote.'); this.salvando = false; }
        });
    }
    get total() { return this.consolidado.length ? this.totalConsolidado : this.animais.filter(a => a.status === 'ATIVO').length; }
    get valorUnitarioLote() {
        const total = this.formularioLote.controls.valorCompra.value;
        const quantidade = this.formularioLote.controls.quantidade.value;
        return total && quantidade && quantidade > 0 ? total / quantidade : null;
    }
    get animaisTransferencia() {
        const origem = this.lerLocalTransferencia(this.localOrigemTransferencia);
        return this.animais.filter((animal) => animal.status === 'ATIVO' &&
            (!origem || (animal.pastoId === origem.pastoId && animal.areaId === origem.areaId)))
            .sort((a, b) => a.sexo.localeCompare(b.sexo) || this.ordemFaixaEtaria(a) - this.ordemFaixaEtaria(b) || a.brinco.localeCompare(b.brinco));
    }
    get pastosDestinoTransferencia() {
        return this.pastosDisponiveis.filter((pasto) => this.chaveLocal(pasto) !== this.localOrigemTransferencia);
    }
    chaveLocal(pasto) { return `${pasto.areaId}:${pasto.id}`; }
    lerLocalTransferencia(chave) { const [area, pasto] = chave.split(':').map(Number); return area && pasto ? { areaId: area, pastoId: pasto } : null; }
    ordemFaixaEtaria(animal) { const idade = this.idadeMesesAnimal(animal); return idade === null ? 99 : Math.min(Math.floor(idade / 12), 4); }
    get todosAnimaisTransferenciaSelecionados() {
        return !!this.animaisTransferencia.length && this.animaisTransferencia.every((animal) => !!animal.id && this.animaisSelecionadosTransferencia.has(animal.id));
    }
    alterarPastoOrigemTransferencia() {
        this.animaisSelecionadosTransferencia.clear();
        if (this.localDestinoTransferencia === this.localOrigemTransferencia)
            this.localDestinoTransferencia = '';
    }
    alternarAnimalTransferencia(animalId, selecionado) {
        if (selecionado)
            this.animaisSelecionadosTransferencia.add(animalId);
        else
            this.animaisSelecionadosTransferencia.delete(animalId);
    }
    alternarTodosAnimaisTransferencia(selecionado) {
        for (const animal of this.animaisTransferencia) {
            if (!animal.id)
                continue;
            if (selecionado)
                this.animaisSelecionadosTransferencia.add(animal.id);
            else
                this.animaisSelecionadosTransferencia.delete(animal.id);
        }
    }
    transferirAnimais() {
        const ids = [...this.animaisSelecionadosTransferencia];
        if (!ids.length) {
            this.erro = 'Selecione ao menos um animal para transferir.';
            return;
        }
        const destino = this.lerLocalTransferencia(this.localDestinoTransferencia);
        if (!destino) {
            this.erro = 'Selecione a inscrição e o pasto de destino.';
            return;
        }
        this.erro = '';
        this.mensagem = '';
        this.transferindo = true;
        this.service.transferir(ids, destino.areaId, destino.pastoId).subscribe({
            next: (resultado) => {
                this.mensagem = `${resultado.quantidade} animal(is) transferido(s) com sucesso.`;
                this.animaisSelecionadosTransferencia.clear();
                this.transferindo = false;
                this.listar();
                this.listarAreas();
                this.listarPastos();
                this.gerarRelatorios();
            },
            error: (e) => {
                this.erro = this.mensagemApi(e, 'Não foi possível transferir os animais.');
                this.transferindo = false;
            }
        });
    }
    get animaisSemPasto() { return this.animais.filter((animal) => !animal.pastoId); }
    get animaisRelatorioFiltrados() { return this.animais.filter(a => this.filtroStatusAnimaisRelatorio === 'TODOS' || a.status === this.filtroStatusAnimaisRelatorio); }
    get pesoTotalAnimaisRelatorio() { return this.animaisRelatorioFiltrados.reduce((t, a) => t + Number(a.peso ?? 0), 0); }
    get valorTotalAnimaisRelatorio() { return this.animaisRelatorioFiltrados.reduce((t, a) => t + Number(a.valorCompra ?? 0), 0); }
    get femeas() { return this.consolidado.length ? this.consolidado.reduce((total, item) => total + item.femeas, 0) : this.animais.filter((a) => a.status === 'ATIVO' && a.sexo === 'F').length; }
    get machos() { return this.consolidado.length ? this.consolidado.reduce((total, item) => total + item.machos, 0) : this.animais.filter((a) => a.status === 'ATIVO' && a.sexo === 'M').length; }
    get gruposAnimais() {
        const grupos = new Map();
        for (const animal of this.animais) {
            const prefixo = animal.brinco.match(/^(.*)-\d+$/)?.[1];
            const chave = prefixo ? `lote:${prefixo}|${animal.numeroNotaFiscal ?? ''}|${animal.dataCompra ?? ''}` : `animal:${animal.id}`;
            const existente = grupos.get(chave);
            if (existente)
                existente.animais.push(animal);
            else
                grupos.set(chave, { chave, prefixo: prefixo ?? animal.brinco, animais: [animal], ehLote: false });
        }
        return [...grupos.values()].map((grupo) => ({ ...grupo, ehLote: grupo.animais.length > 1 }));
    }
    alternarLote(chave) {
        if (this.lotesAbertos.has(chave))
            this.lotesAbertos.delete(chave);
        else
            this.lotesAbertos.add(chave);
    }
    valorTotalGrupo(animais) {
        const valores = animais.map((animal) => animal.valorCompra).filter((valor) => valor !== null && valor !== undefined);
        return valores.length ? valores.reduce((total, valor) => total + valor, 0) : null;
    }
    listar() {
        this.carregando = true;
        this.erro = '';
        this.service.listar(this.busca).subscribe({
            next: (animais) => { this.animais = animais; this.carregando = false; },
            error: () => { this.erro = 'Não foi possível carregar os animais. Verifique se a API está ativa.'; this.carregando = false; }
        });
    }
    salvar() {
        this.tentouSalvar = true;
        if (this.formulario.invalid) {
            this.formulario.markAllAsTouched();
            this.erro = `Preencha os campos obrigatórios: ${this.camposObrigatoriosPendentes.join(', ')}.`;
            return;
        }
        if (this.formulario.controls.status.value === 'VENDIDO' && (!this.formulario.controls.valorVenda.value || !this.formulario.controls.contaBancariaId.value)) {
            this.erro = 'Para vender o animal, informe o valor da venda e a conta bancária de recebimento.';
            return;
        }
        this.salvando = true;
        this.erro = '';
        const valor = this.formulario.getRawValue();
        const animal = {
            ...valor,
            nome: valor.nome.trim() || null,
            raca: valor.raca.trim() || null,
            dataNascimento: valor.dataNascimento || null,
            dataCompra: valor.dataCompra || null,
            dataVencimentoCompra: valor.dataVencimentoCompra || null,
            contaPagamentoId: valor.contaPagamentoId,
            valorCompra: valor.valorCompra,
            fornecedor: valor.fornecedor.trim() || null,
            numeroNotaFiscal: valor.numeroNotaFiscal.trim() || null,
            peso: valor.peso,
            observacoes: valor.observacoes.trim() || null
        };
        const requisicao = this.editandoId
            ? this.service.atualizar(this.editandoId, animal)
            : this.service.criar(animal);
        requisicao.subscribe({
            next: () => {
                this.mensagem = this.editandoId ? 'Animal atualizado com sucesso.' : 'Animal cadastrado com sucesso.';
                this.salvando = false;
                this.cancelarEdicao();
                this.listar();
                this.listarAreas();
                this.listarPastos();
                this.gerarRelatorios();
                this.carregarGrafico();
                this.carregarFinanceiro();
                setTimeout(() => this.mensagem = '', 3500);
            },
            error: (e) => {
                this.erro = e.error?.mensagem ?? 'Não foi possível salvar o animal.';
                this.salvando = false;
            }
        });
    }
    alterarOrigemAnimal() {
        const compra = this.formulario.controls.origem.value === 'COMPRA';
        const obrigatorio = compra ? [Validators.required] : [];
        this.formulario.controls.dataCompra.setValidators(obrigatorio);
        this.formulario.controls.valorCompra.setValidators(compra ? [Validators.required, Validators.min(0.01), Validators.max(9999999999.99)] : []);
        this.formulario.controls.fornecedor.setValidators(compra ? [Validators.required, Validators.maxLength(150)] : [Validators.maxLength(150)]);
        this.formulario.controls.dataVencimentoCompra.setValidators(compra && !this.editandoId ? [Validators.required] : []);
        this.formulario.controls.contaPagamentoId.setValidators(compra && !this.editandoId ? [Validators.required] : []);
        if (!compra)
            this.formulario.patchValue({ dataCompra: '', dataVencimentoCompra: '', contaPagamentoId: null, valorCompra: null, fornecedor: '', numeroNotaFiscal: '' }, { emitEvent: false });
        for (const controle of [this.formulario.controls.dataCompra, this.formulario.controls.valorCompra, this.formulario.controls.fornecedor, this.formulario.controls.dataVencimentoCompra, this.formulario.controls.contaPagamentoId])
            controle.updateValueAndValidity({ emitEvent: false });
    }
    editar(animal) {
        this.editandoId = animal.id ?? null;
        this.exibindoFormularioAnimal = true;
        this.formulario.controls.dataVencimentoCompra.clearValidators();
        this.formulario.controls.contaPagamentoId.clearValidators();
        this.formulario.controls.dataVencimentoCompra.updateValueAndValidity();
        this.formulario.controls.contaPagamentoId.updateValueAndValidity();
        this.formulario.setValue({
            brinco: animal.brinco,
            nome: animal.nome ?? '',
            especie: animal.especie,
            raca: animal.raca ?? '',
            sexo: animal.sexo,
            origem: animal.origem ?? 'COMPRA',
            dataNascimento: animal.dataNascimento ?? '',
            dataCompra: animal.dataCompra ?? '',
            dataVencimentoCompra: '',
            contaPagamentoId: null,
            valorCompra: animal.valorCompra ?? null,
            fornecedor: animal.fornecedor ?? '',
            numeroNotaFiscal: animal.numeroNotaFiscal ?? '',
            peso: animal.peso,
            status: animal.status,
            areaId: animal.areaId ?? null,
            pastoId: animal.pastoId ?? null,
            valorVenda: animal.valorVenda ?? null,
            contaBancariaId: animal.contaBancariaId ?? null,
            observacoes: animal.observacoes ?? ''
        });
        this.alterarOrigemAnimal();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    visualizarAnimal(animal) {
        this.animalVisualizadoId = this.animalVisualizadoId === animal.id ? null : (animal.id ?? null);
    }
    cancelarEdicao() {
        this.editandoId = null;
        this.exibindoFormularioAnimal = false;
        this.tentouSalvar = false;
        this.erro = '';
        this.formulario.reset({
            brinco: '', nome: '', especie: 'Bovino', raca: '', sexo: 'F', origem: 'COMPRA',
            dataNascimento: '', dataCompra: '', dataVencimentoCompra: '', contaPagamentoId: null, valorCompra: null, fornecedor: '', numeroNotaFiscal: '',
            peso: null, status: 'ATIVO', observacoes: '',
            areaId: null, pastoId: null, valorVenda: null, contaBancariaId: null
        });
        this.alterarOrigemAnimal();
    }
    novoAnimal() {
        this.cancelarEdicao();
        this.exibindoFormularioAnimal = true;
        setTimeout(() => document.getElementById('cadastro-animais')?.scrollIntoView({ behavior: 'smooth' }));
    }
    excluir(animal) {
        if (!animal.id || !confirm(`Deseja realmente excluir o animal ${animal.nome || animal.brinco}? Esta ação não poderá ser desfeita.`))
            return;
        this.erro = '';
        this.mensagem = '';
        this.service.excluir(animal.id).subscribe({
            next: () => {
                if (this.editandoId === animal.id)
                    this.cancelarEdicao();
                if (this.animalVisualizadoId === animal.id)
                    this.animalVisualizadoId = null;
                this.mensagem = 'Animal excluído com sucesso.';
                this.listar();
                this.listarAreas();
                this.listarPastos();
                this.gerarRelatorios();
                this.carregarGrafico();
                this.carregarFinanceiro();
            },
            error: (e) => this.erro = this.mensagemApi(e, 'Não foi possível excluir o animal.')
        });
    }
    statusLabel(status) {
        return { ATIVO: 'Ativo', VENDIDO: 'Vendido', MORTO: 'Morto' }[status];
    }
    mensagemApi(erro, fallback) {
        const mensagem = erro.error?.mensagem;
        const erros = erro.error?.erros;
        const detalhes = erros ? Object.values(erros).flat().filter(Boolean).join('; ') : '';
        return [mensagem || fallback, detalhes].filter(Boolean).join(' — ');
    }
    get camposObrigatoriosPendentes() {
        const campos = [];
        if (this.formulario.controls.brinco.invalid)
            campos.push('Brinco');
        if (this.formulario.controls.especie.invalid)
            campos.push('Espécie');
        if (this.formulario.controls.sexo.invalid)
            campos.push('Sexo');
        if (this.formulario.controls.status.invalid)
            campos.push('Status');
        if (this.formulario.controls.origem.invalid)
            campos.push('Origem');
        if (this.formulario.controls.valorCompra.invalid)
            campos.push('Valor da compra');
        if (this.formulario.controls.dataVencimentoCompra.invalid)
            campos.push('Data de vencimento');
        if (this.formulario.controls.contaPagamentoId.invalid)
            campos.push('Conta de pagamento');
        if (this.formulario.controls.fornecedor.invalid)
            campos.push('Fornecedor');
        if (this.formulario.controls.pastoId.invalid)
            campos.push('Pasto');
        return campos;
    }
    get idadeMeses() {
        return this.calcularIdadeMeses(this.formulario.controls.dataNascimento.value);
    }
    get idadeMesesLote() {
        return this.calcularIdadeMeses(this.formularioLote.controls.dataNascimento.value);
    }
    get faixaIdade() { return this.faixaIdadeMeses(this.idadeMeses); }
    get faixaIdadeLote() { return this.faixaIdadeMeses(this.idadeMesesLote); }
    idadeMesesAnimal(animal) {
        return this.calcularIdadeMeses(animal.dataNascimento);
    }
    faixaIdadeAnimal(animal) { return this.faixaIdadeMeses(this.idadeMesesAnimal(animal)); }
    faixaIdadeMeses(idade) {
        if (idade === null)
            return '';
        if (idade <= 12)
            return '0 a 12 meses';
        if (idade <= 24)
            return '13 a 24 meses';
        if (idade <= 36)
            return '25 a 36 meses';
        if (idade <= 48)
            return '37 a 48 meses';
        return 'Acima de 48 meses';
    }
    calcularIdadeMeses(dataNascimento) {
        if (!dataNascimento)
            return null;
        const partes = dataNascimento.split('-').map(Number);
        if (partes.length !== 3 || partes.some((parte) => !Number.isFinite(parte)))
            return null;
        const [ano, mes, dia] = partes;
        const hoje = new Date();
        let meses = (hoje.getFullYear() - ano) * 12 + (hoje.getMonth() + 1 - mes);
        if (hoje.getDate() < dia)
            meses--;
        return Math.max(0, meses);
    }
    static ɵfac = function AppComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AppComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AppComponent, selectors: [["app-root"]], hostBindings: function AppComponent_HostBindings(rf, ctx) { if (rf & 1) {
            i0.ɵɵlistener("mousemove", function AppComponent_mousemove_HostBindingHandler($event) { return ctx.controlarSaidaMenus($event); }, i0.ɵɵresolveDocument)("scroll", function AppComponent_scroll_HostBindingHandler() { return ctx.atualizarBarraDre(); }, i0.ɵɵresolveWindow)("resize", function AppComponent_resize_HostBindingHandler() { return ctx.atualizarBarraDre(); }, i0.ɵɵresolveWindow);
        } }, decls: 3, vars: 1, consts: [["dreTableWrap", ""], ["dreFixedScroll", ""], [1, "session-loading"], [1, "login-page"], [1, "login-card"], [1, "login-brand"], [1, "brand-mark"], [1, "alert", "error"], [1, "alert", "success"], [3, "ngSubmit", "formGroup"], ["formControlName", "login", "autocomplete", "username", "autofocus", ""], [1, "password-field"], ["formControlName", "senha", "autocomplete", "current-password", 3, "type"], ["type", "button", 1, "password-toggle", 3, "click"], ["type", "button", 1, "forgot-password", 3, "click", "disabled"], [1, "btn", "primary", 3, "disabled"], [3, "ngModelChange", "ngModel", "ngModelOptions"], [3, "ngValue"], [1, "topbar"], [1, "brand"], ["aria-label", "Navega\u00E7\u00E3o principal", 1, "main-nav"], ["href", "#inicio", 1, "nav-link", 3, "click"], ["name", "menu-principal", 1, "nav-menu"], ["aria-hidden", "true", 1, "chevron"], [1, "nav-submenu"], [1, "submenu-title"], ["href", "#cadastro-animais", 3, "click"], ["aria-hidden", "true", 1, "submenu-icon"], ["href", "#cadastro-lote", 3, "click"], ["href", "#cadastro-pastos", 3, "click"], ["href", "#vendas", 1, "nav-link", 3, "click"], ["href", "#cadastro-localizacoes", 3, "click"], ["href", "#relatorio-pastos", 3, "click"], ["aria-hidden", "true", 1, "submenu-icon", "report-icon"], ["href", "#controle-animais", 3, "click"], ["href", "#estoque-inscricao", 3, "click"], ["href", "#pesagem-animais", 3, "click"], ["href", "#relatorio-animais", 3, "click"], ["href", "#transferencia-pastos", 3, "click"], ["aria-hidden", "true", 1, "submenu-icon", "transfer-icon"], ["href", "#financeiro-contas", 3, "click"], ["href", "#financeiro-lancamentos", 3, "click"], ["href", "#financeiro-investimentos", 3, "click"], ["href", "#financeiro-fluxo", 3, "click"], ["href", "#financeiro-extrato", 3, "click"], ["href", "#financeiro-dre", 3, "click"], ["aria-hidden", "true", 1, "submenu-icon", "dre-icon"], ["href", "#financeiro-demonstrativo-vendas", 3, "click"], ["href", "#financeiro-trava", 3, "click"], ["href", "#agenda", 1, "nav-link", 3, "click"], [1, "reminder-count"], ["name", "menu-principal", 1, "nav-menu", "session-menu"], ["href", "#meu-perfil", 3, "click"], [1, "submenu-icon"], ["href", "#produtor-usuarios"], ["href", "#plataforma-clientes"], ["type", "button", 1, "session-logout", 3, "click"], ["id", "inicio"], [1, "hero", 3, "hidden"], [1, "eyebrow"], [1, "stats"], [1, "dashboard", 3, "hidden"], [1, "dashboard-privacy"], ["type", "button", 3, "click"], ["aria-hidden", "true"], [1, "dashboard-finance"], [1, "dashboard-card", "receivable-card"], [1, "dashboard-card", "payable-card"], [1, "dashboard-card", "balance-card"], [1, "dashboard-card", "consolidated-balance-card"], [1, "dashboard-operation"], [1, "dashboard-card"], [1, "card", "pasture-dashboard"], [1, "list-header"], [1, "table-wrap", "dashboard-stock-table"], [1, "right"], [1, "hero", "page-hero", 3, "hidden"], ["id", "meu-perfil", 1, "producer-users-page", 3, "hidden"], [1, "card", "form-card"], [1, "section-title"], [1, "form-grid"], ["formControlName", "nome"], ["disabled", "", 3, "value"], ["type", "email", "formControlName", "email", "autocomplete", "email"], [1, "actions"], [1, "btn", "primary"], ["type", "password", "formControlName", "senhaAtual", "autocomplete", "current-password"], ["type", "password", "formControlName", "novaSenha", "autocomplete", "new-password"], ["type", "password", "formControlName", "confirmacao", "autocomplete", "new-password"], ["id", "produtor-usuarios", 1, "producer-users-page", 3, "hidden"], ["formControlName", "login", "autocomplete", "off"], ["type", "email", "formControlName", "email", "autocomplete", "off"], ["formControlName", "perfil"], ["value", "USUARIO"], ["value", "ADMIN"], ["type", "password", "formControlName", "senha", "autocomplete", "new-password"], [1, "card", "list-card"], [1, "table-wrap"], ["id", "plataforma-clientes", 1, "producer-users-page", 3, "hidden"], [1, "client-registration", 3, "ngSubmit", "formGroup"], ["formControlName", "tipoPessoa"], ["value", "PF"], ["value", "PJ"], ["formControlName", "cpfCnpj", "maxlength", "18"], ["formControlName", "nomeFantasia"], ["formControlName", "inscricaoEstadual"], ["formControlName", "telefone"], ["formControlName", "whatsapp"], ["type", "email", "formControlName", "email"], ["type", "email", "formControlName", "emailFinanceiro"], ["formControlName", "cep", "maxlength", "9"], ["formControlName", "logradouro"], ["formControlName", "numero"], ["formControlName", "complemento"], ["formControlName", "bairro"], ["formControlName", "cidade"], ["formControlName", "uf", "maxlength", "2"], ["formControlName", "responsavelNome"], ["formControlName", "responsavelCpf"], ["formControlName", "responsavelTelefone"], ["type", "email", "formControlName", "responsavelEmail"], ["formControlName", "plano"], ["type", "number", "min", "0", "step", "0.01", "formControlName", "valorMensal"], ["type", "number", "min", "1", "max", "31", "formControlName", "diaVencimento"], ["formControlName", "formaPagamento"], ["type", "date", "formControlName", "inicioContrato"], ["type", "date", "formControlName", "fimContrato"], [1, "full"], ["rows", "3", "formControlName", "observacoes"], ["formControlName", "adminNome"], ["type", "email", "formControlName", "adminEmail", "autocomplete", "off"], ["role", "presentation", 1, "modal-backdrop"], ["id", "agenda", 1, "agenda-page", 3, "hidden"], [1, "agenda-overview"], [1, "agenda-kicker"], [1, "agenda-metrics"], [1, "agenda-alert"], ["id", "formulario-agenda", 1, "card", "form-card", "agenda-form-card"], [1, "card", "chart-card", 3, "hidden"], [1, "chart-legend"], [1, "acquisition-dot"], [1, "sale-dot"], [1, "bar-chart"], [1, "chart-month"], ["id", "vendas", 1, "sales-page", 3, "hidden"], ["id", "formulario-venda", 1, "card", "form-card"], [1, "invoice-upload"], [1, "btn", "secondary"], ["type", "file", "multiple", "", "accept", "application/pdf,image/jpeg,image/png,image/webp", 3, "change", "disabled"], [1, "form-grid", "sales-grid"], ["formControlName", "numeroNotaFiscal", "maxlength", "60"], ["type", "date", "formControlName", "dataEmissao", 3, "change"], ["formControlName", "compradorNome", "maxlength", "150"], ["formControlName", "compradorDocumento", "maxlength", "30"], ["formControlName", "compradorTelefone", "maxlength", "30"], ["formControlName", "compradorEndereco", "maxlength", "255"], ["type", "number", "min", ".01", "step", ".01", "formControlName", "valorTotal", "required", "", "placeholder", "0,00"], ["class", "field-error", 4, "ngIf"], ["type", "date", "formControlName", "dataPrimeiroVencimento", "required", ""], ["type", "number", "min", "1", "max", "120", "formControlName", "quantidadeParcelas"], ["formControlName", "contaBancariaId"], ["rows", "2", "formControlName", "observacoes"], [1, "sale-animals"], [1, "sale-link-data"], ["formControlName", "areaId", 3, "change"], [1, "quantity-warning"], [1, "animal-check-grid"], [1, "empty"], ["type", "button", 1, "btn", "secondary"], ["type", "button", 1, "btn", "secondary", 3, "disabled"], ["type", "submit", 1, "btn", "primary", 3, "disabled"], [1, "pending-batches", "sale-pending"], [1, "pending-title"], [3, "current-draft"], [1, "pending-empty"], ["id", "transferencia-pastos", 1, "card", "transfer-card", 3, "hidden"], [1, "transfer-filters"], [3, "ngModelChange", "ngModel"], ["value", ""], [3, "value"], [1, "transfer-summary"], [1, "transfer-table"], [1, "check-column"], ["type", "checkbox", "aria-label", "Selecionar todos os animais", 3, "change", "checked"], [3, "selected-row"], [1, "transfer-actions"], ["type", "button", 1, "btn", "primary", 3, "click", "disabled"], ["id", "cadastro-localizacoes", 1, "card", "location-card", 3, "hidden"], [1, "location-forms", "area-registration-form"], ["id", "formulario-area", 3, "ngSubmit", "formGroup"], ["formControlName", "nome", "placeholder", "Ex.: Fazenda Santa Luzia"], ["formControlName", "inscricao", "placeholder", "Ex.: IE 123.456.789"], [1, "inline-actions"], ["type", "submit", 1, "btn", "primary"], [1, "area-summary"], ["id", "cadastro-pastos", 1, "card", "location-card", "pasture-page", 3, "hidden"], ["id", "formulario-pasto", 1, "pasture-form", 3, "formGroup"], [1, "pasture-list"], ["id", "cadastro-lote", 1, "card", "form-card", "batch-card", 3, "hidden"], ["role", "status", 1, "alert", "success", "batch-message"], ["role", "status", 1, "invoice-progress"], [1, "form-grid", "batch-grid"], ["type", "number", "min", "1", "max", "1000", "formControlName", "quantidade", "placeholder", "Ex.: 50"], ["formControlName", "prefixoBrinco", "placeholder", "Ex.: COMPRA-AGO26"], ["type", "number", "min", "1", "formControlName", "numeroInicial"], ["formControlName", "nome", "maxlength", "100", "placeholder", "Nome comum aos animais"], ["type", "number", "min", "0.01", "step", "0.01", "formControlName", "pesoMedio", "placeholder", "Ex.: 285,50"], ["formControlName", "especie"], ["formControlName", "raca"], ["value", "Nelore"], ["value", "Nelorado"], ["value", "Nelorada"], ["value", "Ccruzado"], ["value", "Cruzada"], ["value", "Cruzamento Ind"], ["formControlName", "sexo"], ["value", "F"], ["value", "M"], ["type", "date", "formControlName", "dataNascimento"], ["type", "number", "readonly", "", "aria-readonly", "true", "placeholder", "Calculada automaticamente", 3, "value"], ["type", "text", "readonly", "", "aria-readonly", "true", "placeholder", "Calculada automaticamente", 3, "value"], ["type", "date", "formControlName", "dataCompra"], [1, "full", "finance-pending"], ["type", "checkbox", "formControlName", "financeiroPendente", 3, "change"], ["type", "date", "formControlName", "dataVencimentoCompra"], ["type", "number", "min", "0.01", "max", "9999999999.99", "step", "0.01", "formControlName", "valorCompra", "placeholder", "0,00"], ["formControlName", "contaPagamentoId"], ["formControlName", "fornecedor", "maxlength", "150", "placeholder", "Nome do fornecedor", "required", "", "aria-required", "true"], ["formControlName", "numeroNotaFiscal", "maxlength", "60", "placeholder", "Ex.: 12345"], ["formControlName", "status", "required", "", "aria-required", "true"], ["value", "ATIVO"], ["value", "VENDIDO"], ["value", "MORTO"], ["formControlName", "areaProprietarioId", "required", "", 3, "change"], ["formControlName", "pastoId", "required", "", 3, "disabled"], ["rows", "2", "formControlName", "observacoes", "placeholder", "Outras informa\u00E7\u00F5es sobre o lote"], [1, "batch-preview"], ["type", "button", 1, "btn", "secondary", 3, "click"], [1, "pending-batches"], ["id", "cadastro-animais", 1, "card", "form-card", 3, "hidden"], [1, "maintenance-list", "animal-list-only"], ["id", "controle-animais", 1, "card", "report-card", "stock-control", 3, "hidden"], [1, "list-header", "report-heading"], [1, "report-filters", 3, "ngSubmit"], ["type", "date", "name", "controleInicio", "required", "", 3, "ngModelChange", "ngModel"], ["type", "date", "name", "controleFim", "required", "", 3, "ngModelChange", "ngModel"], [1, "filter-help"], ["id", "estoque-inscricao", 1, "card", "report-card", 3, "hidden"], [1, "report-total"], [1, "registration-stock-grid"], [1, "report-section", "registration-stock-block"], [1, "report-section", "registration-stock-block", "registration-stock-all"], ["id", "pesagem-animais", 3, "hidden", "animais", "areas"], ["id", "relatorio-pastos", 1, "card", "report-card", 3, "hidden"], ["name", "areaRelatorio", 3, "ngModelChange", "ngModel"], ["type", "date", "name", "dataInicio", 3, "ngModelChange", "ngModel"], ["type", "date", "name", "dataFim", 3, "ngModelChange", "ngModel"], [1, "report-section"], [1, "history-toggle"], ["id", "financeiro", 1, "finance-page", 3, "hidden"], ["role", "alert", 1, "alert", "error", "finance-feedback"], ["role", "status", 1, "alert", "success", "finance-feedback"], ["id", "financeiro-contas", 1, "card", "form-card", 3, "hidden"], ["formControlName", "banco"], ["formControlName", "agencia"], ["formControlName", "conta"], ["type", "number", "step", "0.01", "formControlName", "saldoInicial"], [1, "principal-account-option"], ["type", "checkbox", "formControlName", "principal"], [1, "account-cards"], [1, "finance-lancamentos-page", 3, "hidden"], [1, "finance-summary", 3, "hidden"], [1, "finance-forms", 3, "hidden"], ["id", "formulario-lancamento", 1, "card", "form-card"], [1, "form-grid", "finance-grid"], ["formControlName", "tipo", 3, "change"], ["value", "SAIDA"], ["value", "ENTRADA"], ["value", "COMPRA_GADO"], ["formControlName", "categoria"], ["formControlName", "subcategoria", "maxlength", "100", "placeholder", "Ex.: Arrendamento \u2014 Jo\u00E3o"], [1, "new-category"], ["formControlName", "fornecedorCliente"], ["type", "number", "min", ".01", "step", ".01", "formControlName", "valor"], ["type", "date", "formControlName", "dataLancamento"], ["role", "button", "tabindex", "0", "title", "Copiar a data de emiss\u00E3o", 1, "copy-date-title", 3, "click", "keydown.enter", "keydown.space"], ["type", "date", "formControlName", "dataVencimento"], ["role", "button", "tabindex", "0", "title", "Copiar a data de vencimento", 1, "copy-date-title", 3, "click", "keydown.enter", "keydown.space"], ["id", "data-efetivacao-lancamento", "type", "date", "formControlName", "dataEfetivacao"], ["formControlName", "pastoId", 3, "disabled"], [1, "card", "list-card", "finance-investments", 3, "hidden"], [1, "investment-total"], [1, "card", "cash-flow", 3, "hidden"], [1, "cash-period"], ["type", "date", 3, "ngModelChange", "change", "ngModel"], ["type", "date", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "btn", "primary", 3, "click"], [1, "cash-totals"], [1, "daily-cash"], [1, "period-accounts"], [1, "prior-cash-summary"], [1, "finance-in"], [1, "finance-out"], ["type", "button", 1, "btn", "secondary", "prior-cash-button", 3, "click"], [1, "period-accounts", "prior-accounts"], ["id", "financeiro-extrato", 1, "card", "bank-statement", 3, "hidden"], [1, "statement-filters", 3, "ngSubmit"], ["name", "contaExtrato", 3, "ngModelChange", "ngModel"], ["type", "date", "name", "inicioExtrato", 3, "ngModelChange", "ngModel"], ["type", "date", "name", "fimExtrato", 3, "ngModelChange", "ngModel"], ["id", "financeiro-dre", 1, "card", "dre-report", 3, "hidden"], [1, "dre-filters", 3, "ngSubmit"], ["type", "month", "name", "mesDre", 3, "ngModelChange", "ngModel"], ["name", "criterioDataDre", 3, "ngModelChange", "ngModel"], ["value", "LANCAMENTO"], ["value", "VENCIMENTO"], ["value", "PAGAMENTO"], ["type", "button", 1, "btn", "secondary", 3, "click", "disabled"], ["id", "dre-analise", 1, "dre-analysis"], ["id", "financeiro-demonstrativo-vendas", 1, "card", "dre-sales-report", 3, "hidden"], ["type", "button", 1, "btn", "secondary", "no-print"], [1, "dre-filters", "no-print", 3, "ngSubmit"], ["type", "date", "name", "demonstrativoInicio", "required", "", 3, "ngModelChange", "ngModel"], ["type", "date", "name", "demonstrativoFim", "required", "", 3, "ngModelChange", "ngModel"], [1, "alert", "error", "no-print"], ["id", "dre-vendas-relatorio"], ["id", "financeiro-trava", 1, "card", "form-card", "finance-lock", 3, "hidden"], [1, "lock-current"], [3, "ngSubmit"], ["type", "date", "name", "dataTravaFinanceira", "required", "", 3, "ngModelChange", "ngModel"], ["id", "relatorio-animais", 1, "card", "list-card"], ["href", "#produtor-usuarios", 3, "click"], ["href", "#plataforma-clientes", 3, "click"], [1, "age-summary-cell"], ["colspan", "4", 1, "empty"], [1, "checkbox"], ["type", "checkbox", "formControlName", "ativo"], ["type", "password", "formControlName", "novaSenha"], [1, "badge"], [1, "right", "row-actions"], ["colspan", "5", 1, "empty"], ["type", "date", "formControlName", "dataAbertura"], ["role", "presentation", 1, "modal-backdrop", 3, "click"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "usuarios-cliente-titulo", 1, "users-modal", 3, "click"], ["id", "usuarios-cliente-titulo"], ["type", "button", "aria-label", "Fechar", 1, "modal-close", 3, "click"], [1, "modal-loading"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "editar-cliente-titulo", 1, "users-modal", "client-edit-modal", 3, "click"], ["id", "editar-cliente-titulo"], [1, "client-registration", "modal-client-form", 3, "ngSubmit", "formGroup"], ["formControlName", "cpfCnpj"], ["formControlName", "cep"], [1, "agenda-alert-icon"], [1, "section-icon"], ["formControlName", "titulo", "maxlength", "150", "placeholder", "Ex.: Aplicar vacina no lote 03"], ["type", "datetime-local", "formControlName", "dataEvento"], ["formControlName", "prioridade"], ["value", "BAIXA"], ["value", "MEDIA"], ["value", "ALTA"], ["formControlName", "recorrencia"], ["value", "NENHUMA"], ["value", "DIARIA"], ["value", "SEMANAL"], ["value", "MENSAL"], ["value", "ANUAL"], ["formControlName", "antecedenciaMinutos"], ["rows", "3", "formControlName", "descricao", "maxlength", "1000", "placeholder", "Inclua detalhes importantes para executar este procedimento..."], [1, "btn", "agenda-save"], [3, "eventos"], [1, "card", "list-card", "agenda-events-card"], [3, "fechar", "novo", "editar", "alterarStatus", "excluir", "eventos"], [1, "agenda-list-tools"], [1, "events-total"], ["type", "button", 1, "btn", "calendar-open", 3, "click"], ["type", "button", 1, "btn", "agenda-save", 3, "click"], [1, "agenda-list"], [3, "completed-event", "high-priority"], [1, "agenda-empty"], [1, "agenda-date"], [1, "agenda-event-content"], [1, "priority-label"], [1, "agenda-actions"], ["type", "button", 1, "btn", "complete-button", 3, "click"], ["type", "button", 1, "btn", "danger-button", 3, "click"], [1, "bars"], [1, "bar", "acquisition", 3, "title"], [1, "bar", "sale", 3, "title"], [1, "field-error"], ["type", "checkbox", 3, "change", "checked"], [1, "pending-data"], [1, "pending-actions"], ["colspan", "7", 1, "empty"], ["colspan", "6", 1, "empty"], ["type", "button"], ["type", "button", 1, "danger", 3, "click"], ["id", "formulario-pasto", 1, "pasture-form", 3, "ngSubmit", "formGroup"], ["formControlName", "nome", "maxlength", "100", "placeholder", "Ex.: Pasto 01"], ["type", "number", "min", "1", "formControlName", "capacidade", "placeholder", "Ex.: 80"], ["type", "number", "min", "0.0001", "step", "0.0001", "formControlName", "areaHa", "placeholder", "Ex.: 12,5"], [1, "gps-field"], ["type", "url", "formControlName", "linkGps", "placeholder", "Cole o link do Google Maps"], [1, "pasture-areas"], ["formControlName", "areaIds", "multiple", "", "size", "4"], [1, "pasture-notes"], ["rows", "4", "formControlName", "observacoes", "placeholder", "Informa\u00E7\u00F5es adicionais sobre o pasto"], [1, "inline-actions", "pasture-form-actions"], [3, "disabled-row"], ["type", "button", 1, "table-link"], [1, "row-actions"], ["type", "button", 1, "table-link", 3, "click"], ["type", "number", "min", "0.01", "step", "0.01", "formControlName", "valorVenda"], ["role", "alert", 1, "validation-summary"], ["formControlName", "brinco", "placeholder", "Ex.: BR-001", "required", "", "aria-required", "true"], ["formControlName", "nome", "placeholder", "Nome do animal"], ["formControlName", "especie", "required", "", "aria-required", "true"], ["formControlName", "sexo", "required", "", "aria-required", "true"], ["formControlName", "origem", "required", "", 3, "change"], ["value", "COMPRA"], ["value", "NASCIMENTO"], ["value", "DOACAO"], ["type", "number", "min", "0.01", "step", "0.01", "formControlName", "peso", "placeholder", "0,00"], ["formControlName", "areaId", "required", "", 3, "change"], ["formControlName", "observacoes", "rows", "3", "placeholder", "Informa\u00E7\u00F5es adicionais"], ["type", "date", "formControlName", "dataCompra", "required", ""], ["type", "number", "min", "0.01", "max", "9999999999.99", "step", "0.01", "formControlName", "valorCompra", "placeholder", "0,00", "required", "", "aria-required", "true"], ["type", "date", "formControlName", "dataVencimentoCompra", "required", "", "aria-required", "true"], ["formControlName", "contaPagamentoId", "required", "", "aria-required", "true"], [1, "animal-list-tools"], [1, "search", 3, "ngSubmit"], ["name", "buscaCadastro", "placeholder", "Buscar por brinco, nome, fornecedor ou nota fiscal", 3, "ngModelChange", "ngModel", "ngModelOptions"], [1, "batch-row"], ["type", "button", 1, "batch-toggle", 3, "click"], [1, "badge", "ativo"], [1, "animal-details"], ["colspan", "9"], [1, "detail-observation"], ["colspan", "9", 1, "empty"], [1, "stock-opening"], [1, "stock-table"], [1, "stock-detail-action"], [1, "right", "stock-in"], [1, "right", "stock-out"], [1, "stock-age-table"], [1, "registration-stock-header"], ["type", "button", 1, "view-animals", 3, "click"], [1, "area-details"], ["colspan", "5"], [1, "animal-relation-title"], [1, "area-animal-list"], [1, "movement-table"], [1, "principal-account-badge"], ["name", "categoriaParaEditar", 3, "ngModel", "ngModelOptions"], ["name", "novaCategoria", "maxlength", "60", 3, "ngModelChange", "ngModel", "ngModelOptions", "placeholder", "disabled"], [1, "category-edit-actions"], ["name", "categoriaParaEditar", 3, "ngModelChange", "ngModel", "ngModelOptions"], ["formControlName", "descricao"], ["formControlName", "descricao", "list", "descricoes-receita", "placeholder", "Selecione ou digite"], ["id", "descricoes-receita"], ["value", "Venda de animais"], [1, "recurrence-toggle"], ["type", "checkbox", "formControlName", "recorrente"], [1, "movement-advanced-filters"], ["placeholder", "Buscar descri\u00E7\u00E3o", 3, "ngModelChange", "ngModel"], ["placeholder", "Buscar nome", 3, "ngModelChange", "ngModel"], ["value", "TODOS"], ["type", "number", "min", "0", 3, "ngModelChange", "ngModel"], ["role", "group", "aria-label", "Filtrar situa\u00E7\u00E3o dos movimentos", 1, "movement-status-filter"], ["type", "button", 1, "new-launch-button", 3, "click"], ["type", "button", 1, "print-movements-button", 3, "click"], [1, "card", "list-card", "finance-history"], [1, "payment-date"], [1, "movement-list-total"], ["colspan", "3"], ["colspan", "6"], [1, "right", "finance-in"], [1, "right", "finance-out"], [1, "cash-type"], [1, "statement-account"], [1, "statement-table"], [1, "opening-balance"], ["colspan", "4"], [1, "dre-summary"], [1, "dre-body"], [1, "dre-line"], [1, "dre-total"], [1, "dre-result"], [1, "table-wrap", 3, "scroll"], [1, "dre-matrix"], [1, "dre-result-row"], [1, "right", 3, "negative-value"], [1, "dre-accumulated-row"], ["aria-label", "Rolagem horizontal da an\u00E1lise", 1, "dre-fixed-scroll", 3, "scroll"], [1, "dre-group-row"], [1, "dre-category-row"], [1, "dre-detail-row"], [1, "dre-month-value"], ["type", "button", 1, "btn", "secondary", "no-print", 3, "click"], [1, "print-title"], ["colspan", "8", 1, "empty"], ["name", "statusAnimais", 3, "ngModelChange", "ngModel"], ["name", "busca", "placeholder", "Buscar por brinco, nome ou ra\u00E7a", 3, "ngModelChange", "ngModel", "ngModelOptions"], [1, "animal-filter-totals"]], template: function AppComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵconditionalCreate(0, AppComponent_Conditional_0_Template, 2, 0, "div", 2)(1, AppComponent_Conditional_1_Template, 31, 11, "main", 3)(2, AppComponent_Conditional_2_Template, 1480, 276);
        } if (rf & 2) {
            i0.ɵɵconditional(ctx.verificandoSessao ? 0 : !ctx.sessao ? 1 : 2);
        } }, dependencies: [CommonModule, i1.NgIf, FormsModule, i2.ɵNgNoValidate, i2.NgSelectOption, i2.ɵNgSelectMultipleOption, i2.DefaultValueAccessor, i2.NumberValueAccessor, i2.CheckboxControlValueAccessor, i2.SelectControlValueAccessor, i2.SelectMultipleControlValueAccessor, i2.NgControlStatus, i2.NgControlStatusGroup, i2.RequiredValidator, i2.MaxLengthValidator, i2.MinValidator, i2.MaxValidator, i2.NgModel, i2.NgForm, ReactiveFormsModule, i2.FormGroupDirective, i2.FormControlName, MoedaDirective, AnoQuatroDirective, AgendaCalendarioComponent, PesagemAnimaisComponent, i1.DecimalPipe, i1.CurrencyPipe, i1.DatePipe], styles: [".topbar[_ngcontent-%COMP%] { height: 72px; padding: 0 max(24px, calc((100vw - 1180px) / 2)); display: flex; align-items: center; justify-content: space-between; background: #fff; border-bottom: 1px solid #dde3db; }\r\n.brand[_ngcontent-%COMP%] { display: flex; gap: 12px; align-items: center; }.brand-mark[_ngcontent-%COMP%] { width: 40px; height: 40px; display: grid; place-items: center; color: white; background: #235d3c; border-radius: 10px; font: 600 22px Lora, serif; }.brand[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .brand[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { display: block; }.brand[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size: 18px; }.brand[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color: #718077; font-size: 12px; margin-top: 1px; }\r\n.main-nav[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 8px; height: 100%; }.nav-link[_ngcontent-%COMP%], .nav-menu[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] { display: flex; align-items: center; min-height: 40px; padding: 0 14px; border-radius: 8px; color: #34483a; font-size: 14px; font-weight: 600; text-decoration: none; cursor: pointer; }.nav-link[_ngcontent-%COMP%]:hover, .nav-menu[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%]:hover, .nav-menu[open][_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] { color: #235d3c; background: #eef4ef; }.nav-menu[_ngcontent-%COMP%] { position: relative; }.nav-menu[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] { list-style: none; gap: 7px; }.nav-menu[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%]::-webkit-details-marker { display: none; }.chevron[_ngcontent-%COMP%] { font-size: 17px; line-height: 1; transition: transform .18s ease; }.nav-menu[open][_ngcontent-%COMP%]   .chevron[_ngcontent-%COMP%] { transform: rotate(180deg); }.nav-submenu[_ngcontent-%COMP%] { position: absolute; z-index: 10; top: calc(100% + 9px); right: 0; width: 300px; padding: 10px; background: #fff; border: 1px solid #dfe5dd; border-radius: 12px; box-shadow: 0 14px 35px rgba(30,55,39,.14); }.submenu-title[_ngcontent-%COMP%] { display: block; padding: 6px 9px 9px; color: #849087; font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }.nav-submenu[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 11px; padding: 11px; color: #26372c; border-radius: 9px; text-decoration: none; }.nav-submenu[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover { background: #f0f5f1; }.submenu-icon[_ngcontent-%COMP%] { flex: 0 0 34px; height: 34px; display: grid; place-items: center; border-radius: 8px; color: #fff; background: #397553; font: 600 16px Lora, serif; }.nav-submenu[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .nav-submenu[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { display: block; }.nav-submenu[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size: 13px; }.nav-submenu[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { margin-top: 3px; color: #77837a; font-size: 11px; font-weight: 400; }\r\n.report-icon[_ngcontent-%COMP%] { background: #936c2d; }\r\n.transfer-icon[_ngcontent-%COMP%] { background: #39708a; }\r\n.transfer-card[_ngcontent-%COMP%] { margin-bottom: 24px; overflow: hidden; }.transfer-card[_ngcontent-%COMP%]    > .section-title[_ngcontent-%COMP%] { padding: 28px 28px 0; }.transfer-filters[_ngcontent-%COMP%] { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; padding: 22px 28px; }.transfer-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { color: #3d4941; font-size: 12px; font-weight: 600; }.transfer-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] { width: 100%; margin-top: 6px; padding: 11px; border: 1px solid #ccd5ce; border-radius: 8px; background: #fff; }.transfer-summary[_ngcontent-%COMP%] { display: flex; align-items: baseline; gap: 7px; margin: 0 28px 20px; padding: 12px 15px; border-radius: 9px; color: #24563a; background: #e9f1ea; }.transfer-summary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size: 22px; }.transfer-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size: 13px; }.transfer-table[_ngcontent-%COMP%]   .check-column[_ngcontent-%COMP%] { width: 52px; text-align: center; }.transfer-table[_ngcontent-%COMP%]   input[type=\"checkbox\"][_ngcontent-%COMP%] { width: 18px; height: 18px; accent-color: #235d3c; cursor: pointer; }.transfer-table[_ngcontent-%COMP%]   .selected-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] { background: #f0f7f2; }.transfer-actions[_ngcontent-%COMP%] { display: flex; justify-content: space-between; align-items: center; gap: 20px; padding: 20px 28px; border-top: 1px solid #e4e8e3; }.transfer-actions[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { color: #748078; font-size: 12px; }\r\n.report-card[_ngcontent-%COMP%] { margin-bottom: 24px; overflow: hidden; scroll-margin-top: 20px; }.report-heading[_ngcontent-%COMP%] { border-bottom: 0; }.report-filters[_ngcontent-%COMP%] { display: grid; grid-template-columns: 2fr 1fr 1fr auto; align-items: end; gap: 12px; padding: 0 28px 22px; }.report-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { color: #3d4941; font-size: 12px; font-weight: 600; }.report-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .report-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] { width: 100%; margin-top: 6px; padding: 10px 11px; border: 1px solid #ccd5ce; border-radius: 8px; background: #fff; }.report-total[_ngcontent-%COMP%] { display: flex; align-items: baseline; gap: 7px; margin: 0 28px 22px; padding: 15px 18px; border-radius: 10px; color: #24563a; background: #e9f1ea; }.report-total[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { margin-right: auto; font-weight: 600; }.report-total[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size: 25px; }.report-total[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color: #65766a; }.report-section[_ngcontent-%COMP%] { border-top: 1px solid #e4e8e3; }.report-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] { margin: 0; padding: 20px 28px 8px; font-size: 15px; }\r\n.filter-help[_ngcontent-%COMP%] { grid-column: 1/-1; margin: 0; color: #758178; font-size: 12px; }\r\n.movement-table[_ngcontent-%COMP%] { min-width: 960px; }.movement-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .movement-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] { white-space: nowrap; }.movement-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { white-space: nowrap; }\r\n.history-toggle[_ngcontent-%COMP%] { padding: 20px 28px; border-top: 1px solid #e4e8e3; }\r\n.view-animals[_ngcontent-%COMP%] { padding: 7px 11px; border: 1px solid #bfd0c3; border-radius: 7px; color: #285e3e; background: #edf4ef; font-size: 12px; font-weight: 700; cursor: pointer; }.view-animals[_ngcontent-%COMP%]:hover { background: #dfece2; }.area-details[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] { padding: 0 20px 18px; background: #fafcf9; }.area-animal-list[_ngcontent-%COMP%] { display: grid; gap: 7px; padding: 12px; border: 1px solid #dde6df; border-radius: 9px; background: #fff; }.area-animal-list[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { display: grid; grid-template-columns: 2fr 1fr 80px; align-items: center; gap: 14px; padding: 9px 11px; border-bottom: 1px solid #edf0ec; }.area-animal-list[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]:last-child { border-bottom: 0; }.area-animal-list[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .area-animal-list[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { display: block; }.area-animal-list[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color: #7d8980; font-size: 11px; }\r\n.batch-card[_ngcontent-%COMP%] { border-left: 4px solid #936c2d; scroll-margin-top: 20px; }.batch-preview[_ngcontent-%COMP%] { margin-top: 16px; padding: 10px 13px; border-radius: 8px; color: #67502c; background: #f7f0e4; font-size: 12px; }\r\n.batch-message[_ngcontent-%COMP%] { margin: 20px 0 0; border: 1px solid #b9ddc3; font-weight: 600; }\r\n.chart-card[_ngcontent-%COMP%] { padding: 26px 28px; }.chart-card[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] { display:flex;justify-content:space-between; }.chart-legend[_ngcontent-%COMP%] {display:flex;gap:16px;font-size:12px}.chart-legend[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:flex;align-items:center;gap:6px}.chart-legend[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{width:10px;height:10px;border-radius:3px}.acquisition-dot[_ngcontent-%COMP%]{background:#397553}.sale-dot[_ngcontent-%COMP%]{background:#c58a36}.bar-chart[_ngcontent-%COMP%]{height:240px;display:flex;align-items:stretch;gap:10px;margin-top:25px;padding-top:20px;border-bottom:1px solid #ccd5ce}.chart-month[_ngcontent-%COMP%]{flex:1;min-width:42px;display:flex;flex-direction:column;justify-content:flex-end;text-align:center}.bars[_ngcontent-%COMP%]{height:185px;display:flex;align-items:flex-end;justify-content:center;gap:4px}.bar[_ngcontent-%COMP%]{position:relative;width:35%;min-height:0;border-radius:5px 5px 0 0}.bar[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{position:absolute;top:-17px;left:50%;transform:translateX(-50%);font-size:10px}.bar.acquisition[_ngcontent-%COMP%]{background:#397553}.bar.sale[_ngcontent-%COMP%]{background:#c58a36}.chart-month[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{padding:8px 0;color:#718077;font-size:10px}.finance-summary[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:20px}.finance-summary[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{padding:20px;border-radius:13px;color:#fff;background:#285e3e}.finance-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .finance-summary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block}.finance-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:11px;text-transform:uppercase}.finance-summary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin-top:5px;font-size:24px}.finance-forms[_ngcontent-%COMP%]{display:block;width:100%}.finance-forms[_ngcontent-%COMP%]   .form-card[_ngcontent-%COMP%]{width:100%;margin-bottom:20px}.finance-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(3,minmax(0,1fr))}.finance-history[_ngcontent-%COMP%]{margin-top:20px}.finance-in[_ngcontent-%COMP%]{color:#277044;font-weight:700}.finance-out[_ngcontent-%COMP%]{color:#aa4038;font-weight:700}\r\n.page-hero[_ngcontent-%COMP%] { margin-bottom: 24px; }\r\n.cash-flow[_ngcontent-%COMP%]{margin-top:20px;padding:26px 28px;overflow:hidden}.cash-form[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 2fr 1fr 1fr auto;align-items:end;gap:12px;margin-top:20px}.cash-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{font-size:12px;font-weight:600}.cash-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .cash-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{width:100%;margin-top:6px;padding:10px;border:1px solid #ccd5ce;border-radius:8px}.cash-totals[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:22px 0}.cash-totals[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{padding:16px;border-radius:10px;background:#f1f4f0}.cash-totals[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .cash-totals[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block}.cash-totals[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:11px;color:#738078}.cash-totals[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin-top:4px;font-size:20px}.cash-type[_ngcontent-%COMP%]{padding:5px 9px;border-radius:14px;font-size:11px;font-weight:700}.cash-type.receive[_ngcontent-%COMP%]{color:#25633d;background:#dff1e4}.cash-type.pay[_ngcontent-%COMP%]{color:#9b3d35;background:#fae3e1}\r\n.bank-statement[_ngcontent-%COMP%]{overflow:hidden}.statement-filters[_ngcontent-%COMP%]{display:grid;grid-template-columns:2fr 1fr 1fr auto;align-items:end;gap:12px;padding:22px 28px}.statement-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{font-size:12px;font-weight:600}.statement-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .statement-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{width:100%;margin-top:6px;padding:10px;border:1px solid #ccd5ce;border-radius:8px;background:#fff}.statement-account[_ngcontent-%COMP%]{display:grid;grid-template-columns:2fr 1fr 1fr;gap:14px;margin:0 28px 22px;padding:17px 18px;border-radius:10px;background:#edf4ef}.statement-account[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .statement-account[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .statement-account[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:block}.statement-account[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:#6c7b70;font-size:10px;text-transform:uppercase}.statement-account[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin-top:4px;color:#24563a;font-size:18px}.statement-account[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{margin-top:3px;color:#6c7870;font-size:12px}.opening-balance[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{background:#f6f8f5}.statement-table[_ngcontent-%COMP%]   tfoot[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{background:#e9f1ea;border-top:2px solid #bfd0c3}\r\n.maintenance-list[_ngcontent-%COMP%] { margin: 30px -28px -28px; border-top: 1px solid #e4e8e3; overflow: hidden; }.maintenance-list[_ngcontent-%COMP%]   .list-header[_ngcontent-%COMP%] { padding-top: 22px; }.maintenance-list[_ngcontent-%COMP%]   .row-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]    + button[_ngcontent-%COMP%] { margin-left: 8px; }.animal-details[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] { padding: 0 20px 18px; background: #fafcf9; }.animal-details[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(4,1fr); gap: 14px; padding: 14px; border: 1px solid #dde6df; border-radius: 9px; background: #fff; }.animal-details[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .animal-details[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { display: block; }.animal-details[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { margin: 0 0 4px; color: #7d8980; font-size: 10px; text-transform: uppercase; }.detail-observation[_ngcontent-%COMP%] { grid-column: 1/-1; }\n.animal-list-only[_ngcontent-%COMP%] { margin-top: -28px; border-top: 0; }.animal-list-tools[_ngcontent-%COMP%] { display: flex; align-items: center; justify-content: flex-end; gap: 12px; flex: 1; margin-left: 24px; }.animal-list-tools[_ngcontent-%COMP%]   .search[_ngcontent-%COMP%] { flex: 1; max-width: 560px; }.animal-list-tools[_ngcontent-%COMP%]    > .btn[_ngcontent-%COMP%] { white-space: nowrap; }\n.batch-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] { background: #f4f8f5; }.batch-toggle[_ngcontent-%COMP%] { float: left; width: 30px; height: 30px; margin: 0 10px 0 0; border: 1px solid #b8cbbd; border-radius: 50%; background: #fff; color: #28623c; cursor: pointer; font-size: 19px; line-height: 24px; }.batch-toggle[_ngcontent-%COMP%]:hover { background: #e5f1e8; }.batch-animal-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:first-child { padding-left: 60px; }\r\n.pasture-animal-summary[_ngcontent-%COMP%] { display: flex; gap: 12px; margin-bottom: 14px; }.pasture-animal-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { min-width: 100px; padding: 10px 16px; border-radius: 8px; background: #eef5f0; }.pasture-animal-summary[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .pasture-animal-summary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { display: block; }.pasture-animal-summary[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color: #6f7f74; font-size: 11px; text-transform: uppercase; }.pasture-animal-summary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { margin-top: 3px; font-size: 20px; color: #28623c; }\r\n.sex-age-summary[_ngcontent-%COMP%] { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; }.sex-age-summary[_ngcontent-%COMP%]   section[_ngcontent-%COMP%] { padding: 15px; border: 1px solid #dce7df; border-radius: 9px; background: #fff; }.sex-age-summary[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], .animal-relation-title[_ngcontent-%COMP%] { margin: 0 0 12px; color: #34483a; }.sex-age-summary[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]   b[_ngcontent-%COMP%], .animal-relation-title[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] { display: inline-block; margin-left: 6px; padding: 2px 8px; border-radius: 12px; background: #dff1e4; color: #28623c; }.sex-age-summary[_ngcontent-%COMP%]   section[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: 8px; }.sex-age-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { min-width: 120px; padding: 9px 12px; border-radius: 7px; background: #f2f6f3; }.sex-age-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .sex-age-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { display: block; }.sex-age-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color: #718078; font-size: 10px; text-transform: uppercase; }.sex-age-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { margin-top: 3px; font-size: 18px; }.sex-age-summary[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0; color: #7b867e; }.animal-relation-title[_ngcontent-%COMP%] { padding-top: 2px; }\r\n.age-summary-cell[_ngcontent-%COMP%] { min-width: 145px; }.age-summary-cell[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { display: block; margin: 2px 0; color: #65746a; font-size: 11px; white-space: nowrap; }.age-summary-cell[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] { color: #28623c; }\r\n[hidden][_ngcontent-%COMP%] { display: none !important; }\r\nmain[_ngcontent-%COMP%] { max-width: 1180px; margin: 0 auto; padding: 42px 24px 64px; }.hero[_ngcontent-%COMP%] { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 30px; }.eyebrow[_ngcontent-%COMP%] { color: #3d7955!important; letter-spacing: .13em; font-size: 11px!important; font-weight: 700; }.hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font: 600 38px/1.1 Lora, serif; margin: 8px 0; color: #173523; }.hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 0; color: #6c7870; font-size: 15px; }\r\n.stats[_ngcontent-%COMP%] { display: flex; gap: 10px; }.stats[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { background: #e8eee7; border-radius: 12px; padding: 13px 20px; min-width: 92px; }.stats[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .stats[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { display: block; }.stats[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { color: #647168; font-size: 11px; text-transform: uppercase; letter-spacing: .06em; }.stats[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size: 24px; color: #1c4f32; margin-top: 2px; }\r\n.card[_ngcontent-%COMP%] { background: #fff; border: 1px solid #dfe5dd; border-radius: 16px; box-shadow: 0 8px 30px rgba(30,55,39,.05); }.form-card[_ngcontent-%COMP%] { padding: 28px; margin-bottom: 24px; }.section-title[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .list-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { margin: 0; font-size: 20px; }.section-title[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .list-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin: 5px 0 0; color: #7a857d; font-size: 13px; }\r\n.location-card[_ngcontent-%COMP%] { padding: 28px; margin-bottom: 24px; scroll-margin-top: 20px; }.location-forms[_ngcontent-%COMP%] { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; margin-top: 22px; }.location-forms[_ngcontent-%COMP%]   form[_ngcontent-%COMP%] { display: grid; grid-template-columns: 1fr 1fr; align-items: end; gap: 13px; padding: 18px; border-radius: 12px; background: #f7f9f6; }.location-forms[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] { grid-column: 1/-1; margin: 0; font-size: 15px; }.location-forms[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { color: #3d4941; font-size: 12px; font-weight: 600; }.location-forms[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .location-forms[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] { width: 100%; margin-top: 6px; padding: 10px 11px; border: 1px solid #ccd5ce; border-radius: 8px; background: #fff; }.location-forms[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { justify-self: start; }.area-summary[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; margin-top: 18px; }.area-summary[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { padding: 15px; border: 1px solid #e1e6df; border-radius: 10px; }.area-summary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .area-summary[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { display: block; }.area-summary[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { margin: 3px 0 10px; color: #78847b; }.area-summary[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] { display: flex; flex-wrap: wrap; gap: 6px; }.area-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { padding: 5px 8px; border-radius: 14px; color: #285b3d; background: #e7f0e9; font-size: 11px; }.area-summary[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] { color: #8a948d; font-size: 12px; }\r\n.inline-actions[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 8px; }.area-summary[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]   header[_ngcontent-%COMP%] { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }.area-summary[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { border: 0; padding: 4px 7px; color: #2b6845; background: transparent; font-size: 12px; font-weight: 700; cursor: pointer; }.area-summary[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover { text-decoration: underline; }\r\n.area-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { border: 0; padding: 0 2px 0 5px; color: #285b3d; background: transparent; font-size: 10px; font-weight: 700; text-decoration: underline; cursor: pointer; }\r\n.form-grid[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; margin-top: 24px; }.form-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { font-size: 12px; font-weight: 600; color: #3d4941; }.form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .form-grid[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%], .search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { width: 100%; border: 1px solid #ccd5ce; background: #fbfcfa; border-radius: 8px; padding: 10px 12px; margin-top: 7px; outline: none; color: #24342a; }.form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, .form-grid[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, .form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus, .search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus { border-color: #397553; box-shadow: 0 0 0 3px #dcebe1; }.form-grid[_ngcontent-%COMP%]   .full[_ngcontent-%COMP%] { grid-column: 1/-1; }.field-error[_ngcontent-%COMP%] { display: block; color: #b43d35; margin-top: 5px; font-weight: 500; }\r\n.validation-summary[_ngcontent-%COMP%] { display: flex; flex-direction: column; gap: 4px; margin-top: 20px; padding: 13px 15px; border: 1px solid #e2aaa6; border-left: 4px solid #b43d35; border-radius: 8px; background: #fff4f3; color: #812f2a; font-size: 13px; }.invalid-field[_ngcontent-%COMP%] { color: #9b322c!important; }.invalid-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .invalid-field[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] { border-color: #c95048!important; background: #fff8f7!important; }\r\n.actions[_ngcontent-%COMP%] { display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px; }.btn[_ngcontent-%COMP%] { border: 0; border-radius: 8px; padding: 10px 17px; font-weight: 600; cursor: pointer; }.btn[_ngcontent-%COMP%]:disabled { opacity: .6; cursor: wait; }.primary[_ngcontent-%COMP%] { background: #235d3c; color: #fff; }.primary[_ngcontent-%COMP%]:hover { background: #19472e; }.secondary[_ngcontent-%COMP%] { color: #34483a; background: #eef1ed; border: 1px solid #d5dcd5; }\n.gps-field[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;margin-top:6px}.gps-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{flex:1;margin-top:0!important;min-width:0}.gps-field[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%]{flex:0 0 auto;padding:10px 16px}.gps-field[_ngcontent-%COMP%] + .field-error[_ngcontent-%COMP%]{display:block}\n.area-registration-form[_ngcontent-%COMP%]{grid-template-columns:minmax(320px,600px)}.pasture-form[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:end;gap:16px;margin-top:22px;padding:20px;border-radius:12px;background:#f7f9f6}.pasture-form[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], .pasture-form-actions[_ngcontent-%COMP%]{grid-column:1/-1}.pasture-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{color:#3d4941;font-size:12px;font-weight:600}.pasture-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .pasture-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .pasture-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]{width:100%;margin-top:6px;padding:10px 11px;border:1px solid #ccd5ce;border-radius:8px;background:#fff}.pasture-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] > small[_ngcontent-%COMP%]{display:block;margin-top:5px;color:#78847b;font-weight:400}.pasture-areas[_ngcontent-%COMP%], .pasture-notes[_ngcontent-%COMP%]{grid-column:span 2}.pasture-list[_ngcontent-%COMP%]{margin:24px -28px -28px;border-top:1px solid #e4e8e3;overflow:hidden}.disabled-row[_ngcontent-%COMP%]{opacity:.68;background:#f7f7f7}.inativo[_ngcontent-%COMP%]{color:#66717a;background:#e6e9ec}.table-link[_ngcontent-%COMP%]{display:block;margin-top:6px;padding:0;border:0;color:#2b6845;background:transparent;font-size:11px;font-weight:700;text-decoration:underline;cursor:pointer}\n.alert[_ngcontent-%COMP%] { padding: 12px 16px; margin: -10px 0 20px; border-radius: 9px; font-size: 14px; }.success[_ngcontent-%COMP%] { background: #dff2e5; color: #21633a; }.error[_ngcontent-%COMP%] { background: #fae3e1; color: #8c302b; }\r\n.list-card[_ngcontent-%COMP%] { overflow: hidden; }.list-header[_ngcontent-%COMP%] { padding: 24px 28px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e4e8e3; }.search[_ngcontent-%COMP%] { display: flex; gap: 8px; width: min(430px, 50%); }.search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { margin: 0; }.table-wrap[_ngcontent-%COMP%] { overflow-x: auto; }table[_ngcontent-%COMP%] { width: 100%; border-collapse: collapse; font-size: 14px; }th[_ngcontent-%COMP%] { padding: 13px 20px; color: #7a857d; background: #fafbf9; text-align: left; text-transform: uppercase; letter-spacing: .05em; font-size: 10px; }td[_ngcontent-%COMP%] { padding: 17px 20px; border-top: 1px solid #edf0ec; }td[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], td[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { display: block; }td[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { color: #859087; margin-top: 4px; font-size: 12px; }.right[_ngcontent-%COMP%] { text-align: right; }.badge[_ngcontent-%COMP%] { display: inline-block; border-radius: 20px; padding: 5px 10px; font-size: 11px; font-weight: 700; }.ativo[_ngcontent-%COMP%] { background: #dff1e4; color: #28623c; }.vendido[_ngcontent-%COMP%] { background: #f6e9c8; color: #7b5a13; }.morto[_ngcontent-%COMP%] { background: #ececeb; color: #606460; }.row-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { border: 0; background: transparent; color: #2b6845; cursor: pointer; font-weight: 600; padding: 5px; }.row-actions[_ngcontent-%COMP%]   .danger[_ngcontent-%COMP%] { color: #a3443e; margin-left: 8px; }.empty[_ngcontent-%COMP%] { text-align: center; color: #7b867e; padding: 45px; }\n.modal-backdrop[_ngcontent-%COMP%]{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(15,30,45,.58)}.users-modal[_ngcontent-%COMP%]{width:min(820px,100%);max-height:calc(100vh - 48px);overflow:auto;border-radius:14px;background:#fff;box-shadow:0 24px 70px rgba(0,0,0,.28)}.users-modal[_ngcontent-%COMP%] > header[_ngcontent-%COMP%]{display:flex;align-items:flex-start;justify-content:space-between;padding:22px 26px;border-bottom:1px solid #e2eaf2}.users-modal[_ngcontent-%COMP%] > header[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:#6d8092;font-size:11px;font-weight:700;text-transform:uppercase}.users-modal[_ngcontent-%COMP%] > header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:4px 0 0;color:#243b53;font-size:21px}.modal-close[_ngcontent-%COMP%]{width:36px;height:36px;border:0;border-radius:50%;background:#edf3f9;color:#40566c;cursor:pointer;font-size:25px;line-height:32px}.users-modal[_ngcontent-%COMP%]   .alert[_ngcontent-%COMP%]{margin:18px 24px}.users-modal[_ngcontent-%COMP%] > footer[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;padding:18px 24px;border-top:1px solid #e2eaf2}.modal-loading[_ngcontent-%COMP%]{padding:38px 24px;text-align:center;color:#6d8092}\n.client-registration[_ngcontent-%COMP%]   fieldset[_ngcontent-%COMP%]{margin:0 0 20px;padding:18px;border:1px solid #dce6ef;border-radius:10px}.client-registration[_ngcontent-%COMP%]   legend[_ngcontent-%COMP%]{padding:0 8px;color:#244e75;font-size:13px;font-weight:700}.client-registration[_ngcontent-%COMP%]   fieldset[_ngcontent-%COMP%]:last-of-type{margin-bottom:0}.client-edit-modal[_ngcontent-%COMP%]{width:min(1050px,100%)}.modal-client-form[_ngcontent-%COMP%]{padding:22px 26px}.client-registration[_ngcontent-%COMP%]   .full[_ngcontent-%COMP%]{grid-column:1/-1}\n.finance-history[_ngcontent-%COMP%]   .payment-date[_ngcontent-%COMP%] { width: 105px; min-width: 105px; padding-left: 10px; padding-right: 10px; white-space: nowrap; }\n.finance-history[_ngcontent-%COMP%]   .movement-list-total[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{border-top:2px solid #bfd0c3;background:#edf4ef}.finance-history[_ngcontent-%COMP%]   .movement-list-total[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:first-child{color:#285e3e}.finance-history[_ngcontent-%COMP%]   .movement-list-total[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:nth-child(4){color:#68766c;white-space:nowrap}\n@media (max-width: 850px) { .form-grid[_ngcontent-%COMP%] { grid-template-columns: repeat(2,1fr); }.hero[_ngcontent-%COMP%] { align-items: flex-start; gap: 25px; }.stats[_ngcontent-%COMP%] { flex-wrap: wrap; justify-content: flex-end; }.list-header[_ngcontent-%COMP%] { align-items: flex-start; gap: 15px; }.search[_ngcontent-%COMP%] { width: 55%; } }\r\n@media (max-width: 850px) { .location-forms[_ngcontent-%COMP%] { grid-template-columns: 1fr; }.area-summary[_ngcontent-%COMP%] { grid-template-columns: repeat(2,1fr); } }\n@media (max-width:850px){.pasture-form[_ngcontent-%COMP%]{grid-template-columns:1fr 1fr}.pasture-areas[_ngcontent-%COMP%], .pasture-notes[_ngcontent-%COMP%]{grid-column:1/-1}}\n@media (max-width: 850px) { .report-filters[_ngcontent-%COMP%] { grid-template-columns: 1fr 1fr; }.report-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:first-child { grid-column: 1/-1; } }\r\n@media (max-width:850px){.finance-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}.bar-chart[_ngcontent-%COMP%]{overflow-x:auto}.chart-month[_ngcontent-%COMP%]{flex:0 0 52px}}\r\n@media (max-width: 580px) { main[_ngcontent-%COMP%] { padding: 28px 15px 50px; }.hero[_ngcontent-%COMP%] { display: block; }.hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] { font-size: 31px; }.stats[_ngcontent-%COMP%] { justify-content: flex-start; margin-top: 22px; }.stats[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] { flex: 1; min-width: 80px; padding: 11px 13px; }.form-card[_ngcontent-%COMP%] { padding: 21px 17px; }.form-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; }.form-grid[_ngcontent-%COMP%]   .full[_ngcontent-%COMP%] { grid-column: auto; }.list-header[_ngcontent-%COMP%] { display: block; padding: 21px 17px; }.search[_ngcontent-%COMP%] { width: 100%; margin-top: 16px; }th[_ngcontent-%COMP%], td[_ngcontent-%COMP%] { padding: 13px 14px; }.topbar[_ngcontent-%COMP%] { height: auto; min-height: 72px; padding: 10px 16px; }.brand[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] { display: none; }.main-nav[_ngcontent-%COMP%] { gap: 0; }.nav-link[_ngcontent-%COMP%], .nav-menu[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] { padding: 0 9px; }.nav-submenu[_ngcontent-%COMP%] { position: fixed; top: 72px; left: 15px; right: 15px; width: auto; } }\r\n@media (max-width: 580px) { .nav-link[_ngcontent-%COMP%] { display: none; }.nav-link[_ngcontent-%COMP%], .nav-menu[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] { font-size: 12px; padding: 0 7px; }.location-card[_ngcontent-%COMP%] { padding: 21px 17px; }.location-forms[_ngcontent-%COMP%]   form[_ngcontent-%COMP%] { grid-template-columns: 1fr; }.location-forms[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] { grid-column: auto; }.area-summary[_ngcontent-%COMP%] { grid-template-columns: 1fr; } }\n@media(max-width:580px){.pasture-form[_ngcontent-%COMP%]{grid-template-columns:1fr}.pasture-areas[_ngcontent-%COMP%], .pasture-notes[_ngcontent-%COMP%], .pasture-form-actions[_ngcontent-%COMP%]{grid-column:auto}.pasture-list[_ngcontent-%COMP%]{margin:22px -17px -21px}}\n@media (max-width: 580px) { .transfer-filters[_ngcontent-%COMP%] { grid-template-columns: 1fr; padding: 20px 17px; }.transfer-card[_ngcontent-%COMP%]    > .section-title[_ngcontent-%COMP%] { padding: 21px 17px 0; }.transfer-summary[_ngcontent-%COMP%] { margin: 0 17px 18px; }.transfer-actions[_ngcontent-%COMP%] { align-items: stretch; flex-direction: column; padding: 17px; }.transfer-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { width: 100%; } }\r\n@media (max-width: 580px) { .report-filters[_ngcontent-%COMP%] { grid-template-columns: 1fr; padding: 0 17px 20px; }.report-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:first-child { grid-column: auto; }.report-total[_ngcontent-%COMP%] { margin: 0 17px 20px; } }\r\n@media (max-width: 580px) { .maintenance-list[_ngcontent-%COMP%] { margin: 26px -17px -21px; }.animal-details[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] { grid-template-columns: 1fr 1fr; }.detail-observation[_ngcontent-%COMP%] { grid-column: 1/-1; } }\n@media (max-width: 700px) { .animal-list-only[_ngcontent-%COMP%] { margin-top: -21px; }.animal-list-tools[_ngcontent-%COMP%] { align-items: stretch; flex-direction: column; width: 100%; margin: 16px 0 0; }.animal-list-tools[_ngcontent-%COMP%]   .search[_ngcontent-%COMP%] { width: 100%; max-width: none; margin-top: 0; }.animal-list-tools[_ngcontent-%COMP%]    > .btn[_ngcontent-%COMP%] { width: 100%; } }\n@media(max-width:580px){.finance-summary[_ngcontent-%COMP%]{grid-template-columns:1fr}.finance-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.chart-card[_ngcontent-%COMP%]{padding:20px 16px}.chart-card[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%]{display:block}.chart-legend[_ngcontent-%COMP%]{margin-top:12px}}\r\n@media(max-width:850px){.cash-form[_ngcontent-%COMP%]{grid-template-columns:1fr 1fr}.cash-totals[_ngcontent-%COMP%]{grid-template-columns:1fr}}\r\n@media(max-width:850px){.statement-filters[_ngcontent-%COMP%]{grid-template-columns:1fr 1fr}.statement-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:first-child{grid-column:1/-1}.statement-account[_ngcontent-%COMP%]{grid-template-columns:1fr}}\r\n@media(max-width:580px){.statement-filters[_ngcontent-%COMP%]{grid-template-columns:1fr;padding:18px 17px}.statement-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]:first-child{grid-column:auto}.statement-account[_ngcontent-%COMP%]{margin:0 17px 18px}}\r\n@media(max-width:580px){.cash-form[_ngcontent-%COMP%]{grid-template-columns:1fr}.cash-flow[_ngcontent-%COMP%]{padding:21px 17px}}\r\n.cash-period[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr 1fr auto auto;align-items:end;gap:12px;margin-top:22px;padding:15px;border-radius:10px;background:#f5f7f4}.cash-period[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .cash-period[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block}.cash-period[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{margin-top:3px;color:#78847b;font-size:11px}.cash-period[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{font-size:12px;font-weight:600}.cash-period[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{width:100%;margin-top:6px;padding:9px;border:1px solid #ccd5ce;border-radius:8px}\r\n@media(max-width:700px){.cash-period[_ngcontent-%COMP%]{grid-template-columns:1fr}.cash-period[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{margin-bottom:4px}}\r\n.daily-cash[_ngcontent-%COMP%]{margin:0 -28px 22px;border-top:1px solid #e4e8e3;border-bottom:1px solid #e4e8e3}.daily-cash[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;padding:18px 28px 8px;font-size:15px}\r\n.period-accounts[_ngcontent-%COMP%]{margin:0 -28px -26px;border-top:1px solid #e4e8e3}.period-accounts[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;padding:18px 28px 8px;font-size:15px}\r\n@media(max-width:580px){.daily-cash[_ngcontent-%COMP%]{margin-left:-17px;margin-right:-17px}}\r\n.dashboard[_ngcontent-%COMP%]{display:grid;gap:18px;margin-bottom:24px}.dashboard-finance[_ngcontent-%COMP%], .dashboard-operation[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.dashboard-card[_ngcontent-%COMP%]{padding:20px;border:1px solid #dfe5dd;border-radius:13px;background:#fff;box-shadow:0 7px 24px rgba(30,55,39,.05)}.dashboard-card[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dashboard-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dashboard-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block}.dashboard-card[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#66736a;font-size:11px;font-weight:700;text-transform:uppercase}.dashboard-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin-top:7px;color:#234b33;font-size:27px}.dashboard-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{margin-top:4px;color:#7b867e;font-size:11px}.dashboard-finance[_ngcontent-%COMP%]   .dashboard-card[_ngcontent-%COMP%]{color:#fff;border:0}.dashboard-finance[_ngcontent-%COMP%]   .dashboard-card[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dashboard-finance[_ngcontent-%COMP%]   .dashboard-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .dashboard-finance[_ngcontent-%COMP%]   .dashboard-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:inherit}.balance-card[_ngcontent-%COMP%]{background:#285e3e}.payable-card[_ngcontent-%COMP%]{background:#9b4d43}.receivable-card[_ngcontent-%COMP%]{background:#39708a}.pasture-dashboard[_ngcontent-%COMP%]{overflow:hidden}.pasture-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding:22px 28px 28px}.pasture-grid[_ngcontent-%COMP%] > article[_ngcontent-%COMP%]{padding:16px;border:1px solid #dde6df;border-radius:11px;background:#fafcf9}.pasture-grid[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;gap:12px}.pasture-grid[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .pasture-grid[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .pasture-grid[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:block}.pasture-grid[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:#397553;font-size:10px;font-weight:700;text-transform:uppercase}.pasture-grid[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin-top:3px;font-size:16px}.pasture-grid[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{margin-top:2px;color:#79857d;font-size:11px}.pasture-grid[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{display:grid;place-items:center;min-width:43px;height:43px;border-radius:50%;color:#fff;background:#397553;font-size:18px}.pasture-capacity[_ngcontent-%COMP%]{display:flex;justify-content:space-between;margin-top:15px;color:#68756c;font-size:11px}.capacity-bar[_ngcontent-%COMP%]{height:6px;margin-top:7px;overflow:hidden;border-radius:5px;background:#e1e7e1}.capacity-bar[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{display:block;height:100%;border-radius:5px;background:#397553}\r\n@media(max-width:850px){.dashboard-finance[_ngcontent-%COMP%], .dashboard-operation[_ngcontent-%COMP%], .pasture-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}}\r\n@media(max-width:580px){.dashboard-finance[_ngcontent-%COMP%], .dashboard-operation[_ngcontent-%COMP%], .pasture-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.pasture-grid[_ngcontent-%COMP%]{padding:18px 17px}.pasture-dashboard[_ngcontent-%COMP%]   .list-header[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%]{margin-top:14px}}\r\n.dre-icon[_ngcontent-%COMP%]{background:#6f5790}.dre-report[_ngcontent-%COMP%]{overflow:hidden}.dre-filters[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr auto auto;align-items:end;gap:12px;padding:22px 28px}.dre-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{font-size:12px;font-weight:600}.dre-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .dre-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{width:100%;margin-top:6px;padding:10px;border:1px solid #ccd5ce;border-radius:8px;background:#fff}.dre-summary[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding:0 28px 22px}.dre-summary[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{padding:17px;border-radius:10px;background:#edf4ef}.dre-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .dre-summary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block}.dre-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#68766c;font-size:10px;font-weight:700;text-transform:uppercase}.dre-summary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin-top:5px;color:#285e3e;font-size:22px}.dre-body[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid #e4e8e3}.dre-body[_ngcontent-%COMP%] > section[_ngcontent-%COMP%]{padding:22px 28px}.dre-body[_ngcontent-%COMP%] > section[_ngcontent-%COMP%] + section[_ngcontent-%COMP%]{border-left:1px solid #e4e8e3}.dre-body[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0 0 14px;font-size:16px}.dre-line[_ngcontent-%COMP%], .dre-total[_ngcontent-%COMP%], .dre-result[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;gap:15px}.dre-line[_ngcontent-%COMP%]{padding:11px 0;border-bottom:1px solid #edf0ec;font-size:13px}.dre-total[_ngcontent-%COMP%]{margin-top:12px;padding-top:13px;border-top:2px solid #d5ddd6}.dre-result[_ngcontent-%COMP%]{padding:20px 28px;color:#fff;background:#285e3e}.dre-result[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font-size:24px}.negative-result[_ngcontent-%COMP%]{color:#fff!important;background:#9b4d43!important}.negative-result[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .negative-result[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:inherit!important}\n.dre-sales-report[_ngcontent-%COMP%]{padding:22px 28px;border-top:1px solid #e4e8e3}.dre-sales-report[_ngcontent-%COMP%]   .list-header[_ngcontent-%COMP%]{padding:0 0 16px}.dre-sales-report[_ngcontent-%COMP%]   tfoot[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{border-top:2px solid #9ec5fe;background:#e7f1ff}\r\n.movement-status-filter[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;gap:4px;margin:0 0 10px;padding:4px;border:1px solid var(--bs-border);border-radius:10px;background:#f4f7fa}.movement-status-filter[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{display:flex;align-items:center;gap:6px;padding:8px 11px;border:0;border-radius:7px;color:var(--bs-muted);background:transparent;cursor:pointer}.movement-status-filter[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%]{color:#fff;background:var(--bs-primary)}\n.movement-status-filter[_ngcontent-%COMP%]   .new-launch-button[_ngcontent-%COMP%]{margin-right:auto;color:#fff;background:var(--bs-primary);font-weight:600}.movement-status-filter[_ngcontent-%COMP%]   .new-launch-button[_ngcontent-%COMP%]:hover{background:#0b5ed7}\n.movement-status-filter[_ngcontent-%COMP%]   .print-movements-button[_ngcontent-%COMP%]{margin-left:8px;color:#fff;background:#285e3e;font-weight:600}.movement-status-filter[_ngcontent-%COMP%]   .print-movements-button[_ngcontent-%COMP%]:hover{background:#19472e}\n.dashboard-privacy[_ngcontent-%COMP%]{display:flex;justify-content:flex-end}.dashboard-privacy[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{display:flex;align-items:center;gap:7px;padding:8px 12px;border:1px solid var(--bs-border);border-radius:9px;color:var(--bs-primary);background:#fff;font-weight:700;cursor:pointer}.finance-lancamentos-page[_ngcontent-%COMP%]:not([hidden]){display:flex;flex-direction:column}.finance-lancamentos-page[_ngcontent-%COMP%] > .finance-summary[_ngcontent-%COMP%]{order:1}.finance-lancamentos-page[_ngcontent-%COMP%] > .finance-forms[_ngcontent-%COMP%]{order:2}.finance-lancamentos-page[_ngcontent-%COMP%] > .movement-status-filter[_ngcontent-%COMP%], .finance-lancamentos-page[_ngcontent-%COMP%] > .movement-advanced-filters[_ngcontent-%COMP%]{order:3}.finance-lancamentos-page[_ngcontent-%COMP%] > .finance-history[_ngcontent-%COMP%]{order:4}.finance-lancamentos-page[_ngcontent-%COMP%] > .card.list-card[_ngcontent-%COMP%]:not(.finance-history){order:5;margin-top:20px}.movement-advanced-filters[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:10px;padding:14px;border:1px solid var(--bs-border);border-radius:12px;background:#fff}.movement-advanced-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{font-size:11px;font-weight:700;color:var(--bs-muted)}.movement-advanced-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .movement-advanced-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{width:100%;margin-top:5px;padding:8px;border:1px solid var(--bs-border);border-radius:7px}.movement-advanced-filters[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%]{align-self:end}@media(max-width:850px){.movement-advanced-filters[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}}@media(max-width:580px){.movement-advanced-filters[_ngcontent-%COMP%]{grid-template-columns:1fr}}\r\n@media(max-width:700px){.dre-filters[_ngcontent-%COMP%], .dre-summary[_ngcontent-%COMP%], .dre-body[_ngcontent-%COMP%]{grid-template-columns:1fr}.dre-filters[_ngcontent-%COMP%]{padding:18px 17px}.dre-summary[_ngcontent-%COMP%]{padding:0 17px 18px}.dre-body[_ngcontent-%COMP%] > section[_ngcontent-%COMP%]{padding:20px 17px}.dre-body[_ngcontent-%COMP%] > section[_ngcontent-%COMP%] + section[_ngcontent-%COMP%]{border-left:0;border-top:1px solid #e4e8e3}.dre-result[_ngcontent-%COMP%]{padding:18px 17px}}\r\n.open-status[_ngcontent-%COMP%]{display:inline-block;padding:5px 9px;border-radius:14px;color:#8a5a13;background:#f8e9c5;font-size:11px;font-weight:700}\r\n.recurrence-toggle[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;margin-top:12px}.recurrence-toggle[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]{width:17px;height:17px;margin:0;accent-color:#235d3c}\r\n.new-category[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{display:flex;align-items:center;gap:7px;margin-top:6px}.new-category[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{margin-top:0}.new-category[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:0 0 auto;padding:10px 12px}.account-cards[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:24px}.account-cards[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{padding:17px;border:1px solid #dde6df;border-radius:10px;background:#fafcf9}.account-cards[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .account-cards[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .account-cards[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .account-cards[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{display:block}.account-cards[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#397553;font-size:10px;font-weight:700;text-transform:uppercase}.account-cards[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin-top:4px}.account-cards[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{margin-top:3px;color:#78847b}.account-cards[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{margin-top:14px;color:#285e3e;font-size:20px}.sort-button[_ngcontent-%COMP%]{border:0;padding:0;color:inherit;background:transparent;font:inherit;text-transform:inherit;letter-spacing:inherit;cursor:pointer}\n.form-grid[_ngcontent-%COMP%]   .principal-account-option[_ngcontent-%COMP%]{display:flex;align-items:center;align-self:end;gap:10px;min-height:42px;padding:9px 12px;border:1px solid #cbd8e5;border-radius:8px;background:#f8fbff;cursor:pointer}.form-grid[_ngcontent-%COMP%]   .principal-account-option[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{flex:0 0 18px;width:18px;height:18px;margin:0;accent-color:var(--bs-primary)}.principal-account-option[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .principal-account-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .principal-account-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block}.principal-account-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{margin-top:2px;color:var(--bs-muted);font-weight:400}.principal-account-badge[_ngcontent-%COMP%]{display:inline-block;margin-left:7px;padding:3px 7px;border-radius:10px;color:#0f5132;background:#d1e7dd;font-size:9px;font-style:normal;text-transform:uppercase;vertical-align:middle}\n.animal-filter-totals[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:0 28px 20px}.animal-filter-totals[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{padding:14px;border-radius:10px;background:#e7f1ff}.animal-filter-totals[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .animal-filter-totals[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block}.animal-filter-totals[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--bs-muted);font-size:10px;font-weight:700;text-transform:uppercase}.animal-filter-totals[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin-top:4px;color:var(--bs-primary);font-size:19px}.search[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{padding:9px;border:1px solid var(--bs-border);border-radius:8px;background:#fff}@media(max-width:650px){.animal-filter-totals[_ngcontent-%COMP%]{grid-template-columns:1fr;padding:0 17px 17px}}\r\n@media(max-width:700px){.account-cards[_ngcontent-%COMP%]{grid-template-columns:1fr}}\r\n.reminder-count[_ngcontent-%COMP%]{display:grid;place-items:center;min-width:19px;height:19px;margin-left:5px;border-radius:10px;color:#fff;background:#b84b42;font-size:10px}.agenda-page[_ngcontent-%COMP%]{display:grid;gap:20px}.agenda-alert[_ngcontent-%COMP%]{display:grid;gap:5px;padding:15px 18px;border-left:4px solid #b84b42;border-radius:9px;color:#7d312b;background:#fae8e6}.agenda-alert[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:12px}.agenda-list[_ngcontent-%COMP%]{display:grid}.agenda-list[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{display:grid;grid-template-columns:72px 1fr auto;align-items:center;gap:18px;padding:18px 24px;border-top:1px solid #edf0ec}.agenda-list[_ngcontent-%COMP%]   article.high-priority[_ngcontent-%COMP%]{border-left:4px solid #b84b42}.agenda-date[_ngcontent-%COMP%]{text-align:center}.agenda-date[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .agenda-date[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .agenda-date[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block}.agenda-date[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:#285e3e;font-size:27px}.agenda-date[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{text-transform:uppercase}.agenda-list[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:4px 0}.agenda-list[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:3px 0;color:#6f7b73;font-size:13px}.priority-label[_ngcontent-%COMP%]{font-size:9px;font-weight:700;color:#397553}.agenda-actions[_ngcontent-%COMP%]{display:flex;gap:7px}.completed-event[_ngcontent-%COMP%]{opacity:.58}.completed-event[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{text-decoration:line-through}.danger-button[_ngcontent-%COMP%]{color:#9b3d35;background:#fae3e1}@media(max-width:650px){.agenda-list[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{grid-template-columns:55px 1fr}.agenda-actions[_ngcontent-%COMP%]{grid-column:1/-1}.agenda-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%]{flex:1}}\r\n.agenda-page[_ngcontent-%COMP%]{--agenda-blue:#0d6efd;--agenda-dark:#0b3b75;--agenda-soft:#eaf3ff;gap:24px;padding:4px 0 20px}.agenda-overview[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:28px 30px;border-radius:16px;color:#fff;background:linear-gradient(125deg,#0755b8,#1687e8);box-shadow:0 12px 30px rgba(13,110,253,.2)}.agenda-kicker[_ngcontent-%COMP%]{font-size:11px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;opacity:.78}.agenda-overview[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:5px 0 6px;font-size:30px}.agenda-overview[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;opacity:.85}.agenda-metrics[_ngcontent-%COMP%]{display:flex;gap:12px}.agenda-metrics[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{min-width:92px;padding:14px;text-align:center;border:1px solid rgba(255,255,255,.25);border-radius:12px;background:rgba(255,255,255,.12)}.agenda-metrics[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .agenda-metrics[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:block}.agenda-metrics[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font-size:25px}.agenda-metrics[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{margin-top:2px;font-size:10px;text-transform:uppercase}.agenda-alert[_ngcontent-%COMP%]{display:flex;align-items:flex-start;gap:13px;padding:16px 18px;border:1px solid #9ec5fe;border-left:4px solid var(--agenda-blue);border-radius:10px;color:#084298;background:#cfe2ff}.agenda-alert-icon[_ngcontent-%COMP%]{display:grid;place-items:center;flex:0 0 27px;height:27px;border-radius:50%;color:#fff;background:var(--agenda-blue);font-weight:800}.agenda-alert[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .agenda-alert[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:block}.agenda-alert[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{margin-top:4px}.agenda-form-card[_ngcontent-%COMP%], .agenda-events-card[_ngcontent-%COMP%]{border-color:#d8e4f2;box-shadow:0 8px 28px rgba(20,75,130,.08)}.agenda-form-card[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px}.section-icon[_ngcontent-%COMP%]{display:grid;place-items:center;width:40px;height:40px;border-radius:10px;color:#fff;background:var(--agenda-blue);font-size:23px}.agenda-form-card[_ngcontent-%COMP%]   .form-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(3,1fr)}.agenda-form-card[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .agenda-form-card[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .agenda-form-card[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]{border-color:#cbd9e8;background:#fff}.agenda-form-card[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, .agenda-form-card[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, .agenda-form-card[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus{border-color:#86b7fe;box-shadow:0 0 0 3px rgba(13,110,253,.15)}.agenda-save[_ngcontent-%COMP%]{padding:11px 20px;color:#fff;background:var(--agenda-blue);box-shadow:0 4px 12px rgba(13,110,253,.25)}.agenda-save[_ngcontent-%COMP%]:hover{background:#0b5ed7}.events-total[_ngcontent-%COMP%]{padding:6px 11px;border-radius:16px;color:#0d6efd;background:#e7f1ff;font-size:11px;font-weight:700}.agenda-list[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{border-color:#e4ebf3;transition:background .18s,transform .18s}.agenda-list[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]:hover{background:#f8fbff}.agenda-list[_ngcontent-%COMP%]   article.high-priority[_ngcontent-%COMP%]{border-left-color:#dc3545}.agenda-date[_ngcontent-%COMP%]{padding:9px 5px;border-radius:11px;color:var(--agenda-blue);background:var(--agenda-soft)}.agenda-date[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:inherit}.agenda-date[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:10px;font-weight:700}.agenda-event-content[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{color:#173f68}.priority-label[_ngcontent-%COMP%]{display:inline-block;padding:4px 8px;border-radius:12px;color:#9a6700;background:#fff3cd}.priority-high[_ngcontent-%COMP%]{color:#b02a37;background:#f8d7da}.priority-low[_ngcontent-%COMP%]{color:#146c43;background:#d1e7dd}.complete-button[_ngcontent-%COMP%]{color:#0d6efd;border:1px solid #9ec5fe;background:#fff}.complete-button[_ngcontent-%COMP%]:hover{background:#e7f1ff}.danger-button[_ngcontent-%COMP%]{color:#dc3545;border:1px solid #f1aeb5;background:#fff}.danger-button[_ngcontent-%COMP%]:hover{background:#f8d7da}.agenda-empty[_ngcontent-%COMP%]{padding:52px 20px;text-align:center;color:#6c8198}.agenda-empty[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:grid;place-items:center;width:52px;height:52px;margin:0 auto 12px;border-radius:50%;color:#0d6efd;background:#e7f1ff;font-size:23px}.agenda-empty[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{color:#294c70}.agenda-empty[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin-top:5px}.completed-event[_ngcontent-%COMP%]{opacity:.62;background:#f5f7fa}.reminder-count[_ngcontent-%COMP%]{background:#dc3545}@media(max-width:850px){.agenda-form-card[_ngcontent-%COMP%]   .form-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(2,1fr)}}@media(max-width:650px){.agenda-overview[_ngcontent-%COMP%]{align-items:flex-start;flex-direction:column;padding:22px}.agenda-metrics[_ngcontent-%COMP%]{width:100%}.agenda-metrics[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{flex:1}.agenda-form-card[_ngcontent-%COMP%]   .form-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.agenda-overview[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:25px}}\r\n\r\n\n\r\n[_nghost-%COMP%]{--bs-primary:#0d6efd;--bs-primary-dark:#0b5ed7;--bs-primary-soft:#e7f1ff;--bs-navy:#153e68;--bs-border:#d8e2ec;--bs-body:#f4f7fb;--bs-muted:#6c7d90;display:block;min-height:100vh;background:var(--bs-body);color:#24364a}\r\n.session-loading[_ngcontent-%COMP%]{display:grid;min-height:100vh;place-items:center;color:var(--bs-muted)}.login-page[_ngcontent-%COMP%]{display:grid;min-height:100vh;place-items:center;padding:24px}.login-card[_ngcontent-%COMP%]{width:min(420px,100%);padding:34px;border:1px solid var(--bs-border);border-radius:16px;background:#fff;box-shadow:0 18px 50px rgba(25,65,105,.14)}.login-brand[_ngcontent-%COMP%]{display:flex;align-items:center;gap:11px}.login-brand[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .login-brand[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block}.login-card[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:30px 0 5px;color:var(--bs-navy)}.login-card[_ngcontent-%COMP%] > p[_ngcontent-%COMP%]{margin:0 0 22px;color:var(--bs-muted)}.login-card[_ngcontent-%COMP%]   form[_ngcontent-%COMP%]{display:grid;gap:15px}.login-card[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{display:grid;gap:6px;color:#41576d;font-size:12px;font-weight:600}.login-card[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{padding:11px;border:1px solid #cbd8e5;border-radius:8px}.login-card[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin-top:5px;padding:11px}.session-menu[_ngcontent-%COMP%]{margin-left:auto}.session-logout[_ngcontent-%COMP%]{width:100%;padding:12px 16px;border:0;border-top:1px solid #e5ebf1;color:#b02a37;background:#fff;text-align:left;cursor:pointer}.producer-users-page[_ngcontent-%COMP%]{display:grid;gap:20px}\r\n.password-field[_ngcontent-%COMP%]{position:relative;display:block}.password-field[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{box-sizing:border-box;width:100%;padding-right:78px}.login-card[_ngcontent-%COMP%]   .password-toggle[_ngcontent-%COMP%]{position:absolute;right:5px;top:50%;margin:0;padding:6px 8px;transform:translateY(-50%);border:0;background:transparent;color:var(--bs-blue);font-size:12px;cursor:pointer}.login-card[_ngcontent-%COMP%]   .forgot-password[_ngcontent-%COMP%]{justify-self:end;margin:-7px 0 0;padding:0;border:0;background:transparent;color:var(--bs-blue);font-size:12px;cursor:pointer}.login-card[_ngcontent-%COMP%]   .forgot-password[_ngcontent-%COMP%]:disabled{opacity:.6;cursor:wait}\r\n.topbar[_ngcontent-%COMP%]{position:sticky;z-index:20;top:0;height:72px;border-bottom:1px solid #dce5ef;background:rgba(255,255,255,.96);box-shadow:0 3px 14px rgba(25,65,105,.07);backdrop-filter:blur(10px)}\r\n.brand-mark[_ngcontent-%COMP%]{background:linear-gradient(135deg,#0755b8,#1687e8);box-shadow:0 5px 13px rgba(13,110,253,.25)}.brand[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:var(--bs-navy)}.brand[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:var(--bs-muted)}\r\n.nav-link[_ngcontent-%COMP%], .nav-menu[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%]{color:#40566d}.nav-link[_ngcontent-%COMP%]:hover, .nav-menu[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%]:hover, .nav-menu[open][_ngcontent-%COMP%]   summary[_ngcontent-%COMP%]{color:var(--bs-primary);background:var(--bs-primary-soft)}.nav-submenu[_ngcontent-%COMP%]{border-color:#d8e4f0;box-shadow:0 16px 38px rgba(28,67,105,.16)}.nav-submenu[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover{background:#f1f7ff}.submenu-icon[_ngcontent-%COMP%], .report-icon[_ngcontent-%COMP%], .transfer-icon[_ngcontent-%COMP%], .dre-icon[_ngcontent-%COMP%]{background:linear-gradient(135deg,#0d6efd,#1687e8)}\r\nmain[_ngcontent-%COMP%]{max-width:1240px}.hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{color:var(--bs-navy)}.eyebrow[_ngcontent-%COMP%]{color:var(--bs-primary)!important}.hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:var(--bs-muted)}\r\n.card[_ngcontent-%COMP%]{border-color:var(--bs-border);border-radius:14px;box-shadow:0 7px 25px rgba(30,70,110,.07)}.section-title[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .list-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{color:var(--bs-navy)}.section-title[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .list-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:var(--bs-muted)}\r\n.form-card[_ngcontent-%COMP%]{background:#fff}.form-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .report-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .transfer-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .statement-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .dre-filters[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .cash-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .cash-period[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{color:#41576d}.form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .form-grid[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%], .search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .report-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .report-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .transfer-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .statement-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .statement-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .dre-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .dre-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .cash-form[_ngcontent-%COMP%]   input[_ngcontent-%COMP%], .cash-form[_ngcontent-%COMP%]   select[_ngcontent-%COMP%], .cash-period[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{border-color:#cbd8e5;background:#fff;color:#263b50}.form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, .form-grid[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, .form-grid[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus, .search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, .report-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, .report-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, .statement-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, .statement-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus, .dre-filters[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus, .dre-filters[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus{border-color:#86b7fe;box-shadow:0 0 0 3px rgba(13,110,253,.15)}\n.btn[_ngcontent-%COMP%]{border-radius:7px;transition:background .15s,box-shadow .15s,transform .1s}.btn[_ngcontent-%COMP%]:active{transform:translateY(1px)}.primary[_ngcontent-%COMP%]{color:#fff;background:var(--bs-primary);box-shadow:0 3px 9px rgba(13,110,253,.22)}.primary[_ngcontent-%COMP%]:hover{background:var(--bs-primary-dark)}.secondary[_ngcontent-%COMP%]{color:#0d6efd;border-color:#9ec5fe;background:#fff}.secondary[_ngcontent-%COMP%]:hover{background:var(--bs-primary-soft)}\r\n.list-header[_ngcontent-%COMP%]{border-bottom-color:#e2eaf2;background:#fbfdff}th[_ngcontent-%COMP%]{color:#577087;background:#f3f7fb}td[_ngcontent-%COMP%]{border-top-color:#e8eef4}tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover > td[_ngcontent-%COMP%]{background:#f8fbff}.row-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{color:var(--bs-primary)}.view-animals[_ngcontent-%COMP%]{color:#0d6efd;border-color:#9ec5fe;background:#e7f1ff}.view-animals[_ngcontent-%COMP%]:hover{background:#cfe2ff}\r\n.stats[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{background:#e7f1ff}.stats[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#58718b}.stats[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:#0d6efd}.chart-card[_ngcontent-%COMP%]{border-top:3px solid var(--bs-primary)}.bar.acquisition[_ngcontent-%COMP%]{background:#0d6efd}.bar.sale[_ngcontent-%COMP%]{background:#6ea8fe}.acquisition-dot[_ngcontent-%COMP%]{background:#0d6efd}.sale-dot[_ngcontent-%COMP%]{background:#6ea8fe}\r\n.dashboard-finance[_ngcontent-%COMP%]   .balance-card[_ngcontent-%COMP%]{background:linear-gradient(135deg,#0755b8,#0d6efd)}.dashboard-finance[_ngcontent-%COMP%]   .payable-card[_ngcontent-%COMP%]{background:linear-gradient(135deg,#b02a37,#dc3545)}.dashboard-finance[_ngcontent-%COMP%]   .receivable-card[_ngcontent-%COMP%]{background:linear-gradient(135deg,#087990,#0dcaf0)}.dashboard-card[_ngcontent-%COMP%]{border-color:var(--bs-border);box-shadow:0 7px 24px rgba(25,70,110,.07)}.dashboard-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:var(--bs-navy)}.pasture-grid[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:var(--bs-primary)}.pasture-grid[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]   b[_ngcontent-%COMP%], .capacity-bar[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{background:var(--bs-primary)}\r\n.location-forms[_ngcontent-%COMP%]   form[_ngcontent-%COMP%]{background:#f5f9fd}.area-summary[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#0d6efd;background:#e7f1ff}.batch-card[_ngcontent-%COMP%]{border-left-color:var(--bs-primary)}.batch-preview[_ngcontent-%COMP%]{color:#084298;background:#e7f1ff}.transfer-summary[_ngcontent-%COMP%], .report-total[_ngcontent-%COMP%], .statement-account[_ngcontent-%COMP%]{color:#084298;background:#e7f1ff}.transfer-table[_ngcontent-%COMP%]   .selected-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{background:#eaf3ff}\r\n.finance-summary[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{background:linear-gradient(135deg,#0755b8,#1687e8)}.finance-in[_ngcontent-%COMP%]{color:#198754}.finance-out[_ngcontent-%COMP%]{color:#dc3545}.cash-type.receive[_ngcontent-%COMP%]{color:#146c43;background:#d1e7dd}.cash-type.pay[_ngcontent-%COMP%]{color:#b02a37;background:#f8d7da}.opening-balance[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{background:#f0f6fc}.statement-table[_ngcontent-%COMP%]   tfoot[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{border-top-color:#9ec5fe;background:#e7f1ff}.dre-summary[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{background:#e7f1ff}.dre-summary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:#0d6efd}.dre-result[_ngcontent-%COMP%]{background:linear-gradient(135deg,#0755b8,#0d6efd)}\r\n.consolidated-balance-card[_ngcontent-%COMP%]{background:linear-gradient(135deg,#4b2f83,#7652b5)!important;color:#fff}.consolidated-balance-card[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .consolidated-balance-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .consolidated-balance-card[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:#fff!important}\r\n.dashboard-finance[_ngcontent-%COMP%]{grid-template-columns:repeat(4,minmax(0,1fr))}@media(max-width:850px){.dashboard-finance[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:580px){.dashboard-finance[_ngcontent-%COMP%]{grid-template-columns:1fr}}\r\n.report-total[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .transfer-summary[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:#0d6efd}.area-animal-list[_ngcontent-%COMP%]{border-color:#dce6ef}.badge.ativo[_ngcontent-%COMP%], .ativo[_ngcontent-%COMP%]{color:#146c43;background:#d1e7dd}.badge.vendido[_ngcontent-%COMP%], .vendido[_ngcontent-%COMP%]{color:#997404;background:#fff3cd}.badge.morto[_ngcontent-%COMP%], .morto[_ngcontent-%COMP%]{color:#495057;background:#e9ecef}.success[_ngcontent-%COMP%]{color:#0f5132;background:#d1e7dd}.error[_ngcontent-%COMP%]{color:#842029;background:#f8d7da}.open-status[_ngcontent-%COMP%]{color:#997404;background:#fff3cd}\r\n@media(max-width:580px){.topbar[_ngcontent-%COMP%]{position:relative}.card[_ngcontent-%COMP%]{border-radius:11px}}\r\n.sales-page[_ngcontent-%COMP%]{display:grid;gap:20px}.sales-grid[_ngcontent-%COMP%]{grid-template-columns:repeat(4,minmax(0,1fr))}.sale-animals[_ngcontent-%COMP%]{margin-top:22px;padding:20px;border:1px solid var(--bs-border);border-radius:12px;background:#f8fbff}.sale-animals[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;color:var(--bs-navy)}.sale-animals[_ngcontent-%COMP%] > p[_ngcontent-%COMP%]{margin:5px 0 16px;color:var(--bs-muted);font-size:12px}.animal-check-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;max-height:300px;overflow:auto}.animal-check-grid[_ngcontent-%COMP%] > label[_ngcontent-%COMP%]{display:flex;align-items:center;gap:9px;padding:11px;border:1px solid #d8e4f0;border-radius:8px;background:#fff;cursor:pointer}.animal-check-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{width:17px;height:17px;accent-color:var(--bs-primary)}.animal-check-grid[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .animal-check-grid[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .animal-check-grid[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block}.animal-check-grid[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{margin-top:2px;color:var(--bs-muted)}@media(max-width:850px){.sales-grid[_ngcontent-%COMP%]{grid-template-columns:1fr 1fr}.animal-check-grid[_ngcontent-%COMP%]{grid-template-columns:1fr 1fr}}@media(max-width:580px){.sales-grid[_ngcontent-%COMP%], .animal-check-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}\n.invoice-upload[_ngcontent-%COMP%]{display:flex;align-items:center;gap:18px;margin:0 28px 22px;padding:18px;border:1px dashed #86b7fe;border-radius:11px;background:#f5f9ff}.invoice-upload[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{flex:1}.invoice-upload[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], .invoice-upload[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .invoice-upload[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block}.invoice-upload[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{margin-top:4px;color:#60758b;font-size:12px}.invoice-upload[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{margin-top:7px;color:#0d6efd;font-weight:600}.invoice-upload[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{position:relative;white-space:nowrap;cursor:pointer}.invoice-upload[_ngcontent-%COMP%]   input[type=file][_ngcontent-%COMP%]{position:absolute;width:1px;height:1px;overflow:hidden;opacity:0}.invoice-progress[_ngcontent-%COMP%]{color:#0d6efd!important;font-weight:600}.finance-pending[_ngcontent-%COMP%]{padding:13px;border-radius:9px;background:#fff8e7}.finance-pending[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px}.finance-pending[_ngcontent-%COMP%]   input[type=checkbox][_ngcontent-%COMP%]{width:18px;height:18px;margin:0;accent-color:#0d6efd}.disabled[_ngcontent-%COMP%]{cursor:wait!important;opacity:.6}@media(max-width:650px){.invoice-upload[_ngcontent-%COMP%]{align-items:stretch;flex-direction:column;margin:0 17px 20px}.invoice-upload[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{text-align:center}}\r\n.pending-batches[_ngcontent-%COMP%]{margin:26px -28px -26px;border-top:1px solid #dfe8f1;background:#fbfdff}.pending-title[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;padding:20px 28px}.pending-title[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;color:#153e68}.pending-title[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:4px 0 0;color:#6c7d90;font-size:12px}.pending-title[_ngcontent-%COMP%] > strong[_ngcontent-%COMP%]{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;color:#fff;background:#0d6efd}.pending-batches[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{display:grid;grid-template-columns:1.2fr 1fr auto;align-items:center;gap:18px;padding:17px 28px;border-top:1px solid #e6edf4}.pending-batches[_ngcontent-%COMP%]   article.current-draft[_ngcontent-%COMP%]{box-shadow:inset 4px 0 #0d6efd;background:#f1f7ff}.pending-batches[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:first-child   strong[_ngcontent-%COMP%], .pending-batches[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:first-child   span[_ngcontent-%COMP%]{display:block}.pending-batches[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:first-child   span[_ngcontent-%COMP%]{margin-top:4px;color:#718296;font-size:11px}.pending-data[_ngcontent-%COMP%]{display:flex;gap:18px}.pending-data[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .pending-data[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{display:block}.pending-data[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#718296;font-size:10px;text-transform:uppercase}.pending-data[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{margin-top:3px;color:#29445f;font-size:12px;text-transform:none}.pending-actions[_ngcontent-%COMP%]{display:flex;gap:7px}.pending-empty[_ngcontent-%COMP%]{padding:30px;text-align:center;border-top:1px solid #e6edf4;color:#718296}@media(max-width:800px){.pending-batches[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{grid-template-columns:1fr}.pending-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%]{flex:1}}@media(max-width:580px){.pending-batches[_ngcontent-%COMP%]{margin-right:-17px;margin-left:-17px}.pending-title[_ngcontent-%COMP%], .pending-batches[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]{padding-right:17px;padding-left:17px}.pending-data[_ngcontent-%COMP%]{justify-content:space-between}}\r\n.sale-link-data[_ngcontent-%COMP%]{display:grid;grid-template-columns:2fr repeat(3,1fr);gap:12px;align-items:end;margin-bottom:20px}.sale-link-data[_ngcontent-%COMP%] > label[_ngcontent-%COMP%]{color:#41576d;font-size:12px;font-weight:600}.sale-link-data[_ngcontent-%COMP%] > label[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{width:100%;margin-top:7px;padding:10px 12px;border:1px solid #cbd8e5;border-radius:8px;outline:none;background:#fff;color:#263b50}.sale-link-data[_ngcontent-%COMP%] > label[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]:focus{border-color:#86b7fe;box-shadow:0 0 0 3px rgba(13,110,253,.15)}.sale-link-data[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{min-height:43px;padding:9px 12px;border:1px solid #d8e4f0;border-radius:8px;background:#fff}.sale-link-data[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .sale-link-data[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block}.sale-link-data[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:var(--bs-muted)}.sale-link-data[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin-top:3px}.quantity-warning[_ngcontent-%COMP%]{margin:0 0 14px;padding:12px;border:1px solid #f0b8b8;border-radius:8px;background:#fff0f0;color:#9b2c2c}@media(max-width:850px){.sale-link-data[_ngcontent-%COMP%]{grid-template-columns:1fr 1fr}}@media(max-width:580px){.sale-link-data[_ngcontent-%COMP%]{grid-template-columns:1fr}}\n.prior-cash-summary[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;align-items:center;gap:20px;margin-top:22px;padding:14px 0;border-top:1px solid var(--bs-border)}.prior-cash-button[_ngcontent-%COMP%]{display:block;margin-left:auto}.prior-accounts[_ngcontent-%COMP%]{margin-top:18px}.dre-analysis[_ngcontent-%COMP%]{margin:24px 28px;padding-top:22px;border-top:1px solid var(--bs-border)}.dre-analysis[_ngcontent-%COMP%] > h3[_ngcontent-%COMP%]{margin:0;color:var(--bs-navy)}.dre-analysis[_ngcontent-%COMP%] > p[_ngcontent-%COMP%]{color:var(--bs-muted);font-size:12px}@media(max-width:650px){.prior-cash-summary[_ngcontent-%COMP%]{align-items:flex-end;flex-direction:column;gap:6px}}\r\n.sales-page[_ngcontent-%COMP%]   input.ng-invalid.ng-touched[_ngcontent-%COMP%], .sales-page[_ngcontent-%COMP%]   select.ng-invalid.ng-touched[_ngcontent-%COMP%], .sales-page[_ngcontent-%COMP%]   textarea.ng-invalid.ng-touched[_ngcontent-%COMP%]{border-color:#dc3545!important;background:#fff5f5!important;box-shadow:0 0 0 3px rgba(220,53,69,.12)}.sales-page[_ngcontent-%COMP%]   input.ng-invalid.ng-touched[_ngcontent-%COMP%]:focus, .sales-page[_ngcontent-%COMP%]   select.ng-invalid.ng-touched[_ngcontent-%COMP%]:focus{outline-color:#dc3545}.dre-analysis[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]{margin:22px 0 8px;color:var(--bs-navy)}.dre-matrix[_ngcontent-%COMP%]{min-width:900px}.dre-matrix[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]:not(:first-child), .dre-matrix[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:not(:first-child){min-width:155px}.dre-matrix[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block;margin-top:4px;color:var(--bs-muted);white-space:nowrap}.dre-matrix[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block}\r\ninput.ng-invalid.ng-touched[_ngcontent-%COMP%], select.ng-invalid.ng-touched[_ngcontent-%COMP%], textarea.ng-invalid.ng-touched[_ngcontent-%COMP%]{border-color:#dc3545!important;background:#fff5f5!important;box-shadow:0 0 0 3px rgba(220,53,69,.12)}\r\n.stock-opening[_ngcontent-%COMP%]{display:flex;align-items:baseline;justify-content:flex-end;gap:8px;padding:0 28px 20px;color:var(--bs-muted)}.stock-opening[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:var(--bs-primary);font-size:26px}.stock-opening[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{font-size:11px}.stock-table[_ngcontent-%COMP%]   .stock-in[_ngcontent-%COMP%]{color:#198754}.stock-table[_ngcontent-%COMP%]   .stock-out[_ngcontent-%COMP%]{color:#dc3545}.stock-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%]{border-bottom:3px solid var(--bs-primary)}\r\n.stock-detail-action[_ngcontent-%COMP%]{display:flex;justify-content:flex-end;padding:20px 28px}.stock-age-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:nth-child(2), .stock-age-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:nth-child(3){max-width:360px;color:var(--bs-muted);font-size:12px;line-height:1.6}\r\n.registration-stock-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;padding:0 28px 28px}.registration-stock-block[_ngcontent-%COMP%]{overflow:hidden;border:2px solid #cbdbea;border-radius:12px;background:#fff;box-shadow:0 4px 14px rgba(30,70,110,.06)}.registration-stock-header[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 16px;color:#fff;background:#245f91}.registration-stock-header[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{display:block;margin-bottom:1px;color:#cfe4f7;font-size:9px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}.registration-stock-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;padding:0;color:#fff;font-size:18px}.registration-stock-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:1px 0 0;color:#dcecf8;font-size:11px}.registration-stock-header[_ngcontent-%COMP%] > strong[_ngcontent-%COMP%]{display:flex;align-items:baseline;gap:5px;font-size:23px}.registration-stock-header[_ngcontent-%COMP%] > strong[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{font-size:10px;font-weight:600;text-transform:uppercase}.registration-stock-block[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]{font-size:12px}.registration-stock-block[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{padding:8px 11px;font-size:9px}.registration-stock-block[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{padding:8px 11px}.registration-stock-block[_ngcontent-%COMP%]   tfoot[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{border-top:2px solid #cbdbea;background:#eef5fb}.registration-stock-block[_ngcontent-%COMP%]   .table-wrap[_ngcontent-%COMP%]{overflow:visible}\r\n.registration-stock-all[_ngcontent-%COMP%]{grid-column:1/-1;border-color:#86b49a}.registration-stock-all[_ngcontent-%COMP%]   .registration-stock-header[_ngcontent-%COMP%]{background:#286a47}.registration-stock-all[_ngcontent-%COMP%]   tfoot[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{border-top-color:#86b49a;background:#e8f3ec}\r\n.pasture-catalog[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:7px;margin-top:14px}.pasture-catalog[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;padding:6px 8px 6px 11px;border:1px solid #dce6ef;border-radius:20px;background:#fff;font-size:12px}.pasture-catalog[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .area-summary[_ngcontent-%COMP%]   button.danger[_ngcontent-%COMP%]{border:0;background:transparent;color:#b42318;cursor:pointer;font-size:11px;font-weight:700}\r\n@media(max-width:900px){.registration-stock-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}@media(max-width:580px){.registration-stock-grid[_ngcontent-%COMP%]{padding:0 17px 20px}.registration-stock-header[_ngcontent-%COMP%]{padding:11px 13px}.registration-stock-block[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .registration-stock-block[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{padding:7px 9px}}\r\n.dre-analysis[_ngcontent-%COMP%]{min-width:0;max-width:calc(100% - 56px);overflow:visible}.dre-analysis[_ngcontent-%COMP%] > .table-wrap[_ngcontent-%COMP%]{display:block;width:100%;max-width:100%;margin-bottom:26px;overflow-x:auto;overscroll-behavior-x:contain}.dre-analysis[_ngcontent-%COMP%] > .table-wrap[_ngcontent-%COMP%]::-webkit-scrollbar, .dre-fixed-scroll[_ngcontent-%COMP%]::-webkit-scrollbar{height:12px}.dre-analysis[_ngcontent-%COMP%] > .table-wrap[_ngcontent-%COMP%]::-webkit-scrollbar-thumb, .dre-fixed-scroll[_ngcontent-%COMP%]::-webkit-scrollbar-thumb{border-radius:8px;background:#738ca1}.dre-analysis[_ngcontent-%COMP%] > .table-wrap[_ngcontent-%COMP%]::-webkit-scrollbar-track, .dre-fixed-scroll[_ngcontent-%COMP%]::-webkit-scrollbar-track{background:#edf2f7}\r\n.dre-analysis[_ngcontent-%COMP%] > .table-wrap[_ngcontent-%COMP%]   .dre-matrix[_ngcontent-%COMP%]{width:max-content}.dre-fixed-scroll[_ngcontent-%COMP%]{display:none;position:fixed;bottom:0;z-index:1000;height:18px;overflow-x:auto;overflow-y:hidden;border:1px solid #c8d4df;border-bottom:0;border-radius:7px 7px 0 0;background:#edf2f7;box-shadow:0 -3px 10px rgba(17,45,74,.18)}.dre-fixed-scroll.visible[_ngcontent-%COMP%]{display:block}.dre-fixed-scroll[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{height:1px}.investment-total[_ngcontent-%COMP%]{text-align:right}.investment-total[_ngcontent-%COMP%]   small[_ngcontent-%COMP%], .investment-total[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block}.investment-total[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:var(--bs-muted);font-size:11px;text-transform:uppercase}.investment-total[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin-top:4px;color:var(--bs-primary);font-size:22px}.sale-pending[_ngcontent-%COMP%]{margin-top:25px}\r\n.dre-matrix[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]:first-child, .dre-matrix[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:first-child{width:260px;min-width:260px;max-width:260px}\r\n.dre-month-value[_ngcontent-%COMP%]{display:flex;align-items:baseline;justify-content:flex-end;gap:7px;white-space:nowrap}.dre-month-value[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:var(--bs-primary);font-size:10px;font-weight:700}.dre-matrix[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] > small[_ngcontent-%COMP%]{display:block;margin-top:5px;color:var(--bs-muted);font-size:10px}.dre-analysis[_ngcontent-%COMP%]{scroll-margin-top:90px}\r\n.dre-group-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{padding:12px 14px!important;color:var(--bs-navy);background:#e7f1ff!important;text-align:left}.dre-group-row[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font-size:13px;text-transform:uppercase;letter-spacing:.04em}\n.dre-category-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{border-top:2px solid #d7e1ea;background:#f8fafc}.dre-detail-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{padding-top:8px!important;padding-bottom:8px!important;color:var(--bs-muted);font-size:11px;background:#fff}.dre-detail-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:first-child   span[_ngcontent-%COMP%]{display:block;padding-left:18px;position:relative}.dre-detail-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:first-child   span[_ngcontent-%COMP%]::before{content:'\u21B3';position:absolute;left:2px;color:var(--bs-primary)}.dre-detail-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:not(:first-child)   span[_ngcontent-%COMP%]{white-space:nowrap}\n.dre-matrix[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]:not(:first-child){text-align:center!important}\r\n.dre-matrix[_ngcontent-%COMP%]   tfoot[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{padding:12px 14px;border-top:2px solid #b9c9d8;white-space:nowrap}.dre-result-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], .dre-accumulated-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{color:#17324d;background:#eef4f8}.dre-matrix[_ngcontent-%COMP%]   tfoot[_ngcontent-%COMP%]   td.negative-value[_ngcontent-%COMP%]{color:#b42318}.dre-matrix[_ngcontent-%COMP%]   tfoot[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:first-child{position:sticky;left:0;z-index:2}\r\n.finance-lock[_ngcontent-%COMP%]{max-width:760px;margin:0 auto}.lock-current[_ngcontent-%COMP%]{margin:0 28px 22px;padding:18px;border-radius:10px;color:#084298;background:#e7f1ff}.lock-current[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .lock-current[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block}.lock-current[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin-top:5px;font-size:22px}\r\n.new-category[_ngcontent-%COMP%]   .category-edit-actions[_ngcontent-%COMP%]{align-items:center;flex-wrap:wrap;margin-top:5px}.new-category[_ngcontent-%COMP%]   .category-edit-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{border:0;padding:2px;color:#0d6efd;background:transparent;cursor:pointer;font-size:11px;font-weight:600}\n.agenda-list-tools[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px}.agenda-list-tools[_ngcontent-%COMP%]   .agenda-save[_ngcontent-%COMP%]{padding:8px 14px}@media(max-width:650px){.agenda-events-card[_ngcontent-%COMP%]   .list-header[_ngcontent-%COMP%]{align-items:flex-start;flex-direction:column}.agenda-list-tools[_ngcontent-%COMP%]{width:100%;justify-content:space-between}.agenda-list-tools[_ngcontent-%COMP%]   .agenda-save[_ngcontent-%COMP%]{flex:1}}\n.calendar-open[_ngcontent-%COMP%]{padding:8px 14px;color:#0d6efd;border:1px solid #9ec5fe;background:#fff}.calendar-open[_ngcontent-%COMP%]:hover{background:#e7f1ff}\n.copy-date-title[_ngcontent-%COMP%]{display:inline-block;cursor:pointer;text-decoration:underline;text-decoration-style:dotted;text-underline-offset:3px}.copy-date-title[_ngcontent-%COMP%]:hover{color:var(--bs-primary)}.copy-date-title[_ngcontent-%COMP%]:focus-visible{border-radius:3px;outline:2px solid var(--bs-primary);outline-offset:2px}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AppComponent, [{
        type: Component,
        args: [{ selector: 'app-root', standalone: true, imports: [CommonModule, FormsModule, ReactiveFormsModule, MoedaDirective, AnoQuatroDirective, AgendaCalendarioComponent, PesagemAnimaisComponent], template: "@if(verificandoSessao){<div class=\"session-loading\">Carregando AgroSys...</div>}@else if(!sessao){<main class=\"login-page\"><section class=\"login-card\"><div class=\"login-brand\"><span class=\"brand-mark\">A</span><div><strong>AgroSys</strong><small>Gest\u00E3o do rebanho</small></div></div><h1>Entrar no sistema</h1><p>Acesse os dados do seu produtor.</p>@if(erroLogin){<div class=\"alert error\">{{erroLogin}}</div>}@if(mensagemLogin){<div class=\"alert success\">{{mensagemLogin}}</div>}<form [formGroup]=\"formularioLogin\" (ngSubmit)=\"entrar()\"><label>Login<input formControlName=\"login\" autocomplete=\"username\" autofocus></label><label>Senha<span class=\"password-field\"><input [type]=\"senhaVisivel?'text':'password'\" formControlName=\"senha\" autocomplete=\"current-password\"><button type=\"button\" class=\"password-toggle\" (click)=\"senhaVisivel=!senhaVisivel\" [attr.aria-label]=\"senhaVisivel?'Ocultar senha':'Visualizar senha'\">{{senhaVisivel?'Ocultar':'Mostrar'}}</button></span></label>@if(produtoresLogin.length){<label>Cliente<select [(ngModel)]=\"produtorLoginId\" [ngModelOptions]=\"{standalone:true}\">@for(produtor of produtoresLogin;track produtor.id){<option [ngValue]=\"produtor.id\">{{produtor.nome}}</option>}</select></label>}<button class=\"forgot-password\" type=\"button\" (click)=\"solicitarNovaSenha()\" [disabled]=\"recuperandoSenha\">{{recuperandoSenha?'Enviando...':'Esqueci minha senha'}}</button><button class=\"btn primary\" [disabled]=\"entrando\">{{entrando?'Entrando...':'Entrar'}}</button></form></section></main>}@else{\n<header class=\"topbar\">\r\n  <div class=\"brand\"><span class=\"brand-mark\">A</span><div><strong>AgroSys</strong><small>Gest\u00E3o do rebanho</small></div></div>\r\n  <nav class=\"main-nav\" aria-label=\"Navega\u00E7\u00E3o principal\">\r\n    <a class=\"nav-link\" href=\"#inicio\" (click)=\"abrirPagina('inicio')\">In\u00EDcio</a>\r\n    <details class=\"nav-menu\" name=\"menu-principal\">\r\n      <summary>Entrada <span class=\"chevron\" aria-hidden=\"true\">\u2304</span></summary>\r\n      <div class=\"nav-submenu\">\r\n        <span class=\"submenu-title\">Entrada</span>\r\n        <a href=\"#cadastro-animais\" (click)=\"abrirPagina('cadastro-animais')\">\r\n          <span class=\"submenu-icon\" aria-hidden=\"true\">A</span>\r\n          <span><strong>Animais</strong><small>Dados e identifica\u00E7\u00E3o do rebanho</small></span>\r\n        </a>\r\n        <a href=\"#cadastro-lote\" (click)=\"abrirPagina('cadastro-lote')\">\n          <span class=\"submenu-icon\" aria-hidden=\"true\">L</span>\r\n          <span><strong>Aquisi\u00E7\u00E3o em lote</strong><small>Entrada de v\u00E1rios animais pelo peso m\u00E9dio</small></span>\r\n        </a>\n        <a href=\"#cadastro-pastos\" (click)=\"abrirPagina('cadastro-pastos')\"><span class=\"submenu-icon\" aria-hidden=\"true\">P</span><span><strong>Pastos</strong><small>Cadastro e gest\u00E3o dos pastos</small></span></a>\n      </div>\r\n    </details>\r\n    <a class=\"nav-link\" href=\"#vendas\" (click)=\"abrirPagina('vendas')\">Vendas</a>\r\n    <details class=\"nav-menu\" name=\"menu-principal\">\r\n      <summary>Estoque <span class=\"chevron\" aria-hidden=\"true\">\u2304</span></summary>\r\n      <div class=\"nav-submenu\">\r\n        <span class=\"submenu-title\">Estoque</span>\r\n        <a href=\"#cadastro-localizacoes\" (click)=\"abrirPagina('cadastro-localizacoes')\"><span class=\"submenu-icon\" aria-hidden=\"true\">I</span><span><strong>Cadastro de Inscri\u00E7\u00F5es</strong><small>Inscri\u00E7\u00F5es da propriedade</small></span></a>\n        <a href=\"#relatorio-pastos\" (click)=\"abrirPagina('relatorio-pastos')\">\r\n          <span class=\"submenu-icon report-icon\" aria-hidden=\"true\">P</span>\r\n          <span><strong>Estoque de Gado por Pasto</strong><small>Hist\u00F3rico e consolidado por pasto</small></span>\r\n        </a>\r\n        <a href=\"#controle-animais\" (click)=\"abrirPagina('controle-animais'); gerarControleAnimais()\">\r\n          <span class=\"submenu-icon report-icon\" aria-hidden=\"true\">C</span>\r\n          <span><strong>Controle de animais</strong><small>Entradas, sa\u00EDdas e saldo di\u00E1rio</small></span>\r\n        </a>\r\n        <a href=\"#estoque-inscricao\" (click)=\"abrirPagina('estoque-inscricao')\">\n          <span class=\"submenu-icon report-icon\" aria-hidden=\"true\">I</span>\n          <span><strong>Estoque por Inscri\u00E7\u00E3o</strong><small>Machos e f\u00EAmeas por faixa de idade</small></span>\n        </a>\n        <a href=\"#pesagem-animais\" (click)=\"abrirPagina('pesagem-animais')\">\n          <span class=\"submenu-icon report-icon\" aria-hidden=\"true\">P</span>\n          <span><strong>Pesagem de Animais</strong><small>Hist\u00F3rico e evolu\u00E7\u00E3o de peso</small></span>\n        </a>\n        <a href=\"#relatorio-animais\" (click)=\"abrirRelatorioAnimais()\">\r\n          <span class=\"submenu-icon report-icon\" aria-hidden=\"true\">R</span>\r\n          <span><strong>Animais cadastrados</strong><small>Consulta geral do rebanho</small></span>\r\n        </a>\r\n        <a href=\"#transferencia-pastos\" (click)=\"abrirPagina('transferencia-pastos')\"><span class=\"submenu-icon transfer-icon\" aria-hidden=\"true\">T</span><span><strong>Transfer\u00EAncia entre pastos</strong><small>Mova v\u00E1rios animais para um novo pasto</small></span></a>\r\n      </div>\r\n    </details>\r\n    <details class=\"nav-menu\" name=\"menu-principal\"><summary>Financeiro <span class=\"chevron\" aria-hidden=\"true\">\u2304</span></summary><div class=\"nav-submenu\"><span class=\"submenu-title\">Financeiro</span><a href=\"#financeiro-contas\" (click)=\"abrirPagina('financeiro-contas')\"><span class=\"submenu-icon\" aria-hidden=\"true\">B</span><span><strong>Contas banc\u00E1rias</strong><small>Cadastro de bancos e saldos</small></span></a><a href=\"#financeiro-lancamentos\" (click)=\"abrirPagina('financeiro-lancamentos')\"><span class=\"submenu-icon\" aria-hidden=\"true\">L</span><span><strong>Lan\u00E7amentos</strong><small>Receitas e despesas</small></span></a><a href=\"#financeiro-investimentos\" (click)=\"abrirPagina('financeiro-investimentos')\"><span class=\"submenu-icon\" aria-hidden=\"true\">I</span><span><strong>Investimentos por \u00C1rea e Pasto</strong><small>Custos consolidados por localiza\u00E7\u00E3o</small></span></a><a href=\"#financeiro-fluxo\" (click)=\"abrirPagina('financeiro-fluxo')\"><span class=\"submenu-icon report-icon\" aria-hidden=\"true\">F</span><span><strong>Fluxo de caixa</strong><small>A pagar, a receber e saldo di\u00E1rio</small></span></a><a href=\"#financeiro-extrato\" (click)=\"abrirPagina('financeiro-extrato')\"><span class=\"submenu-icon transfer-icon\" aria-hidden=\"true\">E</span><span><strong>Extrato banc\u00E1rio</strong><small>Entradas, sa\u00EDdas e saldo por conta</small></span></a><a href=\"#financeiro-dre\" (click)=\"abrirPagina('financeiro-dre')\"><span class=\"submenu-icon dre-icon\" aria-hidden=\"true\">D</span><span><strong>DRE</strong><small>Receitas, despesas e resultado</small></span></a><a href=\"#financeiro-demonstrativo-vendas\" (click)=\"abrirPagina('financeiro-demonstrativo-vendas'); gerarDemonstrativoVendas()\"><span class=\"submenu-icon report-icon\" aria-hidden=\"true\">V</span><span><strong>Demonstrativo de vendas</strong><small>Resultado por animal vendido</small></span></a><a href=\"#financeiro-trava\" (click)=\"abrirPagina('financeiro-trava')\"><span class=\"submenu-icon\" aria-hidden=\"true\">T</span><span><strong>Trava</strong><small>Bloqueio de per\u00EDodos encerrados</small></span></a></div></details>\n    <a class=\"nav-link\" href=\"#agenda\" (click)=\"abrirPagina('agenda')\">Agenda @if(lembretesAtivos.length){<span class=\"reminder-count\">{{lembretesAtivos.length}}</span>}</a>\r\n    <details class=\"nav-menu session-menu\" name=\"menu-principal\"><summary>{{sessao.usuario.nome}} <span class=\"chevron\" aria-hidden=\"true\">\u2304</span></summary><div class=\"nav-submenu\"><span class=\"submenu-title\">Cliente: {{sessao.produtor.nome}} \u00B7 {{sessao.perfil==='ADMIN'?'Administrador':'Usu\u00E1rio'}}</span><a href=\"#meu-perfil\" (click)=\"abrirPagina('meu-perfil')\"><span class=\"submenu-icon\">P</span><span><strong>Meu perfil</strong><small>Dados pessoais e senha</small></span></a>@if(sessao.perfil==='ADMIN'){<a href=\"#produtor-usuarios\" (click)=\"abrirPagina('produtor-usuarios')\"><span class=\"submenu-icon\">U</span><span><strong>Gerenciar usu\u00E1rios</strong><small>Acessos ao cliente</small></span></a>}@if(sessao.administradorPlataforma){<a href=\"#plataforma-clientes\" (click)=\"abrirPagina('plataforma-clientes')\"><span class=\"submenu-icon\">C</span><span><strong>Gerenciar clientes</strong><small>Administra\u00E7\u00E3o da plataforma</small></span></a>}<button class=\"session-logout\" type=\"button\" (click)=\"sair()\">Sair do sistema</button></div></details>\n  </nav>\r\n</header>\r\n\r\n<main id=\"inicio\">\r\n  <section class=\"hero\" [hidden]=\"paginaAtiva !== 'inicio'\">\r\n    <div><p class=\"eyebrow\">VIS\u00C3O GERAL</p><h1>Dashboard da propriedade</h1><p>Acompanhe o financeiro, as inscri\u00E7\u00F5es, os pastos e o rebanho.</p></div>\r\n    <div class=\"stats\">\r\n      <article><span>F\u00EAmeas</span><strong>{{ femeas }}</strong></article>\r\n      <article><span>Machos</span><strong>{{ machos }}</strong></article>\r\n      <article><span>Total</span><strong>{{ total }}</strong></article>\r\n    </div>\r\n  </section>\r\n  <section class=\"dashboard\" [hidden]=\"paginaAtiva !== 'inicio'\">\r\n    <div class=\"dashboard-privacy\"><button type=\"button\" (click)=\"valoresDashboardVisiveis=!valoresDashboardVisiveis\"><span aria-hidden=\"true\">{{valoresDashboardVisiveis?'\u25C9':'\u25C9\u0338'}}</span> {{valoresDashboardVisiveis?'Ocultar valores':'Exibir valores'}}</button></div>\r\n    <div class=\"dashboard-finance\">\r\n      <article class=\"dashboard-card receivable-card\"><span>Valores a receber</span><strong>{{valoresDashboardVisiveis?(totalPendenteReceber|currency:'BRL'):'\u2022\u2022\u2022\u2022\u2022\u2022'}}</strong><small>Receitas ainda n\u00E3o recebidas</small></article>\r\n      <article class=\"dashboard-card payable-card\"><span>Valores a pagar</span><strong>{{valoresDashboardVisiveis?(totalPendentePagar|currency:'BRL'):'\u2022\u2022\u2022\u2022\u2022\u2022'}}</strong><small>Obriga\u00E7\u00F5es ainda n\u00E3o pagas</small></article>\r\n      <article class=\"dashboard-card balance-card\"><span>Saldo em contas</span><strong>{{valoresDashboardVisiveis?(saldoTotal|currency:'BRL'):'\u2022\u2022\u2022\u2022\u2022\u2022'}}</strong><small>{{contasBancarias.length}} conta(s) banc\u00E1ria(s)</small></article>\r\n      <article class=\"dashboard-card consolidated-balance-card\"><span>Saldo total consolidado</span><strong>{{valoresDashboardVisiveis?(saldoTotalConsolidado|currency:'BRL'):'\u2022\u2022\u2022\u2022\u2022\u2022'}}</strong><small>Banco + a receber \u2212 a pagar</small></article>\r\n    </div>\r\n    <div class=\"dashboard-operation\">\r\n      <article class=\"dashboard-card\"><span>Inscri\u00E7\u00F5es</span><strong>{{areas.length}}</strong><small>\u00E1rea(s) cadastrada(s)</small></article>\r\n      <article class=\"dashboard-card\"><span>Pastos</span><strong>{{totalPastos}}</strong><small>pasto(s) cadastrado(s)</small></article>\r\n      <article class=\"dashboard-card\"><span>Animais</span><strong>{{total}}</strong><small>animal(is) no cadastro</small></article>\r\n    </div>\r\n    <section class=\"card pasture-dashboard\">\r\n      <div class=\"list-header\"><div><h2>Estoque de Gado por Pasto</h2><p>Consolidado geral por pasto.</p></div></div>\r\n      <div class=\"table-wrap dashboard-stock-table\"><table><thead><tr><th>Pasto</th><th>F\u00EAmeas por idade</th><th>Machos por idade</th><th class=\"right\">Total</th></tr></thead><tbody>@for(pasto of consolidadoPorPasto;track pasto.pastoId){<tr><td><strong>{{pasto.pastoNome}}</strong></td><td class=\"age-summary-cell\">@for(item of resumoIdadePastoTabela(pasto.pastoId, 'F');track item.faixa){<span>{{item.faixa}}: <b>{{item.total}}</b></span>}@empty{<span>\u2014</span>}</td><td class=\"age-summary-cell\">@for(item of resumoIdadePastoTabela(pasto.pastoId, 'M');track item.faixa){<span>{{item.faixa}}: <b>{{item.total}}</b></span>}@empty{<span>\u2014</span>}</td><td class=\"right\"><strong>{{pasto.total}}</strong></td></tr>}@empty{<tr><td colspan=\"4\" class=\"empty\">Nenhum animal vinculado a pasto.</td></tr>}</tbody></table></div>\r\n    </section>\r\n  </section>\r\n  <section class=\"hero page-hero\" [hidden]=\"paginaAtiva === 'inicio'\">\r\n    <div><p class=\"eyebrow\">AGROSYS</p><h1>{{ tituloPagina }}</h1><p>{{ subtituloPagina }}</p></div>\r\n  </section>\r\n  <section class=\"producer-users-page\" id=\"meu-perfil\" [hidden]=\"paginaAtiva !== 'meu-perfil'\">\n    @if(erroPerfil){<div class=\"alert error\">{{erroPerfil}}</div>}@if(mensagemPerfil){<div class=\"alert success\">{{mensagemPerfil}}</div>}\n    <section class=\"card form-card\"><div class=\"section-title\"><div><h2>Dados pessoais</h2><p>Estes dados identificam voc\u00EA em todos os clientes aos quais possui acesso.</p></div></div><form [formGroup]=\"formularioPerfil\" (ngSubmit)=\"salvarPerfil()\"><div class=\"form-grid\"><label>Nome *<input formControlName=\"nome\"></label><label>Login<input [value]=\"perfilUsuario?.login||sessao.usuario.login\" disabled><small>O login n\u00E3o pode ser alterado.</small></label><label>E-mail *<input type=\"email\" formControlName=\"email\" autocomplete=\"email\"></label></div><div class=\"actions\"><button class=\"btn primary\">Salvar perfil</button></div></form></section>\n    <section class=\"card form-card\"><div class=\"section-title\"><div><h2>Alterar senha</h2><p>Confirme a senha atual antes de definir uma nova.</p></div></div><form [formGroup]=\"formularioSenha\" (ngSubmit)=\"alterarMinhaSenha()\"><div class=\"form-grid\"><label>Senha atual *<input type=\"password\" formControlName=\"senhaAtual\" autocomplete=\"current-password\"></label><label>Nova senha *<input type=\"password\" formControlName=\"novaSenha\" autocomplete=\"new-password\"><small>M\u00EDnimo de 8 caracteres.</small></label><label>Confirmar nova senha *<input type=\"password\" formControlName=\"confirmacao\" autocomplete=\"new-password\"></label></div><div class=\"actions\"><button class=\"btn primary\">Alterar senha</button></div></form></section>\n  </section>\n\n  <section class=\"producer-users-page\" id=\"produtor-usuarios\" [hidden]=\"paginaAtiva !== 'produtor-usuarios'\">\n    @if(erroUsuarios){<div class=\"alert error\">{{erroUsuarios}}</div>}@if(mensagemUsuarios){<div class=\"alert success\">{{mensagemUsuarios}}</div>}\r\n    <section class=\"card form-card\"><div class=\"section-title\"><div><h2>Novo usu\u00E1rio</h2><p>O usu\u00E1rio receber\u00E1 acesso aos dados do cliente {{sessao.produtor.nome}}.</p></div></div><form [formGroup]=\"formularioUsuario\" (ngSubmit)=\"salvarUsuarioProdutor()\"><div class=\"form-grid\"><label>Nome *<input formControlName=\"nome\"></label><label>Login *<input formControlName=\"login\" autocomplete=\"off\"></label><label>E-mail para recupera\u00E7\u00E3o *<input type=\"email\" formControlName=\"email\" autocomplete=\"off\"></label><label>Perfil *<select formControlName=\"perfil\"><option value=\"USUARIO\">Usu\u00E1rio</option><option value=\"ADMIN\">Administrador</option></select></label><label>Senha inicial *<input type=\"password\" formControlName=\"senha\" autocomplete=\"new-password\"><small>M\u00EDnimo de 8 caracteres.</small></label></div><div class=\"actions\"><button class=\"btn primary\">Criar acesso</button></div></form></section>\n    @if(editandoUsuarioId){<section class=\"card form-card\"><div class=\"section-title\"><div><h2>Editar usu\u00E1rio</h2></div></div><form [formGroup]=\"formularioEditarUsuario\" (ngSubmit)=\"salvarEdicaoUsuario()\"><div class=\"form-grid\"><label>Nome *<input formControlName=\"nome\"></label><label>E-mail *<input type=\"email\" formControlName=\"email\"></label><label>Perfil *<select formControlName=\"perfil\"><option value=\"USUARIO\">Usu\u00E1rio</option><option value=\"ADMIN\">Administrador</option></select></label><label class=\"checkbox\"><input type=\"checkbox\" formControlName=\"ativo\"> Acesso ativo</label></div><div class=\"actions\"><button class=\"btn primary\">Salvar altera\u00E7\u00F5es</button><button class=\"btn secondary\" type=\"button\" (click)=\"cancelarEdicaoUsuario()\">Cancelar</button></div></form></section>}\n    @if(senhaUsuarioId){<section class=\"card form-card\"><div class=\"section-title\"><div><h2>Redefinir senha</h2></div></div><form [formGroup]=\"formularioSenhaUsuario\" (ngSubmit)=\"redefinirSenhaUsuario()\"><div class=\"form-grid\"><label>Nova senha *<input type=\"password\" formControlName=\"novaSenha\"><small>M\u00EDnimo de 8 caracteres.</small></label></div><div class=\"actions\"><button class=\"btn primary\">Redefinir senha</button><button class=\"btn secondary\" type=\"button\" (click)=\"senhaUsuarioId=null\">Cancelar</button></div></form></section>}\n    <section class=\"card list-card\"><div class=\"list-header\"><div><h2>Usu\u00E1rios com acesso</h2><p>{{usuariosProdutor.length}} usu\u00E1rio(s) vinculado(s) ao cliente.</p></div></div><div class=\"table-wrap\"><table><thead><tr><th>Nome</th><th>Login</th><th>Perfil</th><th>Status</th><th class=\"right\">Op\u00E7\u00F5es</th></tr></thead><tbody>@for(usuario of usuariosProdutor;track usuario.id){<tr><td><strong>{{usuario.nome}}</strong><small>{{usuario.email}}</small></td><td>{{usuario.login}}</td><td>{{usuario.perfil==='ADMIN'?'Administrador':'Usu\u00E1rio'}}</td><td><span class=\"badge\" [class.ativo]=\"usuario.ativo\">{{usuario.ativo?'Ativo':'Inativo'}}</span></td><td class=\"right row-actions\"><button type=\"button\" (click)=\"editarUsuario(usuario)\">Editar</button><button type=\"button\" (click)=\"abrirRedefinicaoSenha(usuario)\">Redefinir senha</button></td></tr>}@empty{<tr><td colspan=\"5\" class=\"empty\">Nenhum usu\u00E1rio encontrado.</td></tr>}</tbody></table></div></section>\n  </section>\n\n  <section class=\"producer-users-page\" id=\"plataforma-clientes\" [hidden]=\"paginaAtiva !== 'plataforma-clientes'\">\n    @if(erroClientes){<div class=\"alert error\">{{erroClientes}}</div>}@if(mensagemClientes){<div class=\"alert success\">{{mensagemClientes}}</div>}\n    <section class=\"card form-card\"><div class=\"section-title\"><div><h2>Novo cliente</h2><p>Cadastre o produtor e seu primeiro administrador.</p></div></div><form [formGroup]=\"formularioCliente\" (ngSubmit)=\"salvarCliente()\" class=\"client-registration\"><fieldset><legend>Identifica\u00E7\u00E3o</legend><div class=\"form-grid\"><label>Tipo de pessoa *<select formControlName=\"tipoPessoa\"><option value=\"PF\">Pessoa f\u00EDsica</option><option value=\"PJ\">Pessoa jur\u00EDdica</option></select></label><label>CPF/CNPJ *<input formControlName=\"cpfCnpj\" maxlength=\"18\"></label><label>Nome/Raz\u00E3o social *<input formControlName=\"nome\"></label><label>Nome fantasia<input formControlName=\"nomeFantasia\"></label>@if(formularioCliente.controls.tipoPessoa.value==='PF'){<label>Data de nascimento<input type=\"date\" formControlName=\"dataNascimento\"></label>}@else{<label>Data de abertura<input type=\"date\" formControlName=\"dataAbertura\"></label>}<label>Inscri\u00E7\u00E3o estadual<input formControlName=\"inscricaoEstadual\"></label></div></fieldset><fieldset><legend>Contato</legend><div class=\"form-grid\"><label>Telefone<input formControlName=\"telefone\"></label><label>WhatsApp<input formControlName=\"whatsapp\"></label><label>E-mail principal<input type=\"email\" formControlName=\"email\"></label><label>E-mail financeiro<input type=\"email\" formControlName=\"emailFinanceiro\"></label></div></fieldset><fieldset><legend>Endere\u00E7o</legend><div class=\"form-grid\"><label>CEP<input formControlName=\"cep\" maxlength=\"9\"></label><label>Logradouro<input formControlName=\"logradouro\"></label><label>N\u00FAmero<input formControlName=\"numero\"></label><label>Complemento<input formControlName=\"complemento\"></label><label>Bairro<input formControlName=\"bairro\"></label><label>Cidade<input formControlName=\"cidade\"></label><label>UF<input formControlName=\"uf\" maxlength=\"2\"></label></div></fieldset><fieldset><legend>Respons\u00E1vel principal</legend><div class=\"form-grid\"><label>Nome<input formControlName=\"responsavelNome\"></label><label>CPF<input formControlName=\"responsavelCpf\"></label><label>Telefone<input formControlName=\"responsavelTelefone\"></label><label>E-mail<input type=\"email\" formControlName=\"responsavelEmail\"></label></div></fieldset><fieldset><legend>Contrato e faturamento</legend><div class=\"form-grid\"><label>Plano<input formControlName=\"plano\"></label><label>Valor mensal<input type=\"number\" min=\"0\" step=\"0.01\" formControlName=\"valorMensal\"></label><label>Dia do vencimento<input type=\"number\" min=\"1\" max=\"31\" formControlName=\"diaVencimento\"></label><label>Forma de pagamento<input formControlName=\"formaPagamento\"></label><label>In\u00EDcio do contrato<input type=\"date\" formControlName=\"inicioContrato\"></label><label>Fim do contrato<input type=\"date\" formControlName=\"fimContrato\"></label><label class=\"full\">Observa\u00E7\u00F5es<textarea rows=\"3\" formControlName=\"observacoes\"></textarea></label></div></fieldset><fieldset><legend>Administrador inicial</legend><div class=\"form-grid\"><label>Nome do administrador *<input formControlName=\"adminNome\"></label><label>Login *<input formControlName=\"login\" autocomplete=\"off\"></label><label>E-mail *<input type=\"email\" formControlName=\"adminEmail\" autocomplete=\"off\"></label><label>Senha inicial *<input type=\"password\" formControlName=\"senha\" autocomplete=\"new-password\"><small>M\u00EDnimo de 8 caracteres.</small></label></div></fieldset><div class=\"actions\"><button class=\"btn primary\" [disabled]=\"salvandoCliente\">{{salvandoCliente?'Salvando...':'Cadastrar cliente'}}</button></div></form></section>\n    <section class=\"card list-card\"><div class=\"list-header\"><div><h2>Clientes cadastrados</h2><p>{{clientesPlataforma.length}} cliente(s) na plataforma.</p></div></div><div class=\"table-wrap\"><table><thead><tr><th>Cliente</th><th>Documento/contato</th><th>Usu\u00E1rios</th><th>Status</th><th class=\"right\">Op\u00E7\u00F5es</th></tr></thead><tbody>@for(cliente of clientesPlataforma;track cliente.id){<tr><td><strong>{{cliente.nome}}</strong><small>{{cliente.tipoPessoa==='PJ'?(cliente.nomeFantasia||'Pessoa jur\u00EDdica'):'Pessoa f\u00EDsica'}}</small></td><td>{{cliente.cpfCnpj||'Documento pendente'}}<small>{{cliente.email||cliente.whatsapp||cliente.telefone||'Contato pendente'}}</small></td><td>{{cliente.totalUsuarios}}</td><td><span class=\"badge\" [class.ativo]=\"cliente.ativo\">{{cliente.ativo?'Ativo':'Inativo'}}</span>@if(!cliente.ativo&&cliente.motivoInativacao){<small>{{cliente.motivoInativacao}}</small>}</td><td class=\"right row-actions\"><button type=\"button\" (click)=\"editarCliente(cliente)\">Editar</button><button type=\"button\" (click)=\"abrirUsuariosCliente(cliente)\">Usu\u00E1rios</button><button type=\"button\" (click)=\"alternarCliente(cliente)\">{{cliente.ativo?'Desativar':'Ativar'}}</button></td></tr>}@empty{<tr><td colspan=\"5\" class=\"empty\">Nenhum cliente cadastrado.</td></tr>}</tbody></table></div></section>\n  </section>\n\n  @if(clienteUsuariosAberto){<div class=\"modal-backdrop\" role=\"presentation\" (click)=\"fecharUsuariosCliente()\"><section class=\"users-modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"usuarios-cliente-titulo\" (click)=\"$event.stopPropagation()\"><header><div><small>Produtor</small><h2 id=\"usuarios-cliente-titulo\">Usu\u00E1rios de {{clienteUsuariosAberto.nome}}</h2></div><button type=\"button\" class=\"modal-close\" aria-label=\"Fechar\" (click)=\"fecharUsuariosCliente()\">\u00D7</button></header>@if(erroUsuariosCliente){<div class=\"alert error\">{{erroUsuariosCliente}}</div>}@if(carregandoUsuariosCliente){<p class=\"modal-loading\">Carregando usu\u00E1rios...</p>}@else if(!erroUsuariosCliente){<div class=\"table-wrap\"><table><thead><tr><th>Nome</th><th>Login</th><th>Perfil</th><th>Status</th></tr></thead><tbody>@for(usuario of usuariosCliente;track usuario.id){<tr><td><strong>{{usuario.nome}}</strong><small>{{usuario.email||'E-mail n\u00E3o informado'}}</small></td><td>{{usuario.login}}</td><td>{{usuario.perfil==='ADMIN'?'Administrador':'Usu\u00E1rio'}}</td><td><span class=\"badge\" [class.ativo]=\"usuario.ativo\">{{usuario.ativo?'Ativo':'Inativo'}}</span></td></tr>}@empty{<tr><td colspan=\"4\" class=\"empty\">Nenhum usu\u00E1rio cadastrado para este produtor.</td></tr>}</tbody></table></div>}<footer><button class=\"btn secondary\" type=\"button\" (click)=\"fecharUsuariosCliente()\">Fechar</button></footer></section></div>}\n\n  @if(clienteEditando){<div class=\"modal-backdrop\" role=\"presentation\" (click)=\"fecharEdicaoCliente()\"><section class=\"users-modal client-edit-modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"editar-cliente-titulo\" (click)=\"$event.stopPropagation()\"><header><div><small>Cadastro do produtor</small><h2 id=\"editar-cliente-titulo\">Editar {{clienteEditando.nome}}</h2></div><button type=\"button\" class=\"modal-close\" aria-label=\"Fechar\" (click)=\"fecharEdicaoCliente()\">\u00D7</button></header><form [formGroup]=\"formularioEditarCliente\" (ngSubmit)=\"salvarEdicaoCliente()\" class=\"client-registration modal-client-form\"><fieldset><legend>Identifica\u00E7\u00E3o</legend><div class=\"form-grid\"><label>Tipo *<select formControlName=\"tipoPessoa\"><option value=\"PF\">Pessoa f\u00EDsica</option><option value=\"PJ\">Pessoa jur\u00EDdica</option></select></label><label>CPF/CNPJ *<input formControlName=\"cpfCnpj\"></label><label>Nome/Raz\u00E3o social *<input formControlName=\"nome\"></label><label>Nome fantasia<input formControlName=\"nomeFantasia\"></label>@if(formularioEditarCliente.controls.tipoPessoa.value==='PF'){<label>Data de nascimento<input type=\"date\" formControlName=\"dataNascimento\"></label>}@else{<label>Data de abertura<input type=\"date\" formControlName=\"dataAbertura\"></label>}<label>Inscri\u00E7\u00E3o estadual<input formControlName=\"inscricaoEstadual\"></label></div></fieldset><fieldset><legend>Contato e respons\u00E1vel</legend><div class=\"form-grid\"><label>Telefone<input formControlName=\"telefone\"></label><label>WhatsApp<input formControlName=\"whatsapp\"></label><label>E-mail<input type=\"email\" formControlName=\"email\"></label><label>E-mail financeiro<input type=\"email\" formControlName=\"emailFinanceiro\"></label><label>Respons\u00E1vel<input formControlName=\"responsavelNome\"></label><label>CPF do respons\u00E1vel<input formControlName=\"responsavelCpf\"></label><label>Telefone do respons\u00E1vel<input formControlName=\"responsavelTelefone\"></label><label>E-mail do respons\u00E1vel<input type=\"email\" formControlName=\"responsavelEmail\"></label></div></fieldset><fieldset><legend>Endere\u00E7o</legend><div class=\"form-grid\"><label>CEP<input formControlName=\"cep\"></label><label>Logradouro<input formControlName=\"logradouro\"></label><label>N\u00FAmero<input formControlName=\"numero\"></label><label>Complemento<input formControlName=\"complemento\"></label><label>Bairro<input formControlName=\"bairro\"></label><label>Cidade<input formControlName=\"cidade\"></label><label>UF<input formControlName=\"uf\" maxlength=\"2\"></label></div></fieldset><fieldset><legend>Contrato e faturamento</legend><div class=\"form-grid\"><label>Plano<input formControlName=\"plano\"></label><label>Valor mensal<input type=\"number\" min=\"0\" step=\"0.01\" formControlName=\"valorMensal\"></label><label>Dia do vencimento<input type=\"number\" min=\"1\" max=\"31\" formControlName=\"diaVencimento\"></label><label>Forma de pagamento<input formControlName=\"formaPagamento\"></label><label>In\u00EDcio<input type=\"date\" formControlName=\"inicioContrato\"></label><label>Fim<input type=\"date\" formControlName=\"fimContrato\"></label><label class=\"full\">Observa\u00E7\u00F5es<textarea rows=\"3\" formControlName=\"observacoes\"></textarea></label></div></fieldset><div class=\"actions\"><button class=\"btn secondary\" type=\"button\" (click)=\"fecharEdicaoCliente()\">Cancelar</button><button class=\"btn primary\" [disabled]=\"salvandoCliente\">{{salvandoCliente?'Salvando...':'Salvar altera\u00E7\u00F5es'}}</button></div></form></section></div>}\n\n  <section class=\"agenda-page\" id=\"agenda\" [hidden]=\"paginaAtiva !== 'agenda'\">\n    <div class=\"agenda-overview\"><div><span class=\"agenda-kicker\">Organiza\u00E7\u00E3o e produtividade</span><h2>Minha agenda</h2><p>Planeje procedimentos e acompanhe tudo o que precisa ser lembrado.</p></div><div class=\"agenda-metrics\"><article><strong>{{eventosAgenda.length}}</strong><span>Eventos</span></article><article><strong>{{lembretesAtivos.length}}</strong><span>Lembretes</span></article></div></div>\r\n    @if(lembretesAtivos.length){<div class=\"agenda-alert\"><div class=\"agenda-alert-icon\">!</div><div><strong>{{lembretesAtivos.length}} lembrete(s) requerem aten\u00E7\u00E3o</strong>@for(evento of lembretesAtivos;track evento.id){<span>{{evento.titulo}} \u00B7 {{evento.dataEvento|date:'dd/MM/yyyy HH:mm'}}</span>}</div></div>}\r\n    @if(exibindoFormularioAgenda){<section class=\"card form-card agenda-form-card\" id=\"formulario-agenda\"><div class=\"section-title\"><div><span class=\"section-icon\">{{eventoAgendaEditandoId!==null?'\u270E':'\uFF0B'}}</span><div><h2>{{eventoAgendaEditandoId!==null?'Editar evento':'Novo evento'}}</h2><p>{{eventoAgendaEditandoId!==null?'Atualize os dados do compromisso selecionado.':'Cadastre uma atividade, procedimento ou compromisso importante.'}}</p></div></div></div><form [formGroup]=\"formularioAgenda\" (ngSubmit)=\"salvarEvento()\"><div class=\"form-grid\"><label>T\u00EDtulo do evento *<input formControlName=\"titulo\" maxlength=\"150\" placeholder=\"Ex.: Aplicar vacina no lote 03\"></label><label>Data e hor\u00E1rio *<input type=\"datetime-local\" formControlName=\"dataEvento\"></label><label>Prioridade *<select formControlName=\"prioridade\"><option value=\"BAIXA\">Baixa</option><option value=\"MEDIA\">M\u00E9dia</option><option value=\"ALTA\">Alta</option></select></label><label>Recorr\u00EAncia *<select formControlName=\"recorrencia\"><option value=\"NENHUMA\">N\u00E3o repetir</option><option value=\"DIARIA\">Di\u00E1ria</option><option value=\"SEMANAL\">Semanal</option><option value=\"MENSAL\">Mensal</option><option value=\"ANUAL\">Anual</option></select></label><label>Avisar com anteced\u00EAncia *<select formControlName=\"antecedenciaMinutos\"><option [ngValue]=\"0\">No hor\u00E1rio</option><option [ngValue]=\"60\">1 hora antes</option><option [ngValue]=\"1440\">1 dia antes</option><option [ngValue]=\"4320\">3 dias antes</option><option [ngValue]=\"10080\">7 dias antes</option></select></label><label class=\"full\">Descri\u00E7\u00E3o ou instru\u00E7\u00F5es<textarea rows=\"3\" formControlName=\"descricao\" maxlength=\"1000\" placeholder=\"Inclua detalhes importantes para executar este procedimento...\"></textarea></label></div><div class=\"actions\"><button class=\"btn secondary\" type=\"button\" (click)=\"cancelarEdicaoEvento()\">Cancelar</button><button class=\"btn agenda-save\">{{eventoAgendaEditandoId!==null?'\u2713 Salvar altera\u00E7\u00F5es':'\uFF0B Salvar evento'}}</button></div></form></section>}@else{\n    @if(exibindoCalendarioAgenda){<app-agenda-calendario [eventos]=\"eventosAgenda\" (fechar)=\"exibindoCalendarioAgenda=false\" (novo)=\"novoEvento($event)\" (editar)=\"editarEvento($event)\" (alterarStatus)=\"alternarStatusEvento($event)\" (excluir)=\"excluirEvento($event)\" />}@else{<section class=\"card list-card agenda-events-card\"><div class=\"list-header\"><div><h2>Pr\u00F3ximos eventos</h2><p>Atividades pendentes organizadas por data.</p></div><div class=\"agenda-list-tools\"><span class=\"events-total\">{{eventosAgenda.length}} registro(s)</span><button class=\"btn calendar-open\" type=\"button\" (click)=\"exibindoCalendarioAgenda=true\">\u25A6 Calend\u00E1rio</button><button class=\"btn agenda-save\" type=\"button\" (click)=\"novoEvento()\">\uFF0B Novo cadastro</button></div></div><div class=\"agenda-list\">@for(evento of eventosAgenda;track evento.id){<article [class.completed-event]=\"evento.status==='CONCLUIDO'\" [class.high-priority]=\"evento.prioridade==='ALTA'\"><div class=\"agenda-date\"><span>{{evento.dataEvento|date:'MMM'}}</span><strong>{{evento.dataEvento|date:'dd'}}</strong><small>{{evento.dataEvento|date:'HH:mm'}}</small></div><div class=\"agenda-event-content\"><span class=\"priority-label\" [class.priority-high]=\"evento.prioridade==='ALTA'\" [class.priority-low]=\"evento.prioridade==='BAIXA'\">{{evento.prioridade}}</span><h3>{{evento.titulo}}</h3><p>{{evento.descricao||'Sem descri\u00E7\u00E3o adicional.'}}</p><small>{{evento.recorrencia==='NENHUMA'?'Evento \u00FAnico':'Recorr\u00EAncia '+evento.recorrencia.toLowerCase()}}</small></div><div class=\"agenda-actions\"><button class=\"btn secondary\" type=\"button\" (click)=\"editarEvento(evento)\">Editar</button><button class=\"btn complete-button\" type=\"button\" (click)=\"alternarStatusEvento(evento)\">{{evento.status==='PENDENTE'?'\u2713 Concluir':'\u21B6 Reabrir'}}</button><button class=\"btn danger-button\" type=\"button\" (click)=\"excluirEvento(evento)\">Excluir</button></div></article>}@empty{<div class=\"agenda-empty\"><span>\u2713</span><h3>Sua agenda est\u00E1 livre</h3><p>Adicione um evento para come\u00E7ar a organizar suas atividades.</p><button class=\"btn agenda-save\" type=\"button\" (click)=\"novoEvento()\">\uFF0B Novo cadastro</button></div>}</div></section>}}\n  </section>\r\n  <section class=\"card chart-card\" [hidden]=\"paginaAtiva !== 'inicio'\">\r\n    <div class=\"section-title\"><div><h2>Aquisi\u00E7\u00F5es e vendas</h2><p>Movimenta\u00E7\u00E3o mensal dos \u00FAltimos 12 meses</p></div><div class=\"chart-legend\"><span><i class=\"acquisition-dot\"></i>Aquisi\u00E7\u00F5es</span><span><i class=\"sale-dot\"></i>Vendas</span></div></div>\r\n    <div class=\"bar-chart\">@for(item of graficoAquisicoesVendas;track item.mes){<div class=\"chart-month\"><div class=\"bars\"><span class=\"bar acquisition\" [style.height.%]=\"alturaBarra(item.aquisicoes)\" [title]=\"item.aquisicoes+' aquisi\u00E7\u00F5es'\"><b>{{item.aquisicoes||''}}</b></span><span class=\"bar sale\" [style.height.%]=\"alturaBarra(item.vendas)\" [title]=\"item.vendas+' vendas'\"><b>{{item.vendas||''}}</b></span></div><small>{{mesLabel(item.mes)}}</small></div>}</div>\r\n  </section>\r\n\r\n  @if (mensagem) { <div class=\"alert success\">{{ mensagem }}</div> }\r\n  @if (erro) { <div class=\"alert error\">{{ erro }}</div> }\r\n\r\n  <section class=\"sales-page\" id=\"vendas\" [hidden]=\"paginaAtiva !== 'vendas'\">\r\n    @if(erroVenda){<div class=\"alert error\">{{erroVenda}}</div>} @if(mensagemVenda){<div class=\"alert success\">{{mensagemVenda}}</div>}\r\n    <section class=\"card form-card\" id=\"formulario-venda\"><div class=\"section-title\"><div><h2>{{editandoVendaId?'Alterar venda':'Nova venda'}}</h2><p>Os dados fiscais e do comprador s\u00E3o obrigat\u00F3rios. O recebimento pode ser informado depois.</p></div></div>\r\n      <div class=\"invoice-upload\"><div><strong>Carregar notas fiscais de venda</strong><span>Selecione um ou v\u00E1rios PDFs ou imagens. Cada nota ficar\u00E1 pendente para completar a baixa.</span>@if(arquivoNotaFiscalVenda){<small>Arquivo: {{arquivoNotaFiscalVenda}}</small>}</div><label class=\"btn secondary\" [class.disabled]=\"lendoNotaFiscalVenda\">{{lendoNotaFiscalVenda?'Lendo notas...':'Selecionar notas fiscais'}}<input type=\"file\" multiple accept=\"application/pdf,image/jpeg,image/png,image/webp\" [disabled]=\"lendoNotaFiscalVenda||baixaVendaRealizada\" (change)=\"carregarNotaFiscalVenda($event)\"></label></div>\r\n      <form [formGroup]=\"formularioVenda\" (ngSubmit)=\"salvarVenda()\"><div class=\"form-grid sales-grid\">\r\n        <label>N\u00FAmero da nota fiscal *<input formControlName=\"numeroNotaFiscal\" maxlength=\"60\"></label><label>Data de emiss\u00E3o / venda *<input type=\"date\" formControlName=\"dataEmissao\" (change)=\"sincronizarVencimentoVenda()\"></label>\r\n        <label>Nome / raz\u00E3o social do comprador *<input formControlName=\"compradorNome\" maxlength=\"150\"></label><label>CPF / CNPJ do comprador *<input formControlName=\"compradorDocumento\" maxlength=\"30\"></label><label>Telefone<input formControlName=\"compradorTelefone\" maxlength=\"30\"></label><label>Endere\u00E7o do comprador<input formControlName=\"compradorEndereco\" maxlength=\"255\"></label>\n        <label [class.invalid-field]=\"formularioVenda.controls.valorTotal.touched && formularioVenda.controls.valorTotal.invalid\">Valor total a receber *<input type=\"number\" min=\".01\" step=\".01\" formControlName=\"valorTotal\" required placeholder=\"0,00\"><small class=\"field-error\" *ngIf=\"formularioVenda.controls.valorTotal.touched && formularioVenda.controls.valorTotal.invalid\">Informe um valor total maior que zero.</small></label><label [class.invalid-field]=\"formularioVenda.controls.dataPrimeiroVencimento.touched && formularioVenda.controls.dataPrimeiroVencimento.invalid\">Primeiro vencimento *<input type=\"date\" formControlName=\"dataPrimeiroVencimento\" required><small class=\"field-error\" *ngIf=\"formularioVenda.controls.dataPrimeiroVencimento.touched && formularioVenda.controls.dataPrimeiroVencimento.invalid\">A data de vencimento \u00E9 obrigat\u00F3ria.</small></label><label>Parcelas<input type=\"number\" min=\"1\" max=\"120\" formControlName=\"quantidadeParcelas\"></label><label>Conta para recebimento<select formControlName=\"contaBancariaId\"><option [ngValue]=\"null\">Definir posteriormente</option>@for(conta of contasBancarias;track conta.id){<option [ngValue]=\"conta.id\">{{conta.nome}} \u2014 {{conta.banco}}</option>}</select><small>As parcelas abertas alimentar\u00E3o o fluxo de caixa.</small></label>\n        <label class=\"full\">Observa\u00E7\u00F5es<textarea rows=\"2\" formControlName=\"observacoes\"></textarea></label>\r\n      </div><div class=\"sale-animals\"><div class=\"sale-link-data\"><label>Inscri\u00E7\u00E3o que far\u00E1 a venda *<select formControlName=\"areaId\" (change)=\"alterarInscricaoVenda()\"><option [ngValue]=\"null\">Selecione</option>@for(area of areas;track area.id){<option [ngValue]=\"area.id\">{{area.nome}} \u2014 {{area.inscricao}}</option>}</select></label><span><small>Vendedor identificado na nota</small><strong>{{vendedorNotaVenda||'N\u00E3o identificado'}}</strong></span><span><small>Quantidade da nota</small><strong>{{quantidadeNotaVenda??'N\u00E3o identificada'}}</strong></span><span><small>Brincos selecionados</small><strong>{{animaisSelecionadosVenda.size}}</strong></span></div><h3>Baixa dos animais por brinco *</h3><p>S\u00E3o exibidos animais ativos de qualquer lote pertencentes \u00E0 inscri\u00E7\u00E3o selecionada.</p>@if(divergenciaQuantidadeVenda){<div class=\"quantity-warning\">A nota informa <strong>{{quantidadeNotaVenda}}</strong> animal(is), mas h\u00E1 <strong>{{animaisSelecionadosVenda.size}}</strong> brinco(s) selecionado(s). Ajuste a sele\u00E7\u00E3o para continuar.</div>}<div class=\"animal-check-grid\">@for(animal of animaisDisponiveisVenda;track animal.id){<label><input type=\"checkbox\" [checked]=\"animal.id&&animaisSelecionadosVenda.has(animal.id)\" (change)=\"animal.id&&alternarAnimalVenda(animal.id,$any($event.target).checked)\"><span><strong>{{animal.brinco}}</strong><small>{{animal.nome||animal.raca||'Animal sem nome'}}</small></span></label>}@empty{<p class=\"empty\">Selecione uma inscri\u00E7\u00E3o com animais ativos.</p>}</div></div>\r\n      <div class=\"actions\">@if(editandoVendaId){<button class=\"btn secondary\" type=\"button\" (click)=\"cancelarEdicaoVenda()\">Sair</button>}@if(!baixaVendaRealizada){<button class=\"btn secondary\" type=\"button\" [disabled]=\"salvandoVenda\" (click)=\"baixarAnimaisVenda()\">{{salvandoVenda?'Baixando...':'1. Baixar animais'}}</button>}@else{<button class=\"btn primary\" type=\"submit\" [disabled]=\"salvandoVenda\">{{salvandoVenda?'Concluindo...':'2. Concluir venda'}}</button>}</div></form>\r\n      <section class=\"pending-batches sale-pending\"><div class=\"pending-title\"><div><h3>Notas de venda pendentes</h3><p>Selecione uma nota para completar os dados e vincular os brincos.</p></div><strong>{{rascunhosVenda.length}}</strong></div>@for(rascunho of rascunhosVenda;track rascunho.id){<article [class.current-draft]=\"rascunho.id===rascunhoVendaAtualId\"><div><strong>{{rascunho.dados.compradorNome||'Comprador n\u00E3o identificado'}}</strong><span>{{rascunho.arquivo}} \u00B7 {{rascunho.criadoEm|date:'dd/MM/yyyy HH:mm'}}</span></div><div class=\"pending-data\"><span>Nota <b>{{rascunho.dados.numeroNotaFiscal||'\u2014'}}</b></span><span>Quantidade <b>{{rascunho.quantidade??'\u2014'}}</b></span><span>Valor <b>{{rascunho.dados.valorTotal!==null?(rascunho.dados.valorTotal|currency:'BRL'):'Pendente'}}</b></span></div><div class=\"pending-actions\"><button class=\"btn secondary\" type=\"button\" (click)=\"carregarRascunhoVenda(rascunho.id)\">Completar venda</button><button class=\"btn danger-button\" type=\"button\" (click)=\"excluirRascunhoVenda(rascunho.id)\">Excluir</button></div></article>}@empty{<div class=\"pending-empty\">Nenhuma nota de venda pendente.</div>}</section>\r\n    </section>\r\n    <section class=\"card list-card\"><div class=\"list-header\"><div><h2>Vendas realizadas</h2><p>Notas, animais baixados e situa\u00E7\u00E3o dos valores a receber.</p></div></div><div class=\"table-wrap\"><table><thead><tr><th>Emiss\u00E3o</th><th>Nota fiscal</th><th>Comprador</th><th>Inscri\u00E7\u00E3o</th><th>Animais</th><th class=\"right\">Valor</th><th></th></tr></thead><tbody>@for(venda of vendas;track venda.id){<tr><td>{{venda.dataEmissao|date:'dd/MM/yyyy'}}</td><td><strong>{{venda.numeroNotaFiscal}}</strong></td><td>{{venda.compradorNome}}<small>{{venda.compradorDocumento}}</small></td><td>{{venda.inscricao}}</td><td>{{venda.animais.length}}<small>{{venda.animais.length?venda.animais[0].brinco:''}}</small></td><td class=\"right\">{{venda.valorTotal!==null?(venda.valorTotal|currency:'BRL'):'Pendente'}}</td><td class=\"right\"><button type=\"button\" (click)=\"editarVenda(venda)\">Alterar</button></td></tr>}@empty{<tr><td colspan=\"7\" class=\"empty\">Nenhuma venda registrada.</td></tr>}</tbody></table></div></section>\r\n  </section>\r\n\r\n  <section class=\"card transfer-card\" id=\"transferencia-pastos\" [hidden]=\"paginaAtiva !== 'transferencia-pastos'\">\r\n    <div class=\"section-title\"><div><h2>Transferir gado entre pastos</h2><p>Escolha o pasto de origem, marque os animais e selecione o destino.</p></div></div>\r\n    <div class=\"transfer-filters\">\r\n      <label>Pasto de origem<select [(ngModel)]=\"localOrigemTransferencia\" (ngModelChange)=\"alterarPastoOrigemTransferencia()\"><option value=\"\">Todos os pastos</option>@for (pasto of pastosDisponiveis; track chaveLocal(pasto)) { <option [value]=\"chaveLocal(pasto)\">{{ pasto.areaNome }} \u2014 {{ pasto.nome }} ({{ pasto.inscricao }})</option> }</select></label>\r\n      <label>Pasto de destino *<select [(ngModel)]=\"localDestinoTransferencia\"><option value=\"\">Selecione o novo pasto</option>@for (pasto of pastosDestinoTransferencia; track chaveLocal(pasto)) { <option [value]=\"chaveLocal(pasto)\">{{ pasto.areaNome }} \u2014 {{ pasto.nome }} ({{ pasto.inscricao }})</option> }</select></label>\r\n    </div>\r\n    <div class=\"transfer-summary\"><strong>{{ animaisTransferencia.length }}</strong><span>animal(is) existente(s) {{localOrigemTransferencia?'neste pasto':'nos pastos'}}</span><strong>{{ animaisSelecionadosTransferencia.size }}</strong><span>animal(is) selecionado(s)</span></div>\r\n    <div class=\"table-wrap\"><table class=\"transfer-table\">\r\n      <thead><tr><th class=\"check-column\"><input type=\"checkbox\" aria-label=\"Selecionar todos os animais\" [checked]=\"todosAnimaisTransferenciaSelecionados\" (change)=\"alternarTodosAnimaisTransferencia($any($event.target).checked)\"></th><th>Animal</th><th>Localiza\u00E7\u00E3o atual</th><th>Esp\u00E9cie / ra\u00E7a</th><th>Sexo</th><th>Faixa et\u00E1ria</th></tr></thead>\r\n      <tbody>@for (animal of animaisTransferencia; track animal.id) {<tr [class.selected-row]=\"animal.id && animaisSelecionadosTransferencia.has(animal.id)\"><td class=\"check-column\"><input type=\"checkbox\" [attr.aria-label]=\"'Selecionar animal ' + animal.brinco\" [checked]=\"animal.id && animaisSelecionadosTransferencia.has(animal.id)\" (change)=\"animal.id && alternarAnimalTransferencia(animal.id, $any($event.target).checked)\"></td><td><strong>{{ animal.nome || 'Sem nome' }}</strong><small>Brinco {{ animal.brinco }}</small></td><td>{{ animal.areaNome }}<small>{{ animal.pastoNome }}</small></td><td>{{ animal.especie }}<small>{{ animal.raca || 'Ra\u00E7a n\u00E3o informada' }}</small></td><td>{{ animal.sexo === 'F' ? 'F\u00EAmea' : 'Macho' }}</td><td>{{ faixaIdadeAnimal(animal) || 'N\u00E3o informada' }}</td></tr>} @empty {<tr><td colspan=\"6\" class=\"empty\">Nenhum animal ativo encontrado neste pasto.</td></tr>}</tbody>\r\n    </table></div>\r\n    <div class=\"transfer-actions\"><span>Todos os animais marcados ser\u00E3o transferidos em uma \u00FAnica opera\u00E7\u00E3o.</span><button class=\"btn primary\" type=\"button\" [disabled]=\"transferindo || !animaisSelecionadosTransferencia.size || !localDestinoTransferencia\" (click)=\"transferirAnimais()\">{{ transferindo ? 'Transferindo...' : 'Transferir selecionados' }}</button></div>\r\n  </section>\r\n\r\n  <section class=\"card location-card\" id=\"cadastro-localizacoes\" [hidden]=\"paginaAtiva !== 'cadastro-localizacoes'\">\n    <div class=\"location-forms area-registration-form\">\n      <form id=\"formulario-area\" [formGroup]=\"formularioArea\" (ngSubmit)=\"salvarArea()\">\n        <h3>{{ editandoAreaId ? 'Retificar inscri\u00E7\u00E3o de produtor' : 'Nova inscri\u00E7\u00E3o de produtor' }}</h3>\r\n        <label>Produtor / propriedade *<input formControlName=\"nome\" placeholder=\"Ex.: Fazenda Santa Luzia\"></label>\r\n        <label>Inscri\u00E7\u00E3o *<input formControlName=\"inscricao\" placeholder=\"Ex.: IE 123.456.789\"></label>\r\n        <div class=\"inline-actions\">@if (editandoAreaId) { <button class=\"btn secondary\" type=\"button\" (click)=\"cancelarEdicaoArea()\">Cancelar</button> }<button class=\"btn primary\" type=\"submit\">{{ editandoAreaId ? 'Salvar altera\u00E7\u00F5es' : 'Cadastrar inscri\u00E7\u00E3o' }}</button></div>\n      </form>\n    </div>\n    @if (areas.length) {\r\n      <div class=\"area-summary\">\r\n        @for (area of areas; track area.id) {\r\n          <article><header><span><strong>{{ area.nome }}</strong><small>Inscri\u00E7\u00E3o: {{ area.inscricao }}</small></span><button type=\"button\" (click)=\"editarArea(area)\">Editar \u00E1rea</button></header><div>@for (pasto of area.pastos; track pasto.id) { <span><strong>{{ pasto.nome }} \u00B7 {{ pasto.totalAnimais }} animal(is)</strong>@if(pasto.areaHa){<small>{{pasto.areaHa|number:'1.0-4'}} ha</small>}@if(pasto.observacoes){<small>{{pasto.observacoes}}</small>}@if(pasto.linkGps){<button type=\"button\" (click)=\"abrirLinkGps(pasto.linkGps)\">Abrir mapa</button>} <button type=\"button\" (click)=\"editarPasto(pasto, area.id)\">Editar</button> <button class=\"danger\" type=\"button\" (click)=\"excluirPasto(pasto)\">Excluir</button></span> } @empty { <em>Nenhum pasto cadastrado</em> }</div></article>\n        }\r\n      </div>\r\n    }\r\n  </section>\n\n  <section class=\"card location-card pasture-page\" id=\"cadastro-pastos\" [hidden]=\"paginaAtiva !== 'cadastro-pastos'\">\n    <div class=\"section-title\"><div><h2>Cadastro de pastos</h2><p>Crie, edite, remova ou desabilite os pastos da propriedade.</p></div></div>\n    @if(exibindoFormularioPasto){<form id=\"formulario-pasto\" class=\"pasture-form\" [formGroup]=\"formularioPasto\" (ngSubmit)=\"salvarPasto()\">\n      <h3>{{ editandoPastoId ? 'Editar pasto' : 'Novo pasto' }}</h3>\n      <label>Nome do pasto *<input formControlName=\"nome\" maxlength=\"100\" placeholder=\"Ex.: Pasto 01\"></label>\n      <label>Capacidade de animais<input type=\"number\" min=\"1\" formControlName=\"capacidade\" placeholder=\"Ex.: 80\"></label>\n      <label>\u00C1rea (ha)<input type=\"number\" min=\"0.0001\" step=\"0.0001\" formControlName=\"areaHa\" placeholder=\"Ex.: 12,5\"></label>\n      <label>Link GPS<div class=\"gps-field\"><input type=\"url\" formControlName=\"linkGps\" placeholder=\"Cole o link do Google Maps\"><button class=\"btn secondary\" type=\"button\" [disabled]=\"!formularioPasto.controls.linkGps.value||formularioPasto.controls.linkGps.invalid\" (click)=\"abrirLinkGps(formularioPasto.controls.linkGps.value)\">Abrir</button></div><small>Use um link iniciado por https://.</small></label>\n      <label class=\"pasture-areas\">Inscri\u00E7\u00F5es vinculadas *<select formControlName=\"areaIds\" multiple size=\"4\">@for (area of areas; track area.id) { <option [ngValue]=\"area.id\">{{ area.nome }} \u2014 {{ area.inscricao }}</option> }</select><small>Use Ctrl para selecionar mais de uma inscri\u00E7\u00E3o.</small></label>\n      <label class=\"pasture-notes\">Observa\u00E7\u00F5es<textarea rows=\"4\" formControlName=\"observacoes\" placeholder=\"Informa\u00E7\u00F5es adicionais sobre o pasto\"></textarea></label>\n      <div class=\"inline-actions pasture-form-actions\"><button class=\"btn secondary\" type=\"button\" (click)=\"cancelarEdicaoPasto()\">Cancelar</button><button class=\"btn primary\" type=\"submit\" [disabled]=\"!areas.length\">{{ editandoPastoId ? 'Salvar altera\u00E7\u00F5es' : 'Cadastrar pasto' }}</button></div>\n    </form>}@else{\n    <div class=\"pasture-list\">\n      <div class=\"list-header\"><div><h2>Pastos cadastrados</h2><p>{{catalogoPastos.length}} registro(s)</p></div><button class=\"btn primary\" type=\"button\" (click)=\"novoPasto()\">+ Novo Pasto</button></div>\n      <div class=\"table-wrap\"><table><thead><tr><th>Pasto</th><th>Capacidade</th><th>\u00C1rea</th><th>Inscri\u00E7\u00F5es</th><th>Status</th><th>A\u00E7\u00F5es</th></tr></thead><tbody>\n        @for(pasto of catalogoPastos;track pasto.id){<tr [class.disabled-row]=\"pasto.ativo === false\"><td><strong>{{pasto.nome}}</strong>@if(pasto.observacoes){<small>{{pasto.observacoes}}</small>}@if(pasto.linkGps){<button class=\"table-link\" type=\"button\" (click)=\"abrirLinkGps(pasto.linkGps)\">Abrir mapa</button>}</td><td>{{pasto.capacidade ?? '\u2014'}}</td><td>{{pasto.areaHa ? (pasto.areaHa|number:'1.0-4') + ' ha' : '\u2014'}}</td><td>{{pasto.areaNome || '\u2014'}}<small>{{pasto.inscricao || ''}}</small></td><td><span class=\"badge\" [class.ativo]=\"pasto.ativo !== false\" [class.inativo]=\"pasto.ativo === false\">{{pasto.ativo === false ? 'Desabilitado' : 'Ativo'}}</span></td><td class=\"row-actions\"><button type=\"button\" (click)=\"editarPasto(pasto, pasto.areaId || 0)\">Editar</button><button type=\"button\" (click)=\"alterarStatusPasto(pasto)\">{{pasto.ativo === false ? 'Habilitar' : 'Desabilitar'}}</button><button class=\"danger\" type=\"button\" (click)=\"excluirPasto(pasto)\">Remover</button></td></tr>}\n        @empty{<tr><td colspan=\"6\" class=\"empty\">Nenhum pasto cadastrado.<br><button class=\"btn primary\" type=\"button\" (click)=\"novoPasto()\">+ Novo Pasto</button></td></tr>}\n      </tbody></table></div>\n    </div>}\n  </section>\n\r\n  <section class=\"card form-card batch-card\" id=\"cadastro-lote\" [hidden]=\"paginaAtiva !== 'cadastro-lote'\">\r\n    <div class=\"section-title\"><div><h2>Aquisi\u00E7\u00E3o de animais em lote</h2><p>Informe os dados comuns; os brincos ser\u00E3o criados em sequ\u00EAncia.</p></div></div>\r\n    @if (mensagemLote) { <div class=\"alert success batch-message\" role=\"status\">{{ mensagemLote }}</div> }\r\n    <div class=\"invoice-upload\">\r\n      <div><strong>Importar notas fiscais</strong><span>Selecione um ou v\u00E1rios PDFs, JPGs ou PNGs. Cada nota ser\u00E1 salva como uma entrada pendente separada.</span>@if(arquivoNotaFiscal){<small>Arquivo: {{arquivoNotaFiscal}}</small>}</div>\r\n      <label class=\"btn secondary\" [class.disabled]=\"lendoNotaFiscal\">{{lendoNotaFiscal ? 'Lendo notas...' : 'Selecionar arquivos'}}<input type=\"file\" multiple accept=\"application/pdf,image/jpeg,image/png,image/webp\" [disabled]=\"lendoNotaFiscal\" (change)=\"carregarNotaFiscal($event)\"></label>\r\n      @if(progressoLeituraNota){<span class=\"invoice-progress\" role=\"status\">{{progressoLeituraNota}}</span>}\r\n    </div>\r\n    <form [formGroup]=\"formularioLote\" (ngSubmit)=\"salvarLote()\">\r\n      <div class=\"form-grid batch-grid\">\r\n        <label>Quantidade *<input type=\"number\" min=\"1\" max=\"1000\" formControlName=\"quantidade\" placeholder=\"Ex.: 50\"></label>\r\n        <label>Prefixo dos brincos *<input formControlName=\"prefixoBrinco\" placeholder=\"Ex.: COMPRA-AGO26\"></label>\r\n        <label>N\u00FAmero inicial *<input type=\"number\" min=\"1\" formControlName=\"numeroInicial\"></label>\r\n        <label>Nome<input formControlName=\"nome\" maxlength=\"100\" placeholder=\"Nome comum aos animais\"></label>\r\n        <label>Peso m\u00E9dio (kg) *<input type=\"number\" min=\"0.01\" step=\"0.01\" formControlName=\"pesoMedio\" placeholder=\"Ex.: 285,50\"></label>\r\n        <label>Esp\u00E9cie *<select formControlName=\"especie\"><option>Bovino</option><option>Equino</option><option>Ovino</option><option>Caprino</option><option>Su\u00EDno</option></select></label>\r\n        <label>Ra\u00E7a<select formControlName=\"raca\"><option value=\"\">Selecione</option><option value=\"Nelore\">Nelore</option><option value=\"Nelorado\">Nelorado</option><option value=\"Nelorada\">Nelorada</option><option value=\"Ccruzado\">Ccruzado</option><option value=\"Cruzada\">Cruzada</option><option value=\"Cruzamento Ind\">Cruzamento Ind</option></select></label>\r\n        <label>Sexo *<select formControlName=\"sexo\"><option value=\"F\">F\u00EAmea</option><option value=\"M\">Macho</option></select></label>\r\n        <label>Data de nascimento<input type=\"date\" formControlName=\"dataNascimento\"></label>\r\n        <label>Idade (meses)<input type=\"number\" [value]=\"idadeMesesLote ?? ''\" readonly aria-readonly=\"true\" placeholder=\"Calculada automaticamente\"><small>Calculada pela data de nascimento.</small></label>\r\n        <label>Faixa et\u00E1ria<input type=\"text\" [value]=\"faixaIdadeLote\" readonly aria-readonly=\"true\" placeholder=\"Calculada automaticamente\"></label>\r\n        <label>Data da compra<input type=\"date\" formControlName=\"dataCompra\"></label>\r\n        <label class=\"full finance-pending\"><span><input type=\"checkbox\" formControlName=\"financeiroPendente\" (change)=\"atualizarConfirmacaoFinanceira()\"> Confirmar valor a pagar posteriormente</span><small>Os animais ser\u00E3o cadastrados agora, sem criar o lan\u00E7amento financeiro. Depois, confirme o valor no Financeiro.</small></label>\r\n        <label>Data de vencimento{{formularioLote.controls.financeiroPendente.value?'':' *'}}<input type=\"date\" formControlName=\"dataVencimentoCompra\"><small>{{formularioLote.controls.financeiroPendente.value?'Pode ser informada posteriormente.':'Ser\u00E1 criada uma obriga\u00E7\u00E3o no financeiro.'}}</small></label>\r\n        <label>Valor total da compra{{formularioLote.controls.financeiroPendente.value?'':' *'}}<input type=\"number\" min=\"0.01\" max=\"9999999999.99\" step=\"0.01\" formControlName=\"valorCompra\" placeholder=\"0,00\"><small>Valor de todos os animais; ser\u00E1 dividido pelo tamanho do lote.</small></label>\r\n        <label>Conta de pagamento{{formularioLote.controls.financeiroPendente.value?'':' *'}}<select formControlName=\"contaPagamentoId\"><option [ngValue]=\"null\">Selecione</option>@for(conta of contasBancarias;track conta.id){<option [ngValue]=\"conta.id\">{{conta.nome}} \u2014 {{conta.banco}}</option>}</select></label>\r\n        <label>Fornecedor *<input formControlName=\"fornecedor\" maxlength=\"150\" placeholder=\"Nome do fornecedor\" required aria-required=\"true\"></label>\r\n        <label>N\u00FAmero da nota fiscal<input formControlName=\"numeroNotaFiscal\" maxlength=\"60\" placeholder=\"Ex.: 12345\"></label>\r\n        <label>Status *<select formControlName=\"status\" required aria-required=\"true\"><option value=\"ATIVO\">Ativo</option><option value=\"VENDIDO\">Vendido</option><option value=\"MORTO\">Morto</option></select></label>\r\n        @if (formularioLote.controls.status.value === 'VENDIDO') { <label>Valor da venda *<input type=\"number\" min=\"0.01\" step=\"0.01\" formControlName=\"valorVenda\"></label><label>Conta de recebimento *<select formControlName=\"contaBancariaId\"><option [ngValue]=\"null\">Selecione</option>@for(conta of contasBancarias;track conta.id){<option [ngValue]=\"conta.id\">{{conta.nome}} \u2014 {{conta.banco}}</option>}</select></label> }\r\n        <label [class.invalid-field]=\"formularioLote.controls.areaProprietarioId.touched && formularioLote.controls.areaProprietarioId.invalid\">Inscri\u00E7\u00E3o do propriet\u00E1rio *<select formControlName=\"areaProprietarioId\" (change)=\"formularioLote.controls.pastoId.setValue(null)\" required><option [ngValue]=\"null\">Selecione a inscri\u00E7\u00E3o</option>@for(area of areas;track area.id){<option [ngValue]=\"area.id\">{{area.nome}} \u2014 {{area.inscricao}}</option>}</select><small class=\"field-error\" *ngIf=\"formularioLote.controls.areaProprietarioId.touched && formularioLote.controls.areaProprietarioId.invalid\">A inscri\u00E7\u00E3o propriet\u00E1ria \u00E9 obrigat\u00F3ria.</small></label>\r\n        <label [class.invalid-field]=\"formularioLote.controls.pastoId.touched && formularioLote.controls.pastoId.invalid\">Pasto de entrada *<select formControlName=\"pastoId\" required [disabled]=\"!formularioLote.controls.areaProprietarioId.value\"><option [ngValue]=\"null\">Selecione o pasto</option>@for (pasto of pastosProprietarioLote; track pasto.id) { <option [ngValue]=\"pasto.id\">{{ pasto.nome }}</option> }</select><small class=\"field-error\" *ngIf=\"formularioLote.controls.pastoId.touched && formularioLote.controls.pastoId.invalid\">O pasto de entrada \u00E9 obrigat\u00F3rio.</small></label>\r\n        <label class=\"full\">Observa\u00E7\u00F5es<textarea rows=\"2\" formControlName=\"observacoes\" placeholder=\"Outras informa\u00E7\u00F5es sobre o lote\"></textarea></label>\r\n      </div>\r\n      <div class=\"batch-preview\">Exemplo dos brincos: <strong>{{ formularioLote.value.prefixoBrinco || 'PREFIXO' }}-{{ (formularioLote.value.numeroInicial || 1).toString().padStart(3, '0') }}</strong> em diante. @if (valorUnitarioLote !== null) { Valor unit\u00E1rio: <strong>{{ valorUnitarioLote | currency:'BRL' }}</strong>. }</div>\r\n      <div class=\"actions\"><button class=\"btn secondary\" type=\"button\" (click)=\"salvarRascunhoLote()\">Salvar para completar depois</button><button class=\"btn secondary\" type=\"button\" (click)=\"adicionarItemNota()\">Adicionar outro item da nota</button><button class=\"btn primary\" type=\"submit\" [disabled]=\"salvando\">{{ salvando ? 'Cadastrando item...' : 'Dar entrada neste item' }}</button></div>\r\n    </form>\r\n    <section class=\"pending-batches\">\r\n      <div class=\"pending-title\"><div><h3>Entradas em lote pendentes</h3><p>Notas lidas ou formul\u00E1rios salvos que ainda n\u00E3o deram entrada nos animais.</p></div><strong>{{rascunhosLote.length}}</strong></div>\r\n      @for(rascunho of rascunhosLote;track rascunho.id){\r\n        <article [class.current-draft]=\"rascunho.id===rascunhoLoteAtualId\">\r\n          <div><strong>{{rascunho.dados['fornecedor'] || 'Fornecedor n\u00E3o identificado'}}</strong><span>{{rascunho.arquivo}} \u00B7 {{rascunho.criadoEm|date:'dd/MM/yyyy HH:mm'}}</span></div>\r\n          <div class=\"pending-data\"><span>Nota <b>{{rascunho.dados['numeroNotaFiscal'] || '\u2014'}}</b></span><span>Quantidade <b>{{rascunho.dados['quantidade'] || '\u2014'}}</b></span><span>Valor <b>{{rascunho.dados['valorCompra'] ? ($any(rascunho.dados['valorCompra'])|currency:'BRL') : 'Pendente'}}</b></span></div>\r\n          <div class=\"pending-actions\"><button class=\"btn secondary\" type=\"button\" (click)=\"editarRascunhoLote(rascunho.id)\">Completar dados</button><button class=\"btn danger-button\" type=\"button\" (click)=\"excluirRascunhoLote(rascunho.id)\">Excluir</button></div>\r\n        </article>\r\n      }@empty{<div class=\"pending-empty\">Nenhuma entrada em lote aguardando confirma\u00E7\u00E3o.</div>}\r\n    </section>\r\n  </section>\r\n\r\n  <section class=\"card form-card\" id=\"cadastro-animais\" [hidden]=\"paginaAtiva !== 'cadastro-animais'\">\n    @if (exibindoFormularioAnimal) {\n    <div class=\"section-title\"><div><h2>{{ editandoId ? 'Editar animal' : 'Novo animal' }}</h2><p>Os campos marcados com * s\u00E3o obrigat\u00F3rios.</p></div></div>\n    <form [formGroup]=\"formulario\" (ngSubmit)=\"salvar()\">\r\n      @if (tentouSalvar && camposObrigatoriosPendentes.length) {\r\n        <div class=\"validation-summary\" role=\"alert\">\r\n          <strong>Revise o formul\u00E1rio antes de salvar.</strong>\r\n          <span>Campos obrigat\u00F3rios pendentes: {{ camposObrigatoriosPendentes.join(', ') }}.</span>\r\n        </div>\r\n      }\r\n      <div class=\"form-grid\">\r\n        <label [class.invalid-field]=\"formulario.controls.brinco.touched && formulario.controls.brinco.invalid\">Brinco *<input formControlName=\"brinco\" placeholder=\"Ex.: BR-001\" required aria-required=\"true\"><small class=\"field-error\" *ngIf=\"formulario.controls.brinco.touched && formulario.controls.brinco.invalid\">O n\u00FAmero do brinco \u00E9 obrigat\u00F3rio.</small></label>\r\n        <label>Nome<input formControlName=\"nome\" placeholder=\"Nome do animal\"></label>\r\n        <label [class.invalid-field]=\"formulario.controls.especie.touched && formulario.controls.especie.invalid\">Esp\u00E9cie *<select formControlName=\"especie\" required aria-required=\"true\"><option>Bovino</option><option>Equino</option><option>Ovino</option><option>Caprino</option><option>Su\u00EDno</option></select><small class=\"field-error\" *ngIf=\"formulario.controls.especie.touched && formulario.controls.especie.invalid\">A esp\u00E9cie \u00E9 obrigat\u00F3ria.</small></label>\r\n        <label>Ra\u00E7a<select formControlName=\"raca\"><option value=\"\">Selecione</option><option value=\"Nelore\">Nelore</option><option value=\"Nelorado\">Nelorado</option><option value=\"Nelorada\">Nelorada</option><option value=\"Ccruzado\">Ccruzado</option><option value=\"Cruzada\">Cruzada</option><option value=\"Cruzamento Ind\">Cruzamento Ind</option></select></label>\r\n        <label [class.invalid-field]=\"formulario.controls.sexo.touched && formulario.controls.sexo.invalid\">Sexo *<select formControlName=\"sexo\" required aria-required=\"true\"><option value=\"F\">F\u00EAmea</option><option value=\"M\">Macho</option></select><small class=\"field-error\" *ngIf=\"formulario.controls.sexo.touched && formulario.controls.sexo.invalid\">O sexo \u00E9 obrigat\u00F3rio.</small></label>\n        <label [class.invalid-field]=\"formulario.controls.origem.touched && formulario.controls.origem.invalid\">Origem do animal *<select formControlName=\"origem\" required (change)=\"alterarOrigemAnimal()\"><option value=\"COMPRA\">Compra</option><option value=\"NASCIMENTO\">Nascimento na fazenda</option><option value=\"DOACAO\">Doa\u00E7\u00E3o</option></select><small>Somente a origem Compra gera movimenta\u00E7\u00E3o financeira.</small></label>\n        <label>Data de nascimento<input type=\"date\" formControlName=\"dataNascimento\"></label>\r\n        <label>Idade (meses)<input type=\"number\" [value]=\"idadeMeses ?? ''\" readonly aria-readonly=\"true\" placeholder=\"Calculada automaticamente\"><small>Calculada pela data de nascimento.</small></label>\r\n        <label>Faixa et\u00E1ria<input type=\"text\" [value]=\"faixaIdade\" readonly aria-readonly=\"true\" placeholder=\"Calculada automaticamente\"></label>\r\n        @if(formulario.controls.origem.value==='COMPRA'){\n          <label>Data da compra *<input type=\"date\" formControlName=\"dataCompra\" required></label>\n          @if (!editandoId) { <label>Data de vencimento *<input type=\"date\" formControlName=\"dataVencimentoCompra\" required aria-required=\"true\"><small>Ser\u00E1 criada uma obriga\u00E7\u00E3o no financeiro.</small></label> }\n          <label>Valor da compra *<input type=\"number\" min=\"0.01\" max=\"9999999999.99\" step=\"0.01\" formControlName=\"valorCompra\" placeholder=\"0,00\" required aria-required=\"true\"></label>\n          @if (!editandoId) { <label>Conta de pagamento *<select formControlName=\"contaPagamentoId\" required aria-required=\"true\"><option [ngValue]=\"null\">Selecione</option>@for(conta of contasBancarias;track conta.id){<option [ngValue]=\"conta.id\">{{conta.nome}} \u2014 {{conta.banco}}</option>}</select></label> }\n          <label>Fornecedor *<input formControlName=\"fornecedor\" maxlength=\"150\" placeholder=\"Nome do fornecedor\" required aria-required=\"true\"></label>\n          <label>N\u00FAmero da nota fiscal<input formControlName=\"numeroNotaFiscal\" maxlength=\"60\" placeholder=\"Ex.: 12345\"></label>\n        }\n        <label>Peso (kg)<input type=\"number\" min=\"0.01\" step=\"0.01\" formControlName=\"peso\" placeholder=\"0,00\"></label>\r\n        <label [class.invalid-field]=\"formulario.controls.status.touched && formulario.controls.status.invalid\">Status *<select formControlName=\"status\" required aria-required=\"true\"><option value=\"ATIVO\">Ativo</option><option value=\"VENDIDO\">Vendido</option><option value=\"MORTO\">Morto</option></select><small class=\"field-error\" *ngIf=\"formulario.controls.status.touched && formulario.controls.status.invalid\">O status \u00E9 obrigat\u00F3rio.</small></label>\r\n        @if (formulario.controls.status.value === 'VENDIDO') { <label>Valor da venda *<input type=\"number\" min=\"0.01\" step=\"0.01\" formControlName=\"valorVenda\"></label><label>Conta de recebimento *<select formControlName=\"contaBancariaId\"><option [ngValue]=\"null\">Selecione</option>@for(conta of contasBancarias;track conta.id){<option [ngValue]=\"conta.id\">{{conta.nome}} \u2014 {{conta.banco}}</option>}</select></label> }\r\n        <label>Inscri\u00E7\u00E3o do produtor *<select formControlName=\"areaId\" (change)=\"formulario.controls.pastoId.setValue(null)\" required><option [ngValue]=\"null\">Selecione a inscri\u00E7\u00E3o</option>@for(area of areas;track area.id){<option [ngValue]=\"area.id\">{{area.nome}} \u2014 {{area.inscricao}}</option>}</select></label>\r\n        <label [class.invalid-field]=\"formulario.controls.pastoId.touched && formulario.controls.pastoId.invalid\">Pasto *<select formControlName=\"pastoId\" required [disabled]=\"!formulario.controls.areaId.value\"><option [ngValue]=\"null\">Selecione o pasto</option>@for (pasto of pastosProprietarioAnimal; track pasto.id) { <option [ngValue]=\"pasto.id\">{{ pasto.nome }}</option> }</select><small class=\"field-error\" *ngIf=\"formulario.controls.pastoId.touched && formulario.controls.pastoId.invalid\">O pasto \u00E9 obrigat\u00F3rio.</small></label>\r\n        <label class=\"full\">Observa\u00E7\u00F5es<textarea formControlName=\"observacoes\" rows=\"3\" placeholder=\"Informa\u00E7\u00F5es adicionais\"></textarea></label>\r\n      </div>\n      <div class=\"actions\">\n        <button type=\"button\" class=\"btn secondary\" (click)=\"cancelarEdicao()\">Cancelar</button>\n        <button class=\"btn primary\" type=\"submit\" [disabled]=\"salvando\">{{ salvando ? 'Salvando...' : (editandoId ? 'Salvar altera\u00E7\u00F5es' : 'Cadastrar animal') }}</button>\n      </div>\n    </form>\n    } @else {\n    <div class=\"maintenance-list animal-list-only\">\n      <div class=\"list-header\"><div><h2>Visualizar ou alterar animais</h2><p>Inclui animais cadastrados individualmente e por lote.</p></div><div class=\"animal-list-tools\"><form class=\"search\" (ngSubmit)=\"listar()\"><input name=\"buscaCadastro\" [(ngModel)]=\"busca\" [ngModelOptions]=\"{standalone: true}\" placeholder=\"Buscar por brinco, nome, fornecedor ou nota fiscal\"><button class=\"btn secondary\">Buscar</button></form><button class=\"btn primary\" type=\"button\" (click)=\"novoAnimal()\">+ Novo Animal</button></div></div>\n      <div class=\"table-wrap\"><table>\r\n        <thead><tr><th>Animal</th><th>\u00C1rea / pasto</th><th>Esp\u00E9cie / ra\u00E7a</th><th>Data de aquisi\u00E7\u00E3o</th><th>Nota fiscal</th><th class=\"right\">Quantidade</th><th class=\"right\">Valor</th><th>Status</th><th class=\"right\">Op\u00E7\u00F5es</th></tr></thead>\r\n        <tbody>@for (grupo of gruposAnimais; track grupo.chave) {\r\n          @if (grupo.ehLote) {\r\n            <tr class=\"batch-row\"><td><button class=\"batch-toggle\" type=\"button\" (click)=\"alternarLote(grupo.chave)\" [attr.aria-expanded]=\"lotesAbertos.has(grupo.chave)\" [attr.aria-label]=\"lotesAbertos.has(grupo.chave) ? 'Fechar lote' : 'Abrir lote'\">{{ lotesAbertos.has(grupo.chave) ? '\u25BE' : '\u25B8' }}</button><strong>Lote {{ grupo.prefixo }}</strong></td><td>{{ grupo.animais[0].areaNome }}<small>{{ grupo.animais[0].pastoNome }}</small></td><td>{{ grupo.animais[0].especie }}<small>{{ grupo.animais[0].raca || 'Ra\u00E7a n\u00E3o informada' }}</small></td><td>{{grupo.animais[0].dataCompra?(grupo.animais[0].dataCompra|date:'dd/MM/yyyy'):'\u2014'}}</td><td>{{grupo.animais[0].numeroNotaFiscal||'\u2014'}}</td><td class=\"right\"><strong>{{grupo.animais.length}}</strong></td><td class=\"right\">{{ valorTotalGrupo(grupo.animais) !== null ? (valorTotalGrupo(grupo.animais) | currency:'BRL') : '\u2014' }}<small>Valor total do lote</small></td><td><span class=\"badge ativo\">Lote</span></td><td></td></tr>\r\n          }\r\n          @if (!grupo.ehLote || lotesAbertos.has(grupo.chave)) {\r\n            @for (animal of grupo.animais; track animal.id) {\r\n              <tr [class.batch-animal-row]=\"grupo.ehLote\"><td><strong>{{ animal.nome || 'Sem nome' }}</strong><small>Brinco {{ animal.brinco }}</small></td><td>{{ animal.areaNome }}<small>{{ animal.pastoNome }}</small></td><td>{{ animal.especie }}<small>{{ animal.raca || 'Ra\u00E7a n\u00E3o informada' }}</small></td><td>{{animal.dataCompra?(animal.dataCompra|date:'dd/MM/yyyy'):'\u2014'}}</td><td>{{animal.numeroNotaFiscal||'\u2014'}}</td><td class=\"right\">1</td><td class=\"right\">{{ animal.valorCompra !== null && animal.valorCompra !== undefined ? (animal.valorCompra | currency:'BRL') : '\u2014' }}</td><td><span class=\"badge\" [class]=\"'badge ' + animal.status.toLowerCase()\">{{ statusLabel(animal.status) }}</span></td><td class=\"right row-actions\"><button type=\"button\" (click)=\"visualizarAnimal(animal)\">{{ animalVisualizadoId === animal.id ? 'Ocultar' : 'Visualizar' }}</button><button type=\"button\" (click)=\"editar(animal)\">Alterar</button><button class=\"danger\" type=\"button\" (click)=\"excluir(animal)\">Excluir</button></td></tr>\r\n              @if (animalVisualizadoId === animal.id) { <tr class=\"animal-details\"><td colspan=\"9\"><div><span><small>Sexo</small><strong>{{ animal.sexo === 'F' ? 'F\u00EAmea' : 'Macho' }}</strong></span><span><small>Nascimento</small><strong>{{ animal.dataNascimento ? (animal.dataNascimento | date:'dd/MM/yyyy') : 'N\u00E3o informado' }}</strong></span><span><small>Idade</small><strong>{{ idadeMesesAnimal(animal) !== null ? idadeMesesAnimal(animal) + ' meses' : 'N\u00E3o informada' }}</strong></span><span><small>Faixa et\u00E1ria</small><strong>{{ faixaIdadeAnimal(animal) || 'N\u00E3o informada' }}</strong></span><span><small>Data da compra</small><strong>{{ animal.dataCompra ? (animal.dataCompra | date:'dd/MM/yyyy') : 'N\u00E3o informada' }}</strong></span><span><small>Valor unit\u00E1rio</small><strong>{{ animal.valorCompra ? (animal.valorCompra | currency:'BRL') : 'N\u00E3o informado' }}</strong></span><span><small>Fornecedor</small><strong>{{ animal.fornecedor || 'N\u00E3o informado' }}</strong></span><span><small>Nota fiscal</small><strong>{{ animal.numeroNotaFiscal || 'N\u00E3o informada' }}</strong></span><span><small>Peso</small><strong>{{ animal.peso ? (animal.peso | number:'1.0-2') + ' kg' : 'N\u00E3o informado' }}</strong></span><span><small>Inscri\u00E7\u00E3o</small><strong>{{ animal.inscricao }}</strong></span><span class=\"detail-observation\"><small>Observa\u00E7\u00F5es</small><strong>{{ animal.observacoes || 'Nenhuma observa\u00E7\u00E3o' }}</strong></span></div></td></tr> }\r\n            }\r\n          }\r\n        } @empty { <tr><td colspan=\"9\" class=\"empty\">{{ carregando ? 'Carregando...' : 'Nenhum animal encontrado.' }}</td></tr> }</tbody>\r\n      </table></div>\n    </div>\n    }\n  </section>\n\r\n  <section class=\"card report-card stock-control\" id=\"controle-animais\" [hidden]=\"paginaAtiva !== 'controle-animais'\">\r\n    <div class=\"list-header report-heading\"><div><h2>Controle de animais</h2><p>Quantidade di\u00E1ria de compras, vendas e saldo acumulado do rebanho.</p></div></div>\r\n    <form class=\"report-filters\" (ngSubmit)=\"gerarControleAnimais()\"><label>Data inicial<input type=\"date\" name=\"controleInicio\" [(ngModel)]=\"filtroControleInicio\" required></label><label>Data final<input type=\"date\" name=\"controleFim\" [(ngModel)]=\"filtroControleFim\" required></label><button class=\"btn primary\" type=\"submit\" [disabled]=\"carregandoControle\">{{carregandoControle?'Gerando...':'Filtrar per\u00EDodo'}}</button><p class=\"filter-help\">O saldo anterior considera todas as compras e vendas anteriores \u00E0 data inicial.</p></form>\r\n    @if(erroControle){<div class=\"alert error\">{{erroControle}}</div>}\r\n    @if(controleAnimais){<div class=\"stock-opening\"><span>Saldo anterior ao per\u00EDodo</span><strong>{{controleAnimais.saldoAnterior}}</strong><small>animal(is)</small></div><div class=\"table-wrap\"><table class=\"stock-table\"><thead><tr><th>Data</th><th class=\"right\">Entradas (compras)</th><th class=\"right\">Sa\u00EDdas (vendas)</th><th class=\"right\">Saldo final do dia</th></tr></thead><tbody>@for(linha of controleAnimais.linhas;track linha.data){<tr><td>{{linha.data|date:'dd/MM/yyyy'}}</td><td class=\"right stock-in\">{{linha.entradas}}</td><td class=\"right stock-out\">{{linha.saidas}}</td><td class=\"right\"><strong>{{linha.saldo}}</strong></td></tr>}@empty{<tr><td colspan=\"4\" class=\"empty\">Nenhuma movimenta\u00E7\u00E3o no per\u00EDodo informado.</td></tr>}</tbody></table></div><div class=\"stock-detail-action\"><button class=\"btn secondary\" type=\"button\" (click)=\"exibirControleFaixas=!exibirControleFaixas\">{{exibirControleFaixas?'Ocultar saldo por sexo e idade':'Ver saldo por sexo e idade'}}</button></div>@if(exibirControleFaixas){<div class=\"table-wrap\"><table class=\"stock-age-table\"><thead><tr><th>Data</th><th>Machos por faixa et\u00E1ria</th><th>F\u00EAmeas por faixa et\u00E1ria</th><th class=\"right\">Saldo final do dia</th></tr></thead><tbody>@for(linha of controleAnimais.linhas;track linha.data){<tr><td>{{linha.data|date:'dd/MM/yyyy'}}</td><td>{{resumoFaixasControle(linha.machos)}}</td><td>{{resumoFaixasControle(linha.femeas)}}</td><td class=\"right\"><strong>{{linha.saldo}}</strong></td></tr>}@empty{<tr><td colspan=\"4\" class=\"empty\">Nenhuma movimenta\u00E7\u00E3o no per\u00EDodo informado.</td></tr>}</tbody></table></div>}}\r\n  </section>\r\n\r\n  <section class=\"card report-card\" id=\"estoque-inscricao\" [hidden]=\"paginaAtiva !== 'estoque-inscricao'\">\n    <div class=\"list-header report-heading\"><div><h2>Estoque por Inscri\u00E7\u00E3o</h2><p>Gado ativo separado por sexo e faixa de idade em cada inscri\u00E7\u00E3o.</p></div></div>\r\n    <div class=\"report-total\"><span>Total em estoque</span><strong>{{totalEstoqueInscricoes}}</strong><small>animal(is) ativo(s)</small></div>\r\n    <div class=\"registration-stock-grid\">\r\n    @for (estoque of estoquePorInscricao; track estoque.areaId) {\r\n      <div class=\"report-section registration-stock-block\">\r\n        <div class=\"registration-stock-header\"><span><small>Inscri\u00E7\u00E3o</small><h3>{{estoque.inscricao}}</h3><p>{{estoque.areaNome}}</p></span><strong>{{estoque.total}}<small>animais</small></strong></div>\r\n        <div class=\"table-wrap\"><table class=\"stock-age-table\">\r\n          <thead><tr><th>Faixa de idade</th><th class=\"right\">F\u00EAmeas</th><th class=\"right\">Machos</th><th class=\"right\">Total</th></tr></thead>\r\n          <tbody>@for (faixa of estoque.faixas; track faixa.faixa) {<tr><td><strong>{{faixa.faixa}}</strong></td><td class=\"right\">{{faixa.femeas}}</td><td class=\"right\">{{faixa.machos}}</td><td class=\"right\"><strong>{{faixa.total}}</strong></td></tr>}</tbody>\r\n          <tfoot><tr><td><strong>Total da inscri\u00E7\u00E3o</strong></td><td class=\"right\"><strong>{{estoque.femeas}}</strong></td><td class=\"right\"><strong>{{estoque.machos}}</strong></td><td class=\"right\"><strong>{{estoque.total}}</strong></td></tr></tfoot>\r\n        </table></div>\r\n      </div>\r\n    } @empty {<p class=\"empty\">Nenhum animal ativo encontrado nas inscri\u00E7\u00F5es.</p>}\r\n    @if (estoqueTodasInscricoes.total > 0) {\r\n      <div class=\"report-section registration-stock-block registration-stock-all\">\r\n        <div class=\"registration-stock-header\"><span><small>Consolidado geral</small><h3>Todas as Inscri\u00E7\u00F5es</h3><p>Estoque ativo de toda a propriedade</p></span><strong>{{estoqueTodasInscricoes.total}}<small>animais</small></strong></div>\r\n        <div class=\"table-wrap\"><table class=\"stock-age-table\">\r\n          <thead><tr><th>Faixa de idade</th><th class=\"right\">F\u00EAmeas</th><th class=\"right\">Machos</th><th class=\"right\">Total</th></tr></thead>\r\n          <tbody>@for (faixa of estoqueTodasInscricoes.faixas; track faixa.faixa) {<tr><td><strong>{{faixa.faixa}}</strong></td><td class=\"right\">{{faixa.femeas}}</td><td class=\"right\">{{faixa.machos}}</td><td class=\"right\"><strong>{{faixa.total}}</strong></td></tr>}</tbody>\r\n          <tfoot><tr><td><strong>Total geral</strong></td><td class=\"right\"><strong>{{estoqueTodasInscricoes.femeas}}</strong></td><td class=\"right\"><strong>{{estoqueTodasInscricoes.machos}}</strong></td><td class=\"right\"><strong>{{estoqueTodasInscricoes.total}}</strong></td></tr></tfoot>\r\n        </table></div>\r\n      </div>\r\n    }\r\n    </div>\r\n  </section>\n\n  <app-pesagem-animais id=\"pesagem-animais\" [hidden]=\"paginaAtiva !== 'pesagem-animais'\" [animais]=\"animais\" [areas]=\"areas\" />\n\r\n  <section class=\"card report-card\" id=\"relatorio-pastos\" [hidden]=\"paginaAtiva !== 'relatorio-pastos'\">\r\n    <div class=\"list-header report-heading\"><div><h2>Estoque de Gado por Pasto</h2><p>Consolidado por pasto e hist\u00F3rico de movimenta\u00E7\u00F5es</p></div></div>\r\n    <form class=\"report-filters\" (ngSubmit)=\"gerarRelatorios()\">\r\n      <label>\u00C1rea / inscri\u00E7\u00E3o<select name=\"areaRelatorio\" [(ngModel)]=\"filtroRelatorio.areaId\"><option [ngValue]=\"null\">Todas as inscri\u00E7\u00F5es</option>@for (area of areas; track area.id) { <option [ngValue]=\"area.id\">{{ area.nome }} \u2014 {{ area.inscricao }}</option> }</select></label>\r\n      <label>Data inicial<input type=\"date\" name=\"dataInicio\" [(ngModel)]=\"filtroRelatorio.dataInicio\"></label>\r\n      <label>Data final<input type=\"date\" name=\"dataFim\" [(ngModel)]=\"filtroRelatorio.dataFim\"></label>\r\n      <button class=\"btn primary\" type=\"submit\">Gerar relat\u00F3rio</button>\r\n      <p class=\"filter-help\">Sem filtros, o relat\u00F3rio consolida automaticamente todas as \u00E1reas e inscri\u00E7\u00F5es.</p>\r\n    </form>\r\n    <div class=\"report-total\"><span>Total na sele\u00E7\u00E3o</span><strong>{{ totalConsolidado }}</strong><small>animal(is)</small></div>\r\n    <div class=\"report-section\"><h3>Consolidado por pasto</h3><div class=\"table-wrap\"><table>\r\n      <thead><tr><th>Pasto</th><th>F\u00EAmeas por idade</th><th>Machos por idade</th><th class=\"right\">Total</th><th class=\"right\">Animais</th></tr></thead>\r\n      <tbody>@for (pasto of consolidadoPorPasto; track pasto.pastoId) {\r\n          <tr>\r\n            <td><strong>{{ pasto.pastoNome }}</strong></td><td class=\"age-summary-cell\">@for (item of resumoIdadePastoTabela(pasto.pastoId, 'F'); track item.faixa) { <span>{{ item.faixa }}: <b>{{ item.total }}</b></span> } @empty { <span>\u2014</span> }</td><td class=\"age-summary-cell\">@for (item of resumoIdadePastoTabela(pasto.pastoId, 'M'); track item.faixa) { <span>{{ item.faixa }}: <b>{{ item.total }}</b></span> } @empty { <span>\u2014</span> }</td><td class=\"right\"><strong>{{ pasto.total }}</strong></td><td class=\"right\"><button class=\"view-animals\" type=\"button\" (click)=\"visualizarAnimaisPasto(pasto)\">{{ pastoRelatorioExpandidoId === pasto.pastoId.toString() ? 'Fechar' : 'Abrir animais' }}</button></td>\r\n          </tr>\r\n          @if (pastoRelatorioExpandidoId === pasto.pastoId.toString()) {\r\n            <tr class=\"area-details\"><td colspan=\"5\"><h4 class=\"animal-relation-title\">Rela\u00E7\u00E3o dos animais <b>{{ animaisPastoRelatorio.length }}</b></h4><div class=\"area-animal-list\">\r\n              @if (carregandoAnimaisPastoRelatorio) { <p>Carregando animais...</p> }\r\n              @for (animal of animaisPastoRelatorio; track animal.id) { <article><span><strong>{{ animal.nome || 'Sem nome' }}</strong><small>Brinco {{ animal.brinco }}</small></span><span><small>Sexo</small><strong>{{ animal.sexo === 'M' ? 'Macho' : 'F\u00EAmea' }}</strong></span><span><small>Idade</small><strong>{{ idadeMesesAnimal(animal) !== null ? idadeMesesAnimal(animal) + ' meses' : 'N\u00E3o informada' }}</strong></span><span><small>Faixa et\u00E1ria</small><strong>{{ faixaIdadeAnimal(animal) || 'N\u00E3o informada' }}</strong></span></article> }\r\n              @if (!carregandoAnimaisPastoRelatorio && !animaisPastoRelatorio.length) { <p>Nenhum animal vinculado a este pasto.</p> }\r\n            </div></td></tr>\r\n          }\r\n      } @empty { <tr><td colspan=\"5\" class=\"empty\">Nenhum pasto encontrado para o filtro.</td></tr> }</tbody>\r\n    </table></div></div>\r\n    <div class=\"history-toggle\"><button class=\"btn secondary\" type=\"button\" (click)=\"alternarHistorico()\">{{ historicoVisivel ? 'Ocultar hist\u00F3rico de movimenta\u00E7\u00F5es' : 'Visualizar hist\u00F3rico de movimenta\u00E7\u00F5es' }}</button></div>\r\n    @if (historicoVisivel) {\r\n    <div class=\"report-section\"><h3>Hist\u00F3rico de movimenta\u00E7\u00F5es</h3><div class=\"table-wrap\"><table class=\"movement-table\">\r\n      <thead><tr><th>Data</th><th>Animal</th><th class=\"right\">Valor da compra</th><th>Origem</th><th>Destino</th><th>Movimenta\u00E7\u00E3o</th></tr></thead>\r\n      <tbody>@for (item of historico; track item.id) { <tr><td>{{ item.movimentadoEm | date:'dd/MM/yyyy HH:mm' }}</td><td><strong>{{ item.animalNome || 'Sem nome' }}</strong><small>Brinco {{ item.brinco }}</small></td><td class=\"right\">{{ item.valorCompra !== null && item.valorCompra !== undefined ? (item.valorCompra | currency:'BRL') : '\u2014' }}</td><td>{{ item.pastoOrigem || '\u2014' }}<small>{{ item.inscricaoOrigem || '' }}</small></td><td>{{ item.pastoDestino || '\u2014' }}<small>{{ item.inscricaoDestino || '' }}</small></td><td>{{ item.observacao }}</td></tr> } @empty { <tr><td colspan=\"6\" class=\"empty\">Nenhuma movimenta\u00E7\u00E3o encontrada no per\u00EDodo.</td></tr> }</tbody>\r\n    </table></div></div>\r\n    }\r\n  </section>\r\n\r\n  <section class=\"finance-page\" id=\"financeiro\" [hidden]=\"paginaAtiva !== 'financeiro-contas' && paginaAtiva !== 'financeiro-lancamentos' && paginaAtiva !== 'financeiro-investimentos' && paginaAtiva !== 'financeiro-fluxo' && paginaAtiva !== 'financeiro-extrato' && paginaAtiva !== 'financeiro-dre' && paginaAtiva !== 'financeiro-demonstrativo-vendas' && paginaAtiva !== 'financeiro-trava'\">\n    @if(erroFinanceiro){<div class=\"alert error finance-feedback\" role=\"alert\">{{erroFinanceiro}}</div>}\r\n    @if(mensagemFinanceiro){<div class=\"alert success finance-feedback\" role=\"status\">{{mensagemFinanceiro}}</div>}\r\n    <section class=\"card form-card\" id=\"financeiro-contas\" [hidden]=\"paginaAtiva !== 'financeiro-contas'\"><div class=\"section-title\"><h2>{{editandoContaId?'Alterar conta banc\u00E1ria':'Nova conta banc\u00E1ria'}}</h2><p>Cadastre ou altere banco, ag\u00EAncia, conta e saldo inicial.</p></div><form [formGroup]=\"formularioConta\" (ngSubmit)=\"salvarConta()\"><div class=\"form-grid\"><label>Nome da conta *<input formControlName=\"nome\"></label><label>Banco *<input formControlName=\"banco\"></label><label>Ag\u00EAncia<input formControlName=\"agencia\"></label><label>Conta<input formControlName=\"conta\"></label><label>Saldo inicial<input type=\"number\" step=\"0.01\" formControlName=\"saldoInicial\"></label><label class=\"principal-account-option\"><input type=\"checkbox\" formControlName=\"principal\"><span><strong>Principal</strong><small>Usar como padr\u00E3o em novos lan\u00E7amentos financeiros.</small></span></label></div><div class=\"actions\">@if(editandoContaId){<button class=\"btn secondary\" type=\"button\" (click)=\"cancelarEdicaoConta()\">Cancelar</button>}<button class=\"btn primary\">{{editandoContaId?'Salvar altera\u00E7\u00F5es':'Salvar conta'}}</button></div></form><div class=\"account-cards\">@for(conta of contasBancarias;track conta.id){<article><span>{{conta.banco}}</span><strong>{{conta.nome}} @if(conta.principal){<em class=\"principal-account-badge\">Principal</em>}</strong><small>Ag. {{conta.agencia||'\u2014'}} \u00B7 Conta {{conta.conta||'\u2014'}}</small><b>{{conta.saldo|currency:'BRL'}}</b><button type=\"button\" (click)=\"editarConta(conta)\">Alterar dados</button></article>}</div></section>\n    <div class=\"finance-lancamentos-page\" [hidden]=\"paginaAtiva !== 'financeiro-lancamentos'\">\r\n    <div class=\"finance-summary\" [hidden]=\"exibindoFormularioLancamento\"><article><span>Saldo total</span><strong>{{saldoTotal|currency:'BRL'}}</strong></article><article><span>Contas banc\u00E1rias</span><strong>{{contasBancarias.length}}</strong></article><article><span>Lan\u00E7amentos</span><strong>{{lancamentosFinanceiros.length}}</strong></article></div>\n    <div class=\"finance-forms\" [hidden]=\"!exibindoFormularioLancamento\">\n      <section class=\"card form-card\" id=\"formulario-lancamento\"><div class=\"section-title\"><h2>{{editandoLancamentoId?'Editar lan\u00E7amento':'Novo lan\u00E7amento'}}</h2><p>\u00C1rea obrigat\u00F3ria para receitas; opcional para despesas.</p></div><form [formGroup]=\"formularioLancamento\" (ngSubmit)=\"salvarLancamento()\"><div class=\"form-grid finance-grid\">\r\n        <label>Conta banc\u00E1ria *<select formControlName=\"contaBancariaId\"><option [ngValue]=\"null\">Selecione</option>@for(conta of contasBancarias;track conta.id){<option [ngValue]=\"conta.id\">{{conta.nome}}</option>}</select></label>\r\n        <label>Tipo *<select formControlName=\"tipo\" (change)=\"formularioLancamento.controls.categoria.setValue(''); formularioLancamento.controls.descricao.setValue('')\"><option value=\"SAIDA\">Despesa</option><option value=\"ENTRADA\">Receita</option><option value=\"COMPRA_GADO\">Compra de gado</option></select></label>\r\n        <label>Categoria * @if(formularioLancamento.controls.tipo.value==='ENTRADA'){<select formControlName=\"categoria\"><option value=\"\">Selecione</option><option>Venda de animais</option><option>Bezerra</option><option>Novilha</option><option>Vaca</option><option>Bezerro</option><option>Garrote</option><option>Boi</option></select>}@else if(formularioLancamento.controls.tipo.value==='COMPRA_GADO'){<select formControlName=\"categoria\"><option value=\"\">Selecione</option><option>Aquisi\u00E7\u00E3o de animais</option><option>Bezerro</option><option>Bezerra</option><option>Garrote</option><option>Novilha</option><option>Vaca</option><option>Boi</option></select>}@else{<select formControlName=\"categoria\"><option value=\"\">Selecione</option>@for(categoria of categoriasDespesa;track categoria.id){<option [value]=\"categoria.nome\">{{categoria.nome}}</option>}</select>}</label>\r\n        <label>Subcategoria (opcional)<input formControlName=\"subcategoria\" maxlength=\"100\" placeholder=\"Ex.: Arrendamento \u2014 Jo\u00E3o\"><small>Ser\u00E1 repetida em todos os meses programados.</small></label>\r\n        @if(formularioLancamento.controls.tipo.value==='SAIDA'){<label class=\"new-category\"><span>{{selecionandoCategoriaDespesa?'Editar categoria de despesa':'Nova categoria de despesa'}}</span>@if(selecionandoCategoriaDespesa){<select name=\"categoriaParaEditar\" [(ngModel)]=\"categoriaDespesaSelecionadaId\" [ngModelOptions]=\"{standalone:true}\" (ngModelChange)=\"selecionarCategoriaDespesaParaEditar()\"><option [ngValue]=\"null\">Escolha a categoria que deseja editar</option>@for(categoria of categoriasDespesa;track categoria.id){<option [ngValue]=\"categoria.id\">{{categoria.nome}}</option>}</select>}<div><input name=\"novaCategoria\" [(ngModel)]=\"novaCategoriaDespesa\" [ngModelOptions]=\"{standalone:true}\" maxlength=\"60\" [placeholder]=\"selecionandoCategoriaDespesa?'Escolha acima e altere o nome':'Ex.: Energia el\u00E9trica'\" [disabled]=\"selecionandoCategoriaDespesa&&!editandoCategoriaDespesaId\"><button class=\"btn secondary\" type=\"button\" (click)=\"salvarCategoriaDespesa()\" [disabled]=\"selecionandoCategoriaDespesa&&!editandoCategoriaDespesaId\">{{selecionandoCategoriaDespesa?'Salvar altera\u00E7\u00E3o':'Criar'}}</button></div><div class=\"category-edit-actions\">@if(!selecionandoCategoriaDespesa){<button type=\"button\" (click)=\"editarCategoriaDespesa()\">Editar categoria</button>}@else{<button type=\"button\" (click)=\"cancelarEdicaoCategoriaDespesa()\">Cancelar edi\u00E7\u00E3o</button>}</div></label>}\r\n        @if(formularioLancamento.controls.tipo.value!=='COMPRA_GADO'){<label>Descri\u00E7\u00E3o * @if(formularioLancamento.controls.tipo.value==='ENTRADA'){<input formControlName=\"descricao\" list=\"descricoes-receita\" placeholder=\"Selecione ou digite\"><datalist id=\"descricoes-receita\"><option value=\"Venda de animais\"></datalist>}@else{<input formControlName=\"descricao\">}</label>}<label>Fornecedor ou cliente *<input formControlName=\"fornecedorCliente\"></label><label>{{formularioLancamento.controls.tipo.value==='COMPRA_GADO'?'Valor total da compra *':'Valor *'}}<input type=\"number\" min=\".01\" step=\".01\" formControlName=\"valor\"></label>\r\n        <label>Data de emiss\u00E3o *<input type=\"date\" formControlName=\"dataLancamento\"></label>\r\n        <label><span class=\"copy-date-title\" role=\"button\" tabindex=\"0\" title=\"Copiar a data de emiss\u00E3o\" (click)=\"copiarEmissaoParaVencimento()\" (keydown.enter)=\"copiarEmissaoParaVencimento()\" (keydown.space)=\"$event.preventDefault(); copiarEmissaoParaVencimento()\">Data de vencimento *</span><input type=\"date\" formControlName=\"dataVencimento\"></label>\n        <label><span class=\"copy-date-title\" role=\"button\" tabindex=\"0\" title=\"Copiar a data de vencimento\" (click)=\"copiarVencimentoParaEfetivacao()\" (keydown.enter)=\"copiarVencimentoParaEfetivacao()\" (keydown.space)=\"$event.preventDefault(); copiarVencimentoParaEfetivacao()\">{{ formularioLancamento.controls.tipo.value === 'ENTRADA' ? 'Data do recebimento' : 'Data do pagamento' }}</span><input id=\"data-efetivacao-lancamento\" type=\"date\" formControlName=\"dataEfetivacao\"><small>Preencha somente quando ocorrer.</small></label>\n        @if(!editandoLancamentoId&&formularioLancamento.controls.tipo.value==='SAIDA'){<label class=\"recurrence-toggle\"><span><input type=\"checkbox\" formControlName=\"recorrente\"> Programar esta despesa por v\u00E1rios meses</span><small>Repete o valor mensalmente, no mesmo dia de vencimento, deixando os pr\u00F3ximos pagamentos em aberto.</small></label>@if(formularioLancamento.controls.recorrente.value){<label>Quantidade de meses *<input type=\"number\" min=\"1\" max=\"120\" formControlName=\"quantidadeParcelas\"><small>Inclui o m\u00EAs do primeiro vencimento.</small></label>}}\r\n        <label>\u00C1rea {{formularioLancamento.controls.tipo.value==='ENTRADA'?'*':'(opcional)'}}<select formControlName=\"areaId\" (change)=\"formularioLancamento.controls.pastoId.setValue(null)\"><option [ngValue]=\"null\">Sem v\u00EDnculo com \u00E1rea</option>@for(area of areas;track area.id){<option [ngValue]=\"area.id\">{{area.nome}} \u2014 {{area.inscricao}}</option>}</select></label>\r\n        <label>Pasto<select formControlName=\"pastoId\" [disabled]=\"!formularioLancamento.controls.areaId.value\"><option [ngValue]=\"null\">Custo geral da \u00E1rea</option>@for(pasto of pastosAreaLancamento;track pasto.id){<option [ngValue]=\"pasto.id\">{{pasto.nome}} \u2014 {{pasto.totalAnimais}} animal(is)</option>}</select><small>@if(formularioLancamento.controls.areaId.value){ {{pastosAreaLancamento.length}} pasto(s) nesta \u00E1rea. }@else{ Selecione uma \u00E1rea primeiro. }</small></label>\r\n      </div><div class=\"actions\"><button class=\"btn secondary\" type=\"button\" (click)=\"cancelarEdicaoLancamento()\">Cancelar</button><button class=\"btn primary\">{{editandoLancamentoId?'Salvar altera\u00E7\u00F5es':'Salvar lan\u00E7amento'}}</button></div></form></section>\n    </div>\n    @if (!exibindoFormularioLancamento) {\n    <div class=\"movement-advanced-filters\"><label>Descri\u00E7\u00E3o<input [(ngModel)]=\"filtroMovimento.texto\" (ngModelChange)=\"aplicarFiltroMovimentos()\" placeholder=\"Buscar descri\u00E7\u00E3o\"></label><label>Fornecedor / cliente<input [(ngModel)]=\"filtroMovimento.fornecedor\" (ngModelChange)=\"aplicarFiltroMovimentos()\" placeholder=\"Buscar nome\"></label><label>Tipo<select [(ngModel)]=\"filtroMovimento.tipo\" (ngModelChange)=\"aplicarFiltroMovimentos()\"><option value=\"TODOS\">Todos</option><option value=\"SAIDA\">Despesa</option><option value=\"ENTRADA\">Receita</option><option value=\"COMPRA_GADO\">Compra de gado</option></select></label><label>Categoria<select [(ngModel)]=\"filtroMovimento.categoria\" (ngModelChange)=\"aplicarFiltroMovimentos()\"><option value=\"\">Todas</option>@for(categoria of categoriasFiltroMovimentos;track categoria){<option [value]=\"categoria\">{{categoria}}</option>}</select></label><label>Vencimento inicial<input type=\"date\" [(ngModel)]=\"filtroMovimento.dataInicio\" (ngModelChange)=\"aplicarFiltroMovimentos()\"></label><label>Vencimento final<input type=\"date\" [(ngModel)]=\"filtroMovimento.dataFim\" (ngModelChange)=\"aplicarFiltroMovimentos()\"></label><label>Valor m\u00EDnimo<input type=\"number\" min=\"0\" [(ngModel)]=\"filtroMovimento.valorMinimo\" (ngModelChange)=\"aplicarFiltroMovimentos()\"></label><label>Valor m\u00E1ximo<input type=\"number\" min=\"0\" [(ngModel)]=\"filtroMovimento.valorMaximo\" (ngModelChange)=\"aplicarFiltroMovimentos()\"></label><button class=\"btn secondary\" type=\"button\" (click)=\"limparFiltrosMovimentos()\">Limpar filtros</button></div>\r\n    <div class=\"movement-status-filter\" role=\"group\" aria-label=\"Filtrar situa\u00E7\u00E3o dos movimentos\"><button class=\"new-launch-button\" type=\"button\" (click)=\"novoLancamento()\">Novo Lan\u00E7amento</button><button type=\"button\" [class.active]=\"filtroSituacaoMovimentos==='TODOS'\" (click)=\"filtrarMovimentos('TODOS')\"><span aria-hidden=\"true\">\u2637</span> Todos</button><button type=\"button\" [class.active]=\"filtroSituacaoMovimentos==='PAGOS'\" (click)=\"filtrarMovimentos('PAGOS')\"><span aria-hidden=\"true\">\u2713</span> Pagos</button><button type=\"button\" [class.active]=\"filtroSituacaoMovimentos==='A_PAGAR'\" (click)=\"filtrarMovimentos('A_PAGAR')\"><span aria-hidden=\"true\">\u25F7</span> A pagar</button><button class=\"print-movements-button\" type=\"button\" (click)=\"imprimirMovimentacoesFinanceiras()\"><span aria-hidden=\"true\">\u25A3</span> Gerar PDF / Imprimir</button></div>\n    <section class=\"card list-card finance-history\"><div class=\"list-header\"><div><h2>Movimenta\u00E7\u00F5es financeiras</h2></div></div><div class=\"table-wrap\"><table><thead><tr><th>Descri\u00E7\u00E3o</th><th>Fornecedor / cliente</th><th>Conta</th><th class=\"payment-date\">Data de vencimento</th><th class=\"right\">Valor</th><th class=\"right\">Op\u00E7\u00F5es</th></tr></thead><tbody>@for(l of lancamentosFinanceiros;track l.id){<tr><td><strong>{{l.descricao}}</strong><small>{{l.categoria}}</small></td><td>{{l.fornecedorCliente||'\u2014'}}</td><td>{{l.contaNome}}</td><td class=\"payment-date\"><strong>{{l.dataVencimento|date:'dd/MM/yyyy'}}</strong><small>{{l.dataEfetivacao?(l.tipo==='ENTRADA'?'Recebido':'Pago'):'Em aberto'}}</small></td><td class=\"right\" [class.finance-out]=\"l.tipo!=='ENTRADA'\" [class.finance-in]=\"l.tipo==='ENTRADA'\">{{l.tipo==='ENTRADA'?'+':'-'}} {{l.valor|currency:'BRL'}}</td><td class=\"right row-actions\"><button type=\"button\" (click)=\"visualizarLancamento(l)\">{{lancamentoVisualizadoId===l.id?'Ocultar':'Visualizar'}}</button><button type=\"button\" (click)=\"editarLancamento(l)\">Editar</button><button class=\"danger\" type=\"button\" (click)=\"excluirLancamento(l)\">Excluir</button></td></tr>@if(lancamentoVisualizadoId===l.id){<tr class=\"animal-details\"><td colspan=\"6\"><div><span><small>Tipo</small><strong>{{l.tipo==='ENTRADA'?'Receita':l.tipo==='COMPRA_GADO'?'Compra de gado':'Despesa'}}</strong></span><span><small>Categoria</small><strong>{{l.categoria}}</strong></span><span><small>Fornecedor / cliente</small><strong>{{l.fornecedorCliente}}</strong></span><span><small>Data de emiss\u00E3o</small><strong>{{l.dataLancamento|date:'dd/MM/yyyy'}}</strong></span><span><small>Data de vencimento</small><strong>{{l.dataVencimento|date:'dd/MM/yyyy'}}</strong></span><span><small>Data de pagamento/recebimento</small><strong>{{l.dataEfetivacao?(l.dataEfetivacao|date:'dd/MM/yyyy'):'Em aberto'}}</strong></span><span><small>Animal</small><strong>{{l.brinco||'Sem v\u00EDnculo'}}</strong></span><span><small>\u00C1rea</small><strong>{{l.areaNome||'Sem v\u00EDnculo'}}</strong></span><span><small>Pasto</small><strong>{{l.pastoNome||'Sem v\u00EDnculo'}}</strong></span></div></td></tr>}}@empty{<tr><td colspan=\"6\" class=\"empty\">Nenhum lan\u00E7amento financeiro.</td></tr>}</tbody><tfoot><tr class=\"movement-list-total\"><td colspan=\"3\"><strong>Total da listagem do per\u00EDodo</strong></td><td><strong>{{lancamentosFinanceiros.length}} registro(s)</strong></td><td class=\"right\" [class.finance-in]=\"totalMovimentosFinanceiros>=0\" [class.finance-out]=\"totalMovimentosFinanceiros<0\"><strong>{{totalMovimentosFinanceiros|currency:'BRL'}}</strong></td><td></td></tr></tfoot></table></div></section>\n    }\n    </div>\n    <section class=\"card list-card finance-investments\" [hidden]=\"paginaAtiva !== 'financeiro-investimentos'\"><div class=\"list-header\"><div><h2>Investimentos por \u00E1rea e pasto</h2><p>Investimentos consolidados e animais por localiza\u00E7\u00E3o</p></div><div class=\"investment-total\"><small>Investimento total</small><strong>{{totalInvestimentos|currency:'BRL'}}</strong></div></div><div class=\"table-wrap\"><table><thead><tr><th>Inscri\u00E7\u00E3o</th><th>\u00C1rea</th><th>Pasto</th><th class=\"right\">Investimento</th><th class=\"right\">An\u00E1lise</th></tr></thead><tbody>@for(custo of custosLocalizacao;track custo.areaId+'-'+custo.pastoId){\n      <tr><td>{{custo.inscricao}}</td><td>{{custo.areaNome}}</td><td>{{custo.pastoNome||'Geral da \u00E1rea'}}</td><td class=\"right\"><strong>{{custo.custo|currency:'BRL'}}</strong></td><td class=\"right\"><button class=\"view-animals\" type=\"button\" (click)=\"analisarAnimaisCusto(custo)\">{{localizacaoFinanceiraAberta===(custo.areaId+'-'+(custo.pastoId??'area'))?'Ocultar animais':'Visualizar animais'}}</button></td></tr>\n      @if(localizacaoFinanceiraAberta===(custo.areaId+'-'+(custo.pastoId??'area'))){<tr class=\"area-details\"><td colspan=\"5\"><div class=\"area-animal-list\">@for(animal of animaisCusto;track animal.id){<article><span><strong>{{animal.nome||'Sem nome'}}</strong><small>Brinco {{animal.brinco}}</small></span><span><small>\u00C1rea</small><strong>{{animal.areaNome}}</strong></span><span><small>Pasto</small><strong>{{animal.pastoNome}}</strong></span></article>}@empty{<p>Nenhum animal nesta localiza\u00E7\u00E3o.</p>}</div></td></tr>}\n    }@empty{<tr><td colspan=\"5\" class=\"empty\">Nenhuma despesa lan\u00E7ada.</td></tr>}</tbody></table></div></section>\n    <section class=\"card cash-flow\" [hidden]=\"paginaAtiva !== 'financeiro-fluxo'\">\n      <div class=\"cash-period\"><div><strong>Analisar per\u00EDodo</strong><small>Filtro pela data de vencimento</small></div><label>Data inicial<input type=\"date\" [(ngModel)]=\"filtroFluxoInicio\" (change)=\"definirFimDoMes()\"></label><label>Data final<input type=\"date\" [(ngModel)]=\"filtroFluxoFim\"></label><button class=\"btn primary\" type=\"button\" (click)=\"consultarPeriodoFluxo()\">Consultar per\u00EDodo</button><button class=\"btn secondary\" type=\"button\" (click)=\"limparPeriodoFluxo()\">Restaurar per\u00EDodo</button></div>\r\n      <div class=\"cash-totals\"><article><span>A receber</span><strong>{{totalReceber|currency:'BRL'}}</strong></article><article><span>A pagar</span><strong>{{totalPagar|currency:'BRL'}}</strong></article><article><span>Saldo projetado</span><strong>{{saldoProjetado|currency:'BRL'}}</strong></article></div>\r\n      <div class=\"daily-cash\"><h3>Valores por dia</h3><div class=\"table-wrap\"><table><thead><tr><th>Data de vencimento</th><th class=\"right\">A receber</th><th class=\"right\">A pagar</th><th class=\"right\">Saldo do dia</th></tr></thead><tbody>@for(dia of fluxoCaixaDiario;track dia.data){<tr><td><strong>{{dia.data|date:'dd/MM/yyyy'}}</strong></td><td class=\"right finance-in\">{{dia.receber|currency:'BRL'}}</td><td class=\"right finance-out\">{{dia.pagar|currency:'BRL'}}</td><td class=\"right\" [class.finance-in]=\"dia.saldo>=0\" [class.finance-out]=\"dia.saldo<0\"><strong>{{dia.saldo|currency:'BRL'}}</strong></td></tr>}@empty{<tr><td colspan=\"4\" class=\"empty\">Nenhum valor no per\u00EDodo consultado.</td></tr>}</tbody></table></div></div>\r\n      <div class=\"period-accounts\"><h3>Contas do per\u00EDodo</h3><div class=\"table-wrap\"><table><thead><tr><th>Tipo</th><th>Data de vencimento</th><th>Fornecedor / cliente</th><th class=\"right\">Valor</th></tr></thead><tbody>@for(conta of contasDoPeriodo;track conta.id){<tr><td><span class=\"cash-type\" [class.receive]=\"conta.entrada\" [class.pay]=\"!conta.entrada\">{{conta.tipo}}</span></td><td>{{conta.dataVencimento|date:'dd/MM/yyyy'}}</td><td>{{conta.nome}}</td><td class=\"right\"><strong>{{conta.valor|currency:'BRL'}}</strong></td></tr>}@empty{<tr><td colspan=\"4\" class=\"empty\">Nenhuma conta encontrada no per\u00EDodo selecionado.</td></tr>}</tbody></table></div></div>\r\n      <div class=\"prior-cash-summary\"><span>Per\u00EDodos anteriores em aberto:</span><strong class=\"finance-in\">A receber {{totalAnteriorReceber|currency:'BRL'}}</strong><strong class=\"finance-out\">A pagar {{totalAnteriorPagar|currency:'BRL'}}</strong></div><button class=\"btn secondary prior-cash-button\" type=\"button\" (click)=\"exibirPendenciasAnteriores=!exibirPendenciasAnteriores\">{{exibirPendenciasAnteriores?'Ocultar per\u00EDodos anteriores':'Ver valores anteriores ao per\u00EDodo'}}</button>\r\n      @if(exibirPendenciasAnteriores){<div class=\"period-accounts prior-accounts\"><h3>Valores anteriores em aberto</h3><div class=\"table-wrap\"><table><thead><tr><th>Tipo</th><th>Vencimento</th><th>Fornecedor / cliente</th><th class=\"right\">Valor</th></tr></thead><tbody>@for(conta of contasAnterioresPeriodo;track conta.id){<tr><td><span class=\"cash-type\" [class.receive]=\"conta.entrada\" [class.pay]=\"!conta.entrada\">{{conta.tipo}}</span></td><td>{{conta.dataVencimento|date:'dd/MM/yyyy'}}</td><td>{{conta.nome}}</td><td class=\"right\"><strong>{{conta.valor|currency:'BRL'}}</strong></td></tr>}@empty{<tr><td colspan=\"4\" class=\"empty\">Nenhum valor anterior em aberto.</td></tr>}</tbody></table></div></div>}\r\n    </section>\r\n    <section class=\"card bank-statement\" id=\"financeiro-extrato\" [hidden]=\"paginaAtiva !== 'financeiro-extrato'\">\r\n      <div class=\"list-header\"><div><h2>Extrato banc\u00E1rio</h2><p>Movimenta\u00E7\u00F5es pela data efetiva de pagamento ou recebimento</p></div></div>\r\n      <form class=\"statement-filters\" (ngSubmit)=\"gerarExtrato()\">\r\n        <label>Conta banc\u00E1ria *<select name=\"contaExtrato\" [(ngModel)]=\"filtroExtratoContaId\"><option [ngValue]=\"null\">Selecione a conta</option>@for(conta of contasBancarias;track conta.id){<option [ngValue]=\"conta.id\">{{conta.nome}} \u2014 {{conta.banco}}</option>}</select></label>\r\n        <label>Data inicial *<input type=\"date\" name=\"inicioExtrato\" [(ngModel)]=\"filtroExtratoInicio\"></label>\r\n        <label>Data final *<input type=\"date\" name=\"fimExtrato\" [(ngModel)]=\"filtroExtratoFim\"></label>\r\n        <button class=\"btn primary\" type=\"submit\" [disabled]=\"carregandoExtrato\">{{carregandoExtrato?'Gerando...':'Gerar extrato'}}</button>\r\n      </form>\r\n      @if(extratoBancario){\r\n        <div class=\"statement-account\"><div><small>Conta selecionada</small><strong>{{extratoBancario.conta.nome}} \u2014 {{extratoBancario.conta.banco}}</strong><span>Ag\u00EAncia {{extratoBancario.conta.agencia||'\u2014'}} \u00B7 Conta {{extratoBancario.conta.numero||'\u2014'}}</span></div><div><small>Saldo inicial do per\u00EDodo</small><strong>{{extratoBancario.saldoInicial|currency:'BRL'}}</strong></div><div><small>Saldo final</small><strong>{{extratoBancario.saldoFinal|currency:'BRL'}}</strong></div></div>\r\n        <div class=\"table-wrap\"><table class=\"statement-table\"><thead><tr><th>Data</th><th>Hist\u00F3rico</th><th>Fornecedor / cliente</th><th class=\"right\">Sa\u00EDda</th><th class=\"right\">Entrada</th><th class=\"right\">Saldo</th></tr></thead><tbody>\r\n          <tr class=\"opening-balance\"><td>{{filtroExtratoInicio|date:'dd/MM/yyyy'}}</td><td colspan=\"4\"><strong>Saldo inicial</strong></td><td class=\"right\"><strong>{{extratoBancario.saldoInicial|currency:'BRL'}}</strong></td></tr>\r\n          @for(movimento of extratoBancario.movimentos;track movimento.id){<tr><td>{{movimento.data|date:'dd/MM/yyyy'}}</td><td><strong>{{movimento.descricao}}</strong></td><td>{{movimento.favorecido}}</td><td class=\"right finance-out\">{{movimento.saida?(movimento.saida|currency:'BRL'):'\u2014'}}</td><td class=\"right finance-in\">{{movimento.entrada?(movimento.entrada|currency:'BRL'):'\u2014'}}</td><td class=\"right\"><strong>{{movimento.saldo|currency:'BRL'}}</strong></td></tr>}\r\n          @empty{<tr><td colspan=\"6\" class=\"empty\">Nenhuma movimenta\u00E7\u00E3o paga ou recebida no per\u00EDodo.</td></tr>}\r\n        </tbody><tfoot><tr><td colspan=\"5\"><strong>Saldo final do per\u00EDodo</strong></td><td class=\"right\"><strong>{{extratoBancario.saldoFinal|currency:'BRL'}}</strong></td></tr></tfoot></table></div>\r\n      }\r\n    </section>\r\n    <section class=\"card dre-report\" id=\"financeiro-dre\" [hidden]=\"paginaAtiva !== 'financeiro-dre'\">\r\n      <div class=\"list-header\"><div><h2>Demonstra\u00E7\u00E3o do Resultado do Exerc\u00EDcio</h2><p>Receitas e despesas reconhecidas pelo crit\u00E9rio de data selecionado</p></div></div>\n      <form class=\"dre-filters\" (ngSubmit)=\"gerarDre()\"><label>M\u00EAs analisado *<input type=\"month\" name=\"mesDre\" [(ngModel)]=\"filtroDreMes\"></label><label>Data considerada *<select name=\"criterioDataDre\" [(ngModel)]=\"criterioDataDre\" (ngModelChange)=\"dre=null; dreAnalise=null\"><option value=\"LANCAMENTO\">Data de lan\u00E7amento</option><option value=\"VENCIMENTO\">Data de vencimento</option><option value=\"PAGAMENTO\">Data de pagamento/recebimento</option></select></label><button class=\"btn primary\" type=\"submit\" [disabled]=\"carregandoDre\">{{carregandoDre?'Gerando...':'Gerar DRE mensal'}}</button><button class=\"btn secondary\" type=\"button\" [disabled]=\"carregandoDreAnalise\" (click)=\"gerarDreAnalise()\">{{carregandoDreAnalise?'Analisando...':'DRE an\u00E1lise Vert. / Horiz.'}}</button></form>\n      @if(dre){\r\n        <div class=\"dre-summary\"><article><span>Receita total</span><strong>{{dre.totalReceitas|currency:'BRL'}}</strong></article><article><span>Despesas totais</span><strong>{{dre.totalDespesas|currency:'BRL'}}</strong></article><article [class.negative-result]=\"dre.resultado<0\"><span>Resultado l\u00EDquido</span><strong>{{dre.resultado|currency:'BRL'}}</strong></article></div>\r\n        <div class=\"dre-body\"><section><h3>Receitas</h3>@for(item of dre.receitas;track item.categoria){<div class=\"dre-line\"><span>{{item.categoria}}</span><strong class=\"finance-in\">{{item.valor|currency:'BRL'}}</strong></div>}@empty{<p class=\"empty\">Nenhuma receita no per\u00EDodo.</p>}<div class=\"dre-total\"><span>Total das receitas</span><strong>{{dre.totalReceitas|currency:'BRL'}}</strong></div></section><section><h3>Despesas</h3>@for(item of dre.despesas;track item.categoria){<div class=\"dre-line\"><span>{{item.categoria}}</span><strong class=\"finance-out\">{{item.valor|currency:'BRL'}}</strong></div>}@empty{<p class=\"empty\">Nenhuma despesa no per\u00EDodo.</p>}<div class=\"dre-total\"><span>Total das despesas</span><strong>{{dre.totalDespesas|currency:'BRL'}}</strong></div></section></div>\r\n        <div class=\"dre-result\" [class.negative-result]=\"dre.resultado<0\"><span>Resultado l\u00EDquido do per\u00EDodo</span><strong>{{dre.resultado|currency:'BRL'}}</strong></div>\r\n      }\r\n      @if(dreAnalise){<section class=\"dre-analysis\" id=\"dre-analise\"><h3>An\u00E1lise vertical e horizontal</h3><p>Categorias nas linhas e meses nas colunas, de janeiro at\u00E9 {{dreAnalise.mesFinal+'-01'|date:'MMMM/yyyy'}}. AV = participa\u00E7\u00E3o no grupo do m\u00EAs; AH = varia\u00E7\u00E3o em rela\u00E7\u00E3o ao m\u00EAs anterior com movimento. As linhas recuadas mostram os valores que comp\u00F5em cada categoria.</p><div #dreTableWrap class=\"table-wrap\" (scroll)=\"sincronizarRolagemDre(dreTableWrap,dreFixedScroll)\"><table class=\"dre-matrix\"><thead><tr><th>Categoria / composi\u00E7\u00E3o</th>@for(mes of dreAnalise.meses;track mes){<th class=\"right\">{{mes+'-01'|date:'MMM/yy'}}</th>}</tr></thead><tbody>@for(grupo of ['RECEITA','CUSTO','DESPESA'];track grupo){<tr class=\"dre-group-row\"><td [attr.colspan]=\"dreAnalise.meses.length+1\"><strong>{{grupo==='RECEITA'?'Receitas':grupo==='CUSTO'?'Custos':'Despesas'}}</strong></td></tr>@for(categoria of categoriasDreAnalise($any(grupo));track categoria){<tr class=\"dre-category-row\"><td><strong>{{categoria}}</strong></td>@for(mes of dreAnalise.meses;track mes){<td class=\"right\">@if(celulaDreAnalise($any(grupo),categoria,mes);as celula){<div class=\"dre-month-value\"><strong>{{celula.valor|currency:'BRL'}}</strong><span>AV {{celula.vertical|number:'1.2-2'}}%</span></div><small>AH {{celula.horizontal===null?'\u2014':(celula.horizontal|number:'1.2-2')+'%'}}</small>}@else{<span>\u2014</span>}</td>}</tr>@for(detalhe of detalhesDreAnalise($any(grupo),categoria);track detalhe){<tr class=\"dre-detail-row\"><td><span>{{detalhe}}</span></td>@for(mes of dreAnalise.meses;track mes){<td class=\"right\">@if(valorDetalheDreAnalise($any(grupo),categoria,detalhe,mes)!==null){<span>{{valorDetalheDreAnalise($any(grupo),categoria,detalhe,mes)|currency:'BRL'}}</span>}@else{<span>\u2014</span>}</td>}</tr>}}@empty{<tr><td [attr.colspan]=\"dreAnalise.meses.length+1\" class=\"empty\">Nenhuma {{grupo==='RECEITA'?'receita':grupo==='CUSTO'?'custo':'despesa'}} no per\u00EDodo.</td></tr>}}</tbody><tfoot><tr class=\"dre-result-row\"><td><strong>Resultado do m\u00EAs</strong></td>@for(mes of dreAnalise.meses;track mes){<td class=\"right\" [class.negative-value]=\"resultadoMesDreAnalise(mes)<0\"><strong>{{resultadoMesDreAnalise(mes)|currency:'BRL'}}</strong></td>}</tr><tr class=\"dre-accumulated-row\"><td><strong>Resultado acumulado</strong></td>@for(mes of dreAnalise.meses;track mes){<td class=\"right\" [class.negative-value]=\"resultadoAcumuladoDreAnalise(mes)<0\"><strong>{{resultadoAcumuladoDreAnalise(mes)|currency:'BRL'}}</strong></td>}</tr></tfoot></table></div><div #dreFixedScroll class=\"dre-fixed-scroll\" [class.visible]=\"exibirBarraDre\" [style.left.px]=\"esquerdaBarraDre\" [style.width.px]=\"larguraBarraDre\" (scroll)=\"sincronizarRolagemDre(dreFixedScroll,dreTableWrap)\" aria-label=\"Rolagem horizontal da an\u00E1lise\"><div [style.width.px]=\"larguraMatrizDre\"></div></div></section>}\n    </section>\r\n    <section class=\"card dre-sales-report\" id=\"financeiro-demonstrativo-vendas\" [hidden]=\"paginaAtiva !== 'financeiro-demonstrativo-vendas'\"><div class=\"list-header\"><div><h2>Demonstrativo de vendas</h2><p>Resultado individual dos animais vendidos no per\u00EDodo.</p></div>@if(demonstrativoVendas){<button class=\"btn secondary no-print\" type=\"button\" (click)=\"imprimirRelatorioVendasDre()\">Imprimir / salvar em PDF</button>}</div><form class=\"dre-filters no-print\" (ngSubmit)=\"gerarDemonstrativoVendas()\"><label>Data inicial *<input type=\"date\" name=\"demonstrativoInicio\" [(ngModel)]=\"filtroDemonstrativoInicio\" required></label><label>Data final *<input type=\"date\" name=\"demonstrativoFim\" [(ngModel)]=\"filtroDemonstrativoFim\" required></label><button class=\"btn primary\" [disabled]=\"carregandoDemonstrativo\">{{carregandoDemonstrativo?'Gerando...':'Gerar demonstrativo'}}</button></form>@if(erroDemonstrativo){<div class=\"alert error no-print\">{{erroDemonstrativo}}</div>}@if(demonstrativoVendas){<div id=\"dre-vendas-relatorio\"><div class=\"print-title\"><h2>Demonstrativo de vendas</h2><p>Per\u00EDodo: {{demonstrativoVendas.dataInicio|date:'dd/MM/yyyy'}} a {{demonstrativoVendas.dataFim|date:'dd/MM/yyyy'}}</p></div><div class=\"table-wrap\"><table><thead><tr><th>Brinco</th><th>Sexo</th><th>Compra</th><th>Venda</th><th class=\"right\">Idade</th><th class=\"right\">Custo</th><th class=\"right\">Venda</th><th class=\"right\">Resultado</th></tr></thead><tbody>@for(animal of demonstrativoVendas.animais;track animal.id){<tr><td><strong>{{animal.brinco}}</strong></td><td>{{animal.sexo==='M'?'Macho':'F\u00EAmea'}}</td><td>{{animal.dataCompra?(animal.dataCompra|date:'dd/MM/yyyy'):'\u2014'}}</td><td>{{animal.dataVenda|date:'dd/MM/yyyy'}}</td><td class=\"right\">{{animal.idadeMeses!==null?animal.idadeMeses+' meses':'\u2014'}}</td><td class=\"right\">{{animal.valorCompra|currency:'BRL'}}</td><td class=\"right\">{{animal.valorVenda|currency:'BRL'}}</td><td class=\"right\"><strong>{{animal.resultado|currency:'BRL'}}</strong></td></tr>}@empty{<tr><td colspan=\"8\" class=\"empty\">Nenhum animal vendido no per\u00EDodo informado.</td></tr>}</tbody><tfoot><tr><td colspan=\"5\"><strong>Totais</strong></td><td class=\"right\"><strong>{{demonstrativoVendas.totalCompras|currency:'BRL'}}</strong></td><td class=\"right\"><strong>{{demonstrativoVendas.totalVendas|currency:'BRL'}}</strong></td><td class=\"right\"><strong>{{demonstrativoVendas.totalResultado|currency:'BRL'}}</strong></td></tr></tfoot></table></div></div>}</section>\r\n    <section class=\"card form-card finance-lock\" id=\"financeiro-trava\" [hidden]=\"paginaAtiva !== 'financeiro-trava'\"><div class=\"section-title\"><div><h2>Trava financeira</h2><p>Depois de definida, nenhuma movimenta\u00E7\u00E3o com data igual ou anterior poder\u00E1 ser inclu\u00EDda, alterada ou exclu\u00EDda.</p></div></div><div class=\"lock-current\"><span>Per\u00EDodo atualmente travado at\u00E9</span><strong>{{travaFinanceiraAtual?(travaFinanceiraAtual|date:'dd/MM/yyyy'):'Nenhuma trava definida'}}</strong></div><form (ngSubmit)=\"salvarTravaFinanceira()\"><div class=\"form-grid\"><label>Travar movimenta\u00E7\u00F5es at\u00E9 *<input type=\"date\" name=\"dataTravaFinanceira\" [(ngModel)]=\"dataTravaFinanceira\" required></label></div><div class=\"actions\"><button class=\"btn primary\" [disabled]=\"salvandoTrava||sessao.perfil!=='ADMIN'\">{{salvandoTrava?'Salvando...':'Aplicar trava'}}</button></div></form>@if(sessao.perfil!=='ADMIN'){<div class=\"alert error\">Somente o administrador pode alterar a trava.</div>}</section>\r\n  </section>\r\n\r\n  @if (relatorioAnimaisVisivel) {\r\n  <section class=\"card list-card\" id=\"relatorio-animais\">\r\n    <div class=\"list-header\"><div><h2>Animais cadastrados</h2><p>{{animaisRelatorioFiltrados.length}} registro(s) encontrado(s)</p></div><form class=\"search\" (ngSubmit)=\"listar()\"><select name=\"statusAnimais\" [(ngModel)]=\"filtroStatusAnimaisRelatorio\"><option value=\"ATIVO\">Animais ativos</option><option value=\"VENDIDO\">Animais vendidos</option><option value=\"TODOS\">Todos os animais</option></select><input name=\"busca\" [(ngModel)]=\"busca\" [ngModelOptions]=\"{standalone: true}\" placeholder=\"Buscar por brinco, nome ou ra\u00E7a\"><button class=\"btn secondary\">Buscar</button></form></div>\r\n    <div class=\"animal-filter-totals\"><article><span>Animais filtrados</span><strong>{{animaisRelatorioFiltrados.length}}</strong></article><article><span>Peso total</span><strong>{{pesoTotalAnimaisRelatorio|number:'1.0-2'}} kg</strong></article><article><span>Valor total de aquisi\u00E7\u00E3o</span><strong>{{valorTotalAnimaisRelatorio|currency:'BRL'}}</strong></article></div>\r\n    <div class=\"table-wrap\">\r\n      <table>\r\n        <thead><tr><th>Animal</th><th>Localiza\u00E7\u00E3o</th><th>Esp\u00E9cie / ra\u00E7a</th><th>Sexo</th><th>Peso</th><th class=\"right\">Valor unit\u00E1rio</th><th>Status</th></tr></thead>\r\n        <tbody>\r\n          @for (animal of animaisRelatorioFiltrados; track animal.id) {\r\n            <tr>\r\n              <td><strong>{{ animal.nome || 'Sem nome' }}</strong><small>Brinco {{ animal.brinco }}</small></td>\r\n              <td><strong>{{ animal.pastoNome || 'Sem pasto' }}</strong><small>{{ animal.areaNome ? animal.areaNome + ' \u00B7 ' + animal.inscricao : 'Localiza\u00E7\u00E3o n\u00E3o informada' }}</small></td>\r\n              <td>{{ animal.especie }}<small>{{ animal.raca || 'Ra\u00E7a n\u00E3o informada' }}</small></td>\r\n              <td>{{ animal.sexo === 'F' ? 'F\u00EAmea' : 'Macho' }}</td>\r\n              <td>{{ animal.peso ? (animal.peso | number:'1.0-2') + ' kg' : '\u2014' }}</td>\r\n              <td class=\"right\">{{ animal.valorCompra !== null && animal.valorCompra !== undefined ? (animal.valorCompra | currency:'BRL') : '\u2014' }}</td>\r\n              <td><span class=\"badge\" [class]=\"'badge ' + animal.status.toLowerCase()\">{{ statusLabel(animal.status) }}</span></td>\r\n            </tr>\r\n          } @empty {\r\n            <tr><td colspan=\"7\" class=\"empty\">{{ carregando ? 'Carregando...' : 'Nenhum animal cadastrado.' }}</td></tr>\r\n          }\r\n        </tbody>\r\n      </table>\r\n    </div>\r\n  </section>\r\n  }\r\n</main>\r\n}\r\n", styles: [".topbar { height: 72px; padding: 0 max(24px, calc((100vw - 1180px) / 2)); display: flex; align-items: center; justify-content: space-between; background: #fff; border-bottom: 1px solid #dde3db; }\r\n.brand { display: flex; gap: 12px; align-items: center; }.brand-mark { width: 40px; height: 40px; display: grid; place-items: center; color: white; background: #235d3c; border-radius: 10px; font: 600 22px Lora, serif; }.brand strong,.brand small { display: block; }.brand strong { font-size: 18px; }.brand small { color: #718077; font-size: 12px; margin-top: 1px; }\r\n.main-nav { display: flex; align-items: center; gap: 8px; height: 100%; }.nav-link,.nav-menu summary { display: flex; align-items: center; min-height: 40px; padding: 0 14px; border-radius: 8px; color: #34483a; font-size: 14px; font-weight: 600; text-decoration: none; cursor: pointer; }.nav-link:hover,.nav-menu summary:hover,.nav-menu[open] summary { color: #235d3c; background: #eef4ef; }.nav-menu { position: relative; }.nav-menu summary { list-style: none; gap: 7px; }.nav-menu summary::-webkit-details-marker { display: none; }.chevron { font-size: 17px; line-height: 1; transition: transform .18s ease; }.nav-menu[open] .chevron { transform: rotate(180deg); }.nav-submenu { position: absolute; z-index: 10; top: calc(100% + 9px); right: 0; width: 300px; padding: 10px; background: #fff; border: 1px solid #dfe5dd; border-radius: 12px; box-shadow: 0 14px 35px rgba(30,55,39,.14); }.submenu-title { display: block; padding: 6px 9px 9px; color: #849087; font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }.nav-submenu a { display: flex; align-items: center; gap: 11px; padding: 11px; color: #26372c; border-radius: 9px; text-decoration: none; }.nav-submenu a:hover { background: #f0f5f1; }.submenu-icon { flex: 0 0 34px; height: 34px; display: grid; place-items: center; border-radius: 8px; color: #fff; background: #397553; font: 600 16px Lora, serif; }.nav-submenu strong,.nav-submenu small { display: block; }.nav-submenu strong { font-size: 13px; }.nav-submenu small { margin-top: 3px; color: #77837a; font-size: 11px; font-weight: 400; }\r\n.report-icon { background: #936c2d; }\r\n.transfer-icon { background: #39708a; }\r\n.transfer-card { margin-bottom: 24px; overflow: hidden; }.transfer-card > .section-title { padding: 28px 28px 0; }.transfer-filters { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; padding: 22px 28px; }.transfer-filters label { color: #3d4941; font-size: 12px; font-weight: 600; }.transfer-filters select { width: 100%; margin-top: 6px; padding: 11px; border: 1px solid #ccd5ce; border-radius: 8px; background: #fff; }.transfer-summary { display: flex; align-items: baseline; gap: 7px; margin: 0 28px 20px; padding: 12px 15px; border-radius: 9px; color: #24563a; background: #e9f1ea; }.transfer-summary strong { font-size: 22px; }.transfer-summary span { font-size: 13px; }.transfer-table .check-column { width: 52px; text-align: center; }.transfer-table input[type=\"checkbox\"] { width: 18px; height: 18px; accent-color: #235d3c; cursor: pointer; }.transfer-table .selected-row td { background: #f0f7f2; }.transfer-actions { display: flex; justify-content: space-between; align-items: center; gap: 20px; padding: 20px 28px; border-top: 1px solid #e4e8e3; }.transfer-actions span { color: #748078; font-size: 12px; }\r\n.report-card { margin-bottom: 24px; overflow: hidden; scroll-margin-top: 20px; }.report-heading { border-bottom: 0; }.report-filters { display: grid; grid-template-columns: 2fr 1fr 1fr auto; align-items: end; gap: 12px; padding: 0 28px 22px; }.report-filters label { color: #3d4941; font-size: 12px; font-weight: 600; }.report-filters input,.report-filters select { width: 100%; margin-top: 6px; padding: 10px 11px; border: 1px solid #ccd5ce; border-radius: 8px; background: #fff; }.report-total { display: flex; align-items: baseline; gap: 7px; margin: 0 28px 22px; padding: 15px 18px; border-radius: 10px; color: #24563a; background: #e9f1ea; }.report-total span { margin-right: auto; font-weight: 600; }.report-total strong { font-size: 25px; }.report-total small { color: #65766a; }.report-section { border-top: 1px solid #e4e8e3; }.report-section h3 { margin: 0; padding: 20px 28px 8px; font-size: 15px; }\r\n.filter-help { grid-column: 1/-1; margin: 0; color: #758178; font-size: 12px; }\r\n.movement-table { min-width: 960px; }.movement-table th,.movement-table td { white-space: nowrap; }.movement-table td small { white-space: nowrap; }\r\n.history-toggle { padding: 20px 28px; border-top: 1px solid #e4e8e3; }\r\n.view-animals { padding: 7px 11px; border: 1px solid #bfd0c3; border-radius: 7px; color: #285e3e; background: #edf4ef; font-size: 12px; font-weight: 700; cursor: pointer; }.view-animals:hover { background: #dfece2; }.area-details td { padding: 0 20px 18px; background: #fafcf9; }.area-animal-list { display: grid; gap: 7px; padding: 12px; border: 1px solid #dde6df; border-radius: 9px; background: #fff; }.area-animal-list article { display: grid; grid-template-columns: 2fr 1fr 80px; align-items: center; gap: 14px; padding: 9px 11px; border-bottom: 1px solid #edf0ec; }.area-animal-list article:last-child { border-bottom: 0; }.area-animal-list strong,.area-animal-list small { display: block; }.area-animal-list small { color: #7d8980; font-size: 11px; }\r\n.batch-card { border-left: 4px solid #936c2d; scroll-margin-top: 20px; }.batch-preview { margin-top: 16px; padding: 10px 13px; border-radius: 8px; color: #67502c; background: #f7f0e4; font-size: 12px; }\r\n.batch-message { margin: 20px 0 0; border: 1px solid #b9ddc3; font-weight: 600; }\r\n.chart-card { padding: 26px 28px; }.chart-card .section-title { display:flex;justify-content:space-between; }.chart-legend {display:flex;gap:16px;font-size:12px}.chart-legend span{display:flex;align-items:center;gap:6px}.chart-legend i{width:10px;height:10px;border-radius:3px}.acquisition-dot{background:#397553}.sale-dot{background:#c58a36}.bar-chart{height:240px;display:flex;align-items:stretch;gap:10px;margin-top:25px;padding-top:20px;border-bottom:1px solid #ccd5ce}.chart-month{flex:1;min-width:42px;display:flex;flex-direction:column;justify-content:flex-end;text-align:center}.bars{height:185px;display:flex;align-items:flex-end;justify-content:center;gap:4px}.bar{position:relative;width:35%;min-height:0;border-radius:5px 5px 0 0}.bar b{position:absolute;top:-17px;left:50%;transform:translateX(-50%);font-size:10px}.bar.acquisition{background:#397553}.bar.sale{background:#c58a36}.chart-month small{padding:8px 0;color:#718077;font-size:10px}.finance-summary{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:20px}.finance-summary article{padding:20px;border-radius:13px;color:#fff;background:#285e3e}.finance-summary span,.finance-summary strong{display:block}.finance-summary span{font-size:11px;text-transform:uppercase}.finance-summary strong{margin-top:5px;font-size:24px}.finance-forms{display:block;width:100%}.finance-forms .form-card{width:100%;margin-bottom:20px}.finance-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.finance-history{margin-top:20px}.finance-in{color:#277044;font-weight:700}.finance-out{color:#aa4038;font-weight:700}\r\n.page-hero { margin-bottom: 24px; }\r\n.cash-flow{margin-top:20px;padding:26px 28px;overflow:hidden}.cash-form{display:grid;grid-template-columns:1fr 2fr 1fr 1fr auto;align-items:end;gap:12px;margin-top:20px}.cash-form label{font-size:12px;font-weight:600}.cash-form input,.cash-form select{width:100%;margin-top:6px;padding:10px;border:1px solid #ccd5ce;border-radius:8px}.cash-totals{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:22px 0}.cash-totals article{padding:16px;border-radius:10px;background:#f1f4f0}.cash-totals span,.cash-totals strong{display:block}.cash-totals span{font-size:11px;color:#738078}.cash-totals strong{margin-top:4px;font-size:20px}.cash-type{padding:5px 9px;border-radius:14px;font-size:11px;font-weight:700}.cash-type.receive{color:#25633d;background:#dff1e4}.cash-type.pay{color:#9b3d35;background:#fae3e1}\r\n.bank-statement{overflow:hidden}.statement-filters{display:grid;grid-template-columns:2fr 1fr 1fr auto;align-items:end;gap:12px;padding:22px 28px}.statement-filters label{font-size:12px;font-weight:600}.statement-filters input,.statement-filters select{width:100%;margin-top:6px;padding:10px;border:1px solid #ccd5ce;border-radius:8px;background:#fff}.statement-account{display:grid;grid-template-columns:2fr 1fr 1fr;gap:14px;margin:0 28px 22px;padding:17px 18px;border-radius:10px;background:#edf4ef}.statement-account small,.statement-account strong,.statement-account span{display:block}.statement-account small{color:#6c7b70;font-size:10px;text-transform:uppercase}.statement-account strong{margin-top:4px;color:#24563a;font-size:18px}.statement-account span{margin-top:3px;color:#6c7870;font-size:12px}.opening-balance td{background:#f6f8f5}.statement-table tfoot td{background:#e9f1ea;border-top:2px solid #bfd0c3}\r\n.maintenance-list { margin: 30px -28px -28px; border-top: 1px solid #e4e8e3; overflow: hidden; }.maintenance-list .list-header { padding-top: 22px; }.maintenance-list .row-actions button + button { margin-left: 8px; }.animal-details td { padding: 0 20px 18px; background: #fafcf9; }.animal-details td > div { display: grid; grid-template-columns: repeat(4,1fr); gap: 14px; padding: 14px; border: 1px solid #dde6df; border-radius: 9px; background: #fff; }.animal-details span small,.animal-details span strong { display: block; }.animal-details span small { margin: 0 0 4px; color: #7d8980; font-size: 10px; text-transform: uppercase; }.detail-observation { grid-column: 1/-1; }\n.animal-list-only { margin-top: -28px; border-top: 0; }.animal-list-tools { display: flex; align-items: center; justify-content: flex-end; gap: 12px; flex: 1; margin-left: 24px; }.animal-list-tools .search { flex: 1; max-width: 560px; }.animal-list-tools > .btn { white-space: nowrap; }\n.batch-row td { background: #f4f8f5; }.batch-toggle { float: left; width: 30px; height: 30px; margin: 0 10px 0 0; border: 1px solid #b8cbbd; border-radius: 50%; background: #fff; color: #28623c; cursor: pointer; font-size: 19px; line-height: 24px; }.batch-toggle:hover { background: #e5f1e8; }.batch-animal-row td:first-child { padding-left: 60px; }\r\n.pasture-animal-summary { display: flex; gap: 12px; margin-bottom: 14px; }.pasture-animal-summary span { min-width: 100px; padding: 10px 16px; border-radius: 8px; background: #eef5f0; }.pasture-animal-summary small,.pasture-animal-summary strong { display: block; }.pasture-animal-summary small { color: #6f7f74; font-size: 11px; text-transform: uppercase; }.pasture-animal-summary strong { margin-top: 3px; font-size: 20px; color: #28623c; }\r\n.sex-age-summary { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; }.sex-age-summary section { padding: 15px; border: 1px solid #dce7df; border-radius: 9px; background: #fff; }.sex-age-summary h4,.animal-relation-title { margin: 0 0 12px; color: #34483a; }.sex-age-summary h4 b,.animal-relation-title b { display: inline-block; margin-left: 6px; padding: 2px 8px; border-radius: 12px; background: #dff1e4; color: #28623c; }.sex-age-summary section > div { display: flex; flex-wrap: wrap; gap: 8px; }.sex-age-summary span { min-width: 120px; padding: 9px 12px; border-radius: 7px; background: #f2f6f3; }.sex-age-summary span small,.sex-age-summary span strong { display: block; }.sex-age-summary span small { color: #718078; font-size: 10px; text-transform: uppercase; }.sex-age-summary span strong { margin-top: 3px; font-size: 18px; }.sex-age-summary p { margin: 0; color: #7b867e; }.animal-relation-title { padding-top: 2px; }\r\n.age-summary-cell { min-width: 145px; }.age-summary-cell span { display: block; margin: 2px 0; color: #65746a; font-size: 11px; white-space: nowrap; }.age-summary-cell b { color: #28623c; }\r\n[hidden] { display: none !important; }\r\nmain { max-width: 1180px; margin: 0 auto; padding: 42px 24px 64px; }.hero { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 30px; }.eyebrow { color: #3d7955!important; letter-spacing: .13em; font-size: 11px!important; font-weight: 700; }.hero h1 { font: 600 38px/1.1 Lora, serif; margin: 8px 0; color: #173523; }.hero p { margin: 0; color: #6c7870; font-size: 15px; }\r\n.stats { display: flex; gap: 10px; }.stats article { background: #e8eee7; border-radius: 12px; padding: 13px 20px; min-width: 92px; }.stats span,.stats strong { display: block; }.stats span { color: #647168; font-size: 11px; text-transform: uppercase; letter-spacing: .06em; }.stats strong { font-size: 24px; color: #1c4f32; margin-top: 2px; }\r\n.card { background: #fff; border: 1px solid #dfe5dd; border-radius: 16px; box-shadow: 0 8px 30px rgba(30,55,39,.05); }.form-card { padding: 28px; margin-bottom: 24px; }.section-title h2,.list-header h2 { margin: 0; font-size: 20px; }.section-title p,.list-header p { margin: 5px 0 0; color: #7a857d; font-size: 13px; }\r\n.location-card { padding: 28px; margin-bottom: 24px; scroll-margin-top: 20px; }.location-forms { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; margin-top: 22px; }.location-forms form { display: grid; grid-template-columns: 1fr 1fr; align-items: end; gap: 13px; padding: 18px; border-radius: 12px; background: #f7f9f6; }.location-forms h3 { grid-column: 1/-1; margin: 0; font-size: 15px; }.location-forms label { color: #3d4941; font-size: 12px; font-weight: 600; }.location-forms input,.location-forms select { width: 100%; margin-top: 6px; padding: 10px 11px; border: 1px solid #ccd5ce; border-radius: 8px; background: #fff; }.location-forms button { justify-self: start; }.area-summary { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; margin-top: 18px; }.area-summary article { padding: 15px; border: 1px solid #e1e6df; border-radius: 10px; }.area-summary strong,.area-summary small { display: block; }.area-summary small { margin: 3px 0 10px; color: #78847b; }.area-summary div { display: flex; flex-wrap: wrap; gap: 6px; }.area-summary span { padding: 5px 8px; border-radius: 14px; color: #285b3d; background: #e7f0e9; font-size: 11px; }.area-summary em { color: #8a948d; font-size: 12px; }\r\n.inline-actions { display: flex; align-items: center; gap: 8px; }.area-summary article header { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }.area-summary article header button { border: 0; padding: 4px 7px; color: #2b6845; background: transparent; font-size: 12px; font-weight: 700; cursor: pointer; }.area-summary article header button:hover { text-decoration: underline; }\r\n.area-summary span button { border: 0; padding: 0 2px 0 5px; color: #285b3d; background: transparent; font-size: 10px; font-weight: 700; text-decoration: underline; cursor: pointer; }\r\n.form-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; margin-top: 24px; }.form-grid label { font-size: 12px; font-weight: 600; color: #3d4941; }.form-grid input,.form-grid select,.form-grid textarea,.search input { width: 100%; border: 1px solid #ccd5ce; background: #fbfcfa; border-radius: 8px; padding: 10px 12px; margin-top: 7px; outline: none; color: #24342a; }.form-grid input:focus,.form-grid select:focus,.form-grid textarea:focus,.search input:focus { border-color: #397553; box-shadow: 0 0 0 3px #dcebe1; }.form-grid .full { grid-column: 1/-1; }.field-error { display: block; color: #b43d35; margin-top: 5px; font-weight: 500; }\r\n.validation-summary { display: flex; flex-direction: column; gap: 4px; margin-top: 20px; padding: 13px 15px; border: 1px solid #e2aaa6; border-left: 4px solid #b43d35; border-radius: 8px; background: #fff4f3; color: #812f2a; font-size: 13px; }.invalid-field { color: #9b322c!important; }.invalid-field input,.invalid-field select { border-color: #c95048!important; background: #fff8f7!important; }\r\n.actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px; }.btn { border: 0; border-radius: 8px; padding: 10px 17px; font-weight: 600; cursor: pointer; }.btn:disabled { opacity: .6; cursor: wait; }.primary { background: #235d3c; color: #fff; }.primary:hover { background: #19472e; }.secondary { color: #34483a; background: #eef1ed; border: 1px solid #d5dcd5; }\n.gps-field{display:flex;align-items:center;gap:8px;margin-top:6px}.gps-field input{flex:1;margin-top:0!important;min-width:0}.gps-field .btn{flex:0 0 auto;padding:10px 16px}.gps-field+.field-error{display:block}\n.area-registration-form{grid-template-columns:minmax(320px,600px)}.pasture-form{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:end;gap:16px;margin-top:22px;padding:20px;border-radius:12px;background:#f7f9f6}.pasture-form h3,.pasture-form-actions{grid-column:1/-1}.pasture-form label{color:#3d4941;font-size:12px;font-weight:600}.pasture-form input,.pasture-form select,.pasture-form textarea{width:100%;margin-top:6px;padding:10px 11px;border:1px solid #ccd5ce;border-radius:8px;background:#fff}.pasture-form label>small{display:block;margin-top:5px;color:#78847b;font-weight:400}.pasture-areas,.pasture-notes{grid-column:span 2}.pasture-list{margin:24px -28px -28px;border-top:1px solid #e4e8e3;overflow:hidden}.disabled-row{opacity:.68;background:#f7f7f7}.inativo{color:#66717a;background:#e6e9ec}.table-link{display:block;margin-top:6px;padding:0;border:0;color:#2b6845;background:transparent;font-size:11px;font-weight:700;text-decoration:underline;cursor:pointer}\n.alert { padding: 12px 16px; margin: -10px 0 20px; border-radius: 9px; font-size: 14px; }.success { background: #dff2e5; color: #21633a; }.error { background: #fae3e1; color: #8c302b; }\r\n.list-card { overflow: hidden; }.list-header { padding: 24px 28px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e4e8e3; }.search { display: flex; gap: 8px; width: min(430px, 50%); }.search input { margin: 0; }.table-wrap { overflow-x: auto; }table { width: 100%; border-collapse: collapse; font-size: 14px; }th { padding: 13px 20px; color: #7a857d; background: #fafbf9; text-align: left; text-transform: uppercase; letter-spacing: .05em; font-size: 10px; }td { padding: 17px 20px; border-top: 1px solid #edf0ec; }td strong,td small { display: block; }td small { color: #859087; margin-top: 4px; font-size: 12px; }.right { text-align: right; }.badge { display: inline-block; border-radius: 20px; padding: 5px 10px; font-size: 11px; font-weight: 700; }.ativo { background: #dff1e4; color: #28623c; }.vendido { background: #f6e9c8; color: #7b5a13; }.morto { background: #ececeb; color: #606460; }.row-actions button { border: 0; background: transparent; color: #2b6845; cursor: pointer; font-weight: 600; padding: 5px; }.row-actions .danger { color: #a3443e; margin-left: 8px; }.empty { text-align: center; color: #7b867e; padding: 45px; }\n.modal-backdrop{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(15,30,45,.58)}.users-modal{width:min(820px,100%);max-height:calc(100vh - 48px);overflow:auto;border-radius:14px;background:#fff;box-shadow:0 24px 70px rgba(0,0,0,.28)}.users-modal>header{display:flex;align-items:flex-start;justify-content:space-between;padding:22px 26px;border-bottom:1px solid #e2eaf2}.users-modal>header small{color:#6d8092;font-size:11px;font-weight:700;text-transform:uppercase}.users-modal>header h2{margin:4px 0 0;color:#243b53;font-size:21px}.modal-close{width:36px;height:36px;border:0;border-radius:50%;background:#edf3f9;color:#40566c;cursor:pointer;font-size:25px;line-height:32px}.users-modal .alert{margin:18px 24px}.users-modal>footer{display:flex;justify-content:flex-end;padding:18px 24px;border-top:1px solid #e2eaf2}.modal-loading{padding:38px 24px;text-align:center;color:#6d8092}\n.client-registration fieldset{margin:0 0 20px;padding:18px;border:1px solid #dce6ef;border-radius:10px}.client-registration legend{padding:0 8px;color:#244e75;font-size:13px;font-weight:700}.client-registration fieldset:last-of-type{margin-bottom:0}.client-edit-modal{width:min(1050px,100%)}.modal-client-form{padding:22px 26px}.client-registration .full{grid-column:1/-1}\n.finance-history .payment-date { width: 105px; min-width: 105px; padding-left: 10px; padding-right: 10px; white-space: nowrap; }\n.finance-history .movement-list-total td{border-top:2px solid #bfd0c3;background:#edf4ef}.finance-history .movement-list-total td:first-child{color:#285e3e}.finance-history .movement-list-total td:nth-child(4){color:#68766c;white-space:nowrap}\n@media (max-width: 850px) { .form-grid { grid-template-columns: repeat(2,1fr); }.hero { align-items: flex-start; gap: 25px; }.stats { flex-wrap: wrap; justify-content: flex-end; }.list-header { align-items: flex-start; gap: 15px; }.search { width: 55%; } }\r\n@media (max-width: 850px) { .location-forms { grid-template-columns: 1fr; }.area-summary { grid-template-columns: repeat(2,1fr); } }\n@media (max-width:850px){.pasture-form{grid-template-columns:1fr 1fr}.pasture-areas,.pasture-notes{grid-column:1/-1}}\n@media (max-width: 850px) { .report-filters { grid-template-columns: 1fr 1fr; }.report-filters label:first-child { grid-column: 1/-1; } }\r\n@media (max-width:850px){.finance-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.bar-chart{overflow-x:auto}.chart-month{flex:0 0 52px}}\r\n@media (max-width: 580px) { main { padding: 28px 15px 50px; }.hero { display: block; }.hero h1 { font-size: 31px; }.stats { justify-content: flex-start; margin-top: 22px; }.stats article { flex: 1; min-width: 80px; padding: 11px 13px; }.form-card { padding: 21px 17px; }.form-grid { grid-template-columns: 1fr; }.form-grid .full { grid-column: auto; }.list-header { display: block; padding: 21px 17px; }.search { width: 100%; margin-top: 16px; }th,td { padding: 13px 14px; }.topbar { height: auto; min-height: 72px; padding: 10px 16px; }.brand small { display: none; }.main-nav { gap: 0; }.nav-link,.nav-menu summary { padding: 0 9px; }.nav-submenu { position: fixed; top: 72px; left: 15px; right: 15px; width: auto; } }\r\n@media (max-width: 580px) { .nav-link { display: none; }.nav-link,.nav-menu summary { font-size: 12px; padding: 0 7px; }.location-card { padding: 21px 17px; }.location-forms form { grid-template-columns: 1fr; }.location-forms h3 { grid-column: auto; }.area-summary { grid-template-columns: 1fr; } }\n@media(max-width:580px){.pasture-form{grid-template-columns:1fr}.pasture-areas,.pasture-notes,.pasture-form-actions{grid-column:auto}.pasture-list{margin:22px -17px -21px}}\n@media (max-width: 580px) { .transfer-filters { grid-template-columns: 1fr; padding: 20px 17px; }.transfer-card > .section-title { padding: 21px 17px 0; }.transfer-summary { margin: 0 17px 18px; }.transfer-actions { align-items: stretch; flex-direction: column; padding: 17px; }.transfer-actions button { width: 100%; } }\r\n@media (max-width: 580px) { .report-filters { grid-template-columns: 1fr; padding: 0 17px 20px; }.report-filters label:first-child { grid-column: auto; }.report-total { margin: 0 17px 20px; } }\r\n@media (max-width: 580px) { .maintenance-list { margin: 26px -17px -21px; }.animal-details td > div { grid-template-columns: 1fr 1fr; }.detail-observation { grid-column: 1/-1; } }\n@media (max-width: 700px) { .animal-list-only { margin-top: -21px; }.animal-list-tools { align-items: stretch; flex-direction: column; width: 100%; margin: 16px 0 0; }.animal-list-tools .search { width: 100%; max-width: none; margin-top: 0; }.animal-list-tools > .btn { width: 100%; } }\n@media(max-width:580px){.finance-summary{grid-template-columns:1fr}.finance-grid{grid-template-columns:1fr}.chart-card{padding:20px 16px}.chart-card .section-title{display:block}.chart-legend{margin-top:12px}}\r\n@media(max-width:850px){.cash-form{grid-template-columns:1fr 1fr}.cash-totals{grid-template-columns:1fr}}\r\n@media(max-width:850px){.statement-filters{grid-template-columns:1fr 1fr}.statement-filters label:first-child{grid-column:1/-1}.statement-account{grid-template-columns:1fr}}\r\n@media(max-width:580px){.statement-filters{grid-template-columns:1fr;padding:18px 17px}.statement-filters label:first-child{grid-column:auto}.statement-account{margin:0 17px 18px}}\r\n@media(max-width:580px){.cash-form{grid-template-columns:1fr}.cash-flow{padding:21px 17px}}\r\n.cash-period{display:grid;grid-template-columns:1fr 1fr 1fr auto auto;align-items:end;gap:12px;margin-top:22px;padding:15px;border-radius:10px;background:#f5f7f4}.cash-period strong,.cash-period small{display:block}.cash-period small{margin-top:3px;color:#78847b;font-size:11px}.cash-period label{font-size:12px;font-weight:600}.cash-period input{width:100%;margin-top:6px;padding:9px;border:1px solid #ccd5ce;border-radius:8px}\r\n@media(max-width:700px){.cash-period{grid-template-columns:1fr}.cash-period>div{margin-bottom:4px}}\r\n.daily-cash{margin:0 -28px 22px;border-top:1px solid #e4e8e3;border-bottom:1px solid #e4e8e3}.daily-cash h3{margin:0;padding:18px 28px 8px;font-size:15px}\r\n.period-accounts{margin:0 -28px -26px;border-top:1px solid #e4e8e3}.period-accounts h3{margin:0;padding:18px 28px 8px;font-size:15px}\r\n@media(max-width:580px){.daily-cash{margin-left:-17px;margin-right:-17px}}\r\n.dashboard{display:grid;gap:18px;margin-bottom:24px}.dashboard-finance,.dashboard-operation{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.dashboard-card{padding:20px;border:1px solid #dfe5dd;border-radius:13px;background:#fff;box-shadow:0 7px 24px rgba(30,55,39,.05)}.dashboard-card span,.dashboard-card strong,.dashboard-card small{display:block}.dashboard-card span{color:#66736a;font-size:11px;font-weight:700;text-transform:uppercase}.dashboard-card strong{margin-top:7px;color:#234b33;font-size:27px}.dashboard-card small{margin-top:4px;color:#7b867e;font-size:11px}.dashboard-finance .dashboard-card{color:#fff;border:0}.dashboard-finance .dashboard-card span,.dashboard-finance .dashboard-card strong,.dashboard-finance .dashboard-card small{color:inherit}.balance-card{background:#285e3e}.payable-card{background:#9b4d43}.receivable-card{background:#39708a}.pasture-dashboard{overflow:hidden}.pasture-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding:22px 28px 28px}.pasture-grid>article{padding:16px;border:1px solid #dde6df;border-radius:11px;background:#fafcf9}.pasture-grid header{display:flex;justify-content:space-between;gap:12px}.pasture-grid header small,.pasture-grid header strong,.pasture-grid header span{display:block}.pasture-grid header small{color:#397553;font-size:10px;font-weight:700;text-transform:uppercase}.pasture-grid header strong{margin-top:3px;font-size:16px}.pasture-grid header span{margin-top:2px;color:#79857d;font-size:11px}.pasture-grid header b{display:grid;place-items:center;min-width:43px;height:43px;border-radius:50%;color:#fff;background:#397553;font-size:18px}.pasture-capacity{display:flex;justify-content:space-between;margin-top:15px;color:#68756c;font-size:11px}.capacity-bar{height:6px;margin-top:7px;overflow:hidden;border-radius:5px;background:#e1e7e1}.capacity-bar i{display:block;height:100%;border-radius:5px;background:#397553}\r\n@media(max-width:850px){.dashboard-finance,.dashboard-operation,.pasture-grid{grid-template-columns:repeat(2,1fr)}}\r\n@media(max-width:580px){.dashboard-finance,.dashboard-operation,.pasture-grid{grid-template-columns:1fr}.pasture-grid{padding:18px 17px}.pasture-dashboard .list-header .btn{margin-top:14px}}\r\n.dre-icon{background:#6f5790}.dre-report{overflow:hidden}.dre-filters{display:grid;grid-template-columns:1fr 1fr auto auto;align-items:end;gap:12px;padding:22px 28px}.dre-filters label{font-size:12px;font-weight:600}.dre-filters input,.dre-filters select{width:100%;margin-top:6px;padding:10px;border:1px solid #ccd5ce;border-radius:8px;background:#fff}.dre-summary{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding:0 28px 22px}.dre-summary article{padding:17px;border-radius:10px;background:#edf4ef}.dre-summary span,.dre-summary strong{display:block}.dre-summary span{color:#68766c;font-size:10px;font-weight:700;text-transform:uppercase}.dre-summary strong{margin-top:5px;color:#285e3e;font-size:22px}.dre-body{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid #e4e8e3}.dre-body>section{padding:22px 28px}.dre-body>section+section{border-left:1px solid #e4e8e3}.dre-body h3{margin:0 0 14px;font-size:16px}.dre-line,.dre-total,.dre-result{display:flex;justify-content:space-between;align-items:center;gap:15px}.dre-line{padding:11px 0;border-bottom:1px solid #edf0ec;font-size:13px}.dre-total{margin-top:12px;padding-top:13px;border-top:2px solid #d5ddd6}.dre-result{padding:20px 28px;color:#fff;background:#285e3e}.dre-result strong{font-size:24px}.negative-result{color:#fff!important;background:#9b4d43!important}.negative-result span,.negative-result strong{color:inherit!important}\n.dre-sales-report{padding:22px 28px;border-top:1px solid #e4e8e3}.dre-sales-report .list-header{padding:0 0 16px}.dre-sales-report tfoot td{border-top:2px solid #9ec5fe;background:#e7f1ff}\r\n.movement-status-filter{display:flex;justify-content:flex-end;gap:4px;margin:0 0 10px;padding:4px;border:1px solid var(--bs-border);border-radius:10px;background:#f4f7fa}.movement-status-filter button{display:flex;align-items:center;gap:6px;padding:8px 11px;border:0;border-radius:7px;color:var(--bs-muted);background:transparent;cursor:pointer}.movement-status-filter button.active{color:#fff;background:var(--bs-primary)}\n.movement-status-filter .new-launch-button{margin-right:auto;color:#fff;background:var(--bs-primary);font-weight:600}.movement-status-filter .new-launch-button:hover{background:#0b5ed7}\n.movement-status-filter .print-movements-button{margin-left:8px;color:#fff;background:#285e3e;font-weight:600}.movement-status-filter .print-movements-button:hover{background:#19472e}\n.dashboard-privacy{display:flex;justify-content:flex-end}.dashboard-privacy button{display:flex;align-items:center;gap:7px;padding:8px 12px;border:1px solid var(--bs-border);border-radius:9px;color:var(--bs-primary);background:#fff;font-weight:700;cursor:pointer}.finance-lancamentos-page:not([hidden]){display:flex;flex-direction:column}.finance-lancamentos-page>.finance-summary{order:1}.finance-lancamentos-page>.finance-forms{order:2}.finance-lancamentos-page>.movement-status-filter,.finance-lancamentos-page>.movement-advanced-filters{order:3}.finance-lancamentos-page>.finance-history{order:4}.finance-lancamentos-page>.card.list-card:not(.finance-history){order:5;margin-top:20px}.movement-advanced-filters{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:10px;padding:14px;border:1px solid var(--bs-border);border-radius:12px;background:#fff}.movement-advanced-filters label{font-size:11px;font-weight:700;color:var(--bs-muted)}.movement-advanced-filters input,.movement-advanced-filters select{width:100%;margin-top:5px;padding:8px;border:1px solid var(--bs-border);border-radius:7px}.movement-advanced-filters .btn{align-self:end}@media(max-width:850px){.movement-advanced-filters{grid-template-columns:repeat(2,1fr)}}@media(max-width:580px){.movement-advanced-filters{grid-template-columns:1fr}}\r\n@media(max-width:700px){.dre-filters,.dre-summary,.dre-body{grid-template-columns:1fr}.dre-filters{padding:18px 17px}.dre-summary{padding:0 17px 18px}.dre-body>section{padding:20px 17px}.dre-body>section+section{border-left:0;border-top:1px solid #e4e8e3}.dre-result{padding:18px 17px}}\r\n.open-status{display:inline-block;padding:5px 9px;border-radius:14px;color:#8a5a13;background:#f8e9c5;font-size:11px;font-weight:700}\r\n.recurrence-toggle>span{display:flex;align-items:center;gap:8px;margin-top:12px}.recurrence-toggle input[type=checkbox]{width:17px;height:17px;margin:0;accent-color:#235d3c}\r\n.new-category div{display:flex;align-items:center;gap:7px;margin-top:6px}.new-category div input{margin-top:0}.new-category button{flex:0 0 auto;padding:10px 12px}.account-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:24px}.account-cards article{padding:17px;border:1px solid #dde6df;border-radius:10px;background:#fafcf9}.account-cards span,.account-cards strong,.account-cards small,.account-cards b{display:block}.account-cards span{color:#397553;font-size:10px;font-weight:700;text-transform:uppercase}.account-cards strong{margin-top:4px}.account-cards small{margin-top:3px;color:#78847b}.account-cards b{margin-top:14px;color:#285e3e;font-size:20px}.sort-button{border:0;padding:0;color:inherit;background:transparent;font:inherit;text-transform:inherit;letter-spacing:inherit;cursor:pointer}\n.form-grid .principal-account-option{display:flex;align-items:center;align-self:end;gap:10px;min-height:42px;padding:9px 12px;border:1px solid #cbd8e5;border-radius:8px;background:#f8fbff;cursor:pointer}.form-grid .principal-account-option input{flex:0 0 18px;width:18px;height:18px;margin:0;accent-color:var(--bs-primary)}.principal-account-option span,.principal-account-option strong,.principal-account-option small{display:block}.principal-account-option small{margin-top:2px;color:var(--bs-muted);font-weight:400}.principal-account-badge{display:inline-block;margin-left:7px;padding:3px 7px;border-radius:10px;color:#0f5132;background:#d1e7dd;font-size:9px;font-style:normal;text-transform:uppercase;vertical-align:middle}\n.animal-filter-totals{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:0 28px 20px}.animal-filter-totals article{padding:14px;border-radius:10px;background:#e7f1ff}.animal-filter-totals span,.animal-filter-totals strong{display:block}.animal-filter-totals span{color:var(--bs-muted);font-size:10px;font-weight:700;text-transform:uppercase}.animal-filter-totals strong{margin-top:4px;color:var(--bs-primary);font-size:19px}.search select{padding:9px;border:1px solid var(--bs-border);border-radius:8px;background:#fff}@media(max-width:650px){.animal-filter-totals{grid-template-columns:1fr;padding:0 17px 17px}}\r\n@media(max-width:700px){.account-cards{grid-template-columns:1fr}}\r\n.reminder-count{display:grid;place-items:center;min-width:19px;height:19px;margin-left:5px;border-radius:10px;color:#fff;background:#b84b42;font-size:10px}.agenda-page{display:grid;gap:20px}.agenda-alert{display:grid;gap:5px;padding:15px 18px;border-left:4px solid #b84b42;border-radius:9px;color:#7d312b;background:#fae8e6}.agenda-alert span{font-size:12px}.agenda-list{display:grid}.agenda-list article{display:grid;grid-template-columns:72px 1fr auto;align-items:center;gap:18px;padding:18px 24px;border-top:1px solid #edf0ec}.agenda-list article.high-priority{border-left:4px solid #b84b42}.agenda-date{text-align:center}.agenda-date strong,.agenda-date span,.agenda-date small{display:block}.agenda-date strong{color:#285e3e;font-size:27px}.agenda-date span{text-transform:uppercase}.agenda-list h3{margin:4px 0}.agenda-list p{margin:3px 0;color:#6f7b73;font-size:13px}.priority-label{font-size:9px;font-weight:700;color:#397553}.agenda-actions{display:flex;gap:7px}.completed-event{opacity:.58}.completed-event h3{text-decoration:line-through}.danger-button{color:#9b3d35;background:#fae3e1}@media(max-width:650px){.agenda-list article{grid-template-columns:55px 1fr}.agenda-actions{grid-column:1/-1}.agenda-actions .btn{flex:1}}\r\n.agenda-page{--agenda-blue:#0d6efd;--agenda-dark:#0b3b75;--agenda-soft:#eaf3ff;gap:24px;padding:4px 0 20px}.agenda-overview{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:28px 30px;border-radius:16px;color:#fff;background:linear-gradient(125deg,#0755b8,#1687e8);box-shadow:0 12px 30px rgba(13,110,253,.2)}.agenda-kicker{font-size:11px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;opacity:.78}.agenda-overview h2{margin:5px 0 6px;font-size:30px}.agenda-overview p{margin:0;opacity:.85}.agenda-metrics{display:flex;gap:12px}.agenda-metrics article{min-width:92px;padding:14px;text-align:center;border:1px solid rgba(255,255,255,.25);border-radius:12px;background:rgba(255,255,255,.12)}.agenda-metrics strong,.agenda-metrics span{display:block}.agenda-metrics strong{font-size:25px}.agenda-metrics span{margin-top:2px;font-size:10px;text-transform:uppercase}.agenda-alert{display:flex;align-items:flex-start;gap:13px;padding:16px 18px;border:1px solid #9ec5fe;border-left:4px solid var(--agenda-blue);border-radius:10px;color:#084298;background:#cfe2ff}.agenda-alert-icon{display:grid;place-items:center;flex:0 0 27px;height:27px;border-radius:50%;color:#fff;background:var(--agenda-blue);font-weight:800}.agenda-alert strong,.agenda-alert span{display:block}.agenda-alert span{margin-top:4px}.agenda-form-card,.agenda-events-card{border-color:#d8e4f2;box-shadow:0 8px 28px rgba(20,75,130,.08)}.agenda-form-card .section-title>div{display:flex;align-items:center;gap:12px}.section-icon{display:grid;place-items:center;width:40px;height:40px;border-radius:10px;color:#fff;background:var(--agenda-blue);font-size:23px}.agenda-form-card .form-grid{grid-template-columns:repeat(3,1fr)}.agenda-form-card input,.agenda-form-card select,.agenda-form-card textarea{border-color:#cbd9e8;background:#fff}.agenda-form-card input:focus,.agenda-form-card select:focus,.agenda-form-card textarea:focus{border-color:#86b7fe;box-shadow:0 0 0 3px rgba(13,110,253,.15)}.agenda-save{padding:11px 20px;color:#fff;background:var(--agenda-blue);box-shadow:0 4px 12px rgba(13,110,253,.25)}.agenda-save:hover{background:#0b5ed7}.events-total{padding:6px 11px;border-radius:16px;color:#0d6efd;background:#e7f1ff;font-size:11px;font-weight:700}.agenda-list article{border-color:#e4ebf3;transition:background .18s,transform .18s}.agenda-list article:hover{background:#f8fbff}.agenda-list article.high-priority{border-left-color:#dc3545}.agenda-date{padding:9px 5px;border-radius:11px;color:var(--agenda-blue);background:var(--agenda-soft)}.agenda-date strong{color:inherit}.agenda-date span{font-size:10px;font-weight:700}.agenda-event-content h3{color:#173f68}.priority-label{display:inline-block;padding:4px 8px;border-radius:12px;color:#9a6700;background:#fff3cd}.priority-high{color:#b02a37;background:#f8d7da}.priority-low{color:#146c43;background:#d1e7dd}.complete-button{color:#0d6efd;border:1px solid #9ec5fe;background:#fff}.complete-button:hover{background:#e7f1ff}.danger-button{color:#dc3545;border:1px solid #f1aeb5;background:#fff}.danger-button:hover{background:#f8d7da}.agenda-empty{padding:52px 20px;text-align:center;color:#6c8198}.agenda-empty span{display:grid;place-items:center;width:52px;height:52px;margin:0 auto 12px;border-radius:50%;color:#0d6efd;background:#e7f1ff;font-size:23px}.agenda-empty h3{color:#294c70}.agenda-empty p{margin-top:5px}.completed-event{opacity:.62;background:#f5f7fa}.reminder-count{background:#dc3545}@media(max-width:850px){.agenda-form-card .form-grid{grid-template-columns:repeat(2,1fr)}}@media(max-width:650px){.agenda-overview{align-items:flex-start;flex-direction:column;padding:22px}.agenda-metrics{width:100%}.agenda-metrics article{flex:1}.agenda-form-card .form-grid{grid-template-columns:1fr}.agenda-overview h2{font-size:25px}}\r\n\r\n/* Tema global azul \u2014 visual moderno inspirado no Bootstrap */\r\n:host{--bs-primary:#0d6efd;--bs-primary-dark:#0b5ed7;--bs-primary-soft:#e7f1ff;--bs-navy:#153e68;--bs-border:#d8e2ec;--bs-body:#f4f7fb;--bs-muted:#6c7d90;display:block;min-height:100vh;background:var(--bs-body);color:#24364a}\r\n.session-loading{display:grid;min-height:100vh;place-items:center;color:var(--bs-muted)}.login-page{display:grid;min-height:100vh;place-items:center;padding:24px}.login-card{width:min(420px,100%);padding:34px;border:1px solid var(--bs-border);border-radius:16px;background:#fff;box-shadow:0 18px 50px rgba(25,65,105,.14)}.login-brand{display:flex;align-items:center;gap:11px}.login-brand strong,.login-brand small{display:block}.login-card h1{margin:30px 0 5px;color:var(--bs-navy)}.login-card>p{margin:0 0 22px;color:var(--bs-muted)}.login-card form{display:grid;gap:15px}.login-card label{display:grid;gap:6px;color:#41576d;font-size:12px;font-weight:600}.login-card input{padding:11px;border:1px solid #cbd8e5;border-radius:8px}.login-card button{margin-top:5px;padding:11px}.session-menu{margin-left:auto}.session-logout{width:100%;padding:12px 16px;border:0;border-top:1px solid #e5ebf1;color:#b02a37;background:#fff;text-align:left;cursor:pointer}.producer-users-page{display:grid;gap:20px}\r\n.password-field{position:relative;display:block}.password-field input{box-sizing:border-box;width:100%;padding-right:78px}.login-card .password-toggle{position:absolute;right:5px;top:50%;margin:0;padding:6px 8px;transform:translateY(-50%);border:0;background:transparent;color:var(--bs-blue);font-size:12px;cursor:pointer}.login-card .forgot-password{justify-self:end;margin:-7px 0 0;padding:0;border:0;background:transparent;color:var(--bs-blue);font-size:12px;cursor:pointer}.login-card .forgot-password:disabled{opacity:.6;cursor:wait}\r\n.topbar{position:sticky;z-index:20;top:0;height:72px;border-bottom:1px solid #dce5ef;background:rgba(255,255,255,.96);box-shadow:0 3px 14px rgba(25,65,105,.07);backdrop-filter:blur(10px)}\r\n.brand-mark{background:linear-gradient(135deg,#0755b8,#1687e8);box-shadow:0 5px 13px rgba(13,110,253,.25)}.brand strong{color:var(--bs-navy)}.brand small{color:var(--bs-muted)}\r\n.nav-link,.nav-menu summary{color:#40566d}.nav-link:hover,.nav-menu summary:hover,.nav-menu[open] summary{color:var(--bs-primary);background:var(--bs-primary-soft)}.nav-submenu{border-color:#d8e4f0;box-shadow:0 16px 38px rgba(28,67,105,.16)}.nav-submenu a:hover{background:#f1f7ff}.submenu-icon,.report-icon,.transfer-icon,.dre-icon{background:linear-gradient(135deg,#0d6efd,#1687e8)}\r\nmain{max-width:1240px}.hero h1{color:var(--bs-navy)}.eyebrow{color:var(--bs-primary)!important}.hero p{color:var(--bs-muted)}\r\n.card{border-color:var(--bs-border);border-radius:14px;box-shadow:0 7px 25px rgba(30,70,110,.07)}.section-title h2,.list-header h2{color:var(--bs-navy)}.section-title p,.list-header p{color:var(--bs-muted)}\r\n.form-card{background:#fff}.form-grid label,.report-filters label,.transfer-filters label,.statement-filters label,.dre-filters label,.cash-form label,.cash-period label{color:#41576d}.form-grid input,.form-grid select,.form-grid textarea,.search input,.report-filters input,.report-filters select,.transfer-filters select,.statement-filters input,.statement-filters select,.dre-filters input,.dre-filters select,.cash-form input,.cash-form select,.cash-period input{border-color:#cbd8e5;background:#fff;color:#263b50}.form-grid input:focus,.form-grid select:focus,.form-grid textarea:focus,.search input:focus,.report-filters input:focus,.report-filters select:focus,.statement-filters input:focus,.statement-filters select:focus,.dre-filters input:focus,.dre-filters select:focus{border-color:#86b7fe;box-shadow:0 0 0 3px rgba(13,110,253,.15)}\n.btn{border-radius:7px;transition:background .15s,box-shadow .15s,transform .1s}.btn:active{transform:translateY(1px)}.primary{color:#fff;background:var(--bs-primary);box-shadow:0 3px 9px rgba(13,110,253,.22)}.primary:hover{background:var(--bs-primary-dark)}.secondary{color:#0d6efd;border-color:#9ec5fe;background:#fff}.secondary:hover{background:var(--bs-primary-soft)}\r\n.list-header{border-bottom-color:#e2eaf2;background:#fbfdff}th{color:#577087;background:#f3f7fb}td{border-top-color:#e8eef4}tbody tr:hover>td{background:#f8fbff}.row-actions button{color:var(--bs-primary)}.view-animals{color:#0d6efd;border-color:#9ec5fe;background:#e7f1ff}.view-animals:hover{background:#cfe2ff}\r\n.stats article{background:#e7f1ff}.stats span{color:#58718b}.stats strong{color:#0d6efd}.chart-card{border-top:3px solid var(--bs-primary)}.bar.acquisition{background:#0d6efd}.bar.sale{background:#6ea8fe}.acquisition-dot{background:#0d6efd}.sale-dot{background:#6ea8fe}\r\n.dashboard-finance .balance-card{background:linear-gradient(135deg,#0755b8,#0d6efd)}.dashboard-finance .payable-card{background:linear-gradient(135deg,#b02a37,#dc3545)}.dashboard-finance .receivable-card{background:linear-gradient(135deg,#087990,#0dcaf0)}.dashboard-card{border-color:var(--bs-border);box-shadow:0 7px 24px rgba(25,70,110,.07)}.dashboard-card strong{color:var(--bs-navy)}.pasture-grid header small{color:var(--bs-primary)}.pasture-grid header b,.capacity-bar i{background:var(--bs-primary)}\r\n.location-forms form{background:#f5f9fd}.area-summary span{color:#0d6efd;background:#e7f1ff}.batch-card{border-left-color:var(--bs-primary)}.batch-preview{color:#084298;background:#e7f1ff}.transfer-summary,.report-total,.statement-account{color:#084298;background:#e7f1ff}.transfer-table .selected-row td{background:#eaf3ff}\r\n.finance-summary article{background:linear-gradient(135deg,#0755b8,#1687e8)}.finance-in{color:#198754}.finance-out{color:#dc3545}.cash-type.receive{color:#146c43;background:#d1e7dd}.cash-type.pay{color:#b02a37;background:#f8d7da}.opening-balance td{background:#f0f6fc}.statement-table tfoot td{border-top-color:#9ec5fe;background:#e7f1ff}.dre-summary article{background:#e7f1ff}.dre-summary strong{color:#0d6efd}.dre-result{background:linear-gradient(135deg,#0755b8,#0d6efd)}\r\n.consolidated-balance-card{background:linear-gradient(135deg,#4b2f83,#7652b5)!important;color:#fff}.consolidated-balance-card span,.consolidated-balance-card strong,.consolidated-balance-card small{color:#fff!important}\r\n.dashboard-finance{grid-template-columns:repeat(4,minmax(0,1fr))}@media(max-width:850px){.dashboard-finance{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:580px){.dashboard-finance{grid-template-columns:1fr}}\r\n.report-total strong,.transfer-summary strong{color:#0d6efd}.area-animal-list{border-color:#dce6ef}.badge.ativo,.ativo{color:#146c43;background:#d1e7dd}.badge.vendido,.vendido{color:#997404;background:#fff3cd}.badge.morto,.morto{color:#495057;background:#e9ecef}.success{color:#0f5132;background:#d1e7dd}.error{color:#842029;background:#f8d7da}.open-status{color:#997404;background:#fff3cd}\r\n@media(max-width:580px){.topbar{position:relative}.card{border-radius:11px}}\r\n.sales-page{display:grid;gap:20px}.sales-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.sale-animals{margin-top:22px;padding:20px;border:1px solid var(--bs-border);border-radius:12px;background:#f8fbff}.sale-animals h3{margin:0;color:var(--bs-navy)}.sale-animals>p{margin:5px 0 16px;color:var(--bs-muted);font-size:12px}.animal-check-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;max-height:300px;overflow:auto}.animal-check-grid>label{display:flex;align-items:center;gap:9px;padding:11px;border:1px solid #d8e4f0;border-radius:8px;background:#fff;cursor:pointer}.animal-check-grid input{width:17px;height:17px;accent-color:var(--bs-primary)}.animal-check-grid span,.animal-check-grid strong,.animal-check-grid small{display:block}.animal-check-grid small{margin-top:2px;color:var(--bs-muted)}@media(max-width:850px){.sales-grid{grid-template-columns:1fr 1fr}.animal-check-grid{grid-template-columns:1fr 1fr}}@media(max-width:580px){.sales-grid,.animal-check-grid{grid-template-columns:1fr}}\n.invoice-upload{display:flex;align-items:center;gap:18px;margin:0 28px 22px;padding:18px;border:1px dashed #86b7fe;border-radius:11px;background:#f5f9ff}.invoice-upload>div{flex:1}.invoice-upload strong,.invoice-upload span,.invoice-upload small{display:block}.invoice-upload span{margin-top:4px;color:#60758b;font-size:12px}.invoice-upload small{margin-top:7px;color:#0d6efd;font-weight:600}.invoice-upload label{position:relative;white-space:nowrap;cursor:pointer}.invoice-upload input[type=file]{position:absolute;width:1px;height:1px;overflow:hidden;opacity:0}.invoice-progress{color:#0d6efd!important;font-weight:600}.finance-pending{padding:13px;border-radius:9px;background:#fff8e7}.finance-pending>span{display:flex;align-items:center;gap:8px}.finance-pending input[type=checkbox]{width:18px;height:18px;margin:0;accent-color:#0d6efd}.disabled{cursor:wait!important;opacity:.6}@media(max-width:650px){.invoice-upload{align-items:stretch;flex-direction:column;margin:0 17px 20px}.invoice-upload label{text-align:center}}\r\n.pending-batches{margin:26px -28px -26px;border-top:1px solid #dfe8f1;background:#fbfdff}.pending-title{display:flex;align-items:center;justify-content:space-between;padding:20px 28px}.pending-title h3{margin:0;color:#153e68}.pending-title p{margin:4px 0 0;color:#6c7d90;font-size:12px}.pending-title>strong{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;color:#fff;background:#0d6efd}.pending-batches article{display:grid;grid-template-columns:1.2fr 1fr auto;align-items:center;gap:18px;padding:17px 28px;border-top:1px solid #e6edf4}.pending-batches article.current-draft{box-shadow:inset 4px 0 #0d6efd;background:#f1f7ff}.pending-batches article>div:first-child strong,.pending-batches article>div:first-child span{display:block}.pending-batches article>div:first-child span{margin-top:4px;color:#718296;font-size:11px}.pending-data{display:flex;gap:18px}.pending-data span,.pending-data b{display:block}.pending-data span{color:#718296;font-size:10px;text-transform:uppercase}.pending-data b{margin-top:3px;color:#29445f;font-size:12px;text-transform:none}.pending-actions{display:flex;gap:7px}.pending-empty{padding:30px;text-align:center;border-top:1px solid #e6edf4;color:#718296}@media(max-width:800px){.pending-batches article{grid-template-columns:1fr}.pending-actions .btn{flex:1}}@media(max-width:580px){.pending-batches{margin-right:-17px;margin-left:-17px}.pending-title,.pending-batches article{padding-right:17px;padding-left:17px}.pending-data{justify-content:space-between}}\r\n.sale-link-data{display:grid;grid-template-columns:2fr repeat(3,1fr);gap:12px;align-items:end;margin-bottom:20px}.sale-link-data>label{color:#41576d;font-size:12px;font-weight:600}.sale-link-data>label select{width:100%;margin-top:7px;padding:10px 12px;border:1px solid #cbd8e5;border-radius:8px;outline:none;background:#fff;color:#263b50}.sale-link-data>label select:focus{border-color:#86b7fe;box-shadow:0 0 0 3px rgba(13,110,253,.15)}.sale-link-data>span{min-height:43px;padding:9px 12px;border:1px solid #d8e4f0;border-radius:8px;background:#fff}.sale-link-data small,.sale-link-data strong{display:block}.sale-link-data small{color:var(--bs-muted)}.sale-link-data strong{margin-top:3px}.quantity-warning{margin:0 0 14px;padding:12px;border:1px solid #f0b8b8;border-radius:8px;background:#fff0f0;color:#9b2c2c}@media(max-width:850px){.sale-link-data{grid-template-columns:1fr 1fr}}@media(max-width:580px){.sale-link-data{grid-template-columns:1fr}}\n.prior-cash-summary{display:flex;justify-content:flex-end;align-items:center;gap:20px;margin-top:22px;padding:14px 0;border-top:1px solid var(--bs-border)}.prior-cash-button{display:block;margin-left:auto}.prior-accounts{margin-top:18px}.dre-analysis{margin:24px 28px;padding-top:22px;border-top:1px solid var(--bs-border)}.dre-analysis>h3{margin:0;color:var(--bs-navy)}.dre-analysis>p{color:var(--bs-muted);font-size:12px}@media(max-width:650px){.prior-cash-summary{align-items:flex-end;flex-direction:column;gap:6px}}\r\n.sales-page input.ng-invalid.ng-touched,.sales-page select.ng-invalid.ng-touched,.sales-page textarea.ng-invalid.ng-touched{border-color:#dc3545!important;background:#fff5f5!important;box-shadow:0 0 0 3px rgba(220,53,69,.12)}.sales-page input.ng-invalid.ng-touched:focus,.sales-page select.ng-invalid.ng-touched:focus{outline-color:#dc3545}.dre-analysis h4{margin:22px 0 8px;color:var(--bs-navy)}.dre-matrix{min-width:900px}.dre-matrix th:not(:first-child),.dre-matrix td:not(:first-child){min-width:155px}.dre-matrix td small{display:block;margin-top:4px;color:var(--bs-muted);white-space:nowrap}.dre-matrix td strong{display:block}\r\ninput.ng-invalid.ng-touched,select.ng-invalid.ng-touched,textarea.ng-invalid.ng-touched{border-color:#dc3545!important;background:#fff5f5!important;box-shadow:0 0 0 3px rgba(220,53,69,.12)}\r\n.stock-opening{display:flex;align-items:baseline;justify-content:flex-end;gap:8px;padding:0 28px 20px;color:var(--bs-muted)}.stock-opening strong{color:var(--bs-primary);font-size:26px}.stock-opening small{font-size:11px}.stock-table .stock-in{color:#198754}.stock-table .stock-out{color:#dc3545}.stock-table tbody tr:last-child td{border-bottom:3px solid var(--bs-primary)}\r\n.stock-detail-action{display:flex;justify-content:flex-end;padding:20px 28px}.stock-age-table td:nth-child(2),.stock-age-table td:nth-child(3){max-width:360px;color:var(--bs-muted);font-size:12px;line-height:1.6}\r\n.registration-stock-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;padding:0 28px 28px}.registration-stock-block{overflow:hidden;border:2px solid #cbdbea;border-radius:12px;background:#fff;box-shadow:0 4px 14px rgba(30,70,110,.06)}.registration-stock-header{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 16px;color:#fff;background:#245f91}.registration-stock-header span small{display:block;margin-bottom:1px;color:#cfe4f7;font-size:9px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}.registration-stock-header h3{margin:0;padding:0;color:#fff;font-size:18px}.registration-stock-header p{margin:1px 0 0;color:#dcecf8;font-size:11px}.registration-stock-header>strong{display:flex;align-items:baseline;gap:5px;font-size:23px}.registration-stock-header>strong small{font-size:10px;font-weight:600;text-transform:uppercase}.registration-stock-block table{font-size:12px}.registration-stock-block th{padding:8px 11px;font-size:9px}.registration-stock-block td{padding:8px 11px}.registration-stock-block tfoot td{border-top:2px solid #cbdbea;background:#eef5fb}.registration-stock-block .table-wrap{overflow:visible}\r\n.registration-stock-all{grid-column:1/-1;border-color:#86b49a}.registration-stock-all .registration-stock-header{background:#286a47}.registration-stock-all tfoot td{border-top-color:#86b49a;background:#e8f3ec}\r\n.pasture-catalog{display:flex;flex-wrap:wrap;gap:7px;margin-top:14px}.pasture-catalog>span{display:flex;align-items:center;gap:8px;padding:6px 8px 6px 11px;border:1px solid #dce6ef;border-radius:20px;background:#fff;font-size:12px}.pasture-catalog button,.area-summary button.danger{border:0;background:transparent;color:#b42318;cursor:pointer;font-size:11px;font-weight:700}\r\n@media(max-width:900px){.registration-stock-grid{grid-template-columns:1fr}}@media(max-width:580px){.registration-stock-grid{padding:0 17px 20px}.registration-stock-header{padding:11px 13px}.registration-stock-block th,.registration-stock-block td{padding:7px 9px}}\r\n.dre-analysis{min-width:0;max-width:calc(100% - 56px);overflow:visible}.dre-analysis>.table-wrap{display:block;width:100%;max-width:100%;margin-bottom:26px;overflow-x:auto;overscroll-behavior-x:contain}.dre-analysis>.table-wrap::-webkit-scrollbar,.dre-fixed-scroll::-webkit-scrollbar{height:12px}.dre-analysis>.table-wrap::-webkit-scrollbar-thumb,.dre-fixed-scroll::-webkit-scrollbar-thumb{border-radius:8px;background:#738ca1}.dre-analysis>.table-wrap::-webkit-scrollbar-track,.dre-fixed-scroll::-webkit-scrollbar-track{background:#edf2f7}\r\n.dre-analysis>.table-wrap .dre-matrix{width:max-content}.dre-fixed-scroll{display:none;position:fixed;bottom:0;z-index:1000;height:18px;overflow-x:auto;overflow-y:hidden;border:1px solid #c8d4df;border-bottom:0;border-radius:7px 7px 0 0;background:#edf2f7;box-shadow:0 -3px 10px rgba(17,45,74,.18)}.dre-fixed-scroll.visible{display:block}.dre-fixed-scroll>div{height:1px}.investment-total{text-align:right}.investment-total small,.investment-total strong{display:block}.investment-total small{color:var(--bs-muted);font-size:11px;text-transform:uppercase}.investment-total strong{margin-top:4px;color:var(--bs-primary);font-size:22px}.sale-pending{margin-top:25px}\r\n.dre-matrix th:first-child,.dre-matrix td:first-child{width:260px;min-width:260px;max-width:260px}\r\n.dre-month-value{display:flex;align-items:baseline;justify-content:flex-end;gap:7px;white-space:nowrap}.dre-month-value span{color:var(--bs-primary);font-size:10px;font-weight:700}.dre-matrix td>small{display:block;margin-top:5px;color:var(--bs-muted);font-size:10px}.dre-analysis{scroll-margin-top:90px}\r\n.dre-group-row td{padding:12px 14px!important;color:var(--bs-navy);background:#e7f1ff!important;text-align:left}.dre-group-row strong{font-size:13px;text-transform:uppercase;letter-spacing:.04em}\n.dre-category-row td{border-top:2px solid #d7e1ea;background:#f8fafc}.dre-detail-row td{padding-top:8px!important;padding-bottom:8px!important;color:var(--bs-muted);font-size:11px;background:#fff}.dre-detail-row td:first-child span{display:block;padding-left:18px;position:relative}.dre-detail-row td:first-child span::before{content:'\u21B3';position:absolute;left:2px;color:var(--bs-primary)}.dre-detail-row td:not(:first-child) span{white-space:nowrap}\n.dre-matrix thead th:not(:first-child){text-align:center!important}\r\n.dre-matrix tfoot td{padding:12px 14px;border-top:2px solid #b9c9d8;white-space:nowrap}.dre-result-row td,.dre-accumulated-row td{color:#17324d;background:#eef4f8}.dre-matrix tfoot td.negative-value{color:#b42318}.dre-matrix tfoot td:first-child{position:sticky;left:0;z-index:2}\r\n.finance-lock{max-width:760px;margin:0 auto}.lock-current{margin:0 28px 22px;padding:18px;border-radius:10px;color:#084298;background:#e7f1ff}.lock-current span,.lock-current strong{display:block}.lock-current strong{margin-top:5px;font-size:22px}\r\n.new-category .category-edit-actions{align-items:center;flex-wrap:wrap;margin-top:5px}.new-category .category-edit-actions button{border:0;padding:2px;color:#0d6efd;background:transparent;cursor:pointer;font-size:11px;font-weight:600}\n.agenda-list-tools{display:flex;align-items:center;gap:10px}.agenda-list-tools .agenda-save{padding:8px 14px}@media(max-width:650px){.agenda-events-card .list-header{align-items:flex-start;flex-direction:column}.agenda-list-tools{width:100%;justify-content:space-between}.agenda-list-tools .agenda-save{flex:1}}\n.calendar-open{padding:8px 14px;color:#0d6efd;border:1px solid #9ec5fe;background:#fff}.calendar-open:hover{background:#e7f1ff}\n.copy-date-title{display:inline-block;cursor:pointer;text-decoration:underline;text-decoration-style:dotted;text-underline-offset:3px}.copy-date-title:hover{color:var(--bs-primary)}.copy-date-title:focus-visible{border-radius:3px;outline:2px solid var(--bs-primary);outline-offset:2px}\n"] }]
    }], null, { controlarSaidaMenus: [{
            type: HostListener,
            args: ['document:mousemove', ['$event']]
        }], atualizarBarraDre: [{
            type: HostListener,
            args: ['window:scroll']
        }, {
            type: HostListener,
            args: ['window:resize']
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 32 }); })();
//# sourceMappingURL=app.component.js.map