import{Bi as v_,Bn as ED,Cn as z,Di as pm,Et as Qs,Fn as Bn,Ft as Vs,Ii as tv,Ir as WM,Jn as GM,Kn as Fi,Mi as rv,Nr as V$,On as $T,Pi as so,Pr as VT,Qr as cf,Rn as Df,Tn as zn,Vi as vf,Vr as Za,Wr as aT,Xr as c_,ar as M_,bt as Ki,ci as hc,ir as MT,ji as qT,li as hf,lr as Nv,ni as fc,oi as gc,pi as iv,qr as bb,rr as Li,ta as zT,ui as hv,vr as R,wi as p,yr as RT,zi as v,zt as Yn}from"./main-4ARBZ2UA.js";var X=`
    .p-tag {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: dt('tag.primary.background');
        color: dt('tag.primary.color');
        font-size: dt('tag.font.size');
        font-weight: dt('tag.font.weight');
        padding: dt('tag.padding');
        border-radius: dt('tag.border.radius');
        gap: dt('tag.gap');
    }

    .p-tag-icon {
        font-size: dt('tag.icon.size');
        width: dt('tag.icon.size');
        height: dt('tag.icon.size');
    }

    .p-tag-rounded {
        border-radius: dt('tag.rounded.border.radius');
    }

    .p-tag-success {
        background: dt('tag.success.background');
        color: dt('tag.success.color');
    }

    .p-tag-info {
        background: dt('tag.info.background');
        color: dt('tag.info.color');
    }

    .p-tag-warn {
        background: dt('tag.warn.background');
        color: dt('tag.warn.color');
    }

    .p-tag-danger {
        background: dt('tag.danger.background');
        color: dt('tag.danger.color');
    }

    .p-tag-secondary {
        background: dt('tag.secondary.background');
        color: dt('tag.secondary.color');
    }

    .p-tag-contrast {
        background: dt('tag.contrast.background');
        color: dt('tag.contrast.color');
    }
`;var ie={root:({instance:e})=>[`p-tag p-component`,{"p-tag-info":e.severity===`info`,"p-tag-success":e.severity===`success`,"p-tag-warn":e.severity===`warn`,"p-tag-danger":e.severity===`danger`,"p-tag-secondary":e.severity===`secondary`,"p-tag-contrast":e.severity===`contrast`,"p-tag-rounded":e.rounded}],icon:`p-tag-icon`,label:`p-tag-label`};var Y=(()=>{class e extends z{name=`tag`;style=X;classes=ie;static ɵfac=(()=>{let i;return function(d){return(i||(i=pm(e)))(d||e)}})();static ɵprov=R({token:e,factory:e.ɵfac})}return e})();var Z=new v(`TAG_INSTANCE`);var oe=(()=>{class e extends Vs{componentName=`Tag`;$pcTag=p(Z,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=p(Qs,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}styleClass=Li();severity=Li();value=Li();icon=Li();rounded=Li(!1,{transform:Fi});iconTemplate;templates=V$(Yn);_iconTemplate;_componentStyle=p(Y);onAfterContentInit(){this.templates()?.forEach(i=>{i.getType()===`icon`&&(this._iconTemplate=i.template)})}get dataP(){return this.cn({rounded:this.rounded(),[this.severity()]:this.severity()})}static ɵfac=(()=>{let i;return function(d){return(i||(i=pm(e)))(d||e)}})();static ɵcmp=(function(){let i=[`icon`],s=[`*`];function d(n,a){if(n&1&&hc(0,`span`,3),n&2){let t=VT(2);c_(t.cx(`icon`)),iv(`ngClass`,t.icon())(`pBind`,t.ptm(`icon`))}}function ee(n,a){if(n&1&&MT(0,d,1,4,`span`,2),n&2){let t=VT();RT(t.icon()?0:-1)}}function te(n,a){}function ne(n,a){n&1&&rv(0,te,0,0,`ng-template`)}function ae(n,a){if(n&1&&(Za(0,`span`,4),rv(1,ne,1,0,null,5),hf()),n&2){let t=VT();c_(t.cx(`icon`)),iv(`pBind`,t.ptm(`icon`)),bb(),iv(`ngTemplateOutlet`,t.iconTemplate||t._iconTemplate)}}return cf({type:e,selectors:[[`p-tag`]],contentQueries:function(a,t,_){if(a&1&&(hv(_,t.templates,Yn,4),gc(_,i,4)),a&2){qT();let M;vf(M=Df())&&(t.iconTemplate=M.first)}},hostVars:3,hostBindings:function(a,t){a&2&&(fc(`data-p`,t.dataP),c_(t.cn(t.cx(`root`),t.styleClass())))},inputs:{styleClass:[1,`styleClass`],severity:[1,`severity`],value:[1,`value`],icon:[1,`icon`],rounded:[1,`rounded`]},features:[M_([Y,{provide:Z,useExisting:e},{provide:Ki,useExisting:e}]),aT([Qs]),tv],ngContentSelectors:s,decls:5,vars:6,consts:[[`aria-hidden`,`true`,3,`class`,`pBind`],[3,`pBind`],[`aria-hidden`,`true`,3,`class`,`ngClass`,`pBind`],[`aria-hidden`,`true`,3,`ngClass`,`pBind`],[`aria-hidden`,`true`,3,`pBind`],[4,`ngTemplateOutlet`]],template:function(a,t){a&1&&($T(),zT(0),MT(1,ee,1,1),MT(2,ae,2,4,`span`,0),Za(3,`span`,1),v_(4),hf()),a&2&&(bb(),RT(!t.iconTemplate&&!t._iconTemplate?1:-1),bb(),RT(t.iconTemplate||t._iconTemplate?2:-1),bb(),c_(t.cx(`label`)),iv(`pBind`,t.ptm(`label`)),bb(),Nv(t.value()))},dependencies:[ED,GM,WM,zn,Qs],encapsulation:2})})()}return e})();var xe=(()=>{class e{static ɵfac=function(s){return new(s||e)};static ɵmod=so({type:e});static ɵinj=Bn({imports:[oe,zn,zn]})}return e})();export{xe as n,oe as t};