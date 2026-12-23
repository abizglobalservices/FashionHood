let n;
var d = (r) => {
    if (!n) {
        const o = r.forwardRef(({color: i = "currentColor", size: e = 24, ...l}, x) => {
            return r.createElement("svg", {ref: x, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("rect", {x: "3", y: "4", width: "18", height: "18", rx: "2", ry: "2"}), r.createElement("line", {x1: "16", y1: "2", x2: "16", y2: "6"}), r.createElement("line", {x1: "8", y1: "2", x2: "8", y2: "6"}), r.createElement("line", {x1: "3", y1: "10", x2: "21", y2: "10"}));
        });
        o.displayName = "Calendar",n = o;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, d as default };