// Rebuild the six static, localized diagrams used on the blog, in social previews and in JSON-LD.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const dir = 'public/images/blog/illustrations';
await mkdir(dir, {recursive:true});
const copy = {
  fr: {
    sample: "Exemple fictif",
    budget: ["Budget du trimestre", "Disponible", "Comptabilisé", "À facturer"],
    erp: ["Rapprochement ERP", "Avant correction", "Après correction", "Avoir en double", "Écart"],
  },
  en: {
    sample: "Illustrative example",
    budget: ["Quarterly budget", "Available", "Actual costs", "Open orders"],
    erp: ["ERP reconciliation", "Before correction", "After correction", "Duplicate credit note", "Difference"],
  },
  es: {
    sample: "Ejemplo ficticio",
    budget: ["Presupuesto trimestral", "Disponible", "Contabilizado", "Por facturar"],
    erp: ["Conciliación de ERP", "Antes de corregir", "Tras la corrección", "Abono duplicado", "Diferencia"],
  },
};

const ink = "#20202b", purple = "#4320c5", lime = "#d8ef65", muted = "#5b5b6b";
const text = (x,y,content,size,color=ink,weight=700,align='start') =>
  `<text x="${x}" y="${y}" text-anchor="${align}" fill="${color}" font-family="Arial, Helvetica, sans-serif" font-weight="${weight}" font-size="${size}">${content}</text>`;
const box = (x,y,w,h,fill,r=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
for (const [locale,{budget,erp,sample}] of Object.entries(copy)) {
  const num = n => locale==='en' ? '€'+n.toLocaleString('en-GB') : n.toLocaleString(locale==='fr'?'fr-FR':'de-DE')+' €';
  for (const topic of ['budget','erp']) {
    const parts = [box(0,0,1200,630,"#f0edf9"),
      text(62,78,topic==='budget'?budget[0]:erp[0],52),
      text(1138,74,sample,30,muted,400,'end')];
    if(topic==='budget') {
      parts.push(text(60,213,num(50000),111,purple));
      const values = [31000,12000,7000];
      let offset = 64;
      for(const [i,n] of values.entries()) {
        const width = 1072*n/50000, color=[purple,'#a297ed',lime][i];
        const x = 64 + i*368;
        parts.push(box(offset,267,width-4,94,color,8),box(x,440,29,29,color,6),
          text(x+44,468,budget[[2,3,1][i]],34,ink,400),text(x,551,num(n),59,i===2?purple:ink));
        offset+=width;
      }
    } else {
      parts.push(box(60,132,526,266,"#fff",24),box(614,132,526,266,purple,24),
        text(94,200,erp[1],36,muted,400),text(94,322,num(122000),81),
        text(648,200,erp[2],36,"#fff",400),text(648,322,num(124000),81,lime),
        text(62,486,erp[3],36,muted,400),text(62,563,"AV-042   × 2",54),
        text(648,486,erp[4],36,muted,400),text(648,563,num(2000)+" → "+num(0),54,purple));
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">${parts.join('')}</svg>`;
    await sharp(Buffer.from(svg)).webp({quality:94}).toFile(`${dir}/lab-${topic}-${locale}.webp`);
  }
}
