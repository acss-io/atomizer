/**
 * Copyright 2015, Yahoo Inc.
 * Copyrights licensed under the New BSD License. See the accompanying LICENSE file for terms.
 */

import Rules from 'atomizer/src/helpers';
import escapeStringRegexp from 'escape-string-regexp';

const ReferenceHelpers = ({ query }) => {
    let searchRE = false;
    if (query) {
        const escapedString = escapeStringRegexp(query);
        searchRE = new RegExp(escapedString, 'i');
    }

    const items = Rules.map(function (recipe) {
        const searching = !!query;
        let searchMatches = null;

        if (searching) {
            searchMatches = recipe.name.search(searchRE) > -1 || recipe.matcher.search(searchRE) > -1;
        }

        const showHelper = !searching || searchMatches;
        const displayclassDefinitions = `Ov(h) ${showHelper ? 'D(b)' : 'D(n)'}`;

        return (
            <div key={`id-${recipe.matcher}`} className={displayclassDefinitions}>
                <h3 className="Cl(b) M(0) Mend(20px) Mt(15px) P(10px)">
                    {recipe.matcher} <span className="C(--color-muted)">({recipe.name})</span>
                </h3>
                <p className="M(0) Mstart(20px) P(10px) Pt(0) Fz(14px) Ff(--font-mono)">
                    {recipe.description} [
                    <a href={recipe.link}>
                        More<b className="Hidden"> about {recipe.matcher}</b>
                    </a>
                    ]
                </p>
            </div>
        );
    }, this);

    return <div>{items}</div>;
};

export default ReferenceHelpers;
