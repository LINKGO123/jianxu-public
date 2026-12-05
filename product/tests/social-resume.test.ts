import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createCanvas} from '@napi-rs/canvas';
import {documentSchema,editDocument,emptyDocument,layouts} from '../shared/schemas.js';
import {PAGE,paintPage,planResume} from '../client/render/pages.js';

test('成果卡片跨页时逐页包住正文并保留项目归属',()=>{
    const doc=emptyDocument();
    doc.basic.name='测试用户';
    const project=doc.sections.find(section=>section.id==='project')!;
    const bullets=Array.from({length:57},(_,i)=>`• 成果编号 ${String(i).padStart(2,'0')}，已完成虚构流程核对。`);
    project.text=['项目名称：测试项目 2023.01 – 2024.02',...bullets].join('\n');
    doc.confirmedRevision=0;
    const cards=editDocument(doc,next=>{next.presentation.preset='results-cards';next.presentation.styleId='navy-arc';});
    assert.deepEqual(cards.sections,doc.sections);
    assert.equal(cards.confirmedRevision,null);
    assert.ok(!documentSchema.safeParse({...cards,presentation:{...cards.presentation,layoutId:'table'}}).success);
    const ctx=createCanvas(794,1123).getContext('2d');
    const plans=planResume(cards,ctx);
    assert.ok(plans.length>1);
    for(const [index,page] of plans.entries()){
        const background=page.find(draw=>draw.kind==='rect'&&draw.radius);
        assert.ok(background?.kind==='rect');
        const body=page.filter(draw=>draw.kind==='text'&&draw.role==='content');
        assert.ok(body.length>0);
        assert.ok(body.every(draw=>draw.y>background.y&&draw.y<background.y+background.height));
        assert.ok(background.y+background.height<PAGE.height-50);
        if(index>0)assert.ok(page.some(draw=>draw.kind==='text'&&draw.text.includes('测试项目（续）')));
    }
    const text=plans.flat().flatMap(draw=>draw.kind==='text'?[draw.text]:[]).join(' ');
    assert.equal((text.match(/2023\.01 – 2024\.02/g)??[]).length,1);
    for(const bullet of bullets)assert.equal(text.split(bullet.slice(2)).length,2);
});

test('首批四款风格可绘制四种布局，深色页头保留实际文本',()=>{
    const doc=emptyDocument();
    doc.basic.name='示例';
    doc.sections.find(section=>section.id==='work')!.text='澄川软件有限公司 2022.01 – 2024.01\n• 完成虚构记录';
    const canvas=createCanvas(794,1123),ctx=canvas.getContext('2d');
    for(const layoutId of layouts)for(const styleId of ['navy-arc','ink-brief','celadon-index','wine-report'] as const){
        const next=editDocument(doc,draft=>Object.assign(draft.presentation,{layoutId,styleId}));
        const [plan]=planResume(next,ctx);
        paintPage(ctx as unknown as CanvasRenderingContext2D,plan,new Map(),canvas.width,canvas.height);
        assert.ok(plan.some(draw=>draw.kind==='text'&&draw.text==='示例'));
        const name=plan.find(draw=>draw.kind==='text'&&draw.text==='示例');
        assert.ok(name?.kind==='text');
        assert.equal(name.color,styleId==='navy-arc'||styleId==='wine-report'?'#ffffff':'#263440');
    }
});

test('人物周刊保留自定字号和头像设置，续页只用紧凑页眉',()=>{
    const doc=emptyDocument();
    doc.basic.name='林岑';
    doc.presentation.styleId='profile-weekly';
    doc.sections.find(s=>s.id==='work')!.text=Array.from({length:75},(_,i)=>'• 虚构经历 '+i).join('\n');
    const ctx=createCanvas(PAGE.width,PAGE.height).getContext('2d');
    for(const layout of layouts){
        doc.presentation.layoutId=layout;
        const [first,...rest]=planResume(doc,ctx);
        assert.ok(first.some(d=>d.kind==='text'&&d.text==='林岑'&&d.size>48&&d.font.includes('Songti')));
        assert.ok(first.every(d=>d.kind!=='photo'));
        assert.ok(rest.length>0);
        for(const page of rest)assert.ok(page.some(d=>d.kind==='text'&&d.text.includes('林岑')&&d.size===12));
    }
    doc.portrait.appliedAssetId='fixture';
    doc.presentation.typography={name:24};
    const [page]=planResume(doc,ctx,{width:300,height:400});
    assert.ok(page.some(d=>d.kind==='photo'&&d.height>d.width));
    assert.ok(page.some(d=>d.kind==='text'&&d.text==='林岑'&&d.size===32));
});
