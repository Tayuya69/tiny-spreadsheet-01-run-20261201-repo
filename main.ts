import{readFileSync as r,writeFileSync as w,mkdirSync as m,readdirSync as d}from"node:fs";
const e=c=>[c],E=Array.isArray;
const Y=e("#VALUE!"),Z=e("#DIV/0!"),G=e("#REF!"),J=e("#NAME?"),K=e("#N/A"),U=e("#NUM!"),C=e("#CIRC!");
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const F=x=>isFinite(x)?x:U;
const EP=Date.UTC(1899,11,30);
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let WN,S,P,T;
const nx=()=>{TK.lastIndex=P;const q=TK.exec(S);if(!q){T=null;return}P=TK.lastIndex;const g=q.findIndex((v,j)=>j>0&&v!==void 0);T=[g-1,q[g]]};
const ps=src=>{S=src;P=0;WN=[];nx();
const is=v=>T!==null&&T[0]==4&&T[1]==v,ex=v=>{if(!is(v))throw new Error("x");nx()};
const pm=()=>{const q=T;nx();let a;
if(q[0]==0)a=[0,+q[1]];
else if(q[0]==1)a=[0,q[1].slice(1,-1).replaceAll('""','"')];
else if(q[0]==2){const p=q[1].replaceAll("$","").split(":"),c=cc(p[0]),b=cc(p[1]||p[0]);a=p.length==1?[1,c[0],c[1]]:[2,Math.min(c[0],b[0]),Math.min(c[1],b[1]),Math.max(c[0],b[0]),Math.max(c[1],b[1])];WN.push(a)}
else if(q[0]==3){const w=q[1].toUpperCase();if(is("(")){nx();const A=[];if(!is(")")){A.push(x2(1));while(is(",")){nx();A.push(x2(1))}}ex(")");a=[4,w,A]}else if(w=="TRUE")a=[0,!0];else if(w=="FALSE")a=[0,!1];else a=[3,w]}
else if(q[1]=="("){a=x2(1);ex(")")}
else if(q[1]=="-"||q[1]=="+")a=[6,q[1],pm()];
else throw new Error("u");
while(T!==null&&T[1]=="%"){nx();a=[7,a]}
return a};
const PR={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
const x2=m=>{let a=pm();while(T!==null&&T[0]==4&&PR[T[1]]>=m){const o=T[1];nx();a=[5,o,a,x2(PR[o]+1)]}return a};
const tr=x2(1);if(T!==null)throw new Error("z");return tr};
function run(tx){const at=[];
for(const ln of tx.split("\n")){if(!ln)continue;const p=ln.split("\t"),h=p[0],c=h.charCodeAt(0)-64,r=+h.slice(1),s=p[1],f=s.startsWith("="),a=f?ps(s.slice(1)):null;at[r*32+c]=[c,r,f,a,f?void 0:s[0]=="'"?s.slice(1):"TRUE"==s||"FALSE"!=s&&(/^-?\d+(\.\d+)?$/.test(s)?+s:s),f?WN:[],h]}
const Fs=at.filter(x=>x&&x[2]);
for(const x of Fs){const N=x[5],d=[];x[5]=d;for(const n of N){if(n[0]==1){const g=at[n[2]*32+n[1]];if(g!==void 0&&g[2])d.push(g)}else for(const g of Fs)if(g[0]>=n[1]&&g[0]<=n[3]&&g[1]>=n[2]&&g[1]<=n[4])d.push(g)}}
const ci=new Set();
for(const x of Fs){const sn=new Set([x]),st=[...x[5]];while(st.length){const v=st.pop();if(v==x){ci.add(x);break}if(sn.has(v))continue;sn.add(v);for(const y of v[5])st.push(y)}}
const cv=(c,r)=>{const x=at[r*32+c];if(x==void 0)return null;if(!x[2])return x[4];if(ci.has(x))return C;if(x[4]==void 0){let v;try{v=ev(x[3])}catch(z){v=z}x[4]=v==null?0:v}return x[4]};
const cx=(v,k)=>{if(typeof v=="number")return[v,String(+v.toPrecision(15)),v!==0][k];if(v==null)return[0,"",!1][k];if(E(v))throw v;if(typeof v=="boolean")return k==2?v:k==0?+v:v?"TRUE":"FALSE";if(k==0){const q=NT.exec(v);if(q==null)throw Y;return q[2]?+q[1]/100:+q[1]}if(k==2){const u=v.toUpperCase();if(u=="TRUE")return !0;if(u=="FALSE")return !1;throw Y}return v};
const rk=v=>typeof v=="number"?0:typeof v=="string"?1:2;
const od=(a,b)=>{if(a==null)a=typeof b=="number"?0:typeof b=="string"?"":!1;if(b==null)b=typeof a=="number"?0:typeof a=="string"?"":!1;const x=rk(a),y=rk(b);return x!=y?x<y?-1:1:x==1?(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0):a<b?-1:a>b?1:0};
const lk=(v,L,t)=>{let f=-1;for(let k=0;k<L.length;k++){const x=L[k];if(x==null||E(x)||rk(x)!=rk(v))continue;const o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const cl=q=>{const o=[];for(let a=q[2];a<=q[4];a++)for(let b=q[1];b<=q[3];b++)o.push(cv(b,a));return o};
const nu=A=>{const o=[];for(const a of A){const q=rc(a);if(q!==null){for(const v of cl(q)){if(E(v))throw v;if(typeof v=="number")o.push(v)}}else o.push(cx(ev(a),0))}return o};
const gn=a=>Math.trunc(cx(ev(a),0));
const vl=A=>{const v=ev(A[0]);if(E(v))throw v;if(v==null)throw K;const q=rc(A[1]);if(q==null)throw Y;return[q,v]};
const ck=(A,a,b)=>{if(A.length<a||A.length>b)throw Y};
const sd=(A,l)=>{ck(A,1,2);const t=cx(ev(A[0]),1),n=gn(A[1]||[0,1]);if(n<0)throw Y;return l?t.slice(0,n):n==0?"":t.slice(-n)};
const pt=(A,k)=>{ck(A,1,1);let n=cx(ev(A[0]),0);n=Math.floor(n);if(n<61||n>2958465)throw U;const t=new Date(EP+n*864e5);return k==0?t.getUTCFullYear():k==1?t.getUTCMonth()+1:t.getUTCDate()};
const FN={
SUM:A=>F(nu(A).reduce((a,b)=>a+b,0)),
AVERAGE:A=>{const x=nu(A);return x.length?F(x.reduce((a,b)=>a+b,0)/x.length):Z},
MIN:A=>{const x=nu(A);return x.length?Math.min(...x):0},
MAX:A=>{const x=nu(A);return x.length?Math.max(...x):0},
COUNT:A=>{let n=0;for(const a of A){const q=rc(a);if(q!==null){for(const v of cl(q))if(typeof v=="number")n++;continue}try{const v=ev(a);if(typeof v=="number"||typeof v=="boolean")n++;else if(typeof v=="string"){cx(v,0);n++}}catch{}}return n},
IF:A=>{ck(A,2,3);const c=cx(ev(A[0]),2);return c?ev(A[1]):A.length==3&&ev(A[2])},
VLOOKUP:A=>{ck(A,3,4);const[q,v]=vl(A),col=gn(A[2]),ap=4!=A.length||cx(ev(A[3]),2);if(col<1)throw Y;if(col>q[3]-q[1]+1)throw G;return FN.INDEX([A[1],[0,FN.MATCH([A[0],[2,q[1],q[2],q[1],q[4]],[0,ap]])],[0,col]])},
INDEX:A=>{ck(A,2,3);const q=rc(A[0]);if(q==null)throw Y;let r=gn(A[1]),c=1;if(A.length==3)c=gn(A[2]);else if(q[2]==q[4]&&q[3]>q[1])c=r,r=1;if(r<1||c<1)throw Y;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)throw G;return cv(q[1]+c-1,q[2]+r-1)},
MATCH:A=>{ck(A,2,3);const[q,v]=vl(A);let t=1;if(A.length==3)t=Math.sign(gn(A[2]));if(q[2]!=q[4]&&q[1]!=q[3])throw K;const k=lk(v,cl(q),t);if(k<0)throw K;return k+1},
CONCAT:A=>{let s="";for(const a of A){const q=rc(a);for(const v of q!==null?cl(q):[ev(a)])s+=cx(v,1)}return s},
LEFT:A=>sd(A,!0),RIGHT:A=>sd(A,!1),
LEN:A=>{ck(A,1,1);return cx(ev(A[0]),1).length},
DATE:A=>{ck(A,3,3);const p=A.map(gn);if(p[0]<1900||p[0]>9999)throw U;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;if(s<61||s>2958465)throw U;return s},
YEAR:A=>pt(A,0),MONTH:A=>pt(A,1),DAY:A=>pt(A,2)};
function bn(op,a,b){if(op=="&")return cx(a,1)+cx(b,1);
if(op[0]=="="||op[0]=="<"||op[0]==">"){if(E(a))return a;if(E(b))return b;const o=od(a,b);return op=="="?o==0:op=="<>"?o!=0:op=="<"?o<0:op==">"?o>0:op=="<="?o<=0:o>=0}
const x=cx(a,0),y=cx(b,0);if(op=="/")return y==0?Z:F(x/y);if(op=="^"){if(x==0&&y==0)return U;if(x==0&&y<0)return Z;const p=x**y;return p!=p?U:F(p)}return F(op=="+"?x+y:op=="-"?x-y:x*y)}
function ev(n){switch(n[0]){case 0:return n[1];case 1:return cv(n[1],n[2]);case 2:return Y;case 3:return J;case 6:{const v=ev(n[2]);if(n[1]=="+")return v;return-cx(v,0)}case 7:return cx(ev(n[1]),0)/100;case 4:return Object.hasOwn(FN,n[1])?FN[n[1]](n[2]):J;case 5:return bn(n[1],ev(n[2]),ev(n[3]))}}
let o="";for(const x of at)if(x&&x[2]){const v=cv(x[0],x[1]);o+=x[6]+"\t"+(E(v)?v[0]:typeof v=="boolean"?(v?"TRUE":"FALSE"):typeof v=="string"?JSON.stringify(v):String(v==0?0:v))+"\n"}return o}
for(const id of d("/input")){m("/output/"+id,{recursive:!0});w("/output/"+id+"/values.txt",run(r("/input/"+id+"/workbook.txt","utf8")))}
