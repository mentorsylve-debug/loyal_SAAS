import{_ as me,d as Fe,Q as ce,m as pe,p as A,r as v,c as _,h,o as s,f,a as t,w as a,S as H,O as Te,z as y,B as _e,D as je,aT as Ue,aU as Be,aV as Re,aH as Ke,az as Me,aA as qe,aw as Ie,aB as Ve,aC as ze,l as r,t as d,ax as Ne,C as He,F as Le,e as We,b as Xe,j as Ye,g as F,I as Ge,aE as Qe,N as T,aF as Ze,ab as Je,aY as $e,E as ea,aL as aa,aM as ta,aN as na,aZ as la,b3 as oa,X as da,Y as ra,n as sa,G as ua,a$ as ia,V as ma,aX as ca,ak as pa}from"./app-BOG5ezKh.js";import{a as _a}from"./apiAdmin-DBoC2A9r.js";import{U as fa,s as ya}from"./UserSearch-C7xS4f1Y.js";import{f as ga}from"./fields-DhyVa3o7.js";import{T as va}from"./SubscriptionModuleVisibility-DH9vopzE.js";import{W as ha}from"./AddButton-C3zmjA32.js";import{P as ba}from"./AddButton-BC9E1ktH.js";import{D as ka}from"./DateTimePicker-Z5SpxRzn.js";import{A as Sa}from"./AdminPageHeader-DmATz0CC.js";import{F as Aa}from"./FormItemHeading-DJTeTD5y.js";import{A as Ca,f as Oa}from"./AddEdit-D04NW_MO.js";import{S as wa}from"./SaveOutlined-BfejBXOc.js";import{s as ie}from"./some-DhV-NMnK.js";import"./SupplierAddButton-DZmawpF8.js";import"./fields-CE_84ULI.js";import"./Upload-DYH4JnXM.js";import"./AddButton-CSYyJ7Ny.js";import"./AddEdit-DAZjIBB4.js";import"./CustomerAddButton-ACzO57nb.js";import"./UserInfo-DztTeXtR.js";import"./BarcodeGenerator-BMMj-V_I.js";import"./PrinterOutlined-DgKHq9ey.js";import"./BarcodeOutlined-C-HF1kcB.js";import"./fields-Di5yteUC.js";import"./AddEdit-Brdm81V6.js";import"./AddEdit-Bz0ejiDV.js";import"./AddEdit-CI8JzSZY.js";import"./sumBy-BcbkDjIW.js";import"./filter-Ben1TcU9.js";import"./AddEdit-D-kap1Jq.js";import"./SettingOutlined-DBG1QHPz.js";import"./AddButton-Y_5TvIlJ.js";import"./AddEdit-CVT4CiSe.js";const Pa=Fe({props:{btnType:{default:"default"},tooltip:{default:!0},customType:{default:"button"}},emits:["onAddSuccess"],components:{PlusOutlined:ce,AddEdit:Ca},setup(n,{emit:o}){const{permsArray:U}=pe(),{initData:e,addEditUrl:B,paymentType:R}=Oa(),b=A(!1),g=A("add"),C=A({...e});return{permsArray:U,visible:b,addEditType:g,addEditUrl:B,paymentType:R,formData:C,addEditSuccess:()=>{b.value=!1,C.value={...e},o("onAddSuccess")},onClose:()=>{b.value=!1},showAdd:()=>{b.value=!0}}}}),xa={key:0};function Da(n,o,U,e,B,R){const b=Te,g=v("PlusOutlined"),C=_e,D=je,O=v("AddEdit");return n.permsArray.includes(n.paymentType=="in"?"payment_in_create":"payment_out_create")||n.permsArray.includes("admin")?(s(),_("div",xa,[n.customType=="menu"?(s(),f(b,{onClick:n.showAdd,key:"payments"},{icon:a(()=>[H(n.$slots,"icon")]),default:a(()=>[H(n.$slots,"default")]),_:3},8,["onClick"])):(s(),_(y,{key:1},[n.tooltip?(s(),f(D,{key:0,placement:"topLeft",title:n.$t("payments.add"),"arrow-point-at-center":""},{default:a(()=>[t(C,{onClick:n.showAdd,class:"ml-5 no-border-radius",type:n.btnType},{icon:a(()=>[t(g)]),default:a(()=>[H(n.$slots,"default")]),_:3},8,["onClick","type"])]),_:3},8,["title"])):(s(),f(C,{key:1,onClick:n.showAdd,class:"ml-5 no-border-radius",type:n.btnType},{icon:a(()=>[t(g)]),default:a(()=>[H(n.$slots,"default")]),_:3},8,["onClick","type"]))],64)),t(O,{addEditType:n.addEditType,visible:n.visible,url:n.addEditUrl,onAddEditSuccess:n.addEditSuccess,onClosed:n.onClose,formData:n.formData,data:n.formData,pageTitle:n.$t("payments.add"),successMessage:n.$t("payments.created")},null,8,["addEditType","visible","url","onAddEditSuccess","onClosed","formData","data","pageTitle","successMessage"])])):h("v-if",!0)}const Ea=me(Pa,[["render",Da],["__file","/Users/rajeshkumawat/sites/stockifly/resources/js/main/views/stock-management/payments/AddButton.vue"]]),Fa={components:{EyeOutlined:Ie,PlusOutlined:ce,EditOutlined:qe,DeleteOutlined:Me,ExclamationCircleOutlined:Ke,SearchOutlined:Re,SaveOutlined:wa,LoadingOutlined:Be,TaxAddButton:va,WarehouseAddButton:ha,ProductAddButton:ba,DateTimePicker:ka,AdminPageHeader:Sa,UserSearch:fa,MinusSquareOutlined:Ue,FormItemHeading:Aa,PaymentModeAddButton:Ea},setup(){const{addEditRequestAdmin:n,loading:o,rules:U}=_a(),{appSetting:e,formatAmountCurrency:B,taxTypes:R,purchaseOrderStatus:b,salesOrderStatus:g,salesReturnStatus:C,purchaseReturnStatus:D,permsArray:O,selectedWarehouse:K}=pe(),{orderItemColumns:L}=ga(),{state:W,orderType:i,orderPageObject:u,selectedProducts:k,formData:S,productsAmount:X,taxes:M,fetchProducts:Y,searchValueSelected:m,quantityChanged:G,recalculateFinalTotal:Q,showDeleteConfirm:Z,taxChanged:J,editItem:P,addEditVisible:$,addEditFormData:ee,addEditFormSubmitting:j,addEditRules:ae,addEditPageTitle:te,onAddEditSubmit:I,onAddEditClose:V,inputValueChanged:z}=ya(),{t:ne}=ra(),q=A([]),N=A([]),l=sa(),c=A([]),x=A([]),fe="payment-modes?limit=10000",de="taxes?limit=10000",re="units?limit=10000",se=`warehouses?filters=id ne "${K.value.xid}"&hashable=${K.value.xid}&limit=10000`,le=A({amount:0,payment_mode_id:void 0}),oe=A([]);ua(()=>{const p=axiosAdmin.get(de),E=axiosAdmin.get(re),Ce=axiosAdmin.get(se),Oe=axiosAdmin.get(fe);Promise.all([p,E,Ce,Oe]).then(([we,Pe,xe,De])=>{M.value=we.data,N.value=Pe.data,q.value=xe.data,x.value=De.data;let Ee=ia(x.value,{name:"Cash"});le.value.payment_mode_id=Ee.xid}),i.value=="purchases"?c.value=b:i.value=="sales"?c.value=g:i.value=="sales-returns"?c.value=C:i.value=="purchase-returns"?c.value=D:i.value=="quotations"?c.value=[]:i.value=="stock-transfers"&&(c.value=g)});const ye=()=>{oe.value=[],oe.value.push(le.value);const p={...S.value,order_type:u.value.type,total:S.value.subtotal,total_items:k.value.length,product_items:k.value,pay_object:w.value,all_payments:oe.value};n({url:i.value,data:p,successMessage:ne(`${u.value.langKey}.created`),success:E=>{l.push({name:`admin.stock.${i.value}.index`})}})},ge=()=>{axiosAdmin.get(re).then(p=>{N.value=p.data})},ve=()=>{axiosAdmin.get(de).then(p=>{M.value=p.data})},he=()=>{axiosAdmin.get(se).then(p=>{q.value=p.data})},w=A([{pay_amount:0,payment_mode_id:void 0}]),be=A([]),ke=ma(()=>w.value.length==0?!1:ie(w.value,{description:""})||ie(w.value,{description:null})),ue=()=>{let p=0;return pa(w.value,E=>{p+=Number(E.pay_amount)}),{payAmount:p}},Se=()=>{w.value.push({pay_amount:0,payment_mode_id:void 0})},Ae=p=>{let E=w.value.indexOf(p);E!==-1&&w.value.splice(E,1),p.id!=""&&be.value.push(p.id),ue()};return{...ca(W),formData:S,productsAmount:X,rules:U,loading:o,warehouses:q,taxes:M,onSubmit:ye,fetchProducts:Y,searchValueSelected:m,selectedProducts:k,showDeleteConfirm:Z,quantityChanged:G,formatAmountCurrency:B,taxChanged:J,recalculateFinalTotal:Q,appSetting:e,editItem:P,orderPageObject:u,orderItemColumns:L,addEditVisible:$,addEditFormData:ee,addEditFormSubmitting:j,addEditRules:ae,addEditPageTitle:te,onAddEditSubmit:I,onAddEditClose:V,allOrderStatus:c,taxTypes:R,permsArray:O,unitAdded:ge,taxAdded:ve,warehouseAdded:he,inputValueChanged:z,addFormField:Se,removeFormField:Ae,addFormButtonStatus:ke,formFields:w,paymentModes:x,payAmountTotal:ue,payment:le}}},Ta={class:"small-text-message"},ja={style:{display:"flex"}},Ua={style:{display:"flex"}},Ba={style:{display:"flex"}},Ra={style:{display:"flex"}};function Ka(n,o,U,e,B,R){const b=v("SaveOutlined"),g=_e,C=Ne,D=v("router-link"),O=ze,K=Ve,L=v("AdminPageHeader"),W=Ge,i=Ye,u=Xe,k=Ze,S=Qe,X=v("WarehouseAddButton"),M=v("UserSearch"),Y=v("DateTimePicker"),m=We,G=v("SearchOutlined"),Q=$e,Z=v("ProductAddButton"),J=na,P=la,$=v("EditOutlined"),ee=v("DeleteOutlined"),j=ta,ae=aa,te=ea,I=oa,V=v("TaxAddButton"),z=Le,ne=He,q=v("admin-page-table-content"),N=da;return s(),_(y,null,[t(L,null,{header:a(()=>[t(C,{title:n.$t(`menu.${e.orderPageObject.menuKey}`),onBack:o[0]||(o[0]=()=>n.$router.go(-1)),class:"p-0"},{extra:a(()=>[t(g,{type:"primary",loading:e.loading,onClick:e.onSubmit,block:""},{icon:a(()=>[t(b)]),default:a(()=>[r(" "+d(n.$t("common.save")),1)]),_:1},8,["loading","onClick"])]),_:1},8,["title"])]),breadcrumb:a(()=>[t(K,{separator:"-",style:{"font-size":"12px"}},{default:a(()=>[t(O,null,{default:a(()=>[t(D,{to:{name:"admin.dashboard.index"}},{default:a(()=>[r(d(n.$t("menu.dashboard")),1)]),_:1})]),_:1}),t(O,null,{default:a(()=>[r(d(e.orderPageObject.type=="sales"||e.orderPageObject.type=="sales-returns"||e.orderPageObject.type=="quotations"?n.$t("menu.sales"):n.$t("menu.purchases")),1)]),_:1}),t(O,null,{default:a(()=>[t(D,{to:{name:`admin.stock.${e.orderPageObject.type}.index`}},{default:a(()=>[r(d(n.$t(`menu.${e.orderPageObject.menuKey}`)),1)]),_:1},8,["to"])]),_:1}),t(O,null,{default:a(()=>[r(d(n.$t("common.create")),1)]),_:1})]),_:1})]),_:1}),t(q,null,{default:a(()=>[t(ne,{class:"page-content-container mt-20 mb-20"},{default:a(()=>[t(z,{layout:"vertical"},{default:a(()=>[t(m,{gutter:16},{default:a(()=>[t(u,{xs:24,sm:24,md:8,lg:8},{default:a(()=>[t(i,{label:n.$t("stock.invoice_number"),name:"invoice_number",help:e.rules.invoice_number?e.rules.invoice_number.message:null,validateStatus:e.rules.invoice_number?"error":null},{default:a(()=>[t(W,{value:e.formData.invoice_number,"onUpdate:value":o[1]||(o[1]=l=>e.formData.invoice_number=l),placeholder:n.$t("common.placeholder_default_text",[n.$t("stock.invoice_number")])},null,8,["value","placeholder"]),F("small",Ta,d(n.$t("stock.invoie_number_blank")),1)]),_:1},8,["label","help","validateStatus"])]),_:1}),e.orderPageObject.type=="stock-transfers"?(s(),f(u,{key:0,xs:24,sm:24,md:8,lg:8},{default:a(()=>[t(i,{label:n.$t(`${e.orderPageObject.langKey}.warehouse`),name:"warehouse_id",help:e.rules.warehouse_id?e.rules.warehouse_id.message:null,validateStatus:e.rules.warehouse_id?"error":null,class:"required"},{default:a(()=>[F("span",ja,[t(S,{value:e.formData.warehouse_id,"onUpdate:value":o[2]||(o[2]=l=>e.formData.warehouse_id=l),placeholder:n.$t("common.select_default_text",[n.$t(`${e.orderPageObject.langKey}.warehouse`)]),allowClear:!0,optionFilterProp:"title","show-search":""},{default:a(()=>[(s(!0),_(y,null,T(e.warehouses,l=>(s(),f(k,{key:l.xid,value:l.xid,title:l.name},{default:a(()=>[r(d(l.name),1)]),_:2},1032,["value","title"]))),128))]),_:1},8,["value","placeholder"]),t(X,{onOnAddSuccess:e.warehouseAdded},null,8,["onOnAddSuccess"])])]),_:1},8,["label","help","validateStatus"])]),_:1})):(s(),f(u,{key:1,xs:24,sm:24,md:8,lg:8},{default:a(()=>[t(M,{orderPageObject:e.orderPageObject,rules:e.rules,usersList:[],editOrderDisable:!1,onOnSuccess:o[3]||(o[3]=l=>e.formData.user_id=l)},null,8,["orderPageObject","rules"]),h(` <a-form-item
                        :label="$t(\`\${orderPageObject.langKey}.user\`)"
                        name="user_id"
                        :help="rules.user_id ? rules.user_id.message : null"
                        :validateStatus="rules.user_id ? 'error' : null"
                        class="required"
                    >
                        <span style="display: flex">
                            <a-select
                                v-model:value="formData.user_id"
                                :placeholder="
                                    $t('common.select_default_text', [
                                        $t(\`\${orderPageObject.langKey}.user\`),
                                    ])
                                "
                                :allowClear="true"
                                optionFilterProp="title"
                                show-search
                            >
                                <a-select-option
                                    v-for="user in users"
                                    :key="user.xid"
                                    :value="user.xid"
                                    :title="user.name"
                                >
                                    {{ user.name }}
                                    <span v-if="user.phone && user.phone != ''">
                                        <br />
                                        {{ user.phone }}
                                    </span>
                                </a-select-option>
                            </a-select>
                            <SupplierAddButton
                                v-if="orderPageObject.userType == 'suppliers'"
                                @onAddSuccess="userAdded"
                            />
                            <CustomerAddButton v-else @onAddSuccess="userAdded" />
                        </span>
                    </a-form-item> `)]),_:1})),t(u,{xs:24,sm:24,md:8,lg:8},{default:a(()=>[t(i,{label:n.$t(`${e.orderPageObject.langKey}.${e.orderPageObject.langKey}_date`),name:"order_date",help:e.rules.order_date?e.rules.order_date.message:null,validateStatus:e.rules.order_date?"error":null,class:"required"},{default:a(()=>[t(Y,{dateTime:e.formData.order_date,onDateTimeChanged:o[4]||(o[4]=l=>e.formData.order_date=l)},null,8,["dateTime"])]),_:1},8,["label","help","validateStatus"])]),_:1})]),_:1}),t(m,{gutter:16},{default:a(()=>[t(u,{xs:24,sm:24,md:24,lg:24},{default:a(()=>[t(i,{label:n.$t("product.product"),name:"orderSearchTerm",help:e.rules.product_items?e.rules.product_items.message:null,validateStatus:e.rules.product_items?"error":null},{default:a(()=>[F("span",Ua,[t(S,{value:null,searchValue:n.orderSearchTerm,"show-search":"","filter-option":!1,placeholder:n.$t("product.search_scan_product"),style:{width:"100%"},"not-found-content":n.productFetching?void 0:null,onSearch:o[5]||(o[5]=l=>{n.orderSearchTerm=l,e.fetchProducts(l)}),size:"large","option-label-prop":"label",onFocus:o[6]||(o[6]=l=>n.products=[]),onSelect:e.searchValueSelected,onInputKeyDown:e.inputValueChanged},Je({suffixIcon:a(()=>[t(G)]),default:a(()=>[(s(!0),_(y,null,T(n.products,l=>(s(),f(k,{key:l.xid,value:l.xid,label:l.name,product:l},{default:a(()=>[r(" => "+d(l.name),1)]),_:2},1032,["value","label","product"]))),128))]),_:2},[n.productFetching?{name:"notFoundContent",fn:a(()=>[t(Q,{size:"small"})]),key:"0"}:void 0]),1032,["searchValue","placeholder","not-found-content","onSelect","onInputKeyDown"]),t(Z,{size:"large"})])]),_:1},8,["label","help","validateStatus"])]),_:1})]),_:1}),t(m,{gutter:16},{default:a(()=>[t(u,{xs:24,sm:24,md:24,lg:24},{default:a(()=>[t(te,{"row-key":l=>l.xid,dataSource:e.selectedProducts,columns:e.orderItemColumns,pagination:!1},{bodyCell:a(({column:l,record:c})=>[l.dataIndex==="name"?(s(),_(y,{key:0},[r(d(c.name)+" ",1),o[19]||(o[19]=F("br",null,null,-1)),F("small",null,[c.product_type!="service"?(s(),f(J,{key:0,code:""},{default:a(()=>[r(d(n.$t("product.avl_qty"))+" "+d(`${c.stock_quantity}${c.unit_short_name}`),1)]),_:2},1024)):h("v-if",!0)])],64)):h("v-if",!0),l.dataIndex==="unit_quantity"?(s(),f(P,{key:1,id:"inputNumber",value:c.quantity,"onUpdate:value":x=>c.quantity=x,onChange:x=>e.quantityChanged(c),min:0},null,8,["value","onUpdate:value","onChange"])):h("v-if",!0),l.dataIndex==="single_unit_price"?(s(),_(y,{key:2},[r(d(e.formatAmountCurrency(c.single_unit_price)),1)],64)):h("v-if",!0),l.dataIndex==="total_discount"?(s(),_(y,{key:3},[r(d(e.formatAmountCurrency(c.total_discount)),1)],64)):h("v-if",!0),l.dataIndex==="total_tax"?(s(),_(y,{key:4},[r(d(e.formatAmountCurrency(c.total_tax)),1)],64)):h("v-if",!0),l.dataIndex==="subtotal"?(s(),_(y,{key:5},[r(d(e.formatAmountCurrency(c.subtotal)),1)],64)):h("v-if",!0),l.dataIndex==="action"?(s(),_(y,{key:6},[t(g,{type:"primary",onClick:x=>e.editItem(c),style:{"margin-left":"4px"}},{icon:a(()=>[t($)]),_:2},1032,["onClick"]),t(g,{type:"primary",onClick:x=>e.showDeleteConfirm(c),style:{"margin-left":"4px"}},{icon:a(()=>[t(ee)]),_:2},1032,["onClick"])],64)):h("v-if",!0)]),summary:a(()=>[t(ae,null,{default:a(()=>[t(j,{"col-span":4}),t(j,null,{default:a(()=>[r(d(n.$t("product.subtotal")),1)]),_:1}),t(j,null,{default:a(()=>[r(d(e.formatAmountCurrency(e.productsAmount.tax)),1)]),_:1}),t(j,{"col-span":2},{default:a(()=>[r(d(e.formatAmountCurrency(e.productsAmount.subtotal)),1)]),_:1})]),_:1})]),_:1},8,["row-key","dataSource","columns"])]),_:1})]),_:1}),t(m,{gutter:16,class:"mt-30"},{default:a(()=>[t(u,{xs:24,sm:24,md:16,lg:16},{default:a(()=>[t(m,{gutter:16},{default:a(()=>[t(u,{xs:24,sm:24,md:24,lg:24},{default:a(()=>[t(i,{label:n.$t("warehouse.terms_condition"),name:"terms_condition",help:e.rules.terms_condition?e.rules.terms_condition.message:null,validateStatus:e.rules.terms_condition?"error":null},{default:a(()=>[t(I,{value:e.formData.terms_condition,"onUpdate:value":o[7]||(o[7]=l=>e.formData.terms_condition=l),placeholder:n.$t("warehouse.terms_condition"),"auto-size":{minRows:2,maxRows:3}},null,8,["value","placeholder"])]),_:1},8,["label","help","validateStatus"])]),_:1})]),_:1}),t(m,{gutter:16},{default:a(()=>[t(u,{xs:24,sm:24,md:24,lg:24},{default:a(()=>[t(i,{label:n.$t("stock.notes"),name:"notes",help:e.rules.notes?e.rules.notes.message:null,validateStatus:e.rules.notes?"error":null},{default:a(()=>[t(I,{value:e.formData.notes,"onUpdate:value":o[8]||(o[8]=l=>e.formData.notes=l),placeholder:n.$t("stock.notes"),"auto-size":{minRows:2,maxRows:3}},null,8,["value","placeholder"])]),_:1},8,["label","help","validateStatus"])]),_:1})]),_:1})]),_:1}),t(u,{xs:24,sm:24,md:8,lg:8},{default:a(()=>[e.orderPageObject.type!="quotations"?(s(),f(m,{key:0,gutter:16},{default:a(()=>[t(u,{xs:24,sm:24,md:24,lg:24},{default:a(()=>[t(i,{label:n.$t("stock.status"),name:"order_status",help:e.rules.order_status?e.rules.order_status.message:null,validateStatus:e.rules.order_status?"error":null,class:"required"},{default:a(()=>[t(S,{value:e.formData.order_status,"onUpdate:value":o[9]||(o[9]=l=>e.formData.order_status=l),placeholder:n.$t("common.select_default_text",[n.$t("stock.status")]),allowClear:!0},{default:a(()=>[(s(!0),_(y,null,T(e.allOrderStatus,l=>(s(),f(k,{key:l.key,value:l.key},{default:a(()=>[r(d(l.value),1)]),_:2},1032,["value"]))),128))]),_:1},8,["value","placeholder"])]),_:1},8,["label","help","validateStatus"])]),_:1})]),_:1})):h("v-if",!0),t(m,{gutter:16},{default:a(()=>[t(u,{xs:24,sm:24,md:24,lg:24},{default:a(()=>[t(i,{label:n.$t("stock.order_tax"),name:"tax_id",help:e.rules.tax_id?e.rules.tax_id.message:null,validateStatus:e.rules.tax_id?"error":null},{default:a(()=>[F("span",Ba,[t(S,{value:e.formData.tax_id,"onUpdate:value":o[10]||(o[10]=l=>e.formData.tax_id=l),placeholder:n.$t("common.select_default_text",[n.$t("stock.order_tax")]),allowClear:!0,onChange:e.taxChanged,optionFilterProp:"title","show-search":""},{default:a(()=>[(s(!0),_(y,null,T(e.taxes,l=>(s(),f(k,{key:l.xid,value:l.xid,title:l.name,tax:l},{default:a(()=>[r(d(l.name)+" ("+d(l.rate)+"%) ",1)]),_:2},1032,["value","title","tax"]))),128))]),_:1},8,["value","placeholder","onChange"]),t(V,{onOnAddSuccess:e.taxAdded},null,8,["onOnAddSuccess"])])]),_:1},8,["label","help","validateStatus"])]),_:1})]),_:1}),t(m,{gutter:16},{default:a(()=>[t(u,{xs:24,sm:24,md:24,lg:24},{default:a(()=>[t(i,{label:n.$t("stock.discount"),name:"discount",help:e.rules.discount?e.rules.discount.message:null,validateStatus:e.rules.discount?"error":null},{default:a(()=>[t(P,{value:e.formData.discount,"onUpdate:value":o[11]||(o[11]=l=>e.formData.discount=l),placeholder:n.$t("common.placeholder_default_text",[n.$t("stock.discount")]),onChange:e.recalculateFinalTotal,min:"0",style:{width:"100%"}},{addonBefore:a(()=>[r(d(e.appSetting.currency.symbol),1)]),_:1},8,["value","placeholder","onChange"])]),_:1},8,["label","help","validateStatus"])]),_:1})]),_:1}),t(m,{gutter:16},{default:a(()=>[t(u,{xs:24,sm:24,md:24,lg:24},{default:a(()=>[t(i,{label:n.$t("stock.shipping"),name:"shipping",help:e.rules.shipping?e.rules.shipping.message:null,validateStatus:e.rules.shipping?"error":null},{default:a(()=>[t(P,{value:e.formData.shipping,"onUpdate:value":o[12]||(o[12]=l=>e.formData.shipping=l),placeholder:n.$t("common.placeholder_default_text",[n.$t("stock.shipping")]),onChange:e.recalculateFinalTotal,min:"0",style:{width:"100%"}},{addonBefore:a(()=>[r(d(e.appSetting.currency.symbol),1)]),_:1},8,["value","placeholder","onChange"])]),_:1},8,["label","help","validateStatus"])]),_:1})]),_:1}),e.orderPageObject.type=="sales"||e.orderPageObject.type=="sales-returns"||e.orderPageObject.type=="purchases"||e.orderPageObject.type=="purchase-returns"?(s(),f(m,{key:1,gutter:16},{default:a(()=>[t(u,{xs:24,sm:24,md:24,lg:24},{default:a(()=>[t(i,{label:n.$t("stock.paid_payment"),name:"paid_payment",help:e.rules.paid_payment?e.rules.paid_payment.message:null,validateStatus:e.rules.paid_payment?"error":null},{default:a(()=>[t(P,{value:e.payment.amount,"onUpdate:value":o[14]||(o[14]=l=>e.payment.amount=l),placeholder:n.$t("common.placeholder_default_text",[n.$t("stock.paid_payment")]),min:"0",style:{width:"100%"}},{addonBefore:a(()=>[r(d(e.appSetting.currency.symbol),1)]),addonAfter:a(()=>[t(S,{value:e.payment.payment_mode_id,"onUpdate:value":o[13]||(o[13]=l=>e.payment.payment_mode_id=l),style:{width:"120px"}},{default:a(()=>[(s(!0),_(y,null,T(e.paymentModes,l=>(s(),f(k,{key:l.xid,value:l.xid},{default:a(()=>[r(d(l.name),1)]),_:2},1032,["value"]))),128))]),_:1},8,["value"])]),_:1},8,["value","placeholder"])]),_:1},8,["label","help","validateStatus"])]),_:1})]),_:1})):h("v-if",!0),h(` <div
                            v-if="
                                $t(\`\${orderPageObject.langKey}\`) ==
                                    'sales' ||
                                $t(\`\${orderPageObject.langKey}\`) ==
                                    'sales_returns' ||
                                $t(\`\${orderPageObject.langKey}\`) ==
                                    'purchase' ||
                                $t(\`\${orderPageObject.langKey}\`) ==
                                    'purchase_returns'
                            "
                        >
                            <form-item-heading>
                                {{ $t(\`\${orderPageObject.langKey}.add_pay\`) }}
                            </form-item-heading>
                            <a-row :gutter="16" v-if="formFields.length != 0">
                                <a-col :xs="24" :sm="24" :md="24" :lg="24">
                                    <span
                                        style="
                                            font-weight: bold;
                                            font-size: 15px;
                                        "
                                        >Total Amount:&nbsp;
                                        {{ formatAmountCurrency(payAmountTotal().payAmount) }}</span
                                    ><br />
                                </a-col>
                            </a-row>
                            <a-row
                                :gutter="16"
                                v-for="(formField, index) in formFields"
                                :key="formField.id"
                                style="display: flex; align-items: center"
                            >
                                <a-col :xs="24" :sm="24" :md="11" :lg="11">
                                    <a-form-item
                                        :label="
                                            $t(
                                                \`\${orderPageObject.langKey}.pay_amount\`
                                            )
                                        "
                                        name="pay_amount"
                                        :help="
                                            rules.payment_mode_id
                                                ? rules.payment_mode_id.message
                                                : null
                                        "
                                        :validateStatus="
                                            rules.payment_mode_id
                                                ? 'error'
                                                : null
                                        "
                                        class="required"
                                    >
                                        <a-input
                                            v-model:value="formField.pay_amount"
                                            @change="payAmountTotal"
                                            :placeholder="
                                                $t(
                                                    'common.placeholder_default_text',
                                                    [
                                                        $t(
                                                            \`\${orderPageObject.langKey}.pay_amount\`
                                                        ),
                                                    ]
                                                )
                                            "
                                        />
                                    </a-form-item>
                                </a-col>
                                <a-col :xs="24" :sm="24" :md="10" :lg="10">
                                    <a-form-item
                                        :label="
                                            $t(
                                                \`\${orderPageObject.langKey}.payment_mode\`
                                            )
                                        "
                                        name="payment_mode_id"
                                        :help="
                                            rules.payment_mode_id
                                                ? rules.payment_mode_id.message
                                                : null
                                        "
                                        :validateStatus="
                                            rules.payment_mode_id
                                                ? 'error'
                                                : null
                                        "
                                        class="required"
                                    >
                                        <span style="display: flex">
                                            <a-select
                                                v-model:value="
                                                    formField.payment_mode_id
                                                "
                                                :placeholder="
                                                    $t(
                                                        'common.select_default_text',
                                                        [
                                                            $t(
                                                                \`\${orderPageObject.langKey}.payment_mode\`
                                                            ),
                                                        ]
                                                    )
                                                "
                                                :allowClear="true"
                                                optionFilterProp="title"
                                                show-search
                                            >
                                                <a-select-option
                                                    v-for="paymentMode in paymentModes"
                                                    :key="paymentMode.xid"
                                                    :value="paymentMode.xid"
                                                    :title="paymentMode.name"
                                                >
                                                    {{ paymentMode.name }}
                                                </a-select-option>
                                            </a-select>
                                            <PaymentModeAddButton
                                                @onAddSuccess="paymentModeAdded"
                                            />
                                        </span>
                                    </a-form-item>
                                </a-col>
                                <a-col
                                    :span="1"
                                    style="margin-top: 7px; margin-left: 18px"
                                >
                                    <MinusSquareOutlined
                                        @click="removeFormField(formField)"
                                    />
                                </a-col>
                            </a-row>

                            <a-col :xs="24" :sm="24" :md="8" :lg="8">
                                <a-form-item>
                                    <a-button
                                        type="primary"
                                        block
                                        @click="addFormField"
                                        :disabled="addFormButtonStatus"
                                    >
                                        <PlusOutlined />

                                        {{
                                            $t(
                                                \`\${orderPageObject.langKey}.add_pay\`
                                            )
                                        }}
                                    </a-button>
                                </a-form-item>
                            </a-col>
                        </div> `),t(m,{gutter:16,class:"mt-10"},{default:a(()=>[t(u,{xs:12,sm:12,md:12,lg:12},{default:a(()=>[r(d(n.$t("stock.order_tax")),1)]),_:1}),t(u,{xs:12,sm:12,md:12,lg:12},{default:a(()=>[r(d(e.formatAmountCurrency(e.formData.tax_amount)),1)]),_:1})]),_:1}),t(m,{gutter:16,class:"mt-10"},{default:a(()=>[t(u,{xs:12,sm:12,md:12,lg:12},{default:a(()=>[r(d(n.$t("stock.discount")),1)]),_:1}),t(u,{xs:12,sm:12,md:12,lg:12},{default:a(()=>[r(d(e.formatAmountCurrency(e.formData.discount)),1)]),_:1})]),_:1}),t(m,{gutter:16,class:"mt-10"},{default:a(()=>[t(u,{xs:12,sm:12,md:12,lg:12},{default:a(()=>[r(d(n.$t("stock.shipping")),1)]),_:1}),t(u,{xs:12,sm:12,md:12,lg:12},{default:a(()=>[r(d(e.formatAmountCurrency(e.formData.shipping)),1)]),_:1})]),_:1}),t(m,{gutter:16,class:"mt-10"},{default:a(()=>[t(u,{xs:12,sm:12,md:12,lg:12},{default:a(()=>[r(d(n.$t("stock.grand_total")),1)]),_:1}),t(u,{xs:12,sm:12,md:12,lg:12},{default:a(()=>[r(d(e.formatAmountCurrency(e.formData.subtotal)),1)]),_:1})]),_:1}),t(m,{gutter:16,class:"mt-20 mb-20"},{default:a(()=>[t(g,{type:"primary",loading:e.loading,onClick:e.onSubmit,block:""},{icon:a(()=>[t(b)]),default:a(()=>[r(" "+d(n.$t("common.save")),1)]),_:1},8,["loading","onClick"])]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})]),_:1}),t(N,{open:e.addEditVisible,closable:!1,centered:!0,title:e.addEditPageTitle,onOk:e.onAddEditSubmit},{footer:a(()=>[t(g,{key:"submit",type:"primary",loading:e.addEditFormSubmitting,onClick:e.onAddEditSubmit},{icon:a(()=>[t(b)]),default:a(()=>[r(" "+d(n.$t("common.update")),1)]),_:1},8,["loading","onClick"]),t(g,{key:"back",onClick:e.onAddEditClose},{default:a(()=>[r(d(n.$t("common.cancel")),1)]),_:1},8,["onClick"])]),default:a(()=>[t(z,{layout:"vertical"},{default:a(()=>[t(m,{gutter:16},{default:a(()=>[t(u,{xs:24,sm:24,md:24,lg:24},{default:a(()=>[t(i,{label:n.$t("product.unit_price"),name:"unit_price",help:e.addEditRules.unit_price?e.addEditRules.unit_price.message:null,validateStatus:e.addEditRules.unit_price?"error":null},{default:a(()=>[t(P,{value:e.addEditFormData.unit_price,"onUpdate:value":o[15]||(o[15]=l=>e.addEditFormData.unit_price=l),placeholder:n.$t("common.placeholder_default_text",[n.$t("product.unit_price")]),min:"0",style:{width:"100%"}},{addonBefore:a(()=>[r(d(e.appSetting.currency.symbol),1)]),_:1},8,["value","placeholder"])]),_:1},8,["label","help","validateStatus"])]),_:1})]),_:1}),t(m,{gutter:16},{default:a(()=>[t(u,{xs:24,sm:24,md:24,lg:24},{default:a(()=>[t(i,{label:n.$t("product.discount"),name:"discount_rate",help:e.addEditRules.discount_rate?e.addEditRules.discount_rate.message:null,validateStatus:e.addEditRules.discount_rate?"error":null},{default:a(()=>[t(P,{value:e.addEditFormData.discount_rate,"onUpdate:value":o[16]||(o[16]=l=>e.addEditFormData.discount_rate=l),placeholder:n.$t("common.placeholder_default_text",[n.$t("product.discount")]),min:"0",style:{width:"100%"}},{addonAfter:a(()=>o[20]||(o[20]=[r("%")])),_:1},8,["value","placeholder"])]),_:1},8,["label","help","validateStatus"])]),_:1})]),_:1}),t(m,{gutter:16},{default:a(()=>[t(u,{xs:24,sm:24,md:24,lg:24},{default:a(()=>[t(i,{label:n.$t("product.tax"),name:"tax_id",help:e.addEditRules.tax_id?e.addEditRules.tax_id.message:null,validateStatus:e.addEditRules.tax_id?"error":null},{default:a(()=>[F("span",Ra,[t(S,{value:e.addEditFormData.tax_id,"onUpdate:value":o[17]||(o[17]=l=>e.addEditFormData.tax_id=l),placeholder:n.$t("common.select_default_text",[n.$t("product.tax")]),allowClear:!0,optionFilterProp:"title","show-search":""},{default:a(()=>[(s(!0),_(y,null,T(e.taxes,l=>(s(),f(k,{key:l.xid,value:l.xid,title:l.name},{default:a(()=>[r(d(l.name)+" ("+d(l.rate)+"%) ",1)]),_:2},1032,["value","title"]))),128))]),_:1},8,["value","placeholder"]),t(V,{onOnAddSuccess:e.taxAdded},null,8,["onOnAddSuccess"])])]),_:1},8,["label","help","validateStatus"])]),_:1})]),_:1}),t(m,{gutter:16},{default:a(()=>[t(u,{xs:24,sm:24,md:24,lg:24},{default:a(()=>[t(i,{label:n.$t("product.tax_type"),name:"tax_type",help:e.addEditRules.tax_type?e.addEditRules.tax_type.message:null,validateStatus:e.addEditRules.tax_type?"error":null},{default:a(()=>[t(S,{value:e.addEditFormData.tax_type,"onUpdate:value":o[18]||(o[18]=l=>e.addEditFormData.tax_type=l),placeholder:n.$t("common.select_default_text",[n.$t("product.tax_type")]),allowClear:!0},{default:a(()=>[(s(!0),_(y,null,T(e.taxTypes,l=>(s(),f(k,{key:l.key,value:l.key},{default:a(()=>[r(d(l.value),1)]),_:2},1032,["value"]))),128))]),_:1},8,["value","placeholder"])]),_:1},8,["label","help","validateStatus"])]),_:1})]),_:1})]),_:1})]),_:1},8,["open","title","onOk"])],64)}const gt=me(Fa,[["render",Ka],["__file","/Users/rajeshkumawat/sites/stockifly/resources/js/main/views/stock-management/purchases/Create.vue"]]);export{gt as default};
