import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'},M={e:'#NAME?'};
const fin=x=>isFinite(x)?x:U;
const rk=v=>v-0===v?0:v+''===v?1:2;
const N=v=>{if(v?.e||v==null)return v??0;if(v-0===v)return v;if(v===!!v)return+v;const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[1]/(m[2]?100:1):V};
const T=v=>v+''===v?v:v==null?'':v?.e?v:v===!!v?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>{if(v?.e||v==null)return v??false;if(v===!!v)return v;if(v-0===v)return v!=0;return/^true$/i.test(v)?true:/^false$/i.test(v)?false:V};
const ord=(a,b)=>{if(a==null)a=[0,'',false][rk(b)];if(b==null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||x?.e||rk(x)!=rk(v))continue;const o=ord(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const H=(a,l,h=l)=>a.length<l||a.length>h;
let S,P;
const ws=()=>{while(S[P]<=' ')P++};
const bin=(n,o)=>()=>{let a=n();for(;;){ws();let k=S.substr(P,2);if(!(k&&o.includes(k))&&!o.includes(k=S[P]))break;P+=k.length;a=['b',k,a,n()]}return a};
const at=s=>[s.charCodeAt()-64,+s.slice(1)];
const prim=()=>{ws();const c=S[P],z=S.slice(P);
if(c>='0'&&c<='9'){const m=/^\d+(\.\d+)?/.exec(z);P+=m[0].length;return['l',+m[0]]}
if(c=='"'){const m=/^"((?:""|[^"])*)"/.exec(z);P+=m[0].length;return['l',m[1].replaceAll('""','"')]}
if(c=='('){P++;const e=E();ws();P++;return e}
let t=/^\$?[A-Za-z_][\w.$:]*/.exec(z)[0];P+=t.length;ws();t=t.replaceAll('$','');
if(t.includes(':')){const q=t.split(':'),a=at(q[0]),b=at(q[1]);return['R',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(S[P]=='('){P++;const a=[];for(;;){ws();if(S[P]==')')break;a.push(E());ws();if(S[P]!=',')break;P++}P++;return['f',t.toUpperCase(),a]}
if(/^[A-Z][1-9]\d{0,2}$/.test(t)){const a=at(t);return['r',a[0],a[1],a[0],a[1]]}
const u=t.toUpperCase();return['l',u=='TRUE'?true:u=='FALSE'?false:M]};
const un=()=>{ws();return'+-'.includes(S[P])?['n',S[P++],un()]:prim()};
const pct=()=>{let a=un();while(ws(),S[P]=='%'){P++;a=['n','%',a]}return a};
const E=bin(bin(bin(bin(bin(pct,'^'),'*/'),'+#-'),'&'),'<>=<><=>=');
const p=s=>(S=s,P=0,E());
const binop=(o,a,b)=>{if(o=='&'){const s=T(a),t=s?.e?s:T(b);return t?.e?t:s+t}if(o[1]||o=='='||o=='<'||o=='>'){if(a?.e)return a;if(b?.e)return b;const c=ord(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}const x=N(a);if(x?.e)return x;const y=N(b);if(y?.e)return y;if(o=='/')return y==0?D:fin(x/y);if(o=='^'){if(x==0&&y<=0)return y==0?U:D;const p=x**y;return p!=p?U:fin(p)}return fin(o=='+'?x+y:o=='-'?x-y:x*y)};
function wb(text){
const L=[],Fs=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),x={c:ref.charCodeAt()-64,r:+ref.slice(1),ref};if(s[0]=='='){x.a=p(s.slice(1));Fs.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s-0==s&&s?s-0:s;L[x.r*32+x.c]=x}
let o;
const w=n=>{const k=n[0];if(k=='r'){const g=L[n[2]*32+n[1]];g&&g.a&&o.push(g)}else if(k=='R'){for(const g of Fs)if(!(g.c<n[1]||g.c>n[3]||g.r<n[2]||g.r>n[4]))o.push(g)}else if(k=='b'){w(n[2]);w(n[3])}else if(k=='n')w(n[2]);else if(k=='f')for(const a of n[2])w(a)};
for(const f of Fs){o=[];w(f.a);f.d=o}
const rc=(t,g,s)=>g===t||g.d.some(h=>!s.has(h)&&(s.add(h),rc(t,h,s)));
for(const f of Fs){const s=new Set();if(f.d.some(g=>rc(f,g,s)))f.y=1}
const G=(c,r)=>{const x=L[r*32+c];return!x?null:!x.a?x.v:x.y?C:x.v??(x.v=ev(x.a)??0)};
const Q=n=>n.length==5?n.slice(1):null;
const X=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(G(c,r));return o};
const sm=x=>x.reduce((a,b)=>a+b,0);
const W=a=>{const o=[];for(const n of a){const q=Q(n);for(const v of q?X(q):[N(ev(n))]){if(v?.e)return v;if(v-0===v)o.push(v)}}return o};
const side=(a,l)=>{if(H(a,1,2))return V;const t=T(ev(a[0]));if(t?.e)return t;const n=a[1]?Z(a[1]):1;if(n?.e)return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const part=(a,k)=>{if(H(a,1))return V;const n=N(ev(a[0]));if(n?.e)return n;if(n<61||n>2958465)return U;const g=new Date((n-25569)*864e5);return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k]};
function ev(n){const k=n[0];if(k=='l')return n[1];if(k=='r')return G(n[1],n[2]);if(k=='R')return V;if(k=='n'){if(n[1]=='+')return ev(n[2]);const x=N(ev(n[2]));return x?.e?x:n[1]=='%'?x/100:x&&-x}if(k=='f'){const f=F[n[1]];return f?.call?f(n[2]):M}return binop(n[1],ev(n[2]),ev(n[3]))}
const Z=n=>{const v=N(ev(n));return v?.e?v:Math.trunc(v)};
const F={
SUM:a=>{const x=W(a);return x?.e?x:fin(sm(x))},
AVERAGE:a=>{const x=W(a);return x?.e?x:x.length?fin(sm(x)/x.length):D},
MIN:a=>{const x=W(a);return x?.e?x:x.length?Math.min(...x):0},
MAX:a=>{const x=W(a);return x?.e?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q)for(const v of X(q))v-0===v&&n++;else{const v=ev(x);if(v-0===v)n++;else if(v===!!v||v+''===v&&!N(v)?.e)n++}}return n},
IF:a=>{if(H(a,2,3))return V;const c=B(ev(a[0]));if(c?.e)return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(H(a,3,4))return V;const v=ev(a[0]);if(v?.e)return v;if(v==null)return A;const q=Q(a[1]);if(!q)return V;const c=Z(a[2]);if(c?.e)return c;const x=a[3]?B(ev(a[3])):true;if(x?.e)return x;if(c<1)return V;if(c>q[2]-q[0]+1)return R;q[2]=q[0];const k=look(v,X(q),x?1:0);return k<0?A:G(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(H(a,2,3))return V;const q=Q(a[0]);if(!q)return V;let r=Z(a[1]);if(r?.e)return r;let c=1;if(a[2]){c=Z(a[2]);if(c?.e)return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return G(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(H(a,2,3))return V;const v=ev(a[0]);if(v?.e)return v;if(v==null)return A;const q=Q(a[1]);if(!q)return V;let t=1;if(a[2]){t=Z(a[2]);if(t?.e)return t;t=Math.sign(t)}if(q[1]-q[3]&&q[0]-q[2])return A;const k=look(v,X(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=Q(n);for(const v of q?X(q):[ev(n)]){const t=T(v);if(t?.e)return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(H(a,1))return V;const t=T(ev(a[0]));return t?.e?t:t.length},
DATE:a=>{if(H(a,3))return V;const[yy,m,d]=a.map(Z);if(yy?.e)return yy;if(m?.e)return m;if(d?.e)return d;if(yy<1900||yy>9999)return U;const s=Date.UTC(yy,m-1,1)/864e5+25569+d-1;return s>=61&&s<=2958465?s:U},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
const fmt=v=>v==null?'0':v?.e?v.e:v+''===v?JSON.stringify(v):v===!!v?(v?'TRUE':'FALSE'):v+'';
return Fs.map(x=>x.ref+'\t'+fmt(G(x.c,x.r))+'\n').join('')}
fs.readdirSync(I).forEach(id=>{const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))});
