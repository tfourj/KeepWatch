/// <reference types="vite/client" />

/** True in the static demo build (`vite build --mode demo`), where the API is answered in the browser. */
declare const __DEMO__: boolean;
/** package.json version, for the demo's version label. */
declare const __APP_VERSION__: string;
/** Short commit of a demo build that is not a release, or null. */
declare const __APP_COMMIT__: string | null;
