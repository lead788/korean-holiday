'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	getHoliday: { path: "/rest/holiday_info", method: "POST" },
};

/** 공휴일 조회 */
function getHoliday(input, options) {
	return request(OPS.getHoliday, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		getHoliday: bind(getHoliday),
	};
}

module.exports = getHoliday;
module.exports.default = getHoliday;
Object.assign(module.exports, { getHoliday, createClient, ApickError });
