// role="list" on styled lists is kept on purpose: Safari and VoiceOver drop list
// semantics when list-style is none, so the "redundant role" rule is off.
export default {
  extends: ['html-validate:recommended'],
  rules: { 'no-redundant-role': 'off' },
};
