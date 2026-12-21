import { resolve } from 'path';

export default {
    custom: {
        uh: '79px',
    },
    classNames: ['H(uh)'],
    content: [resolve(import.meta.dirname, '*.html')],
};
