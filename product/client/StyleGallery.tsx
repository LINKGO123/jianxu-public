import {useState} from 'react';
import {styles,styleNames} from '../shared/schemas.js';

export const styleDescriptions=[
    '宋体标题 · 深绿','衬线字体 · 暖金','系统黑体 · 蓝灰',
    '系统黑体 · 青灰','等宽字体 · 墨绿','系统黑体 · 朱红',
    '深蓝弧形页头','宋体标题 · 双线页眉','方形栏目索引','酒红页头 · 浅色标题带','宋体大姓名 · 朱红短线'
];
const classicCount=6;

export function StyleGallery({selected,select,openSample,disabled}:{selected:typeof styles[number];select:(style:typeof styles[number])=>void;openSample:(style:typeof styles[number],trigger:HTMLButtonElement)=>void;disabled:boolean}){
    const [filter,setFilter]=useState<'all'|'classic'|'new'>('all');
    const index=styles.indexOf(selected);
    return <section className="template-section" id="style-section">
        <h2>视觉风格</h2>
        <p>用当前简历比较页头、字体和栏目外观。</p>
        <div className="workspace-actions" aria-label="筛选视觉风格">
            {([['all','全部'],['classic','经典'],['new','新增']] as const).map(([id,label])=>
                <button key={id} aria-pressed={filter===id} onClick={()=>setFilter(id)}>{label}</button>
            )}
        </div>
        <div className="style-options" aria-label="视觉风格选项">
            {styles.map((id,i)=>{
                if(filter==='classic'&&i>=classicCount||filter==='new'&&i<classicCount)return null;
                return <button key={id} disabled={disabled} aria-label={`选择${styleNames[i]}风格`} aria-pressed={selected===id} onClick={()=>select(id)}>
                    <img src={`/examples/${id}.png`} loading="lazy" alt=""/>
                    <strong>{styleNames[i]}{selected===id?' · 已选':''}</strong><small>{styleDescriptions[i]}</small>
                </button>;
            })}
        </div>
        <div className="gallery-detail"><strong>当前风格 · {styleNames[index]}</strong><button onClick={e=>openSample(selected,e.currentTarget)}>查看高清示例 ↗</button></div>
    </section>;
}
