import { boot } from "./widget";

const script = document.currentScript;
if (script instanceof HTMLScriptElement) boot(script);

export { boot, mountWidget, optionsFromDataset, optionsFromSearch, resolveOptions } from "./widget";
