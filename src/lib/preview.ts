/** True only in the no-server preview build (npm run preview:build). Server features are replaced with notices. */
export const IS_STATIC_PREVIEW = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1";
