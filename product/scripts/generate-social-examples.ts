import {writeFileSync} from 'node:fs';
import {createCanvas} from '@napi-rs/canvas';
import {emptyDocument} from '../shared/schemas.js';
import {PAGE,paintPage,planResume} from '../client/render/pages.js';

const doc=emptyDocument();
Object.assign(doc.basic,{name:'林言',role:'产品经理 · 企业服务',location:'上海',email:'linyan@example.com'});
doc.sections.find(section=>section.id==='summary')!.text='负责企业服务产品的需求梳理、试点交付与迭代。擅长通过使用数据和反馈定位业务流程中的问题。';
const work=doc.sections.find(section=>section.id==='work')!;
work.text=[
    '澄川软件有限公司 2022.06 – 至今',
    '产品经理 · 客户平台组    地点：上海',
    '• 重做客户开通流程，将平均开通时间从 3 天缩短至 1 天。',
    '• 组织客户成功和研发复盘工单，将六项高频问题纳入产品迭代。',
    '延洲信息科技有限公司 2020.07 – 2022.05',
    '产品助理    地点：杭州',
    '• 负责权限配置、产品文档和版本发布前的流程验证。',
].join('\n');
work.formatting=[{line:1,kind:'role'},{line:5,kind:'role'}];
doc.sections.find(section=>section.id==='project')!.text=[
    '项目名称：客户自助开通平台',
    '• 负责需求梳理、试点验证与上线复盘。',
    '• 上线后，客户可以在线查看开通进度和待补材料。',
].join('\n');
doc.sections.find(section=>section.id==='skills')!.text='产品规划 · 数据分析 · 跨团队交付';
const canvas=createCanvas(PAGE.width,PAGE.height),ctx=canvas.getContext('2d');
for(const id of ['navy-arc','ink-brief','celadon-index','wine-report','profile-weekly','results-cards'] as const){
    doc.presentation.styleId=id==='results-cards'?'navy-arc':id;
    if(id==='results-cards')doc.presentation.preset=id;
    const [plan]=planResume(doc,ctx);
    paintPage(ctx as unknown as CanvasRenderingContext2D,plan,new Map(),canvas.width,canvas.height);
    writeFileSync(new URL(`../public/examples/${id}.png`,import.meta.url),canvas.toBuffer('image/png'));
}
