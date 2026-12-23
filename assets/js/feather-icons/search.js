let o;
var s = (r) => {
    if (!o) {
        const e = r.forwardRef(({color: i = "currentColor", size: n = 24, ...t}, l) => {
            return r.createElement("svg", {ref: l, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, r.createElement("circle", {cx: "11", cy: "11", r: "8"}), r.createElement("line", {x1: "21", y1: "21", x2: "16.65", y2: "16.65"}));
        });
        e.displayName = "Search",o = e;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };