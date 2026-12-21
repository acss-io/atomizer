// eslint-disable-next-line no-unused-vars
const React = require('react');
const { createRoot } = require('react-dom/client');
const Application = require('./Application');

createRoot(document.querySelector('#main')).render(<Application />);
