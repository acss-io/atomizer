/**
 * Copyright 2015, Yahoo Inc.
 * Copyrights licensed under the New BSD License. See the accompanying LICENSE file for terms.
 */

import { useRef } from 'react';

const SearchBox = ({ onSearch }) => {
    const timer = useRef(null);

    const search = (query) => {
        clearTimeout(timer.current);
        // ignore a query that is only spaces
        if (query === '' || query.trim() !== '') {
            onSearch(query);
        }
    };

    const onKeyDown = (e) => {
        if (e.key === 'Enter') {
            search(e.target.value);
        }
    };

    const onQueryChange = (e) => {
        const { value } = e.target;
        clearTimeout(timer.current);
        timer.current = setTimeout(() => search(value), 500);
    };

    return (
        <div id="search-section">
            <h2 className="Mb(0)">
                <label htmlFor="searchbox">Search:</label>
            </h2>
            <input
                id="searchbox"
                type="search"
                role="search"
                className="W(100%) P(10px) Fz(20px) C(brandColor)"
                size="50"
                placeholder="Type classname or CSS declaration here..."
                title="Type classname or CSS declaration here..."
                autoFocus
                onChange={onQueryChange}
                onKeyDown={onKeyDown}
            ></input>
        </div>
    );
};

export default SearchBox;
