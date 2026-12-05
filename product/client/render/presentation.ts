import type {ResumeDocument} from '../../shared/schemas.js';
export const ptToPx=(pt:number)=>pt*4/3;
export const mmToPx=(mm:number)=>mm*96/25.4;
export const fontFamilies={sans:'"PingFang SC","Microsoft YaHei",sans-serif',serif:'"Songti SC",Georgia,serif',mono:'"SFMono-Regular",Consolas,"PingFang SC",monospace'};
export const recommendedTypography={name:26,section:14,experience:12,body:11,auxiliary:9.5};
export function presentationValues(doc:ResumeDocument){
    const p=doc.presentation,t=p.typography,s=p.spacing,compact=p.density==='compact';
    const cards=p.preset==='results-cards';
    const legacyBody=compact?14:15;
    const body=ptToPx(t?.body??(cards?(compact?10.5:recommendedTypography.body):legacyBody*.75));
    const auxiliary=ptToPx(t?.auxiliary??(cards?recommendedTypography.auxiliary:9));
    const company=ptToPx(t?.experience??(cards?recommendedTypography.experience:12.75));
    return {
        name:ptToPx(t?.name??(p.styleId==='profile-weekly'?38:cards?recommendedTypography.name:22.5)),
        section:ptToPx(t?.section??(cards?recommendedTypography.section:13.5)),company,project:t||cards?company:body,body,auxiliary,
        line:s?.line??(cards?(compact?1.35:1.45):(compact?22:24)/legacyBody),
        paragraph:s?.paragraph===undefined?12:ptToPx(s.paragraph),
        module:s?.module===undefined?(cards?mmToPx(5):24):ptToPx(s.module),
        margin:s?.margin===undefined?(cards?mmToPx(15):60):mmToPx(s.margin),
        family:t?.family??'theme',groups:s?.groups??{},
        sidebar:p.layoutId==='sidebar-left'||p.layoutId==='sidebar-right',
        photoVisible:!!doc.portrait.appliedAssetId&&p.photo?.visible!==false,
        photoPosition:p.photo?.position==='sidebar'&&!p.layoutId.startsWith('sidebar')?'top-right':p.photo?.position??(cards?'top-center':'top-right'),
        photoSize:ptToPx(p.photo?.size??(cards?62.4:81)),photoShape:p.photo?.shape??(cards?'circle':undefined),
        icons:p.headings?.icons??false,lineStyle:p.headings?.line??'thin'
    };
}
