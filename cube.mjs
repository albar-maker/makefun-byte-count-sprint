// make.fun's 3x3x3 cubie model, ported from cubejs 1.3.2 (MIT).
// The facelet string is Kociemba order U,R,F,D,L,B, nine stickers each.
export const FACES='URFDLB';
const [URF,UFL,ULB,UBR,DFR,DLF,DBL,DRB]=[0,1,2,3,4,5,6,7];
const [UR,UF,UL,UB,DR,DF,DL,DB,FR,FL,BL,BR]=[0,1,2,3,4,5,6,7,8,9,10,11];
const f=(face,n)=>9*FACES.indexOf(face)+n-1;
const CORNER_FACELET=[[f('U',9),f('R',1),f('F',3)],[f('U',7),f('F',1),f('L',3)],[f('U',1),f('L',1),f('B',3)],[f('U',3),f('B',1),f('R',3)],[f('D',3),f('F',9),f('R',7)],[f('D',1),f('L',9),f('F',7)],[f('D',7),f('B',9),f('L',7)],[f('D',9),f('R',7),f('B',7)]];
const EDGE_FACELET=[[f('U',6),f('R',2)],[f('U',8),f('F',2)],[f('U',4),f('L',2)],[f('U',2),f('B',2)],[f('D',6),f('R',8)],[f('D',2),f('F',8)],[f('D',4),f('L',8)],[f('D',8),f('B',8)],[f('F',6),f('R',4)],[f('F',4),f('L',6)],[f('B',6),f('L',4)],[f('B',4),f('R',6)]];
const CORNER_COLOR=['URF','UFL','ULB','UBR','DFR','DLF','DBL','DRB'];
const EDGE_COLOR=['UR','UF','UL','UB','DR','DF','DL','DB','FR','FL','BL','BR'];
export const BASIC=Object.freeze([
{cp:[UBR,URF,UFL,ULB,DFR,DLF,DBL,DRB],co:[0,0,0,0,0,0,0,0],ep:[UB,UR,UF,UL,DR,DF,DL,DB,FR,FL,BL,BR],eo:[0,0,0,0,0,0,0,0,0,0,0,0]},
{cp:[DFR,UFL,ULB,URF,DRB,DLF,DBL,UBR],co:[2,0,0,1,1,0,0,2],ep:[FR,UF,UL,UB,BR,DF,DL,DB,DR,FL,BL,UR],eo:[0,0,0,0,0,0,0,0,0,0,0,0]},
{cp:[UFL,DLF,ULB,UBR,URF,DFR,DBL,DRB],co:[1,2,0,0,2,1,0,0],ep:[UR,FL,UL,UB,DR,FR,DL,DB,UF,DF,BL,BR],eo:[0,1,0,0,0,1,0,0,1,1,0,0]},
{cp:[URF,UFL,ULB,UBR,DLF,DBL,DRB,DFR],co:[0,0,0,0,0,0,0,0],ep:[UR,UF,UL,UB,DF,DL,DB,DR,FR,FL,BL,BR],eo:[0,0,0,0,0,0,0,0,0,0,0,0]},
{cp:[URF,ULB,DBL,UBR,DFR,UFL,DLF,DRB],co:[0,1,2,0,0,2,1,0],ep:[UR,UF,BL,UB,DR,DF,FL,DB,FR,UL,DL,BR],eo:[0,0,0,0,0,0,0,0,0,0,0,0]},
{cp:[URF,UFL,UBR,DRB,DFR,DLF,ULB,DBL],co:[0,0,1,2,0,0,2,1],ep:[UR,UF,UL,BR,DR,DF,DL,BL,FR,FL,UB,DB],eo:[0,0,0,1,0,0,0,1,0,0,1,1]}
]);
function permParity(p){let s=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)if(p[i]>p[j])s++;return s%2;}
export class Cube{
constructor(o){this.cp=o?o.cp.slice():[0,1,2,3,4,5,6,7];this.co=o?o.co.slice():[0,0,0,0,0,0,0,0];this.ep=o?o.ep.slice():[0,1,2,3,4,5,6,7,8,9,10,11];this.eo=o?o.eo.slice():[0,0,0,0,0,0,0,0,0,0,0,0];}
clone(){return new Cube(this)}
cornerMultiply(m){const cp=new Array(8),co=new Array(8);for(let to=0;to<8;to++){const from=m.cp[to];cp[to]=this.cp[from];co[to]=(this.co[from]+m.co[to])%3;}this.cp=cp;this.co=co;return this;}
edgeMultiply(m){const ep=new Array(12),eo=new Array(12);for(let to=0;to<12;to++){const from=m.ep[to];ep[to]=this.ep[from];eo[to]=(this.eo[from]+m.eo[to])%2;}this.ep=ep;this.eo=eo;return this;}
turn(m){const face=BASIC[(m/3)|0];for(let k=0;k<=m%3;k++)this.cornerMultiply(face).edgeMultiply(face);return this;}
apply(moves){for(const m of moves)this.turn(m);return this;}
isSolved(){for(let i=0;i<8;i++)if(this.cp[i]!==i||this.co[i]!==0)return false;for(let i=0;i<12;i++)if(this.ep[i]!==i||this.eo[i]!==0)return false;return true;}
toFacelets(){const out=new Array(54);for(let i=0;i<6;i++)out[9*i+4]=FACES[i];for(let i=0;i<8;i++)for(let n=0;n<3;n++)out[CORNER_FACELET[i][(n+this.co[i])%3]]=CORNER_COLOR[this.cp[i]][n];for(let i=0;i<12;i++)for(let n=0;n<2;n++)out[EDGE_FACELET[i][(n+this.eo[i])%2]]=EDGE_COLOR[this.ep[i]][n];return out.join('');}
static fromFacelets(facelets){if(typeof facelets!=='string'||facelets.length!==54)return null;const count={};for(const x of facelets)count[x]=(count[x]||0)+1;if(FACES.split('').some(x=>count[x]!==9))return null;const c=new Cube(),cf=CORNER_FACELET,ef=EDGE_FACELET;for(let i=0;i<8;i++){let ori=0;while(ori<3&&!['U','D'].includes(facelets[cf[i][ori]]))ori++;if(ori===3)return null;const col1=facelets[cf[i][(ori+1)%3]],col2=facelets[cf[i][(ori+2)%3]];let found=-1;for(let j=0;j<8;j++)if(CORNER_COLOR[j][1]===col1&&CORNER_COLOR[j][2]===col2)found=j;if(found<0)return null;c.cp[i]=found;c.co[i]=ori%3;}for(let i=0;i<12;i++){let found=-1,ori=0;for(let j=0;j<12;j++){if(facelets[ef[i][0]]===EDGE_COLOR[j][0]&&facelets[ef[i][1]]===EDGE_COLOR[j][1]){found=j;ori=0;break;}if(facelets[ef[i][0]]===EDGE_COLOR[j][1]&&facelets[ef[i][1]]===EDGE_COLOR[j][0]){found=j;ori=1;break;}}if(found<0)return null;c.ep[i]=found;c.eo[i]=ori;}if(c.co.reduce((a,b)=>a+b,0)%3||c.eo.reduce((a,b)=>a+b,0)%2||permParity(c.cp)!==permParity(c.ep))return null;return c;}
}
const MOVES=['U','U2',"U'",'R','R2',"R'",'F','F2',"F'",'D','D2',"D'",'L','L2',"L'",'B','B2',"B'"];
export const moveName=(m)=>MOVES[m];
export function parseMoves(text){if(typeof text!=='string')return null;const t=text.trim();if(!t)return [];const out=[];for(const tok of t.split(/\\s+/)){const m=MOVES.indexOf(tok);if(m<0)return null;out.push(m);}return out;}
