// Open business questions (yellow `.todo` spans) and photo-slot captions are drafting aids: they
// show only in builds where NEXT_PUBLIC_APP is set to something other than PROD (local .env.local
// has DEV). Production, where it is unset or PROD, leaves the unanswered sentences out.
export const SHOW_DRAFT = Boolean(process.env.NEXT_PUBLIC_APP) && process.env.NEXT_PUBLIC_APP !== 'PROD';
