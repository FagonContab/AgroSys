import { Directive, ElementRef, forwardRef, HostListener, inject } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import * as i0 from "@angular/core";
export class MoedaDirective {
    elemento = inject((ElementRef)).nativeElement;
    valor = null;
    alterar = (valor) => { };
    tocar = () => { };
    constructor() { this.elemento.type = 'text'; this.elemento.inputMode = 'decimal'; }
    writeValue(valor) { this.valor = valor === null || valor === undefined ? null : Number(valor); this.formatar(); }
    registerOnChange(fn) { this.alterar = fn; }
    registerOnTouched(fn) { this.tocar = fn; }
    setDisabledState(desabilitado) { this.elemento.disabled = desabilitado; }
    focar() { this.elemento.value = this.valor === null ? '' : this.valor.toFixed(2).replace('.', ','); }
    digitar(texto) { const limpo = texto.replace(/R\$|\s|\./g, '').replace(',', '.').replace(/[^\d.-]/g, ''); const numero = limpo === '' ? null : Number(limpo); this.valor = numero !== null && Number.isFinite(numero) ? numero : null; this.alterar(this.valor); }
    sair() { this.tocar(); this.formatar(); }
    formatar() { this.elemento.value = this.valor === null ? '' : this.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
    static ɵfac = function MoedaDirective_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || MoedaDirective)(); };
    static ɵdir = /*@__PURE__*/ i0.ɵɵdefineDirective({ type: MoedaDirective, selectors: [["input", "formControlName", "valortotal"], ["input", "formControlName", "valorcompra"], ["input", "formControlName", "valorvenda"], ["input", "formControlName", "valor"], ["input", "formControlName", "saldoinicial"]], hostBindings: function MoedaDirective_HostBindings(rf, ctx) { if (rf & 1) {
            i0.ɵɵlistener("focus", function MoedaDirective_focus_HostBindingHandler() { return ctx.focar(); })("input", function MoedaDirective_input_HostBindingHandler($event) { return ctx.digitar($event.target.value); })("blur", function MoedaDirective_blur_HostBindingHandler() { return ctx.sair(); });
        } }, features: [i0.ɵɵProvidersFeature([{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => MoedaDirective), multi: true }])] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(MoedaDirective, [{
        type: Directive,
        args: [{ selector: 'input[formControlName="valorTotal"],input[formControlName="valorCompra"],input[formControlName="valorVenda"],input[formControlName="valor"],input[formControlName="saldoInicial"]', standalone: true, providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => MoedaDirective), multi: true }] }]
    }], () => [], { focar: [{
            type: HostListener,
            args: ['focus']
        }], digitar: [{
            type: HostListener,
            args: ['input', ['$event.target.value']]
        }], sair: [{
            type: HostListener,
            args: ['blur']
        }] }); })();
//# sourceMappingURL=moeda.directive.js.map