import * as i0 from '@angular/core';
import { EventEmitter, AfterViewInit, OnInit, OnDestroy, ElementRef, OnChanges, SimpleChanges, AfterContentInit, AfterViewChecked, TrackByFunction, TemplateRef, Type, Injector, InjectionToken, QueryList, PipeTransform, EnvironmentProviders, Provider, DestroyRef, Signal } from '@angular/core';
import { AbstractControl, NgControl, ControlValueAccessor, FormBuilder, FormControl, FormGroup, FormGroupDirective } from '@angular/forms';
import * as rxjs from 'rxjs';
import { Observable, BehaviorSubject } from 'rxjs';
import { Route, CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import * as _insight_ui from '@insight/ui';
import { HttpParams, HttpResponse, HttpInterceptorFn } from '@angular/common/http';

declare const I_ICON_NAMES: {
    readonly add: "fa-solid fa-plus";
    readonly 'angle-down': "fa-solid fa-angle-down";
    readonly 'angle-up': "fa-solid fa-angle-up";
    readonly 'arrow-down': "fa-solid fa-arrow-down";
    readonly 'arrow-up': "fa-solid fa-arrow-up";
    readonly back: "fa-solid fa-chevron-left";
    readonly bars: "fa-solid fa-bars";
    readonly cancel: "fa-solid fa-xmark";
    readonly calendar: "fa-solid fa-calendar-days";
    readonly check: "fa-solid fa-check";
    readonly 'check-circle': "fa-solid fa-circle-check";
    readonly code: "fa-solid fa-code";
    readonly delete: "fa-solid fa-trash";
    readonly edit: "fa-solid fa-pen";
    readonly ellipsis: "fa-solid fa-ellipsis";
    readonly exclamation: "fa-solid fa-circle-exclamation";
    readonly 'file-excel': "fa-solid fa-file-excel";
    readonly 'file-pdf': "fa-solid fa-file-pdf";
    readonly 'folder-open': "fa-solid fa-folder-open";
    readonly hashtag: "fa-solid fa-hashtag";
    readonly info: "fa-solid fa-circle-info";
    readonly 'layer-group': "fa-solid fa-layer-group";
    readonly link: "fa-solid fa-arrow-up-right-from-square";
    readonly maximize: "fa-solid fa-window-maximize";
    readonly 'map-marker': "fa-solid fa-location-dot";
    readonly next: "fa-solid fa-chevron-right";
    readonly prev: "fa-solid fa-chevron-left";
    readonly up: "fa-solid fa-angle-up";
    readonly down: "fa-solid fa-angle-down";
    readonly save: "fa-solid fa-floppy-disk";
    readonly signature: "fa-solid fa-file-signature";
    readonly 'sort-asc': "fa-solid fa-arrow-down-a-z";
    readonly 'sort-dsc': "fa-solid fa-arrow-down-z-a";
    readonly sync: "fa-solid fa-arrows-rotate";
    readonly tags: "fa-solid fa-tags";
    readonly user: "fa-solid fa-user";
    readonly users: "fa-solid fa-users";
    readonly unlock: "fa-solid fa-unlock";
    readonly upload: "fa-solid fa-cloud-arrow-up";
    readonly view: "fa-solid fa-eye";
    readonly x: "fa-solid fa-xmark";
    readonly 'x-circle': "fa-solid fa-circle-xmark";
};
declare const I_ICON_SIZES: {
    readonly '3xs': "i-icon-3xs";
    readonly '2xs': "i-icon-2xs";
    readonly xs: "i-icon-xs";
    readonly sm: "i-icon-sm";
    readonly md: "i-icon-md";
    readonly lg: "i-icon-lg";
    readonly xl: "i-icon-xl";
    readonly '2xl': "i-icon-2xl";
    readonly '3xl': "i-icon-3xl";
    readonly '4xl': "i-icon-4xl";
};
type IIconName = keyof typeof I_ICON_NAMES;
type IIconSize = keyof typeof I_ICON_SIZES;
declare class IIcon {
    icon: IIconName | string;
    size: IIconSize;
    get iconSize(): string;
    get iconClass(): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<IIcon, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IIcon, "i-icon", never, { "icon": { "alias": "icon"; "required": false; }; "size": { "alias": "size"; "required": false; }; }, {}, never, never, true, never>;
}

type IFormControlErrorMessage = {
    required?: string;
    requiredTrue?: string;
    minlength?: string;
    maxlength?: string;
    pattern?: string;
    email?: string;
    min?: string;
    max?: string;
    [key: string]: string | undefined;
};
type IUISize = '3xs' | '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type IUIVariant = 'primary' | 'info' | 'warning' | 'danger' | 'success' | 'outline';

type IErrorContext = {
    label: string;
    error: any;
    control: AbstractControl | null;
};
declare function resolveControlErrorMessage(ngControl: NgControl | null, label: string | undefined, errorMessage?: IFormControlErrorMessage, extraFactories?: Record<string, (ctx: IErrorContext) => string>): string | null;
declare function isControlRequired(ngControl: NgControl | null, errorMessage?: IFormControlErrorMessage): boolean;

type IButtonType = 'button' | 'submit' | 'reset';
type IButtonSize = Extract<IUISize, '3xs' | '2xs' | 'xs' | 'sm' | 'md' | 'lg'>;
type IButtonVariant = Extract<IUIVariant, 'primary' | 'warning' | 'danger' | 'success' | 'outline'>;
declare class IButton {
    placeholder: boolean;
    disabled: boolean;
    loading: boolean;
    type: IButtonType;
    ariaLabel: string | undefined;
    loadingText: string;
    variant: IButtonVariant;
    size: IButtonSize;
    icon: IIconName | (string & {}) | undefined;
    routerLink?: any[] | string;
    queryParams?: Record<string, any>;
    fragment?: string;
    state?: any;
    href?: string;
    target?: '_blank' | '_self' | '_parent' | '_top';
    rel?: string;
    readonly onClick: EventEmitter<MouseEvent>;
    get isDisabled(): boolean;
    get computedRel(): string | null;
    get hostVariant(): string;
    get hostSize(): string;
    get ariaDisabled(): string | null;
    get ariaBusy(): string | null;
    get mode(): string;
    handleClick(event: MouseEvent): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IButton, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IButton, "i-button", never, { "placeholder": { "alias": "placeholder"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "loading": { "alias": "loading"; "required": false; }; "type": { "alias": "type"; "required": false; }; "ariaLabel": { "alias": "ariaLabel"; "required": false; }; "loadingText": { "alias": "loadingText"; "required": false; }; "variant": { "alias": "variant"; "required": false; }; "size": { "alias": "size"; "required": false; }; "icon": { "alias": "icon"; "required": false; }; "routerLink": { "alias": "routerLink"; "required": false; }; "queryParams": { "alias": "queryParams"; "required": false; }; "fragment": { "alias": "fragment"; "required": false; }; "state": { "alias": "state"; "required": false; }; "href": { "alias": "href"; "required": false; }; "target": { "alias": "target"; "required": false; }; "rel": { "alias": "rel"; "required": false; }; }, { "onClick": "onClick"; }, never, ["*"], true, never>;
    static ngAcceptInputType_placeholder: unknown;
    static ngAcceptInputType_disabled: unknown;
    static ngAcceptInputType_loading: unknown;
}

declare class IActionPlaceholder {
    size: IButtonSize;
    get width(): string;
    get height(): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<IActionPlaceholder, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IActionPlaceholder, "i-action-placeholder", never, { "size": { "alias": "size"; "required": false; }; }, {}, never, never, true, never>;
}

declare class IAvatar {
    /** Image URL. When empty or on error, falls back to fallbackSrc or icon. */
    src?: string | null;
    /** Alt text for the image. */
    alt?: string;
    /**
     * Container size.
     * - `number` → treated as pixels (e.g. `200` = 200px)
     * - `IIconSize` string → uses a preset mapping (e.g. `'lg'` = 64px)
     * @default 40
     */
    size: number | IIconSize;
    /**
     * Container shape.
     * @default 'circle'
     */
    shape?: 'circle' | 'square' | 'rounded-square';
    /** Fallback image URL. Used when `src` fails to load. If not set (or also fails), shows the user icon. */
    fallbackSrc?: string | null;
    /** Additional CSS classes to inject onto the host element (e.g. `"border-2 border-primary"`). */
    className?: string;
    /** Whether the primary `src` image failed to load. */
    hasError: boolean;
    /** Whether the `fallbackSrc` image also failed to load. */
    hasFallbackError: boolean;
    readonly baseClass = true;
    get attrShape(): string;
    get resolvedSizePx(): number;
    get hostClass(): string | undefined;
    /** Icon size for the fallback `<i-icon>`. */
    get resolvedIconSize(): IIconSize;
    onImgError(): void;
    onFallbackError(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IAvatar, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IAvatar, "i-avatar", never, { "src": { "alias": "src"; "required": false; }; "alt": { "alias": "alt"; "required": false; }; "size": { "alias": "size"; "required": false; }; "shape": { "alias": "shape"; "required": false; }; "fallbackSrc": { "alias": "fallbackSrc"; "required": false; }; "className": { "alias": "className"; "required": false; }; }, {}, never, never, true, never>;
}

type IBannerVariant = 'neutral' | 'primary' | 'success' | 'info' | 'warning' | 'danger';
declare class IBanner implements AfterViewInit {
    message: string | null | undefined;
    variant: IBannerVariant;
    prefixIcon: string;
    suffixIcon: string;
    closable: boolean;
    closeLabel: string;
    open: boolean | undefined;
    defaultOpen: boolean;
    readonly openChange: EventEmitter<boolean>;
    readonly onClose: EventEmitter<MouseEvent>;
    private projected;
    private readonly cdr;
    private readonly destroyRef;
    private dismissed;
    private initialOpen;
    private hasChildren;
    get visible(): boolean;
    ngAfterViewInit(): void;
    close(event: MouseEvent): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IBanner, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IBanner, "i-banner", never, { "message": { "alias": "message"; "required": false; }; "variant": { "alias": "variant"; "required": false; }; "prefixIcon": { "alias": "prefixIcon"; "required": false; }; "suffixIcon": { "alias": "suffixIcon"; "required": false; }; "closable": { "alias": "closable"; "required": false; }; "closeLabel": { "alias": "closeLabel"; "required": false; }; "open": { "alias": "open"; "required": false; }; "defaultOpen": { "alias": "defaultOpen"; "required": false; }; }, { "openChange": "openChange"; "onClose": "onClose"; }, never, ["*"], true, never>;
    static ngAcceptInputType_closable: unknown;
    static ngAcceptInputType_open: unknown;
    static ngAcceptInputType_defaultOpen: unknown;
}

type RouterLinkInput = string | any[] | undefined;
declare class ICard implements OnInit {
    href?: string | null;
    routerLink?: RouterLinkInput;
    queryParams?: Record<string, any> | null;
    fragment?: string;
    replaceUrl: boolean;
    skipLocationChange: boolean;
    state?: Record<string, any>;
    target?: '_self' | '_blank' | '_parent' | '_top' | string;
    rel?: string | null;
    disabled: boolean;
    /** Standard event name for Angular + React parity */
    readonly onClick: EventEmitter<MouseEvent>;
    get useRouterLink(): boolean;
    ngOnInit(): void;
    get relAttr(): string | null;
    get hrefAttr(): string | null;
    handleClick(ev: MouseEvent): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ICard, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ICard, "i-card", never, { "href": { "alias": "href"; "required": false; }; "routerLink": { "alias": "routerLink"; "required": false; }; "queryParams": { "alias": "queryParams"; "required": false; }; "fragment": { "alias": "fragment"; "required": false; }; "replaceUrl": { "alias": "replaceUrl"; "required": false; }; "skipLocationChange": { "alias": "skipLocationChange"; "required": false; }; "state": { "alias": "state"; "required": false; }; "target": { "alias": "target"; "required": false; }; "rel": { "alias": "rel"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; }, { "onClick": "onClick"; }, never, ["*"], true, never>;
}
declare class ICardImage {
    src: string;
    static ɵfac: i0.ɵɵFactoryDeclaration<ICardImage, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ICardImage, "i-card-image", never, { "src": { "alias": "src"; "required": false; }; }, {}, never, never, true, never>;
}
declare class ICardBody {
    static ɵfac: i0.ɵɵFactoryDeclaration<ICardBody, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ICardBody, "i-card-body", never, {}, {}, never, ["*"], true, never>;
}
declare class ICardFooter {
    static ɵfac: i0.ɵɵFactoryDeclaration<ICardFooter, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ICardFooter, "i-card-footer", never, {}, {}, never, ["*"], true, never>;
}
declare class ICardModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<ICardModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<ICardModule, never, [typeof ICard, typeof ICardBody, typeof ICardFooter, typeof ICardImage], [typeof ICard, typeof ICardBody, typeof ICardFooter, typeof ICardImage]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<ICardModule>;
}

type ICodeHighlighter = 'auto' | 'hljs' | 'none';
declare class ICodeViewer {
    private readonly cdr;
    private readonly http;
    private projectedTpl;
    private _languageOverride;
    set language(v: string | null | undefined);
    get language(): string | null;
    private _file;
    set file(v: string | null | undefined);
    get file(): string;
    private _code;
    set code(v: string | null | undefined);
    get code(): string;
    wrap: boolean;
    compact: boolean;
    /** default false */
    lineNumbers: boolean;
    /** overlay controls */
    overlay: boolean;
    showFileType: boolean;
    copy: boolean;
    scroll: boolean;
    private _heightPx;
    set height(v: any);
    get height(): any;
    highlighter: ICodeHighlighter;
    readonly onFileLoaded: EventEmitter<{
        file: string;
        language: string;
    }>;
    loading: boolean;
    error: string;
    renderedHtml: string;
    copied: boolean;
    lineNumberList: number[];
    private requestSeq;
    private _fileLanguage;
    private hljsPromise;
    private hljs;
    get heightPx(): number | null;
    get scrollEffective(): boolean;
    get showOverlay(): boolean;
    get effectiveLanguage(): string;
    get fileTypeLabel(): string;
    private recompute;
    private countLines;
    private readProjectedContent;
    private shouldUseHljs;
    private renderToHtmlSync;
    private maybeHighlightAsync;
    private highlightWithHljs;
    private loadHljsIfNeeded;
    private loadFile;
    onCopy(): Promise<void>;
    static ɵfac: i0.ɵɵFactoryDeclaration<ICodeViewer, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ICodeViewer, "i-code-viewer", never, { "language": { "alias": "language"; "required": false; }; "file": { "alias": "file"; "required": false; }; "code": { "alias": "code"; "required": false; }; "wrap": { "alias": "wrap"; "required": false; }; "compact": { "alias": "compact"; "required": false; }; "lineNumbers": { "alias": "lineNumbers"; "required": false; }; "overlay": { "alias": "overlay"; "required": false; }; "showFileType": { "alias": "showFileType"; "required": false; }; "copy": { "alias": "copy"; "required": false; }; "scroll": { "alias": "scroll"; "required": false; }; "height": { "alias": "height"; "required": false; }; "highlighter": { "alias": "highlighter"; "required": false; }; }, { "onFileLoaded": "onFileLoaded"; }, never, ["*"], true, never>;
    static ngAcceptInputType_wrap: any;
    static ngAcceptInputType_compact: any;
    static ngAcceptInputType_lineNumbers: any;
    static ngAcceptInputType_overlay: any;
    static ngAcceptInputType_showFileType: any;
    static ngAcceptInputType_copy: any;
    static ngAcceptInputType_scroll: any;
}
declare class ICodeViewerModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<ICodeViewerModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<ICodeViewerModule, never, [typeof ICodeViewer], [typeof ICodeViewer]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<ICodeViewerModule>;
}

/**
 * IInput
 * Version: 2.0.0
 *
 * - Simple CVA text input
 * - Masking is handled by IInputMaskDirective on the inner <input>
 */

type IInputAddonKind = 'icon' | 'text' | 'button' | 'link' | 'loading';
type IInputAddonType = {
    type: IInputAddonKind;
};
type IInputAddonLoading = {
    type: 'loading';
    visible?: boolean;
} & IInputAddonType;
type IInputAddonIcon = {
    type: 'icon';
    icon: string;
    visible?: boolean;
} & IInputAddonType;
type IInputAddonText = {
    type: 'text';
    text: string;
    visible?: boolean;
} & IInputAddonType;
type IInputAddonButton = {
    type: 'button';
    disabled?: boolean;
    icon: string;
    onClick?: () => void;
    visible?: boolean;
    variant?: IButtonVariant;
} & IInputAddonType;
type IInputAddonLink = {
    type: 'link';
    icon: string;
    href?: string;
    visible?: boolean;
    variant?: IButtonVariant;
} & IInputAddonType;
type IInputAddons = IInputAddonLoading | IInputAddonIcon | IInputAddonText | IInputAddonButton | IInputAddonLink;
declare class IInputAddon {
    addon: IInputAddons | undefined;
    get addonKind(): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<IInputAddon, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IInputAddon, "i-input-addon", never, { "addon": { "alias": "addon"; "required": true; }; }, {}, never, never, true, never>;
}
type IInputMaskType = 'date' | 'integer' | 'number' | 'currency' | 'time' | 'lowercase' | 'uppercase';
type IInputMask = {
    type: IInputMaskType;
    /**
     * Optional format, used for:
     * - type: 'date' → e.g. 'dd/MM/yyyy', 'yyyy-MM-dd'
     * - type: 'time' → e.g. 'HH:mm', 'HH:mm:ss'
     * For 'integer' | 'number' | 'currency' format is currently ignored.
     */
    format?: string;
};
declare class IInputMaskDirective implements OnInit, OnChanges {
    mask: IInputMask | undefined;
    /**
     * When true (default), an empty input is auto-filled with today's date
     * (or current time) on init and on focus. Set to false inside components
     * that provide their own initial value (e.g. IDatepicker).
     */
    autoDefault: boolean;
    /** Whether initial default (today / now) has been applied */
    private _defaultApplied;
    private elRef;
    ngOnInit(): void;
    ngOnChanges(changes: SimpleChanges): void;
    /**
     * Resolve the real native input/textarea.
     * Works for:
     * - <input iInputMask ...>
     * - <textarea iInputMask ...>
     * - <i-input iInputMask ...> (wrapper custom element)
     */
    private get nativeInput();
    private get hasMask();
    private safeSetSelectionRange;
    private dispatchInputEvent;
    private computeDefaultForMask;
    private applyInitialDefaultIfNeeded;
    private isControlKey;
    private daysInMonth;
    /** Split date format into tokens (dd, MM, yyyy) and separators. */
    private splitDateFormat;
    /** Segments (day, month, year) with actual positions in current value. */
    private getDateSegments;
    /** Format day/month/year back to string according to format tokens. */
    private formatDateFromParts;
    /** Places digits in date segments and inserts completed separators. */
    private applyDateMaskDigitsOnly;
    private applyDateMask;
    private adjustDateSegmentByArrow;
    private splitTimeFormat;
    private getTimeSegments;
    private formatTimeFromParts;
    private normalizeTimeValue;
    private applyTimeMaskDigitsOnly;
    private applyTimeMask;
    private adjustTimeSegmentByArrow;
    private applyNumericMask;
    private applyTextCaseMask;
    private countDigitsBeforePos;
    /** caret index in formatted string after `digitCount` digits */
    private caretPosAfterDigits;
    private clamp;
    /** Inserts a digit into the date segment at the caret. */
    private handleDateDigitKey;
    /** Pads the active segment and moves the caret past its separator. */
    private handleDateSeparatorKey;
    /**
     * Smart digit typing for TIME (similar behavior, keeps segments fixed-length).
     * - HH:mm       => keeps hour/min 2 digits
     * - HH:mm:ss    => keeps hour/min/sec 2 digits
     */
    private handleTimeDigitKey;
    private normalizePastedDate;
    private normalizePastedTime;
    onInput(): void;
    onBlur(): void;
    onFocus(): void;
    onKeydown(event: KeyboardEvent): void;
    onPaste(event: ClipboardEvent): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IInputMaskDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<IInputMaskDirective, "[iInputMask]", never, { "mask": { "alias": "iInputMask"; "required": false; }; "autoDefault": { "alias": "autoDefault"; "required": false; }; }, {}, never, never, true, never>;
}
declare class IInput implements ControlValueAccessor {
    type: string;
    placeholder: string;
    autocomplete: string | undefined;
    readonly: boolean;
    /** invalid state (controlled by form or wrapper) */
    invalid: boolean;
    mask: IInputMask | undefined;
    /** value usable both by CVA and by [value] binding */
    get value(): string | null;
    set value(v: string | null);
    prepend: IInputAddons | IInputAddons[] | undefined;
    append: IInputAddons | IInputAddons[] | IInputAddonLoading | undefined;
    inputRef: ElementRef<HTMLInputElement>;
    private _value;
    isDisabled: boolean;
    get disabled(): boolean;
    set disabled(value: boolean);
    private onChange;
    private onTouched;
    writeValue(value: any): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    handleInput(event: Event): void;
    handleBlur(): void;
    /** Click anywhere on <i-input> focuses the inner input, except clicks on addons */
    handleHostClick(event: MouseEvent): void;
    get prepends(): IInputAddons[];
    get appends(): (IInputAddons | IInputAddonLoading)[];
    static ɵfac: i0.ɵɵFactoryDeclaration<IInput, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IInput, "i-input", never, { "type": { "alias": "type"; "required": false; }; "placeholder": { "alias": "placeholder"; "required": false; }; "autocomplete": { "alias": "autocomplete"; "required": false; }; "readonly": { "alias": "readonly"; "required": false; }; "invalid": { "alias": "invalid"; "required": false; }; "mask": { "alias": "mask"; "required": false; }; "value": { "alias": "value"; "required": false; }; "prepend": { "alias": "prepend"; "required": false; }; "append": { "alias": "append"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; }, {}, never, never, true, never>;
}
declare class IFCInput implements ControlValueAccessor, OnDestroy {
    innerInput: IInput;
    private readonly cdr;
    private readonly ngControl;
    private readonly formDir;
    private submitSub?;
    label: string;
    placeholder: string;
    autocomplete: string | undefined;
    readonly: boolean;
    type: string;
    mask: IInputMask | undefined;
    prepend: IInput['prepend'];
    append: IInput['append'];
    /** old-style custom error templates: { required: '{label} is cuwax' } */
    errorMessage?: IFormControlErrorMessage;
    /** non-form usage: [value] binding */
    get value(): string | null;
    set value(v: string | null);
    private _value;
    isDisabled: boolean;
    private onChange;
    private onTouched;
    constructor();
    ngOnDestroy(): void;
    writeValue(v: any): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    handleInnerInput(event: Event): void;
    handleInnerBlur(): void;
    focusInnerInput(): void;
    get controlInvalid(): boolean;
    get required(): boolean;
    get resolvedErrorText(): string | null;
    static ɵfac: i0.ɵɵFactoryDeclaration<IFCInput, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IFCInput, "i-fc-input", never, { "label": { "alias": "label"; "required": false; }; "placeholder": { "alias": "placeholder"; "required": false; }; "autocomplete": { "alias": "autocomplete"; "required": false; }; "readonly": { "alias": "readonly"; "required": false; }; "type": { "alias": "type"; "required": false; }; "mask": { "alias": "mask"; "required": false; }; "prepend": { "alias": "prepend"; "required": false; }; "append": { "alias": "append"; "required": false; }; "errorMessage": { "alias": "errorMessage"; "required": false; }; "value": { "alias": "value"; "required": false; }; }, {}, never, never, true, never>;
}
declare class IInputModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<IInputModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<IInputModule, never, [typeof IInput, typeof IFCInput, typeof IInputAddon, typeof IInputMaskDirective], [typeof IInput, typeof IFCInput, typeof IInputAddon, typeof IInputMaskDirective]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<IInputModule>;
}

type ISelectOptionContext<T> = {
    $implicit: T;
    row: T;
};
declare class ISelectOptionDefDirective<T = any> {
    template: TemplateRef<ISelectOptionContext<T>>;
    set iSelectOption(_value: any);
    static ɵfac: i0.ɵɵFactoryDeclaration<ISelectOptionDefDirective<any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<ISelectOptionDefDirective<any>, "[iSelectOption]", never, { "iSelectOption": { "alias": "iSelectOption"; "required": false; }; }, {}, never, never, true, never>;
}
type ISelectEmptyState = string | {
    empty?: string;
    notFound?: string;
};
type ISelectChange<T = any> = {
    value: T | null;
    label: string;
};
type ISelectPanelPosition = 'top' | 'bottom' | 'left' | 'right' | 'top left' | 'top right' | 'bottom left' | 'bottom right';
declare class ISelect<T = any> implements ControlValueAccessor, OnInit, OnChanges, AfterContentInit, AfterViewChecked, OnDestroy {
    placeholder: string;
    emptyState: ISelectEmptyState;
    disabled: boolean;
    loading: boolean;
    invalid: boolean;
    filterDelay: number;
    panelPosition: ISelectPanelPosition;
    portalToBody: boolean;
    panelOffset: number;
    matchTriggerWidth: boolean;
    trackBy: TrackByFunction<T>;
    set options(value: T[] | null);
    set options$(value: Observable<T[]> | null);
    private _displayWith;
    private _displayWithExplicit;
    set displayWith(value: ((row: T | null) => string) | string | undefined);
    get displayWith(): ((row: T | null) => string) | string;
    filterPredicate: (row: T, term: string) => boolean;
    set value(v: T | null);
    get value(): T | null;
    readonly onChanged: EventEmitter<ISelectChange<T>>;
    readonly onOptionSelected: EventEmitter<ISelectChange<T>>;
    optionDef?: ISelectOptionDefDirective<T>;
    panelRef?: ElementRef<HTMLElement>;
    private _rawOptions;
    filteredOptions: T[];
    private _modelValue;
    private pendingModelValue;
    private _displayText;
    get displayText(): string;
    private _filterText;
    get filterText(): string;
    isOpen: boolean;
    highlightIndex: number;
    isLoading: boolean;
    private optionsSub?;
    private filterInput$;
    private filterInputSub?;
    private filterRevision;
    private editing;
    private pendingFilter?;
    onChange: (value: any) => void;
    onTouched: () => void;
    get panelPositionClass(): string;
    private readonly hostEl;
    private readonly cdr;
    private readonly zone;
    private panelPortaled;
    private panelOriginalParent;
    private panelOriginalNextSibling;
    private lastPanel;
    private lastPanelOptions;
    private lastPanelMessage;
    private repositionRaf;
    private listeningGlobal;
    ngOnInit(): void;
    ngOnChanges(changes: SimpleChanges): void;
    private subscribeFilterInput;
    private cancelPendingFilter;
    ngAfterContentInit(): void;
    ngAfterViewChecked(): void;
    ngOnDestroy(): void;
    private cleanupOptionsSub;
    writeValue(value: T | null): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    private syncModelToView;
    private applyFilter;
    get hasOptions(): boolean;
    get hasNoResults(): boolean;
    resolveDisplayText(row: T | null): string;
    private handleInputText;
    private moveHighlight;
    toggleDropdown(event?: MouseEvent): void;
    private openDropdown;
    private closeDropdown;
    selectRow(row: T, event?: MouseEvent): void;
    isRowSelected(row: T): boolean;
    private scrollHighlightedIntoView;
    focus(): void;
    handleKeydown(event: KeyboardEvent): void;
    onHostInput(event: Event): void;
    onDocumentClick(event: MouseEvent): void;
    get appendAddon(): IInputAddonButton | IInputAddonLoading;
    get emptyStateText(): string;
    get hasOptionsList(): boolean;
    get hasPanel(): boolean;
    setActiveIndex(idx: number): void;
    private getPanelElement;
    private getAnchorRect;
    private ensurePanelPortaled;
    private restorePanelIfNeeded;
    private scheduleReposition;
    private revealPanel;
    private clearPanelRuntimeStyles;
    private repositionPanelNow;
    private ensureGlobalListeners;
    private removeGlobalListeners;
    static ɵfac: i0.ɵɵFactoryDeclaration<ISelect<any>, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ISelect<any>, "i-select", never, { "placeholder": { "alias": "placeholder"; "required": false; }; "emptyState": { "alias": "emptyState"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "loading": { "alias": "loading"; "required": false; }; "invalid": { "alias": "invalid"; "required": false; }; "filterDelay": { "alias": "filterDelay"; "required": false; }; "panelPosition": { "alias": "panelPosition"; "required": false; }; "portalToBody": { "alias": "portalToBody"; "required": false; }; "panelOffset": { "alias": "panelOffset"; "required": false; }; "matchTriggerWidth": { "alias": "matchTriggerWidth"; "required": false; }; "trackBy": { "alias": "trackBy"; "required": false; }; "options": { "alias": "options"; "required": false; }; "options$": { "alias": "options$"; "required": false; }; "displayWith": { "alias": "displayWith"; "required": false; }; "filterPredicate": { "alias": "filterPredicate"; "required": false; }; "value": { "alias": "value"; "required": false; }; }, { "onChanged": "onChanged"; "onOptionSelected": "onOptionSelected"; }, ["optionDef"], never, true, never>;
}
declare class IFCSelect<T = any> implements ControlValueAccessor, OnDestroy {
    innerSelect: ISelect<T>;
    label: string;
    disabled: boolean;
    placeholder: string;
    emptyState: ISelectEmptyState;
    options: T[] | null;
    options$: Observable<T[]> | null;
    loading: boolean;
    displayWith?: ((row: T | null) => string) | string;
    filterDelay: number;
    filterPredicate: (row: T, term: string) => boolean;
    panelPosition: ISelectPanelPosition;
    panelOffset: number;
    portalToBody: boolean;
    matchTriggerWidth: boolean;
    errorMessage?: IFormControlErrorMessage;
    get value(): T | null;
    set value(v: T | null);
    readonly onChanged: EventEmitter<ISelectChange<T>>;
    readonly onOptionSelected: EventEmitter<ISelectChange<T>>;
    private _value;
    isDisabled: boolean;
    private onChange;
    private onTouched;
    readonly ngControl: NgControl | null;
    private readonly formDir;
    private readonly cdr;
    private submitSub?;
    constructor();
    ngOnDestroy(): void;
    writeValue(v: T | null): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    handleSelectChange(change: ISelectChange<T>): void;
    focusInnerSelect(): void;
    get controlInvalid(): boolean;
    get required(): boolean;
    get resolvedErrorText(): string | null;
    static ɵfac: i0.ɵɵFactoryDeclaration<IFCSelect<any>, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IFCSelect<any>, "i-fc-select", never, { "label": { "alias": "label"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "placeholder": { "alias": "placeholder"; "required": false; }; "emptyState": { "alias": "emptyState"; "required": false; }; "options": { "alias": "options"; "required": false; }; "options$": { "alias": "options$"; "required": false; }; "loading": { "alias": "loading"; "required": false; }; "displayWith": { "alias": "displayWith"; "required": false; }; "filterDelay": { "alias": "filterDelay"; "required": false; }; "filterPredicate": { "alias": "filterPredicate"; "required": false; }; "panelPosition": { "alias": "panelPosition"; "required": false; }; "panelOffset": { "alias": "panelOffset"; "required": false; }; "portalToBody": { "alias": "portalToBody"; "required": false; }; "matchTriggerWidth": { "alias": "matchTriggerWidth"; "required": false; }; "errorMessage": { "alias": "errorMessage"; "required": false; }; "value": { "alias": "value"; "required": false; }; }, { "onChanged": "onChanged"; "onOptionSelected": "onOptionSelected"; }, never, ["*"], true, never>;
}

type IDatepickerDay = {
    date: Date;
    inCurrentMonth: boolean;
    isToday: boolean;
    isSelected: boolean;
};
type IMonthOption = {
    value: number;
    label: string;
};
type IDatepickerPanelPosition = 'top' | 'bottom' | 'left' | 'right' | 'top left' | 'top right' | 'bottom left' | 'bottom right';
declare class IDatepicker implements ControlValueAccessor, OnInit, OnDestroy {
    private readonly hostEl;
    private readonly cdr;
    private readonly zone;
    private readonly renderer;
    placeholder: string;
    disabled: boolean;
    invalid: boolean;
    private _format;
    private writtenString;
    get format(): string;
    set format(value: string);
    displayFormat?: string;
    panelPosition: IDatepickerPanelPosition;
    private _minYear;
    private _maxYear;
    private _minYearRange;
    private _maxYearRange;
    set minYear(value: number | string | null | undefined);
    get minYear(): number | null;
    set maxYear(value: number | string | null | undefined);
    get maxYear(): number | null;
    set minYearRange(value: number | string | null | undefined);
    get minYearRange(): number | null;
    set maxYearRange(value: number | string | null | undefined);
    get maxYearRange(): number | null;
    portalToBody: boolean;
    matchTriggerWidth: boolean;
    panelOffset: number;
    set value(v: Date | string | null);
    get value(): Date | string | null;
    readonly onChanged: EventEmitter<Date | null>;
    get disabledHostClass(): boolean;
    private panelRef?;
    private portalHomeRef?;
    private _modelValue;
    private _displayText;
    private isEditing;
    private pendingExternalValue;
    get displayText(): string;
    private onChange;
    private onTouched;
    isOpen: boolean;
    viewYear: number;
    viewMonth: number;
    weeks: IDatepickerDay[][];
    readonly months: IMonthOption[];
    readonly weekdays: string[];
    private _years;
    get years(): number[];
    get monthSelected(): IMonthOption | null;
    get panelPositionClass(): string;
    private panelPortaled;
    private originalParent;
    private originalNextSibling;
    private repositionRaf;
    private listeningGlobal;
    ngOnInit(): void;
    ngOnDestroy(): void;
    writeValue(value: Date | string | null): void;
    registerOnChange(fn: (value: Date | null) => void): void;
    registerOnTouched(fn: () => void): void;
    setDisabledState(isDisabled: boolean): void;
    get appendAddon(): IInputAddonButton;
    private getPanelEl;
    private getInnerInput;
    private getAnchorRect;
    private syncFromInnerInputSafely;
    private handleInput;
    private handleBlur;
    toggleOpen(): void;
    private openPanel;
    private closePanel;
    private ensurePanelPortaled;
    private restorePanelIfNeeded;
    private scheduleReposition;
    private repositionPanelNow;
    private ensureGlobalListeners;
    private removeGlobalListeners;
    prevMonth(): void;
    nextMonth(): void;
    onMonthChange(change: ISelectChange<any>): void;
    onYearChange(change: ISelectChange<number>): void;
    selectDay(day: IDatepickerDay): void;
    private initViewFromModel;
    private updateView;
    private ensureYearRange;
    private coerceYear;
    private getNormalizedYearBounds;
    private clampYear;
    private refreshYearRange;
    private buildCalendar;
    private startOfDay;
    private isSameDate;
    private parseInputDate;
    private formatDate;
    onHostFocusIn(event: FocusEvent): void;
    onHostInput(event: Event): void;
    onHostFocusOut(event: FocusEvent): void;
    onDocumentClick(event: MouseEvent): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IDatepicker, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IDatepicker, "i-datepicker", never, { "placeholder": { "alias": "placeholder"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "invalid": { "alias": "invalid"; "required": false; }; "format": { "alias": "format"; "required": false; }; "displayFormat": { "alias": "displayFormat"; "required": false; }; "panelPosition": { "alias": "panelPosition"; "required": false; }; "minYear": { "alias": "minYear"; "required": false; }; "maxYear": { "alias": "maxYear"; "required": false; }; "minYearRange": { "alias": "minYearRange"; "required": false; }; "maxYearRange": { "alias": "maxYearRange"; "required": false; }; "portalToBody": { "alias": "portalToBody"; "required": false; }; "matchTriggerWidth": { "alias": "matchTriggerWidth"; "required": false; }; "panelOffset": { "alias": "panelOffset"; "required": false; }; "value": { "alias": "value"; "required": false; }; }, { "onChanged": "onChanged"; }, never, never, true, never>;
}
/** Form control wrapper for the datepicker. */
declare class IFCDatepicker implements ControlValueAccessor, AfterViewInit, OnDestroy {
    innerDatepicker: IDatepicker;
    label: string;
    placeholder: string;
    get format(): string;
    set format(value: string);
    displayFormat?: string;
    panelPosition: IDatepickerPanelPosition;
    minYear: number | string | null;
    maxYear: number | string | null;
    minYearRange: number | string | null;
    maxYearRange: number | string | null;
    errorMessage?: IFormControlErrorMessage;
    get value(): Date | null;
    set value(v: Date | string | null);
    private _format;
    private _value;
    private externalStringValue;
    forwardedValue: Date | null;
    isDisabled: boolean;
    private onChange;
    private onTouched;
    readonly ngControl: NgControl | null;
    private readonly formDir;
    private readonly cdr;
    private readonly hostEl;
    private submitSub?;
    private lastEmittedKey;
    private pendingExternal;
    constructor();
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    writeValue(v: Date | string | null): void;
    private coerceValue;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    handleDateChange(date: Date | null): void;
    private applyExternalValue;
    private tryFlushPendingExternal;
    set _smartFocusHook(_: any);
    private isInnerInputFocused;
    private dateKey;
    focusInnerDatepicker(): void;
    onInnerFocusOut(): void;
    get controlInvalid(): boolean;
    get required(): boolean;
    get resolvedErrorText(): string | null;
    static ɵfac: i0.ɵɵFactoryDeclaration<IFCDatepicker, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IFCDatepicker, "i-fc-datepicker", never, { "label": { "alias": "label"; "required": false; }; "placeholder": { "alias": "placeholder"; "required": false; }; "format": { "alias": "format"; "required": false; }; "displayFormat": { "alias": "displayFormat"; "required": false; }; "panelPosition": { "alias": "panelPosition"; "required": false; }; "minYear": { "alias": "minYear"; "required": false; }; "maxYear": { "alias": "maxYear"; "required": false; }; "minYearRange": { "alias": "minYearRange"; "required": false; }; "maxYearRange": { "alias": "maxYearRange"; "required": false; }; "errorMessage": { "alias": "errorMessage"; "required": false; }; "value": { "alias": "value"; "required": false; }; "_smartFocusHook": { "alias": "_smartFocusHook"; "required": false; }; }, {}, never, never, true, never>;
}

/**
 * CONFIG + TOKENS
 */
type IDialogConfig<TData = any> = {
    id?: string;
    data?: TData;
    width?: string;
    height?: string;
    disableClose?: boolean;
    backdropClose?: boolean;
};
declare const I_DIALOG_DATA: InjectionToken<any>;
/**
 * REF
 * TResult = result type of close()
 */
declare class IDialogRef<TResult = any> {
    private readonly _afterClosed$;
    close(result?: any): void;
    afterClosed(): Observable<TResult | undefined>;
}
/**
 * INTERNAL INSTANCE
 */
type IDialogInstance<TData = any, TResult = any> = {
    id: string;
    component: Type<any>;
    config: Required<IDialogConfig<TData>>;
    ref: IDialogRef<TResult>;
};
declare class IDialogService {
    private readonly _dialogs$;
    dialogs$: Observable<IDialogInstance<any, any>[]>;
    open<TComponent, TData = any, TResult = any>(component: Type<TComponent>, config?: IDialogConfig<TData>): IDialogRef<TResult>;
    closeById(id: string, result?: any): void;
    closeAll(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IDialogService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<IDialogService>;
}
/**
 * CONTAINER COMPONENT (ONE DIALOG)
 */
declare class IDialogContainer implements OnChanges {
    instance: IDialogInstance;
    config: IDialogConfig;
    ariaLabel: string | undefined;
    isTopMost: boolean;
    readonly onClose: EventEmitter<void>;
    private rootInjector;
    dialogInjector: Injector;
    ngOnChanges(changes: SimpleChanges): void;
    get panelStyles(): {
        [key: string]: string | undefined;
    };
    onEscKey(): void;
    onBackdropClick(): void;
    private requestClose;
    static ɵfac: i0.ɵɵFactoryDeclaration<IDialogContainer, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IDialogContainer, "i-dialog-container", never, { "instance": { "alias": "instance"; "required": false; }; "config": { "alias": "config"; "required": false; }; "ariaLabel": { "alias": "ariaLabel"; "required": false; }; "isTopMost": { "alias": "isTopMost"; "required": false; }; }, { "onClose": "onClose"; }, never, ["*"], true, never>;
}
/**
 * OUTLET COMPONENT (ALL DIALOGS)
 */
declare class IDialogOutlet {
    private dialogService;
    dialogs$: Observable<IDialogInstance<any, any>[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<IDialogOutlet, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IDialogOutlet, "i-dialog-outlet", never, {}, {}, never, never, true, never>;
}
/**
 * i-dialog-close DIRECTIVE
 */
declare class IDialogCloseDirective {
    /**
     * Supports:
     *   i-dialog-close
     *   i-dialog-close="result"
     *   [iDialogClose]="result"
     */
    result: any;
    private dialogRef;
    onClick(event: MouseEvent): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IDialogCloseDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<IDialogCloseDirective, "[i-dialog-close], [iDialogClose]", never, { "result": { "alias": "iDialogClose"; "required": false; }; }, {}, never, never, true, never>;
}
/**
 * PUBLIC DIALOG COMPONENT (TITLE + ACTIONS)
 */
type IDialogActionTypes = {
    type: 'cancel' | 'save' | 'ok' | 'confirm' | 'custom';
};
type IDialogActionType = IDialogActionTypes['type'];
type IDialogActionCancel = {
    type: 'cancel';
    disabled?: boolean;
    loading?: boolean;
    buttonType?: IButtonType;
    className?: string;
};
type IDialogActionSave = {
    type: 'save';
    disabled?: boolean;
    loading?: boolean;
    buttonType?: IButtonType;
    className?: string;
};
type IDialogActionOK = {
    type: 'ok';
    disabled?: boolean;
    loading?: boolean;
    buttonType?: IButtonType;
    className?: string;
};
type IDialogActionConfirm = {
    type: 'confirm';
    disabled?: boolean;
    loading?: boolean;
    buttonType?: IButtonType;
    className?: string;
};
type IDialogActionCustom = {
    type: 'custom';
    label: string;
    variant?: IButtonVariant;
    icon?: IIconName | string;
    disabled?: boolean;
    loading?: boolean;
    buttonType?: IButtonType;
    className?: string;
};
type IDialogActionObject = IDialogActionCancel | IDialogActionSave | IDialogActionOK | IDialogActionConfirm | IDialogActionCustom;
type IDialogAction = IDialogActionType | IDialogActionObject;
declare class IDialog {
    title: string | undefined;
    actions: IDialogAction[];
    readonly onOk: EventEmitter<any>;
    readonly onConfirm: EventEmitter<any>;
    readonly onSave: EventEmitter<any>;
    readonly onCustomAction: EventEmitter<IDialogActionObject>;
    get normalizedActions(): IDialogActionObject[];
    get saveAction(): IDialogActionSave | undefined;
    get okAction(): IDialogActionOK | undefined;
    get confirmAction(): IDialogActionConfirm | undefined;
    get customActions(): IDialogActionCustom[];
    get cancelAction(): IDialogActionCancel | undefined;
    onConfirmClick(): void;
    onOkClick(): void;
    onSaveClick(): void;
    onCustomActionClick(a: IDialogActionCustom): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IDialog, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IDialog, "i-dialog", never, { "title": { "alias": "title"; "required": false; }; "actions": { "alias": "actions"; "required": false; }; }, { "onOk": "onOk"; "onConfirm": "onConfirm"; "onSave": "onSave"; "onCustomAction": "onCustomAction"; }, never, ["*"], true, never>;
}
type IAlertData = {
    title: string;
    description: string;
    type: 'information' | 'success' | 'warning' | 'danger';
};
declare class IAlert {
    data: IAlertData;
    readonly sanitizedDescription: string;
    dialog: IDialogRef<IAlert>;
    get alertClass(): string;
    submit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IAlert, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IAlert, "i-alert", never, {}, {}, never, never, true, never>;
}
declare class IAlertService {
    dialog: IDialogService;
    show({ title, description, type }: IAlertData): Observable<boolean>;
    information(title: string, description: string): Observable<boolean>;
    success(title: string, description: string): Observable<boolean>;
    warning(title: string, description: string): Observable<boolean>;
    danger(title: string, description: string): Observable<boolean>;
    static ɵfac: i0.ɵɵFactoryDeclaration<IAlertService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<IAlertService>;
}
type IConfirmData = {
    title: string;
    description: string;
    type: 'information' | 'success' | 'warning' | 'danger';
    reason?: boolean;
};
declare class IConfirm {
    data: IConfirmData;
    readonly sanitizedDescription: string;
    dialog: IDialogRef<IConfirm>;
    formBuilder: FormBuilder;
    reason: FormControl;
    formGroup: FormGroup;
    formGroupDir: FormGroupDirective;
    get confirmClass(): string;
    submit(): void;
    onSubmit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IConfirm, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IConfirm, "i-confirm", never, {}, {}, never, never, true, never>;
}
declare class IConfirmService {
    dialog: IDialogService;
    show({ title, description, type, reason }: IConfirmData): Observable<any>;
    information(title: string, description: string): Observable<boolean>;
    success(title: string, description: string): Observable<boolean>;
    warning(title: string, description: string, reason?: boolean): Observable<boolean>;
    danger(title: string, description: string, reason?: boolean): Observable<boolean>;
    static ɵfac: i0.ɵɵFactoryDeclaration<IConfirmService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<IConfirmService>;
}
declare class IDialogModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<IDialogModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<IDialogModule, never, [typeof IDialogContainer, typeof IDialogOutlet, typeof IDialogCloseDirective, typeof IDialog, typeof IAlert, typeof IConfirm], [typeof IDialogContainer, typeof IDialogOutlet, typeof IDialogCloseDirective, typeof IDialog, typeof IAlert, typeof IConfirm]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<IDialogModule>;
}

type IEmptyStateKind = 'empty' | 'search' | 'filter' | 'search-filter' | 'prerequisite';
type IEmptyStateDensity = 'default' | 'compact';
type IEmptyStateConfig = {
    kind?: IEmptyStateKind;
    title?: string;
    description?: string;
    icon?: string;
    density?: IEmptyStateDensity;
};
declare const I_EMPTY_STATE_PRESETS: Record<IEmptyStateKind, {
    title: string;
    description: string;
    icon: string;
}>;
declare class IEmptyState {
    kind: IEmptyStateKind;
    title: string;
    description: string;
    icon: string;
    density: IEmptyStateDensity;
    get resolved(): {
        title: string;
        description: string;
        icon: string;
    };
    static ɵfac: i0.ɵɵFactoryDeclaration<IEmptyState, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IEmptyState, "i-empty-state", never, { "kind": { "alias": "kind"; "required": false; }; "title": { "alias": "title"; "required": false; }; "description": { "alias": "description"; "required": false; }; "icon": { "alias": "icon"; "required": false; }; "density": { "alias": "density"; "required": false; }; }, {}, never, ["*"], true, never>;
}

/** Built-in error presentations available to consumers. */
type IErrorPageKind = 'not-found' | 'unauthorized' | 'forbidden' | 'server-error' | 'service-unavailable' | 'application-access-denied' | 'timeout' | 'custom';
/** Controls whether the error is contained by a section or fills the viewport. */
type IErrorPageMode = 'contained' | 'fullpage';
/** Built-in recovery actions emitted by the error page. */
type IErrorPageAction = 'home' | 'logout' | 'retry';
/** Default content and visual treatment for each error kind. */
declare const I_ERROR_PAGE_PRESETS: Record<IErrorPageKind, {
    title: string;
    description: string;
    icon: string;
    code: string;
}>;
/** Labels, icons, and button variants for built-in recovery actions. */
declare const I_ERROR_PAGE_ACTIONS: {
    readonly home: {
        readonly label: "Back to Home";
        readonly icon: "fa-solid fa-house";
        readonly variant: "primary";
    };
    readonly logout: {
        readonly label: "Logout";
        readonly icon: "fa-solid fa-right-from-bracket";
        readonly variant: "danger";
    };
    readonly retry: {
        readonly label: "Retry";
        readonly icon: "sync";
        readonly variant: "primary";
    };
};
/** Default support address displayed when a consumer does not provide one. */
declare const I_ERROR_PAGE_SUPPORT_EMAIL = "it.helpdesk@paramountenterprise.co.id";

/** Renders a preset or consumer-defined error state with optional recovery actions. */
declare class IErrorPage {
    /** Selects the default title, description, icon, and status code. */
    kind: IErrorPageKind;
    /** Selects a section-contained or viewport-filling presentation. */
    mode: IErrorPageMode;
    /** Overrides the preset title. */
    title: string | undefined;
    /** Overrides the preset description. */
    description: string | undefined;
    /** Overrides the preset icon class. */
    icon: string | undefined;
    /** Overrides the preset status code. */
    code: string | undefined;
    /** Support address to display, or an empty string to hide support contact. */
    supportEmail: string;
    /** Built-in recovery buttons to render in the supplied order. */
    actions: readonly IErrorPageAction[];
    /** Emits the selected built-in recovery action without performing navigation. */
    readonly onAction: EventEmitter<IErrorPageAction>;
    protected readonly actionPresets: {
        readonly home: {
            readonly label: "Back to Home";
            readonly icon: "fa-solid fa-house";
            readonly variant: "primary";
        };
        readonly logout: {
            readonly label: "Logout";
            readonly icon: "fa-solid fa-right-from-bracket";
            readonly variant: "danger";
        };
        readonly retry: {
            readonly label: "Retry";
            readonly icon: "sync";
            readonly variant: "primary";
        };
    };
    /** Resolves the support prompt for the selected error kind. */
    protected get supportLabel(): string;
    /** Combines explicit content overrides with the selected preset. */
    protected get resolved(): {
        title: string;
        description: string;
        icon: string;
        code: string;
    };
    static ɵfac: i0.ɵɵFactoryDeclaration<IErrorPage, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IErrorPage, "i-error-page", never, { "kind": { "alias": "kind"; "required": false; }; "mode": { "alias": "mode"; "required": false; }; "title": { "alias": "title"; "required": false; }; "description": { "alias": "description"; "required": false; }; "icon": { "alias": "icon"; "required": false; }; "code": { "alias": "code"; "required": false; }; "supportEmail": { "alias": "supportEmail"; "required": false; }; "actions": { "alias": "actions"; "required": false; }; }, { "onAction": "onAction"; }, never, ["*", "[iErrorPageActions]"], true, never>;
}

/**
 * IPaginator
 * Version: 1.2.0
 *
 * ✅ CHANGES:
 * - Standardized event name to `onPageChange` (on* prefix parity with React)
 */

type IPaginatorState = {
    pageIndex: number;
    pageSize: number;
};
type IPaginatorItem = {
    type: 'page';
    pageIndex: number;
    label: string;
    active: boolean;
} | {
    type: 'ellipsis';
    key: string;
};
declare class IPaginator {
    length: number;
    pageIndex: number;
    pageSize: number;
    pageSizeOptions: number[];
    /** ✅ on* prefix parity with React */
    readonly onPageChange: EventEmitter<IPaginatorState>;
    /** Max numeric pages shown (not counting ellipsis). Matches your examples. */
    private readonly _maxVisiblePages;
    get pageCount(): number;
    get pageItems(): IPaginatorItem[];
    trackItem(item: IPaginatorItem): string;
    private _pageItem;
    private _range;
    private emit;
    goToPage(pageIndex: number): void;
    changePageSize(value: number): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IPaginator, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IPaginator, "i-paginator", never, { "length": { "alias": "length"; "required": false; }; "pageIndex": { "alias": "pageIndex"; "required": false; }; "pageSize": { "alias": "pageSize"; "required": false; }; "pageSizeOptions": { "alias": "pageSizeOptions"; "required": false; }; }, { "onPageChange": "onPageChange"; }, never, never, true, never>;
}

type ISortDirection = 'asc' | 'desc' | '';
type ISortState = {
    active: string;
    direction: ISortDirection;
};
type ISortConfig = ISortState | ISortState[] | null;
type IGridFilter = string | {
    recursive: true;
    text: string;
    /**
     * Property name that holds children in hierarchical data.
     * Defaults to "children" when omitted.
     */
    key?: string;
};
type IGridPaginatorInput = false | {
    pageIndex?: number;
    pageSize?: number;
    pageSizeOptions?: number[];
};
/**
 * Configuration for server-side data sourcing.
 * When provided on IGridDataSource, local sort/filter/paginate are skipped.
 * Data must be pushed via setData() after each server response.
 */
type IGridServerSideConfig<T = any> = {
    /** Total row count on the server (drives paginator length). */
    totalRowCount: number;
    /**
     * Emitted when the user changes sort via column header click.
     * The consumer must fetch from the server and call setData().
     */
    onSortChange?: (sort: ISortState[]) => void;
    /**
     * Emitted when the user changes page or page size via the paginator.
     * The consumer must fetch from the server and call setData().
     */
    onPageChange?: (page: {
        pageIndex: number;
        pageSize: number;
    }) => void;
    /**
     * Emitted when the filter value changes (if filter is used).
     * The consumer must fetch from the server and call setData().
     */
    onFilterChange?: (filter: string) => void;
};
type IGridDataSourceConfig<T = any> = {
    sort?: ISortConfig;
    filter?: IGridFilter;
    /**
     * paginator:
     * - false → disabled
     * - undefined/missing → enabled with defaults
     * - { pageIndex?, pageSize?, pageSizeOptions? } → enabled + overridden
     */
    paginator?: IGridPaginatorInput;
    /**
     * serverSide:
     * - undefined/missing → client-side mode (local sort/filter/paginate)
     * - IGridServerSideConfig → server-side mode (delegates to callbacks)
     */
    serverSide?: IGridServerSideConfig<T>;
};
type IGridSelectionMode = false | 'single' | 'multiple';
type IGridSelectionChange<T = any> = {
    selected: T[];
    lastChanged: T | null;
};
type IGridSetSelectedOptions = {
    /** Include disabled rows in programmatic selection. Hidden rows remain excluded. */
    includeDisabled?: boolean;
};
type IGridColumnWidth = number | 'fill';
type IGridColumnLike<T = any> = {
    fieldName?: string;
    title: string;
    sortable: boolean;
    resizable: boolean;
    width?: IGridColumnWidth;
    minWidth?: number;
    freeze: boolean;
    headerDef?: TemplateRef<any>;
    cellDef?: TemplateRef<any>;
    /** true for auto-generated columns from datasource keys */
    isAuto?: boolean;
};
type IGridHeaderItem<T = any> = {
    kind: 'col';
    col: IGridColumnLike<T>;
} | {
    kind: 'group';
    title: string;
    columns: IGridColumnLike<T>[];
};
declare class IGridDataSource<T = any> {
    private readonly _renderedData$;
    private _rawData;
    private _filteredLength;
    private _filter;
    private _recursive;
    private _childrenKey;
    private _sort;
    private _paginatorEnabled;
    private _pageIndex;
    private _pageSize;
    private _pageSizeOptions;
    private _externalDataSub?;
    private _dataSource$?;
    private _serverSide;
    constructor(initialData?: T[], config?: IGridDataSourceConfig);
    get serverSide(): IGridServerSideConfig<T> | null;
    set serverSide(config: IGridServerSideConfig<T> | null);
    private _applyPaginatorConfig;
    get paginatorEnabled(): boolean;
    get pageIndex(): number;
    get pageSize(): number;
    get pageSizeOptions(): number[];
    set paginator(state: {
        pageIndex: number;
        pageSize: number;
    } | null);
    get paginator(): {
        pageIndex: number;
        pageSize: number;
    } | null;
    get data(): T[];
    set data(value: T[]);
    /**
     * Push server-fetched data into the data source.
     * In server mode this is the primary way to update the grid after a fetch.
     *
     * @param rows   — the page of rows returned by the server
     * @param options.total      — total row count across all pages (updates paginator length)
     * @param options.pageIndex  — current page index (syncs paginator indicator)
     * @param options.pageSize   — current page size (syncs paginator indicator)
     */
    setData(rows: T[], options?: {
        total?: number;
        pageIndex?: number;
        pageSize?: number;
    }): void;
    /**
     * Observable-based data source.
     * Example:
     *   this.dataSource.data$ = this.api.get<T[]>('/url');
     */
    get data$(): Observable<T[]> | undefined;
    set data$(source: Observable<T[]> | undefined);
    /**
     * Smart filter:
     * - string: normal flat filtering
     * - { recursive: true, text, key? }: recursive tree filtering
     */
    set filter(value: IGridFilter | null | undefined);
    /**
     * Returns the current normalized filter text.
     * (Always plain string, lowercased & trimmed.)
     */
    get filter(): string;
    get sort(): ISortState[] | null;
    set sort(value: ISortConfig);
    get filteredLength(): number;
    get length(): number;
    filterPredicate: (data: T, filter: string) => boolean;
    sortAccessor: (data: T, columnId: string) => string | number | null | undefined;
    connect(): Observable<T[]>;
    disconnect(): void;
    /** Basic row match using public filterPredicate */
    private _rowMatchesFilter;
    private _filterRecursiveArray;
    private _filterRecursiveNode;
    private _normalizeSort;
    private _update;
}
declare class IGridHeaderCellDefDirective {
    readonly template: TemplateRef<any>;
    static ɵfac: i0.ɵɵFactoryDeclaration<IGridHeaderCellDefDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<IGridHeaderCellDefDirective, "[iHeaderCellDef]", never, {}, {}, never, never, true, never>;
}
declare class IGridCellDefDirective {
    readonly template: TemplateRef<any>;
    static ɵfac: i0.ɵɵFactoryDeclaration<IGridCellDefDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<IGridCellDefDirective, "[iCellDef]", never, {}, {}, never, never, true, never>;
}
declare class IGridRowDefDirective<T = any> implements OnInit {
    iRowDefExpandSingle: boolean;
    readonly template: TemplateRef<any>;
    private readonly vcr;
    ngOnInit(): void;
    static ngTemplateContextGuard<T>(_dir: IGridRowDefDirective<T>, _ctx: any): _ctx is {
        $implicit: T;
        row: T;
        index: number;
    };
    static ɵfac: i0.ɵɵFactoryDeclaration<IGridRowDefDirective<any>, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<IGridRowDefDirective<any>, "[iRowDef]", never, { "iRowDefExpandSingle": { "alias": "iRowDefExpandSingle"; "required": false; }; }, {}, never, never, true, never>;
}
declare class IGridExpandableRow {
    static ɵfac: i0.ɵɵFactoryDeclaration<IGridExpandableRow, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IGridExpandableRow, "i-grid-expandable-row", never, {}, {}, never, ["*"], true, never>;
}
declare class IGridHeaderRowDirective {
    static ɵfac: i0.ɵɵFactoryDeclaration<IGridHeaderRowDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<IGridHeaderRowDirective, "i-grid-header-row", never, {}, {}, never, never, true, never>;
}
declare class IGridRowDirective {
    static ɵfac: i0.ɵɵFactoryDeclaration<IGridRowDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<IGridRowDirective, "i-grid-row", never, {}, {}, never, never, true, never>;
}
declare class IGridHeaderCellGroup {
    static ɵfac: i0.ɵɵFactoryDeclaration<IGridHeaderCellGroup, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IGridHeaderCellGroup, "i-grid-header-cell-group", never, {}, {}, never, ["*"], true, never>;
}
declare class IGridHeaderCellGroupColumns {
    static ɵfac: i0.ɵɵFactoryDeclaration<IGridHeaderCellGroupColumns, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IGridHeaderCellGroupColumns, "i-grid-header-cell-group-columns", never, {}, {}, never, ["*"], true, never>;
}
declare class IGridColumn<T = any> implements IGridColumnLike<T> {
    fieldName: string;
    title: string;
    sortable: boolean;
    resizable: boolean;
    width?: IGridColumnWidth;
    minWidth?: number;
    freeze: boolean;
    headerDef?: TemplateRef<any>;
    cellDef?: TemplateRef<any>;
    isAuto?: boolean | undefined;
    static ɵfac: i0.ɵɵFactoryDeclaration<IGridColumn<any>, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IGridColumn<any>, "i-grid-column", never, { "fieldName": { "alias": "fieldName"; "required": true; }; "title": { "alias": "title"; "required": false; }; "sortable": { "alias": "sortable"; "required": false; }; "resizable": { "alias": "resizable"; "required": false; }; "width": { "alias": "width"; "required": false; }; "minWidth": { "alias": "minWidth"; "required": false; }; "freeze": { "alias": "freeze"; "required": false; }; }, {}, ["headerDef", "cellDef"], never, true, never>;
    static ngAcceptInputType_freeze: unknown;
}
declare class IGridCustomColumn<T = any> implements IGridColumnLike<T> {
    title: string;
    sortable: boolean;
    resizable: boolean;
    width?: IGridColumnWidth;
    minWidth?: number;
    freeze: boolean;
    fieldName?: string;
    headerDef?: TemplateRef<any>;
    cellDef?: TemplateRef<any>;
    isAuto?: boolean | undefined;
    static ɵfac: i0.ɵɵFactoryDeclaration<IGridCustomColumn<any>, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IGridCustomColumn<any>, "i-grid-custom-column", never, { "title": { "alias": "title"; "required": false; }; "sortable": { "alias": "sortable"; "required": false; }; "resizable": { "alias": "resizable"; "required": false; }; "width": { "alias": "width"; "required": false; }; "minWidth": { "alias": "minWidth"; "required": false; }; "freeze": { "alias": "freeze"; "required": false; }; }, {}, ["headerDef", "cellDef"], never, true, never>;
    static ngAcceptInputType_freeze: unknown;
}
declare class IGridColumnGroup<T = any> {
    title: string;
    columns: QueryList<IGridColumn>;
    customColumns: QueryList<IGridCustomColumn>;
    static ɵfac: i0.ɵɵFactoryDeclaration<IGridColumnGroup<any>, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IGridColumnGroup<any>, "i-grid-column-group", never, { "title": { "alias": "title"; "required": false; }; }, {}, ["columns", "customColumns"], never, true, never>;
}
declare class IGridCell {
    column?: IGridColumnLike<any>;
    fixedWidth?: number;
    private readonly hostDataColumn;
    private readonly hostCustomColumn;
    private readonly grid;
    private get _column();
    get minWidth(): number | null;
    get flex(): string;
    private get _isFrozen();
    get frozenClass(): boolean;
    get stickyPosition(): string | null;
    get stickyLeft(): number | null;
    get stickyZ(): number | null;
    static ɵfac: i0.ɵɵFactoryDeclaration<IGridCell, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IGridCell, "i-grid-cell", never, { "column": { "alias": "column"; "required": false; }; "fixedWidth": { "alias": "fixedWidth"; "required": false; }; }, {}, never, ["*"], true, never>;
}
declare class IGridHeaderCell {
    column?: IGridColumnLike<any>;
    fixedWidth?: number;
    private _isResizing;
    private _startX;
    private _startWidth;
    private readonly el;
    private readonly grid;
    private readonly hostDataColumn;
    private readonly hostCustomColumn;
    private get _column();
    private get _columnId();
    private get _direction();
    private get _sortableFlag();
    get resizable(): boolean;
    get minWidth(): number | null;
    get flex(): string;
    get sortable(): boolean;
    get isSorted(): boolean;
    get isSortedAsc(): boolean;
    get isSortedDesc(): boolean;
    get isResizableClass(): boolean;
    get showIcon(): boolean;
    get iconName(): string;
    private get _isFrozen();
    get frozenClass(): boolean;
    get stickyPosition(): string | null;
    get stickyLeft(): number | null;
    get stickyZ(): number | null;
    onClick(): void;
    onResizeMouseDown(event: MouseEvent): void;
    onDocumentMouseMove(event: MouseEvent): void;
    onDocumentMouseUp(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IGridHeaderCell, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IGridHeaderCell, "i-grid-header-cell", never, { "column": { "alias": "column"; "required": false; }; "fixedWidth": { "alias": "fixedWidth"; "required": false; }; }, {}, never, ["*"], true, never>;
}
declare class IGridViewport {
    static ɵfac: i0.ɵɵFactoryDeclaration<IGridViewport, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IGridViewport, "i-grid-viewport", never, {}, {}, never, ["*"], true, never>;
}
declare class IGridEmptyDef {
    readonly template: TemplateRef<any>;
    static ɵfac: i0.ɵɵFactoryDeclaration<IGridEmptyDef, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<IGridEmptyDef, "[iGridEmptyDef]", never, {}, {}, never, never, true, never>;
}
declare class IGrid<T> implements AfterContentInit, OnChanges, OnDestroy {
    dataSource: IGridDataSource<T> | T[];
    emptyState: IEmptyStateConfig;
    emptyDef?: IGridEmptyDef;
    get resolvedEmptyState(): IEmptyStateConfig & {
        kind: NonNullable<IEmptyStateConfig['kind']>;
    };
    get emptyColumnSpan(): number;
    get showGridChrome(): boolean;
    /** Row selection mode */
    selectionMode: IGridSelectionMode;
    /**
     * Per-row predicate to HIDE the selection checkbox/radio for specific rows
     * (e.g. group rows in tree mode that structurally cannot be selected).
     * Hidden rows are excluded from select-all and tree cascade/indeterminate logic.
     * The cell/slot still reserves space so column alignment is preserved.
     */
    selectionRowHidden?: (row: T) => boolean;
    /**
     * Per-row predicate to DISABLE (but still show) the selection checkbox/radio
     * for specific rows (e.g. already-owned/assigned rows). Disabled rows are
     * excluded from select-all and tree cascade/indeterminate logic, and cannot
     * be toggled by user interaction. Programmatic selection requires includeDisabled.
     */
    selectionRowDisabled?: (row: T) => boolean;
    /** Checked indicator for disabled checkboxes; does not add rows to the selection. */
    selectionRowChecked?: (row: T) => boolean;
    /** Tree mode */
    tree: string | boolean | null;
    /** Indent per tree level (px) */
    treeIndent: number;
    trackBy?: (row: T) => any;
    /**
     * Tree host column (fieldName).
     * - If set, tree UI (indent/toggle/checkbox) is rendered inside that column.
     * - If not set, uses first column that has fieldName.
     */
    treeColumn?: string;
    /** Initial auto-expand level for tree mode (1-based) */
    treeInitialExpandLevel: number | null;
    /** Show auto number column (disabled by default in tree) */
    showNumberColumn: boolean;
    /**
     * Sort mode:
     * - 'multi' (default): clicking columns accumulates sort states.
     *   Click A → A↑, click B → A↑ B↑.
     * - 'single': clicking a column replaces all previous sorts.
     *   Click A → A↑, click B → B↑ (A cleared).
     * Works with both client-side and server-side data sources.
     */
    sortMode: 'multi' | 'single';
    get showNumberColumnEffective(): boolean;
    /** Emits whenever selection changes */
    readonly onSelectionChange: EventEmitter<IGridSelectionChange<T>>;
    /** Emits on row click (before selection logic) */
    readonly onRowClick: EventEmitter<T>;
    /** Expand events */
    readonly onRowExpandChange: EventEmitter<{
        row: T;
        expanded: boolean;
    }>;
    readonly onExpandedRowsChange: EventEmitter<T[]>;
    /**
     * Server-side delegation events.
     * These are alternative wiring: instead of configuring callbacks in IGridServerSideConfig,
     * consumers can bind to these outputs directly on <i-grid>.
     * The grid wires these to the dataSource.serverSide config automatically in ngAfterContentInit.
     */
    readonly onServerSortChange: EventEmitter<ISortState[]>;
    readonly onServerPageChange: EventEmitter<{
        pageIndex: number;
        pageSize: number;
    }>;
    readonly onServerFilterChange: EventEmitter<string>;
    columnDefs: QueryList<IGridColumn>;
    customColumnDefs: QueryList<IGridCustomColumn>;
    columnGroupDefs: QueryList<IGridColumnGroup>;
    expandableRowDef?: IGridRowDefDirective<T>;
    get hasExpandableRow(): boolean;
    columns: IGridColumnLike[];
    headerItems: IGridHeaderItem[];
    renderedData: T[];
    currentFilterText: string;
    sortStates: ISortState[];
    private _columnWidths;
    private _dataSub?;
    private _selection;
    private _expanded;
    private readonly _id;
    private readonly _defaultColumnWidth;
    readonly selectionColumnWidth = 32;
    readonly numberColumnWidth = 60;
    readonly expandColumnWidth = 32;
    private _numberColumnInternal?;
    private _treeMeta;
    private _treeRoots;
    get numberColumn(): IGridColumnLike;
    expandRow(row: T): void;
    collapseRow(row: T): void;
    toggleRowExpanded(row: T): void;
    isRowExpanded(row: T): boolean;
    getExpandedRows(): T[];
    expandAll(): void;
    collapseAll(): void;
    get allVisibleExpanded(): boolean;
    onToggleAllExpanded(): void;
    onExpandToggle(row: T, event?: MouseEvent): void;
    private _setExpanded;
    get treeEnabled(): boolean;
    get treeChildrenKey(): string;
    private _getInitialExpandLevelInternal;
    private _shouldRowStartExpanded;
    private _getTreeChildren;
    private _getTreeDescendants;
    private _buildTreeMeta;
    private _rebuildTreeRendered;
    getRowLevel(row: T): number;
    getTreeIndentPx(row: T): number;
    hasChildren(row: T): boolean;
    isExpanded(row: T): boolean;
    get allTreeExpanded(): boolean;
    get anyTreeExpanded(): boolean;
    onToggleAllTree(): void;
    toggleRow(row: T): void;
    onTreeToggle(row: T, event?: MouseEvent): void;
    private _getTreeHostFieldName;
    isTreeHostColumn(col: IGridColumnLike): boolean;
    /** True when `selectionRowHidden` predicate marks this row as hidden. */
    isSelectionHidden(row: T): boolean;
    /** True when `selectionRowDisabled` predicate marks this row as disabled. */
    isSelectionDisabled(row: T): boolean;
    /** A row participates in selection UI/logic only if not hidden and not disabled. */
    isRowSelectable(row: T): boolean;
    isRowSelected(row: T): boolean;
    private _isDisabledCheckboxChecked;
    getRowChecked(row: T): boolean;
    getRowIndeterminate(row: T): boolean;
    get selectedRows(): T[];
    /** Count of rows in `renderedData` that are neither hidden nor disabled for selection. */
    get allVisibleSelectableCount(): number;
    get allVisibleSelected(): boolean;
    get someVisibleSelected(): boolean;
    private _emitSelectionChange;
    private _selectSingle;
    private _toggleMultiple;
    private _setBranchSelection;
    private _syncSelectionUpwardsFrom;
    onRowSelectionToggle(row: T): void;
    onToggleAllVisible(): void;
    clearSelection(): void;
    /**
     * Programmatically REPLACES the current selection with the given rows.
     * Rows outside the current data and hidden rows are ignored. Disabled rows
     * are ignored unless options.includeDisabled is true. User selection and
     * select-all never toggle included disabled rows. clearSelection resets all rows.
     * Emits a single `onSelectionChange` only when the resulting selection
     * actually differs from the current one.
     *
     * Unlike looping `onRowSelectionToggle` per row, this is atomic (one event,
     * not one per row) and is safe to call once the grid has data (e.g. from
     * `afterNextRender`). Selection is identity-based and persists across page
     * changes in client-side mode.
     */
    setSelected(rows: T[], options?: IGridSetSelectedOptions): void;
    private _sameSelection;
    private _reconcileSelectionWithData;
    private _reconcileExpandedWithData;
    private _getAllDataRows;
    getColumnDirection(columnId: string): ISortDirection;
    sort(column: IGridColumnLike<any>): void;
    private _applySortToDataSource;
    getColumnMinWidth(column: IGridColumnLike<any>): number | null;
    getColumnWidth(column: IGridColumnLike<any>): number | null;
    getColumnFlex(column: IGridColumnLike<any>): string;
    setColumnWidth(column: IGridColumnLike<any>, width: number): void;
    private _getFrozenEndIndex;
    get hasFrozenColumns(): boolean;
    isColumnFrozen(column: IGridColumnLike<any>): boolean;
    getColumnStickyLeft(column: IGridColumnLike<any>): number | null;
    private _getSpecialColumnsLeftOffset;
    getStickyLeftForExpandColumn(): number;
    getStickyLeftForSelectionColumn(): number;
    getStickyLeftForNumberColumn(): number;
    get hasPagination(): boolean;
    get totalLength(): number;
    get pageIndex(): number;
    get pageSize(): number;
    get pageSizeOptions(): number[];
    onPageChange(event: {
        pageIndex: number;
        pageSize: number;
    }): void;
    ngAfterContentInit(): void;
    ngOnChanges(changes: SimpleChanges): void;
    ngOnDestroy(): void;
    private _applyExistingDataSourceSort;
    private _rebuildColumnsAndHeader;
    private _seedColumnWidths;
    private _buildAutoColumnsFromData;
    private _updateCurrentFilterText;
    private _connectData;
    onRowClicked(row: T): void;
    get singleSelectionName(): string;
    getRowNumber(visibleRowIndex: number): number;
    getFrozenColumnZ(column: IGridColumnLike<any>): number;
    getColumnTrack(col: IGridColumnLike, index: number): string;
    getHeaderItemTrack(item: IGridHeaderItem, index: number): string;
    getRowTrack(row: T, index: number): any;
    private _hasExplicitColumns;
    static ɵfac: i0.ɵɵFactoryDeclaration<IGrid<any>, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IGrid<any>, "i-grid", ["iGrid"], { "dataSource": { "alias": "dataSource"; "required": false; }; "emptyState": { "alias": "emptyState"; "required": false; }; "selectionMode": { "alias": "selectionMode"; "required": false; }; "selectionRowHidden": { "alias": "selectionRowHidden"; "required": false; }; "selectionRowDisabled": { "alias": "selectionRowDisabled"; "required": false; }; "selectionRowChecked": { "alias": "selectionRowChecked"; "required": false; }; "tree": { "alias": "tree"; "required": false; }; "treeIndent": { "alias": "treeIndent"; "required": false; }; "trackBy": { "alias": "trackBy"; "required": false; }; "treeColumn": { "alias": "treeColumn"; "required": false; }; "treeInitialExpandLevel": { "alias": "treeInitialExpandLevel"; "required": false; }; "showNumberColumn": { "alias": "showNumberColumn"; "required": false; }; "sortMode": { "alias": "sortMode"; "required": false; }; }, { "onSelectionChange": "onSelectionChange"; "onRowClick": "onRowClick"; "onRowExpandChange": "onRowExpandChange"; "onExpandedRowsChange": "onExpandedRowsChange"; "onServerSortChange": "onServerSortChange"; "onServerPageChange": "onServerPageChange"; "onServerFilterChange": "onServerFilterChange"; }, ["emptyDef", "expandableRowDef", "columnDefs", "customColumnDefs", "columnGroupDefs"], never, true, never>;
    static ngAcceptInputType_showNumberColumn: unknown;
}
declare const I_GRID_DECLARATIONS: (typeof IGridExpandableRow)[];
declare class IGridModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<IGridModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<IGridModule, never, [typeof IGridEmptyDef, typeof IGrid, typeof IGridViewport, typeof IGridColumn, typeof IGridCustomColumn, typeof IGridColumnGroup, typeof IGridHeaderCellDefDirective, typeof IGridCellDefDirective, typeof IGridRowDefDirective, typeof IGridExpandableRow, typeof IGridHeaderCell, typeof IGridCell, typeof IGridHeaderRowDirective, typeof IGridRowDirective, typeof IGridHeaderCellGroup, typeof IGridHeaderCellGroupColumns, typeof IPaginator], [typeof IGridEmptyDef, typeof IGrid, typeof IGridViewport, typeof IGridColumn, typeof IGridCustomColumn, typeof IGridColumnGroup, typeof IGridHeaderCellDefDirective, typeof IGridCellDefDirective, typeof IGridRowDefDirective, typeof IGridExpandableRow, typeof IGridHeaderCell, typeof IGridCell, typeof IGridHeaderRowDirective, typeof IGridRowDirective, typeof IGridHeaderCellGroup, typeof IGridHeaderCellGroupColumns, typeof IPaginator]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<IGridModule>;
}

type IHighlightSearchPart = {
    text: string;
    matched: boolean;
};
declare function highlightSearchParts(value: string | number | null | undefined, search: string): IHighlightSearchPart[];
declare class IHighlightSearch {
    readonly value: i0.InputSignal<string | number | null | undefined>;
    readonly search: i0.InputSignal<string>;
    readonly parts: i0.Signal<IHighlightSearchPart[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<IHighlightSearch, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IHighlightSearch, "i-highlight-search", never, { "value": { "alias": "value"; "required": false; "isSignal": true; }; "search": { "alias": "search"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class IHighlightSearchPipe implements PipeTransform {
    transform(value: string, search: string): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<IHighlightSearchPipe, never>;
    static ɵpipe: i0.ɵɵPipeDeclaration<IHighlightSearchPipe, "highlightSearch", true>;
}

type ISnackbarPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
type ISnackbarDismissReason = 'timeout' | 'close' | 'action' | 'escape' | 'programmatic';
type ISnackbarOptions = {
    id?: string;
    title?: string;
    variant?: IBannerVariant;
    position?: ISnackbarPosition;
    durationMs?: number;
    prefixIcon?: string;
    suffixIcon?: string;
    closable?: boolean;
    closeLabel?: string;
    actionLabel?: string;
    actionDisabled?: boolean;
    actionLoading?: boolean;
    dismissOnAction?: boolean;
    dismissOnEscape?: boolean;
    pauseOnHover?: boolean;
    pauseOnFocus?: boolean;
    pauseOnHidden?: boolean;
    maxWidth?: string;
    onAction?: () => void;
};
type ISnackbarChanges = Partial<Omit<ISnackbarOptions, 'id'>> & {
    message?: string;
};
type ISnackbarDefaults = {
    maxVisible?: number;
};
type SnackbarRuntimeOptions = ISnackbarOptions & {
    id: string;
    scope: object;
    maxVisible?: number;
};

/** Presentation models shared by the bell, drawer, and snackbar. */
type INotificationEntry = {
    notificationId: string;
    moduleId: string;
    moduleName: string;
    title: string;
    description: string;
    link: string | null;
    isDismissable: boolean;
    groupCount: number;
    latestDate: string;
    icon?: string;
    color?: string;
};
type INotificationSnackbarMessage = {
    key: number;
    newCount?: number;
    title: string;
    moduleName?: string;
    item?: INotificationEntry;
};
type INotificationSnackbarOptions = Pick<ISnackbarOptions, 'id' | 'position' | 'durationMs' | 'prefixIcon' | 'suffixIcon' | 'closable' | 'closeLabel' | 'dismissOnEscape' | 'pauseOnHover' | 'pauseOnFocus' | 'pauseOnHidden' | 'maxWidth'>;
/** Controlled presentation state. Data and navigation belong to the consumer. */
type INotificationState = {
    unreadCount: number;
    open?: boolean;
    items?: readonly INotificationEntry[];
    loading?: boolean;
    hasLoaded?: boolean;
    loadingMore?: boolean;
    readingId?: string | null;
    hasMore?: boolean;
    error?: string | null;
    loadMoreError?: string | null;
    actionError?: string | null;
    snackbar?: INotificationSnackbarMessage | null;
    snackbarOptions?: INotificationSnackbarOptions;
};
type INotificationAction = {
    type: 'toggle';
} | {
    type: 'close';
} | {
    type: 'open-all';
} | {
    type: 'open-drawer';
} | {
    type: 'open-item';
    item: INotificationEntry;
} | {
    type: 'load-more';
} | {
    type: 'retry';
} | {
    type: 'retry-read';
} | {
    type: 'dismiss-snackbar';
};

/** Controlled notification UI; consumers own data and navigation. */
declare class INotification {
    readonly state: i0.InputSignal<INotificationState | null | undefined>;
    readonly onAction: i0.OutputEmitterRef<INotificationAction>;
    protected readonly retained: i0.WritableSignal<boolean>;
    constructor();
    static ɵfac: i0.ɵɵFactoryDeclaration<INotification, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<INotification, "i-notification", never, { "state": { "alias": "state"; "required": false; "isSignal": true; }; }, { "onAction": "onAction"; }, never, never, true, never>;
}

declare class INotificationBell {
    readonly unreadCount: i0.InputSignal<number>;
    readonly expanded: i0.InputSignal<boolean>;
    readonly toggleRequested: i0.OutputEmitterRef<void>;
    static ɵfac: i0.ɵɵFactoryDeclaration<INotificationBell, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<INotificationBell, "i-notification-bell", never, { "unreadCount": { "alias": "unreadCount"; "required": false; "isSignal": true; }; "expanded": { "alias": "expanded"; "required": false; "isSignal": true; }; }, { "toggleRequested": "toggleRequested"; }, never, never, true, never>;
}

declare class INotificationDrawer {
    readonly items: i0.InputSignal<readonly INotificationEntry[]>;
    readonly unreadCount: i0.InputSignal<number>;
    readonly loading: i0.InputSignal<boolean>;
    readonly hasLoaded: i0.InputSignal<boolean>;
    readonly loadingMore: i0.InputSignal<boolean>;
    readonly readingId: i0.InputSignal<string | null>;
    readonly hasMore: i0.InputSignal<boolean>;
    readonly error: i0.InputSignal<string | null>;
    readonly loadMoreError: i0.InputSignal<string | null>;
    readonly actionError: i0.InputSignal<string | null>;
    readonly closeRequested: i0.OutputEmitterRef<void>;
    readonly openAllRequested: i0.OutputEmitterRef<void>;
    readonly itemOpened: i0.OutputEmitterRef<INotificationEntry>;
    readonly moreRequested: i0.OutputEmitterRef<void>;
    readonly retryRequested: i0.OutputEmitterRef<void>;
    readonly readRetryRequested: i0.OutputEmitterRef<void>;
    onScroll(event: Event): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<INotificationDrawer, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<INotificationDrawer, "i-notification-drawer", never, { "items": { "alias": "items"; "required": false; "isSignal": true; }; "unreadCount": { "alias": "unreadCount"; "required": false; "isSignal": true; }; "loading": { "alias": "loading"; "required": false; "isSignal": true; }; "hasLoaded": { "alias": "hasLoaded"; "required": false; "isSignal": true; }; "loadingMore": { "alias": "loadingMore"; "required": false; "isSignal": true; }; "readingId": { "alias": "readingId"; "required": false; "isSignal": true; }; "hasMore": { "alias": "hasMore"; "required": false; "isSignal": true; }; "error": { "alias": "error"; "required": false; "isSignal": true; }; "loadMoreError": { "alias": "loadMoreError"; "required": false; "isSignal": true; }; "actionError": { "alias": "actionError"; "required": false; "isSignal": true; }; }, { "closeRequested": "closeRequested"; "openAllRequested": "openAllRequested"; "itemOpened": "itemOpened"; "moreRequested": "moreRequested"; "retryRequested": "retryRequested"; "readRetryRequested": "readRetryRequested"; }, never, never, true, never>;
}

declare function truncateNotificationText(value: string): string;
declare function notificationDate(value: string, now?: Date): string;

declare class INotificationItem {
    readonly item: i0.InputSignal<INotificationEntry>;
    readonly busy: i0.InputSignal<boolean>;
    readonly openRequested: i0.OutputEmitterRef<INotificationEntry>;
    readonly date: typeof notificationDate;
    readonly truncate: typeof truncateNotificationText;
    static ɵfac: i0.ɵɵFactoryDeclaration<INotificationItem, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<INotificationItem, "i-notification-item", never, { "item": { "alias": "item"; "required": true; "isSignal": true; }; "busy": { "alias": "busy"; "required": false; "isSignal": true; }; }, { "openRequested": "openRequested"; }, never, never, true, never>;
}

declare class INotificationSnackbar {
    readonly message: i0.InputSignal<INotificationSnackbarMessage>;
    readonly options: i0.InputSignal<_insight_ui.INotificationSnackbarOptions | undefined>;
    readonly dismissRequested: i0.OutputEmitterRef<void>;
    readonly openRequested: i0.OutputEmitterRef<void>;
    static ɵfac: i0.ɵɵFactoryDeclaration<INotificationSnackbar, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<INotificationSnackbar, "i-notification-snackbar", never, { "message": { "alias": "message"; "required": true; "isSignal": true; }; "options": { "alias": "options"; "required": false; "isSignal": true; }; }, { "dismissRequested": "dismissRequested"; "openRequested": "openRequested"; }, never, never, true, never>;
}

type IRoute = Omit<Route, 'data' | 'children'> & {
    data: {
        title: string;
        /** false suppresses this breadcrumb; otherwise defaults to title. */
        breadcrumb?: string | false;
        /** Host mount: descendants contribute the remote portion. */
        remoteMount?: boolean;
        /** Explicit host labels collected from the runtime route hierarchy. */
        hostBreadcrumbs?: IBreadcrumbItem[];
        [key: string]: any;
    };
    children?: IRoutes;
};
type IRoutes = IRoute[];
type IBreadcrumbItem = {
    label: string;
    /**
     * IMPORTANT (baseHref is "/-/"):
     * - Recommended: "/dashboard", "/dashboard/reports", "/"
     * - Also accepted: "/-/dashboard" (will be normalized)
     */
    url?: string;
};
type IMenuApplication = {
    id: string;
    code: string;
    name: string;
    url?: string | null;
    version?: string | null;
};
type IMenuCompany = {
    id: string;
    code: string;
    name: string;
};
type IMenuOpenIn = 'CURRENT_TAB' | 'NEW_TAB' | 'NEW_WINDOW';
type IMenuFavoriteToggleEvent = {
    id: string | number;
    isFavorite: boolean;
};
/**
 * Emitted by `IHSidebar` after the user drag-drops a favorite into a new
 * position. Carries the ordered favorite menu ids so the host app can persist
 * the new display order via the favorites reorder API.
 */
type IMenuFavoriteReorderEvent = {
    /** Favorite menu ids in their new display order (top to bottom). */
    menuIds: (string | number)[];
};
type IMenuGroup = {
    key: string;
    label: string;
    roots: IMenu[];
};
/**
 * Sidebar menu node.
 *
 * Supports two shapes:
 * - Legacy: numeric `menuId`, `menuName`, `menuTypeId` (2 = module, 3 = group /
 * item), `child`, `level`, `visibility`, `openInNewTab` / `reload`.
 * - Modern (contract-aligned, optional): UUID `id`, `name`, `type`
 * ('group' | 'item' | 'function'), `children`, `openIn`, `application`,
 * `companies`, `isFavorite`. `IHSidebar` normalizes modern nodes into the
 * legacy shape on ingestion; the modern extras are preserved for pin /
 * favorites / application-grouping rendering.
 */
type IMenu = {
    id?: string;
    name?: string;
    type?: 'group' | 'item' | 'function';
    children?: IMenu[];
    openIn?: IMenuOpenIn | null;
    application?: IMenuApplication | null;
    companies?: IMenuCompany[];
    isFavorite?: boolean;
    /** Backend menu code used by menu-mode permission checks (`iHasMn` / `iNotHasMn`). */
    menuCode?: string | null;
    menuId?: number;
    menuName?: string;
    menuTypeId?: number;
    parentId?: number;
    sequence?: number;
    child?: IMenu[];
    level?: number;
    visibility?: string;
    selected?: boolean;
    /**
     * Open route using href + target="_blank".
     */
    openInNewTab?: boolean;
    /**
     * Force route to use href instead of routerLink.
     */
    reload?: boolean;
    route?: string | null;
    icon?: string | null;
};
type IUser = {
    employeeCode: string;
    fullName: string;
    userImagePath: string;
};
type IHNavigationSnapshot = {
    fullUrl: string;
    basePath: string;
    params: Record<string, any>;
    query: Record<string, any>;
};

declare class IHTitleBreadcrumbService {
    /**
     * null = use normal (route-based) title/breadcrumbs
     * non-null = complete override (e.g. access error). React uses remote contributions.
     */
    readonly titleOverride: i0.WritableSignal<string | null>;
    readonly breadcrumbsOverride: i0.WritableSignal<IBreadcrumbItem[] | null>;
    /** React contributions are composed after host ancestry, never full overrides. */
    readonly remoteTitle: i0.WritableSignal<string | null>;
    setRemoteTitle(title: string | null): void;
    readonly remoteBreadcrumbs: i0.WritableSignal<IBreadcrumbItem[]>;
    setRemoteBreadcrumbs(items: IBreadcrumbItem[] | null): void;
    clearRemote(): void;
    setTitle(title: string | null): void;
    setBreadcrumbs(items: IBreadcrumbItem[] | null): void;
    clear(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IHTitleBreadcrumbService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<IHTitleBreadcrumbService>;
}

declare class IHContent {
    notification?: INotificationState | null;
    readonly onNotificationAction: EventEmitter<INotificationAction>;
    private readonly router;
    private readonly activatedRoute;
    private readonly errorHandler;
    readonly pageLoading: i0.WritableSignal<boolean>;
    private readonly pendingRouteLoads;
    private navigationId;
    constructor();
    private readonly baseHref;
    readonly shell: IHTitleBreadcrumbService;
    sidebarVisibility: boolean;
    readonly onSidebarToggled: EventEmitter<boolean>;
    private readonly session;
    private readonly userMenuStore;
    /** Aggregated boot loading state - true while session restore or sidebar menu data is loading. */
    readonly initializing: i0.WritableSignal<boolean>;
    /** Emits the aggregated loading state so consumer apps can render their own loader. */
    readonly loading: EventEmitter<boolean>;
    private readonly loadingEffect;
    private readonly navigation$;
    /** Menu loading and React contributions also update the visible trail. */
    readonly breadcrumb$: Observable<IBreadcrumbItem[]>;
    /** Heading comes from route titles independently of breadcrumb labels. */
    readonly pageTitle$: Observable<string | null>;
    private routeBreadcrumbState;
    toggleSidebar(): void;
    onOverrideBreadcrumbClick(e: MouseEvent, url: string): void;
    private normalizeBaseHref;
    private normalizePath;
    /**
     * Angular router URLs exclude baseHref, which the location strategy adds.
     *
     * baseHref "/-/" examples:
     * - "/-/dashboard" -> "/dashboard"
     * - "/dashboard" -> "/dashboard"
     * - "/" -> "/"
     */
    overrideRouterLink(url: string): string;
    /**
     * Browser href must include baseHref so "open in new tab" goes to the correct URL.
     *
     * baseHref "/-/" examples:
     * - "/dashboard" -> "/-/dashboard"
     * - "/-/dashboard" -> "/-/dashboard"
     * - "/" -> "/-/"
     */
    overrideHref(url: string): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<IHContent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IHContent, "ih-content", never, { "notification": { "alias": "notification"; "required": false; }; }, { "onNotificationAction": "onNotificationAction"; "onSidebarToggled": "onSidebarToggled"; "loading": "loading"; }, never, never, true, never>;
}

/**
 * Default Personal Profile URL opened from the sidebar user dropdown. Consumer
 * apps override it via the `personalProfileUrl` input (per environment).
 */
declare const DEFAULT_PERSONAL_PROFILE_URL = "https://account-dev.paramountenterprise.co.id/personal-profile";

type MenuExpansionChange = {
    menu: IMenu;
    expanded: boolean;
};
/** Identifies rendered menu rows independently of search selection and drag IDs. */
declare function getSidebarMenuKey(menu: IMenu | undefined): string | undefined;

declare function getMenuRoute(menu: IMenu | null | undefined): string | null;
/**
 * Very intentionally simple:
 * If route starts with "http", never use routerLink.
 */
declare function isHttpRoute(route: string | null | undefined): boolean;
/**
 * Node key used for tracking and selection - prefers the modern UUID `id`,
 * falls back to the legacy numeric `menuId`.
 */
declare function getMenuKey(menu: IMenu | null | undefined): string | number | null;
/** Display label - prefers the modern `name`, falls back to legacy `menuName`. */
declare function getMenuLabel(menu: IMenu | null | undefined): string;
/** Children - prefers the modern `children`, falls back to legacy `child`. */
declare function getMenuChildren(menu: IMenu | null | undefined): IMenu[];
declare function hasMenuChildren(menu: IMenu | null | undefined): boolean;
/**
 * Walks a menu tree (roots -> children) looking for the node whose key matches
 * `targetKey`, returning the chain from the matching root down to that node.
 * Used to resolve a favorite leaf's ancestor path from the sidebar menu tree.
 */
declare function collectMenuChain(menus: IMenu[] | null | undefined, targetKey: string): IMenu[] | null;
/**
 * Builds a per-menu-key ancestor path label map for the sidebar Favorites
 * section. The label is the chain of ancestor NAMES (excluding the leaf itself)
 * joined by "> ", resolved from the full menu tree - never from the item's
 * route, since route and tree position can differ. A favorite that is not
 * found in the tree maps to `undefined` (callers fall back to the app label);
 * a root-level favorite (no ancestors) maps to an empty string.
 */
declare function buildFavoritePathMap(menus: IMenu[] | null | undefined, favorites: IMenu[] | null | undefined): Record<string, string | undefined>;
/** True for a legacy top-level module header (menuTypeId === 2). */
declare function isModuleMenu(menu: IMenu | null | undefined): boolean;
/** True for a structural group/module node (non-navigable container). */
declare function isGroupNode(menu: IMenu | null | undefined): boolean;
/** True for a navigable leaf node (item / function / legacy leaf menu). */
declare function isLeafItem(menu: IMenu | null | undefined): boolean;
declare function isNewTabMenu(menu: IMenu | null | undefined): boolean;
declare function isReloadMenu(menu: IMenu | null | undefined): boolean;
declare function isSpaMenu(menu: IMenu | null | undefined): boolean;
/**
 * Converts modern (contract-aligned) menu nodes into the legacy `IMenu` shape
 * that `IHMenu` renders. Modern extras (`id`, `isFavorite`, `application`,
 * `companies`, `openIn`, `route`, `icon`) are preserved for pin / favorites /
 * application-grouping rendering. Explicit group types are retained even when
 * children are empty. Legacy nodes pass through untouched.
 */
declare function normalizeMenuTree(menus: IMenu[] | null | undefined): IMenu[];

declare class IHMenu implements OnChanges {
    private readonly confirmService;
    menu: IMenu | undefined;
    selectedMenuId: string | number | null;
    filter: string;
    /** When true, renders a pin/star toggle on leaf items (emits `favoriteToggle`). */
    favoriteMode: boolean;
    /** When true, groups collapse/expand via a chevron (flat is the default). */
    collapsible: boolean;
    /** Nesting depth from the sidebar root (0 = top level). Drives indentation and
   the top-level "no group icon" rule - independent of the data's `level`. */
    depth: number;
    /** When true, leaf items render with `cdkDrag` so the parent `cdkDropList` can reorder them (used for the Favorites section). */
    dragEnabled: boolean;
    /** When true, leaf items render their owning application name next to the label (used for the Favorites section). */
    showApplication: boolean;
    /** Per-menu-key ancestor path labels (sidebar Favorites section) - rendered instead of the application name when present. */
    pathByKey?: Record<string, string | undefined>;
    readonly clicked: EventEmitter<any>;
    readonly favoriteToggle: EventEmitter<IMenuFavoriteToggleEvent>;
    readonly expandedChange: EventEmitter<MenuExpansionChange>;
    menus: QueryList<IHMenu>;
    /** Template-bound helper for stable `@for` tracking (UUID-first). */
    readonly getMenuKey: typeof getMenuKey;
    readonly getSidebarMenuKey: typeof getSidebarMenuKey;
    menuItemRef: ElementRef<HTMLElement>;
    isHidden: boolean;
    get menuRoute(): string | null;
    get isActive(): boolean;
    get isSpa(): boolean;
    get isReload(): boolean;
    get isNewTab(): boolean;
    get menuLabel(): string;
    /**
     * Subtitle shown on favorite leaves: the ancestor path resolved from the
     * sidebar menu tree when available, falling back to the owning application
     * name when the leaf is not present in the tree.
     */
    get applicationLabel(): string | null;
    get menuChildrenList(): IMenu[];
    get menuHasChildren(): boolean;
    /** Legacy top-level module header (menuTypeId === 2). */
    get isModuleNode(): boolean;
    /** Structural group header (non-leaf container). Modules are handled by `isModuleNode`. */
    get isGroupNode(): boolean;
    /** Group is expanded unless explicitly marked collapsed (manual toggle wins). */
    get isGroupExpanded(): boolean;
    /** The synthetic Favorites group - keeps its icon at the top level. */
    get isFavoritesGroup(): boolean;
    get menuVisibility(): string;
    /**
     * Icon classes for the row icon. Appends FontAwesome's `fa-fw` (fixed-width)
     * so icons with different glyph widths (e.g. fa-users vs fa-bars) still keep
     * the menu title aligned.
     *
     * Falls back to `MENU_ICON_FALLBACK` (`fa-brands fa-microsoft`) when the menu
     * has no icon or the icon is not a valid FontAwesome class (e.g. legacy named
     * icons like `home`, `dashboard` that contain no `fa-*` token and would render
     * as an empty glyph).
     */
    get menuIcon(): string | null;
    /** 0-based nesting level; top-level groups are always 0 (never negative). */
    get menuLevel(): number;
    /**
     * Indent level used for rendering: first-level children of a group render
     * flush-left (0) so the first level looks flat; deeper levels indent from
     * there (depth - 1, never negative).
     */
    get indentLevel(): number;
    get menuTypeId(): number;
    get menuIsFavorite(): boolean;
    /** only true for the *leaf* menu that matches selectedMenuId */
    get isSelected(): boolean;
    ngOnChanges(changes: SimpleChanges): void;
    indent(level: number): number[];
    click(): void;
    onFavoriteClick(event: Event): void;
    onChildFavoriteToggle(event: IMenuFavoriteToggleEvent): void;
    hrefWithMenuFilter(raw: string): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<IHMenu, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IHMenu, "ih-menu", never, { "menu": { "alias": "menu"; "required": false; }; "selectedMenuId": { "alias": "selectedMenuId"; "required": false; }; "filter": { "alias": "filter"; "required": false; }; "favoriteMode": { "alias": "favoriteMode"; "required": false; }; "collapsible": { "alias": "collapsible"; "required": false; }; "depth": { "alias": "depth"; "required": false; }; "dragEnabled": { "alias": "dragEnabled"; "required": false; }; "showApplication": { "alias": "showApplication"; "required": false; }; "pathByKey": { "alias": "pathByKey"; "required": false; }; }, { "clicked": "clicked"; "favoriteToggle": "favoriteToggle"; "expandedChange": "expandedChange"; }, never, never, true, never>;
}

declare class IHSidebar implements OnInit, OnChanges, AfterViewChecked, OnDestroy {
    private router;
    private hostElement;
    private readonly zone;
    private readonly sessionService;
    private readonly config;
    private readonly baseHref;
    private readonly menuState;
    private activeMenu;
    private readonly menuRevision$;
    private readonly menuStateRevision;
    private readonly searchState;
    private readonly appliedFilter$;
    private readonly searchRevision$;
    private searchSubscription?;
    private filterTimer;
    private syncFilterAfterNavigation;
    private menuLocationPath?;
    private navigationSubscription?;
    private menuScrollFrame;
    private menuScrollPending;
    private destroyed;
    private resizeHandle;
    private resizeController?;
    /** Sidebar user chip dropdown (Personal Profile / Logout) open state. */
    readonly accountMenuOpen: i0.WritableSignal<boolean>;
    private readonly onDocumentKeydown;
    /** Closes the dropdown when a click lands outside the chip or the menu. */
    private readonly onDocumentPointerDown;
    user$: Observable<IUser>;
    menusInput$: Observable<IMenu[]>;
    visible: boolean;
    /** Enable pointer and keyboard resizing with a persistent width preference. */
    resizable: boolean;
    minWidth: number;
    maxWidth: number;
    /** Set to null to keep the width in memory only. */
    widthStorageKey: string | null;
    /** Root expansion preferences are shared per origin; null disables persistence. */
    menuStateStorageKey: string | null;
    impersonating: boolean;
    footerText: string;
    /** When true, leaf items render a pin/star toggle and the Favorites section is shown. */
    favoriteMode: boolean;
    /** Flat favorite leaf nodes, mapped by the host app from the favorites API. Rendered as a 'Favorites' group at the top of the menu body. */
    favorites$?: Observable<IMenu[]>;
    /** When true, menu roots are grouped under an application label. */
    groupByApplication: boolean;
    /** When true, groups collapse/expand via a chevron (flat is the default). */
    collapsible: boolean;
    /**
     * Personal Profile page URL opened in a new tab from the sidebar user
     * dropdown. Falls back to DEFAULT_PERSONAL_PROFILE_URL when empty.
     */
    personalProfileUrl: string;
    /** Bubbled up from leaf pin toggles - the host app persists via the favorites API. */
    readonly onFavoriteToggle: EventEmitter<IMenuFavoriteToggleEvent>;
    /** Emitted after a favorites drag-drop with the ordered favorite menu ids - the host app persists via the reorder API. */
    readonly onFavoriteReorder: EventEmitter<IMenuFavoriteReorderEvent>;
    /** Emitted after a completed pointer or keyboard width change, in pixels. */
    readonly onWidthChange: EventEmitter<number>;
    menus$: Observable<IMenu[]>;
    queryParams: any;
    menuSearch: FormControl<string | null>;
    menuFilter: i0.WritableSignal<string>;
    keyboardNavActive: i0.WritableSignal<boolean>;
    selectedIndex: i0.WritableSignal<number | null>;
    selectedMenuId: i0.WritableSignal<string | number | null>;
    /** Index the dragged favorite would land at - drives the drop placeholder + cursor. */
    readonly dragOverIndex: i0.WritableSignal<number | null>;
    /** Template-bound helper for stable `@for` tracking. */
    readonly getMenuKey: typeof getMenuKey;
    readonly getSidebarMenuKey: typeof getSidebarMenuKey;
    private favoritesGroupCache;
    private favoritesGroupSource;
    private favoritesGroupRevision;
    /** Latest favorites array mirrored from `favorites$` - source of truth for drag reorder. */
    readonly favoriteItems: i0.WritableSignal<IMenu[]>;
    /** Full (unfiltered) normalized menu tree - source for favorite ancestor paths. */
    private readonly fullMenus;
    private fullMenusSubscription;
    /** Ancestor path label per favorite key (menu tree) for the Favorites section. */
    readonly favoritePaths: i0.Signal<Record<string, string | undefined>>;
    private favoritesSubscription;
    private navigableMenus;
    private originalMenus$;
    get sidebarVisibility(): boolean;
    get sidebarResizable(): boolean;
    /** Personal Profile target; falls back to the shared default. */
    get resolvedPersonalProfileUrl(): string;
    toggleAccountMenu(): void;
    closeAccountMenu(): void;
    /** Centralized logout - clears the session, then redirects to the app signin. */
    onLogoutClick(): void;
    ngOnInit(): void;
    ngOnChanges(changes: SimpleChanges): void;
    ngOnDestroy(): void;
    private resizeOptions;
    /** Mirrors the `favorites$` input into the local `favoriteItems` signal. */
    private subscribeFavorites;
    /** Mirrors the full (unfiltered) normalized menu tree into the `fullMenus` signal. */
    private subscribeFullMenus;
    onMenuExpansion(event: MenuExpansionChange): void;
    private refreshMenuState;
    private restoreActiveMenu;
    private scheduleMenuScroll;
    ngAfterViewChecked(): void;
    private dragState;
    /** Document mousemove during an active favorites drag (live reorder preview). */
    private onDocumentMouseMove;
    /** Document mouseup - finalize (emit) or cancel the favorites drag. */
    private onDocumentMouseUp;
    /** Begins a favorites drag from a leaf inside the favorites list. */
    onFavoritesMouseDown(event: MouseEvent): void;
    /** Live-reorders the favorites so the target position is previewed while dragging. */
    private reorderFavoriteLive;
    /** Cleans up listeners, classes, and state after a favorites drag ends/cancels. */
    private cleanupFavoriteDrag;
    /**
     * Returns the index (0..n) a drop at `clientY` would land at, based on the
     * vertical midpoints of the currently rendered favorite leaves.
     */
    private computeFavoriteDropIndex;
    /**
     * Normalizes modern (contract-aligned) menu nodes into the legacy `IMenu`
     * shape on ingestion. Legacy menus pass through untouched.
     */
    private normalizeMenusStream;
    private buildMenusStream;
    private cancelFilter;
    private applyFilter;
    private resetSearchSelection;
    private updateNavigableMenus;
    onSearchKeyDown(event: KeyboardEvent): void;
    private ensureKeyboardNavActive;
    private moveSelection;
    private activateSelected;
    private menuFilterQueryParams;
    private appendMenuFilterToUrl;
    /**
     * Groups menu roots by their owning application so a multi-application
     * sidebar can render an application label per group.
     */
    buildMenuGroups(menus: IMenu[]): IMenuGroup[];
    /**
     * Builds a synthetic "Favorites" group node so the favorites list is rendered
     * with the exact same style as the other menu groups. Memoized by the
     * favorites array reference so the node identity stays stable across CD cycles.
     */
    getFavoritesGroup(favorites: IMenu[] | null | undefined): IMenu | null;
    private navigateToMenu;
    updateUrl(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IHSidebar, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IHSidebar, "ih-sidebar", never, { "user$": { "alias": "user$"; "required": false; }; "menusInput$": { "alias": "menusInput$"; "required": false; }; "visible": { "alias": "visible"; "required": false; }; "resizable": { "alias": "resizable"; "required": false; }; "minWidth": { "alias": "minWidth"; "required": false; }; "maxWidth": { "alias": "maxWidth"; "required": false; }; "widthStorageKey": { "alias": "widthStorageKey"; "required": false; }; "menuStateStorageKey": { "alias": "menuStateStorageKey"; "required": false; }; "impersonating": { "alias": "impersonating"; "required": false; }; "footerText": { "alias": "footerText"; "required": false; }; "favoriteMode": { "alias": "favoriteMode"; "required": false; }; "favorites$": { "alias": "favorites$"; "required": false; }; "groupByApplication": { "alias": "groupByApplication"; "required": false; }; "collapsible": { "alias": "collapsible"; "required": false; }; "personalProfileUrl": { "alias": "personalProfileUrl"; "required": false; }; }, { "onFavoriteToggle": "onFavoriteToggle"; "onFavoriteReorder": "onFavoriteReorder"; "onWidthChange": "onWidthChange"; }, never, never, true, never>;
}

type IImageCropperExportOptions = {
    mimeType?: 'image/png' | 'image/jpeg';
    quality?: number;
};
type IImageCropperResult = {
    blob: Blob;
    dataUrl: string;
    mimeType: string;
    width: number;
    height: number;
};
type IImageCropRect = {
    srcX: number;
    srcY: number;
    srcW: number;
    srcH: number;
};
declare class ImageCropperEngine {
    image: HTMLImageElement | null;
    zoom: number;
    panX: number;
    panY: number;
    size: number;
    minZoom: number;
    maxZoom: number;
    private version;
    load(src: string | null | undefined): Promise<boolean>;
    configure(size: number, minZoom: number, maxZoom: number): void;
    setZoom(value: number): void;
    panBy(x: number, y: number): void;
    private clampPan;
    get imageStyle(): {
        width: string;
        height: string;
        left: string;
        top: string;
    } | null;
    exportImage(options?: IImageCropperExportOptions): Promise<IImageCropperResult>;
    dispose(): void;
}

declare class IImageCropper implements OnChanges, OnDestroy {
    src: string | null | undefined;
    disabled: boolean;
    viewportSize: number;
    shape: 'square' | 'circle';
    minZoom: number;
    maxZoom: number;
    alt: string;
    zoomLabel: string;
    panLabel: string;
    readonly onReady: EventEmitter<void>;
    readonly onError: EventEmitter<Error>;
    readonly engine: ImageCropperEngine;
    ready: boolean;
    loading: boolean;
    private requestVersion;
    private pointer;
    private readonly cdr;
    ngOnChanges(changes: SimpleChanges): void;
    private load;
    zoomInput(event: Event): void;
    panStart(event: PointerEvent): void;
    panMove(event: PointerEvent): void;
    panEnd(): void;
    keydown(event: KeyboardEvent): void;
    exportImage(options?: IImageCropperExportOptions): Promise<IImageCropperResult>;
    ngOnDestroy(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IImageCropper, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IImageCropper, "i-image-cropper", never, { "src": { "alias": "src"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "viewportSize": { "alias": "viewportSize"; "required": false; }; "shape": { "alias": "shape"; "required": false; }; "minZoom": { "alias": "minZoom"; "required": false; }; "maxZoom": { "alias": "maxZoom"; "required": false; }; "alt": { "alias": "alt"; "required": false; }; "zoomLabel": { "alias": "zoomLabel"; "required": false; }; "panLabel": { "alias": "panLabel"; "required": false; }; }, { "onReady": "onReady"; "onError": "onError"; }, never, never, true, never>;
}

type ILoadErrorDensity = 'default' | 'compact' | 'inline';
declare class ILoadError {
    message: string | null | undefined;
    title: string;
    contentClass: string;
    contentStyle: Record<string, string | number | null>;
    density: ILoadErrorDensity;
    retryDisabled: boolean;
    retryLoading: boolean;
    readonly onRetry: EventEmitter<void>;
    retry(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ILoadError, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ILoadError, "i-load-error", never, { "message": { "alias": "message"; "required": false; }; "title": { "alias": "title"; "required": false; }; "contentClass": { "alias": "contentClass"; "required": false; }; "contentStyle": { "alias": "contentStyle"; "required": false; }; "density": { "alias": "density"; "required": false; }; "retryDisabled": { "alias": "retryDisabled"; "required": false; }; "retryLoading": { "alias": "retryLoading"; "required": false; }; }, { "onRetry": "onRetry"; }, never, never, true, never>;
}

type ILoadingMode = 'inline' | 'container' | 'fullpage';
declare class ILoading {
    label: string;
    light: boolean;
    mode: ILoadingMode;
    get statusRole(): string | null;
    get live(): string | null;
    get isLight(): boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<ILoading, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ILoading, "i-loading", never, { "label": { "alias": "label"; "required": false; }; "light": { "alias": "light"; "required": false; }; "mode": { "alias": "mode"; "required": false; }; }, {}, never, never, true, never>;
}

type ISurfaceLayout = 'auto' | 'padded' | 'flush';
declare class ILoadingRegion implements OnChanges, AfterViewInit {
    loading: boolean;
    error: unknown;
    label: string;
    containerClass: string;
    contentClass: string;
    initialMinHeight: string;
    height: string | null;
    contextKey: unknown;
    layout: ISurfaceLayout;
    private content?;
    hasLoaded: boolean;
    private completedContext;
    private contentHeight;
    private readonly cdr;
    private readonly document;
    private readonly destroyRef;
    get minHeight(): string | null;
    get hidePreviousContext(): boolean;
    ngOnChanges(): void;
    ngAfterViewInit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ILoadingRegion, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ILoadingRegion, "i-loading-region", never, { "loading": { "alias": "loading"; "required": false; }; "error": { "alias": "error"; "required": false; }; "label": { "alias": "label"; "required": false; }; "containerClass": { "alias": "containerClass"; "required": false; }; "contentClass": { "alias": "contentClass"; "required": false; }; "initialMinHeight": { "alias": "initialMinHeight"; "required": false; }; "height": { "alias": "height"; "required": false; }; "contextKey": { "alias": "contextKey"; "required": false; }; "layout": { "alias": "layout"; "required": false; }; }, {}, never, ["*"], true, never>;
}

type IPillSize = '2xs' | 'xs' | 'sm' | 'md' | 'lg';
type IPillVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger';
declare class IPill {
    /**
     * ✅ Autocomplete for IIconName
     * ✅ Still allow any string (raw FA classes, custom classes, etc.)
     */
    icon: IIconName | (string & {}) | undefined;
    size: IPillSize;
    variant: IPillVariant;
    disabled: boolean;
    /** show close button */
    closable: boolean;
    readonly onClose: EventEmitter<MouseEvent>;
    readonly onClick: EventEmitter<MouseEvent>;
    baseClass: boolean;
    get attrSize(): string;
    get attrVariant(): string;
    get ariaDisabled(): string | null;
    private get hasOnClickHandler();
    private get hasOnCloseHandler();
    handleHostClick(e: MouseEvent): void;
    handleClose(e: MouseEvent): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IPill, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IPill, "i-pill", never, { "icon": { "alias": "icon"; "required": false; }; "size": { "alias": "size"; "required": false; }; "variant": { "alias": "variant"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "closable": { "alias": "closable"; "required": false; }; }, { "onClose": "onClose"; "onClick": "onClick"; }, never, ["*"], true, never>;
    static ngAcceptInputType_disabled: unknown;
    static ngAcceptInputType_closable: unknown;
}

declare class ISectionTabHeader {
    tpl: TemplateRef<unknown>;
    static ɵfac: i0.ɵɵFactoryDeclaration<ISectionTabHeader, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ISectionTabHeader, "i-section-tab-header", never, {}, {}, never, ["*"], true, never>;
}
declare class ISectionTabContent {
    class: string;
    get className(): string;
    set className(value: string);
    tpl: TemplateRef<unknown>;
    static ɵfac: i0.ɵɵFactoryDeclaration<ISectionTabContent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ISectionTabContent, "i-section-tab-content", never, { "class": { "alias": "class"; "required": false; }; }, {}, never, ["*"], true, never>;
}
declare class ISectionTab implements AfterContentInit {
    title: string;
    opened: boolean;
    set badge(v: any);
    get badge(): any;
    _badgeEnabled: boolean;
    _badgeValue: number | null;
    headerCmp?: ISectionTabHeader;
    contentCmp?: ISectionTabContent;
    defaultHeaderTpl: TemplateRef<unknown>;
    defaultContentTpl: TemplateRef<unknown>;
    headerTpl: TemplateRef<unknown>;
    contentTpl: TemplateRef<unknown>;
    _active: boolean;
    /**
     * Whether this tab is currently the active/selected one. Exposed so consumers can
     * lazily render heavy tab content via Angular's native deferred loading, e.g.:
     * `<i-section-tab #t="iSectionTab">...@defer (when t.active) { <heavy/> }...</i-section-tab>`
     */
    get active(): boolean;
    ngAfterContentInit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ISectionTab, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ISectionTab, "i-section-tab", ["iSectionTab"], { "title": { "alias": "title"; "required": false; }; "opened": { "alias": "opened"; "required": false; }; "badge": { "alias": "badge"; "required": false; }; }, {}, ["headerCmp", "contentCmp"], ["*"], true, never>;
    static ngAcceptInputType_opened: any;
}
declare class ISectionTabs implements AfterContentInit, AfterViewInit, OnDestroy {
    tabs: QueryList<ISectionTab>;
    /** optional controlled mode */
    selectedIndex: number | null;
    /** Enable sticky header via plain CSS `position: sticky`. Default off (opt-in). */
    sticky: boolean;
    /** CSS `top` offset used when `sticky` is enabled. Default `-16px` accounts for
     *  section border-radius clearance (matches the previous i-section-tab-bar default). */
    stickyTopOffset: string;
    /** Enable natural-width tabs + horizontal overflow scroll + chevrons. Default off
     *  preserves today's equal-width layout exactly. */
    scrollable: boolean;
    /** Chevron icon size — only relevant when `scrollable` is enabled. */
    chevronSize: 'sm' | 'md' | 'lg' | 'xl';
    /** Minimum tab button height (CSS value, e.g. `'48px'`). */
    tabMinHeight: string;
    /** Extra class(es) applied to the headers row wrapper. */
    headerClass: string;
    /** Extra class(es) applied to each tab button. */
    tabClass: string;
    /** Visual skin: `'default'` keeps today's equal-width/box-shadow look unchanged (default);
     *  `'bar'` opts into the fully ported i-section-tab-bar visual style. */
    styleVariant: 'default' | 'bar';
    /** ✅ standardized output name (Angular + React parity) — kept for backward compatibility. */
    readonly onSelectedIndexChange: EventEmitter<number>;
    /** Angular two-way-binding-convention-named alias, enabling `[(selectedIndex)]`.
     *  Emitted alongside `onSelectedIndexChange` (both always fire together). */
    readonly selectedIndexChange: EventEmitter<number>;
    /**
     * height:
     * - "wrap" (default) => content height depends on each tab
     * - "300" / 300 / "300px" => fixed content height (px) + internal scroll
     */
    set height(v: any);
    get height(): any;
    private _contentHeightPx;
    get contentHeightPx(): number | null;
    get isFixedHeight(): boolean;
    /** Computed chevron button width from `chevronSize`. */
    get chevronWidthPx(): number;
    tabsArr: ISectionTab[];
    activeIndex: number;
    showLeftChevron: boolean;
    showRightChevron: boolean;
    private readonly cdr;
    private resizeObserver;
    private _scrollContainer?;
    set scrollContainer(content: ElementRef<HTMLElement> | undefined);
    get scrollContainer(): ElementRef<HTMLElement> | undefined;
    get activeTab(): ISectionTab | null;
    ngAfterContentInit(): void;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    activate(index: number): void;
    activateByTab(tab: ISectionTab): void;
    onScroll(): void;
    scrollLeft(): void;
    scrollRight(): void;
    private checkOverflow;
    private scrollToActive;
    private setActive;
    private isValidIndex;
    static ɵfac: i0.ɵɵFactoryDeclaration<ISectionTabs, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ISectionTabs, "i-section-tabs", never, { "selectedIndex": { "alias": "selectedIndex"; "required": false; }; "sticky": { "alias": "sticky"; "required": false; }; "stickyTopOffset": { "alias": "stickyTopOffset"; "required": false; }; "scrollable": { "alias": "scrollable"; "required": false; }; "chevronSize": { "alias": "chevronSize"; "required": false; }; "tabMinHeight": { "alias": "tabMinHeight"; "required": false; }; "headerClass": { "alias": "headerClass"; "required": false; }; "tabClass": { "alias": "tabClass"; "required": false; }; "styleVariant": { "alias": "styleVariant"; "required": false; }; "height": { "alias": "height"; "required": false; }; }, { "onSelectedIndexChange": "onSelectedIndexChange"; "selectedIndexChange": "selectedIndexChange"; }, ["tabs"], [":not(i-section-tab)"], true, never>;
    static ngAcceptInputType_sticky: unknown;
    static ngAcceptInputType_scrollable: unknown;
}

declare class ISection {
    static ɵfac: i0.ɵɵFactoryDeclaration<ISection, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ISection, "i-section", never, {}, {}, never, ["*"], true, never>;
}
declare class ISectionHeader {
    static ɵfac: i0.ɵɵFactoryDeclaration<ISectionHeader, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ISectionHeader, "i-section-header", never, {}, {}, never, ["*"], true, never>;
}
declare class ISectionSubHeader {
    static ɵfac: i0.ɵɵFactoryDeclaration<ISectionSubHeader, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ISectionSubHeader, "i-section-sub-header", never, {}, {}, never, ["*"], true, never>;
}
declare class ISectionFilter {
    static ɵfac: i0.ɵɵFactoryDeclaration<ISectionFilter, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ISectionFilter, "i-section-filter", never, {}, {}, never, ["*"], true, never>;
}
declare class ISectionBody {
    layout: ISurfaceLayout;
    static ɵfac: i0.ɵɵFactoryDeclaration<ISectionBody, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ISectionBody, "i-section-body", never, { "layout": { "alias": "layout"; "required": false; }; }, {}, never, ["*"], true, never>;
}
declare class ISectionFooter {
    static ɵfac: i0.ɵɵFactoryDeclaration<ISectionFooter, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ISectionFooter, "i-section-footer", never, {}, {}, never, ["*"], true, never>;
}
declare class ISectionModule {
    static ɵfac: i0.ɵɵFactoryDeclaration<ISectionModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<ISectionModule, never, [typeof ISection, typeof ISectionHeader, typeof ISectionSubHeader, typeof ISectionFilter, typeof ISectionBody, typeof ISectionFooter, typeof ISectionTabs, typeof ISectionTab, typeof ISectionTabHeader, typeof ISectionTabContent], [typeof ISection, typeof ISectionHeader, typeof ISectionSubHeader, typeof ISectionFilter, typeof ISectionBody, typeof ISectionFooter, typeof ISectionTabs, typeof ISectionTab, typeof ISectionTabHeader, typeof ISectionTabContent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<ISectionModule>;
}

/**
 * Types for the current-user navigation, favorites and effective-authorization
 * data, matched to the iam-user-api user-menu service contract
 * (`GET {api.user}/me/applications/:applicationId/menus*`,
 * `GET {api.user}/me/applications/:applicationId/authorizations` and
 * `GET {api.user}/users/user`). These are the raw backend shapes; the library
 * maps them onto the UI-facing `IMenu` / `IUser` contracts via `user.mapper.ts`.
 */
/** Standard `{ meta, data }` response envelope used by the user-menu endpoints. */
type IUserMenuEnvelopeDto<T> = {
    meta: {
        timestamp: string;
    };
    data: T;
};
/** Navigation target for a menu node. */
type IMenuOpenInDto = 'CURRENT_TAB' | 'NEW_TAB' | 'NEW_WINDOW';
/** Owning application reference for a menu node. */
type IMenuApplicationDto = {
    id: string;
    code: string;
    name: string;
    url: string | null;
    version: string | null;
};
/** Effective company access for a menu node. */
type IMenuCompanyDto = {
    id: string;
    code: string;
    name: string;
};
/** Effective menu node returned by the application-scoped menus endpoint. */
type IMenuNodeDto = {
    id: string;
    name: string;
    type: 'group' | 'item';
    menuCode: string | null;
    parentId: string | null;
    route: string | null;
    icon: string | null;
    openIn: IMenuOpenInDto | null;
    sequence: number;
    application: IMenuApplicationDto;
    companies: IMenuCompanyDto[];
    isFavorite: boolean;
    children: IMenuNodeDto[];
};
/** Favorite item returned by the application-scoped menu favorites endpoint. */
type IFavoriteMenuItemDto = {
    id: string;
    name: string;
    /** User-controlled display order (1..n). */
    displayOrder: number;
    menuCode: string | null;
    route: string | null;
    icon: string | null;
    openIn: IMenuOpenInDto | null;
    application: IMenuApplicationDto;
    companies: IMenuCompanyDto[];
};
/** One entry of the reorder payload for `PUT {api.user}/me/menus/favorites`. */
type IFavoriteOrderItemDto = {
    menuId: string;
    displayOrder: number;
};
/** Current user returned by `GET {api.user}/users/user` (iam-user-api `CurrentUserDto`). */
type ICurrentUserDto = {
    userId: string;
    username: string;
    fullName: string;
    employeeCode: string | null;
    email: string;
    photoUrl: string | null;
    userType: 'internal' | 'external';
    occupationName: string | null;
    departmentName: string | null;
    enabled: boolean;
};
/**
 * Kind of effective authorization entry:
 * - `item` = navigable `MENU_ITEM`
 * - `function` = feature/action grant (`FUNCTION`)
 */
type IEffectiveAuthorizationType = 'item' | 'function';
/**
 * One entry returned by the application-scoped authorizations endpoint (iam-user-api
 * `EffectiveAuthorizationDto`). The backend already applied the full effective
 * authorization pipeline (active application mapping, roles + additional-menu
 * grants, company scope, denied menu/company) and returns ONLY entries whose
 * final decision is `allowed`, restricted to `MENU_ITEM` / `FUNCTION` menus,
 * sorted by `menuCode`.
 */
type IEffectiveAuthorizationDto = {
    menuCode: string;
    menuId: string;
    type: IEffectiveAuthorizationType;
    /**
     * Companies the grant is scoped to. Follows the menu's company scope, so a
     * `function` entry with scope `ALL` carries the full company list; an empty
     * array means the resolved company pool was empty.
     */
    companies: IMenuCompanyDto[];
};
/** Authorization data exposed to permission predicates. */
type IAuthorizationSource = {
    readonly menuCodes: readonly string[];
    readonly roles: readonly string[];
    readonly companyCodes: readonly string[];
    readonly companies: readonly IMenuCompanyDto[];
    readonly menuCompanies: Readonly<Record<string, readonly string[]>>;
};

declare class ISelectCompany implements ControlValueAccessor {
    private readonly hostState;
    private readonly scopeValue;
    private readonly loadingValue;
    private readonly selectionValue;
    private readonly selectionRevision;
    private syncedValue;
    private readonly store;
    private readonly cdr;
    private readonly menuCodeValue;
    private readonly modelValue;
    private innerSelect?;
    protected optionDef?: ISelectOptionDefDirective<IMenuCompanyDto>;
    placeholder: string;
    emptyState: ISelectEmptyState;
    disabled: boolean;
    set loading(value: boolean);
    get loading(): boolean;
    set stateScope(value: 'auto' | 'local');
    get stateScope(): 'auto' | 'local';
    invalid: boolean;
    filterDelay: number;
    panelPosition: ISelectPanelPosition;
    portalToBody: boolean;
    panelOffset: number;
    matchTriggerWidth: boolean;
    displayWith?: ((row: IMenuCompanyDto | null) => string) | string;
    filterPredicate: (row: IMenuCompanyDto, term: string) => boolean;
    set menuCode(value: string | null | undefined);
    get menuCode(): string | null;
    set value(value: IMenuCompanyDto | null);
    get value(): IMenuCompanyDto | null;
    readonly onChanged: EventEmitter<ISelectChange<IMenuCompanyDto>>;
    readonly onOptionSelected: EventEmitter<ISelectChange<IMenuCompanyDto>>;
    protected readonly hosted: i0.Signal<boolean>;
    private readonly effectiveMenuCode;
    private readonly menuActive;
    protected readonly companyLoading: i0.Signal<boolean>;
    constructor();
    protected readonly companyOptions: i0.Signal<IMenuCompanyDto[]>;
    protected readonly selectedCompany: i0.Signal<IMenuCompanyDto | null>;
    private onChange;
    private onTouched;
    protected readonly trackCompany: (_index: number, company: IMenuCompanyDto) => string;
    writeValue(value: IMenuCompanyDto | null): void;
    registerOnChange(fn: (value: IMenuCompanyDto | null) => void): void;
    registerOnTouched(fn: () => void): void;
    setDisabledState(disabled: boolean): void;
    focus(): void;
    protected handleSelectChange(change: ISelectChange<IMenuCompanyDto>): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ISelectCompany, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ISelectCompany, "i-select-company", never, { "placeholder": { "alias": "placeholder"; "required": false; }; "emptyState": { "alias": "emptyState"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "loading": { "alias": "loading"; "required": false; }; "stateScope": { "alias": "stateScope"; "required": false; }; "invalid": { "alias": "invalid"; "required": false; }; "filterDelay": { "alias": "filterDelay"; "required": false; }; "panelPosition": { "alias": "panelPosition"; "required": false; }; "portalToBody": { "alias": "portalToBody"; "required": false; }; "panelOffset": { "alias": "panelOffset"; "required": false; }; "matchTriggerWidth": { "alias": "matchTriggerWidth"; "required": false; }; "displayWith": { "alias": "displayWith"; "required": false; }; "filterPredicate": { "alias": "filterPredicate"; "required": false; }; "menuCode": { "alias": "menuCode"; "required": false; }; "value": { "alias": "value"; "required": false; }; }, { "onChanged": "onChanged"; "onOptionSelected": "onOptionSelected"; }, ["optionDef"], never, true, never>;
}

declare class IFCSelectCompany implements ControlValueAccessor, OnDestroy {
    private innerSelect?;
    protected optionDef?: ISelectOptionDefDirective<IMenuCompanyDto>;
    label: string;
    placeholder: string;
    emptyState: ISelectEmptyState;
    menuCode?: string | null;
    disabled: boolean;
    loading: boolean;
    stateScope: 'auto' | 'local';
    invalid: boolean;
    displayWith?: ((row: IMenuCompanyDto | null) => string) | string;
    filterDelay: number;
    filterPredicate: (row: IMenuCompanyDto, term: string) => boolean;
    panelPosition: ISelectPanelPosition;
    panelOffset: number;
    portalToBody: boolean;
    matchTriggerWidth: boolean;
    errorMessage?: IFormControlErrorMessage;
    set value(value: IMenuCompanyDto | null);
    get value(): IMenuCompanyDto | null;
    readonly onChanged: EventEmitter<ISelectChange<IMenuCompanyDto>>;
    readonly onOptionSelected: EventEmitter<ISelectChange<IMenuCompanyDto>>;
    protected formDisabled: boolean;
    private modelValue;
    private onChange;
    private onTouched;
    private readonly ngControl;
    private readonly formDir;
    private readonly cdr;
    private readonly submitSub?;
    constructor();
    ngOnDestroy(): void;
    writeValue(value: IMenuCompanyDto | null): void;
    registerOnChange(fn: (value: IMenuCompanyDto | null) => void): void;
    registerOnTouched(fn: () => void): void;
    setDisabledState(disabled: boolean): void;
    focus(): void;
    protected handleSelectChange(change: ISelectChange<IMenuCompanyDto>): void;
    protected handleOptionSelected(change: ISelectChange<IMenuCompanyDto>): void;
    protected get controlInvalid(): boolean;
    protected get required(): boolean;
    protected get resolvedErrorText(): string | null;
    static ɵfac: i0.ɵɵFactoryDeclaration<IFCSelectCompany, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IFCSelectCompany, "i-fc-select-company", never, { "label": { "alias": "label"; "required": false; }; "placeholder": { "alias": "placeholder"; "required": false; }; "emptyState": { "alias": "emptyState"; "required": false; }; "menuCode": { "alias": "menuCode"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; "loading": { "alias": "loading"; "required": false; }; "stateScope": { "alias": "stateScope"; "required": false; }; "invalid": { "alias": "invalid"; "required": false; }; "displayWith": { "alias": "displayWith"; "required": false; }; "filterDelay": { "alias": "filterDelay"; "required": false; }; "filterPredicate": { "alias": "filterPredicate"; "required": false; }; "panelPosition": { "alias": "panelPosition"; "required": false; }; "panelOffset": { "alias": "panelOffset"; "required": false; }; "portalToBody": { "alias": "portalToBody"; "required": false; }; "matchTriggerWidth": { "alias": "matchTriggerWidth"; "required": false; }; "errorMessage": { "alias": "errorMessage"; "required": false; }; "value": { "alias": "value"; "required": false; }; }, { "onChanged": "onChanged"; "onOptionSelected": "onOptionSelected"; }, ["optionDef"], never, true, never>;
}

declare class ISnackbar implements AfterViewInit, OnChanges, OnDestroy {
    id: string;
    message: string | null | undefined;
    title: string | undefined;
    variant: IBannerVariant;
    position: ISnackbarPosition;
    durationMs: number;
    prefixIcon: string;
    suffixIcon: string;
    closable: boolean;
    closeLabel: string;
    actionLabel: string;
    actionDisabled: boolean;
    actionLoading: boolean;
    dismissOnAction: boolean;
    dismissOnEscape: boolean;
    pauseOnHover: boolean;
    pauseOnFocus: boolean;
    pauseOnHidden: boolean;
    maxWidth: string;
    resetKey: unknown;
    open: boolean | undefined;
    defaultOpen: boolean;
    readonly openChange: EventEmitter<boolean>;
    readonly onAction: EventEmitter<void>;
    readonly afterDismissed: EventEmitter<ISnackbarDismissReason>;
    private projected;
    private readonly host;
    private readonly platform;
    private readonly settings;
    private readonly destroyRef;
    private mount?;
    private observer?;
    private initialized;
    private internalOpen;
    private pendingReason;
    constructor();
    ngAfterViewInit(): void;
    ngOnChanges(changes: SimpleChanges): void;
    requestClose(reason: ISnackbarDismissReason): void;
    activateAction(): void;
    ngOnDestroy(): void;
    private sync;
    static ɵfac: i0.ɵɵFactoryDeclaration<ISnackbar, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ISnackbar, "i-snackbar", never, { "id": { "alias": "id"; "required": false; }; "message": { "alias": "message"; "required": false; }; "title": { "alias": "title"; "required": false; }; "variant": { "alias": "variant"; "required": false; }; "position": { "alias": "position"; "required": false; }; "durationMs": { "alias": "durationMs"; "required": false; }; "prefixIcon": { "alias": "prefixIcon"; "required": false; }; "suffixIcon": { "alias": "suffixIcon"; "required": false; }; "closable": { "alias": "closable"; "required": false; }; "closeLabel": { "alias": "closeLabel"; "required": false; }; "actionLabel": { "alias": "actionLabel"; "required": false; }; "actionDisabled": { "alias": "actionDisabled"; "required": false; }; "actionLoading": { "alias": "actionLoading"; "required": false; }; "dismissOnAction": { "alias": "dismissOnAction"; "required": false; }; "dismissOnEscape": { "alias": "dismissOnEscape"; "required": false; }; "pauseOnHover": { "alias": "pauseOnHover"; "required": false; }; "pauseOnFocus": { "alias": "pauseOnFocus"; "required": false; }; "pauseOnHidden": { "alias": "pauseOnHidden"; "required": false; }; "maxWidth": { "alias": "maxWidth"; "required": false; }; "resetKey": { "alias": "resetKey"; "required": false; }; "open": { "alias": "open"; "required": false; }; "defaultOpen": { "alias": "defaultOpen"; "required": false; }; }, { "openChange": "openChange"; "onAction": "onAction"; "afterDismissed": "afterDismissed"; }, never, ["*"], true, never>;
    static ngAcceptInputType_closable: unknown;
    static ngAcceptInputType_actionDisabled: unknown;
    static ngAcceptInputType_actionLoading: unknown;
    static ngAcceptInputType_dismissOnAction: unknown;
    static ngAcceptInputType_dismissOnEscape: unknown;
    static ngAcceptInputType_pauseOnHover: unknown;
    static ngAcceptInputType_pauseOnFocus: unknown;
    static ngAcceptInputType_pauseOnHidden: unknown;
    static ngAcceptInputType_open: unknown;
    static ngAcceptInputType_defaultOpen: unknown;
}

declare class ISnackbarRef {
    readonly id: string;
    private readonly closed;
    private readonly close;
    private finished;
    constructor(id: string, close: () => void);
    dismiss(): void;
    afterDismissed(): Observable<ISnackbarDismissReason>;
    complete(reason: ISnackbarDismissReason): void;
}
declare class ISnackbarService {
    private readonly doc;
    private readonly app;
    private readonly injector;
    private readonly platform;
    private readonly settings;
    private readonly instances;
    constructor();
    configure(defaults: ISnackbarDefaults): void;
    show(message: string, options?: ISnackbarOptions): ISnackbarRef;
    update(id: string, changes: ISnackbarChanges): void;
    dismiss(id: string): void;
    dismissAll(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ISnackbarService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<ISnackbarService>;
}

declare const I_SNACKBAR_DEFAULTS: InjectionToken<ISnackbarDefaults>;

/**
 * ITextarea
 * Version: 1.1.1
 */

declare class ITextArea implements ControlValueAccessor {
    placeholder: string;
    readonly: boolean;
    rows: number;
    /** invalid state (controlled by form or wrapper) */
    invalid: boolean;
    /**
     * NOTE:
     * Keep [value] support for non-form usages.
     * But CVA should be the main source of truth.
     */
    get value(): string | null;
    set value(v: string | null);
    textareaRef: ElementRef<HTMLTextAreaElement>;
    protected _value: string | null;
    isDisabled: boolean;
    get disabled(): boolean;
    set disabled(value: boolean);
    private onChange;
    private onTouched;
    writeValue(value: any): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    handleInput(event: Event): void;
    handleBlur(): void;
    /** Click anywhere on <i-textarea> focuses the inner textarea */
    handleHostClick(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ITextArea, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ITextArea, "i-textarea", never, { "placeholder": { "alias": "placeholder"; "required": false; }; "readonly": { "alias": "readonly"; "required": false; }; "rows": { "alias": "rows"; "required": false; }; "invalid": { "alias": "invalid"; "required": false; }; "value": { "alias": "value"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; }, {}, never, never, true, never>;
}
declare class IFCTextArea implements ControlValueAccessor, OnDestroy {
    innerTextarea: ITextArea;
    private readonly cdr;
    private readonly ngControl;
    private readonly formDir;
    private submitSub?;
    label: string;
    placeholder: string;
    readonly: boolean;
    rows: number;
    errorMessage?: IFormControlErrorMessage;
    get value(): string | null;
    set value(v: string | null);
    protected _value: string | null;
    isDisabled: boolean;
    private onChange;
    private onTouched;
    constructor();
    ngOnDestroy(): void;
    writeValue(v: any): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    handleInnerInput(event: Event): void;
    handleInnerFocusOut(): void;
    focusInnerTextarea(): void;
    get controlInvalid(): boolean;
    get required(): boolean;
    get resolvedErrorText(): string | null;
    static ɵfac: i0.ɵɵFactoryDeclaration<IFCTextArea, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IFCTextArea, "i-fc-textarea", never, { "label": { "alias": "label"; "required": false; }; "placeholder": { "alias": "placeholder"; "required": false; }; "readonly": { "alias": "readonly"; "required": false; }; "rows": { "alias": "rows"; "required": false; }; "errorMessage": { "alias": "errorMessage"; "required": false; }; "value": { "alias": "value"; "required": false; }; }, {}, never, never, true, never>;
}

/** Available sizes for i-toggle. Maps to --i-size-* design tokens (default: md = 34px). */
type IToggleSize = 'xs' | 'sm' | 'md' | 'lg';
declare class IToggle implements ControlValueAccessor {
    disabled: boolean;
    /** put label left or right */
    labelPosition: 'left' | 'right';
    /** Toggle size. Maps to --i-size-* design tokens. Default 'md' (34px). */
    size: IToggleSize;
    checked: boolean;
    readonly onChange: EventEmitter<boolean>;
    readonly onTouched: EventEmitter<void>;
    inputRef: ElementRef<HTMLInputElement>;
    baseClass: boolean;
    get activeClass(): boolean;
    get disabledClass(): boolean;
    get labelLeftClass(): boolean;
    get toggleHeight(): string | null;
    get toggleWidth(): string | null;
    get toggleHandleSize(): string | null;
    private cvaOnChange;
    private cvaOnTouched;
    writeValue(value: boolean | null): void;
    registerOnChange(fn: (value: boolean) => void): void;
    registerOnTouched(fn: () => void): void;
    setDisabledState(isDisabled: boolean): void;
    handleNativeChange(e: Event): void;
    handleBlur(): void;
    private isInteractiveElement;
    onHostClick(e: MouseEvent): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IToggle, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IToggle, "i-toggle", never, { "disabled": { "alias": "disabled"; "required": false; }; "labelPosition": { "alias": "labelPosition"; "required": false; }; "size": { "alias": "size"; "required": false; }; }, { "onChange": "onChange"; "onTouched": "onTouched"; }, never, ["*"], true, never>;
}

declare class IUI {
    static ɵfac: i0.ɵɵFactoryDeclaration<IUI, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<IUI, never, [typeof IActionPlaceholder, typeof IAvatar, typeof IBanner, typeof IButton, typeof ICardModule, typeof ICodeViewerModule, typeof IDatepicker, typeof IDialogModule, typeof IEmptyState, typeof IErrorPage, typeof IFCDatepicker, typeof IFCSelect, typeof IFCTextArea, typeof IGridModule, typeof IHContent, typeof IHighlightSearch, typeof IHSidebar, typeof IIcon, typeof IImageCropper, typeof IInputModule, typeof ILoadError, typeof ILoading, typeof ILoadingRegion, typeof IPill, typeof ISectionModule, typeof ISelect, typeof ITextArea, typeof IToggle, typeof ISnackbar], [typeof IActionPlaceholder, typeof IAvatar, typeof IBanner, typeof IButton, typeof ICardModule, typeof ICodeViewerModule, typeof IDatepicker, typeof IDialogModule, typeof IEmptyState, typeof IErrorPage, typeof IFCDatepicker, typeof IFCSelect, typeof IFCTextArea, typeof IGridModule, typeof IHContent, typeof IHighlightSearch, typeof IHSidebar, typeof IIcon, typeof IImageCropper, typeof IInputModule, typeof ILoadError, typeof ILoading, typeof ILoadingRegion, typeof IPill, typeof ISectionModule, typeof ISelect, typeof ITextArea, typeof IToggle, typeof ISnackbar]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<IUI>;
}

/** JSON-safe values accepted from backend error extension fields. */
type IApiErrorExtensionValue = string | number | boolean | null | IApiErrorExtensionValue[] | {
    [key: string]: IApiErrorExtensionValue;
};
/**
 * Normalized API error shared by all @insight/ui consumers.
 *
 * Known fields model the current backend contract and legacy Problem Details
 * fields. The index signature keeps safe, JSON-compatible backend extensions
 * (for example `traceId` or validation metadata) without weakening them to
 * `any`.
 */
type INormalizedApiError = {
    [key: string]: unknown;
    status?: number;
    errorCode?: string;
    code?: string;
    message?: string;
    revision?: number;
    detail?: string;
    title?: string;
    retryAfter?: number;
};
/** Optional synchronous lookup used between backend and legacy/local messages. */
type IApiErrorCatalogResolver = (errorCode: string, revision: number | undefined, error: INormalizedApiError) => string | null | undefined;
/**
 * Purely normalizes current error bodies, legacy Problem Details bodies, and
 * raw Angular `HttpErrorResponse`-like values into one strict shape.
 */
declare const normalizeApiError: (error: unknown) => INormalizedApiError;
/** Optional application-owned formatting of a normalized backend error. */
type IApiErrorDisplayFormatter = (error: INormalizedApiError) => string | null | undefined;
/** Format common field-validation dictionaries without changing the error payload. */
declare function formatApiFieldErrors(error: INormalizedApiError): string | undefined;
/** Resolve display text without changing the canonical backend error fields. */
declare const resolveApiErrorDisplayMessage: (error: unknown, localFallback: string, catalogResolver?: IApiErrorCatalogResolver, formatter?: IApiErrorDisplayFormatter) => string;

/** Response body returned by JSON API calls. */
type IApiResponse<T = any> = T;
/** Shared transport options accepted by every API method. */
type IApiOptions = {
    apiUrl?: string;
    headers?: Record<string, string>;
    body?: any;
    params?: HttpParams | Record<string, string | number | boolean | readonly (string | number | boolean)[]>;
    skipBearer?: boolean;
    observe?: 'body' | 'response';
    responseType?: 'json' | 'blob' | 'arraybuffer' | 'text';
    signal?: AbortSignal;
    /** Total subscription deadline, including refresh and retry. Defaults to 60000 ms. */
    timeoutMs?: number;
};
/** Sends authenticated application requests through the shared SSO transport. */
declare class IApiService {
    private readonly http;
    private readonly csrf;
    private readonly config;
    private mergeHeaders;
    private enrichError;
    /** Cancel the transport subscription, including its refresh waiter, on deadline or signal. */
    private request;
    /** Sends a GET request and returns either the response body or full response. */
    get<T = any>(path: string, params: HttpParams | undefined, options?: IApiOptions & {
        responseType?: 'json';
        observe?: 'body';
    }): Observable<T>;
    get<T = any>(path: string, params: HttpParams | undefined, options: IApiOptions & {
        responseType?: 'json';
        observe: 'response';
    }): Observable<HttpResponse<T>>;
    get(path: string, params: HttpParams | undefined, options: IApiOptions & {
        responseType: 'blob';
        observe?: 'body';
    }): Observable<Blob>;
    get(path: string, params: HttpParams | undefined, options: IApiOptions & {
        responseType: 'blob';
        observe: 'response';
    }): Observable<HttpResponse<Blob>>;
    get(path: string, params: HttpParams | undefined, options: IApiOptions & {
        responseType: 'arraybuffer';
        observe?: 'body';
    }): Observable<ArrayBuffer>;
    get(path: string, params: HttpParams | undefined, options: IApiOptions & {
        responseType: 'arraybuffer';
        observe: 'response';
    }): Observable<HttpResponse<ArrayBuffer>>;
    get(path: string, params: HttpParams | undefined, options: IApiOptions & {
        responseType: 'text';
        observe?: 'body';
    }): Observable<string>;
    get(path: string, params: HttpParams | undefined, options: IApiOptions & {
        responseType: 'text';
        observe: 'response';
    }): Observable<HttpResponse<string>>;
    get<T = any>(path: string, params: HttpParams | undefined, options?: IApiOptions): Observable<T>;
    get<T = any>(path: string, params?: HttpParams, options?: IApiOptions): Observable<T>;
    /** Sends a POST request and returns either the response body or full response. */
    post<T = any>(path: string, body: any, options?: IApiOptions & {
        responseType?: 'json';
        observe?: 'body';
    }): Observable<T>;
    post<T = any>(path: string, body: any, options: IApiOptions & {
        responseType?: 'json';
        observe: 'response';
    }): Observable<HttpResponse<T>>;
    post(path: string, body: any, options: IApiOptions & {
        responseType: 'blob';
        observe?: 'body';
    }): Observable<Blob>;
    post(path: string, body: any, options: IApiOptions & {
        responseType: 'blob';
        observe: 'response';
    }): Observable<HttpResponse<Blob>>;
    post(path: string, body: any, options: IApiOptions & {
        responseType: 'arraybuffer';
        observe?: 'body';
    }): Observable<ArrayBuffer>;
    post(path: string, body: any, options: IApiOptions & {
        responseType: 'arraybuffer';
        observe: 'response';
    }): Observable<HttpResponse<ArrayBuffer>>;
    post(path: string, body: any, options: IApiOptions & {
        responseType: 'text';
        observe?: 'body';
    }): Observable<string>;
    post(path: string, body: any, options: IApiOptions & {
        responseType: 'text';
        observe: 'response';
    }): Observable<HttpResponse<string>>;
    post<T = any>(path: string, body: any, options?: IApiOptions): Observable<T>;
    post<T = any>(path: string, body?: any, options?: IApiOptions): Observable<T>;
    /** Sends a PUT request and returns either the response body or full response. */
    put<T = any>(path: string, body: any, options?: IApiOptions & {
        responseType?: 'json';
        observe?: 'body';
    }): Observable<T>;
    put<T = any>(path: string, body: any, options: IApiOptions & {
        responseType?: 'json';
        observe: 'response';
    }): Observable<HttpResponse<T>>;
    put(path: string, body: any, options: IApiOptions & {
        responseType: 'blob';
        observe?: 'body';
    }): Observable<Blob>;
    put(path: string, body: any, options: IApiOptions & {
        responseType: 'blob';
        observe: 'response';
    }): Observable<HttpResponse<Blob>>;
    put(path: string, body: any, options: IApiOptions & {
        responseType: 'arraybuffer';
        observe?: 'body';
    }): Observable<ArrayBuffer>;
    put(path: string, body: any, options: IApiOptions & {
        responseType: 'arraybuffer';
        observe: 'response';
    }): Observable<HttpResponse<ArrayBuffer>>;
    put(path: string, body: any, options: IApiOptions & {
        responseType: 'text';
        observe?: 'body';
    }): Observable<string>;
    put(path: string, body: any, options: IApiOptions & {
        responseType: 'text';
        observe: 'response';
    }): Observable<HttpResponse<string>>;
    put<T = any>(path: string, body: any, options?: IApiOptions): Observable<T>;
    put<T = any>(path: string, body?: any, options?: IApiOptions): Observable<T>;
    /** Sends a PATCH request and returns either the response body or full response. */
    patch<T = any>(path: string, body: any, options?: IApiOptions & {
        responseType?: 'json';
        observe?: 'body';
    }): Observable<T>;
    patch<T = any>(path: string, body: any, options: IApiOptions & {
        responseType?: 'json';
        observe: 'response';
    }): Observable<HttpResponse<T>>;
    patch(path: string, body: any, options: IApiOptions & {
        responseType: 'blob';
        observe?: 'body';
    }): Observable<Blob>;
    patch(path: string, body: any, options: IApiOptions & {
        responseType: 'blob';
        observe: 'response';
    }): Observable<HttpResponse<Blob>>;
    patch(path: string, body: any, options: IApiOptions & {
        responseType: 'arraybuffer';
        observe?: 'body';
    }): Observable<ArrayBuffer>;
    patch(path: string, body: any, options: IApiOptions & {
        responseType: 'arraybuffer';
        observe: 'response';
    }): Observable<HttpResponse<ArrayBuffer>>;
    patch(path: string, body: any, options: IApiOptions & {
        responseType: 'text';
        observe?: 'body';
    }): Observable<string>;
    patch(path: string, body: any, options: IApiOptions & {
        responseType: 'text';
        observe: 'response';
    }): Observable<HttpResponse<string>>;
    patch<T = any>(path: string, body: any, options?: IApiOptions): Observable<T>;
    patch<T = any>(path: string, body?: any, options?: IApiOptions): Observable<T>;
    /** Sends a DELETE request and returns either the response body or full response. */
    delete<T = any>(path: string, options?: IApiOptions & {
        responseType?: 'json';
        observe?: 'body';
    }): Observable<T>;
    delete<T = any>(path: string, options: IApiOptions & {
        responseType?: 'json';
        observe: 'response';
    }): Observable<HttpResponse<T>>;
    delete(path: string, options: IApiOptions & {
        responseType: 'blob';
        observe?: 'body';
    }): Observable<Blob>;
    delete(path: string, options: IApiOptions & {
        responseType: 'blob';
        observe: 'response';
    }): Observable<HttpResponse<Blob>>;
    delete(path: string, options: IApiOptions & {
        responseType: 'arraybuffer';
        observe?: 'body';
    }): Observable<ArrayBuffer>;
    delete(path: string, options: IApiOptions & {
        responseType: 'arraybuffer';
        observe: 'response';
    }): Observable<HttpResponse<ArrayBuffer>>;
    delete(path: string, options: IApiOptions & {
        responseType: 'text';
        observe?: 'body';
    }): Observable<string>;
    delete(path: string, options: IApiOptions & {
        responseType: 'text';
        observe: 'response';
    }): Observable<HttpResponse<string>>;
    delete<T = any>(path: string, options?: IApiOptions): Observable<T>;
    /** Uploads a file or existing form payload as multipart form data. */
    upload<T = any>(path: string, file: File | FormData, options?: IApiOptions & {
        responseType?: 'json';
        observe?: 'body';
    }): Observable<T>;
    upload<T = any>(path: string, file: File | FormData, options: IApiOptions & {
        responseType?: 'json';
        observe: 'response';
    }): Observable<HttpResponse<T>>;
    upload(path: string, file: File | FormData, options: IApiOptions & {
        responseType: 'blob';
        observe?: 'body';
    }): Observable<Blob>;
    upload(path: string, file: File | FormData, options: IApiOptions & {
        responseType: 'blob';
        observe: 'response';
    }): Observable<HttpResponse<Blob>>;
    upload(path: string, file: File | FormData, options: IApiOptions & {
        responseType: 'arraybuffer';
        observe?: 'body';
    }): Observable<ArrayBuffer>;
    upload(path: string, file: File | FormData, options: IApiOptions & {
        responseType: 'arraybuffer';
        observe: 'response';
    }): Observable<HttpResponse<ArrayBuffer>>;
    upload(path: string, file: File | FormData, options: IApiOptions & {
        responseType: 'text';
        observe?: 'body';
    }): Observable<string>;
    upload(path: string, file: File | FormData, options: IApiOptions & {
        responseType: 'text';
        observe: 'response';
    }): Observable<HttpResponse<string>>;
    upload<T = any>(path: string, file: File | FormData, options?: IApiOptions): Observable<T>;
    /** Downloads a binary response body. */
    getBlob(path: string, params?: HttpParams, options?: IApiOptions): Observable<Blob>;
    static ɵfac: i0.ɵɵFactoryDeclaration<IApiService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<IApiService>;
}

/**
 * Known API error codes surfaced by the platform services (mirrors the
 * iam-user-api error catalog — see `iam-user-api/src/common/errors/user-errors.ts`).
 *
 * Consumers branch on these to tailor UX (e.g. showing the "Access Unavailable"
 * page when the current user has no application mapping).
 */
declare const USER_APPLICATION_MAPPING_NOT_FOUND: "USER_APPLICATION_MAPPING_NOT_FOUND";
/** Union of error codes the @insight/ui consumers may need to branch on. */
type IKnownErrorCode = typeof USER_APPLICATION_MAPPING_NOT_FOUND;

/**
 * Token lifespan configuration (seconds). Mirrors the platform-wide AC used by
 * iam-web: Access Token 1h, Refresh Token 2h, Max SSO Session 15h. Consumer
 * apps should reuse the exact same values as iam-web for consistency, not
 * invent their own policy.
 */
type ITokenLifespan = {
    accessTokenSeconds: number;
    refreshTokenSeconds: number;
    ssoSessionMaxSeconds: number;
};
/**
 * Relative endpoint paths served by the configured identity host (`api.identity`).
 *
 * The library never assumes a specific identity provider's route layout. These
 * default to the platform contract (`/auth/csrf`, `/auth/login`, ...) shared by
 * iam-identity-api and the reference BFF (atlas-api); a consumer app can point
 * them at whatever routes its own backend exposes. Paths are relative to
 * `api.identity` - the host (including any mount prefix) comes from there.
 *
 * Only the auth-facade endpoints are configurable. MFA/password routes are used
 * by identity-owner apps only (e.g. iam-web) and stay fixed.
 */
type IAuthEndpoints = {
    impersonationEnd?: string;
    /** CSRF bootstrap: `GET {identity}{csrf}` returns `{ csrfToken }` and sets the CSRF cookie. */
    csrf?: string;
    /** Mode-2 username/password login: `POST {identity}{login}` (identity-owner apps only). */
    login?: string;
    /** Silent session refresh via the HttpOnly session cookie: `POST {identity}{refresh}`. */
    refresh?: string;
    /** Server-side session clear (CSRF-protected): `POST {identity}{logout}`. */
    logout?: string;
    /** Cross-app handoff: `POST {identity}{exchange}` carrying the `at=` token in `Authorization`. */
    exchange?: string;
};
/** Default relative endpoint paths for the configured identity host. */
declare function getDefaultIAuthEndpoints(): IAuthEndpoints;
/**
 * Configuration required by @insight/ui's shared auth package
 * (IApiService, ISessionService, ICsrfService, authGuard, authInterceptor).
 *
 * Consumer apps provide this via `provideIAuth(config)` in their
 * `app.config.ts` / bootstrap `ApplicationConfig`.
 */
type IAuthConfig = {
    impersonation?: {
        source: 'iam-user' | 'bff';
        informationText?: string;
    };
    /**
     * API base URLs grouped by backend service. `identity` is REQUIRED and must
     * point at this app's OWN auth backend (typically a same-origin BFF that
     * proxies iam-identity and owns the session cookie, e.g. an atlas-api
     * instance) - never at the shared identity provider. All session calls
     * (csrf, refresh, logout) go through it. No default is baked in.
     */
    api: {
        identity: string;
        [key: string]: string;
    };
    /**
     * REQUIRED. Full URL of this app's sign-in page - the app redirects here
     * when unauthenticated. For BFF-mode apps this is the app's own login route
     * (e.g. `{identity}/auth/login`); for identity-owner apps (iam-web) it is
     * their signin page. No default is baked in.
     */
    signinUrl: string;
    /**
     * This app's own SSO callback route, e.g. `/auth/callback` (default).
     * `authGuard`/`authInterceptor` always redirect through this route (never
     * through the page the user was originally trying to visit) so the
     * `#at=<token>` handoff has a dedicated place to be consumed and stripped
     * before the user is sent on to their original destination. See
     * `build-signin-redirect-url.ts` for why this matters (redirect-loop / HTTP
     * 431 prevention).
     */
    callbackPath?: string;
    /**
     * Trusted origins for post-callback/return redirects. Absolute URLs matching
     * any origin here are allowed; all others fall back to '/'. Wildcards are
     * supported (e.g. `https://*.paramount-land.com`). Relative paths (starting
     * with `/`) are always allowed regardless of this list.
     */
    allowedReturnOrigins: string[];
    tokenLifespan: ITokenLifespan;
    /** CSRF token max age in seconds (backend cookie maxAge minus a safety buffer). */
    csrfTokenMaxAgeSeconds: number;
    /**
     * Optional relative endpoint paths served by the configured identity host
     * (`api.identity`). Defaults match the platform / reference-BFF contract -
     * override when this app's backend exposes different routes.
     */
    endpoints?: IAuthEndpoints;
    /**
     * This app's registered application API key (iam-user-api `application.api_key`).
     * Attached as an `Api-Key` header on every request. Empty/undefined disables it.
     */
    apiKey?: string;
    /**
     * This app's application id (iam-user-api `application.id`). Used as the
     * default `applicationId` when loading the effective menus, so each app only
     * sees its own application's navigation. Empty/undefined keeps the legacy
     * all-applications behaviour.
     */
    appId?: string;
    /**
     * How the auth interceptor handles IAM session rejection:
     * - `'dialog'`: show the library session-expired dialog (default).
     * - `'redirect'`: legacy behaviour — full-page redirect to the signin page.
     * When `onUnauthorized` is provided it takes precedence and disables both.
     */
    unauthorizedHandling?: 'dialog' | 'redirect';
    /**
     * Optional consumer-owned handler invoked when IAM rejects the session,
     * including invalid impersonation and unauthorized End Impersonation.
     * Overrides `unauthorizedHandling` — neither the dialog nor the redirect
     * runs when this is provided.
     */
    onUnauthorized?: (error: unknown) => void;
    /**
     * Optional synchronous error-catalog lookup. Display helpers invoke it only
     * when the backend did not provide `message`, before legacy/local fallbacks.
     */
    errorCatalogResolver?: IApiErrorCatalogResolver;
    /** Optional application-owned backend error display formatter. */
    errorDisplayFormatter?: IApiErrorDisplayFormatter;
};
/**
 * Overrides accepted by `provideIAuth()`. Every field is optional and
 * merged on top of `getDefaultIAuthConfig()` — including individual
 * `api.*`, `tokenLifespan.*` and `endpoints.*` entries, so a consumer app can
 * override just `api.identity` (e.g. for staging/production) without having to
 * restate the rest of the config.
 *
 * Deliberately NOT an open/arbitrary shape (no index signature at this
 * level) — `IAuthConfig` is a narrow, well-defined auth contract, not
 * a general app environment object. The one exception is `api`, which is
 * intentionally open-ended (a named registry of backend base URLs) since
 * consumer apps may need to register additional service URLs beyond
 * `identity`.
 */
type IAuthConfigOverrides = Partial<Omit<IAuthConfig, 'api' | 'tokenLifespan'>> & {
    api?: Partial<IAuthConfig['api']>;
    tokenLifespan?: Partial<ITokenLifespan>;
};
/**
 * Default `IAuthConfig`. `api.identity` and `signinUrl` are left EMPTY
 * (no shared identity host is baked in) - a consumer app MUST supply its own
 * values via `provideIAuth({ ... })` and is validated fail-fast when it
 * forgets. All other fields default sensibly: `allowedReturnOrigins` to this
 * app's own origin, `endpoints` to the platform/BFF path contract, and lifespan /
 * csrf / api-key values from the library's shared auth defaults.
 */
declare function getDefaultIAuthConfig(): IAuthConfig;
/**
 * Injection token carrying the consumer app's `IAuthConfig`. Provided via
 * `provideIAuth()`. Falls back to `getDefaultIAuthConfig()` (empty
 * `api.identity`/`signinUrl`) so services still resolve when the provider is
 * omitted - any auth call then throws a descriptive "identity host not
 * configured" error instead of silently hitting a default host.
 */
declare const I_AUTH_CONFIG: InjectionToken<IAuthConfig>;
/**
 * The configured identity host (`api.identity`) or a descriptive error. Used by
 * auth services before building a request URL so a missing per-app host fails
 * loudly instead of producing a relative/undefined URL.
 */
declare function requireIdentityHost(config: IAuthConfig): string;
/**
 * Relative path of an identity endpoint for the current config. Falls back to
 * `getDefaultIAuthEndpoints()` when the consumer did not override it.
 */
declare function getAuthEndpointPath(config: IAuthConfig, key: keyof IAuthEndpoints): string;
/**
 * Absolute URL of an identity endpoint: `{api.identity}{path}`. Throws a
 * descriptive error when the identity host is not configured.
 */
declare function getAuthEndpointUrl(config: IAuthConfig, key: keyof IAuthEndpoints): string;
/**
 * Validate a resolved auth config at bootstrap. Throws a descriptive error when
 * the mandatory per-app values (`api.identity`, `signinUrl`) are missing so a
 * misconfigured consumer fails fast instead of silently calling an undefined
 * host.
 */
declare function validateIAuthConfig(config: IAuthConfig): void;

type ISanitizedReturnUrl = {
    returnUrl: string;
    isExternal: boolean;
};
/**
 * Validate and sanitize a `returnUrl` for post-login / post-callback redirect.
 * Ported from iam-web's `signin.ts::sanitizeReturnUrl()` — behavior is kept
 * identical so consumer apps and iam-web enforce the exact same open-redirect
 * protection:
 *
 * - Relative paths (starting with `/`) are always allowed.
 * - Protocol-relative URLs (`//`) are rejected — always fall back to `/`.
 * - Absolute URLs are checked against `allowedReturnOrigins` (wildcard
 *   supported, e.g. `https://*.paramount-land.com`).
 * - Anything else (invalid URL, untrusted origin, unknown scheme) falls back to `/`.
 *
 * `isExternal: true` means the caller must do a full `window.location.href`
 * navigation, not an in-app router navigation.
 */
declare function sanitizeReturnUrl(url: string | null | undefined, allowedReturnOrigins: string[]): ISanitizedReturnUrl;

/**
 * Build the full external URL to the app's configured sign-in page
 * (`config.signinUrl` - its own BFF login or iam-web signin) for a cross-domain
 * SSO redirect, routing the eventual handoff through THIS APP'S OWN callback
 * route (`config.callbackPath`, default `/auth/callback`) — never through the
 * page the user originally tried to visit.
 *
 * This is deliberate and fixes a real redirect loop: if the guard/interceptor
 * used `window.location.href` (the current page) as the returnUrl directly,
 * the sign-in page's handoff would append `#at=<token>` to THAT SAME page. Since that
 * page still doesn't have a stored session yet at the moment it re-renders,
 * the guard would fire again, capture `window.location.href` again — which
 * NOW ALREADY CONTAINS the previous `#at=` fragment — and redirect back to
 * back to the sign-in page with an ever-growing `returnUrl`, eventually overflowing header
 * size limits (HTTP 431).
 *
 * Routing through a dedicated callback route breaks the loop: the callback
 * page (`IAuthCallback`) consumes and strips the token BEFORE navigating
 * (via the in-app router, not a full reload) to `targetPath` — so the guard
 * only ever sees a clean, token-free URL on its next check.
 */
declare function buildExternalSigninUrl(config: IAuthConfig, targetPath: string): string;

/**
 * Registers the @insight/ui shared auth package (`IApiService`,
 * `ISessionService`, `ICsrfService`, `authGuard`) for a consumer app.
 *
 * `api.identity` and `signinUrl` are MANDATORY and app-specific: they must
 * point at THIS app's own auth backend. In the BFF-per-app model the app's
 * session cookie stays first-party on its own origin (SameSite-safe), so the
 * library no longer ships a default pointing at any shared identity provider.
 * A config that omits them throws at bootstrap (fail-fast). Every other field
 * is optional and can be overridden individually, down to a single nested
 * `api.*`, `tokenLifespan.*` or `endpoints.*` entry.
 *
 * Consumers must still register `authInterceptor` themselves via
 * `provideHttpClient(withInterceptors([authInterceptor]))` in their own
 * `app.config.ts`.
 *
 * Usage - point at your own auth host/BFF:
 * ```ts
 * provideIAuth({
 *   // this app's own backend: a same-origin BFF (e.g. atlas-api) or identity-api
 *   api: { identity: 'https://<your-app>.example.com/api' },
 *   // this app's own login entry (BFF login route or the app's signin page)
 *   signinUrl: 'https://<your-app>.example.com/api/auth/login',
 * });
 * ```
 */
declare function provideIAuth(overrides?: IAuthConfigOverrides): EnvironmentProviders;

/**
 * Extract the access token appended by the sign-in host after a successful
 * external SSO redirect. Reads the URL HASH FRAGMENT (`#at=<token>`) -
 * deliberately NOT a query parameter - so the token is never sent to the
 * server and never appears in access/gateway logs (fragments are browser-only
 * and are unconditionally stripped from the `Referer` header).
 */
declare function extractAccessTokenFromHash(): string | null;
/**
 * Reusable SSO callback route component for @insight/ui consumer apps.
 * Register it at whatever route path is used as the `returnUrl` when
 * redirecting to the configured signinUrl, e.g.
 * `{ path: 'auth/callback', component: IAuthCallback }`.
 *
 * Flow:
 *  1. Extract the `at` token from the URL hash fragment.
 *  2. Store it via `ISessionService` (in-memory only).
 *  3. Clear the fragment from the URL immediately (never leave the token
 *     sitting in browser history).
 *  4. Validate & redirect to the original in-app `returnUrl` (query param
 *     `returnUrl`, defaulting to `/`), using the same `sanitizeReturnUrl`
 *     rules as the sign-in page.
 */
declare class IAuthCallback implements OnInit {
    private readonly session;
    private readonly config;
    private readonly router;
    ngOnInit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IAuthCallback, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IAuthCallback, "i-auth-callback", never, {}, {}, never, never, true, never>;
}

/**
 * Unified login response. When MFA is required, only `mfa*` fields are set and
 * `accessToken` is absent. Once MFA is verified, `accessToken`/`expiresIn`/
 * `user` are populated and `mfaRequired` is false/absent.
 */
type ILoginResponse = {
    accessToken?: string;
    refreshToken?: string;
    expiresIn?: number;
    user?: IAuthUser;
    mfaRequired?: boolean;
    mfaStep?: 'CHALLENGE' | 'ENROLL';
    mfaSessionId?: string;
    qrCodeUri?: string;
    secret?: string;
    passwordExpired?: boolean;
    changePasswordToken?: string;
    requiresV2Challenge?: boolean;
};
type IMfaChallengeResponse = {
    accessToken: string;
    refreshToken?: string;
    expiresIn: number;
    user: IAuthUser;
};
type IRefreshResponse = {
    accessToken: string;
    refreshToken?: string;
    expiresIn: number;
};
/** User claims decoded from the access token / returned by the backend. */
type IAuthUser = {
    sub: string;
    email: string;
    name: string;
    roles: string[];
    userType: 'internal' | 'external';
};
type IForgotPasswordResponse = {
    message: string;
    token?: string;
    link?: string;
};
type IValidateResetTokenResponse = {
    valid: boolean;
    reason?: 'invalid' | 'expired' | 'used';
    email?: string;
};
type IResetPasswordResponse = {
    success: boolean;
    message: string;
    reason?: 'invalid' | 'expired' | 'used' | 'history';
};
/**
 * Auth facade against the configured identity host (`api.identity`) - typically
 * a Mode-2 proxy (Keycloak is never exposed to the frontend) or an app's own
 * BFF. Endpoint paths are relative and come from `config.endpoints` (defaults
 * match the platform/BFF contract). MFA/password methods are identity-owner
 * routes and stay fixed.
 *
 * @overridable - consumers may provide `{ provide: IAuthService, useClass: ... }`.
 */
declare class IAuthService {
    private readonly api;
    private readonly config;
    constructor();
    private get identityUrl();
    /**
     * Log in against the identity host. Failed-login lockout is enforced by the
     * server only: a locked account answers 423 with `retryAfter` (seconds) in
     * the body, which is passed through unchanged.
     */
    login(username: string, password: string, recaptchaToken?: string, isChallengeResponse?: boolean): Observable<ILoginResponse>;
    /** Silently refresh the access token via the HttpOnly session cookie. */
    refresh(): Observable<IRefreshResponse>;
    /** Clear the server-side session and expire the HttpOnly session cookie. */
    logout(refreshToken?: string): Observable<void>;
    /** Exchange a short-lived `at=` auth token for a full session (cross-app handoff). */
    exchangeAuthToken(authToken: string): Observable<ILoginResponse>;
    /** Verify the MFA TOTP code during a login challenge. */
    verifyMfaChallenge(mfaSessionId: string, totpCode: string): Observable<IMfaChallengeResponse>;
    /** Verify the TOTP code during first-time MFA enrollment (forced at login). */
    verifyMfaEnroll(mfaSessionId: string, totpCode: string): Observable<IMfaChallengeResponse>;
    /** Self-service MFA — check enrollment status (`GET /profile/mfa`). */
    selfServiceGetStatus(): Observable<{
        enrolled: boolean;
        createdAt?: string;
        lastUsedAt?: string;
    }>;
    /** Self-service MFA — initiate enrollment to get the QR & session id (`POST /profile/mfa/enroll`). */
    selfServiceEnrollInitiate(): Observable<{
        qrCodeUri: string;
        secret: string;
        enrollmentSessionId: string;
    }>;
    /** Self-service MFA — verify OTP and complete enrollment (`POST /profile/mfa/enroll/verify`). */
    selfServiceEnrollVerify(enrollmentSessionId: string, totpCode: string): Observable<void>;
    /** Self-service reset (un-enroll) MFA for the current user — requires password (`DELETE /profile/mfa`). */
    selfServiceResetMfa(userSub: string, password: string): Observable<void>;
    /**
     * Change password when it has expired (forced change flow). Uses a short-lived
     * `changePasswordToken` (10 min, scope `change_password_only`) as the Bearer
     * header. Backend returns a full accessToken on success so the user continues
     * seamlessly without re-login.
     */
    changePassword(changePasswordToken: string, newPassword: string, confirmPassword: string): Observable<{
        success: boolean;
        accessToken?: string;
        refreshToken?: string;
        expiresIn?: number;
    }>;
    /** Request a password-reset link via email or WhatsApp (`POST /auth/forgot-password`). */
    forgotPassword(identifier: string, mode: 'email' | 'whatsapp'): Observable<IForgotPasswordResponse>;
    /** Validate a reset token before showing the reset form (`GET /auth/reset-password/validate`). */
    validateResetToken(token: string): Observable<IValidateResetTokenResponse>;
    /** Submit a new password using the reset token (`POST /auth/reset-password`). */
    resetPassword(token: string, newPassword: string, confirmPassword: string): Observable<IResetPasswordResponse>;
    static ɵfac: i0.ɵɵFactoryDeclaration<IAuthService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<IAuthService>;
}

/**
 * CSRF token management - cookie-to-header pattern for @insight/ui consumer apps.
 *
 *   1. FE calls GET {api.identity}{csrf endpoint} (default `/auth/csrf`).
 *   2. Backend returns `{ csrfToken }` in the JSON body AND sets a `csrf_token` cookie.
 *   3. FE stores the token in memory (JS cannot read cross-origin cookies).
 *   4. FE sends the token back as `X-CSRF-Token` header on mutating requests.
 *   5. Backend validates: header value === cookie value.
 *
 * Token expiration mirrors the backend cookie maxAge (minus a safety buffer,
 * configured via `csrfTokenMaxAgeSeconds`) so the FE transparently re-fetches
 * before the server-side cookie actually expires.
 */
declare class ICsrfService {
    private readonly http;
    private readonly config;
    /** In-memory CSRF token — retrieved from the backend response body, never from document.cookie directly. */
    private token;
    private tokenFetchedAt;
    /**
     * Return the in-memory CSRF token, or `null` if never fetched or expired
     * (expiry triggers callers to re-invoke `ensureToken()`).
     */
    getToken(): string | null;
    /** Whether the in-memory token has exceeded its TTL (`csrfTokenMaxAgeSeconds`). */
    isTokenExpired(): boolean;
    /**
     * Fetch a fresh CSRF token from the configured identity host and store it in
     * memory. On failure the error is propagated (callers that want best-effort
     * behavior can catch it) - a failed fetch must not be silently swallowed,
     * e.g. so the `retryOnCsrfError` pattern can re-trigger the fetch.
     */
    ensureToken(): Observable<void>;
    static ɵfac: i0.ɵɵFactoryDeclaration<ICsrfService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<ICsrfService>;
}

/**
 * Maps the backend current-user DTO to `@insight/ui`'s sidebar `IUser` shape
 * (`employeeCode` / `fullName` / `userImagePath`), falling back to `username`.
 * `userImagePath` is `''` when no photo exists — the sidebar renders it with
 * `i-avatar`, which falls back to a user icon when the image is empty/errors.
 */
declare function mapToSidebarUser(user: ICurrentUserDto): IUser;
/** Maps a backend effective-menu node onto the UI-facing `IMenu` (modern shape). */
declare function toIMenu(node: IMenuNodeDto): IMenu;
/** Maps an array of backend effective-menu nodes onto `IMenu[]`. */
declare function toIMenus(nodes: IMenuNodeDto[]): IMenu[];
/** Maps a backend favorite item onto the UI-facing `IMenu` (modern shape). */
declare function toIMenuFavorite(item: IFavoriteMenuItemDto): IMenu;
/**
 * Recursively collects the `menuCode` of every navigable leaf item across a
 * menu tree (deduplicated, order preserved). Structural group/module nodes are
 * excluded so a container code never counts as a grant - matching the flat
 * granted-code list the menu shorthand carried by `iHasMn`.
 */
declare function collectMenuCodes(menus: IMenu[]): string[];
/** Normalizes a route path for comparison (strips surrounding slashes). */
declare function normalizeRoutePath(route: string): string;
/**
 * Recursively collects the `route` of every navigable leaf item across a menu
 * tree (deduplicated, order preserved). The union of these routes is the set
 * of pages the current user is granted to open.
 */
declare function collectLeafRoutes(menus: IMenu[]): string[];
/** True when any granted leaf menu route equals `path` (slash-normalized). */
declare function hasAnyRoute(menus: IMenu[], path: string): boolean;
/**
 * Menu-mode permission check: returns true if the user's loaded menus contain
 * ANY of the given menu codes. An empty set of menus (not yet loaded) always
 * returns `false` — gated UI renders only once the store has data.
 */
declare function hasAnyMenuCode(menus: IMenu[], code: string | string[]): boolean;
/** First navigable leaf route in a menu tree — a sensible post-login default landing. */
declare function findFirstLeafRoute(menus: IMenu[]): string | null;
/** Finds a menu node's display name by id (recursive), or null. */
declare function findMenuNameById(menus: IMenu[], menuId: string | number): string | null;
/** Derives company access from the effective authorization entries. */
declare function collectAuthorizationScope(items: readonly IEffectiveAuthorizationDto[]): {
    companies: IEffectiveAuthorizationDto['companies'];
    companyCodes: string[];
    menuCompanies: Record<string, string[]>;
};

/**
 * Current-user navigation & favorites service — calls iam-user-api's
 * application-scoped `/me/applications/:applicationId/*` endpoints. These endpoints return
 * a `{ meta, data }` envelope; this service unwraps `.data` so callers keep
 * the app-wide body-as-data convention.
 *
 * Base URL: `{api.user}` from the resolved auth config (defaults to the
 * shared auth defaults). Consumer apps override via
 * `provideIAuth({ api: { user: '...' } })`.
 */
declare class IUserMenuService {
    private readonly api;
    private readonly config;
    private get baseUrl();
    private resolveApplicationId;
    private applicationPath;
    private missingApplicationId;
    /** GET `{api.user}/me/applications/:applicationId/menus` - effective navigation tree. */
    getEffectiveMenus<T = IMenuNodeDto[]>(applicationId?: string): Observable<T>;
    /** GET `{api.user}/me/applications/:applicationId/menus/favorites` - effective favorites. */
    getFavorites<T = IFavoriteMenuItemDto[]>(applicationId?: string): Observable<T>;
    /**
     * GET `{api.user}/me/applications/:applicationId/authorizations` - the complete set of
     * effective authorizations (menu items + functions) for the current user,
     * already reduced to `allowed` entries by the backend. Output type overridable
     * via `T`.
     *
     * The backend REQUIRES `applicationId`, so it falls back to `config.appId`
     * and fails loudly when neither is configured (fail-closed: the caller's
     * permission list simply stays empty).
     */
    getAuthorizations<T = IEffectiveAuthorizationDto[]>(applicationId?: string): Observable<T>;
    /** PUT `{api.user}/me/menus/{menuId}/favorite` — pin an effective menu item (204 No Content). */
    addFavorite(menuId: string | number): Observable<void>;
    /** DELETE `{api.user}/me/menus/{menuId}/favorite` — unpin a menu item (204 No Content). */
    removeFavorite(menuId: string | number): Observable<void>;
    /**
     * PUT `{api.user}/me/menus/favorites` — atomically replace the complete
     * favorite collection after a drag-drop. `displayOrder` values form the
     * complete sequence 1..n. Returns 204 No Content.
     */
    reorderFavorites(menuIds: (string | number)[]): Observable<void>;
    static ɵfac: i0.ɵɵFactoryDeclaration<IUserMenuService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<IUserMenuService>;
}

/**
 * Current-user profile service — calls iam-user-api's `GET {api.user}/users/user`
 * endpoint (`CurrentUserDto`). The sidebar-shaped mapping (`IUser`) lives in
 * `user.mapper.ts` (`mapToSidebarUser`).
 *
 * Base URL: `{api.user}` from the resolved auth config (defaults to the
 * shared auth defaults). Output type overridable via the generic — the
 * library default is the raw `ICurrentUserDto` DTO.
 */
declare class ICurrentUserService {
    private readonly api;
    private readonly config;
    private get baseUrl();
    /** GET `{api.user}/users/user` — raw current-user DTO. Override `T` to use your own response type. */
    getCurrentUser<T = ICurrentUserDto>(): Observable<T>;
    static ɵfac: i0.ɵɵFactoryDeclaration<ICurrentUserService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<ICurrentUserService>;
}

/**
 * In-memory store for the current user's sidebar data — user profile, effective
 * navigation menus, favorites — and permission checks.
 *
 * Everything lives in memory (signals); NOTHING is persisted to Web Storage.
 * On a cold start (page load) consumers call `load()` to re-fetch user, menus,
 * favorites and effective authorizations; the store then re-emits so gated UI
 * (`iHasMn` / `iNotHasMn`) re-renders reactively once data is available
 * (async-aware).
 */
/** Load branch keys for the cold-start sidebar data load. */
type IUserMenuLoadSource = 'user' | 'menus' | 'favorites' | 'authorizations';
/** Per-branch normalized errors from the last `load()` — mirrors the service API error contract. */
type IUserMenuLoadErrors = Record<IUserMenuLoadSource, INormalizedApiError | null>;
declare class IUserMenuStore {
    private readonly currentUserService;
    private readonly menuService;
    private readonly session;
    private readonly config;
    /** Identity (`sub`) whose data is currently cached — invalidated on user switch. */
    private loadedUserSub;
    private loadedApplicationId;
    private generation;
    private authorizationRequest;
    /** Sidebar-shaped current user (`IUser`) — `null` until loaded. */
    readonly currentUser: i0.WritableSignal<IUser | null>;
    /** Raw current-user DTO as returned by the backend — `null` until loaded. */
    readonly rawCurrentUser: i0.WritableSignal<ICurrentUserDto | null>;
    /** Effective navigation tree (`IMenu` modern shape). */
    readonly menus: i0.WritableSignal<IMenu[]>;
    /** Favorite menus (`IMenu` modern shape). */
    readonly favorites: i0.WritableSignal<IMenu[]>;
    /** Roles decoded from the access token (for `source: 'role'` permission checks). */
    readonly roles: i0.WritableSignal<string[]>;
    /** True while the authorization branch is being refreshed. */
    readonly authorizationsLoading: i0.WritableSignal<boolean>;
    /** Raw effective authorization entries returned by iam-user-api. */
    readonly authorizations: i0.WritableSignal<IEffectiveAuthorizationDto[]>;
    private readonly authorizationScope;
    readonly companies: i0.Signal<_insight_ui.IMenuCompanyDto[]>;
    readonly companyCodes: i0.Signal<string[]>;
    readonly menuCompanies: i0.Signal<Record<string, string[]>>;
    /** Deduplicated item/function codes from effective authorizations. */
    readonly menuCodes: i0.Signal<string[]>;
    /** Immutable authorization snapshot used by permission predicates. */
    readonly authorizationSource: i0.Signal<IAuthorizationSource>;
    /** True while the cold-start `load()` is in flight. */
    readonly initializing: i0.WritableSignal<boolean>;
    /** True after the most recent load has settled, including partial failures. */
    readonly initialized: i0.WritableSignal<boolean>;
    /** First error encountered during `load()`, if any (e.g. `menus: ...`). */
    readonly loadError: i0.WritableSignal<string | null>;
    /** Normalized per-branch errors from the last `load()` — mirrors the service API error contract. */
    readonly loadErrors: i0.WritableSignal<IUserMenuLoadErrors>;
    readonly currentUser$: Observable<IUser | null>;
    readonly menus$: Observable<IMenu[]>;
    readonly favorites$: Observable<IMenu[]>;
    readonly roles$: Observable<string[]>;
    readonly authorizations$: Observable<IEffectiveAuthorizationDto[]>;
    readonly companies$: Observable<_insight_ui.IMenuCompanyDto[]>;
    readonly companyCodes$: Observable<string[]>;
    readonly menuCompanies$: Observable<Record<string, string[]>>;
    readonly menuCodes$: Observable<string[]>;
    readonly authorizationSource$: Observable<IAuthorizationSource>;
    readonly initializing$: Observable<boolean>;
    readonly initialized$: Observable<boolean>;
    /**
     * Post-login default landing (when no return URL is present).
     * Order: (1) first navigable favorite route, (2) first navigable menu route.
     */
    get defaultRoute(): string | null;
    /** Finds a menu node's display name by id (recursive), or null. */
    findMenuName(menuId: string | number): string | null;
    /**
     * Cold-start: fetch user + menus + favorites + authorizations concurrently. A
     * failure in one branch does not block the others; `initializing` clears once
     * all settle.
     *
     * Returns an observable that completes when the load settles, so callers can
     * await it (e.g. to navigate to `defaultRoute` after login). The load starts
     * immediately even if the caller ignores the returned observable — a shared
     * source is kept alive by an internal subscribe (fire-and-forget compatible).
     */
    load(applicationId?: string): Observable<void>;
    /**
     * Clears every cached user/menu/favorite value and error state, and forgets
     * the identity they belonged to. Call on logout / session clear so no stale
     * data survives into the next login.
     */
    reset(): void;
    /** Refresh roles from the current access token (call after login / token change). */
    syncRoles(): void;
    /** Checks whether the navigation tree contains any matching leaf menu. */
    hasNavigableMenu(code: string | string[]): boolean;
    /** Checks effective item/function authorization codes (ANY match). */
    hasMenuCode(code: string | string[]): boolean;
    /**
     * Route-membership check: can the user open `path`? True when any granted
     * leaf menu route equals it (slash-normalized).
     */
    hasRoute(path: string): boolean;
    /** Role-mode permission check against the in-memory roles (from the access token's `realm_access.roles`). ANY match. */
    hasRole(code: string | string[]): boolean;
    /**
     * Pin (`isFavorite: true`) or unpin a menu item. Flips the star icon in the
     * `menus` tree immediately (optimistic), calls the backend, then re-fetches
     * favorites so the server remains the source of truth for the favorites
     * section. The menu-star change is reverted on error.
     */
    toggleFavorite(menuId: string | number, isFavorite: boolean): Observable<void>;
    /**
     * Persists the new favorite order after a drag-drop. Reorders the in-memory
     * `favorites` signal locally (optimistic) and calls the backend — no GET
     * refetch after the write. The local change is reverted on error.
     */
    reorderFavorites(menuIds: (string | number)[]): Observable<void>;
    /** Re-fetches the favorites from the backend (manual refresh). */
    reloadFavorites(): Observable<void>;
    /**
     * Loads the effective navigation tree into `menus` — for one application
     * (`applicationId`) or the configured application when omitted. Returns the
     * mapped `IMenu[]`.
     */
    loadMenus(applicationId?: string): Observable<IMenu[]>;
    /** Loads favorites into `favorites` — optionally for a single application. Returns the mapped `IMenu[]`. */
    loadFavorites(applicationId?: string): Observable<IMenu[]>;
    /** Loads effective item/function authorizations and their company scope. */
    loadAuthorizations(applicationId?: string): Observable<IEffectiveAuthorizationDto[]>;
    private applyAuthorizations;
    /** Returns a new menu tree with the matching node's `isFavorite` flipped (star icon). */
    private applyMenuFavorite;
    private applyFavoriteReorder;
    private loadUserInternal;
    private loadMenusInternal;
    private loadFavoritesInternal;
    private loadAuthorizationsInternal;
    private clearData;
    private clearAuthorizationData;
    private recordError;
    static ɵfac: i0.ɵɵFactoryDeclaration<IUserMenuStore, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<IUserMenuStore>;
}

/** Local keys mapped to menu codes (ANY match) or explicit boolean UI overrides. */
type IPermissionMap = Readonly<Record<string, boolean | string | readonly string[]>>;
type IPermissionMapConfig = IPermissionMap | (() => Promise<IPermissionMap>);
type IPermissionMapState = {
    status: 'loading' | 'error';
    mapping: null;
} | {
    status: 'ready';
    mapping: IPermissionMap;
};
/** Validate untrusted JSON and take an immutable snapshot of its own entries. */
declare function validatePermissionMap(value: unknown): IPermissionMap;
/** Scoped to the injector that owns the remote's route collection. Never root-provided. */
declare class IPermissionMapStore {
    private readonly config;
    private readonly current;
    readonly state: i0.Signal<{
        status: "loading" | "error";
        mapping: null;
    } | {
        status: "ready";
        mapping: IPermissionMap;
    }>;
    readonly state$: rxjs.Observable<IPermissionMapState>;
    constructor();
    private apply;
    static ɵfac: i0.ɵɵFactoryDeclaration<IPermissionMapStore, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<IPermissionMapStore>;
}
/** Provide on a remote route root (or standalone root), never on the shared host root. */
declare function provideMenuPermissionMapping(config: IPermissionMapConfig): Provider[];

/** Flexible permission check against the current authorization snapshot. */
type IPermissionPredicate = (source: IAuthorizationSource) => boolean;
/** Menu-code shorthand or a compound authorization predicate. */
type IPermissionInput = string | readonly string[] | IPermissionPredicate;
/** Evaluates permission input without exposing mutable store state. */
declare function evaluatePermission(value: IPermissionInput | null, source: IAuthorizationSource, mapping?: IPermissionMap): boolean;
/** Shared reactive implementation for the positive and inverse permission directives. */
declare abstract class IMenuGateDirective implements OnInit, OnDestroy {
    protected abstract readonly invert: boolean;
    protected readonly store: IUserMenuStore;
    private readonly permissionMap;
    private readonly templateRef;
    private readonly viewContainer;
    protected readonly value$: BehaviorSubject<IPermissionInput | null>;
    private viewCreated;
    private subscription?;
    ngOnInit(): void;
    ngOnDestroy(): void;
    private renderView;
    static ɵfac: i0.ɵɵFactoryDeclaration<IMenuGateDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<IMenuGateDirective, never, never, {}, {}, never, never, true, never>;
}
/** Renders the template when a menu shorthand or authorization predicate allows it. */
declare class IHasMnDirective extends IMenuGateDirective {
    protected readonly invert = false;
    set iHasMn(value: IPermissionInput);
    static ɵfac: i0.ɵɵFactoryDeclaration<IHasMnDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<IHasMnDirective, "[iHasMn]", never, { "iHasMn": { "alias": "iHasMn"; "required": false; }; }, {}, never, never, true, never>;
}

/** Renders the template when a menu shorthand or authorization predicate denies it. */
declare class INotHasMnDirective extends IMenuGateDirective {
    protected readonly invert = true;
    set iNotHasMn(value: IPermissionInput);
    static ɵfac: i0.ɵɵFactoryDeclaration<INotHasMnDirective, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<INotHasMnDirective, "[iNotHasMn]", never, { "iNotHasMn": { "alias": "iNotHasMn"; "required": false; }; }, {}, never, never, true, never>;
}

/**
 * Cross-domain auth guard for @insight/ui consumer apps.
 *
 * Unlike an identity-owner app's internal Router-based guard, this performs a
 * FULL PAGE redirect to the configured signinUrl when unauthenticated, since
 * the consumer app and its auth/BFF host are separate applications/domains -
 * not routes within the same Angular router. The redirect is routed through
 * this app's OWN callback route (not the page the user was trying to visit) -
 * see `buildExternalSigninUrl()` for why that's required to avoid a redirect
 * loop.
 */
declare const authGuard: CanActivateFn;

/** Route that renders the "account lacks the required access/role" (403) page. */
declare const UNAUTHORIZED_ACCESS_PATH = "/unauthorized-access";
/** Sources a route access requirement can be checked against. */
type IAccessCheckSource = 'menuCode' | 'role';
/**
 * Route access requirement — deny navigation unless the current user holds it.
 * `value` is a single code or a list of codes (ANY match).
 * - `menuCode` checks effective item/function authorizations.
 * - `role` checks access-token roles.
 */
type IAccessCheck = {
    source: IAccessCheckSource;
    value: string | string[];
};
/**
 * Route guard factory that denies navigation to users who lack a required
 * menu code/role, redirecting them to {@link UNAUTHORIZED_ACCESS_PATH}.
 *
 * Compose AFTER `authGuard` in the `canActivate` array — this guard only
 * handles the authenticated-but-not-allowed branch and returns `true` while the
 * session is still restoring (or no valid session exists) so `authGuard` /
 * the session-expired overlay own sign-in redirects:
 *
 * ```ts
 * const routes = [{
 *   path: 'admin',
 *   canActivate: [authGuard, requireAccess({ source: 'menuCode', value: 'admin-iam' })],
 *   ...
 * }];
 * ```
 */
declare function requireAccess(check: IAccessCheck): CanActivateFn;

/** Resolves the menu code that protects a router navigation. */
type IRouteMenuCodeResolver = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => string | null | undefined;
/** Controls access when a route has no resolved menu code. */
type IMissingMenuCodePolicy = 'allow' | 'deny';
/** Options for menu-code route authorization. */
type IRouteAccessOptions = {
    resolveMenuCode?: IRouteMenuCodeResolver;
    missingMenuCode?: IMissingMenuCodePolicy;
};
/** Authorizes a route by its resolved menu code instead of comparing backend routes. */
declare function requireRouteAccess(options?: IRouteAccessOptions): CanActivateFn;

/** Library-owned outlet boundary for declarative route permission checks. */
declare class IHasMnRoute {
    private readonly route;
    private readonly store;
    private readonly permissionMap;
    private readonly session;
    private readonly shell;
    private readonly destroyRef;
    readonly permission: IPermissionInput;
    readonly ready: i0.Signal<boolean>;
    readonly allowed: i0.Signal<boolean>;
    readonly loadFailed: i0.Signal<boolean>;
    constructor();
    retry(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IHasMnRoute, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IHasMnRoute, "i-has-mn-route", never, {}, {}, never, never, true, never>;
}
/** Preserves route recognition and resolvers while gating component activation. */
declare function hasMn(value: IPermissionInput, route: IRoute): IRoute;
declare function hasMn(value: IPermissionInput, route: Route): Route;

type IImpersonationActor = {
    sub: string;
};
type IEndImpersonationResult = {
    redirectTo?: string;
};
type IImpersonationStatus = {
    mode: 'NONE' | 'HAS_ACTIVE_GRANT' | 'IMPERSONATING';
    grantId?: string | null;
    actorName?: string | null;
    subjectName?: string | null;
    occupation?: string | null;
    endDate?: string | null;
    endAt?: string | null;
};
declare const IMPERSONATION_INFORMATION: string;
declare const IMPERSONATION_CONFIRMATION: string;
declare const COUNTDOWN_THRESHOLD_MS: number;
declare const MAX_TIMER_DELAY_MS = 2147483647;
/** Decodes display claims only; backend authorization remains authoritative. */
declare function readImpersonationClaims(token: string | null | undefined): Record<string, unknown>;
declare function readImpersonationActor(token: string | null | undefined): IImpersonationActor | null;
declare function impersonationContextKey(token: string | null | undefined): string;
declare function actorDisplayNameFromToken(token: string | null | undefined): string;
declare function normalizeImpersonationStatus(value: unknown, source: 'iam-user' | 'bff'): IImpersonationStatus;
declare function resolveGrantEnd(endAt?: string | null, endDate?: string | null): number | null;
declare function grantEndLabel(status: IImpersonationStatus | null): string;
declare function formatCountdown(remainingMs: number): string;
declare function resolveImpersonationRedirect(result: IEndImpersonationResult | null | undefined, identity: string, signinUrl: string): string;
declare function isImpersonationCsrfError(error: unknown): boolean;

declare const I_IMPERSONATION_ERROR_RESOLVER: InjectionToken<(error: unknown, fallback: string) => string>;
declare class IHImpersonationBanner {
    private readonly resolveError;
    private readonly state;
    private readonly session;
    private readonly store;
    private readonly config;
    private readonly confirm;
    private readonly alerts;
    private readonly destroyRef;
    protected readonly ending: i0.WritableSignal<boolean>;
    private readonly infoOpen;
    protected readonly confirming: i0.WritableSignal<boolean>;
    protected readonly errorMessage: i0.WritableSignal<string>;
    protected readonly countdown: i0.WritableSignal<string | null>;
    protected readonly visible: i0.Signal<boolean>;
    protected readonly actorName: i0.Signal<string>;
    protected readonly subjectName: i0.Signal<string>;
    protected readonly occupation: i0.Signal<string | null>;
    protected readonly endDateLabel: i0.Signal<string>;
    constructor();
    protected redirect(result: IEndImpersonationResult): void;
    protected onShowInfo(): void;
    protected onEndSession(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<IHImpersonationBanner, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<IHImpersonationBanner, "ih-impersonation-banner", never, {}, {}, never, never, true, never>;
}

type ISessionExpiredReason = 'TOKEN_EXPIRED' | 'SESSION_REVOKED' | 'SESSION_REPLACED';
/** Supports normalized Problem Details errors and raw legacy HTTP error bodies. */
declare const extractProblemDetailsErrorCode: (error: unknown) => string | undefined;
/** Maps current backend and legacy error codes to the session-expired UI states. */
declare const toSessionExpiredReason: (errorCode: string | undefined) => ISessionExpiredReason | undefined;
/**
 * Classifies IAM session rejection (HTTP 401/498 or a recognized session code).
 * Transport, cancellation, timeout and server errors never indicate expiry.
 */
declare const isSessionExpiredError: (error: unknown) => boolean;
/**
 * In-memory overlay state for the session-expired UI.
 *
 * Besides the derived `reason`, the service exposes current backend error
 * fields and legacy `detail` so the shared dialog or consumer UI can resolve
 * display text without making its own configuration API call.
 *
 * @overridable — consumers may provide `{ provide: ISessionExpiredService, useClass: ... }`.
 */
declare class ISessionExpiredService {
    readonly visible: i0.WritableSignal<boolean>;
    readonly returnUrl: i0.WritableSignal<string>;
    readonly reason: i0.WritableSignal<ISessionExpiredReason | undefined>;
    /** Raw error code from the backend Problem Details response (e.g. `AUTH_TOKEN_EXPIRED`). */
    readonly errorCode: i0.WritableSignal<string | null>;
    /** Backend-provided `detail` message from the Problem Details response — display fallback. */
    readonly detail: i0.WritableSignal<string | null>;
    /** Backend-provided message from the current error contract — highest display precedence. */
    readonly message: i0.WritableSignal<string | null>;
    /** Full normalized error, including revision and safe extension fields. */
    readonly apiError: i0.WritableSignal<INormalizedApiError | null>;
    show(returnUrl: string, reason?: ISessionExpiredReason, errorCode?: string | null, detail?: string | null, message?: string | null, apiError?: INormalizedApiError | null): void;
    hide(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ISessionExpiredService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<ISessionExpiredService>;
}

/** User derived from Keycloak JWT claims. */
type ISessionUser = {
    sub: string;
    email: string;
    name: string;
    roles: string[];
    userType: 'internal' | 'external';
};
/**
 * Session management for @insight/ui consumer apps.
 *
 * Access token: stored IN MEMORY only (never Web Storage). Refresh token:
 * HttpOnly cookie managed by the app's own identity host/BFF; this service
 * never reads or stores it directly (an in-memory `refreshToken` is kept only
 * for server-side logout).
 *
 * Superset of the basic SSO session (used by remote apps via `setAccessToken` /
 * `authGuard` / `IAuthCallback`) and the richer iam-web session (session
 * restore, password-expiry, change-password token, proactive validation,
 * session-expired overlay).
 *
 * @overridable — consumers may provide `{ provide: ISessionService, useClass: ... }`.
 */
declare class ISessionService {
    private readonly authService;
    private readonly config;
    private readonly sessionExpiredService;
    private readonly location;
    private readonly csrf;
    private readonly injector;
    private accessToken;
    private _refreshToken;
    private expiresAt;
    private sessionStartedAt;
    private currentUser;
    private passwordExpired;
    private changePasswordTokenValue;
    private lastVerifiedAt;
    private sessionGeneration;
    /**
     * True while the app is restoring/validating the session on load (starts
     * `true` on cold start so guards can allow navigation during the restore and
     * consumer apps can show a loading state). Cleared once the session is
     * established (`setAccessToken`/`setSession`) or `tryRestoreSession()` settles.
     */
    readonly initializing: i0.WritableSignal<boolean>;
    readonly impersonationContext: i0.WritableSignal<string>;
    private endingImpersonation;
    actor(): IImpersonationActor | null;
    isImpersonating(): boolean;
    endImpersonation(): Observable<IEndImpersonationResult>;
    private refreshInFlight;
    private restoreInFlight;
    isAuth(): boolean;
    isTokenExpired(): boolean;
    /**
     * Whether the max SSO session duration has been exceeded (default 15h,
     * configured via `tokenLifespan.ssoSessionMaxSeconds`). After this, the
     * user must re-authenticate regardless of token state.
     */
    isSsoSessionExpired(): boolean;
    isPasswordExpired(): boolean;
    clearPasswordExpired(): void;
    setPasswordExpired(): void;
    setChangePasswordToken(token: string): void;
    getChangePasswordToken(): string | null;
    clearChangePasswordToken(): void;
    getAccessToken(): string | null;
    getRefreshToken(): string | null;
    getUser(): ISessionUser | null;
    /** Role-membership check against the decoded token roles (ANY match). */
    hasMn(mn: string | string[]): boolean;
    /**
     * Roles claimed by the current access token (Keycloak `realm_access.roles`).
     * Returns an empty array while no token is set. Used by role-mode permission
     * checks (`iHasMn` / `iNotHasMn` authorization predicates).
     */
    getRoles(): string[];
    /** True if the current access token claims ANY of the given roles. */
    hasRole(code: string | string[]): boolean;
    /**
     * Store the access token received from the SSO handoff (URL hash fragment)
     * or from a refresh response. `expiresIn` (seconds) defaults to the token's
     * own `exp` claim, then falls back to the configured `accessTokenSeconds`.
     */
    setAccessToken(accessToken: string, expiresIn?: number): void;
    /**
     * Full session establishment (login / MFA / exchange / refresh). Sets the
     * user, decodes password-expiry claims, stamps the last-verified time, and
     * marks an active session so `tryRestoreSession()` can distinguish a cold
     * start from a refresh-after-revocation.
     */
    setSession(accessToken: string, expiresIn: number, user: IAuthUser, refreshToken?: string): void;
    clearSession(): void;
    /**
     * Clears the client-side session AND invalidates the server-side session
     * by revoking the refresh token. Returns an observable that completes after
     * the server logout call finishes (or fails — failures are swallowed so the
     * user is never stuck on a logout page).
     */
    logout(): Observable<void>;
    /**
     * Silently refresh the access token via the HttpOnly session cookie
     * (`POST {api.identity}{refresh endpoint}`, `withCredentials: true`).
     * Single-flight: concurrent callers share the in-flight refresh; the shared
     * observable is retained until it completes/errors so a cancelled caller
     * cannot abort the fetch.
     */
    refreshToken(): Observable<string>;
    /** True if the session was verified against the backend within `cooldownMs` (default 30s). */
    isRecentlyVerified(cooldownMs?: number): boolean;
    /**
     * Proactive session validation for guards. Refreshes the token to check
     * session validity WITHOUT resetting the SSO session timer. Skips the refresh
     * if the last check was within 30 seconds. Throws if the session was revoked
     * (e.g. `SESSION_REPLACED`).
     */
    proactiveValidate(): Observable<string>;
    /**
     * Cold-start session restore from the HttpOnly cookie (called on app load).
     * Skips non-signin auth sub-pages (forgot/reset password, MFA, callback).
     * The signin page ALWAYS attempts the silent refresh: when the shared SSO
     * cookie is still valid (e.g. after logging in via another app), restoring
     * lets the signin page auto-redirect to the returnUrl / authenticated
     * landing; when there is no session the refresh fails and the login form
     * shows. (Explicit logout clears the cookie, so a bare signin after logout
     * still ends up on the login form.) Shows the session-expired overlay when
     * refreshing after a previously-active session. Returns the reason (if any)
     * extracted from the error so the guard can decide overlay vs. signin.
     */
    tryRestoreSession(): Promise<{
        reason?: ISessionExpiredReason;
    }>;
    private readExpiresInFromToken;
    static ɵfac: i0.ɵɵFactoryDeclaration<ISessionService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<ISessionService>;
}

declare class IImpersonationStateService {
    private readonly session;
    private readonly api;
    private readonly config;
    private key;
    private version;
    private inFlight;
    private readonly value;
    private readonly cancelled;
    readonly status: i0.Signal<IImpersonationStatus | null>;
    readonly context: i0.Signal<string>;
    constructor();
    actor(): ReturnType<ISessionService['actor']>;
    isImpersonating(): boolean;
    clear(): void;
    private syncContext;
    loadStatus(): Observable<IImpersonationStatus>;
    static ɵfac: i0.ɵɵFactoryDeclaration<IImpersonationStateService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<IImpersonationStateService>;
}

declare const IH_SKIP_BEARER_HEADER = "X-IH-Skip-Bearer";
/** Attach the application token and retry unauthorized requests once after shared refresh. */
declare const authInterceptor: HttpInterceptorFn;

/** Binds session-expiry state to a non-dismissible Insight dialog and SSO handoff. */
declare class ISessionExpiredDialog {
    private readonly sessionExpired;
    private readonly config;
    protected readonly visible: i0.WritableSignal<boolean>;
    protected readonly dialogConfig: IDialogConfig;
    protected readonly actions: IDialogAction[];
    protected iconClass(): string;
    protected title(): string;
    protected message(): string;
    private localFallbackMessage;
    /** Perform the SSO handoff to the configured signinUrl, then clear the overlay state. */
    onConfirm(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ISessionExpiredDialog, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ISessionExpiredDialog, "i-session-expired-dialog", never, {}, {}, never, never, true, never>;
}

/**
 * Session-storage wrapper for non-sensitive UI state (returnUrl, nonce/state).
 * Tokens are NEVER stored here — the access token lives in-memory
 * (`ISessionService`) and the refresh token lives in an HttpOnly cookie set by
 * iam-identity-api.
 *
 * @overridable — consumers may provide `{ provide: IStorageService, useClass: ... }`.
 */
declare class IStorageService {
    private readonly storageKey;
    get(key: string): string;
    set(key: string, value: string): void;
    delete(key: string): void;
    clear(): void;
    /** Save the return URL for post-login/post-password-change redirect (keyed `ru`). */
    setReturnUrl(url: string): void;
    /** Retrieve and clear the saved return URL. Returns `'/'` when none is saved. */
    getReturnUrl(): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<IStorageService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<IStorageService>;
}

type IHStateAdapter = {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
    removeItem(key: string): void;
};
type IHStateStorage = 'temporary' | 'session' | 'local' | (string & {});
type IHStateNamespaceOptions = {
    storage?: IHStateStorage;
};
type IHStateError = {
    namespace: string;
    operation: 'read' | 'write' | 'remove';
    message: string;
};
type IHStateApi = {
    registerNamespace(namespace: string, options?: IHStateNamespaceOptions): void;
    get<T>(namespace: string, key: string, fallback: T): T;
    set<T>(namespace: string, key: string, value: T): void;
    update<T>(namespace: string, key: string, fallback: T, update: (value: T) => T): void;
    remove(namespace: string, key: string): void;
    clearNamespace(namespace: string): void;
    getError(namespace: string): IHStateError | null;
    subscribe(listener: () => void): () => void;
    getVersion(): number;
    readonly selection: IHSelectionApi;
};
/** One synchronous state owner per host application. */
declare class IHStateOwner implements IHStateApi {
    private readonly namespaces;
    private readonly adapters;
    private readonly listeners;
    private version;
    private identity;
    private identified;
    readonly selection: IHSelection;
    private readonly prefix;
    constructor(prefix?: string, adapters?: Record<string, IHStateAdapter>);
    readonly subscribe: (listener: () => void) => (() => void);
    readonly getVersion: () => number;
    registerNamespace(namespace: string, options?: IHStateNamespaceOptions): void;
    private entry;
    get<T>(namespace: string, key: string, fallback: T): T;
    set<T>(namespace: string, key: string, value: T): void;
    update<T>(namespace: string, key: string, fallback: T, update: (value: T) => T): void;
    remove(namespace: string, key: string): void;
    clearNamespace(namespace: string): void;
    getError(namespace: string): IHStateError | null;
    /** Cold starts restore the same identity; identity transitions discard both contexts. */
    setIdentity(identity: string | null): void;
    private storageKey;
    private indexKey;
    private persist;
    private readIndex;
    private purge;
    private recordError;
    private emit;
}
type IHSelectionStatus = 'idle' | 'loading' | 'ready' | 'error';
type IHSelectionSnapshot = {
    companyId: string | null;
    projectKey: string | null;
    menuCode: string | null;
    companyStatus: IHSelectionStatus;
    projectStatus: IHSelectionStatus;
    error: string | null;
    revision: number;
};
type IHProjectValidation = {
    revision: number;
    request: number;
    companyId: string | null;
};
/** Coordinates candidate selections and rejects results from previous contexts. */
declare class IHSelection {
    private value;
    private readonly listeners;
    private request;
    private companies;
    private projects;
    private readonly state;
    constructor(state: IHStateApi);
    readonly subscribe: (listener: () => void) => (() => void);
    readonly getSnapshot: () => IHSelectionSnapshot;
    private sync;
    activateMenu(menuCode: string | null): void;
    validateCompanies(menuCode: string | null, ids: readonly string[], status: IHSelectionStatus, error?: string | null): void;
    setCompany(companyId: string | null): boolean;
    beginProjects(): IHProjectValidation;
    resolveProjects(token: IHProjectValidation, keys: readonly string[]): boolean;
    rejectProjects(token: IHProjectValidation, message: string): boolean;
    setProject(projectKey: string | null): boolean;
    private current;
    private write;
    private publish;
}
type IHSelectionApi = Pick<IHSelection, 'subscribe' | 'getSnapshot' | 'activateMenu' | 'validateCompanies' | 'setCompany' | 'beginProjects' | 'resolveProjects' | 'rejectProjects' | 'setProject'>;

/** Only the host provides this token. Federated Angular routes inherit it. */
declare const IH_STATE: InjectionToken<IHStateApi>;
declare class IHState {
    readonly api: IHStateApi | null;
    registerNamespace(namespace: string, options?: IHStateNamespaceOptions): void;
    get selection(): IHSelectionApi;
    getError(namespace: string): IHStateError | null;
    subscribe(listener: () => void): () => void;
    select<T>(namespace: string, key: string, fallback: T, destroyRef?: DestroyRef): Signal<T>;
    get<T>(namespace: string, key: string, fallback: T): T;
    set<T>(namespace: string, key: string, value: T): void;
    update<T>(namespace: string, key: string, fallback: T, update: (value: T) => T): void;
    remove(namespace: string, key: string): void;
    clearNamespace(namespace: string): void;
    private requireApi;
    static ɵfac: i0.ɵɵFactoryDeclaration<IHState, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<IHState>;
}

/** BFF/session and IAM service URLs, separate from application business APIs. */
type IPlatformApi = {
    /** This application's session backend/BFF; IAM itself uses its identity service. No default host. */
    identity: string;
    /** IAM user, menu and authorization service URL. Required for every consumer. */
    user: string;
    /** IAM configuration/error-catalog service URL. Required for every consumer. */
    configuration: string;
    /** Additional platform service URLs, such as application, apim or notification. */
    [service: string]: string;
};
/** Shared consumer configuration. Optional feature fields only affect code that reads them. */
type IEnvironment = {
    /** Deployment stage, for example local, development, staging or production. No default. */
    releaseStage: string;
    /** Required BFF/session and IAM endpoints. These are passed to the auth runtime. */
    platformApi: IPlatformApi;
    /** Primary API base URL. Required by API consumers; omit when no business API is used. Does not activate features. */
    apiUrl?: string;
    /** Optional named service endpoints on other hosts. Consumers own service paths and defaults; supplying a URL does not activate a feature. */
    api?: {
        [service: string]: string;
    };
    /** This application's sign-in page or BFF login URL. No default. */
    signinUrl: string;
    /** Registered application key used by the existing platform and business transports. No default. */
    apiKey: string;
    /** Registered application identifier used by application-scoped services. No default. */
    appId: string;
    /** Host or standalone shell profile destination. Omit to keep the sidebar's existing fallback. */
    personalProfileUrl?: string;
    /** Auth redirect allowlist override. Omit to allow the current origin; does not modify another runtime. */
    allowedReturnOrigins?: string[];
    /** Auth timing overrides in seconds. Omitted values use library defaults (3600, 7200, 54000). */
    tokenLifespan?: {
        /** Access-token fallback lifetime. Default: 3600 seconds. */
        accessTokenSeconds?: number;
        /** Refresh-token fallback lifetime. Default: 7200 seconds. */
        refreshTokenSeconds?: number;
        /** Maximum SSO session lifetime. Default: 54000 seconds. */
        ssoSessionMaxSeconds?: number;
    };
    /** CSRF cache lifetime override in seconds. Omit for the library default of 7170. */
    csrfTokenMaxAgeSeconds?: number;
    /** Standalone router basename; omitted uses '/'. Supplying it does not change a host's mount path. */
    basePath?: string;
    /** Docs SSO content base URL/path; omitted uses the current origin. Does not register documentation routes. */
    docsContentBase?: string;
    /** Venus preview storage isolation flag; omitted is false. Supplying it does not enable mock mode. */
    preview?: boolean;
    /** Atlas notification controller settings; omitted leaves notifications unconfigured. Supplying them does not start a controller. */
    notification?: {
        /** Destination opened by notification navigation. Required when the controller is enabled. */
        centralNotificationUrl: string;
        /** Polling interval used by the notification controller, in milliseconds. */
        refreshIntervalMs: number;
        /** Notification snackbar duration, in milliseconds. */
        snackbarDurationMs: number;
    };
    /** IAM password-policy fallback flag; omitted uses true (strict policy). Supplying it does not enable IAM flows. */
    securityMode?: boolean;
    /** IAM MFA challenge timeout override. Omit for the existing 300-second fallback. */
    mfaChallengeSessionTimeoutSeconds?: number;
    /** IAM reCAPTCHA site keys; IAM requires both keys. Omitted means unconfigured in other consumers; keys do not activate the feature. */
    recaptcha?: {
        /** Site key read by IAM's reCAPTCHA v3 flow. */
        v3SiteKey: string;
        /** Site key read by IAM's reCAPTCHA v2 fallback flow. */
        v2SiteKey: string;
    };
    /** IAM opt-in feature settings; omitted keeps the test header disabled. Supplying them does not activate features in other consumers. */
    features?: {
        /** Enables IAM's existing application-key test header only. Omit/false leaves it disabled. */
        enableApiKeyHeader: boolean;
    };
    /** IAM manual test credential, used only with features.enableApiKeyHeader. No default. */
    applicationApiKeyForTesting?: string;
    /** Finance business storage namespace. Required by Finance; does not create storage automatically. */
    storageNamespace?: string;
    /** Finance legacy uploaded-asset base URL, separate from API endpoints. No default. */
    legacyAssetBaseUrl?: string;
    /** Existing business audit username mapping. Empty/omitted keeps the owning feature unavailable. */
    auditUsernameSource?: string;
    /** Venus FMS username mapping. Empty/omitted keeps the owning feature unavailable. */
    fmsUsernameSource?: string;
    /** BOQ/Venus secondary credential realm. Empty/omitted keeps realm-dependent operations unavailable. */
    realmId?: string;
    /** BOQ mapping from IAM company IDs to business company codes; omitted leaves mappings unavailable. Supplying it does not grant access. */
    companyCodeByIamId?: Readonly<Record<string, string>>;
};

/** Map public environment fields to auth overrides without replacing defaults with undefined. */
declare function getIEnvironmentAuthConfig(environment: IEnvironment): IAuthConfigOverrides;
/** Require an explicit named API endpoint; never fall back to a platform endpoint. */
declare function requireIEnvironmentApi(environment: IEnvironment, service: string): string;
/** Require the primary API URL; never use a platform endpoint as a fallback. */
declare function requireIEnvironmentApiUrl(environment: IEnvironment): string;

export { COUNTDOWN_THRESHOLD_MS, DEFAULT_PERSONAL_PROFILE_URL, IActionPlaceholder, IAlert, IAlertService, IApiService, IAuthCallback, IAuthService, IAvatar, IBanner, IButton, ICard, ICardBody, ICardFooter, ICardImage, ICardModule, ICodeViewer, ICodeViewerModule, IConfirm, IConfirmService, ICsrfService, ICurrentUserService, IDatepicker, IDialog, IDialogCloseDirective, IDialogContainer, IDialogModule, IDialogOutlet, IDialogRef, IDialogService, IEmptyState, IErrorPage, IFCDatepicker, IFCInput, IFCSelect, IFCSelectCompany, IFCTextArea, IGrid, IGridCell, IGridCellDefDirective, IGridColumn, IGridColumnGroup, IGridCustomColumn, IGridDataSource, IGridEmptyDef, IGridExpandableRow, IGridHeaderCell, IGridHeaderCellDefDirective, IGridHeaderCellGroup, IGridHeaderCellGroupColumns, IGridHeaderRowDirective, IGridModule, IGridRowDefDirective, IGridRowDirective, IGridViewport, IHContent, IHImpersonationBanner, IHMenu, IHSelection, IHSidebar, IHState, IHStateOwner, IHTitleBreadcrumbService, IH_SKIP_BEARER_HEADER, IH_STATE, IHasMnDirective, IHasMnRoute, IHighlightSearch, IHighlightSearchPipe, IIcon, IImageCropper, IImpersonationStateService, IInput, IInputAddon, IInputMaskDirective, IInputModule, ILoadError, ILoading, ILoadingRegion, IMPERSONATION_CONFIRMATION, IMPERSONATION_INFORMATION, IMenuGateDirective, INotHasMnDirective, INotification, INotificationBell, INotificationDrawer, INotificationItem, INotificationSnackbar, IPaginator, IPermissionMapStore, IPill, ISection, ISectionBody, ISectionFilter, ISectionFooter, ISectionHeader, ISectionModule, ISectionSubHeader, ISectionTab, ISectionTabContent, ISectionTabHeader, ISectionTabs, ISelect, ISelectCompany, ISelectOptionDefDirective, ISessionExpiredDialog, ISessionExpiredService, ISessionService, ISnackbar, ISnackbarRef, ISnackbarService, IStorageService, ITextArea, IToggle, IUI, IUserMenuService, IUserMenuStore, I_AUTH_CONFIG, I_DIALOG_DATA, I_EMPTY_STATE_PRESETS, I_ERROR_PAGE_ACTIONS, I_ERROR_PAGE_PRESETS, I_ERROR_PAGE_SUPPORT_EMAIL, I_GRID_DECLARATIONS, I_ICON_NAMES, I_ICON_SIZES, I_IMPERSONATION_ERROR_RESOLVER, I_SNACKBAR_DEFAULTS, MAX_TIMER_DELAY_MS, UNAUTHORIZED_ACCESS_PATH, USER_APPLICATION_MAPPING_NOT_FOUND, actorDisplayNameFromToken, authGuard, authInterceptor, buildExternalSigninUrl, buildFavoritePathMap, collectAuthorizationScope, collectLeafRoutes, collectMenuChain, collectMenuCodes, evaluatePermission, extractAccessTokenFromHash, extractProblemDetailsErrorCode, findFirstLeafRoute, findMenuNameById, formatApiFieldErrors, formatCountdown, getAuthEndpointPath, getAuthEndpointUrl, getDefaultIAuthConfig, getDefaultIAuthEndpoints, getIEnvironmentAuthConfig, getMenuChildren, getMenuKey, getMenuLabel, getMenuRoute, grantEndLabel, hasAnyMenuCode, hasAnyRoute, hasMenuChildren, hasMn, highlightSearchParts, impersonationContextKey, isControlRequired, isGroupNode, isHttpRoute, isImpersonationCsrfError, isLeafItem, isModuleMenu, isNewTabMenu, isReloadMenu, isSessionExpiredError, isSpaMenu, mapToSidebarUser, normalizeApiError, normalizeImpersonationStatus, normalizeMenuTree, normalizeRoutePath, notificationDate, provideIAuth, provideMenuPermissionMapping, readImpersonationActor, readImpersonationClaims, requireAccess, requireIEnvironmentApi, requireIEnvironmentApiUrl, requireIdentityHost, requireRouteAccess, resolveApiErrorDisplayMessage, resolveControlErrorMessage, resolveGrantEnd, resolveImpersonationRedirect, sanitizeReturnUrl, toIMenu, toIMenuFavorite, toIMenus, toSessionExpiredReason, truncateNotificationText, validateIAuthConfig, validatePermissionMap };
export type { IAccessCheck, IAccessCheckSource, IAlertData, IApiErrorCatalogResolver, IApiErrorDisplayFormatter, IApiErrorExtensionValue, IApiOptions, IApiResponse, IAuthConfig, IAuthConfigOverrides, IAuthEndpoints, IAuthUser, IAuthorizationSource, IBannerVariant, IBreadcrumbItem, IButtonSize, IButtonType, IButtonVariant, IConfirmData, ICurrentUserDto, IDatepickerPanelPosition, IDialogAction, IDialogActionCancel, IDialogActionConfirm, IDialogActionCustom, IDialogActionOK, IDialogActionObject, IDialogActionSave, IDialogActionType, IDialogActionTypes, IDialogConfig, IEffectiveAuthorizationDto, IEffectiveAuthorizationType, IEmptyStateConfig, IEmptyStateDensity, IEmptyStateKind, IEndImpersonationResult, IEnvironment, IErrorContext, IErrorPageAction, IErrorPageKind, IErrorPageMode, IFavoriteMenuItemDto, IFavoriteOrderItemDto, IForgotPasswordResponse, IFormControlErrorMessage, IGridColumnLike, IGridColumnWidth, IGridDataSourceConfig, IGridFilter, IGridHeaderItem, IGridPaginatorInput, IGridSelectionChange, IGridSelectionMode, IGridServerSideConfig, IGridSetSelectedOptions, IHNavigationSnapshot, IHProjectValidation, IHSelectionApi, IHSelectionSnapshot, IHSelectionStatus, IHStateAdapter, IHStateApi, IHStateError, IHStateNamespaceOptions, IHStateStorage, IHighlightSearchPart, IIconName, IIconSize, IImageCropRect, IImageCropperExportOptions, IImageCropperResult, IImpersonationActor, IImpersonationStatus, IInputAddonButton, IInputAddonIcon, IInputAddonKind, IInputAddonLink, IInputAddonLoading, IInputAddonText, IInputAddonType, IInputAddons, IInputMask, IInputMaskType, IKnownErrorCode, ILoadErrorDensity, ILoadingMode, ILoginResponse, IMenu, IMenuApplication, IMenuApplicationDto, IMenuCompany, IMenuCompanyDto, IMenuFavoriteReorderEvent, IMenuFavoriteToggleEvent, IMenuGroup, IMenuNodeDto, IMenuOpenIn, IMenuOpenInDto, IMfaChallengeResponse, IMissingMenuCodePolicy, INormalizedApiError, INotificationAction, INotificationEntry, INotificationSnackbarMessage, INotificationSnackbarOptions, INotificationState, IPaginatorState, IPermissionInput, IPermissionMap, IPermissionMapConfig, IPermissionMapState, IPermissionPredicate, IPillSize, IPillVariant, IPlatformApi, IRefreshResponse, IResetPasswordResponse, IRoute, IRouteAccessOptions, IRouteMenuCodeResolver, IRoutes, ISanitizedReturnUrl, ISelectChange, ISelectEmptyState, ISelectOptionContext, ISelectPanelPosition, ISessionExpiredReason, ISessionUser, ISnackbarChanges, ISnackbarDefaults, ISnackbarDismissReason, ISnackbarOptions, ISnackbarPosition, ISortConfig, ISortDirection, ISortState, ISurfaceLayout, IToggleSize, ITokenLifespan, IUISize, IUIVariant, IUser, IUserMenuEnvelopeDto, IUserMenuLoadErrors, IUserMenuLoadSource, IValidateResetTokenResponse, SnackbarRuntimeOptions };
