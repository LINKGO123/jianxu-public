import {fontFamilies} from './presentation.js';
import type {ResumeDocument} from '../../shared/schemas.js';

type Theme = {
    accent:string;
    paper:string;
    font:string;
    header?:'arc'|'double-rule'|'outline'|'band'|'masthead';
    heading?:'short-rule'|'rule'|'index'|'tint';
    headingPaper?:string;
};

export const themes:Record<ResumeDocument['presentation']['styleId'],Theme> = {
    editorial:{accent:'#31543e',paper:'#ffffff',font:'"Songti SC",serif'},
    atelier:{accent:'#756647',paper:'#fcfaf5',font:'Georgia,"Songti SC",serif'},
    grid:{accent:'#273b49',paper:'#ffffff',font:fontFamilies.sans},
    nordic:{accent:'#476c70',paper:'#ffffff',font:fontFamilies.sans},
    developer:{accent:'#286a60',paper:'#ffffff',font:fontFamilies.mono},
    tokyo:{accent:'#b63e32',paper:'#ffffff',font:fontFamilies.sans},
    'navy-arc':{accent:'#233750',paper:'#ffffff',font:fontFamilies.sans,header:'arc',heading:'short-rule'},
    'ink-brief':{accent:'#292929',paper:'#ffffff',font:fontFamilies.serif,header:'double-rule',heading:'rule'},
    'celadon-index':{accent:'#246864',paper:'#ffffff',font:fontFamilies.sans,header:'outline',heading:'index'},
    'wine-report':{accent:'#802f46',paper:'#ffffff',font:fontFamilies.sans,header:'band',heading:'tint',headingPaper:'#f6edf0'},
    'profile-weekly':{accent:'#a32c29',paper:'#fffefa',font:'"Songti SC",SimSun,serif',header:'masthead',heading:'short-rule'}
};
