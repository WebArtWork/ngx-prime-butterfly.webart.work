import{B as M,Bt as cc,En as ly,Er as zS,Fn as o$,Hn as pM,It as bS,Ln as of,Nt as aT,Ot as Zv,P as Jd,Qn as ro,S as GS,Tt as Zd,Ut as dc,V as MT,Vn as p,Y as Pv,Yt as eD,_ as E,an as fT,b as Fv,bn as lT,dr as uT,i as $a,ln as gc,n as $C,pr as uc,rn as fM,rr as sf,st as Uv,vn as jT,wt as ZT,y as Fn,yn as ki,zn as om}from"./chunk-CREzfLYf.js";import{a as Gi,at as qn,j as Yn,k as Xs,r as Bs,vt as z}from"./chunk-BBx2uEls.js";var U=`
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
`;var Y=[`icon`];var Z=[`*`];function ee(e,s){if(e&1&&uc(0,`span`,3),e&2){let t=aT(2);MT(t.cx(`icon`)),Uv(`ngClass`,t.icon())(`pBind`,t.ptm(`icon`))}}function te(e,s){if(e&1&&zS(0,ee,1,4,`span`,2),e&2)GS(aT().icon()?0:-1)}function ne(e,s){}function oe(e,s){e&1&&Fv(0,ne,0,0,`ng-template`)}function ie(e,s){if(e&1&&($a(0,`span`,4),Fv(1,oe,1,0,null,5),Jd()),e&2){let t=aT();MT(t.cx(`icon`)),Uv(`pBind`,t.ptm(`icon`)),$C(),Uv(`ngTemplateOutlet`,t.iconTemplate||t._iconTemplate)}}var ae={root:({instance:e})=>[`p-tag p-component`,{"p-tag-info":e.severity===`info`,"p-tag-success":e.severity===`success`,"p-tag-warn":e.severity===`warn`,"p-tag-danger":e.severity===`danger`,"p-tag-secondary":e.severity===`secondary`,"p-tag-contrast":e.severity===`contrast`,"p-tag-rounded":e.rounded}],icon:`p-tag-icon`,label:`p-tag-label`};var W=(()=>{class e extends z{name=`tag`;style=U;classes=ae;static ɵfac=(()=>{let t;return function(n){return(t||(t=om(e)))(n||e)}})();static ɵprov=M({token:e,factory:e.ɵfac})}return e})();var X=new E(`TAG_INSTANCE`);var re=(()=>{class e extends Bs{componentName=`Tag`;$pcTag=p(X,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=p(Xs,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}styleClass=gc();severity=gc();value=gc();icon=gc();rounded=gc(!1,{transform:ki});iconTemplate;templates=o$(qn);_iconTemplate;_componentStyle=p(W);onAfterContentInit(){this.templates()?.forEach(t=>{t.getType()===`icon`&&(this._iconTemplate=t.template)})}get dataP(){return this.cn({rounded:this.rounded(),[this.severity()]:this.severity()})}static ɵfac=(()=>{let t;return function(n){return(t||(t=om(e)))(n||e)}})();static ɵcmp=Zd({type:e,selectors:[[`p-tag`]],contentQueries:function(o,n,C){if(o&1&&(Zv(C,n.templates,qn,4),dc(C,Y,4)),o&2){fT();let _;of(_=sf())&&(n.iconTemplate=_.first)}},hostVars:3,hostBindings:function(o,n){o&2&&(cc(`data-p`,n.dataP),MT(n.cn(n.cx(`root`),n.styleClass())))},inputs:{styleClass:[1,`styleClass`],severity:[1,`severity`],value:[1,`value`],icon:[1,`icon`],rounded:[1,`rounded`]},features:[ZT([W,{provide:X,useExisting:e},{provide:Gi,useExisting:e}]),bS([Xs]),Pv],ngContentSelectors:Z,decls:5,vars:6,consts:[[`aria-hidden`,`true`,3,`class`,`pBind`],[3,`pBind`],[`aria-hidden`,`true`,3,`class`,`ngClass`,`pBind`],[`aria-hidden`,`true`,3,`ngClass`,`pBind`],[`aria-hidden`,`true`,3,`pBind`],[4,`ngTemplateOutlet`]],template:function(o,n){o&1&&(uT(),lT(0),zS(1,te,1,1),zS(2,ie,2,4,`span`,0),$a(3,`span`,1),jT(4),Jd()),o&2&&($C(),GS(!n.iconTemplate&&!n._iconTemplate?1:-1),$C(),GS(n.iconTemplate||n._iconTemplate?2:-1),$C(),MT(n.cx(`label`)),Uv(`pBind`,n.ptm(`label`)),$C(),ly(n.value()))},dependencies:[eD,fM,pM,Yn,Xs],encapsulation:2})}return e})();var ke=(()=>{class e{static ɵfac=function(o){return new(o||e)};static ɵmod=ro({type:e});static ɵinj=Fn({imports:[re,Yn,Yn]})}return e})();export{re as n,ke as t};