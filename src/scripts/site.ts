// 全站交互入口。每个模块先检查自己需要的元素，页面上没有就直接跳过。
import { initHeader } from './header';
import { initScrollEffects } from './scroll-effects';
import { initBusinessIndex } from './business-index';
import { initFades } from './fades';
import { initWash } from './wash';
import { initLangSwitch } from './lang-switch';

initHeader();
initScrollEffects();
initBusinessIndex();
initFades();
initWash();
initLangSwitch();
