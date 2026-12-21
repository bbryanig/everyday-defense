
// Photos come later (Bryan). Placeholder cover per category, no external images.
export function categoryImage(category:string,_n=1){ const label=category.replace(/&/g,"and"); const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="768"><rect width="1024" height="768" fill="#0D1B23"/><rect y="640" width="1024" height="128" fill="#C1272D"/><text x="48" y="380" font-family="Arial" font-size="54" font-weight="bold" fill="#EDF2F4">${label}</text><text x="48" y="440" font-family="Arial" font-size="30" fill="#EDF2F4">Everyday Defense for Instructors</text></svg>`; return { src:`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`, alt:category }; }
export function techniqueImage(a:{category:string;name?:string}){ return categoryImage(a.category,1); }
