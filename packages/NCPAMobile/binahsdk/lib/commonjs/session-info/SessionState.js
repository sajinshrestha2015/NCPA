"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SessionState = void 0;
let SessionState = /*#__PURE__*/function (SessionState) {
  SessionState[SessionState["INITIALIZING"] = 0] = "INITIALIZING";
  SessionState[SessionState["READY"] = 1] = "READY";
  SessionState[SessionState["STARTING"] = 2] = "STARTING";
  SessionState[SessionState["PROCESSING"] = 3] = "PROCESSING";
  SessionState[SessionState["STOPPING"] = 4] = "STOPPING";
  SessionState[SessionState["TERMINATING"] = 5] = "TERMINATING";
  SessionState[SessionState["TERMINATED"] = 6] = "TERMINATED";
  return SessionState;
}({});
exports.SessionState = SessionState;
//# sourceMappingURL=SessionState.js.map