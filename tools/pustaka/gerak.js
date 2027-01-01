// Sumber pustaka/gerak.js. Cara merakitnya ada di docs/pustaka-ui.md.
import { animate, inView, stagger } from 'motion';
import BezierEasing from 'bezier-easing';
import 'number-flow';
window.ESA_GERAK = { animate, inView, stagger, bezier: BezierEasing };
