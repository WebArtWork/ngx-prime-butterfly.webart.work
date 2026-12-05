import{At as _l,B as M,E as Hv,Er as zS,Fn as o$,Ft as af,Hn as pM,In as oe$1,It as bS,Jn as r$,Ln as of,Nt as aT,Ot as Zv,P as Jd,Qn as ro,S as GS,Tt as Zd,Ut as dc,V as MT,Vn as p,Y as Pv,Yt as eD,_ as E,an as fT,at as TT,b as Fv,bn as lT,dr as uT,i as $a,ln as gc,n as $C,rr as sf,st as Uv,vn as jT,wt as ZT,y as Fn,zn as om}from"./chunk-CREzfLYf.js";import{Q as ne$1,a as Gi,at as qn,j as Yn,k as Xs,o as Gn,r as Bs,u as Kn,vt as z,y as Qs}from"./chunk-BBx2uEls.js";var ee=`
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
`;var ie=[`content`];var ae=[`header`];var oe=[`title`];var re=[`subtitle`];var le=[`footer`];var de=[`*`,[[`p-header`]],[[`p-footer`]]];var ce=[`*`,`p-header`,`p-footer`];function pe(t,r){t&1&&Hv(0)}function se(t,r){if(t&1&&($a(0,`div`,1),lT(1,1),Fv(2,pe,1,0,`ng-container`,2),Jd()),t&2){let e=aT();MT(e.cx(`header`)),Uv(`pBind`,e.ptm(`header`)),$C(2),Uv(`ngTemplateOutlet`,e.headerTemplate||e._headerTemplate)}}function me(t,r){if(t&1&&jT(0),t&2)af(` `,aT(2).header(),` `)}function ue(t,r){t&1&&Hv(0)}function fe(t,r){if(t&1&&($a(0,`div`,1),zS(1,me,1,1),Fv(2,ue,1,0,`ng-container`,2),Jd()),t&2){let e=aT();MT(e.cx(`title`)),Uv(`pBind`,e.ptm(`title`)),$C(),GS(e.header()&&!e._titleTemplate&&!e.titleTemplate?1:-1),$C(),Uv(`ngTemplateOutlet`,e.titleTemplate||e._titleTemplate)}}function _e(t,r){if(t&1&&jT(0),t&2)af(` `,aT(2).subheader(),` `)}function he(t,r){t&1&&Hv(0)}function ye(t,r){if(t&1&&($a(0,`div`,1),zS(1,_e,1,1),Fv(2,he,1,0,`ng-container`,2),Jd()),t&2){let e=aT();MT(e.cx(`subtitle`)),Uv(`pBind`,e.ptm(`subtitle`)),$C(),GS(e.subheader()&&!e._subtitleTemplate&&!e.subtitleTemplate?1:-1),$C(),Uv(`ngTemplateOutlet`,e.subtitleTemplate||e._subtitleTemplate)}}function Te(t,r){t&1&&Hv(0)}function ge(t,r){t&1&&Hv(0)}function be(t,r){if(t&1&&($a(0,`div`,1),lT(1,2),Fv(2,ge,1,0,`ng-container`,2),Jd()),t&2){let e=aT();MT(e.cx(`footer`)),Uv(`pBind`,e.ptm(`footer`)),$C(2),Uv(`ngTemplateOutlet`,e.footerTemplate||e._footerTemplate)}}var ve=`
    ${ee}

    .p-card {
        display: block;
    }
`;var Ce={root:`p-card p-component`,header:`p-card-header`,body:`p-card-body`,caption:`p-card-caption`,title:`p-card-title`,subtitle:`p-card-subtitle`,content:`p-card-content`,footer:`p-card-footer`};var te=(()=>{class t extends z{name=`card`;style=ve;classes=Ce;static ɵfac=(()=>{let e;return function(n){return(e||(e=om(t)))(n||t)}})();static ɵprov=M({token:t,factory:t.ɵfac})}return t})();var ne=new E(`CARD_INSTANCE`);var Me=(()=>{class t extends Bs{componentName=`Card`;$pcCard=p(ne,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=p(Xs,{self:!0});_componentStyle=p(te);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}header=gc();subheader=gc();style=gc();styleClass=gc();headerFacet=r$(Gn);footerFacet=r$(Kn);headerTemplate;titleTemplate;subtitleTemplate;contentTemplate=r$(`content`,{descendants:!1});footerTemplate;_headerTemplate;_titleTemplate;_subtitleTemplate;_contentTemplate;_footerTemplate;_style=oe$1(null);constructor(){super(),_l(()=>{let e=this.style();ne$1(this._style(),e)||(this._style.set(e),this.el?.nativeElement&&e&&Object.keys(e).forEach(i=>{this.el.nativeElement.style[i]=e[i]}))})}getBlockableElement(){return this.el.nativeElement}templates=o$(qn);onAfterContentInit(){this.templates().forEach(e=>{switch(e.getType()){case`header`:this._headerTemplate=e.template;break;case`title`:this._titleTemplate=e.template;break;case`subtitle`:this._subtitleTemplate=e.template;break;case`content`:this._contentTemplate=e.template;break;case`footer`:this._footerTemplate=e.template;break;default:this._contentTemplate=e.template;break}})}static ɵfac=function(i){return new(i||t)};static ɵcmp=Zd({type:t,selectors:[[`p-card`]],contentQueries:function(i,n,l){if(i&1&&(Zv(l,n.headerFacet,Gn,5)(l,n.footerFacet,Kn,5)(l,n.contentTemplate,ie,4)(l,n.templates,qn,4),dc(l,ae,4)(l,oe,4)(l,re,4)(l,le,4)),i&2){fT(4);let d;of(d=sf())&&(n.headerTemplate=d.first),of(d=sf())&&(n.titleTemplate=d.first),of(d=sf())&&(n.subtitleTemplate=d.first),of(d=sf())&&(n.footerTemplate=d.first)}},hostVars:4,hostBindings:function(i,n){i&2&&(TT(n._style()),MT(n.cn(n.cx(`root`),n.styleClass())))},inputs:{header:[1,`header`],subheader:[1,`subheader`],style:[1,`style`],styleClass:[1,`styleClass`]},features:[ZT([te,{provide:ne,useExisting:t},{provide:Gi,useExisting:t}]),bS([Xs]),Pv],ngContentSelectors:ce,decls:8,vars:11,consts:[[3,`pBind`,`class`],[3,`pBind`],[4,`ngTemplateOutlet`]],template:function(i,n){i&1&&(uT(de),zS(0,se,3,4,`div`,0),$a(1,`div`,1),zS(2,fe,3,5,`div`,0),zS(3,ye,3,5,`div`,0),$a(4,`div`,1),lT(5),Fv(6,Te,1,0,`ng-container`,2),Jd(),zS(7,be,3,4,`div`,0),Jd()),i&2&&(GS(n.headerFacet()||n.headerTemplate||n._headerTemplate?0:-1),$C(),MT(n.cx(`body`)),Uv(`pBind`,n.ptm(`body`)),$C(),GS(n.header()||n.titleTemplate||n._titleTemplate?2:-1),$C(),GS(n.subheader()||n.subtitleTemplate||n._subtitleTemplate?3:-1),$C(),MT(n.cx(`content`)),Uv(`pBind`,n.ptm(`content`)),$C(2),Uv(`ngTemplateOutlet`,n.contentTemplate()||n._contentTemplate),$C(),GS(n.footerFacet()||n.footerTemplate||n._footerTemplate?7:-1))},dependencies:[eD,pM,Yn,Qs,Xs],encapsulation:2})}return t})();var Ve=(()=>{class t{static ɵfac=function(i){return new(i||t)};static ɵmod=ro({type:t});static ɵinj=Fn({imports:[Me,Yn,Qs,Yn,Qs]})}return t})();export{Ve as n,Me as t};