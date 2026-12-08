import { Directive, ElementRef, inject } from '@angular/core';
import * as i0 from "@angular/core";
export class AnoQuatroDirective {
    elemento = inject((ElementRef)).nativeElement;
    constructor() { this.elemento.min = this.elemento.min || '1000-01-01'; this.elemento.max = this.elemento.max || '9999-12-31'; }
    static ɵfac = function AnoQuatroDirective_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AnoQuatroDirective)(); };
    static ɵdir = /*@__PURE__*/ i0.ɵɵdefineDirective({ type: AnoQuatroDirective, selectors: [["input", "type", "date"]] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AnoQuatroDirective, [{
        type: Directive,
        args: [{ selector: 'input[type="date"]', standalone: true }]
    }], () => [], null); })();
//# sourceMappingURL=ano-quatro.directive.js.map