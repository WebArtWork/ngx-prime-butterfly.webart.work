import{$r as cv,Bi as v_,Bn as ED,Ci as oe,Cn as z,Di as pm,Et as Qs,Fn as Bn,Ft as Vs,Hn as Ef,Ii as tv,Ir as WM,Ji as xl,Mi as rv,Mn as B$,Ni as s_,Nr as V$,On as $T,Pi as so,Pr as VT,Qr as cf,Rn as Df,Tn as zn,Vi as vf,Vr as Za,Wr as aT,Xr as c_,an as ne,ar as M_,bt as Ki,ir as MT,ji as qT,li as hf,oi as gc,pi as iv,qr as bb,rr as Li,ta as zT,ui as hv,un as qn,vr as R,wi as p,xt as Kn,yr as RT,yt as Js,zi as v,zt as Yn}from"./main-4ARBZ2UA.js";var Ce=`
    
    .p-card {
        background: dt('card.background');
        color: dt('card.color');
        box-shadow: dt('card.shadow');
        border-radius: dt('card.border.radius');
        display: flex;
        flex-direction: column;
    }

    .p-card-caption {
        display: flex;
        flex-direction: column;
        gap: dt('card.caption.gap');
    }

    .p-card-body {
        padding: dt('card.body.padding');
        display: flex;
        flex-direction: column;
        gap: dt('card.body.gap');
    }

    .p-card-title {
        font-size: dt('card.title.font.size');
        font-weight: dt('card.title.font.weight');
    }

    .p-card-subtitle {
        color: dt('card.subtitle.color');
    }


    .p-card {
        display: block;
    }
`;var be={root:`p-card p-component`,header:`p-card-header`,body:`p-card-body`,caption:`p-card-caption`,title:`p-card-title`,subtitle:`p-card-subtitle`,content:`p-card-content`,footer:`p-card-footer`};var ae=(()=>{class a extends z{name=`card`;style=Ce;classes=be;static ɵfac=(()=>{let n;return function(D){return(n||(n=pm(a)))(D||a)}})();static ɵprov=R({token:a,factory:a.ɵfac})}return a})();var ie=new v(`CARD_INSTANCE`);var ve=(()=>{class a extends Vs{componentName=`Card`;$pcCard=p(ie,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=p(Qs,{self:!0});_componentStyle=p(ae);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}header=Li();subheader=Li();style=Li();styleClass=Li();headerFacet=B$(Kn);footerFacet=B$(qn);headerTemplate;titleTemplate;subtitleTemplate;contentTemplate=B$(`content`,{descendants:!1});footerTemplate;_headerTemplate;_titleTemplate;_subtitleTemplate;_contentTemplate;_footerTemplate;_style=oe(null);constructor(){super(),xl(()=>{let n=this.style();ne(this._style(),n)||(this._style.set(n),this.el?.nativeElement&&n&&Object.keys(n).forEach(r=>{this.el.nativeElement.style[r]=n[r]}))})}getBlockableElement(){return this.el.nativeElement}templates=V$(Yn);onAfterContentInit(){this.templates().forEach(n=>{switch(n.getType()){case`header`:this._headerTemplate=n.template;break;case`title`:this._titleTemplate=n.template;break;case`subtitle`:this._subtitleTemplate=n.template;break;case`content`:this._contentTemplate=n.template;break;case`footer`:this._footerTemplate=n.template;break;default:this._contentTemplate=n.template}})}static ɵfac=function(r){return new(r||a)};static ɵcmp=(function(){let n=[`content`],r=[`header`],D=[`title`],oe=[`subtitle`],le=[`footer`],re=[`*`,[[`p-header`]],[[`p-footer`]]],de=[`*`,`p-header`,`p-footer`];function se(t,i){t&1&&cv(0)}function pe(t,i){if(t&1&&(Za(0,`div`,1),zT(1,1),rv(2,se,1,0,`ng-container`,2),hf()),t&2){let e=VT();c_(e.cx(`header`)),iv(`pBind`,e.ptm(`header`)),bb(2),iv(`ngTemplateOutlet`,e.headerTemplate||e._headerTemplate)}}function ce(t,i){if(t&1&&v_(0),t&2){let e=VT(2);Ef(` `,e.header(),` `)}}function me(t,i){t&1&&cv(0)}function ue(t,i){if(t&1&&(Za(0,`div`,1),MT(1,ce,1,1),rv(2,me,1,0,`ng-container`,2),hf()),t&2){let e=VT();c_(e.cx(`title`)),iv(`pBind`,e.ptm(`title`)),bb(),RT(e.header()&&!e._titleTemplate&&!e.titleTemplate?1:-1),bb(),iv(`ngTemplateOutlet`,e.titleTemplate||e._titleTemplate)}}function fe(t,i){if(t&1&&v_(0),t&2){let e=VT(2);Ef(` `,e.subheader(),` `)}}function ge(t,i){t&1&&cv(0)}function he(t,i){if(t&1&&(Za(0,`div`,1),MT(1,fe,1,1),rv(2,ge,1,0,`ng-container`,2),hf()),t&2){let e=VT();c_(e.cx(`subtitle`)),iv(`pBind`,e.ptm(`subtitle`)),bb(),RT(e.subheader()&&!e._subtitleTemplate&&!e.subtitleTemplate?1:-1),bb(),iv(`ngTemplateOutlet`,e.subtitleTemplate||e._subtitleTemplate)}}function Te(t,i){t&1&&cv(0)}function _e(t,i){t&1&&cv(0)}function ye(t,i){if(t&1&&(Za(0,`div`,1),zT(1,2),rv(2,_e,1,0,`ng-container`,2),hf()),t&2){let e=VT();c_(e.cx(`footer`)),iv(`pBind`,e.ptm(`footer`)),bb(2),iv(`ngTemplateOutlet`,e.footerTemplate||e._footerTemplate)}}return cf({type:a,selectors:[[`p-card`]],contentQueries:function(i,e,d){if(i&1&&(hv(d,e.headerFacet,Kn,5)(d,e.footerFacet,qn,5)(d,e.contentTemplate,n,4)(d,e.templates,Yn,4),gc(d,r,4)(d,D,4)(d,oe,4)(d,le,4)),i&2){qT(4);let s;vf(s=Df())&&(e.headerTemplate=s.first),vf(s=Df())&&(e.titleTemplate=s.first),vf(s=Df())&&(e.subtitleTemplate=s.first),vf(s=Df())&&(e.footerTemplate=s.first)}},hostVars:4,hostBindings:function(i,e){i&2&&(s_(e._style()),c_(e.cn(e.cx(`root`),e.styleClass())))},inputs:{header:[1,`header`],subheader:[1,`subheader`],style:[1,`style`],styleClass:[1,`styleClass`]},features:[M_([ae,{provide:ie,useExisting:a},{provide:Ki,useExisting:a}]),aT([Qs]),tv],ngContentSelectors:de,decls:8,vars:11,consts:[[3,`pBind`,`class`],[3,`pBind`],[4,`ngTemplateOutlet`]],template:function(i,e){i&1&&($T(re),MT(0,pe,3,4,`div`,0),Za(1,`div`,1),MT(2,ue,3,5,`div`,0),MT(3,he,3,5,`div`,0),Za(4,`div`,1),zT(5),rv(6,Te,1,0,`ng-container`,2),hf(),MT(7,ye,3,4,`div`,0),hf()),i&2&&(RT(e.headerFacet()||e.headerTemplate||e._headerTemplate?0:-1),bb(),c_(e.cx(`body`)),iv(`pBind`,e.ptm(`body`)),bb(),RT(e.header()||e.titleTemplate||e._titleTemplate?2:-1),bb(),RT(e.subheader()||e.subtitleTemplate||e._subtitleTemplate?3:-1),bb(),c_(e.cx(`content`)),iv(`pBind`,e.ptm(`content`)),bb(2),iv(`ngTemplateOutlet`,e.contentTemplate()||e._contentTemplate),bb(),RT(e.footerFacet()||e.footerTemplate||e._footerTemplate?7:-1))},dependencies:[ED,WM,zn,Js,Qs],encapsulation:2})})()}return a})();var Je=(()=>{class a{static ɵfac=function(r){return new(r||a)};static ɵmod=so({type:a});static ɵinj=Bn({imports:[ve,zn,Js,zn,Js]})}return a})();export{ve as n,Je as t};