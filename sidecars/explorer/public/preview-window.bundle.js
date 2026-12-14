(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // node_modules/react/cjs/react.production.min.js
  var require_react_production_min = __commonJS({
    "node_modules/react/cjs/react.production.min.js"(exports) {
      "use strict";
      init_inject_globals();
      var l = /* @__PURE__ */ Symbol.for("react.element");
      var n = /* @__PURE__ */ Symbol.for("react.portal");
      var p = /* @__PURE__ */ Symbol.for("react.fragment");
      var q = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var r = /* @__PURE__ */ Symbol.for("react.profiler");
      var t = /* @__PURE__ */ Symbol.for("react.provider");
      var u = /* @__PURE__ */ Symbol.for("react.context");
      var v = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var w = /* @__PURE__ */ Symbol.for("react.suspense");
      var x = /* @__PURE__ */ Symbol.for("react.memo");
      var y = /* @__PURE__ */ Symbol.for("react.lazy");
      var z = Symbol.iterator;
      function A(a) {
        if (null === a || "object" !== typeof a) return null;
        a = z && a[z] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var B = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function() {
      }, enqueueReplaceState: function() {
      }, enqueueSetState: function() {
      } };
      var C = Object.assign;
      var D = {};
      function E(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      E.prototype.isReactComponent = {};
      E.prototype.setState = function(a, b) {
        if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a, b, "setState");
      };
      E.prototype.forceUpdate = function(a) {
        this.updater.enqueueForceUpdate(this, a, "forceUpdate");
      };
      function F() {
      }
      F.prototype = E.prototype;
      function G(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      var H = G.prototype = new F();
      H.constructor = G;
      C(H, E.prototype);
      H.isPureReactComponent = true;
      var I = Array.isArray;
      var J = Object.prototype.hasOwnProperty;
      var K = { current: null };
      var L = { key: true, ref: true, __self: true, __source: true };
      function M(a, b, e) {
        var d, c = {}, k = null, h15 = null;
        if (null != b) for (d in void 0 !== b.ref && (h15 = b.ref), void 0 !== b.key && (k = "" + b.key), b) J.call(b, d) && !L.hasOwnProperty(d) && (c[d] = b[d]);
        var g = arguments.length - 2;
        if (1 === g) c.children = e;
        else if (1 < g) {
          for (var f = Array(g), m = 0; m < g; m++) f[m] = arguments[m + 2];
          c.children = f;
        }
        if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
        return { $$typeof: l, type: a, key: k, ref: h15, props: c, _owner: K.current };
      }
      function N(a, b) {
        return { $$typeof: l, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
      }
      function O(a) {
        return "object" === typeof a && null !== a && a.$$typeof === l;
      }
      function escape(a) {
        var b = { "=": "=0", ":": "=2" };
        return "$" + a.replace(/[=:]/g, function(a2) {
          return b[a2];
        });
      }
      var P = /\/+/g;
      function Q(a, b) {
        return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
      }
      function R(a, b, e, d, c) {
        var k = typeof a;
        if ("undefined" === k || "boolean" === k) a = null;
        var h15 = false;
        if (null === a) h15 = true;
        else switch (k) {
          case "string":
          case "number":
            h15 = true;
            break;
          case "object":
            switch (a.$$typeof) {
              case l:
              case n:
                h15 = true;
            }
        }
        if (h15) return h15 = a, c = c(h15), a = "" === d ? "." + Q(h15, 0) : d, I(c) ? (e = "", null != a && (e = a.replace(P, "$&/") + "/"), R(c, b, e, "", function(a2) {
          return a2;
        })) : null != c && (O(c) && (c = N(c, e + (!c.key || h15 && h15.key === c.key ? "" : ("" + c.key).replace(P, "$&/") + "/") + a)), b.push(c)), 1;
        h15 = 0;
        d = "" === d ? "." : d + ":";
        if (I(a)) for (var g = 0; g < a.length; g++) {
          k = a[g];
          var f = d + Q(k, g);
          h15 += R(k, b, e, f, c);
        }
        else if (f = A(a), "function" === typeof f) for (a = f.call(a), g = 0; !(k = a.next()).done; ) k = k.value, f = d + Q(k, g++), h15 += R(k, b, e, f, c);
        else if ("object" === k) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
        return h15;
      }
      function S(a, b, e) {
        if (null == a) return a;
        var d = [], c = 0;
        R(a, d, "", "", function(a2) {
          return b.call(e, a2, c++);
        });
        return d;
      }
      function T(a) {
        if (-1 === a._status) {
          var b = a._result;
          b = b();
          b.then(function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
          }, function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
          });
          -1 === a._status && (a._status = 0, a._result = b);
        }
        if (1 === a._status) return a._result.default;
        throw a._result;
      }
      var U = { current: null };
      var V = { transition: null };
      var W = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: V, ReactCurrentOwner: K };
      function X() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      exports.Children = { map: S, forEach: function(a, b, e) {
        S(a, function() {
          b.apply(this, arguments);
        }, e);
      }, count: function(a) {
        var b = 0;
        S(a, function() {
          b++;
        });
        return b;
      }, toArray: function(a) {
        return S(a, function(a2) {
          return a2;
        }) || [];
      }, only: function(a) {
        if (!O(a)) throw Error("React.Children.only expected to receive a single React element child.");
        return a;
      } };
      exports.Component = E;
      exports.Fragment = p;
      exports.Profiler = r;
      exports.PureComponent = G;
      exports.StrictMode = q;
      exports.Suspense = w;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W;
      exports.act = X;
      exports.cloneElement = function(a, b, e) {
        if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
        var d = C({}, a.props), c = a.key, k = a.ref, h15 = a._owner;
        if (null != b) {
          void 0 !== b.ref && (k = b.ref, h15 = K.current);
          void 0 !== b.key && (c = "" + b.key);
          if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
          for (f in b) J.call(b, f) && !L.hasOwnProperty(f) && (d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
        }
        var f = arguments.length - 2;
        if (1 === f) d.children = e;
        else if (1 < f) {
          g = Array(f);
          for (var m = 0; m < f; m++) g[m] = arguments[m + 2];
          d.children = g;
        }
        return { $$typeof: l, type: a.type, key: c, ref: k, props: d, _owner: h15 };
      };
      exports.createContext = function(a) {
        a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
        a.Provider = { $$typeof: t, _context: a };
        return a.Consumer = a;
      };
      exports.createElement = M;
      exports.createFactory = function(a) {
        var b = M.bind(null, a);
        b.type = a;
        return b;
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(a) {
        return { $$typeof: v, render: a };
      };
      exports.isValidElement = O;
      exports.lazy = function(a) {
        return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T };
      };
      exports.memo = function(a, b) {
        return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
      };
      exports.startTransition = function(a) {
        var b = V.transition;
        V.transition = {};
        try {
          a();
        } finally {
          V.transition = b;
        }
      };
      exports.unstable_act = X;
      exports.useCallback = function(a, b) {
        return U.current.useCallback(a, b);
      };
      exports.useContext = function(a) {
        return U.current.useContext(a);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(a) {
        return U.current.useDeferredValue(a);
      };
      exports.useEffect = function(a, b) {
        return U.current.useEffect(a, b);
      };
      exports.useId = function() {
        return U.current.useId();
      };
      exports.useImperativeHandle = function(a, b, e) {
        return U.current.useImperativeHandle(a, b, e);
      };
      exports.useInsertionEffect = function(a, b) {
        return U.current.useInsertionEffect(a, b);
      };
      exports.useLayoutEffect = function(a, b) {
        return U.current.useLayoutEffect(a, b);
      };
      exports.useMemo = function(a, b) {
        return U.current.useMemo(a, b);
      };
      exports.useReducer = function(a, b, e) {
        return U.current.useReducer(a, b, e);
      };
      exports.useRef = function(a) {
        return U.current.useRef(a);
      };
      exports.useState = function(a) {
        return U.current.useState(a);
      };
      exports.useSyncExternalStore = function(a, b, e) {
        return U.current.useSyncExternalStore(a, b, e);
      };
      exports.useTransition = function() {
        return U.current.useTransition();
      };
      exports.version = "18.3.1";
    }
  });

  // node_modules/react/index.js
  var require_react = __commonJS({
    "node_modules/react/index.js"(exports, module) {
      "use strict";
      init_inject_globals();
      if (true) {
        module.exports = require_react_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/scheduler/cjs/scheduler.production.min.js
  var require_scheduler_production_min = __commonJS({
    "node_modules/scheduler/cjs/scheduler.production.min.js"(exports) {
      "use strict";
      init_inject_globals();
      function f(a, b) {
        var c = a.length;
        a.push(b);
        a: for (; 0 < c; ) {
          var d = c - 1 >>> 1, e = a[d];
          if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
          else break a;
        }
      }
      function h15(a) {
        return 0 === a.length ? null : a[0];
      }
      function k(a) {
        if (0 === a.length) return null;
        var b = a[0], c = a.pop();
        if (c !== b) {
          a[0] = c;
          a: for (var d = 0, e = a.length, w = e >>> 1; d < w; ) {
            var m = 2 * (d + 1) - 1, C = a[m], n = m + 1, x = a[n];
            if (0 > g(C, c)) n < e && 0 > g(x, C) ? (a[d] = x, a[n] = c, d = n) : (a[d] = C, a[m] = c, d = m);
            else if (n < e && 0 > g(x, c)) a[d] = x, a[n] = c, d = n;
            else break a;
          }
        }
        return b;
      }
      function g(a, b) {
        var c = a.sortIndex - b.sortIndex;
        return 0 !== c ? c : a.id - b.id;
      }
      if ("object" === typeof performance && "function" === typeof performance.now) {
        l = performance;
        exports.unstable_now = function() {
          return l.now();
        };
      } else {
        p = Date, q = p.now();
        exports.unstable_now = function() {
          return p.now() - q;
        };
      }
      var l;
      var p;
      var q;
      var r = [];
      var t = [];
      var u = 1;
      var v = null;
      var y = 3;
      var z = false;
      var A = false;
      var B = false;
      var D = "function" === typeof setTimeout ? setTimeout : null;
      var E = "function" === typeof clearTimeout ? clearTimeout : null;
      var F = "undefined" !== typeof setImmediate ? setImmediate : null;
      "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function G(a) {
        for (var b = h15(t); null !== b; ) {
          if (null === b.callback) k(t);
          else if (b.startTime <= a) k(t), b.sortIndex = b.expirationTime, f(r, b);
          else break;
          b = h15(t);
        }
      }
      function H(a) {
        B = false;
        G(a);
        if (!A) if (null !== h15(r)) A = true, I(J);
        else {
          var b = h15(t);
          null !== b && K(H, b.startTime - a);
        }
      }
      function J(a, b) {
        A = false;
        B && (B = false, E(L), L = -1);
        z = true;
        var c = y;
        try {
          G(b);
          for (v = h15(r); null !== v && (!(v.expirationTime > b) || a && !M()); ) {
            var d = v.callback;
            if ("function" === typeof d) {
              v.callback = null;
              y = v.priorityLevel;
              var e = d(v.expirationTime <= b);
              b = exports.unstable_now();
              "function" === typeof e ? v.callback = e : v === h15(r) && k(r);
              G(b);
            } else k(r);
            v = h15(r);
          }
          if (null !== v) var w = true;
          else {
            var m = h15(t);
            null !== m && K(H, m.startTime - b);
            w = false;
          }
          return w;
        } finally {
          v = null, y = c, z = false;
        }
      }
      var N = false;
      var O = null;
      var L = -1;
      var P = 5;
      var Q = -1;
      function M() {
        return exports.unstable_now() - Q < P ? false : true;
      }
      function R() {
        if (null !== O) {
          var a = exports.unstable_now();
          Q = a;
          var b = true;
          try {
            b = O(true, a);
          } finally {
            b ? S() : (N = false, O = null);
          }
        } else N = false;
      }
      var S;
      if ("function" === typeof F) S = function() {
        F(R);
      };
      else if ("undefined" !== typeof MessageChannel) {
        T = new MessageChannel(), U = T.port2;
        T.port1.onmessage = R;
        S = function() {
          U.postMessage(null);
        };
      } else S = function() {
        D(R, 0);
      };
      var T;
      var U;
      function I(a) {
        O = a;
        N || (N = true, S());
      }
      function K(a, b) {
        L = D(function() {
          a(exports.unstable_now());
        }, b);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(a) {
        a.callback = null;
      };
      exports.unstable_continueExecution = function() {
        A || z || (A = true, I(J));
      };
      exports.unstable_forceFrameRate = function(a) {
        0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < a ? Math.floor(1e3 / a) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return y;
      };
      exports.unstable_getFirstCallbackNode = function() {
        return h15(r);
      };
      exports.unstable_next = function(a) {
        switch (y) {
          case 1:
          case 2:
          case 3:
            var b = 3;
            break;
          default:
            b = y;
        }
        var c = y;
        y = b;
        try {
          return a();
        } finally {
          y = c;
        }
      };
      exports.unstable_pauseExecution = function() {
      };
      exports.unstable_requestPaint = function() {
      };
      exports.unstable_runWithPriority = function(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            a = 3;
        }
        var c = y;
        y = a;
        try {
          return b();
        } finally {
          y = c;
        }
      };
      exports.unstable_scheduleCallback = function(a, b, c) {
        var d = exports.unstable_now();
        "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
        switch (a) {
          case 1:
            var e = -1;
            break;
          case 2:
            e = 250;
            break;
          case 5:
            e = 1073741823;
            break;
          case 4:
            e = 1e4;
            break;
          default:
            e = 5e3;
        }
        e = c + e;
        a = { id: u++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
        c > d ? (a.sortIndex = c, f(t, a), null === h15(r) && a === h15(t) && (B ? (E(L), L = -1) : B = true, K(H, c - d))) : (a.sortIndex = e, f(r, a), A || z || (A = true, I(J)));
        return a;
      };
      exports.unstable_shouldYield = M;
      exports.unstable_wrapCallback = function(a) {
        var b = y;
        return function() {
          var c = y;
          y = b;
          try {
            return a.apply(this, arguments);
          } finally {
            y = c;
          }
        };
      };
    }
  });

  // node_modules/scheduler/index.js
  var require_scheduler = __commonJS({
    "node_modules/scheduler/index.js"(exports, module) {
      "use strict";
      init_inject_globals();
      if (true) {
        module.exports = require_scheduler_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/react-dom/cjs/react-dom.production.min.js
  var require_react_dom_production_min = __commonJS({
    "node_modules/react-dom/cjs/react-dom.production.min.js"(exports) {
      "use strict";
      init_inject_globals();
      var aa = require_react();
      var ca = require_scheduler();
      function p(a) {
        for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
        return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      var da = /* @__PURE__ */ new Set();
      var ea = {};
      function fa(a, b) {
        ha(a, b);
        ha(a + "Capture", b);
      }
      function ha(a, b) {
        ea[a] = b;
        for (a = 0; a < b.length; a++) da.add(b[a]);
      }
      var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement);
      var ja = Object.prototype.hasOwnProperty;
      var ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
      var la = {};
      var ma = {};
      function oa(a) {
        if (ja.call(ma, a)) return true;
        if (ja.call(la, a)) return false;
        if (ka.test(a)) return ma[a] = true;
        la[a] = true;
        return false;
      }
      function pa(a, b, c, d) {
        if (null !== c && 0 === c.type) return false;
        switch (typeof b) {
          case "function":
          case "symbol":
            return true;
          case "boolean":
            if (d) return false;
            if (null !== c) return !c.acceptsBooleans;
            a = a.toLowerCase().slice(0, 5);
            return "data-" !== a && "aria-" !== a;
          default:
            return false;
        }
      }
      function qa(a, b, c, d) {
        if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
        if (d) return false;
        if (null !== c) switch (c.type) {
          case 3:
            return !b;
          case 4:
            return false === b;
          case 5:
            return isNaN(b);
          case 6:
            return isNaN(b) || 1 > b;
        }
        return false;
      }
      function v(a, b, c, d, e, f, g) {
        this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
        this.attributeName = d;
        this.attributeNamespace = e;
        this.mustUseProperty = c;
        this.propertyName = a;
        this.type = b;
        this.sanitizeURL = f;
        this.removeEmptyString = g;
      }
      var z = {};
      "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
        z[a] = new v(a, 0, false, a, null, false, false);
      });
      [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
        var b = a[0];
        z[b] = new v(b, 1, false, a[1], null, false, false);
      });
      ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
        z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
      });
      ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
        z[a] = new v(a, 2, false, a, null, false, false);
      });
      "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
        z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
      });
      ["checked", "multiple", "muted", "selected"].forEach(function(a) {
        z[a] = new v(a, 3, true, a, null, false, false);
      });
      ["capture", "download"].forEach(function(a) {
        z[a] = new v(a, 4, false, a, null, false, false);
      });
      ["cols", "rows", "size", "span"].forEach(function(a) {
        z[a] = new v(a, 6, false, a, null, false, false);
      });
      ["rowSpan", "start"].forEach(function(a) {
        z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
      });
      var ra = /[\-:]([a-z])/g;
      function sa(a) {
        return a[1].toUpperCase();
      }
      "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
        var b = a.replace(
          ra,
          sa
        );
        z[b] = new v(b, 1, false, a, null, false, false);
      });
      "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
      });
      ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
      });
      ["tabIndex", "crossOrigin"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
      });
      z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
      ["src", "href", "action", "formAction"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
      });
      function ta(a, b, c, d) {
        var e = z.hasOwnProperty(b) ? z[b] : null;
        if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
      }
      var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      var va = /* @__PURE__ */ Symbol.for("react.element");
      var wa = /* @__PURE__ */ Symbol.for("react.portal");
      var ya = /* @__PURE__ */ Symbol.for("react.fragment");
      var za = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var Aa = /* @__PURE__ */ Symbol.for("react.profiler");
      var Ba = /* @__PURE__ */ Symbol.for("react.provider");
      var Ca = /* @__PURE__ */ Symbol.for("react.context");
      var Da = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var Ea = /* @__PURE__ */ Symbol.for("react.suspense");
      var Fa = /* @__PURE__ */ Symbol.for("react.suspense_list");
      var Ga = /* @__PURE__ */ Symbol.for("react.memo");
      var Ha = /* @__PURE__ */ Symbol.for("react.lazy");
      var Ia = /* @__PURE__ */ Symbol.for("react.offscreen");
      var Ja = Symbol.iterator;
      function Ka(a) {
        if (null === a || "object" !== typeof a) return null;
        a = Ja && a[Ja] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var A = Object.assign;
      var La;
      function Ma(a) {
        if (void 0 === La) try {
          throw Error();
        } catch (c) {
          var b = c.stack.trim().match(/\n( *(at )?)/);
          La = b && b[1] || "";
        }
        return "\n" + La + a;
      }
      var Na = false;
      function Oa(a, b) {
        if (!a || Na) return "";
        Na = true;
        var c = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          if (b) if (b = function() {
            throw Error();
          }, Object.defineProperty(b.prototype, "props", { set: function() {
            throw Error();
          } }), "object" === typeof Reflect && Reflect.construct) {
            try {
              Reflect.construct(b, []);
            } catch (l) {
              var d = l;
            }
            Reflect.construct(a, [], b);
          } else {
            try {
              b.call();
            } catch (l) {
              d = l;
            }
            a.call(b.prototype);
          }
          else {
            try {
              throw Error();
            } catch (l) {
              d = l;
            }
            a();
          }
        } catch (l) {
          if (l && d && "string" === typeof l.stack) {
            for (var e = l.stack.split("\n"), f = d.stack.split("\n"), g = e.length - 1, h15 = f.length - 1; 1 <= g && 0 <= h15 && e[g] !== f[h15]; ) h15--;
            for (; 1 <= g && 0 <= h15; g--, h15--) if (e[g] !== f[h15]) {
              if (1 !== g || 1 !== h15) {
                do
                  if (g--, h15--, 0 > h15 || e[g] !== f[h15]) {
                    var k = "\n" + e[g].replace(" at new ", " at ");
                    a.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", a.displayName));
                    return k;
                  }
                while (1 <= g && 0 <= h15);
              }
              break;
            }
          }
        } finally {
          Na = false, Error.prepareStackTrace = c;
        }
        return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
      }
      function Pa(a) {
        switch (a.tag) {
          case 5:
            return Ma(a.type);
          case 16:
            return Ma("Lazy");
          case 13:
            return Ma("Suspense");
          case 19:
            return Ma("SuspenseList");
          case 0:
          case 2:
          case 15:
            return a = Oa(a.type, false), a;
          case 11:
            return a = Oa(a.type.render, false), a;
          case 1:
            return a = Oa(a.type, true), a;
          default:
            return "";
        }
      }
      function Qa(a) {
        if (null == a) return null;
        if ("function" === typeof a) return a.displayName || a.name || null;
        if ("string" === typeof a) return a;
        switch (a) {
          case ya:
            return "Fragment";
          case wa:
            return "Portal";
          case Aa:
            return "Profiler";
          case za:
            return "StrictMode";
          case Ea:
            return "Suspense";
          case Fa:
            return "SuspenseList";
        }
        if ("object" === typeof a) switch (a.$$typeof) {
          case Ca:
            return (a.displayName || "Context") + ".Consumer";
          case Ba:
            return (a._context.displayName || "Context") + ".Provider";
          case Da:
            var b = a.render;
            a = a.displayName;
            a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
            return a;
          case Ga:
            return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
          case Ha:
            b = a._payload;
            a = a._init;
            try {
              return Qa(a(b));
            } catch (c) {
            }
        }
        return null;
      }
      function Ra(a) {
        var b = a.type;
        switch (a.tag) {
          case 24:
            return "Cache";
          case 9:
            return (b.displayName || "Context") + ".Consumer";
          case 10:
            return (b._context.displayName || "Context") + ".Provider";
          case 18:
            return "DehydratedFragment";
          case 11:
            return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
          case 7:
            return "Fragment";
          case 5:
            return b;
          case 4:
            return "Portal";
          case 3:
            return "Root";
          case 6:
            return "Text";
          case 16:
            return Qa(b);
          case 8:
            return b === za ? "StrictMode" : "Mode";
          case 22:
            return "Offscreen";
          case 12:
            return "Profiler";
          case 21:
            return "Scope";
          case 13:
            return "Suspense";
          case 19:
            return "SuspenseList";
          case 25:
            return "TracingMarker";
          case 1:
          case 0:
          case 17:
          case 2:
          case 14:
          case 15:
            if ("function" === typeof b) return b.displayName || b.name || null;
            if ("string" === typeof b) return b;
        }
        return null;
      }
      function Sa(a) {
        switch (typeof a) {
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return a;
          case "object":
            return a;
          default:
            return "";
        }
      }
      function Ta(a) {
        var b = a.type;
        return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
      }
      function Ua(a) {
        var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
        if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
          var e = c.get, f = c.set;
          Object.defineProperty(a, b, { configurable: true, get: function() {
            return e.call(this);
          }, set: function(a2) {
            d = "" + a2;
            f.call(this, a2);
          } });
          Object.defineProperty(a, b, { enumerable: c.enumerable });
          return { getValue: function() {
            return d;
          }, setValue: function(a2) {
            d = "" + a2;
          }, stopTracking: function() {
            a._valueTracker = null;
            delete a[b];
          } };
        }
      }
      function Va(a) {
        a._valueTracker || (a._valueTracker = Ua(a));
      }
      function Wa(a) {
        if (!a) return false;
        var b = a._valueTracker;
        if (!b) return true;
        var c = b.getValue();
        var d = "";
        a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
        a = d;
        return a !== c ? (b.setValue(a), true) : false;
      }
      function Xa(a) {
        a = a || ("undefined" !== typeof document ? document : void 0);
        if ("undefined" === typeof a) return null;
        try {
          return a.activeElement || a.body;
        } catch (b) {
          return a.body;
        }
      }
      function Ya(a, b) {
        var c = b.checked;
        return A({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
      }
      function Za(a, b) {
        var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
        c = Sa(null != b.value ? b.value : c);
        a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
      }
      function ab(a, b) {
        b = b.checked;
        null != b && ta(a, "checked", b, false);
      }
      function bb(a, b) {
        ab(a, b);
        var c = Sa(b.value), d = b.type;
        if (null != c) if ("number" === d) {
          if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
        } else a.value !== "" + c && (a.value = "" + c);
        else if ("submit" === d || "reset" === d) {
          a.removeAttribute("value");
          return;
        }
        b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
        null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
      }
      function db(a, b, c) {
        if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
          var d = b.type;
          if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
          b = "" + a._wrapperState.initialValue;
          c || b === a.value || (a.value = b);
          a.defaultValue = b;
        }
        c = a.name;
        "" !== c && (a.name = "");
        a.defaultChecked = !!a._wrapperState.initialChecked;
        "" !== c && (a.name = c);
      }
      function cb(a, b, c) {
        if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
      }
      var eb = Array.isArray;
      function fb(a, b, c, d) {
        a = a.options;
        if (b) {
          b = {};
          for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
          for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
        } else {
          c = "" + Sa(c);
          b = null;
          for (e = 0; e < a.length; e++) {
            if (a[e].value === c) {
              a[e].selected = true;
              d && (a[e].defaultSelected = true);
              return;
            }
            null !== b || a[e].disabled || (b = a[e]);
          }
          null !== b && (b.selected = true);
        }
      }
      function gb(a, b) {
        if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
        return A({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
      }
      function hb(a, b) {
        var c = b.value;
        if (null == c) {
          c = b.children;
          b = b.defaultValue;
          if (null != c) {
            if (null != b) throw Error(p(92));
            if (eb(c)) {
              if (1 < c.length) throw Error(p(93));
              c = c[0];
            }
            b = c;
          }
          null == b && (b = "");
          c = b;
        }
        a._wrapperState = { initialValue: Sa(c) };
      }
      function ib(a, b) {
        var c = Sa(b.value), d = Sa(b.defaultValue);
        null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
        null != d && (a.defaultValue = "" + d);
      }
      function jb(a) {
        var b = a.textContent;
        b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
      }
      function kb(a) {
        switch (a) {
          case "svg":
            return "http://www.w3.org/2000/svg";
          case "math":
            return "http://www.w3.org/1998/Math/MathML";
          default:
            return "http://www.w3.org/1999/xhtml";
        }
      }
      function lb(a, b) {
        return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
      }
      var mb;
      var nb = (function(a) {
        return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
          MSApp.execUnsafeLocalFunction(function() {
            return a(b, c, d, e);
          });
        } : a;
      })(function(a, b) {
        if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
        else {
          mb = mb || document.createElement("div");
          mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
          for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
          for (; b.firstChild; ) a.appendChild(b.firstChild);
        }
      });
      function ob(a, b) {
        if (b) {
          var c = a.firstChild;
          if (c && c === a.lastChild && 3 === c.nodeType) {
            c.nodeValue = b;
            return;
          }
        }
        a.textContent = b;
      }
      var pb = {
        animationIterationCount: true,
        aspectRatio: true,
        borderImageOutset: true,
        borderImageSlice: true,
        borderImageWidth: true,
        boxFlex: true,
        boxFlexGroup: true,
        boxOrdinalGroup: true,
        columnCount: true,
        columns: true,
        flex: true,
        flexGrow: true,
        flexPositive: true,
        flexShrink: true,
        flexNegative: true,
        flexOrder: true,
        gridArea: true,
        gridRow: true,
        gridRowEnd: true,
        gridRowSpan: true,
        gridRowStart: true,
        gridColumn: true,
        gridColumnEnd: true,
        gridColumnSpan: true,
        gridColumnStart: true,
        fontWeight: true,
        lineClamp: true,
        lineHeight: true,
        opacity: true,
        order: true,
        orphans: true,
        tabSize: true,
        widows: true,
        zIndex: true,
        zoom: true,
        fillOpacity: true,
        floodOpacity: true,
        stopOpacity: true,
        strokeDasharray: true,
        strokeDashoffset: true,
        strokeMiterlimit: true,
        strokeOpacity: true,
        strokeWidth: true
      };
      var qb = ["Webkit", "ms", "Moz", "O"];
      Object.keys(pb).forEach(function(a) {
        qb.forEach(function(b) {
          b = b + a.charAt(0).toUpperCase() + a.substring(1);
          pb[b] = pb[a];
        });
      });
      function rb(a, b, c) {
        return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
      }
      function sb(a, b) {
        a = a.style;
        for (var c in b) if (b.hasOwnProperty(c)) {
          var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
          "float" === c && (c = "cssFloat");
          d ? a.setProperty(c, e) : a[c] = e;
        }
      }
      var tb = A({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
      function ub(a, b) {
        if (b) {
          if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
          if (null != b.dangerouslySetInnerHTML) {
            if (null != b.children) throw Error(p(60));
            if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
          }
          if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
        }
      }
      function vb(a, b) {
        if (-1 === a.indexOf("-")) return "string" === typeof b.is;
        switch (a) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return false;
          default:
            return true;
        }
      }
      var wb = null;
      function xb(a) {
        a = a.target || a.srcElement || window;
        a.correspondingUseElement && (a = a.correspondingUseElement);
        return 3 === a.nodeType ? a.parentNode : a;
      }
      var yb = null;
      var zb = null;
      var Ab = null;
      function Bb(a) {
        if (a = Cb(a)) {
          if ("function" !== typeof yb) throw Error(p(280));
          var b = a.stateNode;
          b && (b = Db(b), yb(a.stateNode, a.type, b));
        }
      }
      function Eb(a) {
        zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
      }
      function Fb() {
        if (zb) {
          var a = zb, b = Ab;
          Ab = zb = null;
          Bb(a);
          if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
        }
      }
      function Gb(a, b) {
        return a(b);
      }
      function Hb() {
      }
      var Ib = false;
      function Jb(a, b, c) {
        if (Ib) return a(b, c);
        Ib = true;
        try {
          return Gb(a, b, c);
        } finally {
          if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
        }
      }
      function Kb(a, b) {
        var c = a.stateNode;
        if (null === c) return null;
        var d = Db(c);
        if (null === d) return null;
        c = d[b];
        a: switch (b) {
          case "onClick":
          case "onClickCapture":
          case "onDoubleClick":
          case "onDoubleClickCapture":
          case "onMouseDown":
          case "onMouseDownCapture":
          case "onMouseMove":
          case "onMouseMoveCapture":
          case "onMouseUp":
          case "onMouseUpCapture":
          case "onMouseEnter":
            (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
            a = !d;
            break a;
          default:
            a = false;
        }
        if (a) return null;
        if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
        return c;
      }
      var Lb = false;
      if (ia) try {
        Mb = {};
        Object.defineProperty(Mb, "passive", { get: function() {
          Lb = true;
        } });
        window.addEventListener("test", Mb, Mb);
        window.removeEventListener("test", Mb, Mb);
      } catch (a) {
        Lb = false;
      }
      var Mb;
      function Nb(a, b, c, d, e, f, g, h15, k) {
        var l = Array.prototype.slice.call(arguments, 3);
        try {
          b.apply(c, l);
        } catch (m) {
          this.onError(m);
        }
      }
      var Ob = false;
      var Pb = null;
      var Qb = false;
      var Rb = null;
      var Sb = { onError: function(a) {
        Ob = true;
        Pb = a;
      } };
      function Tb(a, b, c, d, e, f, g, h15, k) {
        Ob = false;
        Pb = null;
        Nb.apply(Sb, arguments);
      }
      function Ub(a, b, c, d, e, f, g, h15, k) {
        Tb.apply(this, arguments);
        if (Ob) {
          if (Ob) {
            var l = Pb;
            Ob = false;
            Pb = null;
          } else throw Error(p(198));
          Qb || (Qb = true, Rb = l);
        }
      }
      function Vb(a) {
        var b = a, c = a;
        if (a.alternate) for (; b.return; ) b = b.return;
        else {
          a = b;
          do
            b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
          while (a);
        }
        return 3 === b.tag ? c : null;
      }
      function Wb(a) {
        if (13 === a.tag) {
          var b = a.memoizedState;
          null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
          if (null !== b) return b.dehydrated;
        }
        return null;
      }
      function Xb(a) {
        if (Vb(a) !== a) throw Error(p(188));
      }
      function Yb(a) {
        var b = a.alternate;
        if (!b) {
          b = Vb(a);
          if (null === b) throw Error(p(188));
          return b !== a ? null : a;
        }
        for (var c = a, d = b; ; ) {
          var e = c.return;
          if (null === e) break;
          var f = e.alternate;
          if (null === f) {
            d = e.return;
            if (null !== d) {
              c = d;
              continue;
            }
            break;
          }
          if (e.child === f.child) {
            for (f = e.child; f; ) {
              if (f === c) return Xb(e), a;
              if (f === d) return Xb(e), b;
              f = f.sibling;
            }
            throw Error(p(188));
          }
          if (c.return !== d.return) c = e, d = f;
          else {
            for (var g = false, h15 = e.child; h15; ) {
              if (h15 === c) {
                g = true;
                c = e;
                d = f;
                break;
              }
              if (h15 === d) {
                g = true;
                d = e;
                c = f;
                break;
              }
              h15 = h15.sibling;
            }
            if (!g) {
              for (h15 = f.child; h15; ) {
                if (h15 === c) {
                  g = true;
                  c = f;
                  d = e;
                  break;
                }
                if (h15 === d) {
                  g = true;
                  d = f;
                  c = e;
                  break;
                }
                h15 = h15.sibling;
              }
              if (!g) throw Error(p(189));
            }
          }
          if (c.alternate !== d) throw Error(p(190));
        }
        if (3 !== c.tag) throw Error(p(188));
        return c.stateNode.current === c ? a : b;
      }
      function Zb(a) {
        a = Yb(a);
        return null !== a ? $b(a) : null;
      }
      function $b(a) {
        if (5 === a.tag || 6 === a.tag) return a;
        for (a = a.child; null !== a; ) {
          var b = $b(a);
          if (null !== b) return b;
          a = a.sibling;
        }
        return null;
      }
      var ac = ca.unstable_scheduleCallback;
      var bc = ca.unstable_cancelCallback;
      var cc = ca.unstable_shouldYield;
      var dc = ca.unstable_requestPaint;
      var B = ca.unstable_now;
      var ec = ca.unstable_getCurrentPriorityLevel;
      var fc = ca.unstable_ImmediatePriority;
      var gc = ca.unstable_UserBlockingPriority;
      var hc = ca.unstable_NormalPriority;
      var ic = ca.unstable_LowPriority;
      var jc = ca.unstable_IdlePriority;
      var kc = null;
      var lc = null;
      function mc(a) {
        if (lc && "function" === typeof lc.onCommitFiberRoot) try {
          lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
        } catch (b) {
        }
      }
      var oc = Math.clz32 ? Math.clz32 : nc;
      var pc = Math.log;
      var qc = Math.LN2;
      function nc(a) {
        a >>>= 0;
        return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
      }
      var rc = 64;
      var sc = 4194304;
      function tc(a) {
        switch (a & -a) {
          case 1:
            return 1;
          case 2:
            return 2;
          case 4:
            return 4;
          case 8:
            return 8;
          case 16:
            return 16;
          case 32:
            return 32;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return a & 4194240;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return a & 130023424;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 1073741824;
          default:
            return a;
        }
      }
      function uc(a, b) {
        var c = a.pendingLanes;
        if (0 === c) return 0;
        var d = 0, e = a.suspendedLanes, f = a.pingedLanes, g = c & 268435455;
        if (0 !== g) {
          var h15 = g & ~e;
          0 !== h15 ? d = tc(h15) : (f &= g, 0 !== f && (d = tc(f)));
        } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f && (d = tc(f));
        if (0 === d) return 0;
        if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f = b & -b, e >= f || 16 === e && 0 !== (f & 4194240))) return b;
        0 !== (d & 4) && (d |= c & 16);
        b = a.entangledLanes;
        if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
        return d;
      }
      function vc(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 4:
            return b + 250;
          case 8:
          case 16:
          case 32:
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return b + 5e3;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return -1;
          case 134217728:
          case 268435456:
          case 536870912:
          case 1073741824:
            return -1;
          default:
            return -1;
        }
      }
      function wc(a, b) {
        for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f = a.pendingLanes; 0 < f; ) {
          var g = 31 - oc(f), h15 = 1 << g, k = e[g];
          if (-1 === k) {
            if (0 === (h15 & c) || 0 !== (h15 & d)) e[g] = vc(h15, b);
          } else k <= b && (a.expiredLanes |= h15);
          f &= ~h15;
        }
      }
      function xc(a) {
        a = a.pendingLanes & -1073741825;
        return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
      }
      function yc() {
        var a = rc;
        rc <<= 1;
        0 === (rc & 4194240) && (rc = 64);
        return a;
      }
      function zc(a) {
        for (var b = [], c = 0; 31 > c; c++) b.push(a);
        return b;
      }
      function Ac(a, b, c) {
        a.pendingLanes |= b;
        536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
        a = a.eventTimes;
        b = 31 - oc(b);
        a[b] = c;
      }
      function Bc(a, b) {
        var c = a.pendingLanes & ~b;
        a.pendingLanes = b;
        a.suspendedLanes = 0;
        a.pingedLanes = 0;
        a.expiredLanes &= b;
        a.mutableReadLanes &= b;
        a.entangledLanes &= b;
        b = a.entanglements;
        var d = a.eventTimes;
        for (a = a.expirationTimes; 0 < c; ) {
          var e = 31 - oc(c), f = 1 << e;
          b[e] = 0;
          d[e] = -1;
          a[e] = -1;
          c &= ~f;
        }
      }
      function Cc(a, b) {
        var c = a.entangledLanes |= b;
        for (a = a.entanglements; c; ) {
          var d = 31 - oc(c), e = 1 << d;
          e & b | a[d] & b && (a[d] |= b);
          c &= ~e;
        }
      }
      var C = 0;
      function Dc(a) {
        a &= -a;
        return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
      }
      var Ec;
      var Fc;
      var Gc;
      var Hc;
      var Ic;
      var Jc = false;
      var Kc = [];
      var Lc = null;
      var Mc = null;
      var Nc = null;
      var Oc = /* @__PURE__ */ new Map();
      var Pc = /* @__PURE__ */ new Map();
      var Qc = [];
      var Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
      function Sc(a, b) {
        switch (a) {
          case "focusin":
          case "focusout":
            Lc = null;
            break;
          case "dragenter":
          case "dragleave":
            Mc = null;
            break;
          case "mouseover":
          case "mouseout":
            Nc = null;
            break;
          case "pointerover":
          case "pointerout":
            Oc.delete(b.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            Pc.delete(b.pointerId);
        }
      }
      function Tc(a, b, c, d, e, f) {
        if (null === a || a.nativeEvent !== f) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
        a.eventSystemFlags |= d;
        b = a.targetContainers;
        null !== e && -1 === b.indexOf(e) && b.push(e);
        return a;
      }
      function Uc(a, b, c, d, e) {
        switch (b) {
          case "focusin":
            return Lc = Tc(Lc, a, b, c, d, e), true;
          case "dragenter":
            return Mc = Tc(Mc, a, b, c, d, e), true;
          case "mouseover":
            return Nc = Tc(Nc, a, b, c, d, e), true;
          case "pointerover":
            var f = e.pointerId;
            Oc.set(f, Tc(Oc.get(f) || null, a, b, c, d, e));
            return true;
          case "gotpointercapture":
            return f = e.pointerId, Pc.set(f, Tc(Pc.get(f) || null, a, b, c, d, e)), true;
        }
        return false;
      }
      function Vc(a) {
        var b = Wc(a.target);
        if (null !== b) {
          var c = Vb(b);
          if (null !== c) {
            if (b = c.tag, 13 === b) {
              if (b = Wb(c), null !== b) {
                a.blockedOn = b;
                Ic(a.priority, function() {
                  Gc(c);
                });
                return;
              }
            } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
              a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
              return;
            }
          }
        }
        a.blockedOn = null;
      }
      function Xc(a) {
        if (null !== a.blockedOn) return false;
        for (var b = a.targetContainers; 0 < b.length; ) {
          var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
          if (null === c) {
            c = a.nativeEvent;
            var d = new c.constructor(c.type, c);
            wb = d;
            c.target.dispatchEvent(d);
            wb = null;
          } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
          b.shift();
        }
        return true;
      }
      function Zc(a, b, c) {
        Xc(a) && c.delete(b);
      }
      function $c() {
        Jc = false;
        null !== Lc && Xc(Lc) && (Lc = null);
        null !== Mc && Xc(Mc) && (Mc = null);
        null !== Nc && Xc(Nc) && (Nc = null);
        Oc.forEach(Zc);
        Pc.forEach(Zc);
      }
      function ad(a, b) {
        a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
      }
      function bd(a) {
        function b(b2) {
          return ad(b2, a);
        }
        if (0 < Kc.length) {
          ad(Kc[0], a);
          for (var c = 1; c < Kc.length; c++) {
            var d = Kc[c];
            d.blockedOn === a && (d.blockedOn = null);
          }
        }
        null !== Lc && ad(Lc, a);
        null !== Mc && ad(Mc, a);
        null !== Nc && ad(Nc, a);
        Oc.forEach(b);
        Pc.forEach(b);
        for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
        for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
      }
      var cd = ua.ReactCurrentBatchConfig;
      var dd = true;
      function ed(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 1, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function gd(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 4, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function fd(a, b, c, d) {
        if (dd) {
          var e = Yc(a, b, c, d);
          if (null === e) hd(a, b, d, id, c), Sc(a, d);
          else if (Uc(e, a, b, c, d)) d.stopPropagation();
          else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
            for (; null !== e; ) {
              var f = Cb(e);
              null !== f && Ec(f);
              f = Yc(a, b, c, d);
              null === f && hd(a, b, d, id, c);
              if (f === e) break;
              e = f;
            }
            null !== e && d.stopPropagation();
          } else hd(a, b, d, null, c);
        }
      }
      var id = null;
      function Yc(a, b, c, d) {
        id = null;
        a = xb(d);
        a = Wc(a);
        if (null !== a) if (b = Vb(a), null === b) a = null;
        else if (c = b.tag, 13 === c) {
          a = Wb(b);
          if (null !== a) return a;
          a = null;
        } else if (3 === c) {
          if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
          a = null;
        } else b !== a && (a = null);
        id = a;
        return null;
      }
      function jd(a) {
        switch (a) {
          case "cancel":
          case "click":
          case "close":
          case "contextmenu":
          case "copy":
          case "cut":
          case "auxclick":
          case "dblclick":
          case "dragend":
          case "dragstart":
          case "drop":
          case "focusin":
          case "focusout":
          case "input":
          case "invalid":
          case "keydown":
          case "keypress":
          case "keyup":
          case "mousedown":
          case "mouseup":
          case "paste":
          case "pause":
          case "play":
          case "pointercancel":
          case "pointerdown":
          case "pointerup":
          case "ratechange":
          case "reset":
          case "resize":
          case "seeked":
          case "submit":
          case "touchcancel":
          case "touchend":
          case "touchstart":
          case "volumechange":
          case "change":
          case "selectionchange":
          case "textInput":
          case "compositionstart":
          case "compositionend":
          case "compositionupdate":
          case "beforeblur":
          case "afterblur":
          case "beforeinput":
          case "blur":
          case "fullscreenchange":
          case "focus":
          case "hashchange":
          case "popstate":
          case "select":
          case "selectstart":
            return 1;
          case "drag":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "mousemove":
          case "mouseout":
          case "mouseover":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "scroll":
          case "toggle":
          case "touchmove":
          case "wheel":
          case "mouseenter":
          case "mouseleave":
          case "pointerenter":
          case "pointerleave":
            return 4;
          case "message":
            switch (ec()) {
              case fc:
                return 1;
              case gc:
                return 4;
              case hc:
              case ic:
                return 16;
              case jc:
                return 536870912;
              default:
                return 16;
            }
          default:
            return 16;
        }
      }
      var kd = null;
      var ld = null;
      var md = null;
      function nd() {
        if (md) return md;
        var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f = e.length;
        for (a = 0; a < c && b[a] === e[a]; a++) ;
        var g = c - a;
        for (d = 1; d <= g && b[c - d] === e[f - d]; d++) ;
        return md = e.slice(a, 1 < d ? 1 - d : void 0);
      }
      function od(a) {
        var b = a.keyCode;
        "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
        10 === a && (a = 13);
        return 32 <= a || 13 === a ? a : 0;
      }
      function pd() {
        return true;
      }
      function qd() {
        return false;
      }
      function rd(a) {
        function b(b2, d, e, f, g) {
          this._reactName = b2;
          this._targetInst = e;
          this.type = d;
          this.nativeEvent = f;
          this.target = g;
          this.currentTarget = null;
          for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f) : f[c]);
          this.isDefaultPrevented = (null != f.defaultPrevented ? f.defaultPrevented : false === f.returnValue) ? pd : qd;
          this.isPropagationStopped = qd;
          return this;
        }
        A(b.prototype, { preventDefault: function() {
          this.defaultPrevented = true;
          var a2 = this.nativeEvent;
          a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
        }, stopPropagation: function() {
          var a2 = this.nativeEvent;
          a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
        }, persist: function() {
        }, isPersistent: pd });
        return b;
      }
      var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
        return a.timeStamp || Date.now();
      }, defaultPrevented: 0, isTrusted: 0 };
      var td = rd(sd);
      var ud = A({}, sd, { view: 0, detail: 0 });
      var vd = rd(ud);
      var wd;
      var xd;
      var yd;
      var Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
        return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
      }, movementX: function(a) {
        if ("movementX" in a) return a.movementX;
        a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
        return wd;
      }, movementY: function(a) {
        return "movementY" in a ? a.movementY : xd;
      } });
      var Bd = rd(Ad);
      var Cd = A({}, Ad, { dataTransfer: 0 });
      var Dd = rd(Cd);
      var Ed = A({}, ud, { relatedTarget: 0 });
      var Fd = rd(Ed);
      var Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Hd = rd(Gd);
      var Id = A({}, sd, { clipboardData: function(a) {
        return "clipboardData" in a ? a.clipboardData : window.clipboardData;
      } });
      var Jd = rd(Id);
      var Kd = A({}, sd, { data: 0 });
      var Ld = rd(Kd);
      var Md = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
      };
      var Nd = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
      };
      var Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
      function Pd(a) {
        var b = this.nativeEvent;
        return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
      }
      function zd() {
        return Pd;
      }
      var Qd = A({}, ud, { key: function(a) {
        if (a.key) {
          var b = Md[a.key] || a.key;
          if ("Unidentified" !== b) return b;
        }
        return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
      }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
        return "keypress" === a.type ? od(a) : 0;
      }, keyCode: function(a) {
        return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      }, which: function(a) {
        return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      } });
      var Rd = rd(Qd);
      var Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 });
      var Td = rd(Sd);
      var Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd });
      var Vd = rd(Ud);
      var Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Xd = rd(Wd);
      var Yd = A({}, Ad, {
        deltaX: function(a) {
          return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
        },
        deltaY: function(a) {
          return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      });
      var Zd = rd(Yd);
      var $d = [9, 13, 27, 32];
      var ae = ia && "CompositionEvent" in window;
      var be = null;
      ia && "documentMode" in document && (be = document.documentMode);
      var ce = ia && "TextEvent" in window && !be;
      var de = ia && (!ae || be && 8 < be && 11 >= be);
      var ee = String.fromCharCode(32);
      var fe = false;
      function ge(a, b) {
        switch (a) {
          case "keyup":
            return -1 !== $d.indexOf(b.keyCode);
          case "keydown":
            return 229 !== b.keyCode;
          case "keypress":
          case "mousedown":
          case "focusout":
            return true;
          default:
            return false;
        }
      }
      function he(a) {
        a = a.detail;
        return "object" === typeof a && "data" in a ? a.data : null;
      }
      var ie = false;
      function je(a, b) {
        switch (a) {
          case "compositionend":
            return he(b);
          case "keypress":
            if (32 !== b.which) return null;
            fe = true;
            return ee;
          case "textInput":
            return a = b.data, a === ee && fe ? null : a;
          default:
            return null;
        }
      }
      function ke(a, b) {
        if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
        switch (a) {
          case "paste":
            return null;
          case "keypress":
            if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
              if (b.char && 1 < b.char.length) return b.char;
              if (b.which) return String.fromCharCode(b.which);
            }
            return null;
          case "compositionend":
            return de && "ko" !== b.locale ? null : b.data;
          default:
            return null;
        }
      }
      var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
      function me(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
      }
      function ne(a, b, c, d) {
        Eb(d);
        b = oe(b, "onChange");
        0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
      }
      var pe = null;
      var qe = null;
      function re(a) {
        se(a, 0);
      }
      function te(a) {
        var b = ue(a);
        if (Wa(b)) return a;
      }
      function ve(a, b) {
        if ("change" === a) return b;
      }
      var we = false;
      if (ia) {
        if (ia) {
          ye = "oninput" in document;
          if (!ye) {
            ze = document.createElement("div");
            ze.setAttribute("oninput", "return;");
            ye = "function" === typeof ze.oninput;
          }
          xe = ye;
        } else xe = false;
        we = xe && (!document.documentMode || 9 < document.documentMode);
      }
      var xe;
      var ye;
      var ze;
      function Ae() {
        pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
      }
      function Be(a) {
        if ("value" === a.propertyName && te(qe)) {
          var b = [];
          ne(b, qe, a, xb(a));
          Jb(re, b);
        }
      }
      function Ce(a, b, c) {
        "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
      }
      function De(a) {
        if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
      }
      function Ee(a, b) {
        if ("click" === a) return te(b);
      }
      function Fe(a, b) {
        if ("input" === a || "change" === a) return te(b);
      }
      function Ge(a, b) {
        return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
      }
      var He = "function" === typeof Object.is ? Object.is : Ge;
      function Ie(a, b) {
        if (He(a, b)) return true;
        if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
        var c = Object.keys(a), d = Object.keys(b);
        if (c.length !== d.length) return false;
        for (d = 0; d < c.length; d++) {
          var e = c[d];
          if (!ja.call(b, e) || !He(a[e], b[e])) return false;
        }
        return true;
      }
      function Je(a) {
        for (; a && a.firstChild; ) a = a.firstChild;
        return a;
      }
      function Ke(a, b) {
        var c = Je(a);
        a = 0;
        for (var d; c; ) {
          if (3 === c.nodeType) {
            d = a + c.textContent.length;
            if (a <= b && d >= b) return { node: c, offset: b - a };
            a = d;
          }
          a: {
            for (; c; ) {
              if (c.nextSibling) {
                c = c.nextSibling;
                break a;
              }
              c = c.parentNode;
            }
            c = void 0;
          }
          c = Je(c);
        }
      }
      function Le(a, b) {
        return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
      }
      function Me() {
        for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
          try {
            var c = "string" === typeof b.contentWindow.location.href;
          } catch (d) {
            c = false;
          }
          if (c) a = b.contentWindow;
          else break;
          b = Xa(a.document);
        }
        return b;
      }
      function Ne(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
      }
      function Oe(a) {
        var b = Me(), c = a.focusedElem, d = a.selectionRange;
        if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
          if (null !== d && Ne(c)) {
            if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
            else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
              a = a.getSelection();
              var e = c.textContent.length, f = Math.min(d.start, e);
              d = void 0 === d.end ? f : Math.min(d.end, e);
              !a.extend && f > d && (e = d, d = f, f = e);
              e = Ke(c, f);
              var g = Ke(
                c,
                d
              );
              e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
            }
          }
          b = [];
          for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
          "function" === typeof c.focus && c.focus();
          for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
        }
      }
      var Pe = ia && "documentMode" in document && 11 >= document.documentMode;
      var Qe = null;
      var Re = null;
      var Se = null;
      var Te = false;
      function Ue(a, b, c) {
        var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
        Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
      }
      function Ve(a, b) {
        var c = {};
        c[a.toLowerCase()] = b.toLowerCase();
        c["Webkit" + a] = "webkit" + b;
        c["Moz" + a] = "moz" + b;
        return c;
      }
      var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") };
      var Xe = {};
      var Ye = {};
      ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
      function Ze(a) {
        if (Xe[a]) return Xe[a];
        if (!We[a]) return a;
        var b = We[a], c;
        for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
        return a;
      }
      var $e = Ze("animationend");
      var af = Ze("animationiteration");
      var bf = Ze("animationstart");
      var cf = Ze("transitionend");
      var df = /* @__PURE__ */ new Map();
      var ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
      function ff(a, b) {
        df.set(a, b);
        fa(b, [a]);
      }
      for (gf = 0; gf < ef.length; gf++) {
        hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
        ff(jf, "on" + kf);
      }
      var hf;
      var jf;
      var kf;
      var gf;
      ff($e, "onAnimationEnd");
      ff(af, "onAnimationIteration");
      ff(bf, "onAnimationStart");
      ff("dblclick", "onDoubleClick");
      ff("focusin", "onFocus");
      ff("focusout", "onBlur");
      ff(cf, "onTransitionEnd");
      ha("onMouseEnter", ["mouseout", "mouseover"]);
      ha("onMouseLeave", ["mouseout", "mouseover"]);
      ha("onPointerEnter", ["pointerout", "pointerover"]);
      ha("onPointerLeave", ["pointerout", "pointerover"]);
      fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
      fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
      fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
      fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
      var mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
      function nf(a, b, c) {
        var d = a.type || "unknown-event";
        a.currentTarget = c;
        Ub(d, b, void 0, a);
        a.currentTarget = null;
      }
      function se(a, b) {
        b = 0 !== (b & 4);
        for (var c = 0; c < a.length; c++) {
          var d = a[c], e = d.event;
          d = d.listeners;
          a: {
            var f = void 0;
            if (b) for (var g = d.length - 1; 0 <= g; g--) {
              var h15 = d[g], k = h15.instance, l = h15.currentTarget;
              h15 = h15.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h15, l);
              f = k;
            }
            else for (g = 0; g < d.length; g++) {
              h15 = d[g];
              k = h15.instance;
              l = h15.currentTarget;
              h15 = h15.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h15, l);
              f = k;
            }
          }
        }
        if (Qb) throw a = Rb, Qb = false, Rb = null, a;
      }
      function D(a, b) {
        var c = b[of];
        void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
        var d = a + "__bubble";
        c.has(d) || (pf(b, a, 2, false), c.add(d));
      }
      function qf(a, b, c) {
        var d = 0;
        b && (d |= 4);
        pf(c, a, d, b);
      }
      var rf = "_reactListening" + Math.random().toString(36).slice(2);
      function sf(a) {
        if (!a[rf]) {
          a[rf] = true;
          da.forEach(function(b2) {
            "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
          });
          var b = 9 === a.nodeType ? a : a.ownerDocument;
          null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
        }
      }
      function pf(a, b, c, d) {
        switch (jd(b)) {
          case 1:
            var e = ed;
            break;
          case 4:
            e = gd;
            break;
          default:
            e = fd;
        }
        c = e.bind(null, b, c, a);
        e = void 0;
        !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
        d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
      }
      function hd(a, b, c, d, e) {
        var f = d;
        if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
          if (null === d) return;
          var g = d.tag;
          if (3 === g || 4 === g) {
            var h15 = d.stateNode.containerInfo;
            if (h15 === e || 8 === h15.nodeType && h15.parentNode === e) break;
            if (4 === g) for (g = d.return; null !== g; ) {
              var k = g.tag;
              if (3 === k || 4 === k) {
                if (k = g.stateNode.containerInfo, k === e || 8 === k.nodeType && k.parentNode === e) return;
              }
              g = g.return;
            }
            for (; null !== h15; ) {
              g = Wc(h15);
              if (null === g) return;
              k = g.tag;
              if (5 === k || 6 === k) {
                d = f = g;
                continue a;
              }
              h15 = h15.parentNode;
            }
          }
          d = d.return;
        }
        Jb(function() {
          var d2 = f, e2 = xb(c), g2 = [];
          a: {
            var h16 = df.get(a);
            if (void 0 !== h16) {
              var k2 = td, n = a;
              switch (a) {
                case "keypress":
                  if (0 === od(c)) break a;
                case "keydown":
                case "keyup":
                  k2 = Rd;
                  break;
                case "focusin":
                  n = "focus";
                  k2 = Fd;
                  break;
                case "focusout":
                  n = "blur";
                  k2 = Fd;
                  break;
                case "beforeblur":
                case "afterblur":
                  k2 = Fd;
                  break;
                case "click":
                  if (2 === c.button) break a;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  k2 = Bd;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  k2 = Dd;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  k2 = Vd;
                  break;
                case $e:
                case af:
                case bf:
                  k2 = Hd;
                  break;
                case cf:
                  k2 = Xd;
                  break;
                case "scroll":
                  k2 = vd;
                  break;
                case "wheel":
                  k2 = Zd;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  k2 = Jd;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  k2 = Td;
              }
              var t = 0 !== (b & 4), J = !t && "scroll" === a, x = t ? null !== h16 ? h16 + "Capture" : null : h16;
              t = [];
              for (var w = d2, u; null !== w; ) {
                u = w;
                var F = u.stateNode;
                5 === u.tag && null !== F && (u = F, null !== x && (F = Kb(w, x), null != F && t.push(tf(w, F, u))));
                if (J) break;
                w = w.return;
              }
              0 < t.length && (h16 = new k2(h16, n, null, c, e2), g2.push({ event: h16, listeners: t }));
            }
          }
          if (0 === (b & 7)) {
            a: {
              h16 = "mouseover" === a || "pointerover" === a;
              k2 = "mouseout" === a || "pointerout" === a;
              if (h16 && c !== wb && (n = c.relatedTarget || c.fromElement) && (Wc(n) || n[uf])) break a;
              if (k2 || h16) {
                h16 = e2.window === e2 ? e2 : (h16 = e2.ownerDocument) ? h16.defaultView || h16.parentWindow : window;
                if (k2) {
                  if (n = c.relatedTarget || c.toElement, k2 = d2, n = n ? Wc(n) : null, null !== n && (J = Vb(n), n !== J || 5 !== n.tag && 6 !== n.tag)) n = null;
                } else k2 = null, n = d2;
                if (k2 !== n) {
                  t = Bd;
                  F = "onMouseLeave";
                  x = "onMouseEnter";
                  w = "mouse";
                  if ("pointerout" === a || "pointerover" === a) t = Td, F = "onPointerLeave", x = "onPointerEnter", w = "pointer";
                  J = null == k2 ? h16 : ue(k2);
                  u = null == n ? h16 : ue(n);
                  h16 = new t(F, w + "leave", k2, c, e2);
                  h16.target = J;
                  h16.relatedTarget = u;
                  F = null;
                  Wc(e2) === d2 && (t = new t(x, w + "enter", n, c, e2), t.target = u, t.relatedTarget = J, F = t);
                  J = F;
                  if (k2 && n) b: {
                    t = k2;
                    x = n;
                    w = 0;
                    for (u = t; u; u = vf(u)) w++;
                    u = 0;
                    for (F = x; F; F = vf(F)) u++;
                    for (; 0 < w - u; ) t = vf(t), w--;
                    for (; 0 < u - w; ) x = vf(x), u--;
                    for (; w--; ) {
                      if (t === x || null !== x && t === x.alternate) break b;
                      t = vf(t);
                      x = vf(x);
                    }
                    t = null;
                  }
                  else t = null;
                  null !== k2 && wf(g2, h16, k2, t, false);
                  null !== n && null !== J && wf(g2, J, n, t, true);
                }
              }
            }
            a: {
              h16 = d2 ? ue(d2) : window;
              k2 = h16.nodeName && h16.nodeName.toLowerCase();
              if ("select" === k2 || "input" === k2 && "file" === h16.type) var na = ve;
              else if (me(h16)) if (we) na = Fe;
              else {
                na = De;
                var xa = Ce;
              }
              else (k2 = h16.nodeName) && "input" === k2.toLowerCase() && ("checkbox" === h16.type || "radio" === h16.type) && (na = Ee);
              if (na && (na = na(a, d2))) {
                ne(g2, na, c, e2);
                break a;
              }
              xa && xa(a, h16, d2);
              "focusout" === a && (xa = h16._wrapperState) && xa.controlled && "number" === h16.type && cb(h16, "number", h16.value);
            }
            xa = d2 ? ue(d2) : window;
            switch (a) {
              case "focusin":
                if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
                break;
              case "focusout":
                Se = Re = Qe = null;
                break;
              case "mousedown":
                Te = true;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Te = false;
                Ue(g2, c, e2);
                break;
              case "selectionchange":
                if (Pe) break;
              case "keydown":
              case "keyup":
                Ue(g2, c, e2);
            }
            var $a;
            if (ae) b: {
              switch (a) {
                case "compositionstart":
                  var ba = "onCompositionStart";
                  break b;
                case "compositionend":
                  ba = "onCompositionEnd";
                  break b;
                case "compositionupdate":
                  ba = "onCompositionUpdate";
                  break b;
              }
              ba = void 0;
            }
            else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
            ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
            if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
          }
          se(g2, b);
        });
      }
      function tf(a, b, c) {
        return { instance: a, listener: b, currentTarget: c };
      }
      function oe(a, b) {
        for (var c = b + "Capture", d = []; null !== a; ) {
          var e = a, f = e.stateNode;
          5 === e.tag && null !== f && (e = f, f = Kb(a, c), null != f && d.unshift(tf(a, f, e)), f = Kb(a, b), null != f && d.push(tf(a, f, e)));
          a = a.return;
        }
        return d;
      }
      function vf(a) {
        if (null === a) return null;
        do
          a = a.return;
        while (a && 5 !== a.tag);
        return a ? a : null;
      }
      function wf(a, b, c, d, e) {
        for (var f = b._reactName, g = []; null !== c && c !== d; ) {
          var h15 = c, k = h15.alternate, l = h15.stateNode;
          if (null !== k && k === d) break;
          5 === h15.tag && null !== l && (h15 = l, e ? (k = Kb(c, f), null != k && g.unshift(tf(c, k, h15))) : e || (k = Kb(c, f), null != k && g.push(tf(c, k, h15))));
          c = c.return;
        }
        0 !== g.length && a.push({ event: b, listeners: g });
      }
      var xf = /\r\n?/g;
      var yf = /\u0000|\uFFFD/g;
      function zf(a) {
        return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
      }
      function Af(a, b, c) {
        b = zf(b);
        if (zf(a) !== b && c) throw Error(p(425));
      }
      function Bf() {
      }
      var Cf = null;
      var Df = null;
      function Ef(a, b) {
        return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
      }
      var Ff = "function" === typeof setTimeout ? setTimeout : void 0;
      var Gf = "function" === typeof clearTimeout ? clearTimeout : void 0;
      var Hf = "function" === typeof Promise ? Promise : void 0;
      var Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
        return Hf.resolve(null).then(a).catch(If);
      } : Ff;
      function If(a) {
        setTimeout(function() {
          throw a;
        });
      }
      function Kf(a, b) {
        var c = b, d = 0;
        do {
          var e = c.nextSibling;
          a.removeChild(c);
          if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
            if (0 === d) {
              a.removeChild(e);
              bd(b);
              return;
            }
            d--;
          } else "$" !== c && "$?" !== c && "$!" !== c || d++;
          c = e;
        } while (c);
        bd(b);
      }
      function Lf(a) {
        for (; null != a; a = a.nextSibling) {
          var b = a.nodeType;
          if (1 === b || 3 === b) break;
          if (8 === b) {
            b = a.data;
            if ("$" === b || "$!" === b || "$?" === b) break;
            if ("/$" === b) return null;
          }
        }
        return a;
      }
      function Mf(a) {
        a = a.previousSibling;
        for (var b = 0; a; ) {
          if (8 === a.nodeType) {
            var c = a.data;
            if ("$" === c || "$!" === c || "$?" === c) {
              if (0 === b) return a;
              b--;
            } else "/$" === c && b++;
          }
          a = a.previousSibling;
        }
        return null;
      }
      var Nf = Math.random().toString(36).slice(2);
      var Of = "__reactFiber$" + Nf;
      var Pf = "__reactProps$" + Nf;
      var uf = "__reactContainer$" + Nf;
      var of = "__reactEvents$" + Nf;
      var Qf = "__reactListeners$" + Nf;
      var Rf = "__reactHandles$" + Nf;
      function Wc(a) {
        var b = a[Of];
        if (b) return b;
        for (var c = a.parentNode; c; ) {
          if (b = c[uf] || c[Of]) {
            c = b.alternate;
            if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
              if (c = a[Of]) return c;
              a = Mf(a);
            }
            return b;
          }
          a = c;
          c = a.parentNode;
        }
        return null;
      }
      function Cb(a) {
        a = a[Of] || a[uf];
        return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
      }
      function ue(a) {
        if (5 === a.tag || 6 === a.tag) return a.stateNode;
        throw Error(p(33));
      }
      function Db(a) {
        return a[Pf] || null;
      }
      var Sf = [];
      var Tf = -1;
      function Uf(a) {
        return { current: a };
      }
      function E(a) {
        0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
      }
      function G(a, b) {
        Tf++;
        Sf[Tf] = a.current;
        a.current = b;
      }
      var Vf = {};
      var H = Uf(Vf);
      var Wf = Uf(false);
      var Xf = Vf;
      function Yf(a, b) {
        var c = a.type.contextTypes;
        if (!c) return Vf;
        var d = a.stateNode;
        if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
        var e = {}, f;
        for (f in c) e[f] = b[f];
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
        return e;
      }
      function Zf(a) {
        a = a.childContextTypes;
        return null !== a && void 0 !== a;
      }
      function $f() {
        E(Wf);
        E(H);
      }
      function ag(a, b, c) {
        if (H.current !== Vf) throw Error(p(168));
        G(H, b);
        G(Wf, c);
      }
      function bg(a, b, c) {
        var d = a.stateNode;
        b = b.childContextTypes;
        if ("function" !== typeof d.getChildContext) return c;
        d = d.getChildContext();
        for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
        return A({}, c, d);
      }
      function cg(a) {
        a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
        Xf = H.current;
        G(H, a);
        G(Wf, Wf.current);
        return true;
      }
      function dg(a, b, c) {
        var d = a.stateNode;
        if (!d) throw Error(p(169));
        c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H), G(H, a)) : E(Wf);
        G(Wf, c);
      }
      var eg = null;
      var fg = false;
      var gg = false;
      function hg(a) {
        null === eg ? eg = [a] : eg.push(a);
      }
      function ig(a) {
        fg = true;
        hg(a);
      }
      function jg() {
        if (!gg && null !== eg) {
          gg = true;
          var a = 0, b = C;
          try {
            var c = eg;
            for (C = 1; a < c.length; a++) {
              var d = c[a];
              do
                d = d(true);
              while (null !== d);
            }
            eg = null;
            fg = false;
          } catch (e) {
            throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
          } finally {
            C = b, gg = false;
          }
        }
        return null;
      }
      var kg = [];
      var lg = 0;
      var mg = null;
      var ng = 0;
      var og = [];
      var pg = 0;
      var qg = null;
      var rg = 1;
      var sg = "";
      function tg(a, b) {
        kg[lg++] = ng;
        kg[lg++] = mg;
        mg = a;
        ng = b;
      }
      function ug(a, b, c) {
        og[pg++] = rg;
        og[pg++] = sg;
        og[pg++] = qg;
        qg = a;
        var d = rg;
        a = sg;
        var e = 32 - oc(d) - 1;
        d &= ~(1 << e);
        c += 1;
        var f = 32 - oc(b) + e;
        if (30 < f) {
          var g = e - e % 5;
          f = (d & (1 << g) - 1).toString(32);
          d >>= g;
          e -= g;
          rg = 1 << 32 - oc(b) + e | c << e | d;
          sg = f + a;
        } else rg = 1 << f | c << e | d, sg = a;
      }
      function vg(a) {
        null !== a.return && (tg(a, 1), ug(a, 1, 0));
      }
      function wg(a) {
        for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
        for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
      }
      var xg = null;
      var yg = null;
      var I = false;
      var zg = null;
      function Ag(a, b) {
        var c = Bg(5, null, null, 0);
        c.elementType = "DELETED";
        c.stateNode = b;
        c.return = a;
        b = a.deletions;
        null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
      }
      function Cg(a, b) {
        switch (a.tag) {
          case 5:
            var c = a.type;
            b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
            return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
          case 6:
            return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
          case 13:
            return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
          default:
            return false;
        }
      }
      function Dg(a) {
        return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
      }
      function Eg(a) {
        if (I) {
          var b = yg;
          if (b) {
            var c = b;
            if (!Cg(a, b)) {
              if (Dg(a)) throw Error(p(418));
              b = Lf(c.nextSibling);
              var d = xg;
              b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
            }
          } else {
            if (Dg(a)) throw Error(p(418));
            a.flags = a.flags & -4097 | 2;
            I = false;
            xg = a;
          }
        }
      }
      function Fg(a) {
        for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
        xg = a;
      }
      function Gg(a) {
        if (a !== xg) return false;
        if (!I) return Fg(a), I = true, false;
        var b;
        (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
        if (b && (b = yg)) {
          if (Dg(a)) throw Hg(), Error(p(418));
          for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
        }
        Fg(a);
        if (13 === a.tag) {
          a = a.memoizedState;
          a = null !== a ? a.dehydrated : null;
          if (!a) throw Error(p(317));
          a: {
            a = a.nextSibling;
            for (b = 0; a; ) {
              if (8 === a.nodeType) {
                var c = a.data;
                if ("/$" === c) {
                  if (0 === b) {
                    yg = Lf(a.nextSibling);
                    break a;
                  }
                  b--;
                } else "$" !== c && "$!" !== c && "$?" !== c || b++;
              }
              a = a.nextSibling;
            }
            yg = null;
          }
        } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
        return true;
      }
      function Hg() {
        for (var a = yg; a; ) a = Lf(a.nextSibling);
      }
      function Ig() {
        yg = xg = null;
        I = false;
      }
      function Jg(a) {
        null === zg ? zg = [a] : zg.push(a);
      }
      var Kg = ua.ReactCurrentBatchConfig;
      function Lg(a, b, c) {
        a = c.ref;
        if (null !== a && "function" !== typeof a && "object" !== typeof a) {
          if (c._owner) {
            c = c._owner;
            if (c) {
              if (1 !== c.tag) throw Error(p(309));
              var d = c.stateNode;
            }
            if (!d) throw Error(p(147, a));
            var e = d, f = "" + a;
            if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f) return b.ref;
            b = function(a2) {
              var b2 = e.refs;
              null === a2 ? delete b2[f] : b2[f] = a2;
            };
            b._stringRef = f;
            return b;
          }
          if ("string" !== typeof a) throw Error(p(284));
          if (!c._owner) throw Error(p(290, a));
        }
        return a;
      }
      function Mg(a, b) {
        a = Object.prototype.toString.call(b);
        throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
      }
      function Ng(a) {
        var b = a._init;
        return b(a._payload);
      }
      function Og(a) {
        function b(b2, c2) {
          if (a) {
            var d2 = b2.deletions;
            null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
          }
        }
        function c(c2, d2) {
          if (!a) return null;
          for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
          return null;
        }
        function d(a2, b2) {
          for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
          return a2;
        }
        function e(a2, b2) {
          a2 = Pg(a2, b2);
          a2.index = 0;
          a2.sibling = null;
          return a2;
        }
        function f(b2, c2, d2) {
          b2.index = d2;
          if (!a) return b2.flags |= 1048576, c2;
          d2 = b2.alternate;
          if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
          b2.flags |= 2;
          return c2;
        }
        function g(b2) {
          a && null === b2.alternate && (b2.flags |= 2);
          return b2;
        }
        function h15(a2, b2, c2, d2) {
          if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function k(a2, b2, c2, d2) {
          var f2 = c2.type;
          if (f2 === ya) return m(a2, b2, c2.props.children, d2, c2.key);
          if (null !== b2 && (b2.elementType === f2 || "object" === typeof f2 && null !== f2 && f2.$$typeof === Ha && Ng(f2) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
          d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
          d2.ref = Lg(a2, b2, c2);
          d2.return = a2;
          return d2;
        }
        function l(a2, b2, c2, d2) {
          if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2.children || []);
          b2.return = a2;
          return b2;
        }
        function m(a2, b2, c2, d2, f2) {
          if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function q(a2, b2, c2) {
          if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
          if ("object" === typeof b2 && null !== b2) {
            switch (b2.$$typeof) {
              case va:
                return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
              case wa:
                return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
              case Ha:
                var d2 = b2._init;
                return q(a2, d2(b2._payload), c2);
            }
            if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
            Mg(a2, b2);
          }
          return null;
        }
        function r(a2, b2, c2, d2) {
          var e2 = null !== b2 ? b2.key : null;
          if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h15(a2, b2, "" + c2, d2);
          if ("object" === typeof c2 && null !== c2) {
            switch (c2.$$typeof) {
              case va:
                return c2.key === e2 ? k(a2, b2, c2, d2) : null;
              case wa:
                return c2.key === e2 ? l(a2, b2, c2, d2) : null;
              case Ha:
                return e2 = c2._init, r(
                  a2,
                  b2,
                  e2(c2._payload),
                  d2
                );
            }
            if (eb(c2) || Ka(c2)) return null !== e2 ? null : m(a2, b2, c2, d2, null);
            Mg(a2, c2);
          }
          return null;
        }
        function y(a2, b2, c2, d2, e2) {
          if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h15(b2, a2, "" + d2, e2);
          if ("object" === typeof d2 && null !== d2) {
            switch (d2.$$typeof) {
              case va:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k(b2, a2, d2, e2);
              case wa:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l(b2, a2, d2, e2);
              case Ha:
                var f2 = d2._init;
                return y(a2, b2, c2, f2(d2._payload), e2);
            }
            if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m(b2, a2, d2, e2, null);
            Mg(b2, d2);
          }
          return null;
        }
        function n(e2, g2, h16, k2) {
          for (var l2 = null, m2 = null, u = g2, w = g2 = 0, x = null; null !== u && w < h16.length; w++) {
            u.index > w ? (x = u, u = null) : x = u.sibling;
            var n2 = r(e2, u, h16[w], k2);
            if (null === n2) {
              null === u && (u = x);
              break;
            }
            a && u && null === n2.alternate && b(e2, u);
            g2 = f(n2, g2, w);
            null === m2 ? l2 = n2 : m2.sibling = n2;
            m2 = n2;
            u = x;
          }
          if (w === h16.length) return c(e2, u), I && tg(e2, w), l2;
          if (null === u) {
            for (; w < h16.length; w++) u = q(e2, h16[w], k2), null !== u && (g2 = f(u, g2, w), null === m2 ? l2 = u : m2.sibling = u, m2 = u);
            I && tg(e2, w);
            return l2;
          }
          for (u = d(e2, u); w < h16.length; w++) x = y(u, e2, w, h16[w], k2), null !== x && (a && null !== x.alternate && u.delete(null === x.key ? w : x.key), g2 = f(x, g2, w), null === m2 ? l2 = x : m2.sibling = x, m2 = x);
          a && u.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function t(e2, g2, h16, k2) {
          var l2 = Ka(h16);
          if ("function" !== typeof l2) throw Error(p(150));
          h16 = l2.call(h16);
          if (null == h16) throw Error(p(151));
          for (var u = l2 = null, m2 = g2, w = g2 = 0, x = null, n2 = h16.next(); null !== m2 && !n2.done; w++, n2 = h16.next()) {
            m2.index > w ? (x = m2, m2 = null) : x = m2.sibling;
            var t2 = r(e2, m2, n2.value, k2);
            if (null === t2) {
              null === m2 && (m2 = x);
              break;
            }
            a && m2 && null === t2.alternate && b(e2, m2);
            g2 = f(t2, g2, w);
            null === u ? l2 = t2 : u.sibling = t2;
            u = t2;
            m2 = x;
          }
          if (n2.done) return c(
            e2,
            m2
          ), I && tg(e2, w), l2;
          if (null === m2) {
            for (; !n2.done; w++, n2 = h16.next()) n2 = q(e2, n2.value, k2), null !== n2 && (g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
            I && tg(e2, w);
            return l2;
          }
          for (m2 = d(e2, m2); !n2.done; w++, n2 = h16.next()) n2 = y(m2, e2, w, n2.value, k2), null !== n2 && (a && null !== n2.alternate && m2.delete(null === n2.key ? w : n2.key), g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
          a && m2.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function J(a2, d2, f2, h16) {
          "object" === typeof f2 && null !== f2 && f2.type === ya && null === f2.key && (f2 = f2.props.children);
          if ("object" === typeof f2 && null !== f2) {
            switch (f2.$$typeof) {
              case va:
                a: {
                  for (var k2 = f2.key, l2 = d2; null !== l2; ) {
                    if (l2.key === k2) {
                      k2 = f2.type;
                      if (k2 === ya) {
                        if (7 === l2.tag) {
                          c(a2, l2.sibling);
                          d2 = e(l2, f2.props.children);
                          d2.return = a2;
                          a2 = d2;
                          break a;
                        }
                      } else if (l2.elementType === k2 || "object" === typeof k2 && null !== k2 && k2.$$typeof === Ha && Ng(k2) === l2.type) {
                        c(a2, l2.sibling);
                        d2 = e(l2, f2.props);
                        d2.ref = Lg(a2, l2, f2);
                        d2.return = a2;
                        a2 = d2;
                        break a;
                      }
                      c(a2, l2);
                      break;
                    } else b(a2, l2);
                    l2 = l2.sibling;
                  }
                  f2.type === ya ? (d2 = Tg(f2.props.children, a2.mode, h16, f2.key), d2.return = a2, a2 = d2) : (h16 = Rg(f2.type, f2.key, f2.props, null, a2.mode, h16), h16.ref = Lg(a2, d2, f2), h16.return = a2, a2 = h16);
                }
                return g(a2);
              case wa:
                a: {
                  for (l2 = f2.key; null !== d2; ) {
                    if (d2.key === l2) if (4 === d2.tag && d2.stateNode.containerInfo === f2.containerInfo && d2.stateNode.implementation === f2.implementation) {
                      c(a2, d2.sibling);
                      d2 = e(d2, f2.children || []);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    } else {
                      c(a2, d2);
                      break;
                    }
                    else b(a2, d2);
                    d2 = d2.sibling;
                  }
                  d2 = Sg(f2, a2.mode, h16);
                  d2.return = a2;
                  a2 = d2;
                }
                return g(a2);
              case Ha:
                return l2 = f2._init, J(a2, d2, l2(f2._payload), h16);
            }
            if (eb(f2)) return n(a2, d2, f2, h16);
            if (Ka(f2)) return t(a2, d2, f2, h16);
            Mg(a2, f2);
          }
          return "string" === typeof f2 && "" !== f2 || "number" === typeof f2 ? (f2 = "" + f2, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f2), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f2, a2.mode, h16), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
        }
        return J;
      }
      var Ug = Og(true);
      var Vg = Og(false);
      var Wg = Uf(null);
      var Xg = null;
      var Yg = null;
      var Zg = null;
      function $g() {
        Zg = Yg = Xg = null;
      }
      function ah(a) {
        var b = Wg.current;
        E(Wg);
        a._currentValue = b;
      }
      function bh(a, b, c) {
        for (; null !== a; ) {
          var d = a.alternate;
          (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
          if (a === c) break;
          a = a.return;
        }
      }
      function ch(a, b) {
        Xg = a;
        Zg = Yg = null;
        a = a.dependencies;
        null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
      }
      function eh(a) {
        var b = a._currentValue;
        if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
          if (null === Xg) throw Error(p(308));
          Yg = a;
          Xg.dependencies = { lanes: 0, firstContext: a };
        } else Yg = Yg.next = a;
        return b;
      }
      var fh = null;
      function gh(a) {
        null === fh ? fh = [a] : fh.push(a);
      }
      function hh(a, b, c, d) {
        var e = b.interleaved;
        null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
        b.interleaved = c;
        return ih(a, d);
      }
      function ih(a, b) {
        a.lanes |= b;
        var c = a.alternate;
        null !== c && (c.lanes |= b);
        c = a;
        for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
        return 3 === c.tag ? c.stateNode : null;
      }
      var jh = false;
      function kh(a) {
        a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
      }
      function lh(a, b) {
        a = a.updateQueue;
        b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
      }
      function mh(a, b) {
        return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
      }
      function nh(a, b, c) {
        var d = a.updateQueue;
        if (null === d) return null;
        d = d.shared;
        if (0 !== (K & 2)) {
          var e = d.pending;
          null === e ? b.next = b : (b.next = e.next, e.next = b);
          d.pending = b;
          return ih(a, c);
        }
        e = d.interleaved;
        null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
        d.interleaved = b;
        return ih(a, c);
      }
      function oh(a, b, c) {
        b = b.updateQueue;
        if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      function ph(a, b) {
        var c = a.updateQueue, d = a.alternate;
        if (null !== d && (d = d.updateQueue, c === d)) {
          var e = null, f = null;
          c = c.firstBaseUpdate;
          if (null !== c) {
            do {
              var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
              null === f ? e = f = g : f = f.next = g;
              c = c.next;
            } while (null !== c);
            null === f ? e = f = b : f = f.next = b;
          } else e = f = b;
          c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f, shared: d.shared, effects: d.effects };
          a.updateQueue = c;
          return;
        }
        a = c.lastBaseUpdate;
        null === a ? c.firstBaseUpdate = b : a.next = b;
        c.lastBaseUpdate = b;
      }
      function qh(a, b, c, d) {
        var e = a.updateQueue;
        jh = false;
        var f = e.firstBaseUpdate, g = e.lastBaseUpdate, h15 = e.shared.pending;
        if (null !== h15) {
          e.shared.pending = null;
          var k = h15, l = k.next;
          k.next = null;
          null === g ? f = l : g.next = l;
          g = k;
          var m = a.alternate;
          null !== m && (m = m.updateQueue, h15 = m.lastBaseUpdate, h15 !== g && (null === h15 ? m.firstBaseUpdate = l : h15.next = l, m.lastBaseUpdate = k));
        }
        if (null !== f) {
          var q = e.baseState;
          g = 0;
          m = l = k = null;
          h15 = f;
          do {
            var r = h15.lane, y = h15.eventTime;
            if ((d & r) === r) {
              null !== m && (m = m.next = {
                eventTime: y,
                lane: 0,
                tag: h15.tag,
                payload: h15.payload,
                callback: h15.callback,
                next: null
              });
              a: {
                var n = a, t = h15;
                r = b;
                y = c;
                switch (t.tag) {
                  case 1:
                    n = t.payload;
                    if ("function" === typeof n) {
                      q = n.call(y, q, r);
                      break a;
                    }
                    q = n;
                    break a;
                  case 3:
                    n.flags = n.flags & -65537 | 128;
                  case 0:
                    n = t.payload;
                    r = "function" === typeof n ? n.call(y, q, r) : n;
                    if (null === r || void 0 === r) break a;
                    q = A({}, q, r);
                    break a;
                  case 2:
                    jh = true;
                }
              }
              null !== h15.callback && 0 !== h15.lane && (a.flags |= 64, r = e.effects, null === r ? e.effects = [h15] : r.push(h15));
            } else y = { eventTime: y, lane: r, tag: h15.tag, payload: h15.payload, callback: h15.callback, next: null }, null === m ? (l = m = y, k = q) : m = m.next = y, g |= r;
            h15 = h15.next;
            if (null === h15) if (h15 = e.shared.pending, null === h15) break;
            else r = h15, h15 = r.next, r.next = null, e.lastBaseUpdate = r, e.shared.pending = null;
          } while (1);
          null === m && (k = q);
          e.baseState = k;
          e.firstBaseUpdate = l;
          e.lastBaseUpdate = m;
          b = e.shared.interleaved;
          if (null !== b) {
            e = b;
            do
              g |= e.lane, e = e.next;
            while (e !== b);
          } else null === f && (e.shared.lanes = 0);
          rh |= g;
          a.lanes = g;
          a.memoizedState = q;
        }
      }
      function sh(a, b, c) {
        a = b.effects;
        b.effects = null;
        if (null !== a) for (b = 0; b < a.length; b++) {
          var d = a[b], e = d.callback;
          if (null !== e) {
            d.callback = null;
            d = c;
            if ("function" !== typeof e) throw Error(p(191, e));
            e.call(d);
          }
        }
      }
      var th = {};
      var uh = Uf(th);
      var vh = Uf(th);
      var wh = Uf(th);
      function xh(a) {
        if (a === th) throw Error(p(174));
        return a;
      }
      function yh(a, b) {
        G(wh, b);
        G(vh, a);
        G(uh, th);
        a = b.nodeType;
        switch (a) {
          case 9:
          case 11:
            b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
            break;
          default:
            a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
        }
        E(uh);
        G(uh, b);
      }
      function zh() {
        E(uh);
        E(vh);
        E(wh);
      }
      function Ah(a) {
        xh(wh.current);
        var b = xh(uh.current);
        var c = lb(b, a.type);
        b !== c && (G(vh, a), G(uh, c));
      }
      function Bh(a) {
        vh.current === a && (E(uh), E(vh));
      }
      var L = Uf(0);
      function Ch(a) {
        for (var b = a; null !== b; ) {
          if (13 === b.tag) {
            var c = b.memoizedState;
            if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
          } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
            if (0 !== (b.flags & 128)) return b;
          } else if (null !== b.child) {
            b.child.return = b;
            b = b.child;
            continue;
          }
          if (b === a) break;
          for (; null === b.sibling; ) {
            if (null === b.return || b.return === a) return null;
            b = b.return;
          }
          b.sibling.return = b.return;
          b = b.sibling;
        }
        return null;
      }
      var Dh = [];
      function Eh() {
        for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
        Dh.length = 0;
      }
      var Fh = ua.ReactCurrentDispatcher;
      var Gh = ua.ReactCurrentBatchConfig;
      var Hh = 0;
      var M = null;
      var N = null;
      var O = null;
      var Ih = false;
      var Jh = false;
      var Kh = 0;
      var Lh = 0;
      function P() {
        throw Error(p(321));
      }
      function Mh(a, b) {
        if (null === b) return false;
        for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
        return true;
      }
      function Nh(a, b, c, d, e, f) {
        Hh = f;
        M = b;
        b.memoizedState = null;
        b.updateQueue = null;
        b.lanes = 0;
        Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
        a = c(d, e);
        if (Jh) {
          f = 0;
          do {
            Jh = false;
            Kh = 0;
            if (25 <= f) throw Error(p(301));
            f += 1;
            O = N = null;
            b.updateQueue = null;
            Fh.current = Qh;
            a = c(d, e);
          } while (Jh);
        }
        Fh.current = Rh;
        b = null !== N && null !== N.next;
        Hh = 0;
        O = N = M = null;
        Ih = false;
        if (b) throw Error(p(300));
        return a;
      }
      function Sh() {
        var a = 0 !== Kh;
        Kh = 0;
        return a;
      }
      function Th() {
        var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
        null === O ? M.memoizedState = O = a : O = O.next = a;
        return O;
      }
      function Uh() {
        if (null === N) {
          var a = M.alternate;
          a = null !== a ? a.memoizedState : null;
        } else a = N.next;
        var b = null === O ? M.memoizedState : O.next;
        if (null !== b) O = b, N = a;
        else {
          if (null === a) throw Error(p(310));
          N = a;
          a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
          null === O ? M.memoizedState = O = a : O = O.next = a;
        }
        return O;
      }
      function Vh(a, b) {
        return "function" === typeof b ? b(a) : b;
      }
      function Wh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = N, e = d.baseQueue, f = c.pending;
        if (null !== f) {
          if (null !== e) {
            var g = e.next;
            e.next = f.next;
            f.next = g;
          }
          d.baseQueue = e = f;
          c.pending = null;
        }
        if (null !== e) {
          f = e.next;
          d = d.baseState;
          var h15 = g = null, k = null, l = f;
          do {
            var m = l.lane;
            if ((Hh & m) === m) null !== k && (k = k.next = { lane: 0, action: l.action, hasEagerState: l.hasEagerState, eagerState: l.eagerState, next: null }), d = l.hasEagerState ? l.eagerState : a(d, l.action);
            else {
              var q = {
                lane: m,
                action: l.action,
                hasEagerState: l.hasEagerState,
                eagerState: l.eagerState,
                next: null
              };
              null === k ? (h15 = k = q, g = d) : k = k.next = q;
              M.lanes |= m;
              rh |= m;
            }
            l = l.next;
          } while (null !== l && l !== f);
          null === k ? g = d : k.next = h15;
          He(d, b.memoizedState) || (dh = true);
          b.memoizedState = d;
          b.baseState = g;
          b.baseQueue = k;
          c.lastRenderedState = d;
        }
        a = c.interleaved;
        if (null !== a) {
          e = a;
          do
            f = e.lane, M.lanes |= f, rh |= f, e = e.next;
          while (e !== a);
        } else null === e && (c.lanes = 0);
        return [b.memoizedState, c.dispatch];
      }
      function Xh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = c.dispatch, e = c.pending, f = b.memoizedState;
        if (null !== e) {
          c.pending = null;
          var g = e = e.next;
          do
            f = a(f, g.action), g = g.next;
          while (g !== e);
          He(f, b.memoizedState) || (dh = true);
          b.memoizedState = f;
          null === b.baseQueue && (b.baseState = f);
          c.lastRenderedState = f;
        }
        return [f, d];
      }
      function Yh() {
      }
      function Zh(a, b) {
        var c = M, d = Uh(), e = b(), f = !He(d.memoizedState, e);
        f && (d.memoizedState = e, dh = true);
        d = d.queue;
        $h(ai.bind(null, c, d, a), [a]);
        if (d.getSnapshot !== b || f || null !== O && O.memoizedState.tag & 1) {
          c.flags |= 2048;
          bi(9, ci.bind(null, c, d, e, b), void 0, null);
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(c, b, e);
        }
        return e;
      }
      function di(a, b, c) {
        a.flags |= 16384;
        a = { getSnapshot: b, value: c };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
      }
      function ci(a, b, c, d) {
        b.value = c;
        b.getSnapshot = d;
        ei(b) && fi(a);
      }
      function ai(a, b, c) {
        return c(function() {
          ei(b) && fi(a);
        });
      }
      function ei(a) {
        var b = a.getSnapshot;
        a = a.value;
        try {
          var c = b();
          return !He(a, c);
        } catch (d) {
          return true;
        }
      }
      function fi(a) {
        var b = ih(a, 1);
        null !== b && gi(b, a, 1, -1);
      }
      function hi(a) {
        var b = Th();
        "function" === typeof a && (a = a());
        b.memoizedState = b.baseState = a;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
        b.queue = a;
        a = a.dispatch = ii.bind(null, M, a);
        return [b.memoizedState, a];
      }
      function bi(a, b, c, d) {
        a = { tag: a, create: b, destroy: c, deps: d, next: null };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
        return a;
      }
      function ji() {
        return Uh().memoizedState;
      }
      function ki(a, b, c, d) {
        var e = Th();
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
      }
      function li(a, b, c, d) {
        var e = Uh();
        d = void 0 === d ? null : d;
        var f = void 0;
        if (null !== N) {
          var g = N.memoizedState;
          f = g.destroy;
          if (null !== d && Mh(d, g.deps)) {
            e.memoizedState = bi(b, c, f, d);
            return;
          }
        }
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, f, d);
      }
      function mi(a, b) {
        return ki(8390656, 8, a, b);
      }
      function $h(a, b) {
        return li(2048, 8, a, b);
      }
      function ni(a, b) {
        return li(4, 2, a, b);
      }
      function oi(a, b) {
        return li(4, 4, a, b);
      }
      function pi(a, b) {
        if ("function" === typeof b) return a = a(), b(a), function() {
          b(null);
        };
        if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
          b.current = null;
        };
      }
      function qi(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return li(4, 4, pi.bind(null, b, a), c);
      }
      function ri() {
      }
      function si(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        c.memoizedState = [a, b];
        return a;
      }
      function ti(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        a = a();
        c.memoizedState = [a, b];
        return a;
      }
      function ui(a, b, c) {
        if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
        He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
        return b;
      }
      function vi(a, b) {
        var c = C;
        C = 0 !== c && 4 > c ? c : 4;
        a(true);
        var d = Gh.transition;
        Gh.transition = {};
        try {
          a(false), b();
        } finally {
          C = c, Gh.transition = d;
        }
      }
      function wi() {
        return Uh().memoizedState;
      }
      function xi(a, b, c) {
        var d = yi(a);
        c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, c);
        else if (c = hh(a, b, c, d), null !== c) {
          var e = R();
          gi(c, a, d, e);
          Bi(c, b, d);
        }
      }
      function ii(a, b, c) {
        var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, e);
        else {
          var f = a.alternate;
          if (0 === a.lanes && (null === f || 0 === f.lanes) && (f = b.lastRenderedReducer, null !== f)) try {
            var g = b.lastRenderedState, h15 = f(g, c);
            e.hasEagerState = true;
            e.eagerState = h15;
            if (He(h15, g)) {
              var k = b.interleaved;
              null === k ? (e.next = e, gh(b)) : (e.next = k.next, k.next = e);
              b.interleaved = e;
              return;
            }
          } catch (l) {
          } finally {
          }
          c = hh(a, b, e, d);
          null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
        }
      }
      function zi(a) {
        var b = a.alternate;
        return a === M || null !== b && b === M;
      }
      function Ai(a, b) {
        Jh = Ih = true;
        var c = a.pending;
        null === c ? b.next = b : (b.next = c.next, c.next = b);
        a.pending = b;
      }
      function Bi(a, b, c) {
        if (0 !== (c & 4194240)) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false };
      var Oh = { readContext: eh, useCallback: function(a, b) {
        Th().memoizedState = [a, void 0 === b ? null : b];
        return a;
      }, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return ki(
          4194308,
          4,
          pi.bind(null, b, a),
          c
        );
      }, useLayoutEffect: function(a, b) {
        return ki(4194308, 4, a, b);
      }, useInsertionEffect: function(a, b) {
        return ki(4, 2, a, b);
      }, useMemo: function(a, b) {
        var c = Th();
        b = void 0 === b ? null : b;
        a = a();
        c.memoizedState = [a, b];
        return a;
      }, useReducer: function(a, b, c) {
        var d = Th();
        b = void 0 !== c ? c(b) : b;
        d.memoizedState = d.baseState = b;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
        d.queue = a;
        a = a.dispatch = xi.bind(null, M, a);
        return [d.memoizedState, a];
      }, useRef: function(a) {
        var b = Th();
        a = { current: a };
        return b.memoizedState = a;
      }, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
        return Th().memoizedState = a;
      }, useTransition: function() {
        var a = hi(false), b = a[0];
        a = vi.bind(null, a[1]);
        Th().memoizedState = a;
        return [b, a];
      }, useMutableSource: function() {
      }, useSyncExternalStore: function(a, b, c) {
        var d = M, e = Th();
        if (I) {
          if (void 0 === c) throw Error(p(407));
          c = c();
        } else {
          c = b();
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(d, b, c);
        }
        e.memoizedState = c;
        var f = { value: c, getSnapshot: b };
        e.queue = f;
        mi(ai.bind(
          null,
          d,
          f,
          a
        ), [a]);
        d.flags |= 2048;
        bi(9, ci.bind(null, d, f, c, b), void 0, null);
        return c;
      }, useId: function() {
        var a = Th(), b = Q.identifierPrefix;
        if (I) {
          var c = sg;
          var d = rg;
          c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
          b = ":" + b + "R" + c;
          c = Kh++;
          0 < c && (b += "H" + c.toString(32));
          b += ":";
        } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
        return a.memoizedState = b;
      }, unstable_isNewReconciler: false };
      var Ph = {
        readContext: eh,
        useCallback: si,
        useContext: eh,
        useEffect: $h,
        useImperativeHandle: qi,
        useInsertionEffect: ni,
        useLayoutEffect: oi,
        useMemo: ti,
        useReducer: Wh,
        useRef: ji,
        useState: function() {
          return Wh(Vh);
        },
        useDebugValue: ri,
        useDeferredValue: function(a) {
          var b = Uh();
          return ui(b, N.memoizedState, a);
        },
        useTransition: function() {
          var a = Wh(Vh)[0], b = Uh().memoizedState;
          return [a, b];
        },
        useMutableSource: Yh,
        useSyncExternalStore: Zh,
        useId: wi,
        unstable_isNewReconciler: false
      };
      var Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
        return Xh(Vh);
      }, useDebugValue: ri, useDeferredValue: function(a) {
        var b = Uh();
        return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
      }, useTransition: function() {
        var a = Xh(Vh)[0], b = Uh().memoizedState;
        return [a, b];
      }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
      function Ci(a, b) {
        if (a && a.defaultProps) {
          b = A({}, b);
          a = a.defaultProps;
          for (var c in a) void 0 === b[c] && (b[c] = a[c]);
          return b;
        }
        return b;
      }
      function Di(a, b, c, d) {
        b = a.memoizedState;
        c = c(d, b);
        c = null === c || void 0 === c ? b : A({}, b, c);
        a.memoizedState = c;
        0 === a.lanes && (a.updateQueue.baseState = c);
      }
      var Ei = { isMounted: function(a) {
        return (a = a._reactInternals) ? Vb(a) === a : false;
      }, enqueueSetState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueReplaceState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.tag = 1;
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueForceUpdate: function(a, b) {
        a = a._reactInternals;
        var c = R(), d = yi(a), e = mh(c, d);
        e.tag = 2;
        void 0 !== b && null !== b && (e.callback = b);
        b = nh(a, e, d);
        null !== b && (gi(b, a, d, c), oh(b, a, d));
      } };
      function Fi(a, b, c, d, e, f, g) {
        a = a.stateNode;
        return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f) : true;
      }
      function Gi(a, b, c) {
        var d = false, e = Vf;
        var f = b.contextType;
        "object" === typeof f && null !== f ? f = eh(f) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
        b = new b(c, f);
        a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
        b.updater = Ei;
        a.stateNode = b;
        b._reactInternals = a;
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f);
        return b;
      }
      function Hi(a, b, c, d) {
        a = b.state;
        "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
        "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
        b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
      }
      function Ii(a, b, c, d) {
        var e = a.stateNode;
        e.props = c;
        e.state = a.memoizedState;
        e.refs = {};
        kh(a);
        var f = b.contextType;
        "object" === typeof f && null !== f ? e.context = eh(f) : (f = Zf(b) ? Xf : H.current, e.context = Yf(a, f));
        e.state = a.memoizedState;
        f = b.getDerivedStateFromProps;
        "function" === typeof f && (Di(a, b, f, c), e.state = a.memoizedState);
        "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
        "function" === typeof e.componentDidMount && (a.flags |= 4194308);
      }
      function Ji(a, b) {
        try {
          var c = "", d = b;
          do
            c += Pa(d), d = d.return;
          while (d);
          var e = c;
        } catch (f) {
          e = "\nError generating stack: " + f.message + "\n" + f.stack;
        }
        return { value: a, source: b, stack: e, digest: null };
      }
      function Ki(a, b, c) {
        return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
      }
      function Li(a, b) {
        try {
          console.error(b.value);
        } catch (c) {
          setTimeout(function() {
            throw c;
          });
        }
      }
      var Mi = "function" === typeof WeakMap ? WeakMap : Map;
      function Ni(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        c.payload = { element: null };
        var d = b.value;
        c.callback = function() {
          Oi || (Oi = true, Pi = d);
          Li(a, b);
        };
        return c;
      }
      function Qi(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        var d = a.type.getDerivedStateFromError;
        if ("function" === typeof d) {
          var e = b.value;
          c.payload = function() {
            return d(e);
          };
          c.callback = function() {
            Li(a, b);
          };
        }
        var f = a.stateNode;
        null !== f && "function" === typeof f.componentDidCatch && (c.callback = function() {
          Li(a, b);
          "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
          var c2 = b.stack;
          this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
        });
        return c;
      }
      function Si(a, b, c) {
        var d = a.pingCache;
        if (null === d) {
          d = a.pingCache = new Mi();
          var e = /* @__PURE__ */ new Set();
          d.set(b, e);
        } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
        e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
      }
      function Ui(a) {
        do {
          var b;
          if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
          if (b) return a;
          a = a.return;
        } while (null !== a);
        return null;
      }
      function Vi(a, b, c, d, e) {
        if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
        a.flags |= 65536;
        a.lanes = e;
        return a;
      }
      var Wi = ua.ReactCurrentOwner;
      var dh = false;
      function Xi(a, b, c, d) {
        b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
      }
      function Yi(a, b, c, d, e) {
        c = c.render;
        var f = b.ref;
        ch(b, e);
        d = Nh(a, b, c, d, f, e);
        c = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && c && vg(b);
        b.flags |= 1;
        Xi(a, b, d, e);
        return b.child;
      }
      function $i(a, b, c, d, e) {
        if (null === a) {
          var f = c.type;
          if ("function" === typeof f && !aj(f) && void 0 === f.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f, bj(a, b, f, d, e);
          a = Rg(c.type, null, d, b, b.mode, e);
          a.ref = b.ref;
          a.return = b;
          return b.child = a;
        }
        f = a.child;
        if (0 === (a.lanes & e)) {
          var g = f.memoizedProps;
          c = c.compare;
          c = null !== c ? c : Ie;
          if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
        }
        b.flags |= 1;
        a = Pg(f, d);
        a.ref = b.ref;
        a.return = b;
        return b.child = a;
      }
      function bj(a, b, c, d, e) {
        if (null !== a) {
          var f = a.memoizedProps;
          if (Ie(f, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
          else return b.lanes = a.lanes, Zi(a, b, e);
        }
        return cj(a, b, c, d, e);
      }
      function dj(a, b, c) {
        var d = b.pendingProps, e = d.children, f = null !== a ? a.memoizedState : null;
        if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
        else {
          if (0 === (c & 1073741824)) return a = null !== f ? f.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
          b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
          d = null !== f ? f.baseLanes : c;
          G(ej, fj);
          fj |= d;
        }
        else null !== f ? (d = f.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
        Xi(a, b, e, c);
        return b.child;
      }
      function gj(a, b) {
        var c = b.ref;
        if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
      }
      function cj(a, b, c, d, e) {
        var f = Zf(c) ? Xf : H.current;
        f = Yf(b, f);
        ch(b, e);
        c = Nh(a, b, c, d, f, e);
        d = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && d && vg(b);
        b.flags |= 1;
        Xi(a, b, c, e);
        return b.child;
      }
      function hj(a, b, c, d, e) {
        if (Zf(c)) {
          var f = true;
          cg(b);
        } else f = false;
        ch(b, e);
        if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
        else if (null === a) {
          var g = b.stateNode, h15 = b.memoizedProps;
          g.props = h15;
          var k = g.context, l = c.contextType;
          "object" === typeof l && null !== l ? l = eh(l) : (l = Zf(c) ? Xf : H.current, l = Yf(b, l));
          var m = c.getDerivedStateFromProps, q = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate;
          q || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h15 !== d || k !== l) && Hi(b, g, d, l);
          jh = false;
          var r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          k = b.memoizedState;
          h15 !== d || r !== k || Wf.current || jh ? ("function" === typeof m && (Di(b, c, m, d), k = b.memoizedState), (h15 = jh || Fi(b, c, h15, d, r, k, l)) ? (q || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k), g.props = d, g.state = k, g.context = l, d = h15) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
        } else {
          g = b.stateNode;
          lh(a, b);
          h15 = b.memoizedProps;
          l = b.type === b.elementType ? h15 : Ci(b.type, h15);
          g.props = l;
          q = b.pendingProps;
          r = g.context;
          k = c.contextType;
          "object" === typeof k && null !== k ? k = eh(k) : (k = Zf(c) ? Xf : H.current, k = Yf(b, k));
          var y = c.getDerivedStateFromProps;
          (m = "function" === typeof y || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h15 !== q || r !== k) && Hi(b, g, d, k);
          jh = false;
          r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          var n = b.memoizedState;
          h15 !== q || r !== n || Wf.current || jh ? ("function" === typeof y && (Di(b, c, y, d), n = b.memoizedState), (l = jh || Fi(b, c, l, d, r, n, k) || false) ? (m || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n, k), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n, k)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h15 === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h15 === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n), g.props = d, g.state = n, g.context = k, d = l) : ("function" !== typeof g.componentDidUpdate || h15 === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h15 === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), d = false);
        }
        return jj(a, b, c, d, f, e);
      }
      function jj(a, b, c, d, e, f) {
        gj(a, b);
        var g = 0 !== (b.flags & 128);
        if (!d && !g) return e && dg(b, c, false), Zi(a, b, f);
        d = b.stateNode;
        Wi.current = b;
        var h15 = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
        b.flags |= 1;
        null !== a && g ? (b.child = Ug(b, a.child, null, f), b.child = Ug(b, null, h15, f)) : Xi(a, b, h15, f);
        b.memoizedState = d.state;
        e && dg(b, c, true);
        return b.child;
      }
      function kj(a) {
        var b = a.stateNode;
        b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
        yh(a, b.containerInfo);
      }
      function lj(a, b, c, d, e) {
        Ig();
        Jg(e);
        b.flags |= 256;
        Xi(a, b, c, d);
        return b.child;
      }
      var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
      function nj(a) {
        return { baseLanes: a, cachePool: null, transitions: null };
      }
      function oj(a, b, c) {
        var d = b.pendingProps, e = L.current, f = false, g = 0 !== (b.flags & 128), h15;
        (h15 = g) || (h15 = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
        if (h15) f = true, b.flags &= -129;
        else if (null === a || null !== a.memoizedState) e |= 1;
        G(L, e & 1);
        if (null === a) {
          Eg(b);
          a = b.memoizedState;
          if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
          g = d.children;
          a = d.fallback;
          return f ? (d = b.mode, f = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f ? (f.childLanes = 0, f.pendingProps = g) : f = pj(g, d, 0, null), a = Tg(a, d, c, null), f.return = b, a.return = b, f.sibling = a, b.child = f, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
        }
        e = a.memoizedState;
        if (null !== e && (h15 = e.dehydrated, null !== h15)) return rj(a, b, g, d, h15, e, c);
        if (f) {
          f = d.fallback;
          g = b.mode;
          e = a.child;
          h15 = e.sibling;
          var k = { mode: "hidden", children: d.children };
          0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k, b.deletions = null) : (d = Pg(e, k), d.subtreeFlags = e.subtreeFlags & 14680064);
          null !== h15 ? f = Pg(h15, f) : (f = Tg(f, g, c, null), f.flags |= 2);
          f.return = b;
          d.return = b;
          d.sibling = f;
          b.child = d;
          d = f;
          f = b.child;
          g = a.child.memoizedState;
          g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
          f.memoizedState = g;
          f.childLanes = a.childLanes & ~c;
          b.memoizedState = mj;
          return d;
        }
        f = a.child;
        a = f.sibling;
        d = Pg(f, { mode: "visible", children: d.children });
        0 === (b.mode & 1) && (d.lanes = c);
        d.return = b;
        d.sibling = null;
        null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
        b.child = d;
        b.memoizedState = null;
        return d;
      }
      function qj(a, b) {
        b = pj({ mode: "visible", children: b }, a.mode, 0, null);
        b.return = a;
        return a.child = b;
      }
      function sj(a, b, c, d) {
        null !== d && Jg(d);
        Ug(b, a.child, null, c);
        a = qj(b, b.pendingProps.children);
        a.flags |= 2;
        b.memoizedState = null;
        return a;
      }
      function rj(a, b, c, d, e, f, g) {
        if (c) {
          if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
          if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
          f = d.fallback;
          e = b.mode;
          d = pj({ mode: "visible", children: d.children }, e, 0, null);
          f = Tg(f, e, g, null);
          f.flags |= 2;
          d.return = b;
          f.return = b;
          d.sibling = f;
          b.child = d;
          0 !== (b.mode & 1) && Ug(b, a.child, null, g);
          b.child.memoizedState = nj(g);
          b.memoizedState = mj;
          return f;
        }
        if (0 === (b.mode & 1)) return sj(a, b, g, null);
        if ("$!" === e.data) {
          d = e.nextSibling && e.nextSibling.dataset;
          if (d) var h15 = d.dgst;
          d = h15;
          f = Error(p(419));
          d = Ki(f, d, void 0);
          return sj(a, b, g, d);
        }
        h15 = 0 !== (g & a.childLanes);
        if (dh || h15) {
          d = Q;
          if (null !== d) {
            switch (g & -g) {
              case 4:
                e = 2;
                break;
              case 16:
                e = 8;
                break;
              case 64:
              case 128:
              case 256:
              case 512:
              case 1024:
              case 2048:
              case 4096:
              case 8192:
              case 16384:
              case 32768:
              case 65536:
              case 131072:
              case 262144:
              case 524288:
              case 1048576:
              case 2097152:
              case 4194304:
              case 8388608:
              case 16777216:
              case 33554432:
              case 67108864:
                e = 32;
                break;
              case 536870912:
                e = 268435456;
                break;
              default:
                e = 0;
            }
            e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
            0 !== e && e !== f.retryLane && (f.retryLane = e, ih(a, e), gi(d, a, e, -1));
          }
          tj();
          d = Ki(Error(p(421)));
          return sj(a, b, g, d);
        }
        if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
        a = f.treeContext;
        yg = Lf(e.nextSibling);
        xg = b;
        I = true;
        zg = null;
        null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
        b = qj(b, d.children);
        b.flags |= 4096;
        return b;
      }
      function vj(a, b, c) {
        a.lanes |= b;
        var d = a.alternate;
        null !== d && (d.lanes |= b);
        bh(a.return, b, c);
      }
      function wj(a, b, c, d, e) {
        var f = a.memoizedState;
        null === f ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f.isBackwards = b, f.rendering = null, f.renderingStartTime = 0, f.last = d, f.tail = c, f.tailMode = e);
      }
      function xj(a, b, c) {
        var d = b.pendingProps, e = d.revealOrder, f = d.tail;
        Xi(a, b, d.children, c);
        d = L.current;
        if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
        else {
          if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
            if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
            else if (19 === a.tag) vj(a, c, b);
            else if (null !== a.child) {
              a.child.return = a;
              a = a.child;
              continue;
            }
            if (a === b) break a;
            for (; null === a.sibling; ) {
              if (null === a.return || a.return === b) break a;
              a = a.return;
            }
            a.sibling.return = a.return;
            a = a.sibling;
          }
          d &= 1;
        }
        G(L, d);
        if (0 === (b.mode & 1)) b.memoizedState = null;
        else switch (e) {
          case "forwards":
            c = b.child;
            for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
            c = e;
            null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
            wj(b, false, e, c, f);
            break;
          case "backwards":
            c = null;
            e = b.child;
            for (b.child = null; null !== e; ) {
              a = e.alternate;
              if (null !== a && null === Ch(a)) {
                b.child = e;
                break;
              }
              a = e.sibling;
              e.sibling = c;
              c = e;
              e = a;
            }
            wj(b, true, c, null, f);
            break;
          case "together":
            wj(b, false, null, null, void 0);
            break;
          default:
            b.memoizedState = null;
        }
        return b.child;
      }
      function ij(a, b) {
        0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
      }
      function Zi(a, b, c) {
        null !== a && (b.dependencies = a.dependencies);
        rh |= b.lanes;
        if (0 === (c & b.childLanes)) return null;
        if (null !== a && b.child !== a.child) throw Error(p(153));
        if (null !== b.child) {
          a = b.child;
          c = Pg(a, a.pendingProps);
          b.child = c;
          for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
          c.sibling = null;
        }
        return b.child;
      }
      function yj(a, b, c) {
        switch (b.tag) {
          case 3:
            kj(b);
            Ig();
            break;
          case 5:
            Ah(b);
            break;
          case 1:
            Zf(b.type) && cg(b);
            break;
          case 4:
            yh(b, b.stateNode.containerInfo);
            break;
          case 10:
            var d = b.type._context, e = b.memoizedProps.value;
            G(Wg, d._currentValue);
            d._currentValue = e;
            break;
          case 13:
            d = b.memoizedState;
            if (null !== d) {
              if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
              if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
              G(L, L.current & 1);
              a = Zi(a, b, c);
              return null !== a ? a.sibling : null;
            }
            G(L, L.current & 1);
            break;
          case 19:
            d = 0 !== (c & b.childLanes);
            if (0 !== (a.flags & 128)) {
              if (d) return xj(a, b, c);
              b.flags |= 128;
            }
            e = b.memoizedState;
            null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
            G(L, L.current);
            if (d) break;
            else return null;
          case 22:
          case 23:
            return b.lanes = 0, dj(a, b, c);
        }
        return Zi(a, b, c);
      }
      var zj;
      var Aj;
      var Bj;
      var Cj;
      zj = function(a, b) {
        for (var c = b.child; null !== c; ) {
          if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
          else if (4 !== c.tag && null !== c.child) {
            c.child.return = c;
            c = c.child;
            continue;
          }
          if (c === b) break;
          for (; null === c.sibling; ) {
            if (null === c.return || c.return === b) return;
            c = c.return;
          }
          c.sibling.return = c.return;
          c = c.sibling;
        }
      };
      Aj = function() {
      };
      Bj = function(a, b, c, d) {
        var e = a.memoizedProps;
        if (e !== d) {
          a = b.stateNode;
          xh(uh.current);
          var f = null;
          switch (c) {
            case "input":
              e = Ya(a, e);
              d = Ya(a, d);
              f = [];
              break;
            case "select":
              e = A({}, e, { value: void 0 });
              d = A({}, d, { value: void 0 });
              f = [];
              break;
            case "textarea":
              e = gb(a, e);
              d = gb(a, d);
              f = [];
              break;
            default:
              "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
          }
          ub(c, d);
          var g;
          c = null;
          for (l in e) if (!d.hasOwnProperty(l) && e.hasOwnProperty(l) && null != e[l]) if ("style" === l) {
            var h15 = e[l];
            for (g in h15) h15.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
          } else "dangerouslySetInnerHTML" !== l && "children" !== l && "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && "autoFocus" !== l && (ea.hasOwnProperty(l) ? f || (f = []) : (f = f || []).push(l, null));
          for (l in d) {
            var k = d[l];
            h15 = null != e ? e[l] : void 0;
            if (d.hasOwnProperty(l) && k !== h15 && (null != k || null != h15)) if ("style" === l) if (h15) {
              for (g in h15) !h15.hasOwnProperty(g) || k && k.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
              for (g in k) k.hasOwnProperty(g) && h15[g] !== k[g] && (c || (c = {}), c[g] = k[g]);
            } else c || (f || (f = []), f.push(
              l,
              c
            )), c = k;
            else "dangerouslySetInnerHTML" === l ? (k = k ? k.__html : void 0, h15 = h15 ? h15.__html : void 0, null != k && h15 !== k && (f = f || []).push(l, k)) : "children" === l ? "string" !== typeof k && "number" !== typeof k || (f = f || []).push(l, "" + k) : "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && (ea.hasOwnProperty(l) ? (null != k && "onScroll" === l && D("scroll", a), f || h15 === k || (f = [])) : (f = f || []).push(l, k));
          }
          c && (f = f || []).push("style", c);
          var l = f;
          if (b.updateQueue = l) b.flags |= 4;
        }
      };
      Cj = function(a, b, c, d) {
        c !== d && (b.flags |= 4);
      };
      function Dj(a, b) {
        if (!I) switch (a.tailMode) {
          case "hidden":
            b = a.tail;
            for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
            null === c ? a.tail = null : c.sibling = null;
            break;
          case "collapsed":
            c = a.tail;
            for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
            null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
        }
      }
      function S(a) {
        var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
        if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
        else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
        a.subtreeFlags |= d;
        a.childLanes = c;
        return b;
      }
      function Ej(a, b, c) {
        var d = b.pendingProps;
        wg(b);
        switch (b.tag) {
          case 2:
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
            return S(b), null;
          case 1:
            return Zf(b.type) && $f(), S(b), null;
          case 3:
            d = b.stateNode;
            zh();
            E(Wf);
            E(H);
            Eh();
            d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
            if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
            Aj(a, b);
            S(b);
            return null;
          case 5:
            Bh(b);
            var e = xh(wh.current);
            c = b.type;
            if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            else {
              if (!d) {
                if (null === b.stateNode) throw Error(p(166));
                S(b);
                return null;
              }
              a = xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.type;
                var f = b.memoizedProps;
                d[Of] = b;
                d[Pf] = f;
                a = 0 !== (b.mode & 1);
                switch (c) {
                  case "dialog":
                    D("cancel", d);
                    D("close", d);
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    D("load", d);
                    break;
                  case "video":
                  case "audio":
                    for (e = 0; e < lf.length; e++) D(lf[e], d);
                    break;
                  case "source":
                    D("error", d);
                    break;
                  case "img":
                  case "image":
                  case "link":
                    D(
                      "error",
                      d
                    );
                    D("load", d);
                    break;
                  case "details":
                    D("toggle", d);
                    break;
                  case "input":
                    Za(d, f);
                    D("invalid", d);
                    break;
                  case "select":
                    d._wrapperState = { wasMultiple: !!f.multiple };
                    D("invalid", d);
                    break;
                  case "textarea":
                    hb(d, f), D("invalid", d);
                }
                ub(c, f);
                e = null;
                for (var g in f) if (f.hasOwnProperty(g)) {
                  var h15 = f[g];
                  "children" === g ? "string" === typeof h15 ? d.textContent !== h15 && (true !== f.suppressHydrationWarning && Af(d.textContent, h15, a), e = ["children", h15]) : "number" === typeof h15 && d.textContent !== "" + h15 && (true !== f.suppressHydrationWarning && Af(
                    d.textContent,
                    h15,
                    a
                  ), e = ["children", "" + h15]) : ea.hasOwnProperty(g) && null != h15 && "onScroll" === g && D("scroll", d);
                }
                switch (c) {
                  case "input":
                    Va(d);
                    db(d, f, true);
                    break;
                  case "textarea":
                    Va(d);
                    jb(d);
                    break;
                  case "select":
                  case "option":
                    break;
                  default:
                    "function" === typeof f.onClick && (d.onclick = Bf);
                }
                d = e;
                b.updateQueue = d;
                null !== d && (b.flags |= 4);
              } else {
                g = 9 === e.nodeType ? e : e.ownerDocument;
                "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
                "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
                a[Of] = b;
                a[Pf] = d;
                zj(a, b, false, false);
                b.stateNode = a;
                a: {
                  g = vb(c, d);
                  switch (c) {
                    case "dialog":
                      D("cancel", a);
                      D("close", a);
                      e = d;
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      D("load", a);
                      e = d;
                      break;
                    case "video":
                    case "audio":
                      for (e = 0; e < lf.length; e++) D(lf[e], a);
                      e = d;
                      break;
                    case "source":
                      D("error", a);
                      e = d;
                      break;
                    case "img":
                    case "image":
                    case "link":
                      D(
                        "error",
                        a
                      );
                      D("load", a);
                      e = d;
                      break;
                    case "details":
                      D("toggle", a);
                      e = d;
                      break;
                    case "input":
                      Za(a, d);
                      e = Ya(a, d);
                      D("invalid", a);
                      break;
                    case "option":
                      e = d;
                      break;
                    case "select":
                      a._wrapperState = { wasMultiple: !!d.multiple };
                      e = A({}, d, { value: void 0 });
                      D("invalid", a);
                      break;
                    case "textarea":
                      hb(a, d);
                      e = gb(a, d);
                      D("invalid", a);
                      break;
                    default:
                      e = d;
                  }
                  ub(c, e);
                  h15 = e;
                  for (f in h15) if (h15.hasOwnProperty(f)) {
                    var k = h15[f];
                    "style" === f ? sb(a, k) : "dangerouslySetInnerHTML" === f ? (k = k ? k.__html : void 0, null != k && nb(a, k)) : "children" === f ? "string" === typeof k ? ("textarea" !== c || "" !== k) && ob(a, k) : "number" === typeof k && ob(a, "" + k) : "suppressContentEditableWarning" !== f && "suppressHydrationWarning" !== f && "autoFocus" !== f && (ea.hasOwnProperty(f) ? null != k && "onScroll" === f && D("scroll", a) : null != k && ta(a, f, k, g));
                  }
                  switch (c) {
                    case "input":
                      Va(a);
                      db(a, d, false);
                      break;
                    case "textarea":
                      Va(a);
                      jb(a);
                      break;
                    case "option":
                      null != d.value && a.setAttribute("value", "" + Sa(d.value));
                      break;
                    case "select":
                      a.multiple = !!d.multiple;
                      f = d.value;
                      null != f ? fb(a, !!d.multiple, f, false) : null != d.defaultValue && fb(
                        a,
                        !!d.multiple,
                        d.defaultValue,
                        true
                      );
                      break;
                    default:
                      "function" === typeof e.onClick && (a.onclick = Bf);
                  }
                  switch (c) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      d = !!d.autoFocus;
                      break a;
                    case "img":
                      d = true;
                      break a;
                    default:
                      d = false;
                  }
                }
                d && (b.flags |= 4);
              }
              null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            }
            S(b);
            return null;
          case 6:
            if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
            else {
              if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
              c = xh(wh.current);
              xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.memoizedProps;
                d[Of] = b;
                if (f = d.nodeValue !== c) {
                  if (a = xg, null !== a) switch (a.tag) {
                    case 3:
                      Af(d.nodeValue, c, 0 !== (a.mode & 1));
                      break;
                    case 5:
                      true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
                  }
                }
                f && (b.flags |= 4);
              } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
            }
            S(b);
            return null;
          case 13:
            E(L);
            d = b.memoizedState;
            if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
              if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f = false;
              else if (f = Gg(b), null !== d && null !== d.dehydrated) {
                if (null === a) {
                  if (!f) throw Error(p(318));
                  f = b.memoizedState;
                  f = null !== f ? f.dehydrated : null;
                  if (!f) throw Error(p(317));
                  f[Of] = b;
                } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
                S(b);
                f = false;
              } else null !== zg && (Fj(zg), zg = null), f = true;
              if (!f) return b.flags & 65536 ? b : null;
            }
            if (0 !== (b.flags & 128)) return b.lanes = c, b;
            d = null !== d;
            d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
            null !== b.updateQueue && (b.flags |= 4);
            S(b);
            return null;
          case 4:
            return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
          case 10:
            return ah(b.type._context), S(b), null;
          case 17:
            return Zf(b.type) && $f(), S(b), null;
          case 19:
            E(L);
            f = b.memoizedState;
            if (null === f) return S(b), null;
            d = 0 !== (b.flags & 128);
            g = f.rendering;
            if (null === g) if (d) Dj(f, false);
            else {
              if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
                g = Ch(a);
                if (null !== g) {
                  b.flags |= 128;
                  Dj(f, false);
                  d = g.updateQueue;
                  null !== d && (b.updateQueue = d, b.flags |= 4);
                  b.subtreeFlags = 0;
                  d = c;
                  for (c = b.child; null !== c; ) f = c, a = d, f.flags &= 14680066, g = f.alternate, null === g ? (f.childLanes = 0, f.lanes = a, f.child = null, f.subtreeFlags = 0, f.memoizedProps = null, f.memoizedState = null, f.updateQueue = null, f.dependencies = null, f.stateNode = null) : (f.childLanes = g.childLanes, f.lanes = g.lanes, f.child = g.child, f.subtreeFlags = 0, f.deletions = null, f.memoizedProps = g.memoizedProps, f.memoizedState = g.memoizedState, f.updateQueue = g.updateQueue, f.type = g.type, a = g.dependencies, f.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
                  G(L, L.current & 1 | 2);
                  return b.child;
                }
                a = a.sibling;
              }
              null !== f.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
            }
            else {
              if (!d) if (a = Ch(g), null !== a) {
                if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f, true), null === f.tail && "hidden" === f.tailMode && !g.alternate && !I) return S(b), null;
              } else 2 * B() - f.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
              f.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f.last, null !== c ? c.sibling = g : b.child = g, f.last = g);
            }
            if (null !== f.tail) return b = f.tail, f.rendering = b, f.tail = b.sibling, f.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
            S(b);
            return null;
          case 22:
          case 23:
            return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
          case 24:
            return null;
          case 25:
            return null;
        }
        throw Error(p(156, b.tag));
      }
      function Ij(a, b) {
        wg(b);
        switch (b.tag) {
          case 1:
            return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 3:
            return zh(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
          case 5:
            return Bh(b), null;
          case 13:
            E(L);
            a = b.memoizedState;
            if (null !== a && null !== a.dehydrated) {
              if (null === b.alternate) throw Error(p(340));
              Ig();
            }
            a = b.flags;
            return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 19:
            return E(L), null;
          case 4:
            return zh(), null;
          case 10:
            return ah(b.type._context), null;
          case 22:
          case 23:
            return Hj(), null;
          case 24:
            return null;
          default:
            return null;
        }
      }
      var Jj = false;
      var U = false;
      var Kj = "function" === typeof WeakSet ? WeakSet : Set;
      var V = null;
      function Lj(a, b) {
        var c = a.ref;
        if (null !== c) if ("function" === typeof c) try {
          c(null);
        } catch (d) {
          W(a, b, d);
        }
        else c.current = null;
      }
      function Mj(a, b, c) {
        try {
          c();
        } catch (d) {
          W(a, b, d);
        }
      }
      var Nj = false;
      function Oj(a, b) {
        Cf = dd;
        a = Me();
        if (Ne(a)) {
          if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
          else a: {
            c = (c = a.ownerDocument) && c.defaultView || window;
            var d = c.getSelection && c.getSelection();
            if (d && 0 !== d.rangeCount) {
              c = d.anchorNode;
              var e = d.anchorOffset, f = d.focusNode;
              d = d.focusOffset;
              try {
                c.nodeType, f.nodeType;
              } catch (F) {
                c = null;
                break a;
              }
              var g = 0, h15 = -1, k = -1, l = 0, m = 0, q = a, r = null;
              b: for (; ; ) {
                for (var y; ; ) {
                  q !== c || 0 !== e && 3 !== q.nodeType || (h15 = g + e);
                  q !== f || 0 !== d && 3 !== q.nodeType || (k = g + d);
                  3 === q.nodeType && (g += q.nodeValue.length);
                  if (null === (y = q.firstChild)) break;
                  r = q;
                  q = y;
                }
                for (; ; ) {
                  if (q === a) break b;
                  r === c && ++l === e && (h15 = g);
                  r === f && ++m === d && (k = g);
                  if (null !== (y = q.nextSibling)) break;
                  q = r;
                  r = q.parentNode;
                }
                q = y;
              }
              c = -1 === h15 || -1 === k ? null : { start: h15, end: k };
            } else c = null;
          }
          c = c || { start: 0, end: 0 };
        } else c = null;
        Df = { focusedElem: a, selectionRange: c };
        dd = false;
        for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
        else for (; null !== V; ) {
          b = V;
          try {
            var n = b.alternate;
            if (0 !== (b.flags & 1024)) switch (b.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (null !== n) {
                  var t = n.memoizedProps, J = n.memoizedState, x = b.stateNode, w = x.getSnapshotBeforeUpdate(b.elementType === b.type ? t : Ci(b.type, t), J);
                  x.__reactInternalSnapshotBeforeUpdate = w;
                }
                break;
              case 3:
                var u = b.stateNode.containerInfo;
                1 === u.nodeType ? u.textContent = "" : 9 === u.nodeType && u.documentElement && u.removeChild(u.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(p(163));
            }
          } catch (F) {
            W(b, b.return, F);
          }
          a = b.sibling;
          if (null !== a) {
            a.return = b.return;
            V = a;
            break;
          }
          V = b.return;
        }
        n = Nj;
        Nj = false;
        return n;
      }
      function Pj(a, b, c) {
        var d = b.updateQueue;
        d = null !== d ? d.lastEffect : null;
        if (null !== d) {
          var e = d = d.next;
          do {
            if ((e.tag & a) === a) {
              var f = e.destroy;
              e.destroy = void 0;
              void 0 !== f && Mj(b, c, f);
            }
            e = e.next;
          } while (e !== d);
        }
      }
      function Qj(a, b) {
        b = b.updateQueue;
        b = null !== b ? b.lastEffect : null;
        if (null !== b) {
          var c = b = b.next;
          do {
            if ((c.tag & a) === a) {
              var d = c.create;
              c.destroy = d();
            }
            c = c.next;
          } while (c !== b);
        }
      }
      function Rj(a) {
        var b = a.ref;
        if (null !== b) {
          var c = a.stateNode;
          switch (a.tag) {
            case 5:
              a = c;
              break;
            default:
              a = c;
          }
          "function" === typeof b ? b(a) : b.current = a;
        }
      }
      function Sj(a) {
        var b = a.alternate;
        null !== b && (a.alternate = null, Sj(b));
        a.child = null;
        a.deletions = null;
        a.sibling = null;
        5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
        a.stateNode = null;
        a.return = null;
        a.dependencies = null;
        a.memoizedProps = null;
        a.memoizedState = null;
        a.pendingProps = null;
        a.stateNode = null;
        a.updateQueue = null;
      }
      function Tj(a) {
        return 5 === a.tag || 3 === a.tag || 4 === a.tag;
      }
      function Uj(a) {
        a: for (; ; ) {
          for (; null === a.sibling; ) {
            if (null === a.return || Tj(a.return)) return null;
            a = a.return;
          }
          a.sibling.return = a.return;
          for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
            if (a.flags & 2) continue a;
            if (null === a.child || 4 === a.tag) continue a;
            else a.child.return = a, a = a.child;
          }
          if (!(a.flags & 2)) return a.stateNode;
        }
      }
      function Vj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
        else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
      }
      function Wj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
        else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
      }
      var X = null;
      var Xj = false;
      function Yj(a, b, c) {
        for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
      }
      function Zj(a, b, c) {
        if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
          lc.onCommitFiberUnmount(kc, c);
        } catch (h15) {
        }
        switch (c.tag) {
          case 5:
            U || Lj(c, b);
          case 6:
            var d = X, e = Xj;
            X = null;
            Yj(a, b, c);
            X = d;
            Xj = e;
            null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X.removeChild(c.stateNode));
            break;
          case 18:
            null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X, c.stateNode));
            break;
          case 4:
            d = X;
            e = Xj;
            X = c.stateNode.containerInfo;
            Xj = true;
            Yj(a, b, c);
            X = d;
            Xj = e;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
              e = d = d.next;
              do {
                var f = e, g = f.destroy;
                f = f.tag;
                void 0 !== g && (0 !== (f & 2) ? Mj(c, b, g) : 0 !== (f & 4) && Mj(c, b, g));
                e = e.next;
              } while (e !== d);
            }
            Yj(a, b, c);
            break;
          case 1:
            if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
              d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
            } catch (h15) {
              W(c, b, h15);
            }
            Yj(a, b, c);
            break;
          case 21:
            Yj(a, b, c);
            break;
          case 22:
            c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
            break;
          default:
            Yj(a, b, c);
        }
      }
      function ak(a) {
        var b = a.updateQueue;
        if (null !== b) {
          a.updateQueue = null;
          var c = a.stateNode;
          null === c && (c = a.stateNode = new Kj());
          b.forEach(function(b2) {
            var d = bk.bind(null, a, b2);
            c.has(b2) || (c.add(b2), b2.then(d, d));
          });
        }
      }
      function ck(a, b) {
        var c = b.deletions;
        if (null !== c) for (var d = 0; d < c.length; d++) {
          var e = c[d];
          try {
            var f = a, g = b, h15 = g;
            a: for (; null !== h15; ) {
              switch (h15.tag) {
                case 5:
                  X = h15.stateNode;
                  Xj = false;
                  break a;
                case 3:
                  X = h15.stateNode.containerInfo;
                  Xj = true;
                  break a;
                case 4:
                  X = h15.stateNode.containerInfo;
                  Xj = true;
                  break a;
              }
              h15 = h15.return;
            }
            if (null === X) throw Error(p(160));
            Zj(f, g, e);
            X = null;
            Xj = false;
            var k = e.alternate;
            null !== k && (k.return = null);
            e.return = null;
          } catch (l) {
            W(e, b, l);
          }
        }
        if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
      }
      function dk(a, b) {
        var c = a.alternate, d = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            ck(b, a);
            ek(a);
            if (d & 4) {
              try {
                Pj(3, a, a.return), Qj(3, a);
              } catch (t) {
                W(a, a.return, t);
              }
              try {
                Pj(5, a, a.return);
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 1:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            break;
          case 5:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            if (a.flags & 32) {
              var e = a.stateNode;
              try {
                ob(e, "");
              } catch (t) {
                W(a, a.return, t);
              }
            }
            if (d & 4 && (e = a.stateNode, null != e)) {
              var f = a.memoizedProps, g = null !== c ? c.memoizedProps : f, h15 = a.type, k = a.updateQueue;
              a.updateQueue = null;
              if (null !== k) try {
                "input" === h15 && "radio" === f.type && null != f.name && ab(e, f);
                vb(h15, g);
                var l = vb(h15, f);
                for (g = 0; g < k.length; g += 2) {
                  var m = k[g], q = k[g + 1];
                  "style" === m ? sb(e, q) : "dangerouslySetInnerHTML" === m ? nb(e, q) : "children" === m ? ob(e, q) : ta(e, m, q, l);
                }
                switch (h15) {
                  case "input":
                    bb(e, f);
                    break;
                  case "textarea":
                    ib(e, f);
                    break;
                  case "select":
                    var r = e._wrapperState.wasMultiple;
                    e._wrapperState.wasMultiple = !!f.multiple;
                    var y = f.value;
                    null != y ? fb(e, !!f.multiple, y, false) : r !== !!f.multiple && (null != f.defaultValue ? fb(
                      e,
                      !!f.multiple,
                      f.defaultValue,
                      true
                    ) : fb(e, !!f.multiple, f.multiple ? [] : "", false));
                }
                e[Pf] = f;
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 6:
            ck(b, a);
            ek(a);
            if (d & 4) {
              if (null === a.stateNode) throw Error(p(162));
              e = a.stateNode;
              f = a.memoizedProps;
              try {
                e.nodeValue = f;
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 3:
            ck(b, a);
            ek(a);
            if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
              bd(b.containerInfo);
            } catch (t) {
              W(a, a.return, t);
            }
            break;
          case 4:
            ck(b, a);
            ek(a);
            break;
          case 13:
            ck(b, a);
            ek(a);
            e = a.child;
            e.flags & 8192 && (f = null !== e.memoizedState, e.stateNode.isHidden = f, !f || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
            d & 4 && ak(a);
            break;
          case 22:
            m = null !== c && null !== c.memoizedState;
            a.mode & 1 ? (U = (l = U) || m, ck(b, a), U = l) : ck(b, a);
            ek(a);
            if (d & 8192) {
              l = null !== a.memoizedState;
              if ((a.stateNode.isHidden = l) && !m && 0 !== (a.mode & 1)) for (V = a, m = a.child; null !== m; ) {
                for (q = V = m; null !== V; ) {
                  r = V;
                  y = r.child;
                  switch (r.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Pj(4, r, r.return);
                      break;
                    case 1:
                      Lj(r, r.return);
                      var n = r.stateNode;
                      if ("function" === typeof n.componentWillUnmount) {
                        d = r;
                        c = r.return;
                        try {
                          b = d, n.props = b.memoizedProps, n.state = b.memoizedState, n.componentWillUnmount();
                        } catch (t) {
                          W(d, c, t);
                        }
                      }
                      break;
                    case 5:
                      Lj(r, r.return);
                      break;
                    case 22:
                      if (null !== r.memoizedState) {
                        gk(q);
                        continue;
                      }
                  }
                  null !== y ? (y.return = r, V = y) : gk(q);
                }
                m = m.sibling;
              }
              a: for (m = null, q = a; ; ) {
                if (5 === q.tag) {
                  if (null === m) {
                    m = q;
                    try {
                      e = q.stateNode, l ? (f = e.style, "function" === typeof f.setProperty ? f.setProperty("display", "none", "important") : f.display = "none") : (h15 = q.stateNode, k = q.memoizedProps.style, g = void 0 !== k && null !== k && k.hasOwnProperty("display") ? k.display : null, h15.style.display = rb("display", g));
                    } catch (t) {
                      W(a, a.return, t);
                    }
                  }
                } else if (6 === q.tag) {
                  if (null === m) try {
                    q.stateNode.nodeValue = l ? "" : q.memoizedProps;
                  } catch (t) {
                    W(a, a.return, t);
                  }
                } else if ((22 !== q.tag && 23 !== q.tag || null === q.memoizedState || q === a) && null !== q.child) {
                  q.child.return = q;
                  q = q.child;
                  continue;
                }
                if (q === a) break a;
                for (; null === q.sibling; ) {
                  if (null === q.return || q.return === a) break a;
                  m === q && (m = null);
                  q = q.return;
                }
                m === q && (m = null);
                q.sibling.return = q.return;
                q = q.sibling;
              }
            }
            break;
          case 19:
            ck(b, a);
            ek(a);
            d & 4 && ak(a);
            break;
          case 21:
            break;
          default:
            ck(
              b,
              a
            ), ek(a);
        }
      }
      function ek(a) {
        var b = a.flags;
        if (b & 2) {
          try {
            a: {
              for (var c = a.return; null !== c; ) {
                if (Tj(c)) {
                  var d = c;
                  break a;
                }
                c = c.return;
              }
              throw Error(p(160));
            }
            switch (d.tag) {
              case 5:
                var e = d.stateNode;
                d.flags & 32 && (ob(e, ""), d.flags &= -33);
                var f = Uj(a);
                Wj(a, f, e);
                break;
              case 3:
              case 4:
                var g = d.stateNode.containerInfo, h15 = Uj(a);
                Vj(a, h15, g);
                break;
              default:
                throw Error(p(161));
            }
          } catch (k) {
            W(a, a.return, k);
          }
          a.flags &= -3;
        }
        b & 4096 && (a.flags &= -4097);
      }
      function hk(a, b, c) {
        V = a;
        ik(a, b, c);
      }
      function ik(a, b, c) {
        for (var d = 0 !== (a.mode & 1); null !== V; ) {
          var e = V, f = e.child;
          if (22 === e.tag && d) {
            var g = null !== e.memoizedState || Jj;
            if (!g) {
              var h15 = e.alternate, k = null !== h15 && null !== h15.memoizedState || U;
              h15 = Jj;
              var l = U;
              Jj = g;
              if ((U = k) && !l) for (V = e; null !== V; ) g = V, k = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k ? (k.return = g, V = k) : jk(e);
              for (; null !== f; ) V = f, ik(f, b, c), f = f.sibling;
              V = e;
              Jj = h15;
              U = l;
            }
            kk(a, b, c);
          } else 0 !== (e.subtreeFlags & 8772) && null !== f ? (f.return = e, V = f) : kk(a, b, c);
        }
      }
      function kk(a) {
        for (; null !== V; ) {
          var b = V;
          if (0 !== (b.flags & 8772)) {
            var c = b.alternate;
            try {
              if (0 !== (b.flags & 8772)) switch (b.tag) {
                case 0:
                case 11:
                case 15:
                  U || Qj(5, b);
                  break;
                case 1:
                  var d = b.stateNode;
                  if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
                  else {
                    var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
                    d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
                  }
                  var f = b.updateQueue;
                  null !== f && sh(b, f, d);
                  break;
                case 3:
                  var g = b.updateQueue;
                  if (null !== g) {
                    c = null;
                    if (null !== b.child) switch (b.child.tag) {
                      case 5:
                        c = b.child.stateNode;
                        break;
                      case 1:
                        c = b.child.stateNode;
                    }
                    sh(b, g, c);
                  }
                  break;
                case 5:
                  var h15 = b.stateNode;
                  if (null === c && b.flags & 4) {
                    c = h15;
                    var k = b.memoizedProps;
                    switch (b.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        k.autoFocus && c.focus();
                        break;
                      case "img":
                        k.src && (c.src = k.src);
                    }
                  }
                  break;
                case 6:
                  break;
                case 4:
                  break;
                case 12:
                  break;
                case 13:
                  if (null === b.memoizedState) {
                    var l = b.alternate;
                    if (null !== l) {
                      var m = l.memoizedState;
                      if (null !== m) {
                        var q = m.dehydrated;
                        null !== q && bd(q);
                      }
                    }
                  }
                  break;
                case 19:
                case 17:
                case 21:
                case 22:
                case 23:
                case 25:
                  break;
                default:
                  throw Error(p(163));
              }
              U || b.flags & 512 && Rj(b);
            } catch (r) {
              W(b, b.return, r);
            }
          }
          if (b === a) {
            V = null;
            break;
          }
          c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function gk(a) {
        for (; null !== V; ) {
          var b = V;
          if (b === a) {
            V = null;
            break;
          }
          var c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function jk(a) {
        for (; null !== V; ) {
          var b = V;
          try {
            switch (b.tag) {
              case 0:
              case 11:
              case 15:
                var c = b.return;
                try {
                  Qj(4, b);
                } catch (k) {
                  W(b, c, k);
                }
                break;
              case 1:
                var d = b.stateNode;
                if ("function" === typeof d.componentDidMount) {
                  var e = b.return;
                  try {
                    d.componentDidMount();
                  } catch (k) {
                    W(b, e, k);
                  }
                }
                var f = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W(b, f, k);
                }
                break;
              case 5:
                var g = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W(b, g, k);
                }
            }
          } catch (k) {
            W(b, b.return, k);
          }
          if (b === a) {
            V = null;
            break;
          }
          var h15 = b.sibling;
          if (null !== h15) {
            h15.return = b.return;
            V = h15;
            break;
          }
          V = b.return;
        }
      }
      var lk = Math.ceil;
      var mk = ua.ReactCurrentDispatcher;
      var nk = ua.ReactCurrentOwner;
      var ok = ua.ReactCurrentBatchConfig;
      var K = 0;
      var Q = null;
      var Y = null;
      var Z = 0;
      var fj = 0;
      var ej = Uf(0);
      var T = 0;
      var pk = null;
      var rh = 0;
      var qk = 0;
      var rk = 0;
      var sk = null;
      var tk = null;
      var fk = 0;
      var Gj = Infinity;
      var uk = null;
      var Oi = false;
      var Pi = null;
      var Ri = null;
      var vk = false;
      var wk = null;
      var xk = 0;
      var yk = 0;
      var zk = null;
      var Ak = -1;
      var Bk = 0;
      function R() {
        return 0 !== (K & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
      }
      function yi(a) {
        if (0 === (a.mode & 1)) return 1;
        if (0 !== (K & 2) && 0 !== Z) return Z & -Z;
        if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
        a = C;
        if (0 !== a) return a;
        a = window.event;
        a = void 0 === a ? 16 : jd(a.type);
        return a;
      }
      function gi(a, b, c, d) {
        if (50 < yk) throw yk = 0, zk = null, Error(p(185));
        Ac(a, c, d);
        if (0 === (K & 2) || a !== Q) a === Q && (0 === (K & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
      }
      function Dk(a, b) {
        var c = a.callbackNode;
        wc(a, b);
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
        else if (b = d & -d, a.callbackPriority !== b) {
          null != c && bc(c);
          if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
            0 === (K & 6) && jg();
          }), c = null;
          else {
            switch (Dc(d)) {
              case 1:
                c = fc;
                break;
              case 4:
                c = gc;
                break;
              case 16:
                c = hc;
                break;
              case 536870912:
                c = jc;
                break;
              default:
                c = hc;
            }
            c = Fk(c, Gk.bind(null, a));
          }
          a.callbackPriority = b;
          a.callbackNode = c;
        }
      }
      function Gk(a, b) {
        Ak = -1;
        Bk = 0;
        if (0 !== (K & 6)) throw Error(p(327));
        var c = a.callbackNode;
        if (Hk() && a.callbackNode !== c) return null;
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) return null;
        if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
        else {
          b = d;
          var e = K;
          K |= 2;
          var f = Jk();
          if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
          do
            try {
              Lk();
              break;
            } catch (h15) {
              Mk(a, h15);
            }
          while (1);
          $g();
          mk.current = f;
          K = e;
          null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
        }
        if (0 !== b) {
          2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
          if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
          if (6 === b) Ck(a, d);
          else {
            e = a.current.alternate;
            if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f = xc(a), 0 !== f && (d = f, b = Nk(a, f))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
            a.finishedWork = e;
            a.finishedLanes = d;
            switch (b) {
              case 0:
              case 1:
                throw Error(p(345));
              case 2:
                Pk(a, tk, uk);
                break;
              case 3:
                Ck(a, d);
                if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
                  if (0 !== uc(a, 0)) break;
                  e = a.suspendedLanes;
                  if ((e & d) !== d) {
                    R();
                    a.pingedLanes |= a.suspendedLanes & e;
                    break;
                  }
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 4:
                Ck(a, d);
                if ((d & 4194240) === d) break;
                b = a.eventTimes;
                for (e = -1; 0 < d; ) {
                  var g = 31 - oc(d);
                  f = 1 << g;
                  g = b[g];
                  g > e && (e = g);
                  d &= ~f;
                }
                d = e;
                d = B() - d;
                d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
                if (10 < d) {
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 5:
                Pk(a, tk, uk);
                break;
              default:
                throw Error(p(329));
            }
          }
        }
        Dk(a, B());
        return a.callbackNode === c ? Gk.bind(null, a) : null;
      }
      function Nk(a, b) {
        var c = sk;
        a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
        a = Ik(a, b);
        2 !== a && (b = tk, tk = c, null !== b && Fj(b));
        return a;
      }
      function Fj(a) {
        null === tk ? tk = a : tk.push.apply(tk, a);
      }
      function Ok(a) {
        for (var b = a; ; ) {
          if (b.flags & 16384) {
            var c = b.updateQueue;
            if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
              var e = c[d], f = e.getSnapshot;
              e = e.value;
              try {
                if (!He(f(), e)) return false;
              } catch (g) {
                return false;
              }
            }
          }
          c = b.child;
          if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
          else {
            if (b === a) break;
            for (; null === b.sibling; ) {
              if (null === b.return || b.return === a) return true;
              b = b.return;
            }
            b.sibling.return = b.return;
            b = b.sibling;
          }
        }
        return true;
      }
      function Ck(a, b) {
        b &= ~rk;
        b &= ~qk;
        a.suspendedLanes |= b;
        a.pingedLanes &= ~b;
        for (a = a.expirationTimes; 0 < b; ) {
          var c = 31 - oc(b), d = 1 << c;
          a[c] = -1;
          b &= ~d;
        }
      }
      function Ek(a) {
        if (0 !== (K & 6)) throw Error(p(327));
        Hk();
        var b = uc(a, 0);
        if (0 === (b & 1)) return Dk(a, B()), null;
        var c = Ik(a, b);
        if (0 !== a.tag && 2 === c) {
          var d = xc(a);
          0 !== d && (b = d, c = Nk(a, d));
        }
        if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
        if (6 === c) throw Error(p(345));
        a.finishedWork = a.current.alternate;
        a.finishedLanes = b;
        Pk(a, tk, uk);
        Dk(a, B());
        return null;
      }
      function Qk(a, b) {
        var c = K;
        K |= 1;
        try {
          return a(b);
        } finally {
          K = c, 0 === K && (Gj = B() + 500, fg && jg());
        }
      }
      function Rk(a) {
        null !== wk && 0 === wk.tag && 0 === (K & 6) && Hk();
        var b = K;
        K |= 1;
        var c = ok.transition, d = C;
        try {
          if (ok.transition = null, C = 1, a) return a();
        } finally {
          C = d, ok.transition = c, K = b, 0 === (K & 6) && jg();
        }
      }
      function Hj() {
        fj = ej.current;
        E(ej);
      }
      function Kk(a, b) {
        a.finishedWork = null;
        a.finishedLanes = 0;
        var c = a.timeoutHandle;
        -1 !== c && (a.timeoutHandle = -1, Gf(c));
        if (null !== Y) for (c = Y.return; null !== c; ) {
          var d = c;
          wg(d);
          switch (d.tag) {
            case 1:
              d = d.type.childContextTypes;
              null !== d && void 0 !== d && $f();
              break;
            case 3:
              zh();
              E(Wf);
              E(H);
              Eh();
              break;
            case 5:
              Bh(d);
              break;
            case 4:
              zh();
              break;
            case 13:
              E(L);
              break;
            case 19:
              E(L);
              break;
            case 10:
              ah(d.type._context);
              break;
            case 22:
            case 23:
              Hj();
          }
          c = c.return;
        }
        Q = a;
        Y = a = Pg(a.current, null);
        Z = fj = b;
        T = 0;
        pk = null;
        rk = qk = rh = 0;
        tk = sk = null;
        if (null !== fh) {
          for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
            c.interleaved = null;
            var e = d.next, f = c.pending;
            if (null !== f) {
              var g = f.next;
              f.next = e;
              d.next = g;
            }
            c.pending = d;
          }
          fh = null;
        }
        return a;
      }
      function Mk(a, b) {
        do {
          var c = Y;
          try {
            $g();
            Fh.current = Rh;
            if (Ih) {
              for (var d = M.memoizedState; null !== d; ) {
                var e = d.queue;
                null !== e && (e.pending = null);
                d = d.next;
              }
              Ih = false;
            }
            Hh = 0;
            O = N = M = null;
            Jh = false;
            Kh = 0;
            nk.current = null;
            if (null === c || null === c.return) {
              T = 1;
              pk = b;
              Y = null;
              break;
            }
            a: {
              var f = a, g = c.return, h15 = c, k = b;
              b = Z;
              h15.flags |= 32768;
              if (null !== k && "object" === typeof k && "function" === typeof k.then) {
                var l = k, m = h15, q = m.tag;
                if (0 === (m.mode & 1) && (0 === q || 11 === q || 15 === q)) {
                  var r = m.alternate;
                  r ? (m.updateQueue = r.updateQueue, m.memoizedState = r.memoizedState, m.lanes = r.lanes) : (m.updateQueue = null, m.memoizedState = null);
                }
                var y = Ui(g);
                if (null !== y) {
                  y.flags &= -257;
                  Vi(y, g, h15, f, b);
                  y.mode & 1 && Si(f, l, b);
                  b = y;
                  k = l;
                  var n = b.updateQueue;
                  if (null === n) {
                    var t = /* @__PURE__ */ new Set();
                    t.add(k);
                    b.updateQueue = t;
                  } else n.add(k);
                  break a;
                } else {
                  if (0 === (b & 1)) {
                    Si(f, l, b);
                    tj();
                    break a;
                  }
                  k = Error(p(426));
                }
              } else if (I && h15.mode & 1) {
                var J = Ui(g);
                if (null !== J) {
                  0 === (J.flags & 65536) && (J.flags |= 256);
                  Vi(J, g, h15, f, b);
                  Jg(Ji(k, h15));
                  break a;
                }
              }
              f = k = Ji(k, h15);
              4 !== T && (T = 2);
              null === sk ? sk = [f] : sk.push(f);
              f = g;
              do {
                switch (f.tag) {
                  case 3:
                    f.flags |= 65536;
                    b &= -b;
                    f.lanes |= b;
                    var x = Ni(f, k, b);
                    ph(f, x);
                    break a;
                  case 1:
                    h15 = k;
                    var w = f.type, u = f.stateNode;
                    if (0 === (f.flags & 128) && ("function" === typeof w.getDerivedStateFromError || null !== u && "function" === typeof u.componentDidCatch && (null === Ri || !Ri.has(u)))) {
                      f.flags |= 65536;
                      b &= -b;
                      f.lanes |= b;
                      var F = Qi(f, h15, b);
                      ph(f, F);
                      break a;
                    }
                }
                f = f.return;
              } while (null !== f);
            }
            Sk(c);
          } catch (na) {
            b = na;
            Y === c && null !== c && (Y = c = c.return);
            continue;
          }
          break;
        } while (1);
      }
      function Jk() {
        var a = mk.current;
        mk.current = Rh;
        return null === a ? Rh : a;
      }
      function tj() {
        if (0 === T || 3 === T || 2 === T) T = 4;
        null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
      }
      function Ik(a, b) {
        var c = K;
        K |= 2;
        var d = Jk();
        if (Q !== a || Z !== b) uk = null, Kk(a, b);
        do
          try {
            Tk();
            break;
          } catch (e) {
            Mk(a, e);
          }
        while (1);
        $g();
        K = c;
        mk.current = d;
        if (null !== Y) throw Error(p(261));
        Q = null;
        Z = 0;
        return T;
      }
      function Tk() {
        for (; null !== Y; ) Uk(Y);
      }
      function Lk() {
        for (; null !== Y && !cc(); ) Uk(Y);
      }
      function Uk(a) {
        var b = Vk(a.alternate, a, fj);
        a.memoizedProps = a.pendingProps;
        null === b ? Sk(a) : Y = b;
        nk.current = null;
      }
      function Sk(a) {
        var b = a;
        do {
          var c = b.alternate;
          a = b.return;
          if (0 === (b.flags & 32768)) {
            if (c = Ej(c, b, fj), null !== c) {
              Y = c;
              return;
            }
          } else {
            c = Ij(c, b);
            if (null !== c) {
              c.flags &= 32767;
              Y = c;
              return;
            }
            if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
            else {
              T = 6;
              Y = null;
              return;
            }
          }
          b = b.sibling;
          if (null !== b) {
            Y = b;
            return;
          }
          Y = b = a;
        } while (null !== b);
        0 === T && (T = 5);
      }
      function Pk(a, b, c) {
        var d = C, e = ok.transition;
        try {
          ok.transition = null, C = 1, Wk(a, b, c, d);
        } finally {
          ok.transition = e, C = d;
        }
        return null;
      }
      function Wk(a, b, c, d) {
        do
          Hk();
        while (null !== wk);
        if (0 !== (K & 6)) throw Error(p(327));
        c = a.finishedWork;
        var e = a.finishedLanes;
        if (null === c) return null;
        a.finishedWork = null;
        a.finishedLanes = 0;
        if (c === a.current) throw Error(p(177));
        a.callbackNode = null;
        a.callbackPriority = 0;
        var f = c.lanes | c.childLanes;
        Bc(a, f);
        a === Q && (Y = Q = null, Z = 0);
        0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
          Hk();
          return null;
        }));
        f = 0 !== (c.flags & 15990);
        if (0 !== (c.subtreeFlags & 15990) || f) {
          f = ok.transition;
          ok.transition = null;
          var g = C;
          C = 1;
          var h15 = K;
          K |= 4;
          nk.current = null;
          Oj(a, c);
          dk(c, a);
          Oe(Df);
          dd = !!Cf;
          Df = Cf = null;
          a.current = c;
          hk(c, a, e);
          dc();
          K = h15;
          C = g;
          ok.transition = f;
        } else a.current = c;
        vk && (vk = false, wk = a, xk = e);
        f = a.pendingLanes;
        0 === f && (Ri = null);
        mc(c.stateNode, d);
        Dk(a, B());
        if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
        if (Oi) throw Oi = false, a = Pi, Pi = null, a;
        0 !== (xk & 1) && 0 !== a.tag && Hk();
        f = a.pendingLanes;
        0 !== (f & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
        jg();
        return null;
      }
      function Hk() {
        if (null !== wk) {
          var a = Dc(xk), b = ok.transition, c = C;
          try {
            ok.transition = null;
            C = 16 > a ? 16 : a;
            if (null === wk) var d = false;
            else {
              a = wk;
              wk = null;
              xk = 0;
              if (0 !== (K & 6)) throw Error(p(331));
              var e = K;
              K |= 4;
              for (V = a.current; null !== V; ) {
                var f = V, g = f.child;
                if (0 !== (V.flags & 16)) {
                  var h15 = f.deletions;
                  if (null !== h15) {
                    for (var k = 0; k < h15.length; k++) {
                      var l = h15[k];
                      for (V = l; null !== V; ) {
                        var m = V;
                        switch (m.tag) {
                          case 0:
                          case 11:
                          case 15:
                            Pj(8, m, f);
                        }
                        var q = m.child;
                        if (null !== q) q.return = m, V = q;
                        else for (; null !== V; ) {
                          m = V;
                          var r = m.sibling, y = m.return;
                          Sj(m);
                          if (m === l) {
                            V = null;
                            break;
                          }
                          if (null !== r) {
                            r.return = y;
                            V = r;
                            break;
                          }
                          V = y;
                        }
                      }
                    }
                    var n = f.alternate;
                    if (null !== n) {
                      var t = n.child;
                      if (null !== t) {
                        n.child = null;
                        do {
                          var J = t.sibling;
                          t.sibling = null;
                          t = J;
                        } while (null !== t);
                      }
                    }
                    V = f;
                  }
                }
                if (0 !== (f.subtreeFlags & 2064) && null !== g) g.return = f, V = g;
                else b: for (; null !== V; ) {
                  f = V;
                  if (0 !== (f.flags & 2048)) switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(9, f, f.return);
                  }
                  var x = f.sibling;
                  if (null !== x) {
                    x.return = f.return;
                    V = x;
                    break b;
                  }
                  V = f.return;
                }
              }
              var w = a.current;
              for (V = w; null !== V; ) {
                g = V;
                var u = g.child;
                if (0 !== (g.subtreeFlags & 2064) && null !== u) u.return = g, V = u;
                else b: for (g = w; null !== V; ) {
                  h15 = V;
                  if (0 !== (h15.flags & 2048)) try {
                    switch (h15.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qj(9, h15);
                    }
                  } catch (na) {
                    W(h15, h15.return, na);
                  }
                  if (h15 === g) {
                    V = null;
                    break b;
                  }
                  var F = h15.sibling;
                  if (null !== F) {
                    F.return = h15.return;
                    V = F;
                    break b;
                  }
                  V = h15.return;
                }
              }
              K = e;
              jg();
              if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
                lc.onPostCommitFiberRoot(kc, a);
              } catch (na) {
              }
              d = true;
            }
            return d;
          } finally {
            C = c, ok.transition = b;
          }
        }
        return false;
      }
      function Xk(a, b, c) {
        b = Ji(c, b);
        b = Ni(a, b, 1);
        a = nh(a, b, 1);
        b = R();
        null !== a && (Ac(a, 1, b), Dk(a, b));
      }
      function W(a, b, c) {
        if (3 === a.tag) Xk(a, a, c);
        else for (; null !== b; ) {
          if (3 === b.tag) {
            Xk(b, a, c);
            break;
          } else if (1 === b.tag) {
            var d = b.stateNode;
            if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
              a = Ji(c, a);
              a = Qi(b, a, 1);
              b = nh(b, a, 1);
              a = R();
              null !== b && (Ac(b, 1, a), Dk(b, a));
              break;
            }
          }
          b = b.return;
        }
      }
      function Ti(a, b, c) {
        var d = a.pingCache;
        null !== d && d.delete(b);
        b = R();
        a.pingedLanes |= a.suspendedLanes & c;
        Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
        Dk(a, b);
      }
      function Yk(a, b) {
        0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
        var c = R();
        a = ih(a, b);
        null !== a && (Ac(a, b, c), Dk(a, c));
      }
      function uj(a) {
        var b = a.memoizedState, c = 0;
        null !== b && (c = b.retryLane);
        Yk(a, c);
      }
      function bk(a, b) {
        var c = 0;
        switch (a.tag) {
          case 13:
            var d = a.stateNode;
            var e = a.memoizedState;
            null !== e && (c = e.retryLane);
            break;
          case 19:
            d = a.stateNode;
            break;
          default:
            throw Error(p(314));
        }
        null !== d && d.delete(b);
        Yk(a, c);
      }
      var Vk;
      Vk = function(a, b, c) {
        if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
        else {
          if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
          dh = 0 !== (a.flags & 131072) ? true : false;
        }
        else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
        b.lanes = 0;
        switch (b.tag) {
          case 2:
            var d = b.type;
            ij(a, b);
            a = b.pendingProps;
            var e = Yf(b, H.current);
            ch(b, c);
            e = Nh(null, b, d, a, e, c);
            var f = Sh();
            b.flags |= 1;
            "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f = true, cg(b)) : f = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f, c)) : (b.tag = 0, I && f && vg(b), Xi(null, b, e, c), b = b.child);
            return b;
          case 16:
            d = b.elementType;
            a: {
              ij(a, b);
              a = b.pendingProps;
              e = d._init;
              d = e(d._payload);
              b.type = d;
              e = b.tag = Zk(d);
              a = Ci(d, a);
              switch (e) {
                case 0:
                  b = cj(null, b, d, a, c);
                  break a;
                case 1:
                  b = hj(null, b, d, a, c);
                  break a;
                case 11:
                  b = Yi(null, b, d, a, c);
                  break a;
                case 14:
                  b = $i(null, b, d, Ci(d.type, a), c);
                  break a;
              }
              throw Error(p(
                306,
                d,
                ""
              ));
            }
            return b;
          case 0:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
          case 1:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
          case 3:
            a: {
              kj(b);
              if (null === a) throw Error(p(387));
              d = b.pendingProps;
              f = b.memoizedState;
              e = f.element;
              lh(a, b);
              qh(b, d, null, c);
              var g = b.memoizedState;
              d = g.element;
              if (f.isDehydrated) if (f = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f, b.memoizedState = f, b.flags & 256) {
                e = Ji(Error(p(423)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else if (d !== e) {
                e = Ji(Error(p(424)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
              else {
                Ig();
                if (d === e) {
                  b = Zi(a, b, c);
                  break a;
                }
                Xi(a, b, d, c);
              }
              b = b.child;
            }
            return b;
          case 5:
            return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f && Ef(d, f) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
          case 6:
            return null === a && Eg(b), null;
          case 13:
            return oj(a, b, c);
          case 4:
            return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
          case 11:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
          case 7:
            return Xi(a, b, b.pendingProps, c), b.child;
          case 8:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 12:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 10:
            a: {
              d = b.type._context;
              e = b.pendingProps;
              f = b.memoizedProps;
              g = e.value;
              G(Wg, d._currentValue);
              d._currentValue = g;
              if (null !== f) if (He(f.value, g)) {
                if (f.children === e.children && !Wf.current) {
                  b = Zi(a, b, c);
                  break a;
                }
              } else for (f = b.child, null !== f && (f.return = b); null !== f; ) {
                var h15 = f.dependencies;
                if (null !== h15) {
                  g = f.child;
                  for (var k = h15.firstContext; null !== k; ) {
                    if (k.context === d) {
                      if (1 === f.tag) {
                        k = mh(-1, c & -c);
                        k.tag = 2;
                        var l = f.updateQueue;
                        if (null !== l) {
                          l = l.shared;
                          var m = l.pending;
                          null === m ? k.next = k : (k.next = m.next, m.next = k);
                          l.pending = k;
                        }
                      }
                      f.lanes |= c;
                      k = f.alternate;
                      null !== k && (k.lanes |= c);
                      bh(
                        f.return,
                        c,
                        b
                      );
                      h15.lanes |= c;
                      break;
                    }
                    k = k.next;
                  }
                } else if (10 === f.tag) g = f.type === b.type ? null : f.child;
                else if (18 === f.tag) {
                  g = f.return;
                  if (null === g) throw Error(p(341));
                  g.lanes |= c;
                  h15 = g.alternate;
                  null !== h15 && (h15.lanes |= c);
                  bh(g, c, b);
                  g = f.sibling;
                } else g = f.child;
                if (null !== g) g.return = f;
                else for (g = f; null !== g; ) {
                  if (g === b) {
                    g = null;
                    break;
                  }
                  f = g.sibling;
                  if (null !== f) {
                    f.return = g.return;
                    g = f;
                    break;
                  }
                  g = g.return;
                }
                f = g;
              }
              Xi(a, b, e.children, c);
              b = b.child;
            }
            return b;
          case 9:
            return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
          case 14:
            return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
          case 15:
            return bj(a, b, b.type, b.pendingProps, c);
          case 17:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
          case 19:
            return xj(a, b, c);
          case 22:
            return dj(a, b, c);
        }
        throw Error(p(156, b.tag));
      };
      function Fk(a, b) {
        return ac(a, b);
      }
      function $k(a, b, c, d) {
        this.tag = a;
        this.key = c;
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
        this.index = 0;
        this.ref = null;
        this.pendingProps = b;
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
        this.mode = d;
        this.subtreeFlags = this.flags = 0;
        this.deletions = null;
        this.childLanes = this.lanes = 0;
        this.alternate = null;
      }
      function Bg(a, b, c, d) {
        return new $k(a, b, c, d);
      }
      function aj(a) {
        a = a.prototype;
        return !(!a || !a.isReactComponent);
      }
      function Zk(a) {
        if ("function" === typeof a) return aj(a) ? 1 : 0;
        if (void 0 !== a && null !== a) {
          a = a.$$typeof;
          if (a === Da) return 11;
          if (a === Ga) return 14;
        }
        return 2;
      }
      function Pg(a, b) {
        var c = a.alternate;
        null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
        c.flags = a.flags & 14680064;
        c.childLanes = a.childLanes;
        c.lanes = a.lanes;
        c.child = a.child;
        c.memoizedProps = a.memoizedProps;
        c.memoizedState = a.memoizedState;
        c.updateQueue = a.updateQueue;
        b = a.dependencies;
        c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
        c.sibling = a.sibling;
        c.index = a.index;
        c.ref = a.ref;
        return c;
      }
      function Rg(a, b, c, d, e, f) {
        var g = 2;
        d = a;
        if ("function" === typeof a) aj(a) && (g = 1);
        else if ("string" === typeof a) g = 5;
        else a: switch (a) {
          case ya:
            return Tg(c.children, e, f, b);
          case za:
            g = 8;
            e |= 8;
            break;
          case Aa:
            return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f, a;
          case Ea:
            return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f, a;
          case Fa:
            return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f, a;
          case Ia:
            return pj(c, e, f, b);
          default:
            if ("object" === typeof a && null !== a) switch (a.$$typeof) {
              case Ba:
                g = 10;
                break a;
              case Ca:
                g = 9;
                break a;
              case Da:
                g = 11;
                break a;
              case Ga:
                g = 14;
                break a;
              case Ha:
                g = 16;
                d = null;
                break a;
            }
            throw Error(p(130, null == a ? a : typeof a, ""));
        }
        b = Bg(g, c, b, e);
        b.elementType = a;
        b.type = d;
        b.lanes = f;
        return b;
      }
      function Tg(a, b, c, d) {
        a = Bg(7, a, d, b);
        a.lanes = c;
        return a;
      }
      function pj(a, b, c, d) {
        a = Bg(22, a, d, b);
        a.elementType = Ia;
        a.lanes = c;
        a.stateNode = { isHidden: false };
        return a;
      }
      function Qg(a, b, c) {
        a = Bg(6, a, null, b);
        a.lanes = c;
        return a;
      }
      function Sg(a, b, c) {
        b = Bg(4, null !== a.children ? a.children : [], a.key, b);
        b.lanes = c;
        b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
        return b;
      }
      function al(a, b, c, d, e) {
        this.tag = b;
        this.containerInfo = a;
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
        this.timeoutHandle = -1;
        this.callbackNode = this.pendingContext = this.context = null;
        this.callbackPriority = 0;
        this.eventTimes = zc(0);
        this.expirationTimes = zc(-1);
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
        this.entanglements = zc(0);
        this.identifierPrefix = d;
        this.onRecoverableError = e;
        this.mutableSourceEagerHydrationData = null;
      }
      function bl(a, b, c, d, e, f, g, h15, k) {
        a = new al(a, b, c, h15, k);
        1 === b ? (b = 1, true === f && (b |= 8)) : b = 0;
        f = Bg(3, null, null, b);
        a.current = f;
        f.stateNode = a;
        f.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
        kh(f);
        return a;
      }
      function cl(a, b, c) {
        var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
        return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
      }
      function dl(a) {
        if (!a) return Vf;
        a = a._reactInternals;
        a: {
          if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
          var b = a;
          do {
            switch (b.tag) {
              case 3:
                b = b.stateNode.context;
                break a;
              case 1:
                if (Zf(b.type)) {
                  b = b.stateNode.__reactInternalMemoizedMergedChildContext;
                  break a;
                }
            }
            b = b.return;
          } while (null !== b);
          throw Error(p(171));
        }
        if (1 === a.tag) {
          var c = a.type;
          if (Zf(c)) return bg(a, c, b);
        }
        return b;
      }
      function el(a, b, c, d, e, f, g, h15, k) {
        a = bl(c, d, true, a, e, f, g, h15, k);
        a.context = dl(null);
        c = a.current;
        d = R();
        e = yi(c);
        f = mh(d, e);
        f.callback = void 0 !== b && null !== b ? b : null;
        nh(c, f, e);
        a.current.lanes = e;
        Ac(a, e, d);
        Dk(a, d);
        return a;
      }
      function fl(a, b, c, d) {
        var e = b.current, f = R(), g = yi(e);
        c = dl(c);
        null === b.context ? b.context = c : b.pendingContext = c;
        b = mh(f, g);
        b.payload = { element: a };
        d = void 0 === d ? null : d;
        null !== d && (b.callback = d);
        a = nh(e, b, g);
        null !== a && (gi(a, e, g, f), oh(a, e, g));
        return g;
      }
      function gl(a) {
        a = a.current;
        if (!a.child) return null;
        switch (a.child.tag) {
          case 5:
            return a.child.stateNode;
          default:
            return a.child.stateNode;
        }
      }
      function hl(a, b) {
        a = a.memoizedState;
        if (null !== a && null !== a.dehydrated) {
          var c = a.retryLane;
          a.retryLane = 0 !== c && c < b ? c : b;
        }
      }
      function il(a, b) {
        hl(a, b);
        (a = a.alternate) && hl(a, b);
      }
      function jl() {
        return null;
      }
      var kl = "function" === typeof reportError ? reportError : function(a) {
        console.error(a);
      };
      function ll(a) {
        this._internalRoot = a;
      }
      ml.prototype.render = ll.prototype.render = function(a) {
        var b = this._internalRoot;
        if (null === b) throw Error(p(409));
        fl(a, b, null, null);
      };
      ml.prototype.unmount = ll.prototype.unmount = function() {
        var a = this._internalRoot;
        if (null !== a) {
          this._internalRoot = null;
          var b = a.containerInfo;
          Rk(function() {
            fl(null, a, null, null);
          });
          b[uf] = null;
        }
      };
      function ml(a) {
        this._internalRoot = a;
      }
      ml.prototype.unstable_scheduleHydration = function(a) {
        if (a) {
          var b = Hc();
          a = { blockedOn: null, target: a, priority: b };
          for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
          Qc.splice(c, 0, a);
          0 === c && Vc(a);
        }
      };
      function nl(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
      }
      function ol(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
      }
      function pl() {
      }
      function ql(a, b, c, d, e) {
        if (e) {
          if ("function" === typeof d) {
            var f = d;
            d = function() {
              var a2 = gl(g);
              f.call(a2);
            };
          }
          var g = el(b, d, a, 0, null, false, false, "", pl);
          a._reactRootContainer = g;
          a[uf] = g.current;
          sf(8 === a.nodeType ? a.parentNode : a);
          Rk();
          return g;
        }
        for (; e = a.lastChild; ) a.removeChild(e);
        if ("function" === typeof d) {
          var h15 = d;
          d = function() {
            var a2 = gl(k);
            h15.call(a2);
          };
        }
        var k = bl(a, 0, false, null, null, false, false, "", pl);
        a._reactRootContainer = k;
        a[uf] = k.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        Rk(function() {
          fl(b, k, c, d);
        });
        return k;
      }
      function rl(a, b, c, d, e) {
        var f = c._reactRootContainer;
        if (f) {
          var g = f;
          if ("function" === typeof e) {
            var h15 = e;
            e = function() {
              var a2 = gl(g);
              h15.call(a2);
            };
          }
          fl(b, g, a, e);
        } else g = ql(c, b, a, e, d);
        return gl(g);
      }
      Ec = function(a) {
        switch (a.tag) {
          case 3:
            var b = a.stateNode;
            if (b.current.memoizedState.isDehydrated) {
              var c = tc(b.pendingLanes);
              0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K & 6) && (Gj = B() + 500, jg()));
            }
            break;
          case 13:
            Rk(function() {
              var b2 = ih(a, 1);
              if (null !== b2) {
                var c2 = R();
                gi(b2, a, 1, c2);
              }
            }), il(a, 1);
        }
      };
      Fc = function(a) {
        if (13 === a.tag) {
          var b = ih(a, 134217728);
          if (null !== b) {
            var c = R();
            gi(b, a, 134217728, c);
          }
          il(a, 134217728);
        }
      };
      Gc = function(a) {
        if (13 === a.tag) {
          var b = yi(a), c = ih(a, b);
          if (null !== c) {
            var d = R();
            gi(c, a, b, d);
          }
          il(a, b);
        }
      };
      Hc = function() {
        return C;
      };
      Ic = function(a, b) {
        var c = C;
        try {
          return C = a, b();
        } finally {
          C = c;
        }
      };
      yb = function(a, b, c) {
        switch (b) {
          case "input":
            bb(a, c);
            b = c.name;
            if ("radio" === c.type && null != b) {
              for (c = a; c.parentNode; ) c = c.parentNode;
              c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
              for (b = 0; b < c.length; b++) {
                var d = c[b];
                if (d !== a && d.form === a.form) {
                  var e = Db(d);
                  if (!e) throw Error(p(90));
                  Wa(d);
                  bb(d, e);
                }
              }
            }
            break;
          case "textarea":
            ib(a, c);
            break;
          case "select":
            b = c.value, null != b && fb(a, !!c.multiple, b, false);
        }
      };
      Gb = Qk;
      Hb = Rk;
      var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] };
      var tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
      var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
        a = Zb(a);
        return null === a ? null : a.stateNode;
      }, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
      if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vl.isDisabled && vl.supportsFiber) try {
          kc = vl.inject(ul), lc = vl;
        } catch (a) {
        }
      }
      var vl;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
      exports.createPortal = function(a, b) {
        var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!nl(b)) throw Error(p(200));
        return cl(a, b, null, c);
      };
      exports.createRoot = function(a, b) {
        if (!nl(a)) throw Error(p(299));
        var c = false, d = "", e = kl;
        null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
        b = bl(a, 1, false, null, null, c, false, d, e);
        a[uf] = b.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        return new ll(b);
      };
      exports.findDOMNode = function(a) {
        if (null == a) return null;
        if (1 === a.nodeType) return a;
        var b = a._reactInternals;
        if (void 0 === b) {
          if ("function" === typeof a.render) throw Error(p(188));
          a = Object.keys(a).join(",");
          throw Error(p(268, a));
        }
        a = Zb(b);
        a = null === a ? null : a.stateNode;
        return a;
      };
      exports.flushSync = function(a) {
        return Rk(a);
      };
      exports.hydrate = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, true, c);
      };
      exports.hydrateRoot = function(a, b, c) {
        if (!nl(a)) throw Error(p(405));
        var d = null != c && c.hydratedSources || null, e = false, f = "", g = kl;
        null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
        b = el(b, null, a, 1, null != c ? c : null, e, false, f, g);
        a[uf] = b.current;
        sf(a);
        if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
          c,
          e
        );
        return new ml(b);
      };
      exports.render = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, false, c);
      };
      exports.unmountComponentAtNode = function(a) {
        if (!ol(a)) throw Error(p(40));
        return a._reactRootContainer ? (Rk(function() {
          rl(null, null, a, false, function() {
            a._reactRootContainer = null;
            a[uf] = null;
          });
        }), true) : false;
      };
      exports.unstable_batchedUpdates = Qk;
      exports.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
        if (!ol(c)) throw Error(p(200));
        if (null == a || void 0 === a._reactInternals) throw Error(p(38));
        return rl(a, b, c, false, d);
      };
      exports.version = "18.3.1-next-f1338f8080-20240426";
    }
  });

  // node_modules/react-dom/index.js
  var require_react_dom = __commonJS({
    "node_modules/react-dom/index.js"(exports, module) {
      "use strict";
      init_inject_globals();
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // node_modules/react-dom/client.js
  var require_client = __commonJS({
    "node_modules/react-dom/client.js"(exports) {
      "use strict";
      init_inject_globals();
      var m = require_react_dom();
      if (true) {
        exports.createRoot = m.createRoot;
        exports.hydrateRoot = m.hydrateRoot;
      } else {
        i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        exports.createRoot = function(c, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.createRoot(c, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
        exports.hydrateRoot = function(c, h15, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.hydrateRoot(c, h15, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
      }
      var i;
    }
  });

  // src/agy-bridge/primitives-shim.js
  function Button({ children: children2, type = "button", className, ...props }) {
    return (0, import_react.createElement)(
      "button",
      {
        type,
        className: ["dwe-button", className].filter(Boolean).join(" "),
        ...props
      },
      children2
    );
  }
  var import_react, primitives;
  var init_primitives_shim = __esm({
    "src/agy-bridge/primitives-shim.js"() {
      init_inject_globals();
      import_react = __toESM(require_react(), 1);
      primitives = Object.freeze({ Button });
    }
  });

  // src/agy-bridge/inject-globals.js
  var React, ReactDOM, ReactDOMClient, react, primitives2;
  var init_inject_globals = __esm({
    "src/agy-bridge/inject-globals.js"() {
      React = __toESM(require_react(), 1);
      ReactDOM = __toESM(require_react_dom(), 1);
      ReactDOMClient = __toESM(require_client(), 1);
      init_primitives_shim();
      react = React;
      primitives2 = primitives;
    }
  });

  // src/ui/workspace.js
  function getSidecarToken() {
    try {
      const rawSearch = typeof globalThis.__ANTIGRAVITY_SIDECAR_SEARCH__ === "string" && globalThis.__ANTIGRAVITY_SIDECAR_SEARCH__ ? globalThis.__ANTIGRAVITY_SIDECAR_SEARCH__ : globalThis.location?.search || "";
      return globalThis.__AGY_SIDECAR_BOOT__?.token || globalThis.__ANTIGRAVITY_SIDECAR_CONFIG__?.token || new URLSearchParams(rawSearch).get("token") || globalThis.__AGY_SIDECAR_TOKEN__ || "";
    } catch {
      return "";
    }
  }
  function getWinTicket() {
    try {
      return globalThis.__AGY_SIDECAR_BOOT__?.winTicket || new URLSearchParams(globalThis.location?.search || "").get("winTicket") || "";
    } catch {
      return "";
    }
  }
  function resolveSidecarUrl(path) {
    const raw = String(path || "");
    const loc = globalThis.location;
    if (loc && (loc.protocol === "http:" || loc.protocol === "https:" || loc.protocol === "plugin:")) {
      try {
        return new URL(raw, loc.href).href;
      } catch {
      }
    }
    const base = globalThis.__AGY_SIDECAR_BASE__ || globalThis.__AGY_SIDECAR_BOOT__?.baseUrl;
    if (base) {
      try {
        return new URL(raw, base).href;
      } catch {
      }
    }
    return raw;
  }
  function sidecarFetch(url, options = {}) {
    const headers = new Headers(options.headers || {});
    const token = getSidecarToken();
    if (token && !headers.has("x-sidecar-token")) headers.set("x-sidecar-token", token);
    const winTicket = getWinTicket();
    if (winTicket && !headers.has("x-agy-win-ticket")) headers.set("x-agy-win-ticket", winTicket);
    if (globalThis.sidecar && typeof globalThis.sidecar.fetch === "function") {
      return globalThis.sidecar.fetch(url, { ...options, headers });
    }
    return fetch(resolveSidecarUrl(url), { ...options, headers });
  }
  async function request(operation, path, signal, workspace, fields) {
    const options = {
      method: "POST",
      cache: "no-store",
      keepalive: operation === "release-preview",
      headers: {
        "content-type": "application/json",
        "x-agy-workspace-explorer": "1"
      },
      body: JSON.stringify({ operation, path, workspace: workspace ?? void 0, ...fields })
    };
    if (signal) options.signal = signal;
    const response = await sidecarFetch(endpoint, options);
    if (!response.ok) {
      const body = await response.json().catch(() => null);
      const error = new Error(body?.error || "\u672C\u673A\u6587\u4EF6\u670D\u52A1\u4E0D\u53EF\u7528\uFF08" + response.status + "\uFF09");
      error.status = response.status;
      throw error;
    }
    return operation === "bytes" ? new Uint8Array(await response.arrayBuffer()) : response.json();
  }
  var endpoint, fileSelection, disks;
  var init_workspace = __esm({
    "src/ui/workspace.js"() {
      init_inject_globals();
      endpoint = "/api/agy.workspaceExplorer";
      fileSelection = (paths) => paths.length === 1 ? paths[0] : paths;
      disks = {
        list: (path, signal, root) => request("list", path, signal, root),
        locate: (path, signal, root) => request("locate", path, signal, root),
        openBatch: (path, root) => request("open-batch", path, void 0, root),
        openLocal: (path, action, signal, root) => request("open-local", path, signal, root, { action }),
        read: (path, signal, root) => request("text", path, signal, root),
        readTextWindow: (path, signal, root, cursor, line) => request("text-window", path, signal, root, { cursor, line }),
        readBytes: (path, signal, root) => request("bytes", path, signal, root),
        documentPreview: (path, signal, root) => request("document-preview", path, signal, root),
        officePreview: (path, signal, root) => request("office-preview", path, signal, root),
        imagePreview: (path, signal, root) => request("image-preview", path, signal, root),
        releasePreview: (ticket) => request("release-preview", ticket).catch(() => {
        }),
        thumbnail: (path, signal, root) => request("thumbnail", path, signal, root),
        playback: (path, signal, root) => request("playback", path, signal, root),
        stage: (paths, cut, root) => request(cut ? "cut" : "copy", fileSelection(paths), void 0, root),
        paste: (path, root) => request("paste", path, void 0, root),
        createFolder: (path, root) => request("create-folder", path, void 0, root),
        rename: (path, name, root) => request("rename", path, void 0, root, { name }),
        recycle: (paths, root) => request("recycle", fileSelection(paths), void 0, root),
        search: (root, query, signal) => request("search", root, void 0, signal, { query })
      };
    }
  });

  // src/ui/navigation.js
  function localPath(value) {
    if (typeof value !== "string" || value.includes("\0")) return null;
    if (value.startsWith("/")) {
      const parts = [];
      for (const part of value.split("/")) {
        if (part === "..") parts.pop();
        else if (part && part !== ".") parts.push(part);
      }
      return "/" + parts.join("/");
    }
    if (!/^[a-z]:[\\/]/i.test(value)) return null;
    const normalized = value[0].toUpperCase() + value.slice(1).replace(/\//g, "\\");
    return normalized.length > 3 ? normalized.replace(/\\+$/, "") : normalized;
  }
  function pathKey(path) {
    return path?.startsWith("/") ? path : path?.toLowerCase();
  }
  function pathName(path) {
    if (path == null) return;
    if (path.startsWith("/")) return path === "/" ? "/" : path.split("/").at(-1);
    return path.length === 3 ? path.slice(0, 2) : path.split("\\").at(-1);
  }
  var init_navigation = __esm({
    "src/ui/navigation.js"() {
      init_inject_globals();
    }
  });

  // src/agy-bridge/host-adapter.js
  function getBoot() {
    return typeof window !== "undefined" && window[BOOT_KEY] && typeof window[BOOT_KEY] === "object" ? window[BOOT_KEY] : {};
  }
  function getClientId() {
    return clientId;
  }
  function getSessionId() {
    try {
      const conv = globalThis.sidecar?.conversationId;
      if (typeof conv === "string" && conv.trim()) return conv;
      const bootConv = getBoot().conversationId;
      if (typeof bootConv === "string" && bootConv.trim()) return bootConv;
    } catch {
    }
    return "agy-local";
  }
  function pathToFileUri(target) {
    if (!target) return "";
    let value = String(target).replace(/\\/g, "/");
    if (!value.startsWith("/")) value = "/" + value;
    const encoded = value.split("/").map((segment, index) => {
      if (!segment) return "";
      if (index === 1 && /^[A-Za-z]:$/.test(segment)) return segment;
      return encodeURIComponent(segment);
    }).join("/");
    return "file://" + encoded;
  }
  function parseColorLuminance(value) {
    const text = String(value || "").trim().toLowerCase();
    if (!text || text === "transparent" || text === "canvas" || text === "canvastext") return null;
    const rgb = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i.exec(text);
    if (rgb) return (Number(rgb[1]) * 0.2126 + Number(rgb[2]) * 0.7152 + Number(rgb[3]) * 0.0722) / 255;
    const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/.exec(text);
    if (hex) {
      const h15 = hex[1].length === 3 ? hex[1].split("").map((ch) => ch + ch).join("") : hex[1];
      return (parseInt(h15.slice(0, 2), 16) * 0.2126 + parseInt(h15.slice(2, 4), 16) * 0.7152 + parseInt(h15.slice(4, 6), 16) * 0.0722) / 255;
    }
    const oklch = /oklch\(\s*([\d.]+%?)\s+[\d.]+\s+/.exec(text);
    if (oklch) {
      const raw = oklch[1];
      const lightness = raw.endsWith("%") ? Number(raw.slice(0, -1)) / 100 : Number(raw);
      return Number.isFinite(lightness) ? lightness : null;
    }
    return null;
  }
  function applyThemeFromDocument() {
    if (typeof document === "undefined" || !document.body) return;
    const rootStyle = getComputedStyle(document.documentElement);
    const bodyStyle = getComputedStyle(document.body);
    const candidates = [
      rootStyle.getPropertyValue("--background"),
      rootStyle.getPropertyValue("--surface"),
      rootStyle.getPropertyValue("--background-primary"),
      bodyStyle.backgroundColor
    ];
    let luminance = null;
    for (const candidate of candidates) {
      const parsed = parseColorLuminance(candidate);
      if (parsed !== null) {
        luminance = parsed;
        break;
      }
    }
    let dark;
    if (luminance !== null) dark = luminance < 0.5;
    else dark = Boolean(matchMedia?.("(prefers-color-scheme: dark)")?.matches);
    if (dark) document.body.setAttribute("data-ds-dark-theme", "");
    else document.body.removeAttribute("data-ds-dark-theme");
  }
  function applyMotionPreference(enabled) {
    if (typeof document === "undefined") return;
    if (enabled === false) document.documentElement.setAttribute("data-dwe-motion-off", "");
    else document.documentElement.removeAttribute("data-dwe-motion-off");
  }
  function readLocalKv() {
    const result = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || !key.startsWith(KV_PREFIX)) continue;
        const value = localStorage.getItem(key);
        if (typeof value === "string") result[key] = value;
      }
    } catch {
    }
    return result;
  }
  async function flushKvNow(keepalive = false) {
    if (flushPromise) {
      flushQueued = true;
      return flushPromise;
    }
    const payload = { ...kvSnapshot };
    flushPromise = (async () => {
      try {
        const res = await sidecarFetch("/api/agy.workspaceExplorer/state", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ key: "kv", value: payload }),
          keepalive
        });
        if (res.ok) cachedState.kv = payload;
      } catch {
      } finally {
        flushPromise = null;
        if (flushQueued) {
          flushQueued = false;
          scheduleKvFlush();
        }
      }
    })();
    return flushPromise;
  }
  function scheduleKvFlush(delay = 400) {
    if (flushTimer) clearTimeout(flushTimer);
    flushTimer = setTimeout(() => {
      flushTimer = null;
      void flushKvNow();
    }, delay);
  }
  async function bootstrapState() {
    const boot = getBoot();
    if (boot.baseUrl) {
      try {
        globalThis.__AGY_SIDECAR_BASE__ = boot.baseUrl;
      } catch {
      }
    }
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => {
      try {
        controller.abort();
      } catch {
      }
    }, 4e3) : null;
    try {
      const res = await sidecarFetch("/api/agy.workspaceExplorer/state", {
        method: "GET",
        cache: "no-store",
        ...controller ? { signal: controller.signal } : {}
      });
      if (res.ok) {
        const data = await res.json();
        cachedState = data?.state && typeof data.state === "object" && !Array.isArray(data.state) ? data.state : {};
      }
    } catch {
      cachedState = {};
    } finally {
      if (timer) clearTimeout(timer);
    }
    kvSnapshot = cachedState.kv && typeof cachedState.kv === "object" && !Array.isArray(cachedState.kv) ? { ...cachedState.kv } : {};
    if (cachedState.preferences && typeof cachedState.preferences === "object" && !kvSnapshot["dsh-workspace-explorer.preferences"]) {
      kvSnapshot["dsh-workspace-explorer.preferences"] = JSON.stringify(cachedState.preferences);
    }
    if (Array.isArray(cachedState.favorites) && !kvSnapshot["dsh-workspace-explorer.favorites"]) {
      kvSnapshot["dsh-workspace-explorer.favorites"] = JSON.stringify(cachedState.favorites);
    }
    let applied = 0;
    for (const [key, value] of Object.entries(kvSnapshot)) {
      if (!key.startsWith(KV_PREFIX) || value === void 0 || value === null) continue;
      try {
        localStorage.setItem(key, String(value));
        applied += 1;
      } catch {
      }
    }
    if (!cachedState.kv || applied === 0) {
      const current = readLocalKv();
      for (const [key, value] of Object.entries(current)) {
        if (kvSnapshot[key] === void 0) kvSnapshot[key] = value;
      }
      if (Object.keys(kvSnapshot).length) scheduleKvFlush(120);
    }
    return cachedState;
  }
  async function publishPreviewState(payload) {
    const res = await sidecarFetch("/api/agy.workspaceExplorer/sync", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...payload, sourceId: payload?.sourceId || clientId })
    });
    if (!res.ok) throw new Error("\u540C\u6B65\u9884\u89C8\u72B6\u6001\u5931\u8D25\uFF08" + res.status + "\uFF09");
    return res.json();
  }
  async function closePopoutWindow(winId, reason = "docked", extra = {}) {
    const res = await sidecarFetch("/api/agy.workspaceExplorer/window/close", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ winId, reason, ...extra })
    });
    if (!res.ok) return null;
    return res.json().catch(() => null);
  }
  async function listWindows() {
    try {
      const res = await sidecarFetch("/api/agy.workspaceExplorer/window/list", { method: "GET", cache: "no-store" });
      if (!res.ok) return { windows: [], states: [] };
      return await res.json();
    } catch {
      return { windows: [], states: [] };
    }
  }
  function openEventStream({ fileKey = "", role = "main", winId = "", onEvent, onStatus } = {}) {
    const controller = new AbortController();
    let stopped = false;
    let retryTimer = null;
    const stopOnUnload = () => {
      stopped = true;
      if (retryTimer) {
        clearTimeout(retryTimer);
        retryTimer = null;
      }
      try {
        controller.abort();
      } catch {
      }
    };
    if (typeof window !== "undefined") {
      window.addEventListener("pagehide", stopOnUnload);
      window.addEventListener("beforeunload", stopOnUnload);
    }
    async function connect() {
      if (stopped) return;
      const params = new URLSearchParams({ clientId, role });
      if (fileKey) params.set("fileKey", fileKey);
      if (winId) params.set("winId", winId);
      const url = "/api/agy.workspaceExplorer/events?" + params.toString();
      try {
        onStatus?.("connecting");
        const res = await sidecarFetch(url, {
          method: "GET",
          headers: { accept: "text/event-stream" },
          cache: "no-store",
          signal: controller.signal
        });
        if (!res.ok || !res.body) throw new Error("SSE " + res.status);
        onStatus?.("open");
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        while (!stopped) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          let boundary;
          while ((boundary = buffer.indexOf("\n\n")) >= 0) {
            const frame = buffer.slice(0, boundary);
            buffer = buffer.slice(boundary + 2);
            let eventName = "message";
            const dataLines = [];
            for (const line of frame.split(/\r?\n/)) {
              if (line.startsWith("event:")) eventName = line.slice(6).trim();
              else if (line.startsWith("data:")) dataLines.push(line.slice(5).trim());
            }
            if (!dataLines.length) continue;
            let payload;
            try {
              payload = JSON.parse(dataLines.join("\n"));
            } catch {
              continue;
            }
            try {
              onEvent?.(eventName, payload);
            } catch {
            }
          }
        }
      } catch (error) {
        if (!stopped && !controller.signal.aborted) onStatus?.("error", error);
      }
      if (!stopped) {
        retryTimer = setTimeout(() => {
          void connect();
        }, 1500);
      }
    }
    void connect();
    return () => {
      stopped = true;
      if (retryTimer) clearTimeout(retryTimer);
      if (typeof window !== "undefined") {
        window.removeEventListener("pagehide", stopOnUnload);
        window.removeEventListener("beforeunload", stopOnUnload);
      }
      controller.abort();
    };
  }
  var KV_PREFIX, BOOT_KEY, cachedState, kvSnapshot, flushTimer, flushPromise, flushQueued, clientId;
  var init_host_adapter = __esm({
    "src/agy-bridge/host-adapter.js"() {
      init_inject_globals();
      init_workspace();
      init_navigation();
      KV_PREFIX = "dsh-workspace-explorer";
      BOOT_KEY = "__AGY_SIDECAR_BOOT__";
      cachedState = {};
      kvSnapshot = {};
      flushTimer = null;
      flushPromise = null;
      flushQueued = false;
      clientId = "agy-we-" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    }
  });

  // src/vendor/model/common.js
  function toUint8(bytes) {
    if (bytes instanceof Uint8Array) return bytes;
    if (bytes instanceof ArrayBuffer) return new Uint8Array(bytes);
    if (ArrayBuffer.isView(bytes)) return new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    throw new TypeError("\u9700\u8981 Uint8Array \u6216 ArrayBuffer");
  }
  function dataView(bytes) {
    const u8 = toUint8(bytes);
    return new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  }
  function decodeLatin1(bytes, start2 = 0, end = bytes.length) {
    const u8 = toUint8(bytes);
    const s = Math.min(end, u8.length);
    let out = "";
    const CHUNK = 8192;
    for (let i = start2; i < s; i += CHUNK) {
      const sub = u8.subarray(i, Math.min(i + CHUNK, s));
      out += String.fromCharCode.apply(null, sub);
    }
    return out;
  }
  function decodeText(bytes) {
    const u8 = toUint8(bytes);
    if (typeof TextDecoder === "function") {
      return new TextDecoder("utf-8", { fatal: false }).decode(u8);
    }
    return decodeLatin1(u8);
  }
  function boundsOf(positions) {
    const n = positions.length;
    if (n < 3) return { min: [0, 0, 0], max: [0, 0, 0], center: [0, 0, 0], radius: 0 };
    let minX = Infinity, minY = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    for (let i = 0; i < n; i += 3) {
      const x = positions[i], y = positions[i + 1], z = positions[i + 2];
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    }
    const center = [(minX + maxX) / 2, (minY + maxY) / 2, (minZ + maxZ) / 2];
    let r2 = 0;
    for (let i = 0; i < n; i += 3) {
      const dx = positions[i] - center[0];
      const dy = positions[i + 1] - center[1];
      const dz = positions[i + 2] - center[2];
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > r2) r2 = d2;
    }
    return { min: [minX, minY, minZ], max: [maxX, maxY, maxZ], center, radius: Math.sqrt(r2) };
  }
  function faceNormalsOf(positions) {
    const triCount = Math.floor(positions.length / 9);
    const normals = new Float32Array(triCount * 3);
    for (let t = 0; t < triCount; t++) {
      const o = t * 9;
      const ax = positions[o], ay = positions[o + 1], az = positions[o + 2];
      const bx = positions[o + 3], by = positions[o + 4], bz = positions[o + 5];
      const cx2 = positions[o + 6], cy = positions[o + 7], cz = positions[o + 8];
      const e1x = bx - ax, e1y = by - ay, e1z = bz - az;
      const e2x = cx2 - ax, e2y = cy - ay, e2z = cz - az;
      let nx = e1y * e2z - e1z * e2y;
      let ny = e1z * e2x - e1x * e2z;
      let nz = e1x * e2y - e1y * e2x;
      const len = Math.hypot(nx, ny, nz);
      if (len > 1e-12) {
        nx /= len;
        ny /= len;
        nz /= len;
      } else {
        nx = ny = nz = 0;
      }
      normals[t * 3] = nx;
      normals[t * 3 + 1] = ny;
      normals[t * 3 + 2] = nz;
    }
    return normals;
  }
  function finishMesh({ format, variant, positions, normals = null, vertexCount, warnings = [], meta = {} }) {
    const pos = positions instanceof Float32Array ? positions : new Float32Array(positions);
    if (pos.length === 0) throw new Error(`${format.toUpperCase()} \u89E3\u6790\u5931\u8D25\uFF1A\u672A\u89E3\u6790\u5230\u4EFB\u4F55\u9876\u70B9\u6570\u636E`);
    if (pos.length % 9 !== 0) {
      throw new Error(
        `${format.toUpperCase()} \u89E3\u6790\u5931\u8D25\uFF1A\u9876\u70B9\u5206\u91CF\u6570\u91CF ${pos.length} \u4E0D\u662F 9 \u7684\u6574\u6570\u500D\uFF0C\u65E0\u6CD5\u7EC4\u6210\u4E09\u89D2\u5F62`
      );
    }
    for (let i = 0; i < pos.length; i++) {
      if (!Number.isFinite(pos[i])) {
        throw new Error(`${format.toUpperCase()} \u89E3\u6790\u5931\u8D25\uFF1A\u7B2C ${Math.floor(i / 3) + 1} \u4E2A\u9876\u70B9\u5750\u6807\u5305\u542B\u975E\u6709\u9650\u6570\u503C`);
      }
    }
    const triangleCount = pos.length / 9;
    let norm = null;
    if (normals) {
      if (normals.length === triangleCount * 3) {
        norm = normals instanceof Float32Array ? normals : new Float32Array(normals);
      } else if (normals.length === pos.length) {
        norm = new Float32Array(triangleCount * 3);
        for (let t = 0; t < triangleCount; t++) {
          norm[t * 3] = normals[t * 9];
          norm[t * 3 + 1] = normals[t * 9 + 1];
          norm[t * 3 + 2] = normals[t * 9 + 2];
        }
      }
      if (norm) {
        for (let i = 0; i < norm.length; i++) {
          if (!Number.isFinite(norm[i])) {
            norm = null;
            break;
          }
        }
      }
    }
    return {
      format,
      variant,
      positions: pos,
      normals: norm,
      triangleCount,
      vertexCount: vertexCount ?? triangleCount * 3,
      bounds: boundsOf(pos),
      warnings,
      meta
    };
  }
  var init_common = __esm({
    "src/vendor/model/common.js"() {
      init_inject_globals();
    }
  });

  // src/vendor/model/stl.js
  function isBinarySTL(bytes) {
    const u8 = toUint8(bytes);
    if (u8.byteLength < 84) return false;
    const dv = dataView(u8);
    const declared = dv.getUint32(80, true);
    const remain = u8.byteLength - 84;
    if (declared > 0 && declared * 50 <= remain) return true;
    if (declared === 0 && remain > 0 && remain % 50 === 0) return true;
    return false;
  }
  function looksLikeAsciiSTL(bytes) {
    const u8 = toUint8(bytes);
    const head = decodeLatin1(u8, 0, Math.min(u8.byteLength, 1024));
    return /^\uFEFF?\s*solid\b/i.test(head) && /\bfacet\b/i.test(head);
  }
  function parseSTL(bytes) {
    const u8 = toUint8(bytes);
    if (u8.byteLength === 0) throw new Error("STL \u89E3\u6790\u5931\u8D25\uFF1A\u6587\u4EF6\u4E3A\u7A7A");
    if (looksLikeAsciiSTL(u8)) return parseAsciiSTL(u8);
    if (isBinarySTL(u8)) return parseBinarySTL(u8);
    if (u8.byteLength >= 84) {
      const dv = dataView(u8);
      const declared = dv.getUint32(80, true);
      const remain = u8.byteLength - 84;
      if (declared > 0 && declared * 50 > remain) {
        throw new Error(
          `STL \u89E3\u6790\u5931\u8D25\uFF1A\u6587\u4EF6\u88AB\u622A\u65AD\uFF0C\u5934\u90E8\u58F0\u660E ${declared} \u4E2A\u4E09\u89D2\u5F62\uFF08\u9700\u8981 ${84 + declared * 50} \u5B57\u8282\uFF09\uFF0C\u5B9E\u9645\u53EA\u6709 ${u8.byteLength} \u5B57\u8282`
        );
      }
      if (remain % 50 !== 0) {
        throw new Error(
          `STL \u89E3\u6790\u5931\u8D25\uFF1A\u4E8C\u8FDB\u5236\u6570\u636E\u6BB5\u957F\u5EA6 ${remain} \u5B57\u8282\u4E0D\u662F 50 \u7684\u6574\u6570\u500D\uFF08\u6BCF\u4E2A\u4E09\u89D2\u5F62\u56FA\u5B9A 50 \u5B57\u8282\uFF09\uFF0C\u6587\u4EF6\u53EF\u80FD\u635F\u574F`
        );
      }
    }
    const text = decodeText(u8);
    if (/^\uFEFF?\s*solid\b/i.test(text) || /\bfacet\b/i.test(text)) {
      throw new Error('STL \u89E3\u6790\u5931\u8D25\uFF1AASCII STL \u7F3A\u5C11\u5B8C\u6574\u7684 "facet"/"vertex" \u5173\u952E\u5B57\uFF0C\u65E0\u6CD5\u89E3\u6790');
    }
    throw new Error(
      'STL \u89E3\u6790\u5931\u8D25\uFF1A\u65E0\u6CD5\u8BC6\u522B\u6587\u4EF6\u7C7B\u578B\uFF08\u65E2\u4E0D\u662F\u5408\u6CD5\u7684\u4E8C\u8FDB\u5236 STL\uFF0C\u4E5F\u4E0D\u4EE5 "solid" \u5F00\u5934\uFF09\u3002\u8BF7\u786E\u8BA4\u6587\u4EF6\u672A\u635F\u574F'
    );
  }
  function parseBinarySTL(bytes) {
    const u8 = toUint8(bytes);
    if (u8.byteLength < 84) throw new Error("STL \u89E3\u6790\u5931\u8D25\uFF1A\u4E8C\u8FDB\u5236 STL \u81F3\u5C11\u9700\u8981 84 \u5B57\u8282\u6587\u4EF6\u5934");
    const dv = dataView(u8);
    const declared = dv.getUint32(80, true);
    const remain = u8.byteLength - 84;
    const warnings = [];
    let count = declared;
    if (declared === 0 && remain > 0 && remain % 50 === 0) {
      count = remain / 50;
      warnings.push("\u6587\u4EF6\u5934\u4E2D\u7684\u4E09\u89D2\u5F62\u6570\u91CF\u4E3A 0\uFF0C\u5DF2\u6309\u6570\u636E\u957F\u5EA6\u63A8\u65AD");
    }
    if (count === 0) throw new Error("STL \u89E3\u6790\u5931\u8D25\uFF1A\u6587\u4EF6\u4E2D\u6CA1\u6709\u4E09\u89D2\u5F62");
    if (count * 50 > remain) {
      throw new Error(
        `STL \u89E3\u6790\u5931\u8D25\uFF1A\u6587\u4EF6\u88AB\u622A\u65AD\uFF0C\u5934\u90E8\u58F0\u660E ${count} \u4E2A\u4E09\u89D2\u5F62\uFF08\u9700\u8981 ${count * 50} \u5B57\u8282\u6570\u636E\uFF09\uFF0C\u5B9E\u9645\u53EA\u6709 ${remain} \u5B57\u8282`
      );
    }
    if (count * 50 < remain) {
      warnings.push(`\u5C3E\u90E8\u5B58\u5728 ${remain - count * 50} \u5B57\u8282\u591A\u4F59\u6570\u636E\uFF0C\u5DF2\u5FFD\u7565`);
    }
    const positions = new Float32Array(count * 9);
    const normals = new Float32Array(count * 3);
    for (let t = 0; t < count; t++) {
      const o = 84 + t * 50;
      normals[t * 3] = dv.getFloat32(o, true);
      normals[t * 3 + 1] = dv.getFloat32(o + 4, true);
      normals[t * 3 + 2] = dv.getFloat32(o + 8, true);
      const p = t * 9;
      positions[p] = dv.getFloat32(o + 12, true);
      positions[p + 1] = dv.getFloat32(o + 16, true);
      positions[p + 2] = dv.getFloat32(o + 20, true);
      positions[p + 3] = dv.getFloat32(o + 24, true);
      positions[p + 4] = dv.getFloat32(o + 28, true);
      positions[p + 5] = dv.getFloat32(o + 32, true);
      positions[p + 6] = dv.getFloat32(o + 36, true);
      positions[p + 7] = dv.getFloat32(o + 40, true);
      positions[p + 8] = dv.getFloat32(o + 44, true);
    }
    const geometric = faceNormalsOf(positions);
    for (let t = 0; t < count; t++) {
      const o = t * 3;
      const len = Math.hypot(normals[o], normals[o + 1], normals[o + 2]);
      if (!(len > 1e-6)) {
        normals[o] = geometric[o];
        normals[o + 1] = geometric[o + 1];
        normals[o + 2] = geometric[o + 2];
      }
    }
    return finishMesh({
      format: "stl",
      variant: "binary",
      positions,
      normals,
      warnings,
      meta: { declaredTriangles: declared }
    });
  }
  function parseAsciiSTL(bytes) {
    const u8 = toUint8(bytes);
    const text = decodeText(u8).replace(/^\uFEFF/, "");
    const lines = text.split(/\r\n|\r|\n/);
    const positions = [];
    const facetNormals = [];
    const warnings = [];
    let solidSeen = false;
    let facetSeen = false;
    let facetMissingNormal = 0;
    for (let li = 0; li < lines.length; li++) {
      const line = lines[li].trim();
      if (!line) continue;
      const tokens = line.split(/\s+/);
      const kw = tokens[0].toLowerCase();
      if (kw === "solid") {
        solidSeen = true;
        continue;
      }
      if (kw === "endsolid") continue;
      if (kw === "facet") {
        facetSeen = true;
        if (tokens.length >= 5 && tokens[1].toLowerCase() === "normal") {
          const nx = Number(tokens[2]), ny = Number(tokens[3]), nz = Number(tokens[4]);
          if (Number.isFinite(nx) && Number.isFinite(ny) && Number.isFinite(nz)) {
            facetNormals.push(nx, ny, nz);
          } else {
            facetMissingNormal++;
          }
        } else {
          facetMissingNormal++;
        }
        continue;
      }
      if (kw === "vertex") {
        if (tokens.length < 4) {
          throw new Error(`STL \u89E3\u6790\u5931\u8D25\uFF1A\u7B2C ${li + 1} \u884C vertex \u7F3A\u5C11\u5750\u6807\uFF0C\u5E94\u4E3A "vertex x y z"`);
        }
        const x = Number(tokens[1]), y = Number(tokens[2]), z = Number(tokens[3]);
        if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) {
          throw new Error(`STL \u89E3\u6790\u5931\u8D25\uFF1A\u7B2C ${li + 1} \u884C vertex \u5750\u6807\u4E0D\u662F\u6709\u6548\u6570\u5B57\uFF08"${line}"\uFF09`);
        }
        positions.push(x, y, z);
        continue;
      }
    }
    if (positions.length === 0) {
      throw new Error(
        'STL \u89E3\u6790\u5931\u8D25\uFF1AASCII STL \u4E2D\u672A\u627E\u5230 "vertex" \u9876\u70B9\u6570\u636E\uFF08\u6587\u4EF6\u53EF\u80FD\u4E3A\u7A7A\u3001\u635F\u574F\u6216\u4E0D\u662F STL\uFF09'
      );
    }
    if (positions.length % 9 !== 0) {
      throw new Error(
        `STL \u89E3\u6790\u5931\u8D25\uFF1AASCII STL \u9876\u70B9\u5206\u91CF\u6570\u91CF ${positions.length} \u4E0D\u662F 3 \u7684\u500D\u6570\uFF0C\u65E0\u6CD5\u7EC4\u6210\u4E09\u89D2\u5F62`
      );
    }
    if (!solidSeen) warnings.push('\u7F3A\u5C11 "solid" \u5173\u952E\u5B57\uFF0C\u5DF2\u6309 ASCII STL \u7684 facet/vertex \u7ED3\u6784\u89E3\u6790');
    if (!facetSeen) warnings.push('\u7F3A\u5C11 "facet" \u5173\u952E\u5B57\uFF0C\u5DF2\u5C06 vertex \u6309\u6BCF 3 \u4E2A\u4E00\u7EC4\u4F5C\u4E3A\u4E09\u89D2\u5F62\u89E3\u6790');
    if (facetMissingNormal > 0) warnings.push(`${facetMissingNormal} \u4E2A facet \u7F3A\u5C11\u6709\u6548\u6CD5\u7EBF\uFF0C\u6CD5\u7EBF\u7531\u51E0\u4F55\u6CD5\u7EBF\u8865\u9F50`);
    const triangleCount = positions.length / 9;
    const normalsOk = facetMissingNormal === 0 && facetNormals.length === triangleCount * 3;
    return finishMesh({
      format: "stl",
      variant: "ascii",
      positions,
      normals: normalsOk ? facetNormals : null,
      warnings,
      meta: { facetCount: triangleCount }
    });
  }
  var init_stl = __esm({
    "src/vendor/model/stl.js"() {
      init_inject_globals();
      init_common();
    }
  });

  // src/vendor/model/obj.js
  function parseVertexIndex(token, vertexCount, lineNo, what = "\u9876\u70B9") {
    const raw = token.split("/")[0];
    if (!raw) throw new Error(`OBJ \u89E3\u6790\u5931\u8D25\uFF1A\u7B2C ${lineNo} \u884C\u51FA\u73B0\u7A7A\u7684${what}\u7D22\u5F15\uFF08"${token}"\uFF09`);
    if (!/^[+-]?\d+$/.test(raw)) {
      throw new Error(`OBJ \u89E3\u6790\u5931\u8D25\uFF1A\u7B2C ${lineNo} \u884C\u7684${what}\u7D22\u5F15 "${raw}" \u4E0D\u662F\u6574\u6570`);
    }
    const value = Number.parseInt(raw, 10);
    if (value === 0) throw new Error(`OBJ \u89E3\u6790\u5931\u8D25\uFF1A\u7B2C ${lineNo} \u884C\u7684${what}\u7D22\u5F15\u4E0D\u80FD\u4E3A 0\uFF08OBJ \u7D22\u5F15\u4ECE 1 \u5F00\u59CB\uFF09`);
    const index = value < 0 ? vertexCount + value : value - 1;
    if (index < 0 || index >= vertexCount) {
      throw new Error(
        `OBJ \u89E3\u6790\u5931\u8D25\uFF1A\u7B2C ${lineNo} \u884C\u7684${what}\u7D22\u5F15 ${value} \u8D85\u51FA\u8303\u56F4\uFF08\u5F53\u524D\u5171 ${vertexCount} \u4E2A${what}\uFF09`
      );
    }
    return index;
  }
  function parseOBJ(bytes) {
    const u8 = toUint8(bytes);
    const text = decodeText(u8).replace(/^\uFEFF/, "");
    const lines = text.split(/\r\n|\r|\n/);
    const verts = [];
    const normalsList = [];
    const texcoords = [];
    const positions = [];
    const warnings = [];
    let faceCount = 0;
    let ngonCount = 0;
    let ignoredStatements = 0;
    for (let li = 0; li < lines.length; li++) {
      let line = lines[li].trim();
      if (!line) continue;
      const hash = line.indexOf("#");
      if (hash === 0) continue;
      if (hash > 0) line = line.slice(0, hash).trim();
      if (!line) continue;
      const continued = [];
      while (line.endsWith("\\") && li + 1 < lines.length) {
        continued.push(line.slice(0, -1));
        line = lines[++li].trim();
      }
      const full = continued.length ? continued.concat(line).join(" ") : line;
      const parts = full.split(/\s+/);
      const kw = parts[0].toLowerCase();
      if (kw === "v") {
        if (parts.length < 4) throw new Error(`OBJ \u89E3\u6790\u5931\u8D25\uFF1A\u7B2C ${li + 1} \u884C v \u9876\u70B9\u81F3\u5C11\u9700\u8981 3 \u4E2A\u5750\u6807`);
        const x = Number(parts[1]), y = Number(parts[2]), z = Number(parts[3]);
        if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) {
          throw new Error(`OBJ \u89E3\u6790\u5931\u8D25\uFF1A\u7B2C ${li + 1} \u884C v \u9876\u70B9\u5750\u6807\u4E0D\u662F\u6709\u6548\u6570\u5B57`);
        }
        verts.push(x, y, z);
      } else if (kw === "vn") {
        if (parts.length < 4) throw new Error(`OBJ \u89E3\u6790\u5931\u8D25\uFF1A\u7B2C ${li + 1} \u884C vn \u6CD5\u7EBF\u81F3\u5C11\u9700\u8981 3 \u4E2A\u5206\u91CF`);
        const x = Number(parts[1]), y = Number(parts[2]), z = Number(parts[3]);
        if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) {
          throw new Error(`OBJ \u89E3\u6790\u5931\u8D25\uFF1A\u7B2C ${li + 1} \u884C vn \u6CD5\u7EBF\u4E0D\u662F\u6709\u6548\u6570\u5B57`);
        }
        normalsList.push(x, y, z);
      } else if (kw === "vt") {
        if (parts.length < 3) throw new Error(`OBJ \u89E3\u6790\u5931\u8D25\uFF1A\u7B2C ${li + 1} \u884C vt \u7EB9\u7406\u5750\u6807\u81F3\u5C11\u9700\u8981 2 \u4E2A\u5206\u91CF`);
        const u = Number(parts[1]), v = Number(parts[2]);
        if (!Number.isFinite(u) || !Number.isFinite(v)) {
          throw new Error(`OBJ \u89E3\u6790\u5931\u8D25\uFF1A\u7B2C ${li + 1} \u884C vt \u7EB9\u7406\u5750\u6807\u4E0D\u662F\u6709\u6548\u6570\u5B57`);
        }
        texcoords.push(u, v);
      } else if (kw === "f") {
        const vertexCount = verts.length / 3;
        if (parts.length < 4) {
          throw new Error(`OBJ \u89E3\u6790\u5931\u8D25\uFF1A\u7B2C ${li + 1} \u884C f \u9762\u81F3\u5C11\u9700\u8981 3 \u4E2A\u9876\u70B9\uFF08\u5F53\u524D ${parts.length - 1} \u4E2A\uFF09`);
        }
        const idx = [];
        for (let k = 1; k < parts.length; k++) {
          idx.push(parseVertexIndex(parts[k], vertexCount, li + 1));
        }
        if (idx.length < 3) {
          throw new Error(`OBJ \u89E3\u6790\u5931\u8D25\uFF1A\u7B2C ${li + 1} \u884C f \u9762\u6709\u6548\u9876\u70B9\u4E0D\u8DB3 3 \u4E2A`);
        }
        if (idx.length > 3) ngonCount++;
        for (let k = 1; k < idx.length - 1; k++) {
          const a = idx[0] * 3, b = idx[k] * 3, c = idx[k + 1] * 3;
          positions.push(verts[a], verts[a + 1], verts[a + 2]);
          positions.push(verts[b], verts[b + 1], verts[b + 2]);
          positions.push(verts[c], verts[c + 1], verts[c + 2]);
        }
        faceCount++;
      } else if (kw === "o" || kw === "g" || kw === "s" || kw === "usemtl" || kw === "mtllib" || kw === "l" || kw === "p" || kw === "vp" || kw === "cstype" || kw === "deg" || kw === "bmat" || kw === "step" || kw === "curv" || kw === "curv2" || kw === "surf" || kw === "parm" || kw === "trim" || kw === "hole" || kw === "scrv" || kw === "sp" || kw === "end" || kw === "con" || kw === "mg" || kw === "bevel" || kw === "c_interp" || kw === "d_interp" || kw === "lod" || kw === "shadow_obj" || kw === "trace_obj" || kw === "ctech" || kw === "stech") {
        ignoredStatements++;
      } else {
        ignoredStatements++;
      }
    }
    if (verts.length === 0) throw new Error('OBJ \u89E3\u6790\u5931\u8D25\uFF1A\u6587\u4EF6\u4E2D\u6CA1\u6709 "v" \u9876\u70B9\u6570\u636E');
    if (positions.length === 0) throw new Error('OBJ \u89E3\u6790\u5931\u8D25\uFF1A\u6587\u4EF6\u4E2D\u6CA1\u6709 "f" \u9762\u6570\u636E\uFF0C\u65E0\u6CD5\u751F\u6210\u4E09\u89D2\u5F62');
    if (texcoords.length > 0) warnings.push("\u5DF2\u5FFD\u7565\u7EB9\u7406\u5750\u6807\uFF08vt\uFF09\u4E0E\u6750\u8D28\uFF08mtllib/usemtl\uFF09");
    if (ignoredStatements > 0 && texcoords.length === 0) {
      warnings.push(`\u5DF2\u5FFD\u7565 ${ignoredStatements} \u6761\u975E\u51E0\u4F55\u8BED\u53E5\uFF08\u6750\u8D28/\u5206\u7EC4/\u66F2\u7EBF\u7B49\uFF09`);
    }
    return finishMesh({
      format: "obj",
      variant: "text",
      positions,
      normals: null,
      vertexCount: verts.length / 3,
      warnings,
      meta: { faces: faceCount, ngons: ngonCount, texcoords: texcoords.length / 2, fileNormals: normalsList.length / 3 }
    });
  }
  var init_obj = __esm({
    "src/vendor/model/obj.js"() {
      init_inject_globals();
      init_common();
    }
  });

  // src/vendor/model/ply.js
  function typeInfo(type) {
    const info = TYPES[type];
    if (!info) throw new Error(`PLY \u89E3\u6790\u5931\u8D25\uFF1A\u4E0D\u652F\u6301\u7684\u5C5E\u6027\u7C7B\u578B "${type}"`);
    return info;
  }
  function isPLY(bytes) {
    const u8 = toUint8(bytes);
    if (u8.byteLength < 4) return false;
    return u8[0] === 112 && u8[1] === 108 && u8[2] === 121;
  }
  function parsePLY(bytes) {
    const u8 = toUint8(bytes);
    if (!isPLY(u8)) throw new Error('PLY \u89E3\u6790\u5931\u8D25\uFF1A\u6587\u4EF6\u5934\u7F3A\u5C11 "ply" \u9B54\u6570');
    const header = readHeader(u8);
    const format = header.format;
    let positions;
    let faces;
    let warnings = [];
    if (format === "ascii") {
      const r = parseAsciiBody(u8, header);
      positions = r.positions;
      faces = r.faces;
      warnings = r.warnings;
    } else if (format === "binary_little_endian") {
      const r = parseBinaryBody(u8, header);
      positions = r.positions;
      faces = r.faces;
      warnings = r.warnings;
    } else if (format === "binary_big_endian") {
      throw new Error("PLY \u89E3\u6790\u5931\u8D25\uFF1A\u6682\u4E0D\u652F\u6301 binary_big_endian \u5B57\u8282\u5E8F\u7684 PLY\uFF08\u5F53\u524D\u652F\u6301 ascii / binary_little_endian\uFF09");
    } else {
      throw new Error(`PLY \u89E3\u6790\u5931\u8D25\uFF1A\u672A\u77E5\u7684 format "${format}"\uFF08\u5E94\u4E3A ascii / binary_little_endian / binary_big_endian\uFF09`);
    }
    const vertexCount = positions.length / 3;
    const triIndices = triangulateFaces(faces, vertexCount, warnings);
    const triPositions = new Float32Array(triIndices.length * 3);
    for (let i = 0; i < triIndices.length; i++) {
      const vi = triIndices[i] * 3;
      triPositions[i * 3] = positions[vi];
      triPositions[i * 3 + 1] = positions[vi + 1];
      triPositions[i * 3 + 2] = positions[vi + 2];
    }
    return finishMesh({
      format: "ply",
      variant: format === "ascii" ? "ascii" : "binary-little-endian",
      positions: triPositions,
      normals: null,
      vertexCount,
      warnings,
      meta: { encoding: format, elements: header.elements.map((e) => e.name), faceCount: faces.length }
    });
  }
  function readHeader(u8) {
    const elements = [];
    let format = null;
    let headerEnd = -1;
    let offset = 0;
    let lineNo = 0;
    while (offset < u8.byteLength) {
      let nl = -1;
      for (let i = offset; i < u8.byteLength; i++) {
        if (u8[i] === 10) {
          nl = i;
          break;
        }
      }
      const end = nl >= 0 ? nl : u8.byteLength;
      let line = decodeLatin1(u8, offset, end);
      if (line.endsWith("\r")) line = line.slice(0, -1);
      offset = nl >= 0 ? nl + 1 : u8.byteLength;
      lineNo++;
      if (lineNo === 1) {
        if (line.trim() !== "ply") throw new Error('PLY \u89E3\u6790\u5931\u8D25\uFF1A\u6587\u4EF6\u5934\u7B2C\u4E00\u884C\u5FC5\u987B\u662F "ply"');
        continue;
      }
      const tokens = line.trim().split(/\s+/).filter(Boolean);
      if (tokens.length === 0) continue;
      const kw = tokens[0].toLowerCase();
      if (kw === "end_header") {
        headerEnd = offset;
        break;
      }
      if (kw === "comment" || kw === "obj_info") continue;
      if (kw === "format") {
        if (tokens.length < 2) throw new Error("PLY \u89E3\u6790\u5931\u8D25\uFF1Aformat \u884C\u7F3A\u5C11\u7F16\u7801\u7C7B\u578B");
        format = tokens[1].toLowerCase();
      } else if (kw === "element") {
        const count = Number.parseInt(tokens[2], 10);
        if (tokens.length < 3 || !Number.isInteger(count) || count < 0) {
          throw new Error(`PLY \u89E3\u6790\u5931\u8D25\uFF1Aelement "${tokens[1]}" \u7684\u6570\u91CF\u65E0\u6548\uFF08"${tokens[2]}"\uFF09`);
        }
        elements.push({ name: tokens[1], count, properties: [] });
      } else if (kw === "property") {
        const el = elements[elements.length - 1];
        if (!el) throw new Error("PLY \u89E3\u6790\u5931\u8D25\uFF1Aproperty \u51FA\u73B0\u5728 element \u4E4B\u524D");
        if ((tokens[1] || "").toLowerCase() === "list") {
          if (tokens.length < 5) throw new Error(`PLY \u89E3\u6790\u5931\u8D25\uFF1Alist \u5C5E\u6027\u5B9A\u4E49\u4E0D\u5B8C\u6574\uFF08"${line.trim()}"\uFF09`);
          const countType = tokens[2].toLowerCase();
          const itemType = tokens[3].toLowerCase();
          typeInfo(countType);
          typeInfo(itemType);
          if (!INT_TYPES.has(countType)) throw new Error(`PLY \u89E3\u6790\u5931\u8D25\uFF1Alist \u7684\u8BA1\u6570\u7C7B\u578B "${countType}" \u5FC5\u987B\u662F\u6574\u6570\u7C7B\u578B`);
          el.properties.push({ list: true, countType, itemType, name: tokens[4] });
        } else {
          if (tokens.length < 3) throw new Error(`PLY \u89E3\u6790\u5931\u8D25\uFF1Aproperty \u5B9A\u4E49\u4E0D\u5B8C\u6574\uFF08"${line.trim()}"\uFF09`);
          const type = tokens[1].toLowerCase();
          typeInfo(type);
          el.properties.push({ list: false, type, name: tokens[2] });
        }
      }
    }
    if (headerEnd < 0) throw new Error('PLY \u89E3\u6790\u5931\u8D25\uFF1A\u672A\u627E\u5230 "end_header"\uFF0C\u6587\u4EF6\u5934\u4E0D\u5B8C\u6574');
    if (!format) throw new Error("PLY \u89E3\u6790\u5931\u8D25\uFF1A\u7F3A\u5C11 format \u884C\uFF08\u5E94\u4E3A ascii \u6216 binary_little_endian\uFF09");
    const vertexEl = elements.find((e) => e.name === "vertex");
    if (!vertexEl) throw new Error("PLY \u89E3\u6790\u5931\u8D25\uFF1A\u7F3A\u5C11 element vertex");
    if (!vertexEl.properties.some((p) => !p.list && p.name === "x") || !vertexEl.properties.some((p) => !p.list && p.name === "y") || !vertexEl.properties.some((p) => !p.list && p.name === "z")) {
      throw new Error("PLY \u89E3\u6790\u5931\u8D25\uFF1Avertex \u5143\u7D20\u7F3A\u5C11 x / y / z \u5C5E\u6027");
    }
    if (vertexEl.count > 5e7) throw new Error("PLY \u89E3\u6790\u5931\u8D25\uFF1A\u9876\u70B9\u6570\u91CF\u8FC7\u5927\uFF0C\u62D2\u7EDD\u89E3\u6790");
    const faceEl = elements.find((e) => e.name === "face");
    if (!faceEl) throw new Error("PLY \u89E3\u6790\u5931\u8D25\uFF1A\u7F3A\u5C11 element face\uFF08\u70B9\u4E91\u6682\u4E0D\u652F\u6301 3D \u9884\u89C8\uFF09");
    const listProp = faceEl.properties.find((p) => p.list && (p.name === "vertex_indices" || p.name === "vertex_index")) || faceEl.properties.find((p) => p.list);
    if (!listProp) throw new Error("PLY \u89E3\u6790\u5931\u8D25\uFF1Aface \u5143\u7D20\u7F3A\u5C11\u9876\u70B9\u7D22\u5F15 list \u5C5E\u6027\uFF08vertex_indices\uFF09");
    if (!INT_TYPES.has(listProp.itemType)) {
      throw new Error(`PLY \u89E3\u6790\u5931\u8D25\uFF1Aface \u9876\u70B9\u7D22\u5F15\u7C7B\u578B "${listProp.itemType}" \u5FC5\u987B\u662F\u6574\u6570\u7C7B\u578B`);
    }
    if (elements.some((element) => element.count > 0 && element.properties.length === 0)) {
      throw new Error("PLY \u89E3\u6790\u5931\u8D25\uFF1A\u975E\u7A7A\u5143\u7D20\u7F3A\u5C11\u5C5E\u6027");
    }
    return { format, elements, headerEnd, vertexEl, faceEl, listProp };
  }
  function parseBinaryBody(u8, header) {
    const dv = dataView(u8);
    const positions = [];
    const faces = [];
    const warnings = [];
    let offset = header.headerEnd;
    for (const el of header.elements) {
      let minRecordSize = 0;
      for (const p of el.properties) {
        minRecordSize += p.list ? typeInfo(p.countType).size + typeInfo(p.itemType).size : typeInfo(p.type).size;
      }
      if (el.count > 0 && offset + el.count * minRecordSize > dv.byteLength) {
        throw new Error(
          `PLY \u89E3\u6790\u5931\u8D25\uFF1A\u4E8C\u8FDB\u5236\u6570\u636E\u957F\u5EA6\u4E0D\u8DB3\uFF0C${el.name} \u5143\u7D20\u9700\u8981 ${el.count} \u6761\u8BB0\u5F55\uFF0C\u5269\u4F59 ${dv.byteLength - offset} \u5B57\u8282`
        );
      }
      const isVertex = el.name === "vertex";
      const isFace = el.name === "face";
      const xIdx = isVertex ? el.properties.findIndex((p) => !p.list && p.name === "x") : -1;
      const yIdx = isVertex ? el.properties.findIndex((p) => !p.list && p.name === "y") : -1;
      const zIdx = isVertex ? el.properties.findIndex((p) => !p.list && p.name === "z") : -1;
      const listIdx = isFace ? el.properties.indexOf(header.listProp) : -1;
      for (let i = 0; i < el.count; i++) {
        let x = 0, y = 0, z = 0;
        for (let pi = 0; pi < el.properties.length; pi++) {
          const prop = el.properties[pi];
          if (prop.list) {
            const info = typeInfo(prop.countType);
            if (offset + info.size > dv.byteLength) throw new Error(`PLY \u89E3\u6790\u5931\u8D25\uFF1A\u6570\u636E\u5728 ${el.name} \u5143\u7D20\u5904\u63D0\u524D\u7ED3\u675F`);
            const n = info.get(dv, offset);
            offset += info.size;
            if (!Number.isInteger(n) || n < 0) {
              throw new Error(`PLY \u89E3\u6790\u5931\u8D25\uFF1A${el.name} \u5143\u7D20\u7B2C ${i + 1} \u6761\u8BB0\u5F55\u7684 list \u957F\u5EA6\u65E0\u6548\uFF08${n}\uFF09`);
            }
            const itemInfo = typeInfo(prop.itemType);
            const bytesNeeded = n * itemInfo.size;
            if (offset + bytesNeeded > dv.byteLength) {
              throw new Error(`PLY \u89E3\u6790\u5931\u8D25\uFF1A\u6570\u636E\u5728 ${el.name} \u5143\u7D20\u5904\u63D0\u524D\u7ED3\u675F`);
            }
            if (isFace && pi === listIdx) {
              const ids = new Array(n);
              for (let k = 0; k < n; k++) {
                ids[k] = itemInfo.get(dv, offset);
                offset += itemInfo.size;
              }
              faces.push(ids);
            } else {
              offset += bytesNeeded;
            }
          } else {
            const info = typeInfo(prop.type);
            if (offset + info.size > dv.byteLength) throw new Error(`PLY \u89E3\u6790\u5931\u8D25\uFF1A\u6570\u636E\u5728 ${el.name} \u5143\u7D20\u5904\u63D0\u524D\u7ED3\u675F`);
            const value = info.get(dv, offset);
            offset += info.size;
            if (isVertex) {
              if (pi === xIdx) x = value;
              else if (pi === yIdx) y = value;
              else if (pi === zIdx) z = value;
            }
          }
        }
        if (isVertex) positions.push(x, y, z);
      }
    }
    if (positions.length === 0) throw new Error("PLY \u89E3\u6790\u5931\u8D25\uFF1Avertex \u5143\u7D20\u4E3A\u7A7A");
    return { positions, faces, warnings };
  }
  function parseAsciiBody(u8, header) {
    const body = decodeLatin1(u8, header.headerEnd);
    const tokens = [];
    for (const rawLine of body.split(/\r\n|\r|\n/)) {
      let line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const hash = line.indexOf("#");
      if (hash > 0) line = line.slice(0, hash).trim();
      if (!line) continue;
      for (const part of line.split(/\s+/)) if (part) tokens.push(part);
    }
    let cursor = 0;
    const readNumber = (elName) => {
      if (cursor >= tokens.length) {
        throw new Error(`PLY \u89E3\u6790\u5931\u8D25\uFF1A\u6570\u636E\u5728 ${elName} \u5143\u7D20\u5904\u63D0\u524D\u7ED3\u675F\uFF08token \u4E0D\u8DB3\uFF09`);
      }
      const raw = tokens[cursor++];
      const value = Number(raw);
      if (!Number.isFinite(value)) throw new Error(`PLY \u89E3\u6790\u5931\u8D25\uFF1A${elName} \u5143\u7D20\u4E2D\u51FA\u73B0\u975E\u6CD5\u6570\u503C "${raw}"`);
      return value;
    };
    const readCount = (elName) => {
      const n = readNumber(elName);
      if (!Number.isInteger(n) || n < 0) {
        throw new Error(`PLY \u89E3\u6790\u5931\u8D25\uFF1A${elName} \u5143\u7D20\u4E2D\u7684 list \u957F\u5EA6\u4E0D\u662F\u975E\u8D1F\u6574\u6570\uFF08${n}\uFF09`);
      }
      return n;
    };
    const positions = [];
    const faces = [];
    const warnings = [];
    for (const el of header.elements) {
      const isVertex = el.name === "vertex";
      const isFace = el.name === "face";
      const xIdx = isVertex ? el.properties.findIndex((p) => !p.list && p.name === "x") : -1;
      const yIdx = isVertex ? el.properties.findIndex((p) => !p.list && p.name === "y") : -1;
      const zIdx = isVertex ? el.properties.findIndex((p) => !p.list && p.name === "z") : -1;
      const listIdx = isFace ? el.properties.indexOf(header.listProp) : -1;
      for (let i = 0; i < el.count; i++) {
        let x = 0, y = 0, z = 0;
        for (let pi = 0; pi < el.properties.length; pi++) {
          const prop = el.properties[pi];
          if (prop.list) {
            const n = readCount(el.name);
            if (isFace && pi === listIdx) {
              const ids = new Array(n);
              for (let k = 0; k < n; k++) ids[k] = readNumber(el.name);
              faces.push(ids);
            } else {
              for (let k = 0; k < n; k++) readNumber(el.name);
            }
          } else {
            const value = readNumber(el.name);
            if (isVertex) {
              if (pi === xIdx) x = value;
              else if (pi === yIdx) y = value;
              else if (pi === zIdx) z = value;
            }
          }
        }
        if (isVertex) positions.push(x, y, z);
      }
    }
    if (positions.length === 0) throw new Error("PLY \u89E3\u6790\u5931\u8D25\uFF1Avertex \u5143\u7D20\u4E3A\u7A7A");
    return { positions, faces, warnings };
  }
  function triangulateFaces(faces, vertexCount, warnings) {
    const indices = [];
    let badFaces = 0;
    let ngons = 0;
    for (let f = 0; f < faces.length; f++) {
      const ids = faces[f];
      if (ids.length < 3) {
        badFaces++;
        continue;
      }
      if (ids.length > 3) ngons++;
      for (let k = 0; k < ids.length; k++) {
        const id = ids[k];
        if (!Number.isInteger(id) || id < 0 || id >= vertexCount) {
          throw new Error(
            `PLY \u89E3\u6790\u5931\u8D25\uFF1A\u7B2C ${f + 1} \u4E2A\u9762\u7684\u9876\u70B9\u7D22\u5F15 ${id} \u8D85\u51FA\u8303\u56F4\uFF08vertex \u6570\u91CF ${vertexCount}\uFF09`
          );
        }
      }
      for (let k = 1; k < ids.length - 1; k++) {
        indices.push(ids[0], ids[k], ids[k + 1]);
      }
    }
    if (badFaces > 0) warnings.push(`${badFaces} \u4E2A\u9762\u7684\u9876\u70B9\u6570\u5C11\u4E8E 3\uFF0C\u5DF2\u8DF3\u8FC7`);
    if (ngons > 0) warnings.push(`${ngons} \u4E2A n-gon \u9762\u5DF2\u6247\u5F62\u4E09\u89D2\u5316`);
    return indices;
  }
  var TYPES, INT_TYPES;
  var init_ply = __esm({
    "src/vendor/model/ply.js"() {
      init_inject_globals();
      init_common();
      TYPES = {
        char: { size: 1, get: (dv, o) => dv.getInt8(o) },
        int8: { size: 1, get: (dv, o) => dv.getInt8(o) },
        uchar: { size: 1, get: (dv, o) => dv.getUint8(o) },
        uint8: { size: 1, get: (dv, o) => dv.getUint8(o) },
        short: { size: 2, get: (dv, o) => dv.getInt16(o, true) },
        int16: { size: 2, get: (dv, o) => dv.getInt16(o, true) },
        ushort: { size: 2, get: (dv, o) => dv.getUint16(o, true) },
        uint16: { size: 2, get: (dv, o) => dv.getUint16(o, true) },
        int: { size: 4, get: (dv, o) => dv.getInt32(o, true) },
        int32: { size: 4, get: (dv, o) => dv.getInt32(o, true) },
        uint: { size: 4, get: (dv, o) => dv.getUint32(o, true) },
        uint32: { size: 4, get: (dv, o) => dv.getUint32(o, true) },
        float: { size: 4, get: (dv, o) => dv.getFloat32(o, true) },
        float32: { size: 4, get: (dv, o) => dv.getFloat32(o, true) },
        double: { size: 8, get: (dv, o) => dv.getFloat64(o, true) },
        float64: { size: 8, get: (dv, o) => dv.getFloat64(o, true) }
      };
      INT_TYPES = /* @__PURE__ */ new Set(["char", "int8", "uchar", "uint8", "short", "int16", "ushort", "uint16", "int", "int32", "uint", "uint32"]);
    }
  });

  // src/vendor/formats/text.js
  function toBytes(input) {
    if (input instanceof Uint8Array) return input;
    if (input instanceof ArrayBuffer) return new Uint8Array(input);
    if (ArrayBuffer.isView(input)) return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
    throw new TypeError("\u9700\u8981 Uint8Array \u6216 ArrayBuffer");
  }
  function decodeUtf8(input) {
    const bytes = toBytes(input);
    const text = typeof TextDecoder === "function" ? new TextDecoder("utf-8", { fatal: false }).decode(bytes) : String.fromCharCode.apply(null, bytes.subarray(0, Math.min(bytes.length, 32768)));
    return text.charCodeAt(0) === 65279 ? text.slice(1) : text;
  }
  var init_text = __esm({
    "src/vendor/formats/text.js"() {
      init_inject_globals();
    }
  });

  // src/vendor/formats/gltf.js
  function isGlb(bytes) {
    const u8 = bytes instanceof Uint8Array ? bytes : null;
    return !!u8 && u8.byteLength >= 12 && u8[0] === 103 && u8[1] === 108 && u8[2] === 84 && u8[3] === 70;
  }
  function parseGltfMesh(bytes) {
    const u8 = toUint8(bytes);
    if (u8.byteLength === 0) throw new Error("GLB \u89E3\u6790\u5931\u8D25\uFF1A\u6587\u4EF6\u4E3A\u7A7A");
    if (u8.byteLength > 64 * 1024 * 1024) throw new Error("GLB \u89E3\u6790\u5931\u8D25\uFF1A\u6587\u4EF6\u8D85\u8FC7 64 MiB");
    let jsonText;
    let bin = null;
    let variant = "gltf";
    if (isGlb(u8)) {
      variant = "glb";
      const container = readGlb(u8);
      jsonText = container.json;
      bin = container.bin;
    } else {
      jsonText = decodeUtf8(u8);
      if (!jsonText.trimStart().startsWith("{")) {
        throw new Error("GLB \u89E3\u6790\u5931\u8D25\uFF1A\u6587\u4EF6\u5934\u4E0D\u662F glTF \u9B54\u6570\uFF0C\u4E5F\u4E0D\u662F glTF JSON");
      }
    }
    let gltf;
    try {
      gltf = JSON.parse(jsonText);
    } catch (err) {
      throw new Error(`${variant === "glb" ? "GLB" : "glTF"} \u89E3\u6790\u5931\u8D25\uFF1AJSON \u5757\u65E0\u6CD5\u89E3\u6790`);
    }
    if (!gltf || typeof gltf !== "object") {
      throw new Error(`${variant === "glb" ? "GLB" : "glTF"} \u89E3\u6790\u5931\u8D25\uFF1AJSON \u6839\u8282\u70B9\u4E0D\u662F\u5BF9\u8C61`);
    }
    const warnings = [];
    const version = gltf.asset && gltf.asset.version ? String(gltf.asset.version) : "";
    if (version && !version.startsWith("2")) warnings.push(`glTF \u7248\u672C ${version}\uFF0C\u6309 2.0 \u5C1D\u8BD5\u89E3\u6790`);
    const buffers = loadBuffers(gltf, bin, warnings);
    const positions = [];
    let vertexCount = 0;
    let stopped = false;
    const seen = /* @__PURE__ */ new Set();
    const emit = (meshIndex, world) => {
      if (stopped) return;
      const mesh = gltf.meshes && gltf.meshes[meshIndex];
      if (!mesh || !Array.isArray(mesh.primitives)) return;
      for (const primitive of mesh.primitives) {
        if (stopped) return;
        try {
          const added = emitPrimitive(gltf, buffers, primitive, world, positions, warnings);
          vertexCount += added.vertices;
          if (positions.length / 9 >= MAX_TRIANGLES) stopped = true;
        } catch (err) {
          warnings.push(err && err.message ? err.message : String(err));
        }
      }
    };
    const walk = (nodeIndex, parent, depth = 0) => {
      if (stopped || seen.has(nodeIndex)) return;
      if (depth >= 256) throw new Error("glTF \u573A\u666F\u8282\u70B9\u5D4C\u5957\u8FC7\u6DF1");
      const node = gltf.nodes && gltf.nodes[nodeIndex];
      if (!node) return;
      seen.add(nodeIndex);
      const world = multiply(parent, nodeMatrix(node));
      if (node.mesh !== void 0) emit(node.mesh, world);
      if (node.skin !== void 0) warnings.push("\u6587\u4EF6\u5305\u542B\u8499\u76AE\uFF0C\u9884\u89C8\u663E\u793A\u7ED1\u5B9A\u59FF\u52BF");
      const children2 = Array.isArray(node.children) ? node.children : [];
      for (const child2 of children2) walk(child2, world, depth + 1);
    };
    const sceneIndex = Number.isInteger(gltf.scene) ? gltf.scene : 0;
    const scene = gltf.scenes && gltf.scenes[sceneIndex];
    if (scene && Array.isArray(scene.nodes) && scene.nodes.length > 0) {
      for (const nodeIndex of scene.nodes) walk(nodeIndex, IDENTITY);
    } else if (Array.isArray(gltf.nodes) && gltf.nodes.length > 0) {
      const childSet = /* @__PURE__ */ new Set();
      for (const node of gltf.nodes) {
        for (const child2 of node.children || []) childSet.add(child2);
      }
      gltf.nodes.forEach((_, index) => {
        if (!childSet.has(index)) walk(index, IDENTITY);
      });
    } else if (Array.isArray(gltf.meshes)) {
      gltf.meshes.forEach((_, index) => emit(index, IDENTITY));
    }
    if (positions.length === 0) {
      const external = warnings.find((item) => item.includes("\u5916\u90E8"));
      throw new Error(external || `${variant === "glb" ? "GLB" : "glTF"} \u89E3\u6790\u5931\u8D25\uFF1A\u6CA1\u6709\u53EF\u6E32\u67D3\u7684\u4E09\u89D2\u5F62\u7F51\u683C`);
    }
    if (stopped) warnings.push(`\u4E09\u89D2\u5F62\u8D85\u8FC7 ${MAX_TRIANGLES}\uFF0C\u53EA\u6E32\u67D3\u4E86\u524D\u9762\u7684\u90E8\u5206`);
    if ((gltf.animations || []).length > 0) warnings.push("\u6587\u4EF6\u5305\u542B\u52A8\u753B\uFF0C\u9884\u89C8\u53EA\u663E\u793A\u9ED8\u8BA4\u59FF\u52BF");
    const uniqueWarnings = [];
    for (const warning of warnings) {
      if (warning && !uniqueWarnings.includes(warning)) uniqueWarnings.push(warning);
    }
    return finishMesh({
      format: variant === "glb" ? "glb" : "gltf",
      variant,
      positions,
      vertexCount,
      warnings: uniqueWarnings,
      meta: {
        version: version || "2.0",
        generator: gltf.asset && gltf.asset.generator ? String(gltf.asset.generator) : "",
        meshes: (gltf.meshes || []).length,
        materials: (gltf.materials || []).length,
        animations: (gltf.animations || []).length,
        images: (gltf.images || []).length,
        nodes: (gltf.nodes || []).length
      }
    });
  }
  function readGlb(bytes) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const version = view.getUint32(4, true);
    const length = view.getUint32(8, true);
    if (version < 2) throw new Error(`GLB \u89E3\u6790\u5931\u8D25\uFF1A\u4E0D\u652F\u6301\u7684\u5BB9\u5668\u7248\u672C ${version}`);
    if (length > bytes.byteLength) throw new Error("GLB \u89E3\u6790\u5931\u8D25\uFF1A\u58F0\u660E\u7684\u957F\u5EA6\u8D85\u51FA\u6587\u4EF6");
    let offset = 12;
    let json = null;
    let bin = null;
    while (offset + 8 <= bytes.byteLength && offset + 8 <= length) {
      const chunkLength = view.getUint32(offset, true);
      const chunkType = view.getUint32(offset + 4, true);
      const start2 = offset + 8;
      const end = start2 + chunkLength;
      if (end > bytes.byteLength) throw new Error("GLB \u89E3\u6790\u5931\u8D25\uFF1Achunk \u8D85\u51FA\u6587\u4EF6");
      if (chunkType === 1313821514) json = decodeUtf8(bytes.subarray(start2, end));
      else if (chunkType === 5130562) bin = bytes.subarray(start2, end);
      offset = end;
    }
    if (!json) throw new Error("GLB \u89E3\u6790\u5931\u8D25\uFF1A\u7F3A\u5C11 JSON chunk");
    return { json, bin };
  }
  function loadBuffers(gltf, bin, warnings) {
    const list = Array.isArray(gltf.buffers) ? gltf.buffers : [];
    return list.map((buffer, index) => {
      if (buffer && typeof buffer.uri === "string" && buffer.uri) {
        const embedded = decodeDataUri(buffer.uri);
        if (!embedded) {
          const name = buffer.uri.length > 80 ? `${buffer.uri.slice(0, 80)}\u2026` : buffer.uri;
          warnings.push(`buffer ${index} \u5F15\u7528\u4E86\u5916\u90E8\u6587\u4EF6\uFF08${name}\uFF09\uFF0C\u5355\u6587\u4EF6\u9884\u89C8\u8BFB\u4E0D\u5230\u5B83\u3002\u8BF7\u6539\u7528 .glb \u6216 data URI`);
          return null;
        }
        return embedded;
      }
      if (index === 0 && bin) return bin;
      if ((buffer && buffer.byteLength) > 0) warnings.push(`buffer ${index} \u6CA1\u6709\u5185\u5D4C\u6570\u636E`);
      return null;
    });
  }
  function decodeDataUri(uri) {
    const match = /^data:[^,]*;base64,([A-Za-z0-9+/=\s]+)$/i.exec(uri);
    if (!match) return null;
    const clean = match[1].replace(/\s/g, "");
    const padded = clean + "=".repeat((4 - clean.length % 4) % 4);
    if (typeof atob !== "function") return null;
    let binary;
    try {
      binary = atob(padded);
    } catch (err) {
      return null;
    }
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i) & 255;
    return out;
  }
  function nodeMatrix(node) {
    if (Array.isArray(node.matrix) && node.matrix.length === 16) return node.matrix.map(Number);
    const t = node.translation || [0, 0, 0];
    const r = node.rotation || [0, 0, 0, 1];
    const s = node.scale || [1, 1, 1];
    return composeTrs(t, r, s);
  }
  function composeTrs(t, r, s) {
    const x = r[0], y = r[1], z = r[2], w = r[3];
    const x2 = x + x, y2 = y + y, z2 = z + z;
    const xx = x * x2, xy = x * y2, xz = x * z2;
    const yy = y * y2, yz = y * z2, zz = z * z2;
    const wx = w * x2, wy = w * y2, wz = w * z2;
    const sx = s[0], sy = s[1], sz = s[2];
    return [
      (1 - (yy + zz)) * sx,
      (xy + wz) * sx,
      (xz - wy) * sx,
      0,
      (xy - wz) * sy,
      (1 - (xx + zz)) * sy,
      (yz + wx) * sy,
      0,
      (xz + wy) * sz,
      (yz - wx) * sz,
      (1 - (xx + yy)) * sz,
      0,
      t[0],
      t[1],
      t[2],
      1
    ];
  }
  function multiply(parent, local) {
    const out = new Array(16);
    for (let column = 0; column < 4; column++) {
      for (let row = 0; row < 4; row++) {
        out[column * 4 + row] = parent[row] * local[column * 4] + parent[4 + row] * local[column * 4 + 1] + parent[8 + row] * local[column * 4 + 2] + parent[12 + row] * local[column * 4 + 3];
      }
    }
    return out;
  }
  function transformPoint(matrix, x, y, z) {
    return [
      matrix[0] * x + matrix[4] * y + matrix[8] * z + matrix[12],
      matrix[1] * x + matrix[5] * y + matrix[9] * z + matrix[13],
      matrix[2] * x + matrix[6] * y + matrix[10] * z + matrix[14]
    ];
  }
  function emitPrimitive(gltf, buffers, primitive, world, out, warnings) {
    const mode = primitive.mode === void 0 ? 4 : primitive.mode;
    if (mode !== 4 && mode !== 5 && mode !== 6) {
      warnings.push(`\u8DF3\u8FC7\u4E86\u975E\u4E09\u89D2\u5F62\u56FE\u5143\uFF08mode ${mode}\uFF09`);
      return { vertices: 0 };
    }
    const attributes = primitive.attributes || {};
    if (attributes.POSITION === void 0) throw new Error("\u56FE\u5143\u7F3A\u5C11 POSITION");
    const positionAccessor = gltf.accessors?.[attributes.POSITION];
    if (positionAccessor?.type !== "VEC3") throw new Error("POSITION \u4E0D\u662F VEC3");
    const position = readAccessor(gltf, buffers, positionAccessor);
    let indices = null;
    if (primitive.indices !== void 0) {
      const indexAccessor = gltf.accessors?.[primitive.indices];
      if (indexAccessor?.type !== "SCALAR" || ![5121, 5123, 5125].includes(indexAccessor.componentType)) {
        throw new Error("\u56FE\u5143\u7D22\u5F15\u5FC5\u987B\u662F\u65E0\u7B26\u53F7\u6574\u6570");
      }
      indices = readAccessor(gltf, buffers, indexAccessor);
    }
    const count = indices ? indices.count : position.count;
    const at = (index) => indices ? indices.data[index] : index;
    let written = 0;
    const push = (ia, ib, ic) => {
      if (out.length / 9 >= MAX_TRIANGLES) return false;
      if (ia >= position.count || ib >= position.count || ic >= position.count) return true;
      const a = transformPoint(world, position.data[ia * position.components], position.data[ia * position.components + 1], position.data[ia * position.components + 2]);
      const b = transformPoint(world, position.data[ib * position.components], position.data[ib * position.components + 1], position.data[ib * position.components + 2]);
      const c = transformPoint(world, position.data[ic * position.components], position.data[ic * position.components + 1], position.data[ic * position.components + 2]);
      out.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
      written += 1;
      return true;
    };
    if (mode === 4) {
      for (let i = 0; i + 2 < count; i += 3) {
        if (!push(at(i), at(i + 1), at(i + 2))) break;
      }
    } else if (mode === 5) {
      for (let i = 0; i + 2 < count; i++) {
        const ok = i % 2 === 0 ? push(at(i), at(i + 1), at(i + 2)) : push(at(i + 1), at(i), at(i + 2));
        if (!ok) break;
      }
    } else {
      for (let i = 1; i + 1 < count; i++) {
        if (!push(at(0), at(i), at(i + 1))) break;
      }
    }
    return { vertices: position.count };
  }
  function readAccessor(gltf, buffers, accessor) {
    if (!accessor || typeof accessor !== "object") throw new Error("accessor \u4E0D\u5B58\u5728");
    const components = COMPONENT_COUNT[accessor.type];
    const component = COMPONENTS[accessor.componentType];
    if (!components || !component) throw new Error(`\u4E0D\u652F\u6301\u7684 accessor\uFF08${accessor.type} / ${accessor.componentType}\uFF09`);
    const { count } = accessor;
    if (!Number.isSafeInteger(count) || count < 0 || count > 5e6 || count * components * 4 > 32 * 1024 ** 2) {
      throw new Error("accessor \u6570\u91CF\u5F02\u5E38\u6216\u8D85\u51FA\u9884\u89C8\u5185\u5B58\u4E0A\u9650");
    }
    const view = accessor.bufferView === void 0 ? null : validateView(gltf, buffers, accessor.bufferView, accessor.byteOffset ?? 0, count, components, component);
    const data = new Float32Array(count * components);
    if (view) readView(view, count, components, component, accessor.normalized === true, data);
    if (accessor.sparse && accessor.sparse.count > 0) {
      applySparse(gltf, buffers, accessor, data, components);
    }
    return { data, count, components };
  }
  function validateView(gltf, buffers, viewIndex, extraOffset, count, components, component) {
    const view = gltf.bufferViews && gltf.bufferViews[viewIndex];
    if (!view) throw new Error("bufferView \u4E0D\u5B58\u5728");
    const buffer = buffers[view.buffer];
    if (!buffer) throw new Error("\u5916\u90E8 buffer \u7F3A\u5931");
    const elementSize = component.size * components;
    const stride = view.byteStride ?? elementSize;
    const start2 = view.byteOffset ?? 0;
    const length = view.byteLength;
    if (![start2, length, stride, extraOffset].every(Number.isSafeInteger) || start2 < 0 || length < 0 || extraOffset < 0 || stride < elementSize || start2 + length > buffer.byteLength || extraOffset + (count ? (count - 1) * stride + elementSize : 0) > length) {
      throw new Error("accessor \u8D85\u51FA bufferView");
    }
    return { dataView: new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength), base: start2 + extraOffset, stride };
  }
  function readView({ dataView: dataView2, base, stride }, count, components, component, normalized, target) {
    for (let index = 0; index < count; index++) {
      for (let channel = 0; channel < components; channel++) {
        const offset = base + index * stride + channel * component.size;
        let value = component.read(dataView2, offset);
        if (normalized) value = component.norm(value);
        target[index * components + channel] = value;
      }
    }
  }
  function applySparse(gltf, buffers, accessor, target, components) {
    const sparse = accessor.sparse;
    const { count } = sparse;
    if (!Number.isSafeInteger(count) || count < 0 || count > accessor.count) throw new Error("sparse accessor \u6570\u91CF\u5F02\u5E38");
    const indexAccessor = {
      bufferView: sparse.indices.bufferView,
      byteOffset: sparse.indices.byteOffset || 0,
      componentType: sparse.indices.componentType,
      count,
      type: "SCALAR",
      normalized: false
    };
    const valueAccessor = {
      bufferView: sparse.values.bufferView,
      byteOffset: sparse.values.byteOffset || 0,
      componentType: accessor.componentType,
      count,
      type: accessor.type,
      normalized: accessor.normalized === true
    };
    const indices = readAccessor(gltf, buffers, indexAccessor);
    const values = readAccessor(gltf, buffers, valueAccessor);
    for (let i = 0; i < count; i++) {
      const slot = indices.data[i];
      if (slot < 0 || slot >= accessor.count) continue;
      for (let channel = 0; channel < components; channel++) {
        target[slot * components + channel] = values.data[i * components + channel];
      }
    }
  }
  var MAX_TRIANGLES, IDENTITY, COMPONENTS, COMPONENT_COUNT;
  var init_gltf = __esm({
    "src/vendor/formats/gltf.js"() {
      init_inject_globals();
      init_common();
      init_text();
      MAX_TRIANGLES = 35e4;
      IDENTITY = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
      COMPONENTS = {
        5120: { size: 1, read: (view, offset) => view.getInt8(offset), norm: (v) => Math.max(v / 127, -1) },
        5121: { size: 1, read: (view, offset) => view.getUint8(offset), norm: (v) => v / 255 },
        5122: { size: 2, read: (view, offset) => view.getInt16(offset, true), norm: (v) => Math.max(v / 32767, -1) },
        5123: { size: 2, read: (view, offset) => view.getUint16(offset, true), norm: (v) => v / 65535 },
        5125: { size: 4, read: (view, offset) => view.getUint32(offset, true), norm: (v) => v },
        5126: { size: 4, read: (view, offset) => view.getFloat32(offset, true), norm: (v) => v }
      };
      COMPONENT_COUNT = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 };
    }
  });

  // src/vendor/model/detect3d.js
  function extensionOf(filename) {
    if (typeof filename !== "string") return "";
    const clean = filename.split(/[?#]/)[0];
    const dot = clean.lastIndexOf(".");
    if (dot < 0) return "";
    return clean.slice(dot + 1).toLowerCase();
  }
  function sniffFormat(bytes) {
    const u8 = toUint8(bytes);
    if (u8.byteLength < 3) return null;
    if (isGlb(u8)) return "glb";
    if (isPLY(u8)) return "ply";
    const head = decodeLatin1(u8, 0, Math.min(u8.byteLength, 4096)).replace(/^\uFEFF/, "");
    const lower = head.toLowerCase();
    if (/^\s*solid\b/.test(lower) && /\bfacet\b/.test(lower)) return "stl-ascii";
    if (isBinarySTL(u8)) return "stl-binary";
    if (/(^|\n)\s*v\s+[-+0-9.]/.test(head) && /(^|\n)\s*f\s+[-+0-9-]/.test(head)) return "obj";
    if (/^\s*solid\b/.test(lower)) return "stl-ascii";
    return null;
  }
  function parseModel(filename, bytes) {
    const ext = extensionOf(filename);
    let u8;
    try {
      u8 = toUint8(bytes);
    } catch (err) {
      return fail("unknown", `3D \u6A21\u578B\u89E3\u6790\u5931\u8D25\uFF1A\u8F93\u5165\u4E0D\u662F\u6709\u6548\u7684\u5B57\u8282\u6570\u636E\uFF08${err.message}\uFF09`, ext);
    }
    if (u8.byteLength === 0) return fail("unknown", "3D \u6A21\u578B\u89E3\u6790\u5931\u8D25\uFF1A\u6587\u4EF6\u4E3A\u7A7A", ext);
    let format = null;
    const sniffed = sniffFormat(u8);
    if (ext in UNSUPPORTED) {
      return fail("unknown", `\u6682\u4E0D\u652F\u6301 .${ext} \u683C\u5F0F\uFF08${UNSUPPORTED[ext]}\uFF09\uFF1B\u5F53\u524D\u652F\u6301 STL / OBJ / PLY / glTF / GLB`, ext);
    }
    if (ext === "stl") format = "stl";
    else if (ext === "obj") format = "obj";
    else if (ext === "ply") format = "ply";
    else if (ext === "gltf" || ext === "glb") format = "gltf";
    else if (sniffed === "glb") format = "gltf";
    else if (sniffed === "ply") format = "ply";
    else if (sniffed === "stl-ascii" || sniffed === "stl-binary") format = "stl";
    else if (sniffed === "obj") format = "obj";
    if (!format) {
      const hint = ext ? `\u6269\u5C55\u540D ".${ext}" \u672A\u77E5` : "\u6587\u4EF6\u6CA1\u6709\u6269\u5C55\u540D";
      return fail("unknown", `\u65E0\u6CD5\u8BC6\u522B\u7684 3D \u6A21\u578B\u683C\u5F0F\uFF08${hint}\uFF0C\u5185\u5BB9\u4E5F\u4E0D\u662F STL/OBJ/PLY\uFF09`, ext);
    }
    try {
      let raw;
      if (format === "stl") raw = parseSTL(u8);
      else if (format === "obj") raw = parseOBJ(u8);
      else if (format === "ply") raw = parsePLY(u8);
      else raw = parseGltfMesh(u8);
      return {
        format: raw.format,
        variant: raw.variant,
        triangles: {
          positions: raw.positions,
          ...raw.normals ? { normals: raw.normals } : {},
          count: raw.triangleCount
        },
        bounds: { min: raw.bounds.min, max: raw.bounds.max },
        counts: { vertices: raw.vertexCount, triangles: raw.triangleCount },
        warnings: raw.warnings,
        meta: raw.meta
      };
    } catch (err) {
      return fail(format, err && err.message ? err.message : String(err), ext);
    }
  }
  function fail(format, message, ext) {
    return {
      format,
      triangles: { positions: new Float32Array(0), count: 0 },
      bounds: { min: [0, 0, 0], max: [0, 0, 0] },
      counts: { vertices: 0, triangles: 0 },
      warnings: [],
      meta: { extension: ext || "" },
      error: message
    };
  }
  var UNSUPPORTED;
  var init_detect3d = __esm({
    "src/vendor/model/detect3d.js"() {
      init_inject_globals();
      init_common();
      init_stl();
      init_obj();
      init_ply();
      init_gltf();
      UNSUPPORTED = {
        "3mf": "3MF",
        "3ds": "3DS",
        fbx: "FBX",
        dae: "DAE",
        off: "OFF",
        amf: "AMF",
        stp: "STEP",
        step: "STEP",
        iges: "IGES",
        x3d: "X3D",
        wrl: "VRML"
      };
    }
  });

  // src/vendor/model/renderer.js
  function buildScene(model) {
    const raw = model?.triangles?.positions ?? model?.positions ?? model;
    let positions;
    if (raw instanceof Float32Array) positions = raw;
    else if (Array.isArray(raw)) positions = Float32Array.from(raw);
    else if (ArrayBuffer.isView(raw)) positions = Float32Array.from(raw);
    else throw new TypeError("buildScene: model \u9700\u8981 triangles.positions \u6216 positions\uFF08Float32Array/\u6570\u7EC4\uFF09");
    if (positions.length === 0) throw new Error("buildScene: \u6A21\u578B\u4E0D\u542B\u4EFB\u4F55\u4E09\u89D2\u5F62");
    if (positions.length % 9 !== 0) {
      throw new Error(`buildScene: positions \u957F\u5EA6 ${positions.length} \u4E0D\u662F 9 \u7684\u6574\u6570\u500D\uFF0C\u65E0\u6CD5\u6309\u4E09\u89D2\u5F62\u6E32\u67D3`);
    }
    for (let i = 0; i < positions.length; i++) {
      if (!Number.isFinite(positions[i])) throw new Error("buildScene: \u6A21\u578B\u9876\u70B9\u5750\u6807\u5305\u542B NaN/Infinity");
    }
    const metrics = computeMeshMetrics(positions);
    return {
      positions,
      count: positions.length / 9,
      // 兼容 "scene.triangles" 形式的消费方
      triangles: { positions, count: positions.length / 9 },
      metrics,
      bounds: { min: metrics.min, max: metrics.max }
    };
  }
  function computeMeshMetrics(positions) {
    const b = boundsOf(positions);
    return {
      min: b.min,
      max: b.max,
      center: b.center,
      radius: b.radius,
      triangleCount: Math.floor(positions.length / 9),
      vertexCount: positions.length / 3
    };
  }
  function makeRotation(rotX, rotY) {
    const cx2 = Math.cos(rotX), sx = Math.sin(rotX);
    const cy = Math.cos(rotY), sy = Math.sin(rotY);
    return new Float32Array([
      cy,
      0,
      sy,
      sx * sy,
      cx2,
      -sx * cy,
      -cx2 * sy,
      sx,
      cx2 * cy
    ]);
  }
  function computeFit(metrics, width, height, options = {}) {
    const w = Math.max(1, Math.floor(Number(width) || 0));
    const h15 = Math.max(1, Math.floor(Number(height) || 0));
    const padding2 = options.fitPadding ?? 0.8;
    const radius = Math.max(metrics.radius || 0, 1e-6);
    return {
      width: w,
      height: h15,
      cx: w / 2,
      cy: h15 / 2,
      center: metrics.center.slice(),
      radius,
      scale: 1 / radius,
      dist: options.dist ?? 3,
      focal: Math.min(w, h15) * padding2,
      zoom: 1,
      padding: padding2
    };
  }
  function createCamera(viewState = {}, fit) {
    const rotX = viewState.rotX ?? -0.5;
    const rotY = viewState.rotY ?? 0.65;
    return {
      ...fit,
      rotX,
      rotY,
      zoom: clamp(viewState.zoom ?? 1, 0.05, 50),
      panX: viewState.panX ?? 0,
      panY: viewState.panY ?? 0,
      m: makeRotation(rotX, rotY)
    };
  }
  function projectPoint(camera, x, y, z) {
    const c = camera.center, s = camera.scale, m = camera.m;
    const px = (x - c[0]) * s;
    const py = (y - c[1]) * s;
    const pz = (z - c[2]) * s;
    const vx = m[0] * px + m[1] * py + m[2] * pz;
    const vy = m[3] * px + m[4] * py + m[5] * pz;
    const vz = m[6] * px + m[7] * py + m[8] * pz;
    const depth = camera.dist - vz;
    if (!(depth > 1e-4)) return null;
    const k = camera.focal * camera.zoom / depth;
    return { x: camera.cx + vx * k + camera.panX, y: camera.cy - vy * k + camera.panY, depth };
  }
  function projectVertices(positions, camera) {
    const n = Math.floor(positions.length / 3);
    const sx = new Float32Array(n);
    const sy = new Float32Array(n);
    const depth = new Float32Array(n);
    const valid = new Uint8Array(n);
    const [c0, c1, c2] = camera.center;
    const s = camera.scale;
    const m = camera.m;
    const m0 = m[0], m1 = m[1], m2 = m[2], m3 = m[3], m4 = m[4], m5 = m[5], m6 = m[6], m7 = m[7], m8 = m[8];
    const { dist, cx: cx2, cy, panX, panY } = camera;
    const fz = camera.focal * camera.zoom;
    for (let i = 0; i < n; i++) {
      const o = i * 3;
      const px = (positions[o] - c0) * s;
      const py = (positions[o + 1] - c1) * s;
      const pz = (positions[o + 2] - c2) * s;
      const vx = m0 * px + m1 * py + m2 * pz;
      const vy = m3 * px + m4 * py + m5 * pz;
      const vz = m6 * px + m7 * py + m8 * pz;
      const d = dist - vz;
      if (d > 1e-4) {
        const k = fz / d;
        sx[i] = cx2 + vx * k + panX;
        sy[i] = cy - vy * k + panY;
        depth[i] = d;
        valid[i] = 1;
      }
    }
    return { sx, sy, depth, valid, count: n };
  }
  function collectVisibleTriangles(scene, camera, projected, options = {}) {
    const positions = scene.positions ?? scene;
    const total = Math.floor(positions.length / 9);
    const { sx, sy, depth, valid } = projected;
    const stride = Math.max(1, Math.floor(options.stride ?? 1));
    const cull = options.cull !== false;
    const shadeLevels = Math.max(1, Math.floor(options.shadeLevels ?? 32));
    const light = normalizeVec(options.lightDir ?? [0.45, 0.8, 0.5]);
    const ambient = options.ambient ?? 0.3;
    const diffuse = options.diffuse ?? 0.7;
    const m = camera.m;
    const m0 = m[0], m1 = m[1], m2 = m[2], m3 = m[3], m4 = m[4], m5 = m[5], m6 = m[6], m7 = m[7], m8 = m[8];
    const [c0, c1, c2] = camera.center;
    const scale = camera.scale;
    const maxOut = Math.ceil(total / stride);
    const triIndex = new Uint32Array(maxOut);
    const depths = new Float32Array(maxOut);
    const shades = new Uint8Array(maxOut);
    let n = 0;
    let culled = 0;
    let clipped = 0;
    for (let t = 0; t < total; t += stride) {
      const i0 = t * 3, i1 = i0 + 1, i2 = i0 + 2;
      if (!valid[i0] || !valid[i1] || !valid[i2]) {
        clipped++;
        continue;
      }
      const o0 = i0 * 3, o1 = i1 * 3, o2 = i2 * 3;
      const ax = (positions[o0] - c0) * scale;
      const ay = (positions[o0 + 1] - c1) * scale;
      const az = (positions[o0 + 2] - c2) * scale;
      const e1x = (positions[o1] - c0) * scale - ax;
      const e1y = (positions[o1 + 1] - c1) * scale - ay;
      const e1z = (positions[o1 + 2] - c2) * scale - az;
      const e2x = (positions[o2] - c0) * scale - ax;
      const e2y = (positions[o2 + 1] - c1) * scale - ay;
      const e2z = (positions[o2 + 2] - c2) * scale - az;
      let nx = e1y * e2z - e1z * e2y;
      let ny = e1z * e2x - e1x * e2z;
      let nz = e1x * e2y - e1y * e2x;
      let vnx = m0 * nx + m1 * ny + m2 * nz;
      let vny = m3 * nx + m4 * ny + m5 * nz;
      let vnz = m6 * nx + m7 * ny + m8 * nz;
      if (cull && vnz <= 0) {
        culled++;
        continue;
      }
      const len = Math.hypot(vnx, vny, vnz);
      let intensity = ambient;
      if (len > 1e-12) {
        const d = (vnx * light[0] + vny * light[1] + vnz * light[2]) / len;
        intensity = ambient + diffuse * (d > 0 ? d : 0);
      }
      const shade = clamp(Math.round(intensity * shadeLevels), 0, shadeLevels);
      triIndex[n] = t;
      depths[n] = (depth[i0] + depth[i1] + depth[i2]) / 3;
      shades[n] = shade;
      n++;
    }
    return { triIndex, depths, shades, count: n, culled, clipped, total };
  }
  function sortTriangles(depths, count, buckets = 4096) {
    const order = new Uint32Array(count);
    if (count <= 0) return order;
    if (count === 1) {
      order[0] = 0;
      return order;
    }
    let min = Infinity, max = -Infinity;
    for (let i = 0; i < count; i++) {
      const d = depths[i];
      if (d < min) min = d;
      if (d > max) max = d;
    }
    const nb = Math.max(2, Math.min(buckets | 0, 1 << 20));
    if (!(max > min)) {
      for (let i = 0; i < count; i++) order[i] = i;
      return order;
    }
    const counts = new Int32Array(nb);
    const scale = (nb - 1) / (max - min);
    for (let i = 0; i < count; i++) {
      const b = nb - 1 - Math.floor((depths[i] - min) * scale);
      counts[b]++;
    }
    const starts = new Int32Array(nb);
    let acc = 0;
    for (let b = 0; b < nb; b++) {
      starts[b] = acc;
      acc += counts[b];
    }
    for (let i = 0; i < count; i++) {
      const b = nb - 1 - Math.floor((depths[i] - min) * scale);
      order[starts[b]++] = i;
    }
    return order;
  }
  function buildPalette(rgb = [150, 170, 200], levels = 32) {
    const out = new Array(levels + 1);
    for (let i = 0; i <= levels; i++) {
      const f = i / levels;
      const r = Math.round(rgb[0] * f);
      const g = Math.round(rgb[1] * f);
      const b = Math.round(rgb[2] * f);
      out[i] = `rgb(${r},${g},${b})`;
    }
    return out;
  }
  function buildDepthShadeBatches(depths, shades, count, options = {}) {
    const slices = Math.max(2, Math.floor(options.slices ?? 64));
    const levels = Math.max(1, Math.floor(options.shadeLevels ?? 32));
    if (count <= 0) return [];
    let min = Infinity, max = -Infinity;
    for (let i = 0; i < count; i++) {
      const d = depths[i];
      if (d < min) min = d;
      if (d > max) max = d;
    }
    const map = /* @__PURE__ */ new Map();
    const scale = max > min ? (slices - 1) / (max - min) : 0;
    for (let i = 0; i < count; i++) {
      const slice = max > min ? slices - 1 - Math.floor((depths[i] - min) * scale) : 0;
      const shade = clamp(shades[i], 0, levels);
      const key = slice * (levels + 1) + shade;
      let arr = map.get(key);
      if (!arr) {
        arr = [];
        map.set(key, arr);
      }
      arr.push(i);
    }
    const batches = [];
    for (const [key, arr] of map) {
      const slice = Math.floor(key / (levels + 1));
      const shade = key % (levels + 1);
      batches.push({ slice, shade, indices: Uint32Array.from(arr) });
    }
    batches.sort((a, b) => a.slice - b.slice || a.shade - b.shade);
    return batches;
  }
  function createModelView({ canvas, model, options = {} } = {}) {
    if (!canvas || typeof canvas.getContext !== "function") {
      throw new TypeError("createModelView: \u9700\u8981\u63D0\u4F9B canvas");
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("createModelView: \u65E0\u6CD5\u83B7\u53D6 canvas 2d \u4E0A\u4E0B\u6587");
    const opts = Object.assign({}, DEFAULT_OPTIONS, options);
    const viewState = {
      rotX: clamp(opts.initialRotX, -Math.PI / 2 + 1e-3, Math.PI / 2 - 1e-3),
      rotY: opts.initialRotY,
      zoom: 1,
      panX: 0,
      panY: 0
    };
    let scene = buildScene(model);
    let palette = buildPalette(opts.modelColor, opts.shadeLevels);
    let notice = "";
    let lastNoticeSent = "";
    let frames = 0;
    let disposed = false;
    let framePending = false;
    let rafHandle = 0;
    let lastStats = { triangles: scene.count, visible: 0, drawn: 0, culled: 0, clipped: 0, degraded: false, wireframe: false, batched: false };
    const removeFns = [];
    let drag = null;
    let dragRemovers = [];
    const raf = (cb) => {
      if (typeof globalThis.requestAnimationFrame === "function") return globalThis.requestAnimationFrame(cb);
      return globalThis.setTimeout(() => cb(Date.now()), 16);
    };
    const caf = (handle) => {
      if (typeof globalThis.cancelAnimationFrame === "function") globalThis.cancelAnimationFrame(handle);
      else globalThis.clearTimeout(handle);
    };
    function on(target, type, handler, extra) {
      if (!target || typeof target.addEventListener !== "function") return () => {
      };
      target.addEventListener(type, handler, extra);
      const off = () => target.removeEventListener(type, handler, extra);
      removeFns.push(off);
      return off;
    }
    function effectiveDpr() {
      if (opts.pixelRatio > 0) return opts.pixelRatio;
      const raw = typeof globalThis.devicePixelRatio === "number" ? globalThis.devicePixelRatio : 1;
      return clamp(raw, 0.5, 2);
    }
    function syncSize() {
      let cssW = Number(canvas.clientWidth) || 0;
      let cssH = Number(canvas.clientHeight) || 0;
      let dpr;
      if (cssW > 0 && cssH > 0) {
        dpr = effectiveDpr();
      } else {
        cssW = canvas.width || 0;
        cssH = canvas.height || 0;
        dpr = 1;
      }
      if (cssW <= 0 || cssH <= 0) return { w: 0, h: 0, dpr };
      const pxW = Math.max(1, Math.round(cssW * dpr));
      const pxH = Math.max(1, Math.round(cssH * dpr));
      if (canvas.width !== pxW) canvas.width = pxW;
      if (canvas.height !== pxH) canvas.height = pxH;
      return { w: cssW, h: cssH, dpr };
    }
    function currentCamera() {
      const size = syncSize();
      if (!size.w || !size.h) return null;
      const fit = computeFit(scene.metrics, size.w, size.h, opts);
      return createCamera(viewState, fit);
    }
    function drawGrid(camera) {
      const { min, max } = scene.metrics;
      const span = Math.max(max[0] - min[0], max[2] - min[2], scene.metrics.radius * 2, 1e-6);
      const step = span / 4;
      const y = min[1];
      const x0 = min[0] - (span - (max[0] - min[0])) / 2;
      const z0 = min[2] - (span - (max[2] - min[2])) / 2;
      ctx.strokeStyle = opts.gridColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i <= 8; i++) {
        const x = x0 + i * step;
        let a = projectPoint(camera, x, y, z0);
        let b = projectPoint(camera, x, y, z0 + span);
        if (a && b) {
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
        }
        const z = z0 + i * step;
        a = projectPoint(camera, x0, y, z);
        b = projectPoint(camera, x0 + span, y, z);
        if (a && b) {
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
        }
      }
      ctx.stroke();
    }
    function drawSolidSorted(camera, projected, visible, order) {
      const sx = projected.sx, sy = projected.sy;
      const triIndex = visible.triIndex;
      let last = -1;
      for (let k = 0; k < visible.count; k++) {
        const idx = order[k];
        const t = triIndex[idx];
        const shade = clamp(visible.shades[idx], 0, palette.length - 1);
        if (shade !== last) {
          ctx.fillStyle = palette[shade];
          last = shade;
        }
        const i0 = t * 3, i1 = i0 + 1, i2 = i0 + 2;
        ctx.beginPath();
        ctx.moveTo(sx[i0], sy[i0]);
        ctx.lineTo(sx[i1], sy[i1]);
        ctx.lineTo(sx[i2], sy[i2]);
        ctx.closePath();
        ctx.fill();
      }
    }
    function drawSolidBatched(camera, projected, visible) {
      const sx = projected.sx, sy = projected.sy;
      const triIndex = visible.triIndex;
      const batches = buildDepthShadeBatches(visible.depths, visible.shades, visible.count, {
        slices: opts.batchSlices,
        shadeLevels: opts.shadeLevels
      });
      let drawn = 0;
      for (let b = 0; b < batches.length; b++) {
        const batch = batches[b];
        ctx.fillStyle = palette[clamp(batch.shade, 0, palette.length - 1)];
        ctx.beginPath();
        const ids = batch.indices;
        for (let k = 0; k < ids.length; k++) {
          const t = triIndex[ids[k]];
          const i0 = t * 3, i1 = i0 + 1, i2 = i0 + 2;
          ctx.moveTo(sx[i0], sy[i0]);
          ctx.lineTo(sx[i1], sy[i1]);
          ctx.lineTo(sx[i2], sy[i2]);
          ctx.closePath();
        }
        ctx.fill();
        drawn += ids.length;
      }
      return drawn;
    }
    function drawWireframe(projected, visible) {
      const sx = projected.sx, sy = projected.sy;
      const triIndex = visible.triIndex;
      ctx.strokeStyle = opts.wireframeColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let k = 0; k < visible.count; k++) {
        const t = triIndex[k];
        const i0 = t * 3, i1 = i0 + 1, i2 = i0 + 2;
        ctx.moveTo(sx[i0], sy[i0]);
        ctx.lineTo(sx[i1], sy[i1]);
        ctx.lineTo(sx[i2], sy[i2]);
        ctx.closePath();
      }
      ctx.stroke();
    }
    function drawNotice(w, h15) {
      if (!notice) return;
      ctx.fillStyle = "rgba(0,0,0,0.55)";
      const pad = 8;
      ctx.font = "12px sans-serif";
      const textW = (typeof ctx.measureText === "function" ? ctx.measureText(notice).width : notice.length * 6) + pad * 2;
      ctx.fillRect(8, h15 - 30, Math.min(textW, w - 16), 22);
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.fillText(notice, 8 + pad, h15 - 14);
    }
    function drawFrame() {
      if (disposed) return false;
      const size = syncSize();
      if (!size.w || !size.h) return false;
      frames++;
      ctx.setTransform(size.dpr, 0, 0, size.dpr, 0, 0);
      if (opts.background) {
        ctx.fillStyle = opts.background;
        ctx.fillRect(0, 0, size.w, size.h);
      } else {
        ctx.clearRect(0, 0, size.w, size.h);
      }
      const fit = computeFit(scene.metrics, size.w, size.h, opts);
      const camera = createCamera(viewState, fit);
      if (opts.grid) drawGrid(camera);
      let stride = 1;
      let degraded = false;
      if (scene.count > opts.maxTriangles) {
        degraded = true;
        stride = Math.ceil(scene.count / opts.maxTriangles);
      }
      const projected = projectVertices(scene.positions, camera);
      const visible = collectVisibleTriangles(scene, camera, projected, {
        stride,
        cull: opts.cull,
        shadeLevels: opts.shadeLevels,
        lightDir: opts.lightDir,
        ambient: opts.ambient,
        diffuse: opts.diffuse
      });
      const wireframe = !!opts.wireframe && !degraded;
      const batched = visible.count > opts.batchThreshold;
      let drawn = 0;
      if (batched) {
        drawn = drawSolidBatched(camera, projected, visible);
      } else {
        const order = sortTriangles(visible.depths, visible.count);
        drawSolidSorted(camera, projected, visible, order);
        drawn = visible.count;
      }
      if (wireframe) drawWireframe(projected, visible);
      const sampled = stride > 1 ? Math.ceil(scene.count / stride) : scene.count;
      if (degraded) {
        notice = `\u6A21\u578B\u8F83\u5927\uFF1A${scene.count} \u4E2A\u4E09\u89D2\u5F62\uFF0C\u5DF2\u62BD\u6837\u663E\u793A\u7EA6 ${sampled} \u4E2A\uFF08\u7EBF\u6846\u5DF2\u5173\u95ED\uFF09`;
      } else {
        notice = "";
      }
      drawNotice(size.w, size.h);
      lastStats = {
        triangles: scene.count,
        sampled,
        visible: visible.count,
        drawn,
        culled: visible.culled,
        clipped: visible.clipped,
        degraded,
        batched,
        wireframe,
        stride,
        frames
      };
      if (notice && notice !== lastNoticeSent && typeof opts.onNotice === "function") {
        lastNoticeSent = notice;
        opts.onNotice(notice);
      }
      if (typeof opts.onFrame === "function") opts.onFrame(lastStats);
      return true;
    }
    function requestRender() {
      if (disposed || framePending) return;
      framePending = true;
      rafHandle = raf(() => {
        framePending = false;
        rafHandle = 0;
        drawFrame();
      });
    }
    function renderNow() {
      if (disposed) return false;
      return drawFrame();
    }
    function localPoint(ev) {
      const rect = typeof canvas.getBoundingClientRect === "function" ? canvas.getBoundingClientRect() : null;
      const left = rect ? rect.left : 0;
      const top = rect ? rect.top : 0;
      return { x: (ev.clientX ?? 0) - left, y: (ev.clientY ?? 0) - top };
    }
    function attachDrag() {
      const target = typeof globalThis.window !== "undefined" && globalThis.window && typeof globalThis.window.addEventListener === "function" ? globalThis.window : canvas;
      const move = (ev) => onPointerMove(ev);
      const up = (ev) => onPointerUp(ev);
      target.addEventListener("pointermove", move);
      target.addEventListener("pointerup", up);
      target.addEventListener("pointercancel", up);
      dragRemovers = [
        () => target.removeEventListener("pointermove", move),
        () => target.removeEventListener("pointerup", up),
        () => target.removeEventListener("pointercancel", up)
      ];
    }
    function detachDrag() {
      for (const off of dragRemovers) off();
      dragRemovers = [];
    }
    function onPointerDown(ev) {
      if (disposed) return;
      if (typeof ev.preventDefault === "function") ev.preventDefault();
      const point = localPoint(ev);
      const pan = ev.button === 2 || ev.button === 1 || ev.shiftKey === true;
      drag = { pan, lastX: point.x, lastY: point.y, pointerId: ev.pointerId };
      if (typeof canvas.setPointerCapture === "function" && ev.pointerId !== void 0) {
        try {
          canvas.setPointerCapture(ev.pointerId);
        } catch (_) {
        }
      }
      attachDrag();
    }
    function onPointerMove(ev) {
      if (!drag || disposed) return;
      if (typeof ev.preventDefault === "function") ev.preventDefault();
      const point = localPoint(ev);
      const dx = point.x - drag.lastX;
      const dy = point.y - drag.lastY;
      drag.lastX = point.x;
      drag.lastY = point.y;
      if (drag.pan) {
        viewState.panX += dx;
        viewState.panY += dy;
      } else {
        viewState.rotY += dx * opts.orbitSpeed;
        viewState.rotX = clamp(viewState.rotX + dy * opts.orbitSpeed, -Math.PI / 2 + 1e-3, Math.PI / 2 - 1e-3);
      }
      requestRender();
    }
    function onPointerUp(ev) {
      if (!drag) return;
      drag = null;
      detachDrag();
      if (ev && ev.pointerId !== void 0 && typeof canvas.releasePointerCapture === "function") {
        try {
          canvas.releasePointerCapture(ev.pointerId);
        } catch (_) {
        }
      }
      requestRender();
    }
    function onWheel(ev) {
      if (disposed) return;
      if (typeof ev.preventDefault === "function") ev.preventDefault();
      const delta = ev.deltaY || ev.deltaX || 0;
      const factor = Math.exp(-delta * opts.zoomSpeed);
      viewState.zoom = clamp(viewState.zoom * factor, opts.minZoom, opts.maxZoom);
      requestRender();
    }
    function onContextMenu(ev) {
      if (typeof ev.preventDefault === "function") ev.preventDefault();
    }
    function onDoubleClick() {
      resetView();
    }
    function resetView() {
      viewState.rotX = clamp(opts.initialRotX, -Math.PI / 2 + 1e-3, Math.PI / 2 - 1e-3);
      viewState.rotY = opts.initialRotY;
      viewState.zoom = 1;
      viewState.panX = 0;
      viewState.panY = 0;
      requestRender();
    }
    on(canvas, "pointerdown", onPointerDown);
    on(canvas, "wheel", onWheel, { passive: false });
    on(canvas, "contextmenu", onContextMenu);
    on(canvas, "dblclick", onDoubleClick);
    if (canvas.style && typeof canvas.style === "object" && "touchAction" in canvas.style) {
      canvas.style.touchAction = "none";
    }
    let resizeObserver = null;
    if (opts.observeResize && typeof globalThis.ResizeObserver === "function") {
      resizeObserver = new globalThis.ResizeObserver(() => requestRender());
      resizeObserver.observe(canvas);
    } else if (typeof globalThis.window !== "undefined" && globalThis.window && typeof globalThis.window.addEventListener === "function") {
      on(globalThis.window, "resize", requestRender);
    }
    const api = {
      setModel(nextModel) {
        if (disposed) return;
        scene = buildScene(nextModel);
        lastStats = { ...lastStats, triangles: scene.count };
        requestRender();
      },
      setOptions(partial) {
        if (disposed || !partial) return;
        Object.assign(opts, partial);
        if (partial.modelColor) palette = buildPalette(opts.modelColor, opts.shadeLevels);
        requestRender();
      },
      setWireframe(enabled) {
        if (disposed) return;
        opts.wireframe = !!enabled;
        requestRender();
      },
      resetView,
      requestRender,
      renderNow,
      resize() {
        requestRender();
      },
      getState() {
        return { ...viewState };
      },
      getInfo() {
        return { ...lastStats, frames };
      },
      getNotice() {
        return notice;
      },
      destroy() {
        if (disposed) return;
        disposed = true;
        if (framePending && rafHandle) caf(rafHandle);
        framePending = false;
        rafHandle = 0;
        detachDrag();
        drag = null;
        for (const off of removeFns) off();
        removeFns.length = 0;
        if (resizeObserver) {
          resizeObserver.disconnect();
          resizeObserver = null;
        }
      }
    };
    requestRender();
    return api;
  }
  function normalizeVec(v) {
    const len = Math.hypot(v[0], v[1], v[2]);
    if (!(len > 1e-12)) return [0, 0, 1];
    return [v[0] / len, v[1] / len, v[2] / len];
  }
  var DEFAULT_OPTIONS, clamp;
  var init_renderer = __esm({
    "src/vendor/model/renderer.js"() {
      init_inject_globals();
      init_common();
      DEFAULT_OPTIONS = {
        background: "#11161d",
        grid: true,
        gridColor: "rgba(255,255,255,0.08)",
        modelColor: [150, 170, 200],
        wireframe: false,
        wireframeColor: "rgba(255,255,255,0.22)",
        cull: true,
        // 背面剔除（默认按 CCW 逆时针为正面）
        lightDir: [0.45, 0.8, 0.5],
        // 视空间方向光
        ambient: 0.3,
        diffuse: 0.7,
        shadeLevels: 32,
        fitPadding: 0.8,
        // 自动适配留白：focal = min(w,h)*fitPadding
        dist: 3,
        // 相机在归一化空间中的距离（半径为 1）
        initialRotX: -0.5,
        initialRotY: 0.65,
        orbitSpeed: 8e-3,
        // rad / px
        zoomSpeed: 14e-4,
        minZoom: 0.15,
        maxZoom: 12,
        batchThreshold: 2e4,
        // 可见三角形超过该值 → 批量化绘制
        batchSlices: 64,
        // 批量化绘制时的深度切片数
        maxTriangles: 3e5,
        // 超过 → 降级（抽样 + 关线框 + 提示）
        pixelRatio: 0,
        // 0 = 自动取 devicePixelRatio（上限 2）
        observeResize: true,
        onNotice: null,
        // (message: string) => void，降级提示
        onFrame: null
        // (stats) => void，每帧绘制完回调（调试/统计用）
      };
      clamp = (v, lo, hi) => v < lo ? lo : v > hi ? hi : v;
    }
  });

  // src/ui/preview-unavailable.js
  function PreviewUnavailable({ standalone = false } = {}) {
    return h(
      "p",
      { className: "dwe-preview-hint dwe-preview-unavailable", role: "status" },
      standalone ? "\u65E0\u6CD5\u5728\u6B64\u9884\u89C8\u6B64\u6587\u4EF6\uFF0C\u53EF\u8FD4\u56DE\u6587\u4EF6\u7BA1\u7406\u5668\u53F3\u51FB\u9009\u62E9\u201C\u4F7F\u7528\u672C\u673A\u7A0B\u5E8F\u8FD0\u884C\u201D\u3002" : "\u65E0\u6CD5\u9884\u89C8\u6B64\u6587\u4EF6\uFF0C\u53EF\u5728\u53F3\u952E\u83DC\u5355\u9009\u62E9\u201C\u4F7F\u7528\u672C\u673A\u7A0B\u5E8F\u8FD0\u884C\u201D"
    );
  }
  var h;
  var init_preview_unavailable = __esm({
    "src/ui/preview-unavailable.js"() {
      init_inject_globals();
      h = react.createElement;
    }
  });

  // src/audio-types.js
  function audioType(path) {
    const extension = /\.([a-z0-9]+)$/i.exec(path)?.[1].toLowerCase();
    return Object.hasOwn(audioTypes, extension) ? audioTypes[extension] : void 0;
  }
  function isAudioFile(path) {
    return Boolean(audioType(path)) || /\.(?:ac3|aif|aifc|aiff|alac|amr|ape|au|caf|dts|m4b|m4p|mid|midi|mka|mp2|spx|weba|wma|wv)$/i.test(path);
  }
  var audioTypes;
  var init_audio_types = __esm({
    "src/audio-types.js"() {
      init_inject_globals();
      audioTypes = {
        mp3: "audio/mpeg",
        wav: "audio/wav",
        ogg: "audio/ogg",
        oga: "audio/ogg",
        m4a: "audio/mp4",
        aac: "audio/aac",
        flac: "audio/flac",
        opus: "audio/ogg"
      };
    }
  });

  // src/thumbnail-types.js
  function thumbnailType(path) {
    const extension = /\.([a-z0-9]+)$/i.exec(path)?.[1].toLowerCase();
    return imageExtensions.get(extension) ?? videoExtensions.get(extension);
  }
  var imageExtensions, videoExtensions;
  var init_thumbnail_types = __esm({
    "src/thumbnail-types.js"() {
      init_inject_globals();
      imageExtensions = /* @__PURE__ */ new Map([
        ["png", "image/png"],
        ["jpg", "image/jpeg"],
        ["jpeg", "image/jpeg"],
        ["webp", "image/webp"],
        ["gif", "image/gif"],
        ["bmp", "image/bmp"],
        ["ico", "image/x-icon"],
        ["avif", "image/avif"],
        ["apng", "image/apng"],
        ["jfif", "image/jpeg"],
        ["heic", "image/heic"],
        ["heif", "image/heif"],
        ["tif", "image/tiff"],
        ["tiff", "image/tiff"]
      ]);
      videoExtensions = /* @__PURE__ */ new Map([
        ["mp4", "video/mp4"],
        ["m4v", "video/mp4"],
        ["webm", "video/webm"],
        ["mov", "video/quicktime"],
        ["mkv", "video/x-matroska"],
        ["ogv", "video/ogg"],
        ["avi", "video/x-msvideo"],
        ["wmv", "video/x-ms-wmv"],
        ["mpeg", "video/mpeg"],
        ["mpg", "video/mpeg"],
        ["3gp", "video/3gpp"]
      ]);
    }
  });

  // src/ui/interface-icon-assets.js
  var interfaceIconAssets;
  var init_interface_icon_assets = __esm({
    "src/ui/interface-icon-assets.js"() {
      init_inject_globals();
      interfaceIconAssets = {
        "audio-file": {
          "viewBox": "-4.25 -5 42.5 50",
          "markup": '<g clip-path="url(#clip0_125_123)">\n<path d="M34 34V11.8908C34 10.3556 33.4115 8.87885 32.3557 7.76437L26.7749 1.87353C25.6418 0.677487 24.0668 0 22.4192 0H6C2.68629 0 0 2.68629 0 6V34C0 37.3137 2.68629 40 6 40H28C31.3137 40 34 37.3137 34 34Z" fill="#FF387E"/>\n<g clip-path="url(#clip1_125_123)">\n<path d="M22.9838 14.6489C22.666 14.3852 22.294 14.1948 21.8944 14.0911C21.4947 13.9874 21.0771 13.973 20.6713 14.0489L14.9288 15.1251C14.1407 15.2729 13.4292 15.6915 12.9172 16.3085C12.4052 16.9255 12.125 17.7021 12.125 18.5039V24.0882C11.9213 24.0324 11.7112 24.0028 11.5 24.0001C11.0055 24.0001 10.5222 24.1467 10.1111 24.4214C9.69995 24.6961 9.37952 25.0866 9.1903 25.5434C9.00108 26.0002 8.95157 26.5029 9.04804 26.9878C9.1445 27.4728 9.3826 27.9182 9.73223 28.2679C10.0819 28.6175 10.5273 28.8556 11.0123 28.9521C11.4972 29.0485 11.9999 28.999 12.4567 28.8098C12.9135 28.6206 13.304 28.3002 13.5787 27.889C13.8534 27.4779 14 26.9946 14 26.5001V21.5001C14.0001 21.2814 14.0766 21.0697 14.2163 20.9014C14.356 20.7332 14.5501 20.6191 14.765 20.5789L21.7544 19.2664C21.7995 19.2567 21.8462 19.2577 21.8909 19.2692C21.9356 19.2807 21.977 19.3024 22.0119 19.3326C22.0475 19.3621 22.0761 19.3992 22.0957 19.4411C22.1153 19.4831 22.1253 19.5288 22.125 19.5751V22.2132C21.6209 22.0839 21.0891 22.1155 20.6038 22.3034C20.1186 22.4914 19.7042 22.8264 19.4188 23.2615C19.1334 23.6966 18.9911 24.2101 19.012 24.7301C19.0329 25.25 19.2158 25.7505 19.5352 26.1613C19.8546 26.5721 20.2945 26.8728 20.7932 27.0213C21.292 27.1697 21.8247 27.1585 22.3168 26.9892C22.8088 26.8199 23.2356 26.501 23.5375 26.0771C23.8393 25.6532 24.001 25.1455 24 24.6251V16.8126C24.0005 16.3994 23.9096 15.9911 23.7339 15.6171C23.5582 15.243 23.3021 14.9124 22.9838 14.6489V14.6489ZM21.4094 17.4245L14.4194 18.7357C14.2768 18.7643 14.1365 18.8038 14 18.8539V18.5039C14 18.1395 14.1274 17.7865 14.3601 17.5061C14.5928 17.2257 14.9162 17.0354 15.2744 16.9682L21.015 15.892C21.1503 15.8667 21.2895 15.8714 21.4228 15.906C21.556 15.9405 21.68 16.004 21.786 16.0919C21.892 16.1798 21.9773 16.2899 22.0358 16.4145C22.0944 16.539 22.1249 16.675 22.125 16.8126V17.4226C21.888 17.3842 21.6462 17.3848 21.4094 17.4245V17.4245Z" fill="#FFC8DC"/>\n</g>\n<path d="M24.6796 11.2237C23.5809 11.2196 22.6912 10.3299 22.6871 9.23114L22.6602 2.02682C22.6535 0.241422 24.8119 -0.657339 26.0744 0.605138L33.3056 7.83636C34.5681 9.09883 33.6693 11.2572 31.8839 11.2506L24.6796 11.2237Z" fill="#FF87B1"/>\n</g>\n<defs>\n<clipPath id="clip0_125_123">\n<rect width="34" height="40" fill="white"/>\n</clipPath>\n<clipPath id="clip1_125_123">\n<rect width="15" height="15" fill="white" transform="translate(9 14)"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_125_123",
            "clip1_125_123"
          ]
        },
        "back": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<g clip-path="url(#clip0_176_5059)">\n<path d="M25.8932 37C25.7177 37.0011 25.5438 36.9674 25.3813 36.9011C25.2189 36.8347 25.0711 36.737 24.9465 36.6134L14.0532 25.7201C13.4323 25.1008 12.9398 24.3651 12.6037 23.5552C12.2676 22.7452 12.0946 21.877 12.0946 21.0001C12.0946 20.1232 12.2676 19.2549 12.6037 18.445C12.9398 17.635 13.4323 16.8993 14.0532 16.2801L24.9465 5.38675C25.0708 5.26243 25.2184 5.16382 25.3809 5.09654C25.5433 5.02926 25.7174 4.99463 25.8932 4.99463C26.069 4.99463 26.2431 5.02926 26.4055 5.09654C26.568 5.16382 26.7155 5.26243 26.8399 5.38675C26.9642 5.51107 27.0628 5.65866 27.1301 5.82108C27.1973 5.98351 27.232 6.1576 27.232 6.33342C27.232 6.50923 27.1973 6.68332 27.1301 6.84575C27.0628 7.00818 26.9642 7.15576 26.8399 7.28008L15.9465 18.1734C15.1975 18.9234 14.7767 19.9401 14.7767 21.0001C14.7767 22.0601 15.1975 23.0767 15.9465 23.8267L26.8399 34.72C26.9648 34.844 27.064 34.9915 27.1317 35.1539C27.1994 35.3164 27.2343 35.4907 27.2343 35.6667C27.2343 35.8427 27.1994 36.017 27.1317 36.1795C27.064 36.342 26.9648 36.4894 26.8399 36.6134C26.7153 36.737 26.5675 36.8347 26.4051 36.9011C26.2426 36.9674 26.0687 37.0011 25.8932 37Z" fill="currentColor"/>\n</g>\n<defs>\n<clipPath id="clip0_176_5059">\n<rect width="32" height="32" fill="white" transform="translate(3 5)"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_176_5059"
          ]
        },
        "chevron": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<path d="M28.437 21.5389C29.2826 22.3294 29.2826 23.6706 28.437 24.4611L17.6157 34.5763C16.3377 35.7709 14.25 34.8647 14.25 33.1152L14.25 12.8848C14.25 11.1353 16.3377 10.229 17.6158 11.4237L28.437 21.5389Z" fill="var(--dwe-icon-muted, #A69F9D)"/>'
        },
        "close": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<path d="M9.91669 9.91675L32.0834 32.0834" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M32.0833 9.91675L9.91665 32.0834" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>'
        },
        "copy": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<g clip-path="url(#clip0_149_112)">\n<path d="M22.9585 32.1667C24.8917 32.1644 26.745 31.3954 28.112 30.0285C29.4789 28.6615 30.2479 26.8082 30.2502 24.875V12.1044C30.2525 11.3378 30.1026 10.5785 29.8092 9.87026C29.5158 9.16207 29.0847 8.51915 28.541 7.97878L25.2715 4.70919C24.7311 4.16549 24.0882 3.73445 23.38 3.44105C22.6718 3.14766 21.9124 2.99776 21.1458 3.00003H14.2085C12.2754 3.00234 10.4221 3.77131 9.05511 5.13826C7.68816 6.50521 6.91919 8.35853 6.91687 10.2917V24.875C6.91919 26.8082 7.68816 28.6615 9.05511 30.0285C10.4221 31.3954 12.2754 32.1644 14.2085 32.1667H22.9585ZM9.83354 24.875V10.2917C9.83354 9.13137 10.2945 8.01857 11.1149 7.1981C11.9354 6.37763 13.0482 5.91669 14.2085 5.91669C14.2085 5.91669 21.3821 5.93711 21.5002 5.95169V8.83336C21.5002 9.60691 21.8075 10.3488 22.3545 10.8958C22.9015 11.4427 23.6433 11.75 24.4169 11.75H27.2985C27.3131 11.8682 27.3335 24.875 27.3335 24.875C27.3335 26.0353 26.8726 27.1481 26.0521 27.9686C25.2317 28.7891 24.1189 29.25 22.9585 29.25H14.2085C13.0482 29.25 11.9354 28.7891 11.1149 27.9686C10.2945 27.1481 9.83354 26.0353 9.83354 24.875V24.875ZM36.0835 14.6667V30.7084C36.0812 32.6415 35.3123 34.4948 33.9453 35.8618C32.5784 37.2287 30.725 37.9977 28.7919 38H15.6669C15.2801 38 14.9092 37.8464 14.6357 37.5729C14.3622 37.2994 14.2085 36.9285 14.2085 36.5417C14.2085 36.1549 14.3622 35.784 14.6357 35.5105C14.9092 35.237 15.2801 35.0834 15.6669 35.0834H28.7919C29.9522 35.0834 31.065 34.6224 31.8855 33.802C32.7059 32.9815 33.1669 31.8687 33.1669 30.7084V14.6667C33.1669 14.2799 33.3205 13.909 33.594 13.6355C33.8675 13.362 34.2384 13.2084 34.6252 13.2084C35.012 13.2084 35.3829 13.362 35.6564 13.6355C35.9299 13.909 36.0835 14.2799 36.0835 14.6667Z" fill="currentColor"/>\n</g>\n<defs>\n<clipPath id="clip0_149_112">\n<rect width="35" height="35" fill="white" transform="translate(4 3)"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_149_112"
          ]
        },
        "cut": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<g clip-path="url(#clip0_120_13186)">\n<path d="M30.3333 23.251C29.2359 23.2585 28.1578 23.5492 27.1973 24.0966L22.7333 18.576L32.6893 6.25602C32.9056 5.97482 33.0068 5.61753 32.9711 5.26046C32.9354 4.90339 32.7658 4.57487 32.4984 4.34507C32.231 4.11527 31.887 4.00242 31.54 4.03062C31.193 4.05883 30.8705 4.22585 30.6413 4.49602L20.9999 16.4283L11.3573 4.49602C11.1281 4.22585 10.8055 4.05883 10.4585 4.03062C10.1115 4.00242 9.76759 4.11527 9.50019 4.34507C9.23278 4.57487 9.06312 4.90339 9.02745 5.26046C8.99178 5.61753 9.09293 5.97482 9.30928 6.25602L19.2666 18.576L14.8026 24.0966C13.8419 23.5498 12.7639 23.2592 11.6666 23.251C10.3481 23.251 9.05914 23.6542 7.96281 24.4097C6.86648 25.1651 6.012 26.2388 5.50742 27.4951C5.00283 28.7513 4.87081 30.1336 5.12804 31.4673C5.38528 32.8009 6.02022 34.0259 6.95257 34.9874C7.88492 35.9489 9.0728 36.6036 10.366 36.8689C11.6592 37.1342 12.9997 36.998 14.2178 36.4777C15.436 35.9573 16.4772 35.0762 17.2097 33.9456C17.9423 32.815 18.3333 31.4858 18.3333 30.126C18.3256 28.5723 17.8024 27.068 16.8506 25.8635L20.9999 20.7238L25.1479 25.8635C24.1974 27.0686 23.6747 28.5726 23.6666 30.126C23.6666 31.4858 24.0576 32.815 24.7901 33.9456C25.5227 35.0762 26.5639 35.9573 27.7821 36.4777C29.0002 36.998 30.3407 37.1342 31.6339 36.8689C32.9271 36.6036 34.115 35.9489 35.0473 34.9874C35.9797 34.0259 36.6146 32.8009 36.8718 31.4673C37.1291 30.1336 36.9971 28.7513 36.4925 27.4951C35.9879 26.2388 35.1334 25.1651 34.0371 24.4097C32.9408 23.6542 31.6518 23.251 30.3333 23.251V23.251ZM11.6666 34.251C10.8755 34.251 10.1021 34.0091 9.44433 33.5558C8.78654 33.1026 8.27384 32.4583 7.97109 31.7046C7.66834 30.9508 7.58913 30.1214 7.74347 29.3213C7.89781 28.5211 8.27878 27.7861 8.83819 27.2092C9.3976 26.6323 10.1103 26.2394 10.8863 26.0803C11.6622 25.9211 12.4664 26.0028 13.1973 26.315C13.9283 26.6272 14.553 27.1559 14.9925 27.8343C15.432 28.5126 15.6666 29.3102 15.6666 30.126C15.6666 31.22 15.2452 32.2692 14.495 33.0428C13.7449 33.8164 12.7275 34.251 11.6666 34.251ZM30.3333 34.251C29.5422 34.251 28.7688 34.0091 28.111 33.5558C27.4532 33.1026 26.9405 32.4583 26.6378 31.7046C26.335 30.9508 26.2558 30.1214 26.4101 29.3213C26.5645 28.5211 26.9454 27.7861 27.5049 27.2092C28.0643 26.6323 28.777 26.2394 29.5529 26.0803C30.3288 25.9211 31.1331 26.0028 31.864 26.315C32.5949 26.6272 33.2196 27.1559 33.6592 27.8343C34.0987 28.5126 34.3333 29.3102 34.3333 30.126C34.3333 31.22 33.9119 32.2692 33.1617 33.0428C32.4116 33.8164 31.3941 34.251 30.3333 34.251Z" fill="currentColor"/>\n</g>\n<defs>\n<clipPath id="clip0_120_13186">\n<rect width="32" height="33" fill="white" transform="translate(5 4)"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_120_13186"
          ]
        },
        "delete": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<path d="M9 10L11.7273 38H30.2727L33 10" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>\n<line x1="6.5" y1="8.5" x2="35.5" y2="8.5" stroke-width="3" stroke-linecap="round" stroke="currentColor"/>\n<path d="M18.103 15.3331C18.0436 14.5068 17.325 13.8735 16.4978 13.9185C15.6706 13.9635 15.0481 14.6698 15.1074 15.4962L16.6052 15.4146L18.103 15.3331ZM16.2424 31.3104C16.3017 32.1367 17.0204 32.7701 17.8476 32.7251C18.6748 32.6801 19.2973 31.9737 19.238 31.1474L17.7402 31.2289L16.2424 31.3104ZM16.6052 15.4146L15.1074 15.4962L16.2424 31.3104L17.7402 31.2289L19.238 31.1474L18.103 15.3331L16.6052 15.4146Z" fill="currentColor"/>\n<path d="M24.0969 15.3331C24.1562 14.5068 24.8748 13.8735 25.702 13.9185C26.5293 13.9635 27.1518 14.6698 27.0924 15.4962L25.5947 15.4146L24.0969 15.3331ZM25.9574 31.3104C25.8981 32.1367 25.1794 32.7701 24.3522 32.7251C23.525 32.6801 22.9025 31.9737 22.9618 31.1474L24.4596 31.2289L25.9574 31.3104ZM25.5947 15.4146L27.0924 15.4962L25.9574 31.3104L24.4596 31.2289L22.9618 31.1474L24.0969 15.3331L25.5947 15.4146Z" fill="currentColor"/>\n<rect x="15" y="4" width="12" height="4" rx="2" fill="currentColor"/>'
        },
        "dock-to-sidebar": {
          "viewBox": "0 0 16 16",
          "markup": '<g stroke="currentColor" stroke-width="1">\n    <path d="M13.5 1.5H2.5C1.94772 1.5 1.5 1.94772 1.5 2.5V13.5C1.5 14.0523 1.94772 14.5 2.5 14.5H13.5C14.0523 14.5 14.5 14.0523 14.5 13.5V2.5C14.5 1.94772 14.0523 1.5 13.5 1.5Z"/>\n    <path d="M5.5 1.5V14.5"/>\n  </g>'
        },
        "drive": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<rect x="4" y="21.5" width="34" height="10" rx="4.5" stroke-width="3" stroke="currentColor"/>\n<rect x="7" y="24.5" width="6" height="4" rx="2" fill="var(--dsw-alias-state-success-primary, #3a8a35)"/>\n<path d="M4 25L8.5 12.8125C8.95 11.875 10.3 10 12.1 10H22" stroke-width="3" stroke-linecap="round" stroke="currentColor"/>\n<path d="M38 25L33.5 12.8125C33.05 11.875 31.7 10 29.9 10H20" stroke-width="3" stroke-linecap="round" stroke="currentColor"/>'
        },
        "edit": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<path d="M35.4167 16.5L17.8383 34.0784C17.0881 34.8285 16.0707 35.2499 15.0098 35.2499H8.75V28.9901C8.75 27.9292 9.17143 26.9118 9.92158 26.1616L27.5001 8.58325" stroke-width="2" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M34.875 17.0417C37.0611 14.8556 37.0611 11.3112 34.875 9.12508L34.7499 9C32.6329 6.88295 29.2005 6.88295 27.0834 9" stroke-width="2" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<line x1="27.4142" y1="14" x2="30" y2="16.5858" stroke-width="2" stroke-linecap="round" stroke="var(--dwe-icon-ink, #270700)"/>'
        },
        "external": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<path d="M33 22.4333V31.8485C33 33.4242 31.7692 35 29.7178 35H10.2822C8.23084 35 7 33.8182 7 31.8485V12.4878C7 10.5854 8.03938 9 10.811 9H14.3903C16.1226 9 17.1619 9.63415 18.2013 10.5854L20.2801 12.4878" stroke-width="2" stroke-linecap="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M33.5 8.6665L19.4167 22.7498" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M35.6667 17.3333C35.6667 8.66667 35.5951 8.59511 34.5834 7.58333C33.5716 6.57155 33.5 6.5 25.375 6.5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>'
        },
        "favorites-edit": {
          "viewBox": "-5.125 -5.125 51.25 51.25",
          "markup": '<path d="M27.8334 29.1045L9.50004 29.1045" stroke-width="2" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M30.125 31.855C30.4861 31.855 30.8437 31.7838 31.1774 31.6456C31.511 31.5074 31.8142 31.3049 32.0695 31.0495C32.3249 30.7942 32.5275 30.491 32.6657 30.1574C32.8039 29.8237 32.875 29.4661 32.875 29.105C32.875 28.7438 32.8039 28.3862 32.6657 28.0526C32.5275 27.719 32.3249 27.4158 32.0695 27.1604C31.8142 26.9051 31.511 26.7025 31.1774 26.5643C30.8437 26.4261 30.4861 26.355 30.125 26.355C29.7639 26.355 29.4063 26.4261 29.0726 26.5643C28.739 26.7025 28.4358 26.9051 28.1805 27.1604C27.9251 27.4158 27.7225 27.719 27.5843 28.0526C27.4461 28.3862 27.375 28.7438 27.375 29.105C27.375 29.4661 27.4461 29.8237 27.5843 30.1574C27.7225 30.491 27.9251 30.7942 28.1805 31.0495C28.4358 31.3049 28.739 31.5074 29.0726 31.6456C29.4063 31.7838 29.7639 31.855 30.125 31.855L30.125 31.855Z" stroke-width="2" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M32.875 20.5L23.25 20.5" stroke-width="2" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M19.125 20.5L9.5 20.5" stroke-width="2" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M21.4166 23.25C21.7778 23.25 22.1354 23.1789 22.469 23.0407C22.8027 22.9025 23.1058 22.6999 23.3612 22.4445C23.6165 22.1892 23.8191 21.886 23.9573 21.5524C24.0955 21.2187 24.1666 20.8611 24.1666 20.5C24.1666 20.1389 24.0955 19.7813 23.9573 19.4476C23.8191 19.114 23.6165 18.8108 23.3612 18.5555C23.1058 18.3001 22.8027 18.0975 22.469 17.9593C22.1354 17.8211 21.7778 17.75 21.4166 17.75C21.0555 17.75 20.6979 17.8211 20.3642 17.9593C20.0306 18.0975 19.7274 18.3001 19.4721 18.5555C19.2167 18.8108 19.0142 19.114 18.876 19.4476C18.7378 19.7813 18.6666 20.1389 18.6666 20.5C18.6666 20.8611 18.7378 21.2187 18.876 21.5524C19.0142 21.886 19.2167 22.1892 19.4721 22.4445C19.7274 22.6999 20.0306 22.9025 20.3642 23.0407C20.6979 23.1789 21.0555 23.25 21.4166 23.25L21.4166 23.25Z" stroke-width="2" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M32.875 12.0728L15 12.0728" stroke-width="2" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M12.25 14.8228C12.6111 14.8228 12.9687 14.7516 13.3024 14.6134C13.636 14.4752 13.9392 14.2727 14.1945 14.0173C14.4499 13.7619 14.6525 13.4588 14.7907 13.1251C14.9289 12.7915 15 12.4339 15 12.0728C15 11.7116 14.9289 11.354 14.7907 11.0204C14.6525 10.6867 14.4499 10.3836 14.1945 10.1282C13.9392 9.87285 13.636 9.67029 13.3024 9.53209C12.9687 9.39388 12.6111 9.32275 12.25 9.32275C11.8889 9.32275 11.5313 9.39388 11.1976 9.53209C10.864 9.67029 10.5608 9.87285 10.3055 10.1282C10.0501 10.3836 9.84753 10.6867 9.70933 11.0204C9.57113 11.354 9.5 11.7116 9.5 12.0728C9.5 12.4339 9.57113 12.7915 9.70933 13.1251C9.84753 13.4588 10.0501 13.7619 10.3055 14.0173C10.5608 14.2727 10.864 14.4752 11.1976 14.6134C11.5313 14.7516 11.8889 14.8228 12.25 14.8228L12.25 14.8228Z" stroke-width="2" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>'
        },
        "favorites": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<mask id="stroke0_176_5088" fill="white">\n<path d="M3 10.4268C3 8.0122 4.26667 6 7.64444 6H13.1222C15.2333 6 16.5 6.80488 17.7666 8.0122L20.3 10.4268C21.1444 11.2317 22.4111 11.6341 23.6777 11.6341H35C37.3 11.6341 38.8 13.2549 38.8 15.5V35C38.8 37 37.3 39 34.8 39H7C4.5 39 3 37.5 3 35V10.4268Z"/>\n</mask>\n<path d="M7.64444 6C4.26667 6 3 8.0122 3 10.4268V35C3 37.5 4.5 39 7 39H34.8C37.3 39 38.8 37 38.8 35V15.5C38.8 13.2549 37.3 11.6341 35 11.6341H23.6777C22.4111 11.6341 21.1444 11.2317 20.3 10.4268L17.7666 8.0122C16.5 6.80488 15.2333 6 13.1222 6H7.64444Z" stroke-width="6" stroke="currentColor" mask="url(#stroke0_176_5088)"/>\n<path d="M20.0483 16.9511C20.3463 16.027 21.6537 16.027 21.9517 16.9511L23.4563 21.6162C23.5897 22.0301 23.9753 22.3102 24.4102 22.3093L29.312 22.2986C30.2829 22.2965 30.6869 23.5399 29.9002 24.1089L25.9282 26.9814C25.5759 27.2362 25.4286 27.6895 25.5639 28.1028L27.0888 32.7613C27.3909 33.6841 26.3331 34.4526 25.5489 33.8802L21.5896 30.9903C21.2383 30.7339 20.7617 30.7339 20.4104 30.9903L16.4511 33.8802C15.6669 34.4526 14.6091 33.6841 14.9112 32.7613L16.4361 28.1028C16.5714 27.6895 16.4241 27.2362 16.0718 26.9814L12.0998 24.1089C11.3131 23.5399 11.7171 22.2965 12.688 22.2986L17.5898 22.3093C18.0247 22.3102 18.4103 22.0301 18.5437 21.6162L20.0483 16.9511Z" fill="var(--dwe-icon-muted, #A0A0A0)"/>',
          "ids": [
            "stroke0_176_5088"
          ]
        },
        "file-archive": {
          "viewBox": "-5 -4.25 50 42.5",
          "markup": '<g clip-path="url(#clip0_125_151)">\n<rect x="0.25" y="23.25" width="39.5" height="9.5" rx="3.75" fill="#24870B" stroke-width="0.5" stroke="#4BC82C"/>\n<rect x="1.25" y="12.25" width="38.5" height="9.5" rx="3.75" fill="#142BA1" stroke-width="0.5" stroke="#314DD7"/>\n<rect x="0.25" y="1.25" width="39.5" height="9.5" rx="3.75" fill="#B30C0C" stroke-width="0.5" stroke="#FF4E4E"/>\n<path d="M14.5 19V16C14.5 14.8954 15.3954 14 16.5 14H23.5C24.6046 14 25.5 14.8954 25.5 16V19" stroke="#CBCBCB"/>\n<rect x="15.25" y="0.25" width="9.5" height="33.5" rx="0.75" fill="url(#paint0_linear_125_151)" stroke-width="0.5" stroke="#E5AF52"/>\n<rect x="5" y="1" width="3" height="10" fill="#E5AF52"/>\n<rect x="6" y="12" width="3" height="10" fill="#E5AF52"/>\n<rect x="5" y="23" width="3" height="10" fill="#E5AF52"/>\n<path d="M14.5 19V22C14.5 23.1046 15.3954 24 16.5 24H23.5C24.6046 24 25.5 23.1046 25.5 22V19" stroke="#CBCBCB"/>\n</g>\n<defs>\n<linearGradient id="paint0_linear_125_151" x1="20" y1="3" x2="20" y2="8" gradientUnits="userSpaceOnUse">\n<stop stop-color="#E5AF52"/>\n<stop offset="1" stop-color="#BF8D35"/>\n</linearGradient>\n<clipPath id="clip0_125_151">\n<rect width="40" height="34" fill="white"/>\n</clipPath>\n</defs>',
          "ids": [
            "paint0_linear_125_151",
            "clip0_125_151"
          ]
        },
        "file-code": {
          "viewBox": "-4.25 -5 42.5 50",
          "markup": '<g clip-path="url(#clip0_125_80)">\n<path d="M34 34V11.8908C34 10.3556 33.4115 8.87885 32.3557 7.76437L26.7749 1.87353C25.6418 0.677487 24.0668 0 22.4192 0H6C2.68629 0 0 2.68629 0 6V34C0 37.3137 2.68629 40 6 40H28C31.3137 40 34 37.3137 34 34Z" fill="#4176E6"/>\n<path d="M24.6796 11.2237C23.5809 11.2196 22.6912 10.3299 22.6871 9.23114L22.6602 2.02682C22.6535 0.241422 24.8119 -0.657339 26.0744 0.605138L33.3056 7.83636C34.5681 9.09883 33.6693 11.2572 31.8839 11.2506L24.6796 11.2237Z" fill="#74A0FE"/>\n</g>\n<defs>\n<clipPath id="clip0_125_80">\n<rect width="34" height="40" fill="white"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_125_80"
          ]
        },
        "file-default": {
          "viewBox": "-4.25 -5 42.5 50",
          "markup": '<g clip-path="url(#clip0_125_147)">\n<path d="M34 34V11.8908C34 10.3556 33.4115 8.87885 32.3557 7.76437L26.7749 1.87353C25.6418 0.677487 24.0668 0 22.4192 0H6C2.68629 0 0 2.68629 0 6V34C0 37.3137 2.68629 40 6 40H28C31.3137 40 34 37.3137 34 34Z" fill="#CFD3D6"/>\n<path d="M24.6796 11.2237C23.5809 11.2196 22.6912 10.3299 22.6871 9.23114L22.6602 2.02682C22.6535 0.241422 24.8119 -0.657339 26.0744 0.605138L33.3056 7.83636C34.5681 9.09883 33.6693 11.2572 31.8839 11.2506L24.6796 11.2237Z" fill="#B1B3B6"/>\n</g>\n<defs>\n<clipPath id="clip0_125_147">\n<rect width="34" height="40" fill="white"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_125_147"
          ]
        },
        "file-document": {
          "viewBox": "-4.25 -5 42.5 50",
          "markup": '<g clip-path="url(#clip0_125_117)">\n<path d="M34 34V11.8908C34 10.3556 33.4115 8.87885 32.3557 7.76437L26.7749 1.87353C25.6418 0.677487 24.0668 0 22.4192 0H6C2.68629 0 0 2.68629 0 6V34C0 37.3137 2.68629 40 6 40H28C31.3137 40 34 37.3137 34 34Z" fill="#4176E6"/>\n<path d="M24.6796 11.2237C23.5809 11.2196 22.6912 10.3299 22.6871 9.23114L22.6602 2.02682C22.6535 0.241422 24.8119 -0.657339 26.0744 0.605138L33.3056 7.83636C34.5681 9.09883 33.6693 11.2572 31.8839 11.2506L24.6796 11.2237Z" fill="#74A1FE"/>\n</g>\n<defs>\n<clipPath id="clip0_125_117">\n<rect width="34" height="40" fill="white"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_125_117"
          ]
        },
        "file-folder-workspace": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<path d="M2 10.4994C2 8.04518 3.27337 6 6.66902 6H16.398C18.5203 6 19.7937 6.81807 21.067 8.04518L23.6138 10.4994C24.4627 11.3175 25.736 11.7265 27.0094 11.7265H36.1799C38.4921 11.7265 40 13.3738 40 15.6557V32.9344C40 34.9672 38.4921 37 35.9788 37H6.02116C3.50794 37 2 35.4754 2 32.9344V10.4994Z" fill="#282828"/>\n<rect x="4" y="14" width="34" height="5" rx="2" fill="#989898"/>'
        },
        "file-folder": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<path d="M2 10.4268C2 8.0122 3.26667 6 6.64444 6H16.3222C18.4333 6 19.7 6.80488 20.9667 8.0122L23.5 10.4268C24.3444 11.2317 25.6111 11.6341 26.8778 11.6341H36C38.3 11.6341 39.8 13.2549 39.8 15.5V32.5C39.8 34.5 38.3 36.5 35.8 36.5H6C3.5 36.5 2 35 2 32.5V10.4268Z" fill="#F7AD31"/>\n<rect x="4.5" y="14.5" width="33" height="4" rx="1.5" fill="#F9FAFB"/>'
        },
        "file-html": {
          "viewBox": "-4.25 -5 42.5 50",
          "markup": '<g clip-path="url(#clip0_123_13694)">\n<path d="M34 34V11.8908C34 10.3556 33.4115 8.87885 32.3557 7.76437L26.7749 1.87353C25.6418 0.677487 24.0668 0 22.4192 0H6C2.68629 0 0 2.68629 0 6V34C0 37.3137 2.68629 40 6 40H28C31.3137 40 34 37.3137 34 34Z" fill="#4A6CB6"/>\n<path d="M24.6796 11.2237C23.5809 11.2196 22.6912 10.3299 22.6871 9.23114L22.6602 2.02682C22.6535 0.241422 24.8119 -0.657339 26.0744 0.605138L33.3056 7.83636C34.5681 9.09883 33.6693 11.2572 31.8839 11.2506L24.6796 11.2237Z" fill="#5F8CEB"/>\n</g>\n<defs>\n<clipPath id="clip0_123_13694">\n<rect width="34" height="40" fill="white"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_123_13694"
          ]
        },
        "file-image": {
          "viewBox": "-5 -4.25 50 42.5",
          "markup": '<g clip-path="url(#clip0_125_87)">\n<path d="M6 1.48619e-06L28.1092 5.19765e-07C29.6444 4.52659e-07 31.1212 0.588463 32.2356 1.64428L38.1265 7.22507C39.3225 8.35817 40 9.93324 40 11.5808L40 28C40 31.3137 37.3137 34 34 34L6 34C2.68629 34 1.36877e-06 31.3137 1.22392e-06 28L2.62268e-07 6C1.17422e-07 2.68629 2.68629 1.63103e-06 6 1.48619e-06Z" fill="#8B76F6"/>\n<path d="M28.7763 9.32061C28.7804 10.4193 29.6701 11.309 30.7689 11.3131L37.9732 11.34C39.7586 11.3467 40.6573 9.18831 39.3949 7.92583L32.1636 0.694612C30.9012 -0.567864 28.7428 0.330895 28.7494 2.11629L28.7763 9.32061Z" fill="#ADA4FF"/>\n<path d="M21.8157 13.9311C21.1005 12.3826 18.8995 12.3826 18.1843 13.9311L14.3829 22.1614C13.7708 23.4867 14.7388 25 16.1986 25H23.8014C25.2612 25 26.2292 23.4867 25.6171 22.1614L21.8157 13.9311Z" fill="#CDC9EF"/>\n<path d="M30.6268 22.3043C29.9332 20.9429 27.9831 20.9576 27.3102 22.3293C26.7058 23.5612 27.6026 25 28.9747 25C30.3591 25 31.2552 23.5379 30.6268 22.3043Z" fill="#CDC9EF"/>\n<path d="M15.8579 19.5649C15.0587 18.72 13.7099 18.7327 12.9267 19.5924L11.0493 21.6531C9.87925 22.9373 10.7904 25 12.5277 25H16.3546C18.1098 25 19.0137 22.9005 17.8075 21.6255L15.8579 19.5649Z" fill="#CDC9EF"/>\n</g>\n<defs>\n<clipPath id="clip0_125_87">\n<rect width="34" height="40" fill="white" transform="matrix(-4.37114e-08 -1 -1 4.37114e-08 40 34)"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_125_87"
          ]
        },
        "file-markdown": {
          "viewBox": "-4.25 -5 42.5 50",
          "markup": '<g clip-path="url(#clip0_125_93)">\n<path d="M34 34V11.8908C34 10.3556 33.4115 8.87885 32.3557 7.76437L26.7749 1.87353C25.6418 0.677487 24.0668 0 22.4192 0H6C2.68629 0 0 2.68629 0 6V34C0 37.3137 2.68629 40 6 40H28C31.3137 40 34 37.3137 34 34Z" fill="#569FFE"/>\n<path d="M24.6796 11.2237C23.5809 11.2196 22.6912 10.3299 22.6871 9.23114L22.6602 2.02682C22.6535 0.241422 24.8119 -0.657339 26.0744 0.605138L33.3056 7.83636C34.5681 9.09883 33.6693 11.2572 31.8839 11.2506L24.6796 11.2237Z" fill="#4D7FBF"/>\n</g>\n<defs>\n<clipPath id="clip0_125_93">\n<rect width="34" height="40" fill="white"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_125_93"
          ]
        },
        "file-pdf": {
          "viewBox": "-4.25 -5 42.5 50",
          "markup": '<g clip-path="url(#clip0_125_99)">\n<path d="M34 34V11.8908C34 10.3556 33.4115 8.87885 32.3557 7.76437L26.7749 1.87353C25.6418 0.677487 24.0668 0 22.4192 0H6C2.68629 0 0 2.68629 0 6V34C0 37.3137 2.68629 40 6 40H28C31.3137 40 34 37.3137 34 34Z" fill="#EC1313"/>\n<path d="M24.6796 11.2237C23.5809 11.2196 22.6912 10.3299 22.6871 9.23114L22.6602 2.02682C22.6535 0.241422 24.8119 -0.657339 26.0744 0.605138L33.3056 7.83636C34.5681 9.09883 33.6693 11.2572 31.8839 11.2506L24.6796 11.2237Z" fill="#F86262"/>\n</g>\n<defs>\n<clipPath id="clip0_125_99">\n<rect width="34" height="40" fill="white"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_125_99"
          ]
        },
        "file-presentation": {
          "viewBox": "-4.25 -5 42.5 50",
          "markup": '<g clip-path="url(#clip0_125_105)">\n<path d="M34 34V11.8908C34 10.3556 33.4115 8.87885 32.3557 7.76437L26.7749 1.87353C25.6418 0.677487 24.0668 0 22.4192 0H6C2.68629 0 0 2.68629 0 6V34C0 37.3137 2.68629 40 6 40H28C31.3137 40 34 37.3137 34 34Z" fill="#F59F0B"/>\n<path d="M24.6796 11.2237C23.5809 11.2196 22.6912 10.3299 22.6871 9.23114L22.6602 2.02682C22.6535 0.241422 24.8119 -0.657339 26.0744 0.605138L33.3056 7.83636C34.5681 9.09883 33.6693 11.2572 31.8839 11.2506L24.6796 11.2237Z" fill="#FFBD4B"/>\n</g>\n<defs>\n<clipPath id="clip0_125_105">\n<rect width="34" height="40" fill="white"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_125_105"
          ]
        },
        "file-spreadsheet": {
          "viewBox": "-4.25 -5 42.5 50",
          "markup": '<g clip-path="url(#clip0_125_129)">\n<path d="M34 34V11.8908C34 10.3556 33.4115 8.87885 32.3557 7.76437L26.7749 1.87353C25.6418 0.677487 24.0668 0 22.4192 0H6C2.68629 0 0 2.68629 0 6V34C0 37.3137 2.68629 40 6 40H28C31.3137 40 34 37.3137 34 34Z" fill="#22C55E"/>\n<path d="M24.6796 11.2237C23.5809 11.2196 22.6912 10.3299 22.6871 9.23114L22.6602 2.02682C22.6535 0.241422 24.8119 -0.657339 26.0744 0.605138L33.3056 7.83636C34.5681 9.09883 33.6693 11.2572 31.8839 11.2506L24.6796 11.2237Z" fill="#6EEE9D"/>\n</g>\n<defs>\n<clipPath id="clip0_125_129">\n<rect width="34" height="40" fill="white"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_125_129"
          ]
        },
        "file-video": {
          "viewBox": "-4.25 -5 42.5 50",
          "markup": '<g clip-path="url(#clip0_125_111)">\n<path d="M34 34V11.8908C34 10.3556 33.4115 8.87885 32.3557 7.76437L26.7749 1.87353C25.6418 0.677487 24.0668 0 22.4192 0H6C2.68629 0 0 2.68629 0 6V34C0 37.3137 2.68629 40 6 40H28C31.3137 40 34 37.3137 34 34Z" fill="#8B76F6"/>\n<path d="M24.6796 11.2237C23.5809 11.2196 22.6912 10.3299 22.6871 9.23114L22.6602 2.02682C22.6535 0.241422 24.8119 -0.657339 26.0744 0.605138L33.3056 7.83636C34.5681 9.09883 33.6693 11.2572 31.8839 11.2506L24.6796 11.2237Z" fill="#A79AFF"/>\n</g>\n<defs>\n<clipPath id="clip0_125_111">\n<rect width="34" height="40" fill="white"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_125_111"
          ]
        },
        "float-maximize": {
          "viewBox": "-5.125 -5.125 51.25 51.25",
          "markup": '<rect x="3.5" y="3.5" width="34" height="34" rx="4.5" fill="currentColor" fill-opacity="0.2" stroke-width="3" stroke="currentColor"/>'
        },
        "float-minimize": {
          "viewBox": "-3 -3 30 30",
          "markup": '<path d="M23 11H1C0.447715 11 0 11.4477 0 12C0 12.5523 0.447715 13 1 13H23C23.5523 13 24 12.5523 24 12C24 11.4477 23.5523 11 23 11Z" fill="currentColor"/>'
        },
        "float-restore": {
          "viewBox": "-3 -3 30 30",
          "markup": '<g clip-path="url(#clip0_177_5114)">\n<path d="M15 4H5C3.67441 4.00159 2.40356 4.52888 1.46622 5.46622C0.528882 6.40356 0.00158786 7.6744 0 9L0 19C0.00158786 20.3256 0.528882 21.5964 1.46622 22.5338C2.40356 23.4711 3.67441 23.9984 5 24H15C16.3256 23.9984 17.5964 23.4711 18.5338 22.5338C19.4711 21.5964 19.9984 20.3256 20 19V9C19.9984 7.6744 19.4711 6.40356 18.5338 5.46622C17.5964 4.52888 16.3256 4.00159 15 4V4ZM5 22C4.20435 22 3.44129 21.6839 2.87868 21.1213C2.31607 20.5587 2 19.7956 2 19V9C2 8.20435 2.31607 7.44129 2.87868 6.87868C3.44129 6.31607 4.20435 6 5 6H15C15.7956 6 16.5587 6.31607 17.1213 6.87868C17.6839 7.44129 18 8.20435 18 9V19C18 19.7956 17.6839 20.5587 17.1213 21.1213C16.5587 21.6839 15.7956 22 15 22H5ZM24 5V18C24 18.2652 23.8946 18.5196 23.7071 18.7071C23.5196 18.8946 23.2652 19 23 19C22.7348 19 22.4804 18.8946 22.2929 18.7071C22.1054 18.5196 22 18.2652 22 18V5C22 4.20435 21.6839 3.44129 21.1213 2.87868C20.5587 2.31607 19.7956 2 19 2H6C5.73478 2 5.48043 1.89464 5.29289 1.70711C5.10536 1.51957 5 1.26522 5 1C5 0.734783 5.10536 0.480429 5.29289 0.292892C5.48043 0.105356 5.73478 0 6 0H19C20.3256 0.00158691 21.5964 0.528881 22.5338 1.46622C23.4711 2.40356 23.9984 3.6744 24 5V5Z" fill="currentColor"/>\n</g>\n<defs>\n<clipPath id="clip0_177_5114">\n<rect width="24" height="24" fill="white" transform="matrix(1 0 0 -1 0 24)"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_177_5114"
          ]
        },
        "forward": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<g clip-path="url(#clip0_176_5061)">\n<path d="M16.3331 37C16.1577 37.0011 15.9837 36.9674 15.8213 36.9011C15.6588 36.8347 15.511 36.737 15.3865 36.6134C15.2615 36.4894 15.1623 36.342 15.0946 36.1795C15.0269 36.017 14.9921 35.8427 14.9921 35.6667C14.9921 35.4907 15.0269 35.3164 15.0946 35.1539C15.1623 34.9915 15.2615 34.844 15.3865 34.72L26.2798 23.8267C27.0289 23.0767 27.4496 22.0601 27.4496 21.0001C27.4496 19.9401 27.0289 18.9234 26.2798 18.1734L15.3865 7.28008C15.1354 7.02901 14.9943 6.68848 14.9943 6.33342C14.9943 5.97835 15.1354 5.63782 15.3865 5.38675C15.6375 5.13568 15.9781 4.99463 16.3331 4.99463C16.6882 4.99463 17.0287 5.13568 17.2798 5.38675L28.1731 16.2801C28.794 16.8993 29.2865 17.635 29.6226 18.445C29.9587 19.2549 30.1317 20.1232 30.1317 21.0001C30.1317 21.877 29.9587 22.7452 29.6226 23.5552C29.2865 24.3651 28.794 25.1008 28.1731 25.7201L17.2798 36.6134C17.1552 36.737 17.0075 36.8347 16.845 36.9011C16.6826 36.9674 16.5086 37.0011 16.3331 37Z" fill="currentColor"/>\n</g>\n<defs>\n<clipPath id="clip0_176_5061">\n<rect width="32" height="32" fill="white" transform="translate(7 5)"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_176_5061"
          ]
        },
        "gesture-invalid": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<path d="M9.91669 9.9165L32.0834 32.0832" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M32.0833 9.9165L9.91665 32.0832" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>'
        },
        "grid": {
          "viewBox": "-5.125 -5.125 51.25 51.25",
          "markup": '<rect x="7" y="7" width="12" height="12" rx="4" stroke-width="2" stroke="var(--dwe-icon-ink, #270700)"/>\n<rect x="7" y="22" width="12" height="12" rx="4" stroke-width="2" stroke="var(--dwe-icon-ink, #270700)"/>\n<rect x="22" y="7" width="12" height="12" rx="4" stroke-width="2" stroke="var(--dwe-icon-ink, #270700)"/>\n<rect x="22" y="22" width="12" height="12" rx="4" stroke-width="2" stroke="var(--dwe-icon-ink, #270700)"/>'
        },
        "home": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<path d="M14.7667 38H7C5.34315 38 4 36.6569 4 35V18.8269C4 17.8642 4.46196 16.96 5.242 16.3959L19.242 6.27136C20.2912 5.5126 21.7088 5.5126 22.758 6.27136L36.758 16.3959C37.538 16.96 38 17.8642 38 18.8269V35C38 36.6569 36.6569 38 35 38H27.2333" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>\n<rect x="13.5" y="25.5" width="15" height="9" rx="2.5" stroke-width="3" stroke="currentColor"/>'
        },
        "list": {
          "viewBox": "-5.125 -5.125 51.25 51.25",
          "markup": '<line x1="7" y1="10" x2="34" y2="10" stroke-width="2" stroke-linecap="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<line x1="7" y1="17" x2="34" y2="17" stroke-width="2" stroke-linecap="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<line x1="7" y1="24" x2="34" y2="24" stroke-width="2" stroke-linecap="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<line x1="7" y1="31" x2="34" y2="31" stroke-width="2" stroke-linecap="round" stroke="var(--dwe-icon-ink, #270700)"/>'
        },
        "music-default-cover": {
          "viewBox": "0 0 85 85",
          "markup": '<mask id="mask0_123_13690" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="85" height="85">\n<circle cx="42.5" cy="42.5" r="42.5" fill="#D9D9D9"/>\n</mask>\n<g mask="url(#mask0_123_13690)">\n<circle cx="42.5" cy="42.5" r="42.5" fill="#FF387E"/>\n<path d="M86.3252 10.9804C84.8634 9.7677 83.1526 8.8917 81.3141 8.41467C79.4757 7.93764 77.5547 7.87128 75.6877 8.22029L49.2722 13.1713C45.6474 13.8513 42.3742 15.7771 40.019 18.6154C37.6638 21.4538 36.3748 25.0261 36.375 28.7145V54.4041C35.4378 54.1473 34.4717 54.0111 33.5 53.9987C31.2255 53.9987 29.0021 54.6732 27.1109 55.9369C25.2198 57.2006 23.7458 58.9967 22.8754 61.0982C22.005 63.1997 21.7772 65.5121 22.221 67.743C22.6647 69.9739 23.76 72.0231 25.3683 73.6315C26.9766 75.2399 29.0257 76.3353 31.2565 76.779C33.4872 77.2228 35.7995 76.995 37.9009 76.1246C40.0022 75.2541 41.7983 73.78 43.0619 71.8888C44.3255 69.9975 45 67.7739 45 65.4993V42.498C45.0003 41.4921 45.3521 40.5178 45.9948 39.7439C46.6374 38.97 47.5303 38.4451 48.519 38.26L80.6701 32.2222C80.8777 32.1778 81.0927 32.1823 81.2982 32.2352C81.5037 32.2881 81.6942 32.3879 81.8546 32.5269C82.0185 32.6627 82.1502 32.8333 82.2402 33.0262C82.3302 33.2191 82.3762 33.4296 82.375 33.6425V45.7786C80.0563 45.1837 77.6096 45.3288 75.3775 46.1934C73.1453 47.0581 71.2394 48.5992 69.9264 50.6008C68.6135 52.6025 67.9592 54.9647 68.0552 57.3567C68.1513 59.7486 68.9928 62.0507 70.462 63.9407C71.9312 65.8307 73.9545 67.214 76.2488 67.8969C78.5431 68.5798 80.9935 68.5283 83.257 67.7494C85.5206 66.9706 87.4839 65.5034 88.8723 63.5533C90.2607 61.6032 91.0046 59.2677 91 56.8738V20.9343C91.0021 19.0332 90.5841 17.1551 89.776 15.4344C88.9679 13.7137 87.7895 12.1928 86.3252 10.9804V10.9804ZM79.0831 23.7491L46.9291 29.7812C46.2731 29.9124 45.6281 30.0941 45 30.3246V28.7145C45.0001 27.0381 45.586 25.4145 46.6565 24.1245C47.727 22.8346 49.2146 21.9593 50.8621 21.6502L77.269 16.6992C77.8914 16.5826 78.5318 16.6046 79.1448 16.7635C79.7577 16.9225 80.3282 17.2144 80.8155 17.6187C81.3029 18.023 81.6953 18.5296 81.9649 19.1026C82.2344 19.6757 82.3744 20.301 82.375 20.9343V23.7404C81.2846 23.5636 80.1726 23.5665 79.0831 23.7491V23.7491Z" fill="#FFEAF1"/>\n</g>',
          "ids": [
            "mask0_123_13690"
          ]
        },
        "music-minimize": {
          "viewBox": "-5.125 -5.125 51.25 51.25",
          "markup": '<rect x="3" y="9" width="35" height="24" rx="5" stroke-width="2" stroke="var(--dwe-icon-ink, #270700)"/>\n<rect x="22" y="13" width="12" height="8" rx="1" stroke-width="2" stroke="var(--dwe-icon-ink, #270700)"/>'
        },
        "music-restore": {
          "viewBox": "-5.125 -5.125 51.25 51.25",
          "markup": '<rect x="3" y="9" width="35" height="24" rx="5" stroke-width="2" stroke="var(--dwe-icon-ink, #270700)"/>\n<rect x="22" y="13" width="12" height="8" rx="1" stroke-width="2" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M7 23V28C7 28.5523 7.44772 29 8 29H13" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M12.375 23.625L7.5 28.5" stroke-width="2" stroke-linecap="round" stroke="var(--dwe-icon-ink, #270700)"/>'
        },
        "paste": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<g clip-path="url(#clip0_176_5033)">\n<path d="M32.2613 11.0739L27.3256 5.99011C26.4067 5.03947 25.3138 4.2858 24.1101 3.77265C22.9065 3.2595 21.6159 2.99707 20.3131 3.00052H13.9169C12.039 3.00284 10.2386 3.77181 8.91071 5.13876C7.58281 6.50571 6.83581 8.35903 6.83356 10.2922V30.7089C6.83581 32.642 7.58281 34.4953 8.91071 35.8623C10.2386 37.2292 12.039 37.9982 13.9169 38.0005H28.0836C29.9615 37.9982 31.7619 37.2292 33.0898 35.8623C34.4176 34.4953 35.1646 32.642 35.1669 30.7089V18.2911C35.1704 16.9501 34.9154 15.6217 34.4167 14.3828C33.9179 13.1439 33.1853 12.0192 32.2613 11.0739V11.0739ZM30.2581 13.1359C30.6907 13.5941 31.0627 14.1089 31.3646 14.6672H25.2502C24.8745 14.6672 24.5142 14.5135 24.2485 14.2401C23.9828 13.9666 23.8336 13.5956 23.8336 13.2089V6.91469C24.376 7.2252 24.8766 7.60763 25.3225 8.05219L30.2581 13.1359ZM32.3336 30.7089C32.3336 31.8692 31.8858 32.982 31.0888 33.8024C30.2917 34.6229 29.2107 35.0839 28.0836 35.0839H13.9169C12.7897 35.0839 11.7087 34.6229 10.9117 33.8024C10.1147 32.982 9.66689 31.8692 9.66689 30.7089V10.2922C9.66689 9.13187 10.1147 8.01907 10.9117 7.1986C11.7087 6.37813 12.7897 5.91719 13.9169 5.91719H20.3131C20.5455 5.91719 20.7707 5.96386 21.0002 5.98573V13.2089C21.0002 14.3692 21.448 15.482 22.245 16.3024C23.0421 17.1229 24.1231 17.5839 25.2502 17.5839H32.267C32.2882 17.8201 32.3336 18.0505 32.3336 18.2911V30.7089Z" fill="currentColor"/>\n</g>\n<defs>\n<clipPath id="clip0_176_5033">\n<rect width="34" height="35" fill="white" transform="translate(4 3)"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_176_5033"
          ]
        },
        "path": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<line x1="22" y1="16.5" x2="35" y2="16.5" stroke-width="2" stroke-linecap="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<line x1="22" y1="21.5" x2="35" y2="21.5" stroke-width="2" stroke-linecap="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<line x1="22" y1="26.5" x2="30" y2="26.5" stroke-width="2" stroke-linecap="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<rect x="7" y="16" width="11" height="11" rx="1" stroke-width="2" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>'
        },
        "pin": {
          "viewBox": "-5.125 -5.125 51.25 51.25",
          "markup": '<g clip-path="url(#clip0_120_13318)">\n<path d="M26.2502 16.001H13.7502V14.751C13.7498 13.3652 14.21 12.0186 15.0583 10.9229C15.9067 9.82723 17.0951 9.04454 18.4368 8.69792C19.7785 8.35129 21.1974 8.4604 22.4703 9.00807C23.7432 9.55575 24.7981 10.5109 25.4689 11.7235C25.5486 11.867 25.6558 11.9935 25.7844 12.0956C25.9129 12.1977 26.0604 12.2735 26.2182 12.3187C26.3761 12.3638 26.5413 12.3774 26.7044 12.3588C26.8675 12.3401 27.0254 12.2894 27.1689 12.2097C27.3125 12.13 27.4389 12.0228 27.5411 11.8943C27.6432 11.7657 27.719 11.6183 27.7641 11.4604C27.8093 11.3026 27.8229 11.1374 27.8042 10.9742C27.7855 10.8111 27.7349 10.6533 27.6552 10.5097C26.7155 8.81261 25.2386 7.47587 23.4565 6.70961C21.6744 5.94335 19.6881 5.79103 17.81 6.27659C15.9319 6.76214 14.2684 7.85805 13.081 9.39203C11.8935 10.926 11.2495 12.8111 11.2502 14.751V16.531C10.1369 17.0169 9.1893 17.8166 8.52331 18.8325C7.85731 19.8483 7.50178 21.0363 7.50018 22.251V29.751C7.50217 31.408 8.16129 32.9965 9.33296 34.1682C10.5046 35.3399 12.0932 35.999 13.7502 36.001H26.2502C27.9072 35.999 29.4957 35.3399 30.6674 34.1682C31.8391 32.9965 32.4982 31.408 32.5002 29.751V22.251C32.4982 20.594 31.8391 19.0054 30.6674 17.8337C29.4957 16.6621 27.9072 16.003 26.2502 16.001V16.001ZM30.0002 29.751C30.0002 30.7455 29.6051 31.6994 28.9018 32.4026C28.1986 33.1059 27.2447 33.501 26.2502 33.501H13.7502C12.7556 33.501 11.8018 33.1059 11.0985 32.4026C10.3953 31.6994 10.0002 30.7455 10.0002 29.751V22.251C10.0002 21.2564 10.3953 20.3026 11.0985 19.5993C11.8018 18.8961 12.7556 18.501 13.7502 18.501H26.2502C27.2447 18.501 28.1986 18.8961 28.9018 19.5993C29.6051 20.3026 30.0002 21.2564 30.0002 22.251V29.751Z" fill="var(--dwe-icon-ink, #270700)"/>\n<path d="M20.0002 23.501C19.6687 23.501 19.3507 23.6327 19.1163 23.8671C18.8819 24.1015 18.7502 24.4195 18.7502 24.751V27.251C18.7502 27.5825 18.8819 27.9004 19.1163 28.1349C19.3507 28.3693 19.6687 28.501 20.0002 28.501C20.3317 28.501 20.6497 28.3693 20.8841 28.1349C21.1185 27.9004 21.2502 27.5825 21.2502 27.251V24.751C21.2502 24.4195 21.1185 24.1015 20.8841 23.8671C20.6497 23.6327 20.3317 23.501 20.0002 23.501Z" fill="var(--dwe-icon-ink, #270700)"/>\n</g>\n<defs>\n<clipPath id="clip0_120_13318">\n<rect width="30" height="30" fill="white" transform="translate(5 6)"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_120_13318"
          ]
        },
        "preview-add-shortcut": {
          "viewBox": "-5.125 -5.125 51.25 51.25",
          "markup": '<g clip-path="url(#clip0_248_18144)">\n<path d="M4.45821 38.0006C4.84495 38.0005 5.21582 37.8468 5.48925 37.5733L15.142 27.9206L16.962 29.8048C18.3337 31.2543 20.2243 32.1008 22.2192 32.1585C22.8843 32.1605 23.5447 32.0486 24.172 31.8275C25.1411 31.4938 25.9925 30.886 26.6229 30.0778C27.2532 29.2696 27.6354 28.2958 27.723 27.2745C27.8812 25.7956 27.7716 24.3002 27.3992 22.8602L27.0872 21.3406C27.028 21.0976 27.0324 20.8435 27.0998 20.6026C27.1672 20.3618 27.2955 20.1424 27.4722 19.9654L29.7865 17.6495C29.8778 17.5579 30.0014 17.5056 30.1307 17.5037C30.1761 17.4953 30.223 17.4997 30.266 17.5164C30.309 17.5332 30.3465 17.5616 30.3742 17.5985C31.1067 18.3753 32.0922 18.8654 33.1536 18.9809C34.2151 19.0964 35.2829 18.8296 36.1653 18.2285C36.6831 17.8594 37.1142 17.3818 37.4286 16.8291C37.7429 16.2764 37.9331 15.6618 37.9857 15.028C38.0383 14.3943 37.9521 13.7568 37.7332 13.1598C37.5143 12.5628 37.1678 12.0207 36.718 11.5712L29.5415 4.39184C28.8047 3.63657 27.8258 3.16434 26.776 3.05771C25.7262 2.95107 24.6723 3.21683 23.7986 3.80851C23.2807 4.17751 22.8495 4.65498 22.535 5.20765C22.2205 5.76032 22.0302 6.37491 21.9775 7.00862C21.9247 7.64233 22.0107 8.27992 22.2296 8.87699C22.4484 9.47405 22.7947 10.0162 23.2445 10.4658L23.3553 10.5766C23.4388 10.6608 23.4857 10.7745 23.4857 10.8931C23.4857 11.0117 23.4388 11.1254 23.3553 11.2095L21.022 13.5429C20.843 13.7215 20.6206 13.8505 20.3767 13.9172C20.1328 13.984 19.8757 13.9861 19.6307 13.9235L18.4392 13.6187C16.9737 13.236 15.4511 13.1209 13.9447 13.2789C12.8762 13.3896 11.8617 13.8034 11.0207 14.4716C10.1796 15.1397 9.54716 16.0344 9.19779 17.0502C8.81653 18.094 8.74135 19.225 8.9811 20.3101C9.22086 21.3951 9.76556 22.3892 10.5511 23.1752L13.1149 25.8293L3.42716 35.5112C3.22328 35.7152 3.08443 35.975 3.02819 36.2578C2.97194 36.5407 3.00082 36.8339 3.11118 37.1003C3.22153 37.3667 3.4084 37.5945 3.64816 37.7547C3.88793 37.915 4.16982 38.0005 4.45821 38.0006ZM11.9467 18.0214C12.1111 17.5246 12.4159 17.0861 12.8243 16.7589C13.2328 16.4317 13.7273 16.23 14.248 16.1781C14.5837 16.1431 14.9211 16.1256 15.2586 16.1256C16.086 16.1256 16.9099 16.232 17.7101 16.442L18.9103 16.7483C19.6456 16.9343 20.4166 16.9267 21.1481 16.726C21.8795 16.5254 22.5465 16.1387 23.084 15.6035L25.4174 13.2702C26.047 12.6387 26.4005 11.7834 26.4005 10.8916C26.4005 9.99991 26.047 9.14456 25.4174 8.51309L25.3065 8.40226C25.1555 8.25161 25.0394 8.06968 24.9664 7.86929C24.8933 7.6689 24.8651 7.45492 24.8838 7.24244C24.9024 7.02997 24.9674 6.82417 25.0742 6.63955C25.181 6.45493 25.327 6.29598 25.502 6.17392C25.8131 5.98554 26.1798 5.91024 26.54 5.96072C26.9002 6.01119 27.232 6.18436 27.4795 6.45101L34.6603 13.6318C34.8113 13.7825 34.9274 13.9644 35.0005 14.1648C35.0735 14.3652 35.1017 14.5792 35.0831 14.7916C35.0644 15.0041 34.9994 15.2099 34.8926 15.3945C34.7858 15.5792 34.6398 15.7381 34.4649 15.8602C34.1503 16.0511 33.779 16.1265 33.4149 16.0732C33.0508 16.02 32.7166 15.8415 32.4699 15.5685C32.1698 15.2591 31.8108 15.013 31.4141 14.8447C31.0173 14.6764 30.5909 14.5893 30.1599 14.5885C29.2507 14.5926 28.3789 14.9504 27.7288 15.586L25.4159 17.9004C24.8907 18.4259 24.508 19.0766 24.3039 19.791C24.0998 20.5054 24.081 21.26 24.2492 21.9837L24.5686 23.5266C24.8629 24.6516 24.9523 25.8204 24.8326 26.977C24.7977 27.4488 24.625 27.8999 24.3359 28.2742C24.0468 28.6486 23.6541 28.9298 23.2065 29.0829C22.4605 29.279 21.6742 29.2598 20.9387 29.0275C20.2031 28.7953 19.5484 28.3594 19.0503 27.7704L12.6336 21.135C12.2335 20.7359 11.9562 20.2306 11.8344 19.6787C11.7127 19.1269 11.7517 18.5518 11.9467 18.0214V18.0214Z" fill="var(--dwe-icon-ink, #270700)"/>\n</g>\n<defs>\n<clipPath id="clip0_248_18144">\n<rect width="35" height="35" fill="white" transform="translate(3 3)"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_248_18144"
          ]
        },
        "preview-exit-fullscreen": {
          "viewBox": "-3 -3 30 30",
          "markup": '<g clip-path="url(#clip0_153_117)">\n<path d="M7.29293 2.09092L5.39993 3.98492L1.70693 0.292919C1.51833 0.110761 1.26573 0.00996641 1.00353 0.0122448C0.741336 0.0145233 0.490524 0.119692 0.305116 0.3051C0.119707 0.490508 0.0145385 0.741321 0.0122601 1.00352C0.00998167 1.26571 0.110776 1.51832 0.292934 1.70692L3.98493 5.39992L2.09093 7.29292C1.951 7.43289 1.85576 7.61124 1.81725 7.80538C1.77875 7.99952 1.79872 8.20072 1.87464 8.3835C1.95056 8.56628 2.07901 8.72242 2.24372 8.83216C2.40844 8.94189 2.60201 9.00027 2.79993 8.99992H7.56393C7.94479 8.99992 8.31004 8.84863 8.57934 8.57932C8.84864 8.31002 8.99993 7.94477 8.99993 7.56392V2.79992C9.00029 2.602 8.9419 2.40842 8.83217 2.24371C8.72244 2.07899 8.56629 1.95054 8.38351 1.87462C8.20073 1.7987 7.99953 1.77873 7.80539 1.81724C7.61125 1.85574 7.43291 1.95099 7.29293 2.09092V2.09092Z" fill="var(--dwe-icon-ink, #270700)"/>\n<path d="M20.015 18.6L21.909 16.706C22.0486 16.566 22.1435 16.3877 22.1818 16.1937C22.2201 15.9998 22.2001 15.7988 22.1242 15.6162C22.0483 15.4337 21.92 15.2777 21.7555 15.168C21.591 15.0583 21.3977 14.9998 21.2 15H16.436C16.0552 15 15.6899 15.1513 15.4206 15.4206C15.1513 15.6899 15 16.0552 15 16.436V21.2C14.9998 21.3978 15.0584 21.5913 15.1682 21.7558C15.278 21.9204 15.4341 22.0487 15.6169 22.1245C15.7996 22.2003 16.0007 22.2202 16.1948 22.1816C16.3888 22.1431 16.5671 22.0479 16.707 21.908L18.6 20.015L22.292 23.707C22.4806 23.8892 22.7332 23.99 22.9954 23.9877C23.2576 23.9854 23.5084 23.8802 23.6938 23.6948C23.8792 23.5094 23.9844 23.2586 23.9867 22.9964C23.989 22.7342 23.8882 22.4816 23.706 22.293L20.015 18.6Z" fill="var(--dwe-icon-ink, #270700)"/>\n<path d="M16.436 9.00019H21.2C21.3978 9.00035 21.5912 8.94182 21.7558 8.83201C21.9203 8.7222 22.0486 8.56605 22.1244 8.38331C22.2002 8.20057 22.2201 7.99945 22.1816 7.8054C22.143 7.61136 22.0478 7.4331 21.9079 7.29319L20.015 5.40019L23.7069 1.70819C23.8946 1.52068 24.0001 1.26631 24.0001 1.00104C24.0002 0.735774 23.895 0.481332 23.7074 0.293691C23.5199 0.10605 23.2656 0.000582114 23.0003 0.000488344C22.735 0.000394574 22.4806 0.105683 22.2929 0.293191L18.6 3.98519L16.707 2.09119C16.567 1.95126 16.3886 1.85601 16.1945 1.81751C16.0004 1.779 15.7992 1.79898 15.6164 1.87489C15.4336 1.95081 15.2775 2.07926 15.1677 2.24398C15.058 2.4087 14.9996 2.60227 15 2.80019V7.56419C15 7.94504 15.1513 8.31029 15.4206 8.5796C15.6899 8.8489 16.0551 9.00019 16.436 9.00019Z" fill="var(--dwe-icon-ink, #270700)"/>\n<path d="M7.56405 15H2.80005C2.60222 14.9998 2.40878 15.0584 2.24422 15.1682C2.07965 15.278 1.95136 15.4341 1.87556 15.6169C1.79977 15.7996 1.77988 16.0007 1.81842 16.1948C1.85695 16.3888 1.95218 16.5671 2.09205 16.707L3.98505 18.6L0.293051 22.293C0.19754 22.3852 0.121358 22.4956 0.0689493 22.6176C0.0165403 22.7396 -0.011046 22.8708 -0.0121998 23.0036C-0.0133536 23.1364 0.0119481 23.268 0.062229 23.3909C0.11251 23.5138 0.186763 23.6255 0.280656 23.7194C0.374548 23.8133 0.4862 23.8875 0.609097 23.9378C0.731993 23.9881 0.863673 24.0134 0.996452 24.0122C1.12923 24.0111 1.26045 23.9835 1.38246 23.9311C1.50446 23.8787 1.6148 23.8025 1.70705 23.707L5.40005 20.015L7.29405 21.909C7.43407 22.0486 7.61234 22.1435 7.8063 22.1818C8.00027 22.2201 8.20124 22.2001 8.38382 22.1242C8.5664 22.0483 8.72238 21.92 8.83207 21.7555C8.94175 21.591 9.00021 21.3977 9.00005 21.2V16.436C9.00005 16.0551 8.84876 15.6899 8.57946 15.4206C8.31015 15.1513 7.9449 15 7.56405 15Z" fill="var(--dwe-icon-ink, #270700)"/>\n</g>\n<defs>\n<clipPath id="clip0_153_117">\n<rect width="24" height="24" fill="white"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_153_117"
          ]
        },
        "preview-fullscreen": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<path d="M35.2226 31V31.606C35.2226 33.3029 33.9505 34.9999 31.8304 34.9999L9.39223 35C7.27208 35 6 33.7273 6 31.6061V10.7562C6 8.70743 7.0742 7.00012 9.93875 7.00012L13.5854 7C15.3757 7 16.4499 7.68292 17.5241 8.70731L19.6726 10.7561C20.3887 11.439 21.4629 11.7805 22.5371 11.7805H32C33.9505 11.7805 35.2226 13.1556 35.2226 15.0606V16" stroke-width="3" stroke-linecap="round" stroke="currentColor"/>\n<path d="M38.1886 21.9715C39.1355 22.7705 39.1355 24.2295 38.1886 25.0285L33.5398 28.9512C32.2394 30.0485 30.25 29.1242 30.25 27.4227L30.25 19.5773C30.25 17.8758 32.2394 16.9515 33.5398 18.0488L38.1886 21.9715Z" fill="currentColor"/>'
        },
        "preview-native": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<g clip-path="url(#clip0_176_5077)">\n<path d="M30.775 3.99931H11.225C9.32813 3.98231 7.50201 4.71862 6.14745 6.04662C4.79289 7.37462 4.02057 9.18581 4 11.0826L4 15.3326C4 15.7084 4.14926 16.0687 4.41494 16.3344C4.68061 16.6001 5.04095 16.7493 5.41667 16.7493C5.79239 16.7493 6.15273 16.6001 6.41841 16.3344C6.68408 16.0687 6.83334 15.7084 6.83334 15.3326V11.0826C6.85346 9.93712 7.32713 8.84635 8.15043 8.04961C8.97373 7.25287 10.0794 6.81521 11.225 6.83264H30.775C31.9206 6.81521 33.0263 7.25287 33.8496 8.04961C34.6729 8.84635 35.1465 9.93712 35.1667 11.0826V30.916C35.1465 32.0615 34.6729 33.1523 33.8496 33.949C33.0263 34.7458 31.9206 35.1834 30.775 35.166H11.225C10.0794 35.1834 8.97373 34.7458 8.15043 33.949C7.32713 33.1523 6.85346 32.0615 6.83334 30.916V26.666C6.83334 26.2903 6.68408 25.9299 6.41841 25.6642C6.15273 25.3986 5.79239 25.2493 5.41667 25.2493C5.04095 25.2493 4.68061 25.3986 4.41494 25.6642C4.14926 25.9299 4 26.2903 4 26.666V30.916C4.02057 32.8128 4.79289 34.624 6.14745 35.952C7.50201 37.28 9.32813 38.0163 11.225 37.9993H30.775C32.6719 38.0163 34.498 37.28 35.8526 35.952C37.2071 34.624 37.9794 32.8128 38 30.916V11.0826C37.9794 9.18581 37.2071 7.37462 35.8526 6.04662C34.498 4.71862 32.6719 3.98231 30.775 3.99931V3.99931Z" fill="currentColor"/>\n<path d="M8.25 20.9989C8.25 21.3746 8.39926 21.7349 8.66494 22.0006C8.93061 22.2663 9.29095 22.4155 9.66667 22.4155L28.3497 22.373L22.2254 28.4973C22.0901 28.628 21.9822 28.7843 21.9079 28.9571C21.8337 29.13 21.7946 29.3159 21.793 29.504C21.7913 29.6921 21.8272 29.8786 21.8984 30.0527C21.9697 30.2268 22.0748 30.385 22.2079 30.518C22.3409 30.651 22.499 30.7562 22.6732 30.8274C22.8473 30.8987 23.0338 30.9345 23.2219 30.9329C23.41 30.9313 23.5959 30.8922 23.7687 30.8179C23.9416 30.7437 24.0979 30.6358 24.2286 30.5005L30.7254 24.0036C31.5222 23.2066 31.9698 22.1258 31.9698 20.9989C31.9698 19.8719 31.5222 18.7911 30.7254 17.9941L24.2314 11.4973C23.9642 11.2392 23.6064 11.0964 23.2349 11.0997C22.8635 11.1029 22.5082 11.2519 22.2455 11.5145C21.9828 11.7772 21.8339 12.1325 21.8306 12.504C21.8274 12.8754 21.9702 13.2333 22.2283 13.5005L28.2661 19.5397L9.66667 19.5822C9.29095 19.5822 8.93061 19.7315 8.66494 19.9971C8.39926 20.2628 8.25 20.6231 8.25 20.9989V20.9989Z" fill="currentColor"/>\n</g>\n<defs>\n<clipPath id="clip0_176_5077">\n<rect width="34" height="34" fill="white" transform="translate(4 4)"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_176_5077"
          ]
        },
        "preview-open-sidebar": {
          "viewBox": "-5.125 -5.125 51.25 51.25",
          "markup": '<rect x="3.5" y="3.5" width="34" height="34" rx="4.5" stroke-width="3" stroke="currentColor"/>\n<rect x="15" y="7" width="19" height="27" rx="2" fill="currentColor" fill-opacity="0.3"/>\n<mask id="stroke0_204_5081" fill="white">\n<path d="M15 9C15 7.89543 15.8954 7 17 7H32C33.1046 7 34 7.89543 34 9V32C34 33.1046 33.1046 34 32 34H17C15.8954 34 15 33.1046 15 32V9Z"/>\n</mask>\n<rect x="15" y="7" width="19" height="27" rx="2" stroke-width="6" stroke="currentColor" mask="url(#stroke0_204_5081)"/>',
          "ids": [
            "stroke0_204_5081"
          ]
        },
        "preview-open-window": {
          "viewBox": "-5.125 -5.125 51.25 51.25",
          "markup": '<rect x="3.5" y="3.5" width="34" height="34" rx="4.5" stroke-width="3" stroke="currentColor"/>\n<rect x="7" y="7" width="17" height="17" rx="2" fill="currentColor" fill-opacity="0.3"/>\n<mask id="stroke0_204_5078" fill="white">\n<path d="M7 9C7 7.89543 7.89543 7 9 7H22C23.1046 7 24 7.89543 24 9V22C24 23.1046 23.1046 24 22 24H9C7.89543 24 7 23.1046 7 22V9Z"/>\n</mask>\n<rect x="7" y="7" width="17" height="17" rx="2" stroke-width="6" stroke="currentColor" mask="url(#stroke0_204_5078)"/>',
          "ids": [
            "stroke0_204_5078"
          ]
        },
        "preview-pane": {
          "viewBox": "-5.125 -5.125 51.25 51.25",
          "markup": '<rect x="4" y="8" width="33" height="26" rx="4" stroke-width="2" stroke="var(--dwe-icon-ink, #270700)"/>\n<line x1="4" y1="22" x2="37" y2="22" stroke-width="2" stroke="var(--dwe-icon-ink, #270700)"/>'
        },
        "preview-return-inline": {
          "viewBox": "-5.125 -5.125 51.25 51.25",
          "markup": '<rect x="3.5" y="3.5" width="34" height="34" rx="4.5" stroke-width="3" stroke="currentColor"/>\n<rect x="21" y="21" width="13" height="13" rx="2" fill="currentColor" fill-opacity="0.3"/>\n<mask id="stroke0_179_5115" fill="white">\n<path d="M21 23C21 21.8954 21.8954 21 23 21H32C33.1046 21 34 21.8954 34 23V32C34 33.1046 33.1046 34 32 34H23C21.8954 34 21 33.1046 21 32V23Z"/>\n</mask>\n<rect x="21" y="21" width="13" height="13" rx="2" stroke-width="6" stroke="currentColor" mask="url(#stroke0_179_5115)"/>\n<path d="M16.5 10.5V15.5C16.5 16.0523 16.0523 16.5 15.5 16.5H10.5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>\n<path d="M8 8L16 16" stroke-width="3" stroke-linecap="round" stroke="currentColor"/>',
          "ids": [
            "stroke0_179_5115"
          ]
        },
        "preview-shortcut-added": {
          "viewBox": "-5.125 -5.125 51.25 51.25",
          "markup": '<path d="M21.5315 40C21.8049 39.7265 21.9585 39.3555 21.9584 38.9688L21.9587 28.7607L24.5779 28.806C26.5729 28.8611 28.5083 28.1227 29.9597 26.7529C30.4314 26.2841 30.8192 25.7379 31.1064 25.1381C31.5557 24.2169 31.728 23.185 31.6022 22.1678C31.4765 21.1506 31.0581 20.1918 30.398 19.4077C29.4641 18.25 28.3292 17.2702 27.0476 16.5152L25.7524 15.6614C25.5388 15.5314 25.3622 15.3486 25.2396 15.1306C25.1169 14.9127 25.0524 14.6668 25.0523 14.4167L25.0512 11.1427C25.051 11.0133 25.1013 10.889 25.1915 10.7962C25.2176 10.7581 25.2538 10.7281 25.2961 10.7095C25.3384 10.6909 25.385 10.6845 25.4307 10.691C26.4979 10.7223 27.5414 10.3721 28.3735 9.70319C29.2057 9.0343 29.7722 8.09059 29.9711 7.0416C30.0762 6.41446 30.0433 5.77195 29.8748 5.1588C29.7063 4.54566 29.4061 3.97662 28.9952 3.49132C28.5843 3.00603 28.0726 2.61613 27.4956 2.34879C26.9187 2.08145 26.2904 1.9431 25.6545 1.94336L15.5034 1.94129C14.4483 1.92829 13.4221 2.28656 12.6044 2.95348C11.7867 3.62039 11.2294 4.5535 11.03 5.58967C10.9248 6.2168 10.9575 6.85933 11.1259 7.47252C11.2943 8.08572 11.5943 8.65484 12.0051 9.14024C12.4159 9.62564 12.9276 10.0157 13.5045 10.2831C14.0814 10.5506 14.7097 10.6891 15.3456 10.6889L15.5023 10.6889C15.6209 10.6894 15.7345 10.7367 15.8183 10.8205C15.9022 10.9043 15.9494 11.0179 15.9499 11.1365L15.9499 14.4363C15.9496 14.6892 15.8836 14.9376 15.7583 15.1573C15.633 15.3769 15.4528 15.5603 15.2353 15.6892L14.1772 16.3162C12.8703 17.0818 11.7123 18.0771 10.7588 19.2541C10.0816 20.0878 9.6568 21.0978 9.53457 22.165C9.41234 23.2321 9.59776 24.312 10.069 25.2773C10.5374 26.285 11.284 27.1379 12.2208 27.7356C13.1576 28.3333 14.2457 28.6511 15.3569 28.6514L19.0466 28.7153L19.0422 38.9688C19.0423 39.2572 19.1278 39.5391 19.288 39.7789C19.4483 40.0186 19.676 40.2055 19.9424 40.3159C20.2089 40.4263 20.502 40.4552 20.7849 40.3989C21.0677 40.3427 21.3276 40.2039 21.5315 40Z" fill="var(--dwe-icon-ink, #270700)"/>'
        },
        "preview": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<g clip-path="url(#clip0_176_5040)">\n<path d="M31.5 3H22.5C20.5116 3.00238 18.6053 3.79332 17.1993 5.19933C15.7933 6.60534 15.0024 8.51161 15 10.5V10.65C13.3071 10.9981 11.786 11.9193 10.6931 13.2581C9.60013 14.597 9.00218 16.2717 9 18V18.15C7.30712 18.4981 5.78602 19.4193 4.69308 20.7581C3.60014 22.097 3.00218 23.7717 3 25.5L3 31.5C3.00238 33.4884 3.79332 35.3947 5.19933 36.8007C6.60534 38.2067 8.51161 38.9976 10.5 39H19.5C21.4884 38.9976 23.3947 38.2067 24.8007 36.8007C26.2067 35.3947 26.9976 33.4884 27 31.5V31.35C28.6929 31.0019 30.214 30.0807 31.3069 28.7419C32.3999 27.403 32.9978 25.7283 33 24V23.85C34.6929 23.5019 36.214 22.5807 37.3069 21.2419C38.3999 19.903 38.9978 18.2283 39 16.5V10.5C38.9976 8.51161 38.2067 6.60534 36.8007 5.19933C35.3947 3.79332 33.4884 3.00238 31.5 3V3ZM6 25.5C6 24.3065 6.47411 23.1619 7.31802 22.318C8.16193 21.4741 9.30653 21 10.5 21H19.5C20.3155 21.0022 21.115 21.2269 21.8122 21.6498C22.5095 22.0727 23.0782 22.6778 23.457 23.4L18.2745 28.5945L17.562 27.876C17.0308 27.3409 16.317 27.0263 15.5637 26.9955C14.8103 26.9646 14.0732 27.2196 13.5 27.7095L6.5685 33.6495C6.19976 32.9928 6.00413 32.2531 6 31.5V25.5ZM24 31.5C24 32.6935 23.5259 33.8381 22.682 34.682C21.8381 35.5259 20.6935 36 19.5 36H10.5C9.92485 35.9988 9.35537 35.8862 8.823 35.6685L15.432 30L16.146 30.7215C16.7086 31.2839 17.4715 31.5999 18.267 31.5999C19.0625 31.5999 19.8254 31.2839 20.388 30.7215L24 27.102V31.5ZM30 24C29.9962 24.9274 29.7059 25.8309 29.1689 26.587C28.6319 27.3432 27.8744 27.9149 27 28.224V25.5C26.9976 23.5116 26.2067 21.6053 24.8007 20.1993C23.3947 18.7933 21.4884 18.0024 19.5 18H12C12 16.8065 12.4741 15.6619 13.318 14.818C14.1619 13.9741 15.3065 13.5 16.5 13.5H25.5C26.6935 13.5 27.8381 13.9741 28.682 14.818C29.5259 15.6619 30 16.8065 30 18V24ZM36 16.5C35.9962 17.4274 35.7059 18.3309 35.1689 19.087C34.6319 19.8432 33.8744 20.4149 33 20.724V18C32.9976 16.0116 32.2067 14.1053 30.8007 12.6993C29.3947 11.2933 27.4884 10.5024 25.5 10.5H18C18 9.30653 18.4741 8.16193 19.318 7.31802C20.1619 6.47411 21.3065 6 22.5 6H31.5C32.6935 6 33.8381 6.47411 34.682 7.31802C35.5259 8.16193 36 9.30653 36 10.5V16.5ZM9 25.5C9 25.2033 9.08797 24.9133 9.2528 24.6666C9.41762 24.42 9.65189 24.2277 9.92597 24.1142C10.2001 24.0006 10.5017 23.9709 10.7926 24.0288C11.0836 24.0867 11.3509 24.2296 11.5607 24.4393C11.7704 24.6491 11.9133 24.9164 11.9712 25.2074C12.0291 25.4983 11.9994 25.7999 11.8858 26.074C11.7723 26.3481 11.58 26.5824 11.3334 26.7472C11.0867 26.912 10.7967 27 10.5 27C10.1022 27 9.72064 26.842 9.43934 26.5607C9.15804 26.2794 9 25.8978 9 25.5Z" fill="currentColor"/>\n</g>\n<defs>\n<clipPath id="clip0_176_5040">\n<rect width="36" height="36" fill="white" transform="translate(3 3)"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_176_5040"
          ]
        },
        "recent": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<rect x="6" y="6" width="30" height="30" rx="15" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M20.0464 11C20.0464 14.9941 19.6212 18.1433 21.3451 21.2441C23.069 24.3448 26.1035 25.9941 29.2388 27.5341" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>'
        },
        "refresh": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<path d="M21 7.19995C24.5454 7.20248 27.9647 8.5159 30.6 10.8876V8.39995C30.6 8.08169 30.7265 7.77647 30.9515 7.55142C31.1765 7.32638 31.4818 7.19995 31.8 7.19995C32.1183 7.19995 32.4235 7.32638 32.6486 7.55142C32.8736 7.77647 33 8.08169 33 8.39995V12C33 12.9547 32.6207 13.8704 31.9456 14.5455C31.2705 15.2207 30.3548 15.6 29.4 15.6H25.8C25.4818 15.6 25.1765 15.4735 24.9515 15.2485C24.7265 15.0234 24.6 14.7182 24.6 14.4C24.6 14.0817 24.7265 13.7765 24.9515 13.5514C25.1765 13.3264 25.4818 13.2 25.8 13.2H29.4C29.4405 13.194 29.4806 13.1855 29.52 13.1748C27.5646 11.2053 24.9863 9.97564 22.2251 9.69555C19.464 9.41546 16.6913 10.1023 14.3802 11.6389C12.0691 13.1756 10.363 15.4666 9.553 18.1211C8.74302 20.7756 8.87943 23.6289 9.93893 26.194C10.9984 28.7591 12.9154 30.8769 15.3625 32.1861C17.8096 33.4952 20.6352 33.9144 23.357 33.3722C26.0789 32.83 28.5281 31.3599 30.2868 29.213C32.0454 27.066 33.0044 24.3752 33 21.6C33 21.2817 33.1265 20.9765 33.3515 20.7514C33.5765 20.5264 33.8818 20.4 34.2 20.4C34.5183 20.4 34.8235 20.5264 35.0486 20.7514C35.2736 20.9765 35.4 21.2817 35.4 21.6C35.4 24.448 34.5555 27.2321 32.9732 29.6002C31.3909 31.9682 29.1419 33.8139 26.5107 34.9038C23.8794 35.9937 20.984 36.2789 18.1907 35.7233C15.3974 35.1676 12.8316 33.7962 10.8177 31.7823C8.80381 29.7684 7.43234 27.2026 6.87672 24.4093C6.32109 21.6159 6.60626 18.7206 7.69616 16.0893C8.78606 13.4581 10.6317 11.2091 12.9998 9.62679C15.3679 8.0445 18.152 7.19995 21 7.19995V7.19995Z" fill="var(--dwe-icon-ink, #270700)"/>'
        },
        "reveal": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<path d="M34 22.4667V32.6061C34 34.303 32.6745 36 30.4653 36H9.53472C7.32552 36 6 34.7273 6 32.6061V11.7561C6 9.70732 7.11933 8 10.1042 8H13.9587C15.8243 8 16.9436 8.68293 18.0629 9.70732L20.3016 11.7561" stroke-width="3" stroke-linecap="round" stroke="currentColor"/>\n<path d="M34.3333 8.5L19.3333 23.5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>\n<path d="M37 17C37 8.2 36.9235 8.12735 35.8421 7.1C34.7607 6.07265 34.6842 6 26 6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>'
        },
        "search": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<circle cx="17" cy="19" r="11" stroke-width="2" stroke="var(--dwe-icon-ink, #270700)"/>\n<line x1="25.4142" y1="27" x2="32" y2="33.5858" stroke-width="2" stroke-linecap="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<line x1="29.4749" y1="31" x2="32" y2="33.5251" stroke-width="3.5" stroke-linecap="round" stroke="var(--dwe-icon-ink, #270700)"/>'
        },
        "settings-explorer": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<rect x="2.5" y="21" width="37" height="11" rx="5.5" stroke-width="4" stroke="var(--dwe-icon-ink, #270700)"/>\n<rect x="6" y="24.5" width="6" height="4" rx="2" fill="#48AD00"/>\n<path d="M3 24L7.5 12C8.5 9.5 9.96569 9 11.8171 9H22" stroke-width="4" stroke-linecap="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M39 24L34.5 12C33.5 9.5 32.0343 9 30.1829 9H20" stroke-width="4" stroke-linecap="round" stroke="var(--dwe-icon-ink, #270700)"/>'
        },
        "star-on": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<use xlink:href="#stroke0_117_28713" fill="#FFA23E"/>\n<mask id="stroke1_117_28713" fill="white">\n<use xlink:href="#stroke0_117_28713"/>\n</mask>\n<path d="M14.6263 16.2334L6.2782 16.2152C4.3363 16.2109 3.52827 18.6978 5.10179 19.8358L11.8663 24.7279C12.571 25.2376 12.8656 26.1442 12.595 26.9707L9.99797 34.9046C9.39385 36.7502 11.5093 38.2871 13.0778 37.1423L19.8209 32.2206C20.5234 31.7079 21.4766 31.7079 22.1791 32.2206L28.9222 37.1423C30.4907 38.2871 32.6061 36.7502 32.002 34.9046L29.405 26.9707C29.1344 26.1442 29.429 25.2376 30.1337 24.7279L36.8982 19.8358C38.4717 18.6978 37.6637 16.2109 35.7218 16.2152L27.3737 16.2334C26.504 16.2353 25.7328 15.675 25.4658 14.8473L22.9035 6.90211C22.3074 5.05394 19.6926 5.05394 19.0965 6.90211L16.5342 14.8473C16.2672 15.675 15.496 16.2353 14.6263 16.2334Z" stroke-width="4" stroke="var(--dwe-icon-star-edge, #BD4500)" mask="url(#stroke1_117_28713)"/>\n<defs>\n<path id="stroke0_117_28713" d="M19.0965 6.90211C19.6926 5.05394 22.3074 5.05394 22.9035 6.90211L25.4658 14.8473C25.7328 15.675 26.504 16.2353 27.3737 16.2334L35.7218 16.2152C37.6637 16.2109 38.4717 18.6978 36.8982 19.8358L30.1337 24.7279C29.429 25.2376 29.1344 26.1442 29.405 26.9707L32.002 34.9046C32.6062 36.7502 30.4907 38.2871 28.9222 37.1423L22.1791 32.2206C21.4766 31.7079 20.5234 31.7079 19.8209 32.2206L13.0778 37.1423C11.5093 38.2871 9.39385 36.7502 9.99797 34.9046L12.595 26.9707C12.8656 26.1442 12.571 25.2376 11.8663 24.7279L5.10179 19.8358C3.52827 18.6978 4.3363 16.2109 6.2782 16.2152L14.6263 16.2334C15.496 16.2353 16.2672 15.675 16.5342 14.8473L19.0965 6.90211Z"/>\n</defs>',
          "ids": [
            "stroke1_117_28713",
            "stroke0_117_28713"
          ]
        },
        "star": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<mask id="stroke0_116_28705" fill="white">\n<path d="M19.0965 6.90211C19.6926 5.05394 22.3074 5.05394 22.9035 6.90211L25.4658 14.8473C25.7328 15.675 26.504 16.2353 27.3737 16.2334L35.7218 16.2152C37.6637 16.2109 38.4717 18.6978 36.8982 19.8358L30.1337 24.7279C29.429 25.2376 29.1344 26.1442 29.405 26.9707L32.002 34.9046C32.6062 36.7502 30.4907 38.2871 28.9222 37.1423L22.1791 32.2206C21.4766 31.7079 20.5234 31.7079 19.8209 32.2206L13.0778 37.1423C11.5093 38.2871 9.39385 36.7502 9.99797 34.9046L12.595 26.9707C12.8656 26.1442 12.571 25.2376 11.8663 24.7279L5.10179 19.8358C3.52827 18.6978 4.3363 16.2109 6.2782 16.2152L14.6263 16.2334C15.496 16.2353 16.2672 15.675 16.5342 14.8473L19.0965 6.90211Z"/>\n</mask>\n<path d="M14.6263 16.2334L6.2782 16.2152C4.3363 16.2109 3.52827 18.6978 5.10179 19.8358L11.8663 24.7279C12.571 25.2376 12.8656 26.1442 12.595 26.9707L9.99797 34.9046C9.39385 36.7502 11.5093 38.2871 13.0778 37.1423L19.8209 32.2206C20.5234 31.7079 21.4766 31.7079 22.1791 32.2206L28.9222 37.1423C30.4907 38.2871 32.6061 36.7502 32.002 34.9046L29.405 26.9707C29.1344 26.1442 29.429 25.2376 30.1337 24.7279L36.8982 19.8358C38.4717 18.6978 37.6637 16.2109 35.7218 16.2152L27.3737 16.2334C26.504 16.2353 25.7328 15.675 25.4658 14.8473L22.9035 6.90211C22.3074 5.05394 19.6926 5.05394 19.0965 6.90211L16.5342 14.8473C16.2672 15.675 15.496 16.2353 14.6263 16.2334Z" stroke-width="4" stroke="var(--dwe-icon-ink, #270700)" mask="url(#stroke0_116_28705)"/>',
          "ids": [
            "stroke0_116_28705"
          ]
        },
        "tab-fallback": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<path d="M2 10.4268C2 8.0122 3.26667 6 6.64444 6H16.3222C18.4333 6 19.7 6.80488 20.9667 8.0122L23.5 10.4268C24.3444 11.2317 25.6111 11.6341 26.8778 11.6341H36C38.3 11.6341 39.8 13.2549 39.8 15.5V32.5C39.8 34.5 38.3 36.5 35.8 36.5H6C3.5 36.5 2 35 2 32.5V10.4268Z" fill="var(--dwe-icon-muted, #A69F9D)"/>\n<rect x="4.5" y="14.5" width="33" height="4" rx="1.5" fill="var(--dwe-icon-highlight, #F9FAFB)"/>'
        },
        "unpin": {
          "viewBox": "-5.125 -5.125 51.25 51.25",
          "markup": '<rect x="7" y="16" width="26" height="20" rx="6" fill="var(--dwe-icon-ink, #270700)"/>\n<circle cx="20" cy="15" r="7.5" stroke-width="3" stroke="var(--dwe-icon-ink, #270700)"/>\n<rect x="18" y="22" width="4" height="8" rx="2" fill="white"/>'
        },
        "up": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<g clip-path="url(#clip0_176_5063)">\n<path d="M21.0001 13.1067C20.1241 13.1052 19.2563 13.2763 18.4464 13.6103C17.6365 13.9443 16.9004 14.4347 16.2801 15.0534L5.38681 25.9467C5.13574 26.1978 4.99469 26.5383 4.99469 26.8934C4.99469 27.2485 5.13574 27.589 5.38681 27.8401C5.63788 28.0911 5.97841 28.2322 6.33348 28.2322C6.68855 28.2322 7.02907 28.0911 7.28015 27.8401L18.1735 16.9467C18.9235 16.1977 19.9401 15.7769 21.0001 15.7769C22.0601 15.7769 23.0768 16.1977 23.8268 16.9467L34.7201 27.8401C34.9712 28.0911 35.3117 28.2322 35.6668 28.2322C36.0219 28.2322 36.3624 28.0911 36.6135 27.8401C36.8645 27.589 37.0056 27.2485 37.0056 26.8934C37.0056 26.5383 36.8645 26.1978 36.6135 25.9467L25.7201 15.0534C25.0999 14.4347 24.3638 13.9443 23.5539 13.6103C22.744 13.2763 21.8762 13.1052 21.0001 13.1067V13.1067Z" fill="currentColor"/>\n</g>\n<defs>\n<clipPath id="clip0_176_5063">\n<rect width="32" height="32" fill="white" transform="matrix(1 0 0 -1 5 36)"/>\n</clipPath>\n</defs>',
          "ids": [
            "clip0_176_5063"
          ]
        },
        "video-fullscreen": {
          "viewBox": "-5 -3.875 50 38.75",
          "markup": '<path d="M26.589 5.75656L34.1763 13.2561C34.311 13.3883 34.4824 13.4779 34.6688 13.5137C34.8551 13.5496 35.048 13.53 35.223 13.4575C35.3981 13.3849 35.5475 13.2627 35.6523 13.1063C35.7571 12.9499 35.8126 12.7663 35.8118 12.5786L35.8118 5.09247C35.8123 4.96724 35.7877 4.84315 35.7395 4.72735C35.6912 4.61155 35.6203 4.50634 35.5307 4.41778C35.4411 4.32923 35.3347 4.25908 35.2175 4.2114C35.1004 4.16371 34.9748 4.13942 34.8481 4.13993L27.2745 4.13993C27.0847 4.13916 26.8989 4.19403 26.7406 4.29763C26.5824 4.40122 26.4587 4.54887 26.3854 4.7219C26.312 4.89494 26.2922 5.0856 26.3284 5.26977C26.3647 5.45393 26.4554 5.62334 26.589 5.75656V5.75656Z" fill="currentColor" fill-opacity="0.5"/>\n<path d="M26.589 25.2434L34.1763 17.7439C34.311 17.6117 34.4824 17.5221 34.6688 17.4863C34.8551 17.4504 35.048 17.47 35.223 17.5425C35.3981 17.6151 35.5475 17.7373 35.6523 17.8937C35.7571 18.0501 35.8126 18.2337 35.8118 18.4214L35.8118 25.9075C35.8123 26.0328 35.7877 26.1569 35.7395 26.2727C35.6912 26.3885 35.6203 26.4937 35.5307 26.5822C35.4411 26.6708 35.3347 26.7409 35.2175 26.7886C35.1004 26.8363 34.9748 26.8606 34.8481 26.8601L27.2745 26.8601C27.0847 26.8608 26.8989 26.806 26.7406 26.7024C26.5824 26.5988 26.4587 26.4511 26.3854 26.2781C26.312 26.1051 26.2922 25.9144 26.3284 25.7302C26.3647 25.5461 26.4554 25.3767 26.589 25.2434V25.2434Z" fill="currentColor" fill-opacity="0.5"/>\n<path d="M13.4111 5.75656L5.82386 13.2561C5.68908 13.3883 5.51769 13.4779 5.33137 13.5137C5.14505 13.5496 4.95217 13.53 4.77711 13.4575C4.60204 13.3849 4.45267 13.2627 4.34787 13.1063C4.24307 12.9499 4.18755 12.7663 4.18833 12.5786L4.18833 5.09247C4.18781 4.96724 4.21239 4.84315 4.26063 4.72735C4.30888 4.61155 4.37984 4.50634 4.46943 4.41778C4.55902 4.32923 4.66546 4.25908 4.78261 4.2114C4.89976 4.16371 5.02531 4.13942 5.15201 4.13993L12.7257 4.13993C12.9155 4.13916 13.1013 4.19403 13.2595 4.29763C13.4178 4.40122 13.5414 4.54887 13.6148 4.7219C13.6881 4.89494 13.7079 5.0856 13.6717 5.26977C13.6354 5.45393 13.5447 5.62334 13.4111 5.75656V5.75656Z" fill="currentColor" fill-opacity="0.5"/>\n<path d="M13.4111 25.2434L5.82386 17.7439C5.68908 17.6117 5.51769 17.5221 5.33137 17.4863C5.14505 17.4504 4.95217 17.47 4.77711 17.5425C4.60204 17.6151 4.45267 17.7373 4.34787 17.8937C4.24307 18.0501 4.18755 18.2337 4.18833 18.4214L4.18833 25.9075C4.18781 26.0328 4.21239 26.1569 4.26063 26.2727C4.30888 26.3885 4.37984 26.4937 4.46943 26.5822C4.55902 26.6708 4.66546 26.7409 4.78261 26.7886C4.89976 26.8363 5.02531 26.8606 5.15201 26.8601L12.7257 26.8601C12.9155 26.8608 13.1013 26.806 13.2595 26.7024C13.4178 26.5988 13.5414 26.4511 13.6148 26.2781C13.6881 26.1051 13.7079 25.9144 13.6717 25.7302C13.6354 25.5461 13.5447 25.3767 13.4111 25.2434V25.2434Z" fill="currentColor" fill-opacity="0.5"/>\n<mask id="stroke0_156_205" fill="var(--dwe-icon-video-foreground, white)">\n<path d="M1.00012 5C1.00012 2.79086 2.79098 1 5.00012 1H35.0001C37.2093 1 39.0001 2.79086 39.0001 5V25.8253C39.0001 28.0344 37.2093 29.8253 35.0001 29.8253H5.00012C2.79098 29.8253 1.00012 28.0344 1.00012 25.8253V5Z"/>\n</mask>\n<path d="M5.00012 29.8253H35.0001C37.2093 29.8253 39.0001 28.0344 39.0001 25.8253V5C39.0001 2.79086 37.2093 1 35.0001 1H5.00012C2.79098 1 1.00012 2.79086 1.00012 5V25.8253C1.00012 28.0344 2.79098 29.8253 5.00012 29.8253Z" stroke-width="2" stroke="currentColor" mask="url(#stroke0_156_205)"/>',
          "ids": [
            "stroke0_156_205"
          ]
        },
        "video-mark": {
          "viewBox": "-6 -6 60 60",
          "markup": '<rect x="3" y="11" width="42" height="26" rx="5" fill="var(--dwe-icon-ink, #270700)"/>\n<path d="M23.6106 18.4739C21.6135 17.203 19 18.6376 19 21.0049V27.7182C19 30.0854 21.6135 31.5201 23.6106 30.2492L28.8854 26.8925C30.7379 25.7136 30.7379 23.0094 28.8854 21.8305L23.6106 18.4739Z" fill="var(--dwe-icon-video-foreground, white)"/>'
        },
        "video-play": {
          "viewBox": "-7 -7 70 70",
          "markup": '<g filter="url(#filter0_d_120_13360)">\n<rect x="4" y="4" width="48" height="48" rx="24" fill="var(--dwe-icon-ink, #270700)"/>\n<path d="M27.6106 22.1126C25.6135 20.8416 23 22.2763 23 24.6435V31.3568C23 33.7241 25.6135 35.1588 27.6106 33.8878L32.8854 30.5312C34.7379 29.3523 34.7379 26.6481 32.8854 25.4692L27.6106 22.1126Z" fill="var(--dwe-icon-video-foreground, white)"/>\n</g>\n<defs>\n<filter id="filter0_d_120_13360" x="0" y="0" width="56" height="56" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">\n<feFlood flood-opacity="0" result="BackgroundImageFix"/>\n<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>\n<feMorphology radius="4" operator="dilate" in="SourceAlpha" result="effect1_dropShadow_120_13360"/>\n<feOffset/>\n<feComposite in2="hardAlpha" operator="out"/>\n<feColorMatrix type="matrix" values="0 0 0 0 0.152941 0 0 0 0 0.027451 0 0 0 0 0 0 0 0 0.25 0"/>\n<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_120_13360"/>\n<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_120_13360" result="shape"/>\n</filter>\n</defs>',
          "ids": [
            "filter0_d_120_13360"
          ]
        },
        "video-replay": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<path d="M29.5 11.4992C28.5738 10.712 27.5373 10.0526 26.4168 9.54492C23.9189 8.41312 21.1291 8.09219 18.4395 8.6272C15.7498 9.16222 13.2952 10.5263 11.4205 12.5279C9.54588 14.5294 8.34525 17.0679 7.9873 19.7869C7.62935 22.5058 8.13205 25.2685 9.4248 27.6871C10.7175 30.1057 12.7354 32.0585 15.195 33.2715C17.6545 34.4844 20.4323 34.8964 23.138 34.4497C25.8438 34.003 28.3416 32.7199 30.2808 30.7808C32.5 28.5616 34 25.5 33.5 20.5" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M27.5 6C29.5 10.5 31 13.5 30 13.5H23" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>'
        },
        "workspace-scope-active": {
          "viewBox": "-5.125 -5.125 51.25 51.25",
          "markup": '<path d="M28.9593 22.0522C27.4873 22.3376 25.9662 22.2305 24.5487 21.7417C23.1313 21.2529 21.8674 20.3996 20.8843 19.2675C19.9011 18.1355 19.2333 16.7646 18.9479 15.2926C18.6625 13.8206 18.7695 12.2995 19.2583 10.882" stroke-width="3" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M29 33.5C12 42 -2.00002 23 9.5 10H19C18 17.5 22 22.5 29 22V33.5Z" fill="var(--dwe-icon-ink, #270700)"/>\n<path d="M8.54169 10.25H18.7917L29.0417 20.5V34.1667" stroke-width="3" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>\n<path d="M6.83331 25.625L20.5 25.625" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="white"/>\n<path d="M10.25 32.4585L20.5 32.4585" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="white"/>\n<circle cx="20.5" cy="20.5" r="15.375" stroke-width="3" stroke-linejoin="round" stroke="var(--dwe-icon-ink, #270700)"/>'
        },
        "workspace-scope": {
          "viewBox": "-5.125 -5.125 51.25 51.25",
          "markup": '<path d="M28.9593 22.0522C27.4873 22.3376 25.9662 22.2305 24.5487 21.7417C23.1313 21.2529 21.8674 20.3996 20.8843 19.2675C19.9011 18.1355 19.2333 16.7646 18.9479 15.2926C18.6625 13.8206 18.7695 12.2995 19.2583 10.882" stroke-width="3" stroke-linejoin="round" stroke="currentColor"/>\n<path d="M8.54169 10.25H18.7917L29.0417 20.5V34.1667" stroke-width="3" stroke-linejoin="round" stroke="currentColor"/>\n<path d="M6.83331 25.625L20.5 25.625" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>\n<path d="M11 32L20 32" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>\n<circle cx="20.5" cy="20.5" r="15.375" stroke-width="3" stroke-linejoin="round" stroke="currentColor"/>'
        },
        "workspace": {
          "viewBox": "-5.25 -5.25 52.5 52.5",
          "markup": '<mask id="stroke0_176_72" fill="white">\n<path d="M2 7.82927C2 5.19512 3.26667 3 6.64444 3H12.9778C15.0889 3 16.3556 3.87805 17.6222 5.19512L20.1556 7.82927C21 8.70732 22.2667 9.14634 23.5333 9.14634H36.2C38.3111 9.14634 40 10.9024 40 12.6585V35.4878C40 37.2439 38.7333 39 36.6222 39H6.22222C4.11111 39 2 37.2439 2 35.0488V7.82927Z"/>\n</mask>\n<path d="M6.64444 3C3.26667 3 2 5.19512 2 7.82927V35.0488C2 37.2439 4.11111 39 6.22222 39H36.6222C38.7333 39 40 37.2439 40 35.4878V12.6585C40 10.9024 38.3111 9.14634 36.2 9.14634H23.5333C22.2667 9.14634 21 8.70732 20.1556 7.82927L17.6222 5.19512C16.3556 3.87805 15.0889 3 12.9778 3H6.64444Z" stroke-width="6" stroke="currentColor" mask="url(#stroke0_176_72)"/>\n<rect x="20" y="15" width="14" height="4" rx="2" fill="currentColor"/>',
          "ids": [
            "stroke0_176_72"
          ]
        }
      };
    }
  });

  // src/ui/interface-icon.js
  function uniqueMarkup(asset2, prefix2) {
    let { markup } = asset2;
    for (const id of asset2.ids ?? []) {
      const qualified = prefix2 + "-" + id;
      markup = markup.replaceAll(`id="${id}"`, `id="${qualified}"`).replaceAll(`url(#${id})`, `url(#${qualified})`).replaceAll(`href="#${id}"`, `href="#${qualified}"`);
    }
    return markup;
  }
  function InterfaceIcon({ name, size, mark }) {
    const asset2 = interfaceIconAssets[name];
    const prefix2 = "dwe-icon-" + react.useId();
    const artwork = { __html: uniqueMarkup(asset2, prefix2) };
    const dockGlyph = "dsw-icon-panel-left-outline-regular";
    const hostIcon = name === "dock-to-sidebar" && document.getElementById(dockGlyph) ? react.createElement("use", { href: "#" + dockGlyph }) : null;
    return react.createElement("svg", {
      className: "dwe-interface-icon",
      width: size,
      height: size,
      viewBox: asset2.viewBox,
      fill: "none",
      focusable: "false",
      "aria-hidden": true,
      "data-dwe-interface-icon": name,
      dangerouslySetInnerHTML: mark || hostIcon ? void 0 : artwork
    }, mark ? react.createElement(
      react.Fragment,
      null,
      react.createElement("g", { dangerouslySetInnerHTML: artwork }),
      mark
    ) : hostIcon);
  }
  function icon(name, size = 22, mark) {
    return react.createElement(InterfaceIcon, { name, size, mark });
  }
  var init_interface_icon = __esm({
    "src/ui/interface-icon.js"() {
      init_inject_globals();
      init_interface_icon_assets();
    }
  });

  // src/ui/file-icon.js
  function FileMark({ name, base }) {
    const { FileTypeIcon } = primitives2 ?? {};
    if (!FileTypeIcon) return null;
    const h15 = react.createElement;
    const kind = nativeMarkKinds[name];
    const language = name === "file-code" || name === "file-default";
    return h15(
      "svg",
      { x: -3, y: 0, width: 40, height: 40, viewBox: "0 0 28 28" },
      language && h15(
        "g",
        { className: "dwe-file-language", transform: "translate(8 10.5)" },
        h15(FileTypeIcon, { path: base, size: 12 })
      ),
      kind && h15(FileTypeIcon, { kind, size: 28, className: "dwe-file-mark" })
    );
  }
  function fileIcon(name, kind = "file", size = kind === "drive" ? 22 : 16) {
    if (kind === "drive") return icon("drive", size);
    if (kind === "directory") return icon("file-folder", size);
    const base = name.split(/[\\/]/).at(-1).toLowerCase();
    if (isAudioFile(base)) return icon("audio-file", size);
    const mediaType = thumbnailType(base);
    if (mediaType?.startsWith("image/")) return icon("file-image", size);
    const artwork = mediaType?.startsWith("video/") ? "file-video" : /^(?:readme|changelog|contributing)$/.test(base) ? "file-markdown" : fileIcons.get(/\.([^.]+)$/.exec(base)?.[1]) ?? "file-default";
    const mark = nativeMarkKinds[artwork] || artwork === "file-default" ? react.createElement(FileMark, { name: artwork, base }) : void 0;
    return icon(artwork, size, mark);
  }
  var extensionsByIcon, fileIcons, nativeMarkKinds;
  var init_file_icon = __esm({
    "src/ui/file-icon.js"() {
      init_inject_globals();
      init_audio_types();
      init_thumbnail_types();
      init_interface_icon();
      extensionsByIcon = {
        "file-archive": "7z apk bz bz2 cab deb gz iso jar lz lz4 lzma rar rpm tar tbz tbz2 tgz txz war xz zip zst",
        "file-code": "asm bat c cc cmd cpp cs css diff go h hpp java js json jsonc jsx kt less lua m mjs php pl ps1 py rb rs sass scss sh sql swift toml ts tsx vue xml yaml yml",
        "file-document": "doc docm docx dot dotx odt pages rtf wps",
        "file-html": "htm html mht mhtml xhtml",
        "file-image": "ai dng eps psd raw svg svgz",
        "file-markdown": "markdown md mdown mdx mkd",
        "file-pdf": "pdf",
        "file-presentation": "key odp pot potx pps ppsx ppt pptm pptx",
        "file-spreadsheet": "csv et numbers ods tsv xls xlsb xlsm xlsx xlt xltx",
        "file-video": "asf flv m2ts mpegts mts rm rmvb vob"
      };
      fileIcons = new Map(Object.entries(extensionsByIcon).flatMap(([name, extensions2]) => extensions2.split(" ").map((extension) => [extension, name])));
      nativeMarkKinds = {
        "file-code": "code",
        "file-document": "word",
        "file-html": "html",
        "file-markdown": "markdown",
        "file-pdf": "pdf",
        "file-presentation": "ppt",
        "file-spreadsheet": "excel",
        "file-video": "video"
      };
    }
  });

  // src/vendor/formats/toml.js
  function parseToml(input) {
    const empty = { sections: [], counts: { keys: 0, tables: 0, arrays: 0 }, warnings: [] };
    let text;
    try {
      text = typeof input === "string" ? input.replace(/^\uFEFF/, "") : decodeUtf8(input);
    } catch (err) {
      return { ok: false, error: "TOML \u89E3\u6790\u5931\u8D25\uFF1A\u8F93\u5165\u4E0D\u662F\u6587\u672C", ...empty };
    }
    const warnings = [];
    if (text.length > MAX_CHARS) {
      return {
        ok: false,
        error: `TOML \u6587\u4EF6\u8FC7\u5927\uFF08${text.length} \u5B57\u7B26\uFF09\uFF0C\u7ED3\u6784\u5316\u9884\u89C8\u6700\u591A\u5904\u7406 ${MAX_CHARS} \u5B57\u7B26`,
        ...empty
      };
    }
    if (text.trim() === "") {
      return { ok: true, ...empty, warnings };
    }
    try {
      const parser = new Parser(text);
      parser.parse();
      const sections = [];
      let keys = 0;
      let tables = 0;
      let arrays = 0;
      collect(parser.root, "", sections, (entry) => {
        if (entry.kind === "value") keys += 1;
        else if (entry.kind === "table" && entry.explicit) tables += 1;
        else if (entry.kind === "array-of-tables") arrays += entry.items.length;
      });
      return { ok: true, sections, counts: { keys, tables, arrays }, warnings };
    } catch (err) {
      return {
        ok: false,
        error: err && err.message ? err.message : String(err),
        line: err && err.line,
        ...empty,
        warnings
      };
    }
  }
  function makeTable() {
    return { kind: "table", explicit: false, closed: false, entries: /* @__PURE__ */ new Map() };
  }
  function collect(table, path, out, count) {
    const rows = [];
    for (const [key, entry] of table.entries) {
      count(entry);
      if (entry.kind === "value") {
        rows.push({ key, type: entry.type, text: entry.text, line: entry.line });
      }
    }
    if (rows.length > 0 || table.explicit && path) {
      out.push({ header: path, rows });
    }
    for (const [key, entry] of table.entries) {
      const childPath = path ? `${path}.${key}` : key;
      if (entry.kind === "table") collect(entry, childPath, out, count);
      else if (entry.kind === "array-of-tables") {
        entry.items.forEach((item, index) => collect(item, `${childPath}[${index}]`, out, count));
      }
    }
  }
  function displayString(value) {
    const clipped = value.length > 240 ? `${value.slice(0, 240)}\u2026` : value;
    return JSON.stringify(clipped);
  }
  var MAX_CHARS, Parser;
  var init_toml = __esm({
    "src/vendor/formats/toml.js"() {
      init_inject_globals();
      init_text();
      MAX_CHARS = 2e6;
      Parser = class {
        constructor(text) {
          this.text = text;
          this.pos = 0;
          this.line = 1;
          this.column = 1;
          this.root = makeTable();
          this.current = this.root;
        }
        parse() {
          while (!this.eof()) {
            this.skipEmpty();
            if (this.eof()) break;
            if (this.peek() === "[") this.parseHeader();
            else {
              const line = this.line;
              const parts = this.parseKey();
              this.skipSpace();
              this.expect("=");
              const value = this.parseValue();
              this.assign(parts, {
                kind: "value",
                type: value.type,
                text: value.text,
                line
              });
              this.finishLine();
            }
          }
        }
        eof() {
          return this.pos >= this.text.length;
        }
        peek() {
          return this.pos < this.text.length ? this.text[this.pos] : "";
        }
        peekAt(offset) {
          const i = this.pos + offset;
          return i < this.text.length ? this.text[i] : "";
        }
        get() {
          const ch = this.text[this.pos++];
          if (ch === "\n") {
            this.line += 1;
            this.column = 1;
          } else {
            this.column += 1;
          }
          return ch;
        }
        error(message) {
          const err = new Error(`\u7B2C ${this.line} \u884C\uFF1A${message}`);
          err.line = this.line;
          err.column = this.column;
          return err;
        }
        expect(ch) {
          if (this.peek() !== ch) throw this.error(`\u671F\u671B\u300C${ch}\u300D`);
          this.get();
        }
        skipSpace() {
          while (this.peek() === " " || this.peek() === "	") this.get();
        }
        skipComment() {
          if (this.peek() !== "#") return;
          while (!this.eof() && this.peek() !== "\n") this.get();
        }
        skipEmpty() {
          while (!this.eof()) {
            this.skipSpace();
            if (this.peek() === "#") {
              this.skipComment();
              continue;
            }
            if (this.peek() === "\r") {
              this.get();
              if (this.peek() === "\n") this.get();
              continue;
            }
            if (this.peek() === "\n") {
              this.get();
              continue;
            }
            break;
          }
        }
        finishLine() {
          this.skipSpace();
          if (this.peek() === "#") this.skipComment();
          if (this.eof()) return;
          if (this.peek() === "\n") {
            this.get();
            return;
          }
          if (this.peek() === "\r") {
            this.get();
            if (this.peek() === "\n") this.get();
            return;
          }
          throw this.error("\u8FD9\u4E00\u884C\u672B\u5C3E\u8FD8\u6709\u65E0\u6CD5\u8BC6\u522B\u7684\u5185\u5BB9");
        }
        parseHeader() {
          this.expect("[");
          const array = this.peek() === "[";
          if (array) this.get();
          const parts = this.parseKey();
          this.skipSpace();
          this.expect("]");
          if (array) {
            this.skipSpace();
            this.expect("]");
          }
          this.finishLine();
          if (array) this.openArrayTable(parts);
          else this.openTable(parts);
        }
        descend(node, key) {
          const entry = node.entries.get(key);
          if (!entry) return null;
          if (entry.kind === "array-of-tables") {
            if (entry.items.length === 0) throw this.error(`\u8868\u6570\u7EC4\u300C${key}\u300D\u662F\u7A7A\u7684`);
            return entry.items[entry.items.length - 1];
          }
          if (entry.kind === "table") {
            if (entry.closed) throw this.error(`\u300C${key}\u300D\u662F\u5DF2\u7ECF\u5173\u95ED\u7684\u5185\u8054\u8868`);
            return entry;
          }
          throw this.error(`\u300C${key}\u300D\u5DF2\u7ECF\u6709\u503C\uFF0C\u4E0D\u80FD\u518D\u5F53\u4F5C\u8868`);
        }
        openTable(parts) {
          let node = this.root;
          for (let i = 0; i < parts.length - 1; i++) {
            const key2 = parts[i];
            let next = this.descend(node, key2);
            if (!next) {
              next = makeTable();
              node.entries.set(key2, next);
            }
            node = next;
          }
          const key = parts[parts.length - 1];
          const existing = node.entries.get(key);
          if (!existing) {
            const table = makeTable();
            table.explicit = true;
            node.entries.set(key, table);
            this.current = table;
            return;
          }
          if (existing.kind !== "table") throw this.error(`\u4E0D\u80FD\u628A\u300C${key}\u300D\u91CD\u65B0\u5B9A\u4E49\u6210\u8868`);
          if (existing.explicit) throw this.error(`\u8868\u300C${parts.join(".")}\u300D\u91CD\u590D\u5B9A\u4E49`);
          if (existing.closed) throw this.error(`\u4E0D\u80FD\u91CD\u65B0\u6253\u5F00\u5185\u8054\u8868\u300C${parts.join(".")}\u300D`);
          existing.explicit = true;
          this.current = existing;
        }
        openArrayTable(parts) {
          let node = this.root;
          for (let i = 0; i < parts.length - 1; i++) {
            const key2 = parts[i];
            let next = this.descend(node, key2);
            if (!next) {
              next = makeTable();
              node.entries.set(key2, next);
            }
            node = next;
          }
          const key = parts[parts.length - 1];
          let existing = node.entries.get(key);
          if (!existing) {
            existing = { kind: "array-of-tables", items: [] };
            node.entries.set(key, existing);
          } else if (existing.kind !== "array-of-tables") {
            throw this.error(`\u4E0D\u80FD\u628A\u300C${key}\u300D\u91CD\u65B0\u5B9A\u4E49\u6210\u8868\u6570\u7EC4`);
          }
          const table = makeTable();
          table.explicit = true;
          existing.items.push(table);
          this.current = table;
        }
        assign(parts, valueNode) {
          let node = this.current;
          for (let i = 0; i < parts.length - 1; i++) {
            const key2 = parts[i];
            let next = node.entries.get(key2);
            if (!next) {
              next = makeTable();
              node.entries.set(key2, next);
            } else if (next.kind === "array-of-tables") {
              if (next.items.length === 0) throw this.error(`\u8868\u6570\u7EC4\u300C${key2}\u300D\u662F\u7A7A\u7684`);
              next = next.items[next.items.length - 1];
            } else if (next.kind !== "table") {
              throw this.error(`\u300C${key2}\u300D\u5DF2\u7ECF\u6709\u503C\uFF0C\u4E0D\u80FD\u518D\u5D4C\u5957`);
            } else if (next.closed) {
              throw this.error(`\u300C${key2}\u300D\u662F\u5DF2\u7ECF\u5173\u95ED\u7684\u5185\u8054\u8868`);
            }
            node = next;
          }
          const key = parts[parts.length - 1];
          if (node.entries.has(key)) throw this.error(`\u91CD\u590D\u7684\u952E\u300C${key}\u300D`);
          node.entries.set(key, valueNode);
        }
        parseKey() {
          const parts = [];
          while (true) {
            this.skipSpace();
            parts.push(this.parseKeySegment());
            this.skipSpace();
            if (this.peek() === ".") {
              this.get();
              continue;
            }
            break;
          }
          return parts;
        }
        parseKeySegment() {
          const ch = this.peek();
          if (ch === '"' || ch === "'") {
            const parsed = this.parseString(ch === "'");
            return String(parsed.value);
          }
          let name = "";
          while (/[A-Za-z0-9_-]/.test(this.peek())) name += this.get();
          if (!name) throw this.error("\u7F3A\u5C11\u952E\u540D");
          return name;
        }
        parseValue() {
          this.skipSpaceAndBreaks();
          const ch = this.peek();
          if (ch === '"') return this.parseString(false);
          if (ch === "'") return this.parseString(true);
          if (ch === "[") return this.parseArray();
          if (ch === "{") return this.parseInlineTable();
          if (ch === "t" || ch === "f") return this.parseBool();
          if (ch === "+" || ch === "-" || ch === "i" || ch === "n" || ch === "." || ch >= "0" && ch <= "9") {
            return this.parseNumberOrDate();
          }
          throw this.error("\u65E0\u6CD5\u8BC6\u522B\u7684\u503C");
        }
        skipSpaceAndBreaks() {
          while (!this.eof()) {
            const ch = this.peek();
            if (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
              this.get();
              continue;
            }
            if (ch === "#") {
              this.skipComment();
              continue;
            }
            break;
          }
        }
        parseBool() {
          if (this.text.startsWith("true", this.pos) && !/[A-Za-z0-9_-]/.test(this.peekAt(4))) {
            this.pos += 4;
            this.column += 4;
            return { type: "bool", value: true, text: "true" };
          }
          if (this.text.startsWith("false", this.pos) && !/[A-Za-z0-9_-]/.test(this.peekAt(5))) {
            this.pos += 5;
            this.column += 5;
            return { type: "bool", value: false, text: "false" };
          }
          throw this.error("\u65E0\u6CD5\u8BC6\u522B\u7684\u503C");
        }
        parseNumberOrDate() {
          const date = this.matchDate();
          if (date) {
            this.pos += date.length;
            this.column += date.length;
            const type = date.includes("T") || date.includes(" ") ? "datetime" : date.includes(":") ? "time" : "date";
            return { type, value: date, text: date };
          }
          return this.parseNumber();
        }
        matchDate() {
          const rest = this.text.slice(this.pos, this.pos + 40);
          const match = /^(?:\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:[Zz]|[+-]\d{2}:\d{2})?)?|\d{2}:\d{2}:\d{2}(?:\.\d+)?)/.exec(rest);
          if (!match) return null;
          const after = this.text[this.pos + match[0].length];
          if (after && /[A-Za-z0-9_]/.test(after)) return null;
          return match[0];
        }
        parseNumber() {
          const start2 = this.pos;
          const startCol = this.column;
          let sign = "";
          if (this.peek() === "+" || this.peek() === "-") sign = this.get();
          const word = (this.peek() + this.peekAt(1) + this.peekAt(2)).toLowerCase();
          if (word === "inf" || word === "nan") {
            this.get();
            this.get();
            this.get();
            const raw2 = this.text.slice(start2, this.pos);
            if (word === "nan") return { type: "float", value: NaN, text: raw2 };
            const value2 = sign === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY;
            return { type: "float", value: value2, text: raw2 };
          }
          if (sign === "" && this.peek() === "0" && /[xob]/.test(this.peekAt(1))) {
            const baseChar = this.get() && this.get();
            const base = baseChar === "x" ? 16 : baseChar === "o" ? 8 : 2;
            const digits = this.readDigits(base);
            if (!digits) throw this.error("\u8FDB\u5236\u6570\u5B57\u7F3A\u5C11\u6570\u4F4D");
            const raw2 = this.text.slice(start2, this.pos);
            if (!/^(?:0[xob])[0-9A-Fa-f_]+$/.test(raw2) || raw2.includes("__") || raw2.endsWith("_")) {
              throw this.error("\u8FDB\u5236\u6570\u5B57\u91CC\u7684\u4E0B\u5212\u7EBF\u4E0D\u5408\u6CD5");
            }
            return { type: "integer", value: parseInt(digits, base), text: raw2 };
          }
          let rawBody = "";
          let sawDot = false;
          let sawExp = false;
          const takeDigits = () => {
            let any = false;
            if (this.peek() === "_") throw this.error("\u6570\u5B57\u4E0D\u80FD\u4EE5\u4E0B\u5212\u7EBF\u5F00\u5934");
            while (/[0-9_]/.test(this.peek())) {
              const ch = this.get();
              rawBody += ch;
              if (ch !== "_") any = true;
            }
            return any;
          };
          if (!takeDigits() && this.peek() !== ".") throw this.error("\u65E0\u6CD5\u8BC6\u522B\u7684\u6570\u5B57");
          if (this.peek() === ".") {
            sawDot = true;
            rawBody += this.get();
            if (!takeDigits()) throw this.error("\u5C0F\u6570\u70B9\u540E\u7F3A\u5C11\u6570\u4F4D");
          }
          if (this.peek() === "e" || this.peek() === "E") {
            sawExp = true;
            rawBody += this.get();
            if (this.peek() === "+" || this.peek() === "-") rawBody += this.get();
            if (!takeDigits()) throw this.error("\u6307\u6570\u90E8\u5206\u7F3A\u5C11\u6570\u4F4D");
          }
          const raw = this.text.slice(start2, this.pos);
          if (raw.includes("__") || /_\./.test(raw) || /\._/.test(raw) || raw.endsWith("_")) {
            throw this.error("\u6570\u5B57\u91CC\u7684\u4E0B\u5212\u7EBF\u4E0D\u5408\u6CD5");
          }
          const value = Number(raw.replace(/_/g, ""));
          if (!Number.isFinite(value) && raw.replace(/_/g, "") !== "0") {
          }
          this.column = startCol + (this.pos - start2);
          return {
            type: sawDot || sawExp ? "float" : "integer",
            value,
            text: raw
          };
        }
        readDigits(base) {
          const pattern = base === 16 ? /[0-9A-Fa-f_]/ : base === 8 ? /[0-7_]/ : /[01_]/;
          let digits = "";
          while (pattern.test(this.peek())) {
            const ch = this.get();
            if (ch !== "_") digits += ch;
          }
          return digits;
        }
        parseString(literal) {
          const quote = literal ? "'" : '"';
          this.expect(quote);
          if (this.peek() === quote && this.peekAt(1) === quote) {
            this.get();
            this.get();
            return this.parseMultiline(literal);
          }
          let value = "";
          while (!this.eof()) {
            const ch = this.get();
            if (ch === quote) return { type: "string", value, text: displayString(value) };
            if (ch === "\n" || ch === "\r") throw this.error("\u5B57\u7B26\u4E32\u6CA1\u6709\u7ED3\u675F");
            if (!literal && ch === "\\") value += this.parseEscape(false);
            else value += ch;
          }
          throw this.error("\u5B57\u7B26\u4E32\u6CA1\u6709\u7ED3\u675F");
        }
        parseMultiline(literal) {
          const quote = literal ? "'" : '"';
          if (this.peek() === "\r") this.get();
          if (this.peek() === "\n") this.get();
          let value = "";
          while (!this.eof()) {
            if (this.peek() === quote && this.peekAt(1) === quote && this.peekAt(2) === quote) {
              this.get();
              this.get();
              this.get();
              return { type: "string", value, text: displayString(value) };
            }
            const ch = this.get();
            if (!literal && ch === "\\") {
              if (this.peek() === "\r" || this.peek() === "\n") {
                if (this.peek() === "\r") this.get();
                if (this.peek() === "\n") this.get();
                while (this.peek() === " " || this.peek() === "	" || this.peek() === "\n" || this.peek() === "\r") this.get();
                continue;
              }
              value += this.parseEscape(true);
            } else {
              value += ch;
            }
          }
          throw this.error("\u591A\u884C\u5B57\u7B26\u4E32\u6CA1\u6709\u7ED3\u675F");
        }
        parseEscape() {
          const ch = this.get();
          const simple = { b: "\b", t: "	", n: "\n", f: "\f", r: "\r", '"': '"', "\\": "\\" };
          if (Object.prototype.hasOwnProperty.call(simple, ch)) return simple[ch];
          if (ch === "u" || ch === "U") {
            const width = ch === "u" ? 4 : 8;
            const hex = this.text.slice(this.pos, this.pos + width);
            if (!/^[0-9A-Fa-f]+$/.test(hex) || hex.length !== width) throw this.error("Unicode \u8F6C\u4E49\u4E0D\u5B8C\u6574");
            this.pos += width;
            this.column += width;
            const code = parseInt(hex, 16);
            if (code > 1114111) throw this.error("Unicode \u7801\u70B9\u8D85\u51FA\u8303\u56F4");
            return String.fromCodePoint(code);
          }
          throw this.error(`\u975E\u6CD5\u8F6C\u4E49 \\${ch}`);
        }
        parseArray() {
          this.expect("[");
          const items = [];
          while (true) {
            this.skipSpaceAndBreaks();
            if (this.peek() === "]") {
              this.get();
              break;
            }
            items.push(this.parseValue());
            this.skipSpaceAndBreaks();
            if (this.peek() === ",") {
              this.get();
              continue;
            }
            if (this.peek() === "]") {
              this.get();
              break;
            }
            throw this.error("\u6570\u7EC4\u5143\u7D20\u4E4B\u95F4\u9700\u8981\u9017\u53F7");
          }
          const shown = items.slice(0, 32).map((item) => item.text);
          const suffix = items.length > 32 ? `, \u2026 +${items.length - 32}` : "";
          return {
            type: "array",
            value: items.map((item) => item.value),
            text: `[${shown.join(", ")}${suffix}]`
          };
        }
        parseInlineTable() {
          this.expect("{");
          const pairs = [];
          const seen = /* @__PURE__ */ new Set();
          while (true) {
            this.skipSpaceAndBreaks();
            if (this.peek() === "}") {
              this.get();
              break;
            }
            const parts = this.parseKey();
            const name = parts.join(".");
            if (seen.has(name)) throw this.error(`\u5185\u8054\u8868\u91CC\u91CD\u590D\u7684\u952E\u300C${name}\u300D`);
            seen.add(name);
            this.skipSpace();
            this.expect("=");
            const value = this.parseValue();
            pairs.push(`${name} = ${value.text}`);
            this.skipSpaceAndBreaks();
            if (this.peek() === ",") {
              this.get();
              continue;
            }
            if (this.peek() === "}") {
              this.get();
              break;
            }
            throw this.error("\u5185\u8054\u8868\u5B57\u6BB5\u4E4B\u95F4\u9700\u8981\u9017\u53F7");
          }
          return { type: "inline-table", value: null, text: `{ ${pairs.join(", ")} }` };
        }
      };
    }
  });

  // src/vendor/formats/ihex.js
  function parseIntelHex(input) {
    const blank = { records: 0, dataBytes: 0, start: null, end: null, entry: null, eof: false, ranges: [], errors: [], warnings: [] };
    let text;
    try {
      text = typeof input === "string" ? input.replace(/^\uFEFF/, "") : decodeUtf8(input);
    } catch (err) {
      return { ok: false, error: "Intel HEX \u89E3\u6790\u5931\u8D25\uFF1A\u8F93\u5165\u4E0D\u662F\u6587\u672C", ...blank };
    }
    const lines = text.split(/\r?\n/);
    const warnings = [];
    const errors = [];
    const chunks = [];
    let records = 0;
    let dataBytes = 0;
    let eof = false;
    let entry = null;
    let upper = 0;
    let segment = 0;
    let addressMode = "none";
    let stopped = false;
    for (let index = 0; index < lines.length; index++) {
      if (stopped) break;
      const lineNo = index + 1;
      const line = lines[index].trim();
      if (!line) continue;
      if (!line.startsWith(":")) {
        errors.push({ line: lineNo, message: "\u4E0D\u662F\u4EE5 : \u5F00\u5934\u7684 Intel HEX \u8BB0\u5F55" });
        if (errors.length > 40) {
          warnings.push("\u9519\u8BEF\u592A\u591A\uFF0C\u540E\u9762\u7684\u884C\u4E0D\u518D\u68C0\u67E5");
          break;
        }
        continue;
      }
      if (records >= MAX_LINES) {
        warnings.push(`\u8BB0\u5F55\u8D85\u8FC7 ${MAX_LINES} \u6761\uFF0C\u53EA\u89E3\u6790\u4E86\u524D\u9762\u7684\u90E8\u5206`);
        stopped = true;
        break;
      }
      const parsed = parseRecord(line, lineNo);
      if (parsed.error) {
        errors.push({ line: lineNo, message: parsed.error });
        continue;
      }
      records += 1;
      if (parsed.type === 0) {
        const base = addressMode === "segment" ? (segment << 4) + parsed.address : (upper << 16) + parsed.address;
        chunks.push({ address: base >>> 0, data: parsed.data });
        dataBytes += parsed.data.length;
      } else if (parsed.type === 1) {
        eof = true;
      } else if (parsed.type === 2) {
        if (parsed.data.length !== 2) {
          errors.push({ line: lineNo, message: "\u6269\u5C55\u6BB5\u5730\u5740\u8BB0\u5F55\u957F\u5EA6\u5E94\u4E3A 2" });
          continue;
        }
        segment = parsed.data[0] << 8 | parsed.data[1];
        addressMode = "segment";
        upper = 0;
      } else if (parsed.type === 4) {
        if (parsed.data.length !== 2) {
          errors.push({ line: lineNo, message: "\u6269\u5C55\u7EBF\u6027\u5730\u5740\u8BB0\u5F55\u957F\u5EA6\u5E94\u4E3A 2" });
          continue;
        }
        upper = parsed.data[0] << 8 | parsed.data[1];
        addressMode = "linear";
        segment = 0;
      } else if (parsed.type === 3) {
        if (parsed.data.length !== 4) {
          errors.push({ line: lineNo, message: "\u8D77\u59CB\u6BB5\u5730\u5740\u8BB0\u5F55\u957F\u5EA6\u5E94\u4E3A 4" });
          continue;
        }
        const cs = parsed.data[0] << 8 | parsed.data[1];
        const ip = parsed.data[2] << 8 | parsed.data[3];
        entry = { kind: "segment", address: (cs << 4) + ip >>> 0 };
      } else if (parsed.type === 5) {
        if (parsed.data.length !== 4) {
          errors.push({ line: lineNo, message: "\u8D77\u59CB\u7EBF\u6027\u5730\u5740\u8BB0\u5F55\u957F\u5EA6\u5E94\u4E3A 4" });
          continue;
        }
        const address = (parsed.data[0] << 24 | parsed.data[1] << 16 | parsed.data[2] << 8 | parsed.data[3]) >>> 0;
        entry = { kind: "linear", address };
      } else {
        warnings.push(`\u7B2C ${lineNo} \u884C\uFF1A\u5FFD\u7565\u672A\u77E5\u8BB0\u5F55\u7C7B\u578B 0x${parsed.type.toString(16).padStart(2, "0")}`);
      }
    }
    if (records === 0) {
      return { ok: false, error: "\u4E0D\u662F Intel HEX\uFF08\u6CA1\u6709\u6709\u6548\u7684 : \u8BB0\u5F55\uFF09", ...blank, errors, warnings };
    }
    if (!eof) warnings.push("\u6587\u4EF6\u6CA1\u6709\u7ED3\u675F\u8BB0\u5F55\uFF08\u7C7B\u578B 01\uFF09");
    const ranges = mergeChunks(chunks);
    let start2 = null;
    let end = null;
    const shown = [];
    for (let i = 0; i < ranges.length; i++) {
      const range = ranges[i];
      if (start2 === null || range.address < start2) start2 = range.address;
      const rangeEnd = range.address + range.data.length;
      if (end === null || rangeEnd > end) end = rangeEnd;
      if (i < MAX_RANGES) {
        shown.push({
          address: range.address,
          length: range.data.length,
          data: range.data
        });
      }
    }
    if (ranges.length > MAX_RANGES) {
      warnings.push(`\u5730\u5740\u533A\u95F4\u8F83\u591A\uFF0C\u5217\u8868\u53EA\u5C55\u793A\u524D ${MAX_RANGES} \u6BB5`);
    }
    return {
      ok: true,
      records,
      dataBytes,
      start: start2,
      end,
      entry,
      eof,
      ranges: shown,
      errors,
      warnings
    };
  }
  function formatHexDump(bytes, base, maxBytes) {
    const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(0);
    const count = Math.min(view.length, maxBytes == null ? view.length : maxBytes);
    const lines = [];
    for (let offset = 0; offset < count; offset += 16) {
      const slice = view.subarray(offset, Math.min(count, offset + 16));
      const hex = [];
      let ascii2 = "";
      for (let i = 0; i < 16; i++) {
        if (i < slice.length) {
          const value = slice[i];
          hex.push(value.toString(16).padStart(2, "0"));
          ascii2 += value >= 32 && value < 127 ? String.fromCharCode(value) : ".";
        } else {
          hex.push("  ");
        }
      }
      const address = base + offset >>> 0;
      lines.push(`${address.toString(16).padStart(8, "0")}  ${hex.join(" ")}  ${ascii2}`);
    }
    return lines;
  }
  function parseRecord(line, lineNo) {
    const hex = line.slice(1);
    if (hex.length < 10 || hex.length % 2 !== 0 || /[^0-9a-fA-F]/.test(hex)) {
      return { error: "\u8BB0\u5F55\u91CC\u6709\u975E\u6CD5\u5341\u516D\u8FDB\u5236\u6216\u957F\u5EA6\u4E0D\u5BF9" };
    }
    const bytes = new Uint8Array(hex.length / 2);
    for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    let sum = 0;
    for (let i = 0; i < bytes.length; i++) sum = sum + bytes[i] & 255;
    if (sum !== 0) return { error: "checksum \u4E0D\u6B63\u786E" };
    const length = bytes[0];
    if (bytes.length !== length + 5) return { error: `\u58F0\u660E\u957F\u5EA6 ${length} \u4E0E\u5B9E\u9645\u5B57\u8282\u6570\u4E0D\u7B26` };
    const address = bytes[1] << 8 | bytes[2];
    const type = bytes[3];
    return { address, type, data: bytes.subarray(4, 4 + length), line: lineNo };
  }
  function mergeChunks(chunks) {
    const ranges = [];
    for (const chunk of chunks) {
      writeChunk(ranges, chunk.address, chunk.data);
    }
    ranges.sort((a, b) => a.address - b.address);
    const merged = [];
    for (const range of ranges) {
      const last = merged[merged.length - 1];
      if (last && range.address <= last.address + last.data.length) {
        const start2 = last.address;
        const end = Math.max(last.address + last.data.length, range.address + range.data.length);
        const next = new Uint8Array(end - start2);
        next.set(last.data, 0);
        next.set(range.data, range.address - start2);
        last.data = next;
      } else {
        merged.push({ address: range.address, data: range.data });
      }
    }
    return merged;
  }
  function writeChunk(ranges, address, data) {
    for (const range of ranges) {
      const end = range.address + range.data.length;
      if (address >= range.address && address <= end) {
        const need = address + data.length;
        if (need > end) {
          const next = new Uint8Array(need - range.address);
          next.set(range.data, 0);
          range.data = next;
        }
        range.data.set(data, address - range.address);
        return;
      }
    }
    ranges.push({ address, data: Uint8Array.from(data) });
  }
  var MAX_LINES, MAX_RANGES;
  var init_ihex = __esm({
    "src/vendor/formats/ihex.js"() {
      init_inject_globals();
      init_text();
      MAX_LINES = 4e5;
      MAX_RANGES = 64;
    }
  });

  // src/vendor/formats/jcamp.js
  function parseJcamp(input) {
    const blank = blankResult();
    let text;
    try {
      text = typeof input === "string" ? input.replace(/^\uFEFF/, "") : decodeUtf8(input);
    } catch (err) {
      return { ok: false, error: "JCAMP-DX \u89E3\u6790\u5931\u8D25\uFF1A\u8F93\u5165\u4E0D\u662F\u6587\u672C", ...blank };
    }
    if (!/^\s*##/m.test(text) && !text.includes("\n##")) {
      return { ok: false, error: "\u4E0D\u662F JCAMP-DX\uFF08\u627E\u4E0D\u5230 ## \u6807\u8BB0\uFF09", ...blank };
    }
    const records = splitRecords(text);
    const headers = [];
    const warnings = [];
    let data = null;
    let form = "";
    for (const record of records) {
      if (record.key === "END" || record.key === "") continue;
      if (record.key === "XYDATA" || record.key === "XYPOINTS" || record.key === "PEAKTABLE" || record.key === "DATATABLE") {
        const split = splitForm(record.lines);
        form = split.form || (record.key === "PEAKTABLE" || record.key === "XYPOINTS" ? "XY..XY" : "X++(Y..Y)");
        data = { key: record.key, form, lines: split.data };
        continue;
      }
      if (record.key === "NTUPLES") warnings.push("NTUPLES \u591A\u9875\u6570\u636E\u6CA1\u6709\u5C55\u5F00\uFF0C\u53EA\u663E\u793A\u8868\u5934");
      const value = record.lines.join(" ").trim();
      if (headers.length < 48 && value) headers.push({ key: record.rawKey, value: value.slice(0, 240) });
    }
    const lookup = (name) => {
      const found = records.find((record) => record.key === name);
      return found ? found.lines.join(" ").trim() : "";
    };
    const number = (name) => {
      const raw = lookup(name);
      if (!raw) return null;
      const value = Number(raw);
      return Number.isFinite(value) ? value : null;
    };
    const result = {
      ok: true,
      title: lookup("TITLE"),
      dataType: lookup("DATATYPE"),
      xUnits: lookup("XUNITS"),
      yUnits: lookup("YUNITS"),
      origin: lookup("ORIGIN"),
      owner: lookup("OWNER"),
      jcamp: lookup("JCAMP-DX") || lookup("JCAMP"),
      npoints: number("NPOINTS"),
      firstX: number("FIRSTX"),
      lastX: number("LASTX"),
      deltaX: number("DELTAX"),
      xFactor: number("XFACTOR") ?? 1,
      yFactor: number("YFACTOR") ?? 1,
      headers,
      warnings,
      x: new Float64Array(0),
      y: new Float64Array(0),
      xMin: 0,
      xMax: 0,
      yMin: 0,
      yMax: 0,
      plotted: 0,
      total: 0,
      downsampled: false
    };
    if (!data) {
      if (lookup("TITLE") || lookup("JCAMP-DX") || lookup("DATATYPE")) {
        result.warnings.push("\u6709 JCAMP \u8868\u5934\uFF0C\u4F46\u6CA1\u6709 XYDATA / PEAK TABLE \u6570\u636E");
        return result;
      }
      return { ok: false, error: "\u4E0D\u662F\u53EF\u8BC6\u522B\u7684 JCAMP-DX \u8C31\u56FE", ...blank, headers, warnings };
    }
    const points = decodeData(data, result, warnings);
    result.total = points.x.length;
    if (result.npoints != null && result.npoints !== points.x.length) {
      warnings.push(`NPOINTS=${result.npoints}\uFF0C\u5B9E\u9645\u89E3\u6790\u5230 ${points.x.length} \u4E2A\u70B9`);
    }
    const plot = downsample(points.x, points.y, PLOT_POINTS);
    result.x = plot.x;
    result.y = plot.y;
    result.plotted = plot.x.length;
    result.downsampled = plot.downsampled;
    if (plot.x.length > 0) {
      let xMin = Infinity, xMax = -Infinity, yMin = Infinity, yMax = -Infinity;
      for (let i = 0; i < plot.x.length; i++) {
        const x = plot.x[i];
        const y = plot.y[i];
        if (x < xMin) xMin = x;
        if (x > xMax) xMax = x;
        if (y < yMin) yMin = y;
        if (y > yMax) yMax = y;
      }
      result.xMin = xMin;
      result.xMax = xMax;
      result.yMin = yMin;
      result.yMax = yMax;
    } else {
      result.warnings.push("\u6570\u636E\u6BB5\u662F\u7A7A\u7684");
    }
    return result;
  }
  function blankResult() {
    return {
      title: "",
      dataType: "",
      xUnits: "",
      yUnits: "",
      origin: "",
      owner: "",
      jcamp: "",
      npoints: null,
      firstX: null,
      lastX: null,
      deltaX: null,
      xFactor: 1,
      yFactor: 1,
      headers: [],
      warnings: [],
      x: new Float64Array(0),
      y: new Float64Array(0),
      xMin: 0,
      xMax: 0,
      yMin: 0,
      yMax: 0,
      plotted: 0,
      total: 0,
      downsampled: false
    };
  }
  function splitRecords(text) {
    const lines = text.split(/\r?\n/);
    const records = [];
    let current = null;
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("$$")) continue;
      if (trimmed.startsWith("##")) {
        if (current) records.push(current);
        const body = trimmed.slice(2);
        const eq = body.indexOf("=");
        const rawKey = (eq >= 0 ? body.slice(0, eq) : body).trim();
        const key = rawKey.replace(/[\s._-]/g, "").toUpperCase();
        const value = eq >= 0 ? body.slice(eq + 1).trim() : "";
        current = { key, rawKey, lines: value ? [value] : [] };
      } else if (current) {
        current.lines.push(trimmed);
      }
    }
    if (current) records.push(current);
    return records;
  }
  function splitForm(lines) {
    if (lines.length === 0) return { form: "", data: [] };
    const first = lines[0].trim();
    const match = /^\((.+)\)\s*$/.exec(first);
    if (match) return { form: match[1].replace(/\s+/g, "").toUpperCase(), data: lines.slice(1) };
    return { form: "", data: lines };
  }
  function decodeData(data, meta, warnings) {
    const xs = [];
    const ys = [];
    const paired = data.form.includes("XY") && !data.form.includes("X++");
    const delta = meta.deltaX != null ? meta.deltaX : meta.firstX != null && meta.lastX != null && meta.npoints && meta.npoints > 1 ? (meta.lastX - meta.firstX) / (meta.npoints - 1) : 1;
    for (const line of data.lines) {
      if (xs.length >= MAX_POINTS) {
        warnings.push(`\u70B9\u6570\u8D85\u8FC7 ${MAX_POINTS}\uFF0C\u540E\u9762\u7684\u70B9\u5DF2\u8DF3\u8FC7`);
        break;
      }
      const remaining = MAX_POINTS - xs.length;
      const limit = paired ? remaining * 2 : remaining + 1;
      const values = decodeLine(line, limit);
      if (values.length === limit) warnings.push(`\u5DF2\u8FBE\u5230 ${MAX_POINTS} \u70B9\u7684\u9884\u89C8\u4E0A\u9650`);
      if (values.length === 0) continue;
      if (paired) {
        for (let i = 0; i + 1 < values.length && xs.length < MAX_POINTS; i += 2) {
          xs.push(values[i] * meta.xFactor);
          ys.push(values[i + 1] * meta.yFactor);
        }
      } else {
        const x0 = values[0] * meta.xFactor;
        for (let i = 1; i < values.length && xs.length < MAX_POINTS; i++) {
          xs.push(x0 + (i - 1) * delta);
          ys.push(values[i] * meta.yFactor);
        }
      }
    }
    return { x: xs, y: ys };
  }
  function decodeLine(line, limit = MAX_POINTS) {
    const values = [];
    let last = 0;
    let lastDif = 0;
    let i = 0;
    while (i < line.length && values.length < limit) {
      const ch = line[i];
      if (ch === " " || ch === "	" || ch === "," || ch === ";") {
        i += 1;
        continue;
      }
      if (ch === "+" || ch === "-" || ch === "." || ch >= "0" && ch <= "9") {
        const match = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(line.slice(i));
        if (!match) {
          i += 1;
          continue;
        }
        const value = Number(match[0]);
        if (Number.isFinite(value)) {
          lastDif = values.length === 0 ? 0 : value - last;
          last = value;
          values.push(value);
        }
        i += match[0].length;
        continue;
      }
      const token = readPac(line, i);
      if (!token) {
        i += 1;
        continue;
      }
      if (token.mode === "abs") {
        lastDif = values.length === 0 ? 0 : token.value - last;
        last = token.value;
        values.push(last);
      } else if (token.mode === "dif") {
        lastDif = token.value;
        last += token.value;
        values.push(last);
      } else {
        const repeats = Math.min(token.value - 1, limit - values.length);
        for (let extra = 0; extra < repeats; extra++) {
          last += lastDif;
          values.push(last);
        }
      }
      i = token.next;
    }
    return values;
  }
  function readPac(line, index) {
    const first = line[index];
    let mode = null;
    let digit = null;
    if (Object.prototype.hasOwnProperty.call(SQZ, first)) {
      mode = "abs";
      digit = SQZ[first];
    } else if (Object.prototype.hasOwnProperty.call(DIF, first)) {
      mode = "dif";
      digit = DIF[first];
    } else if (Object.prototype.hasOwnProperty.call(DUP, first)) {
      mode = "dup";
      digit = DUP[first];
    } else {
      return null;
    }
    let value = Math.abs(digit);
    const negative = digit < 0;
    let cursor = index + 1;
    while (cursor < line.length) {
      const ch = line[cursor];
      let next = null;
      if (mode === "dup") {
        if (Object.prototype.hasOwnProperty.call(DUP, ch)) next = DUP[ch];
      } else if (mode === "abs") {
        if (Object.prototype.hasOwnProperty.call(SQZ, ch)) next = Math.abs(SQZ[ch]);
      } else if (Object.prototype.hasOwnProperty.call(DIF, ch)) {
        next = Math.abs(DIF[ch]);
      }
      if (next == null) break;
      value = value * 10 + next;
      cursor += 1;
    }
    if (negative) value = -value;
    return { mode, value, next: cursor };
  }
  function downsample(xs, ys, maxPoints) {
    if (xs.length <= maxPoints) {
      return { x: Float64Array.from(xs), y: Float64Array.from(ys), downsampled: false };
    }
    const buckets = Math.floor(maxPoints / 2);
    const outX = new Float64Array(buckets * 2);
    const outY = new Float64Array(buckets * 2);
    const size = xs.length / buckets;
    for (let bucket = 0; bucket < buckets; bucket++) {
      const start2 = Math.floor(bucket * size);
      const end = Math.max(start2 + 1, Math.min(xs.length, Math.floor((bucket + 1) * size)));
      let minIndex = start2;
      let maxIndex = start2;
      for (let i = start2; i < end; i++) {
        if (ys[i] < ys[minIndex]) minIndex = i;
        if (ys[i] > ys[maxIndex]) maxIndex = i;
      }
      const first = Math.min(minIndex, maxIndex);
      const second = Math.max(minIndex, maxIndex);
      outX[bucket * 2] = xs[first];
      outY[bucket * 2] = ys[first];
      outX[bucket * 2 + 1] = xs[second];
      outY[bucket * 2 + 1] = ys[second];
    }
    return { x: outX, y: outY, downsampled: true };
  }
  var MAX_POINTS, PLOT_POINTS, SQZ, DIF, DUP;
  var init_jcamp = __esm({
    "src/vendor/formats/jcamp.js"() {
      init_inject_globals();
      init_text();
      MAX_POINTS = 2e5;
      PLOT_POINTS = 8e3;
      SQZ = { "@": 0, A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8, I: 9, a: -1, b: -2, c: -3, d: -4, e: -5, f: -6, g: -7, h: -8, i: -9 };
      DIF = { "%": 0, J: 1, K: 2, L: 3, M: 4, N: 5, O: 6, P: 7, Q: 8, R: 9, j: -1, k: -2, l: -3, m: -4, n: -5, o: -6, p: -7, q: -8, r: -9 };
      DUP = { S: 1, T: 2, U: 3, V: 4, W: 5, X: 6, Y: 7, Z: 8, s: 9 };
    }
  });

  // src/vendor/formats/vcd.js
  function parseVcd(input) {
    const blank = { timescale: null, date: "", version: "", signals: [], endTime: 0, warnings: [], truncated: false };
    let text;
    try {
      text = typeof input === "string" ? input.replace(/^\uFEFF/, "") : decodeUtf8(input);
    } catch (err) {
      return { ok: false, error: "VCD \u89E3\u6790\u5931\u8D25\uFF1A\u8F93\u5165\u4E0D\u662F\u6587\u672C", ...blank };
    }
    const warnings = [];
    let truncated = false;
    if (text.length > MAX_CHARS2) {
      text = text.slice(0, MAX_CHARS2);
      truncated = true;
      warnings.push("\u6587\u4EF6\u8F83\u5927\uFF0C\u53EA\u89E3\u6790\u4E86\u524D 8 MB");
    }
    if (!text.includes("$var") && !text.includes("$timescale") && !text.includes("$scope")) {
      return { ok: false, error: "\u4E0D\u662F VCD\uFF08\u627E\u4E0D\u5230 $var / $scope / $timescale\uFF09", ...blank };
    }
    const byId = /* @__PURE__ */ new Map();
    const signals = [];
    const scope = [];
    let timescale = { value: 1, unit: "ns", text: "1 ns", seconds: 1e-9 };
    let date = "";
    let version = "";
    let time = 0;
    let changes = 0;
    let i = 0;
    const skipWs = () => {
      while (i < text.length && /\s/.test(text[i])) i += 1;
    };
    const readWord = () => {
      skipWs();
      const start2 = i;
      while (i < text.length && !/\s/.test(text[i])) i += 1;
      return text.slice(start2, i);
    };
    const readUntilEnd = () => {
      const marker2 = text.indexOf("$end", i);
      if (marker2 < 0) {
        const rest = text.slice(i);
        i = text.length;
        return rest;
      }
      const body = text.slice(i, marker2);
      i = marker2 + 4;
      return body;
    };
    const record = (id, value) => {
      const signal = byId.get(id);
      if (!signal) return;
      if (signal.changes.length >= MAX_PER_SIGNAL) {
        signal.clipped = true;
        return;
      }
      const list = signal.changes;
      if (list.length > 0 && list[list.length - 1].t === time) list[list.length - 1].v = value;
      else list.push({ t: time, v: value });
      changes += 1;
      if (changes >= MAX_CHANGES) truncated = true;
    };
    const parseChange = () => {
      const ch = text[i];
      if (ch === "b" || ch === "B" || ch === "r" || ch === "R" || ch === "s" || ch === "S") {
        i += 1;
        let value = "";
        while (i < text.length && !/\s/.test(text[i])) value += text[i++];
        const id = readWord();
        record(id, ch.toLowerCase() + value);
        return;
      }
      if (ch === "0" || ch === "1" || ch === "x" || ch === "X" || ch === "z" || ch === "Z") {
        const value = ch;
        i += 1;
        let id = "";
        while (i < text.length && !/\s/.test(text[i])) id += text[i++];
        record(id, value);
        return;
      }
      while (i < text.length && text[i] !== "\n") i += 1;
    };
    while (i < text.length && !truncated) {
      skipWs();
      if (i >= text.length) break;
      if (text[i] === "#") {
        i += 1;
        const raw = readWord();
        const next = Number(raw);
        if (Number.isFinite(next)) time = next;
        continue;
      }
      if (text[i] === "$") {
        const keyword = readWord().slice(1).toLowerCase();
        if (keyword === "end" || keyword === "dumpall" || keyword === "dumpon" || keyword === "dumpoff") continue;
        if (keyword === "dumpvars") {
          while (i < text.length) {
            skipWs();
            if (text.startsWith("$end", i)) {
              i += 4;
              break;
            }
            if (i >= text.length) break;
            parseChange();
          }
          continue;
        }
        if (keyword === "scope") {
          const body = readUntilEnd().trim().split(/\s+/);
          scope.push(body[1] || body[0] || "");
          continue;
        }
        if (keyword === "upscope") {
          readUntilEnd();
          scope.pop();
          continue;
        }
        if (keyword === "var") {
          const parts = readUntilEnd().trim().split(/\s+/).filter(Boolean);
          if (parts.length >= 3) {
            const id = parts[2];
            const name = parts.slice(3).join(" ") || id;
            if (!byId.has(id)) {
              const signal = {
                id,
                name,
                scope: scope.join("."),
                type: parts[0],
                width: Number(parts[1]) || 1,
                changes: [],
                clipped: false
              };
              byId.set(id, signal);
              signals.push(signal);
            }
          }
          continue;
        }
        if (keyword === "timescale") {
          const body = readUntilEnd().trim();
          const match = /(\d+)\s*(fs|ps|ns|us|ms|s)/i.exec(body.replace(/\s+/g, ""));
          if (match) {
            const value = Number(match[1]);
            const unit = match[2].toLowerCase();
            timescale = { value, unit, text: `${value} ${unit}`, seconds: value * (UNIT_SECONDS[unit] || 1) };
          }
          continue;
        }
        if (keyword === "date") {
          date = readUntilEnd().trim();
          continue;
        }
        if (keyword === "version") {
          version = readUntilEnd().trim().slice(0, 160);
          continue;
        }
        readUntilEnd();
        continue;
      }
      parseChange();
    }
    if (signals.length === 0) {
      return { ok: false, error: "VCD \u91CC\u6CA1\u6709 $var \u4FE1\u53F7", ...blank, warnings };
    }
    let endTime = time;
    for (const signal of signals) {
      if (signal.changes.length > 0) {
        const last = signal.changes[signal.changes.length - 1].t;
        if (last > endTime) endTime = last;
      }
      if (signal.clipped) warnings.push(`\u4FE1\u53F7 ${signal.name} \u7684\u8DF3\u53D8\u8FC7\u591A\uFF0C\u53EA\u4FDD\u7559\u4E86\u524D ${MAX_PER_SIGNAL} \u6B21`);
    }
    if (truncated && !warnings.some((item) => item.includes("8 MB"))) {
      warnings.push(`\u8DF3\u53D8\u8D85\u8FC7 ${MAX_CHANGES} \u6B21\uFF0C\u6CE2\u5F62\u53EA\u753B\u5230\u5DF2\u89E3\u6790\u7684\u90E8\u5206`);
    }
    return {
      ok: true,
      timescale,
      date,
      version,
      signals,
      endTime,
      warnings,
      truncated
    };
  }
  var MAX_CHANGES, MAX_PER_SIGNAL, MAX_CHARS2, UNIT_SECONDS;
  var init_vcd = __esm({
    "src/vendor/formats/vcd.js"() {
      init_inject_globals();
      init_text();
      MAX_CHANGES = 8e4;
      MAX_PER_SIGNAL = 6e3;
      MAX_CHARS2 = 8e6;
      UNIT_SECONDS = { s: 1, ms: 1e-3, us: 1e-6, ns: 1e-9, ps: 1e-12, fs: 1e-15 };
    }
  });

  // src/vendor/formats/kicad.js
  function parseKicad(input) {
    const blank = emptyDocument();
    let text;
    try {
      text = typeof input === "string" ? input.replace(/^\uFEFF/, "") : decodeUtf8(input);
    } catch (err) {
      return { ok: false, error: "KiCad \u89E3\u6790\u5931\u8D25\uFF1A\u8F93\u5165\u4E0D\u662F\u6587\u672C", ...blank };
    }
    const trimmed = text.trimStart();
    if (!trimmed.startsWith("(kicad_sch") && !trimmed.startsWith("(kicad_pcb")) {
      return { ok: false, error: "\u4E0D\u662F KiCad \u65B0\u7248\u539F\u7406\u56FE\uFF08kicad_sch\uFF09\u6216\u7535\u8DEF\u677F\uFF08kicad_pcb\uFF09", ...blank };
    }
    let root;
    try {
      root = parseSexpr(text);
    } catch (err) {
      return { ok: false, error: `KiCad \u89E3\u6790\u5931\u8D25\uFF1A${err.message || err}`, ...blank };
    }
    if (!Array.isArray(root)) return { ok: false, error: "KiCad \u89E3\u6790\u5931\u8D25\uFF1A\u6839\u8282\u70B9\u4E0D\u662F S \u8868\u8FBE\u5F0F", ...blank };
    try {
      if (root[0] === "kicad_sch") return parseSchematic(root);
      if (root[0] === "kicad_pcb") return parseBoard(root);
    } catch (err) {
      return { ok: false, error: `KiCad \u89E3\u6790\u5931\u8D25\uFF1A${err.message || err}`, ...blank };
    }
    return { ok: false, error: "\u4E0D\u662F KiCad \u65B0\u7248\u539F\u7406\u56FE\u6216\u7535\u8DEF\u677F", ...blank };
  }
  function parseSexpr(text) {
    let i = 0;
    const skip = () => {
      while (i < text.length && /\s/.test(text[i])) i += 1;
    };
    const parseAtom = () => {
      if (text[i] === '"') {
        i += 1;
        let value = "";
        while (i < text.length) {
          const ch = text[i++];
          if (ch === '"') break;
          if (ch === "\\" && i < text.length) {
            const next = text[i++];
            value += next === "n" ? "\n" : next;
          } else value += ch;
        }
        return value;
      }
      const start2 = i;
      while (i < text.length && text[i] !== "(" && text[i] !== ")" && !/\s/.test(text[i])) i += 1;
      const raw = text.slice(start2, i);
      if (/^[+-]?(?:\d+\.\d*|\.\d+|\d+)(?:[eE][+-]?\d+)?$/.test(raw)) return Number(raw);
      return raw;
    };
    const parseNode = (depth = 0) => {
      if (depth >= 128) throw new Error("S \u8868\u8FBE\u5F0F\u5D4C\u5957\u8FC7\u6DF1");
      skip();
      if (text[i] !== "(") throw new Error(`\u7B2C ${lineOf(text, i)} \u884C\u9644\u8FD1\u671F\u671B\u300C(\u300D`);
      i += 1;
      const node = [];
      while (true) {
        skip();
        if (i >= text.length) throw new Error("S \u8868\u8FBE\u5F0F\u6CA1\u6709\u7ED3\u675F");
        if (text[i] === ")") {
          i += 1;
          return node;
        }
        if (text[i] === "(") node.push(parseNode(depth + 1));
        else node.push(parseAtom());
      }
    };
    skip();
    return parseNode();
  }
  function emptyDocument() {
    return {
      kind: "",
      version: "",
      title: "",
      paper: "",
      stats: {},
      primitives: [],
      bounds: { minX: 0, minY: 0, maxX: 0, maxY: 0 },
      yDown: true,
      warnings: []
    };
  }
  function child(node, name) {
    if (!Array.isArray(node)) return null;
    for (let i = 1; i < node.length; i++) {
      const item = node[i];
      if (Array.isArray(item) && item[0] === name) return item;
    }
    return null;
  }
  function children(node, name) {
    const out = [];
    if (!Array.isArray(node)) return out;
    for (let i = 1; i < node.length; i++) {
      const item = node[i];
      if (Array.isArray(item) && item[0] === name) out.push(item);
    }
    return out;
  }
  function readAt(node) {
    const at = child(node, "at");
    if (!at) return { x: 0, y: 0, rot: 0 };
    return { x: num(at[1]), y: num(at[2]), rot: num(at[3]) };
  }
  function num(value) {
    const n = typeof value === "number" ? value : Number(value);
    return Number.isFinite(n) ? n : 0;
  }
  function isHidden(node) {
    const effects = child(node, "effects");
    if (!effects) return false;
    const hide = child(effects, "hide");
    return !!(hide && (hide[1] === "yes" || hide[1] === true));
  }
  function strokeWidth(node, fallback) {
    const stroke = child(node, "stroke");
    const width = stroke && child(stroke, "width");
    const value = width ? num(width[1]) : fallback;
    return value > 0 ? value : fallback;
  }
  function layerOf(node, fallback) {
    const layer = child(node, "layer");
    if (!layer) return fallback;
    return String(layer[1] || fallback);
  }
  function xyList(node) {
    return children(node, "xy").map((item) => [num(item[1]), num(item[2])]);
  }
  function paperOf(root) {
    const paper = child(root, "paper");
    if (!paper) return "";
    if (typeof paper[2] === "number") return `${paper[1]} ${paper[2]}\xD7${paper[3] || ""}`.trim();
    return String(paper[1] || "");
  }
  function titleOf(root) {
    const block = child(root, "title_block");
    const title = block && child(block, "title");
    return title && typeof title[1] === "string" ? title[1] : "";
  }
  function versionOf(root) {
    const version = child(root, "version");
    return version ? String(version[1] ?? "") : "";
  }
  function lineOf(text, index) {
    let line = 1;
    for (let i = 0; i < index && i < text.length; i++) if (text[i] === "\n") line += 1;
    return line;
  }
  function createSink() {
    const primitives3 = [];
    const warnings = [];
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    const include = (x, y) => {
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    };
    const push = (primitive) => {
      if (primitives3.length >= MAX_PRIMITIVES) return false;
      primitives3.push(primitive);
      if (primitive.type === "line") {
        include(primitive.x1, primitive.y1);
        include(primitive.x2, primitive.y2);
      } else if (primitive.type === "poly") {
        for (let i = 0; i < primitive.points.length; i += 2) include(primitive.points[i], primitive.points[i + 1]);
      } else if (primitive.type === "circle") {
        include(primitive.x - primitive.r, primitive.y - primitive.r);
        include(primitive.x + primitive.r, primitive.y + primitive.r);
      } else if (primitive.type === "text") {
        include(primitive.x, primitive.y);
      }
      return true;
    };
    return {
      primitives: primitives3,
      warnings,
      push,
      bounds() {
        if (!Number.isFinite(minX)) return { minX: 0, minY: 0, maxX: 1, maxY: 1 };
        if (maxX - minX < 1e-6) maxX = minX + 1;
        if (maxY - minY < 1e-6) maxY = minY + 1;
        return { minX, minY, maxX, maxY };
      },
      limited() {
        return primitives3.length >= MAX_PRIMITIVES;
      }
    };
  }
  function parseSchematic(root) {
    const sink = createSink();
    const libs = /* @__PURE__ */ new Map();
    const libRoot = child(root, "lib_symbols");
    if (libRoot) {
      for (const symbol of children(libRoot, "symbol")) {
        const name = typeof symbol[1] === "string" ? symbol[1] : "";
        if (name) libs.set(name, symbol);
      }
    }
    const stats = { wires: 0, buses: 0, symbols: 0, labels: 0, junctions: 0 };
    for (const item of root.slice(1)) {
      if (!Array.isArray(item) || sink.limited()) continue;
      if (item[0] === "wire" || item[0] === "bus") {
        const pts = child(item, "pts");
        const points = pts ? xyList(pts) : [];
        const color = item[0] === "bus" ? "#e0a050" : "theme";
        const width = item[0] === "bus" ? 0.45 : 0.18;
        for (let i = 1; i < points.length; i++) {
          sink.push({ type: "line", x1: points[i - 1][0], y1: points[i - 1][1], x2: points[i][0], y2: points[i][1], color, width });
        }
        if (item[0] === "wire") stats.wires += 1;
        else stats.buses += 1;
      } else if (item[0] === "junction") {
        const at = readAt(item);
        sink.push({ type: "circle", x: at.x, y: at.y, r: 0.35, color: "theme", fill: true });
        stats.junctions += 1;
      } else if (item[0] === "no_connect") {
        const at = readAt(item);
        const d = 0.6;
        sink.push({ type: "line", x1: at.x - d, y1: at.y - d, x2: at.x + d, y2: at.y + d, color: "#d35b4a", width: 0.15 });
        sink.push({ type: "line", x1: at.x - d, y1: at.y + d, x2: at.x + d, y2: at.y - d, color: "#d35b4a", width: 0.15 });
      } else if (item[0] === "label" || item[0] === "global_label" || item[0] === "hierarchical_label" || item[0] === "text") {
        const at = readAt(item);
        const text = typeof item[1] === "string" ? item[1] : "";
        if (text && !isHidden(item)) {
          sink.push({ type: "text", x: at.x, y: at.y, text, size: 1.27, color: "theme" });
          stats.labels += 1;
        }
      } else if (item[0] === "polyline" || item[0] === "rectangle" || item[0] === "circle" || item[0] === "arc") {
        drawGraphic(item, (x, y) => [x, y], sink, "theme", 0.15);
      } else if (item[0] === "sheet") {
        const at = readAt(item);
        const size = child(item, "size");
        const w = size ? num(size[1]) : 20;
        const h15 = size ? num(size[2]) : 20;
        sink.push({
          type: "poly",
          points: [at.x, at.y, at.x + w, at.y, at.x + w, at.y + h15, at.x, at.y + h15],
          color: "#c9a0e0",
          fill: false,
          width: 0.3
        });
        const name = children(item, "property").find((prop) => prop[1] === "Sheetname");
        if (name && typeof name[2] === "string") sink.push({ type: "text", x: at.x + 1, y: at.y + 2, text: name[2], size: 1.27, color: "theme" });
      } else if (item[0] === "symbol" && typeof item[1] !== "string") {
        drawSymbolInstance(item, libs, sink, stats);
      }
    }
    if (sink.limited()) sink.warnings.push(`\u56FE\u5143\u8D85\u8FC7 ${MAX_PRIMITIVES}\uFF0C\u53EA\u753B\u4E86\u524D\u9762\u7684\u90E8\u5206`);
    if (sink.primitives.length === 0) sink.warnings.push("\u539F\u7406\u56FE\u91CC\u6CA1\u6709\u53EF\u7ED8\u5236\u7684\u5BFC\u7EBF\u6216\u7B26\u53F7");
    return {
      ok: true,
      kind: "sch",
      version: versionOf(root),
      title: titleOf(root),
      paper: paperOf(root),
      stats,
      primitives: sink.primitives,
      bounds: sink.bounds(),
      yDown: true,
      warnings: sink.warnings
    };
  }
  function drawSymbolInstance(instance, libs, sink, stats) {
    const libId = child(instance, "lib_id");
    const name = libId ? String(libId[1] || "") : "";
    const at = readAt(instance);
    const unitNode = child(instance, "unit");
    const unit = unitNode ? num(unitNode[1]) || 1 : 1;
    const mirrorNode = child(instance, "mirror");
    const mirror = mirrorNode ? String(mirrorNode[1] || "") : "";
    const xf = (x, y) => symbolToSheet(x, y, at, mirror);
    const lib = libs.get(name);
    if (lib) {
      for (const part of children(lib, "symbol")) {
        const partName = typeof part[1] === "string" ? part[1] : "";
        const parsed = parseUnitName(name, partName);
        if (parsed && parsed.unit !== 0 && parsed.unit !== unit) continue;
        if (parsed && parsed.style !== 0 && parsed.style !== 1) continue;
        for (const graphic of part.slice(1)) {
          if (!Array.isArray(graphic)) continue;
          if (graphic[0] === "pin") drawPin(graphic, xf, sink);
          else drawGraphic(graphic, xf, sink, "#c5d0dc", 0.12);
        }
      }
    } else if (name) {
      sink.warnings.push(`\u7B26\u53F7\u5E93\u91CC\u6CA1\u6709 ${name}\uFF0C\u53EA\u6807\u51FA\u4E86\u4F4D\u53F7`);
      sink.push({ type: "circle", x: at.x, y: at.y, r: 1.2, color: "#c5d0dc", fill: false });
    }
    for (const prop of children(instance, "property")) {
      if (isHidden(prop)) continue;
      const key = prop[1];
      const value = prop[2];
      if ((key === "Reference" || key === "Value") && typeof value === "string" && value && value !== "~") {
        const pos = readAt(prop);
        sink.push({ type: "text", x: pos.x, y: pos.y, text: value, size: 1.27, color: "theme" });
      }
    }
    stats.symbols += 1;
  }
  function parseUnitName(parent, childName) {
    const prefix2 = `${parent}_`;
    if (!childName.startsWith(prefix2)) return null;
    const match = /^(\d+)_(\d+)$/.exec(childName.slice(prefix2.length));
    if (!match) return null;
    return { unit: Number(match[1]), style: Number(match[2]) };
  }
  function symbolToSheet(x, y, at, mirror) {
    let px = x;
    let py = y;
    if (mirror === "x") px = -px;
    else if (mirror === "y") py = -py;
    const rad = (at.rot || 0) * Math.PI / 180;
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    const rx = px * c - py * s;
    const ry = px * s + py * c;
    return [at.x + rx, at.y - ry];
  }
  function drawPin(pin, xf, sink) {
    const at = readAt(pin);
    const lengthNode = child(pin, "length");
    const length = lengthNode ? num(lengthNode[1]) : 2.54;
    const rad = at.rot * Math.PI / 180;
    const x0 = at.x - Math.cos(rad) * length;
    const y0 = at.y - Math.sin(rad) * length;
    const a = xf(x0, y0);
    const b = xf(at.x, at.y);
    sink.push({ type: "line", x1: a[0], y1: a[1], x2: b[0], y2: b[1], color: "#7dcea0", width: 0.12 });
  }
  function drawGraphic(node, xf, sink, color, width) {
    if (!Array.isArray(node)) return;
    const kind = node[0];
    if (kind === "rectangle" || kind === "rect") {
      const start2 = child(node, "start");
      const end = child(node, "end");
      if (!start2 || !end) return;
      const corners = [
        xf(num(start2[1]), num(start2[2])),
        xf(num(end[1]), num(start2[2])),
        xf(num(end[1]), num(end[2])),
        xf(num(start2[1]), num(end[2]))
      ];
      for (let i = 0; i < 4; i++) {
        const a = corners[i];
        const b = corners[(i + 1) % 4];
        sink.push({ type: "line", x1: a[0], y1: a[1], x2: b[0], y2: b[1], color, width: strokeWidth(node, width) });
      }
    } else if (kind === "polyline" || kind === "fp_poly") {
      const pts = child(node, "pts");
      const points = pts ? xyList(pts) : xyList(node);
      const mapped = points.map((point) => xf(point[0], point[1]));
      for (let i = 1; i < mapped.length; i++) {
        sink.push({
          type: "line",
          x1: mapped[i - 1][0],
          y1: mapped[i - 1][1],
          x2: mapped[i][0],
          y2: mapped[i][1],
          color,
          width: strokeWidth(node, width)
        });
      }
    } else if (kind === "circle" || kind === "fp_circle") {
      const center = child(node, "center");
      const radius = child(node, "radius");
      if (!center || !radius) return;
      const c = xf(num(center[1]), num(center[2]));
      const edge = xf(num(center[1]) + num(radius[1]), num(center[2]));
      const r = Math.hypot(edge[0] - c[0], edge[1] - c[1]);
      sink.push({ type: "circle", x: c[0], y: c[1], r, color, fill: false });
    } else if (kind === "arc" || kind === "fp_arc") {
      const start2 = child(node, "start");
      const mid = child(node, "mid");
      const end = child(node, "end");
      if (!start2 || !mid || !end) return;
      const samples = sampleArc(
        [num(start2[1]), num(start2[2])],
        [num(mid[1]), num(mid[2])],
        [num(end[1]), num(end[2])],
        16
      );
      const mapped = samples.map((point) => xf(point[0], point[1]));
      for (let i = 1; i < mapped.length; i++) {
        sink.push({
          type: "line",
          x1: mapped[i - 1][0],
          y1: mapped[i - 1][1],
          x2: mapped[i][0],
          y2: mapped[i][1],
          color,
          width: strokeWidth(node, width)
        });
      }
    }
  }
  function parseBoard(root) {
    const sink = createSink();
    const stats = { tracks: 0, vias: 0, footprints: 0, pads: 0, graphics: 0 };
    for (const item of root.slice(1)) {
      if (!Array.isArray(item) || sink.limited()) continue;
      if (item[0] === "segment") {
        const start2 = child(item, "start");
        const end = child(item, "end");
        if (!start2 || !end) continue;
        const layer = layerOf(item, "F.Cu");
        const widthNode = child(item, "width");
        sink.push({
          type: "line",
          x1: num(start2[1]),
          y1: num(start2[2]),
          x2: num(end[1]),
          y2: num(end[2]),
          color: PCB_COLORS[layer] || "#888",
          width: widthNode ? num(widthNode[1]) || 0.2 : 0.2
        });
        stats.tracks += 1;
      } else if (item[0] === "arc" && child(item, "layer")) {
        const start2 = child(item, "start");
        const mid = child(item, "mid");
        const end = child(item, "end");
        if (start2 && mid && end) {
          const layer = layerOf(item, "F.Cu");
          const samples = sampleArc(
            [num(start2[1]), num(start2[2])],
            [num(mid[1]), num(mid[2])],
            [num(end[1]), num(end[2])],
            12
          );
          const widthNode = child(item, "width");
          const width = widthNode ? num(widthNode[1]) || 0.2 : 0.2;
          for (let i = 1; i < samples.length; i++) {
            sink.push({
              type: "line",
              x1: samples[i - 1][0],
              y1: samples[i - 1][1],
              x2: samples[i][0],
              y2: samples[i][1],
              color: PCB_COLORS[layer] || "#888",
              width
            });
          }
          stats.tracks += 1;
        }
      } else if (item[0] === "via") {
        const at = readAt(item);
        const size = child(item, "size");
        const r = (size ? num(size[1]) : 0.8) / 2;
        sink.push({ type: "circle", x: at.x, y: at.y, r, color: "#6c6", fill: true });
        const drill = child(item, "drill");
        if (drill) sink.push({ type: "circle", x: at.x, y: at.y, r: num(drill[1]) / 2, color: "#1b1f24", fill: true });
        stats.vias += 1;
      } else if (item[0] === "footprint" || item[0] === "module") {
        drawFootprint(item, sink, stats);
      } else if (item[0] === "gr_line" || item[0] === "gr_rect" || item[0] === "gr_circle" || item[0] === "gr_arc" || item[0] === "gr_poly") {
        drawBoardGraphic(item, sink);
        stats.graphics += 1;
      } else if (item[0] === "zone") {
        const polygon = child(item, "polygon");
        const pts = polygon && child(polygon, "pts");
        const points = pts ? xyList(pts) : [];
        if (points.length >= 2) {
          const flat = [];
          const limit = Math.min(points.length, 400);
          for (let i = 0; i < limit; i++) flat.push(points[i][0], points[i][1]);
          sink.push({ type: "poly", points: flat, color: "#5a7a5a", fill: false, width: 0.15 });
        }
      }
    }
    if (sink.limited()) sink.warnings.push(`\u56FE\u5143\u8D85\u8FC7 ${MAX_PRIMITIVES}\uFF0C\u53EA\u753B\u4E86\u524D\u9762\u7684\u90E8\u5206`);
    if (sink.primitives.length === 0) sink.warnings.push("\u7535\u8DEF\u677F\u91CC\u6CA1\u6709\u53EF\u7ED8\u5236\u7684\u8D70\u7EBF\u3001\u5C01\u88C5\u6216\u677F\u6846");
    return {
      ok: true,
      kind: "pcb",
      version: versionOf(root),
      title: titleOf(root),
      paper: "",
      stats,
      primitives: sink.primitives,
      bounds: sink.bounds(),
      yDown: false,
      warnings: sink.warnings
    };
  }
  function drawBoardGraphic(item, sink) {
    const layer = layerOf(item, "Edge.Cuts");
    const color = PCB_COLORS[layer] || "#cccccc";
    const kind = item[0];
    if (kind === "gr_line") {
      const start2 = child(item, "start");
      const end = child(item, "end");
      if (!start2 || !end) return;
      sink.push({
        type: "line",
        x1: num(start2[1]),
        y1: num(start2[2]),
        x2: num(end[1]),
        y2: num(end[2]),
        color,
        width: strokeWidth(item, 0.15)
      });
    } else if (kind === "gr_rect") {
      const start2 = child(item, "start");
      const end = child(item, "end");
      if (!start2 || !end) return;
      const x0 = num(start2[1]), y0 = num(start2[2]), x1 = num(end[1]), y1 = num(end[2]);
      const points = [x0, y0, x1, y0, x1, y1, x0, y1];
      sink.push({ type: "poly", points, color, fill: false, width: strokeWidth(item, 0.15) });
    } else if (kind === "gr_circle") {
      const center = child(item, "center");
      const radius = child(item, "radius");
      if (!center || !radius) return;
      sink.push({ type: "circle", x: num(center[1]), y: num(center[2]), r: num(radius[1]), color, fill: false });
    } else if (kind === "gr_arc") {
      const start2 = child(item, "start");
      const mid = child(item, "mid");
      const end = child(item, "end");
      if (!start2 || !mid || !end) return;
      const samples = sampleArc(
        [num(start2[1]), num(start2[2])],
        [num(mid[1]), num(mid[2])],
        [num(end[1]), num(end[2])],
        16
      );
      for (let i = 1; i < samples.length; i++) {
        sink.push({
          type: "line",
          x1: samples[i - 1][0],
          y1: samples[i - 1][1],
          x2: samples[i][0],
          y2: samples[i][1],
          color,
          width: strokeWidth(item, 0.15)
        });
      }
    } else if (kind === "gr_poly") {
      const pts = child(item, "pts");
      const points = pts ? xyList(pts) : [];
      const flat = [];
      for (const point of points) flat.push(point[0], point[1]);
      if (flat.length >= 4) sink.push({ type: "poly", points: flat, color, fill: false, width: strokeWidth(item, 0.15) });
    }
  }
  function drawFootprint(item, sink, stats) {
    const at = readAt(item);
    const layer = layerOf(item, "F.Cu");
    const fp = {
      x: at.x,
      y: at.y,
      rot: at.rot * Math.PI / 180,
      back: layer.startsWith("B.")
    };
    const map = (x, y) => footprintPoint(x, y, fp);
    stats.footprints += 1;
    for (const node of item.slice(1)) {
      if (!Array.isArray(node) || sink.limited()) continue;
      if (node[0] === "pad") {
        drawPad(node, fp, sink);
        stats.pads += 1;
      } else if (node[0] === "fp_line") {
        const start2 = child(node, "start");
        const end = child(node, "end");
        if (!start2 || !end) continue;
        const a = map(num(start2[1]), num(start2[2]));
        const b = map(num(end[1]), num(end[2]));
        const layerName = layerOf(node, "F.SilkS");
        sink.push({
          type: "line",
          x1: a[0],
          y1: a[1],
          x2: b[0],
          y2: b[1],
          color: PCB_COLORS[layerName] || "#d8c15a",
          width: strokeWidth(node, 0.12)
        });
      } else if (node[0] === "fp_rect" || node[0] === "fp_circle" || node[0] === "fp_poly" || node[0] === "fp_arc") {
        const layerName = layerOf(node, "F.SilkS");
        drawGraphic(node, map, sink, PCB_COLORS[layerName] || "#d8c15a", 0.12);
      } else if (node[0] === "fp_text" && typeof node[2] === "string" && !isHidden(node)) {
        const pos = readAt(node);
        const point = map(pos.x, pos.y);
        sink.push({ type: "text", x: point[0], y: point[1], text: node[2], size: 0.8, color: "theme" });
      }
    }
  }
  function drawPad(pad, fp, sink) {
    const shape = typeof pad[3] === "string" ? pad[3] : "rect";
    const at = readAt(pad);
    const size = child(pad, "size");
    const w = size ? num(size[1]) : 0.5;
    const h15 = size ? num(size[2] != null ? size[2] : size[1]) : 0.5;
    const localRot = at.rot * Math.PI / 180;
    if (shape === "circle" || shape === "oval" && Math.abs(w - h15) < 1e-6) {
      const c2 = footprintPoint(at.x, at.y, fp);
      const edge = footprintPoint(at.x + w / 2, at.y, fp);
      sink.push({ type: "circle", x: c2[0], y: c2[1], r: Math.hypot(edge[0] - c2[0], edge[1] - c2[1]), color: "#e6c07b", fill: true });
      return;
    }
    const hw = w / 2;
    const hh = h15 / 2;
    const corners = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
    const c = Math.cos(localRot);
    const s = Math.sin(localRot);
    const points = [];
    for (const [x, y] of corners) {
      const lx = at.x + x * c - y * s;
      const ly = at.y + x * s + y * c;
      const world = footprintPoint(lx, ly, fp);
      points.push(world[0], world[1]);
    }
    sink.push({ type: "poly", points, color: "#e6c07b", fill: true, width: 0 });
  }
  function footprintPoint(x, y, fp) {
    let lx = x;
    let ly = y;
    if (fp.back) lx = -lx;
    const c = Math.cos(fp.rot);
    const s = Math.sin(fp.rot);
    return [fp.x + lx * c - ly * s, fp.y + lx * s + ly * c];
  }
  function sampleArc(start2, mid, end, steps) {
    const circle = circleFrom3(start2, mid, end);
    if (!circle) return [start2, mid, end];
    const a0 = Math.atan2(start2[1] - circle.y, start2[0] - circle.x);
    const am = Math.atan2(mid[1] - circle.y, mid[0] - circle.x);
    const a1 = Math.atan2(end[1] - circle.y, end[0] - circle.x);
    let sweep = normalize(a1 - a0);
    const midSweep = normalize(am - a0);
    if (midSweep > sweep) sweep -= Math.PI * 2;
    const points = [];
    for (let i = 0; i <= steps; i++) {
      const angle = a0 + sweep * i / steps;
      points.push([circle.x + circle.r * Math.cos(angle), circle.y + circle.r * Math.sin(angle)]);
    }
    return points;
  }
  function normalize(angle) {
    const tau = Math.PI * 2;
    let value = angle % tau;
    if (value < 0) value += tau;
    return value;
  }
  function circleFrom3(a, b, c) {
    const [x1, y1] = a;
    const [x2, y2] = b;
    const [x3, y3] = c;
    const d = 2 * (x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2));
    if (Math.abs(d) < 1e-9) return null;
    const x = ((x1 * x1 + y1 * y1) * (y2 - y3) + (x2 * x2 + y2 * y2) * (y3 - y1) + (x3 * x3 + y3 * y3) * (y1 - y2)) / d;
    const y = ((x1 * x1 + y1 * y1) * (x3 - x2) + (x2 * x2 + y2 * y2) * (x1 - x3) + (x3 * x3 + y3 * y3) * (x2 - x1)) / d;
    return { x, y, r: Math.hypot(x1 - x, y1 - y) };
  }
  var MAX_PRIMITIVES, PCB_COLORS;
  var init_kicad = __esm({
    "src/vendor/formats/kicad.js"() {
      init_inject_globals();
      init_text();
      MAX_PRIMITIVES = 2e4;
      PCB_COLORS = {
        "F.Cu": "#d35b4a",
        "B.Cu": "#3d7ec9",
        "In1.Cu": "#3d7ec9",
        "In2.Cu": "#3d7ec9",
        "F.SilkS": "#d8c15a",
        "B.SilkS": "#b7a24a",
        "F.Mask": "#8a4a62",
        "B.Mask": "#4a5a8a",
        "F.Paste": "#b0b0b0",
        "B.Paste": "#909090",
        "F.CrtYd": "#c080c0",
        "B.CrtYd": "#9080b0",
        "Edge.Cuts": "#f2f2f2",
        "F.Fab": "#8d8d8d",
        "B.Fab": "#7a7a7a",
        "Dwgs.User": "#7aa0b8",
        "Cmts.User": "#7aa0b8"
      };
    }
  });

  // src/vendor/formats/dfu.js
  function parseDfu(input) {
    const blank = {
      vendor: "",
      product: "",
      vendorId: 0,
      productId: 0,
      bcdDevice: "",
      bcdDfu: "",
      crcOk: false,
      crc: 0,
      dfuse: false,
      dfuseVersion: 0,
      targets: [],
      payloadBytes: 0,
      warnings: []
    };
    let bytes;
    try {
      bytes = toBytes(input);
    } catch (err) {
      return { ok: false, error: "DFU \u89E3\u6790\u5931\u8D25\uFF1A\u8F93\u5165\u4E0D\u662F\u5B57\u8282", ...blank };
    }
    if (bytes.byteLength < 16) return { ok: false, error: "\u6587\u4EF6\u592A\u5C0F\uFF0C\u4E0D\u662F DFU", ...blank };
    const signature = ascii(bytes, bytes.byteLength - 8, 3);
    if (signature !== "UFD") return { ok: false, error: "\u4E0D\u662F DFU \u6587\u4EF6\uFF08\u672B\u5C3E\u6CA1\u6709 UFD \u540E\u7F00\uFF09", ...blank };
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const suffix = bytes.byteLength - 16;
    const bLength = bytes[bytes.byteLength - 5];
    const warnings = [];
    if (bLength !== 16) warnings.push(`DFU \u540E\u7F00 bLength=${bLength}\uFF0C\u89C4\u8303\u503C\u662F 16`);
    const crc = view.getUint32(bytes.byteLength - 4, true);
    const crcCalc = crc32(bytes.subarray(0, bytes.byteLength - 4));
    const bcdDevice = view.getUint16(suffix, true);
    const productId = view.getUint16(suffix + 2, true);
    const vendorId = view.getUint16(suffix + 4, true);
    const bcdDfu = view.getUint16(suffix + 6, true);
    let targets = [];
    let dfuse = false;
    let dfuseVersion = 0;
    if (ascii(bytes, 0, 5) === "DfuSe") {
      dfuse = true;
      const parsed = parseDfuse(bytes, view, suffix, warnings);
      if (!parsed.ok) return { ok: false, error: parsed.error, ...blank, warnings };
      targets = parsed.targets;
      dfuseVersion = parsed.version;
    } else {
      const payload = bytes.subarray(0, suffix);
      targets = [{
        name: "",
        alt: 0,
        named: false,
        elements: [{ address: 0, size: payload.byteLength, preview: payload.subarray(0, 48) }]
      }];
    }
    let payloadBytes = 0;
    for (const target of targets) {
      for (const element of target.elements) payloadBytes += element.size;
    }
    return {
      ok: true,
      vendor: hex4(vendorId),
      product: hex4(productId),
      vendorId,
      productId,
      bcdDevice: formatBcd(bcdDevice),
      bcdDfu: formatBcd(bcdDfu),
      crcOk: crc === crcCalc,
      crc,
      crcCalc,
      dfuse,
      dfuseVersion,
      targets,
      payloadBytes,
      warnings
    };
  }
  function crc32(bytes) {
    let crc = 4294967295;
    for (let i = 0; i < bytes.length; i++) {
      crc ^= bytes[i];
      for (let bit = 0; bit < 8; bit++) {
        crc = crc >>> 1 ^ (crc & 1 ? 3988292384 : 0);
      }
    }
    return (crc ^ 4294967295) >>> 0;
  }
  function parseDfuse(bytes, view, suffix, warnings) {
    if (bytes.byteLength < 11 + 16) return { ok: false, error: "DfuSe \u6587\u4EF6\u5934\u4E0D\u5B8C\u6574" };
    const version = bytes[5];
    const imageSize = view.getUint32(6, true);
    const targetCount = bytes[10];
    if (imageSize !== bytes.byteLength) warnings.push(`DfuSe \u58F0\u660E\u957F\u5EA6 ${imageSize}\uFF0C\u6587\u4EF6\u5B9E\u9645 ${bytes.byteLength} \u5B57\u8282`);
    if (targetCount > 32) return { ok: false, error: `DfuSe target \u6570\u91CF\u5F02\u5E38\uFF08${targetCount}\uFF09` };
    let offset = 11;
    const targets = [];
    for (let index = 0; index < targetCount; index++) {
      if (offset + 274 > suffix) return { ok: false, error: "DfuSe target \u5934\u8D85\u51FA\u6587\u4EF6" };
      if (ascii(bytes, offset, 6) !== "Target") return { ok: false, error: "DfuSe target \u7B7E\u540D\u4E0D\u662F Target" };
      const alt = bytes[offset + 6];
      const named = view.getUint32(offset + 7, true) !== 0;
      const name = decodeName(bytes.subarray(offset + 11, offset + 11 + 255));
      const elementCount = view.getUint32(offset + 270, true);
      offset += 274;
      if (elementCount > 64) return { ok: false, error: `DfuSe \u955C\u50CF\u5143\u7D20\u6570\u91CF\u5F02\u5E38\uFF08${elementCount}\uFF09` };
      const elements = [];
      for (let n = 0; n < elementCount; n++) {
        if (offset + 8 > suffix) return { ok: false, error: "DfuSe \u5143\u7D20\u5934\u8D85\u51FA\u6587\u4EF6" };
        const address = view.getUint32(offset, true);
        const size = view.getUint32(offset + 4, true);
        offset += 8;
        if (offset + size > suffix) return { ok: false, error: "DfuSe \u5143\u7D20\u6570\u636E\u8D85\u51FA\u6587\u4EF6" };
        elements.push({
          address,
          size,
          preview: bytes.subarray(offset, offset + Math.min(size, 48))
        });
        offset += size;
      }
      targets.push({ name, alt, named, elements });
    }
    return { ok: true, version, targets };
  }
  function decodeName(bytes) {
    let end = bytes.length;
    for (let i = 0; i < bytes.length; i++) {
      if (bytes[i] === 0) {
        end = i;
        break;
      }
    }
    const slice = bytes.subarray(0, end);
    try {
      return new TextDecoder("utf-8", { fatal: false }).decode(slice).trim();
    } catch (err) {
      return ascii(slice, 0, slice.length).trim();
    }
  }
  function ascii(bytes, offset, length) {
    let out = "";
    for (let i = 0; i < length && offset + i < bytes.length; i++) out += String.fromCharCode(bytes[offset + i]);
    return out;
  }
  function hex4(value) {
    return `0x${(value & 65535).toString(16).toUpperCase().padStart(4, "0")}`;
  }
  function formatBcd(value) {
    const hi = (value >> 8 & 255).toString(16);
    const lo = (value & 255).toString(16).padStart(2, "0");
    return `${hi}.${lo}`;
  }
  var init_dfu = __esm({
    "src/vendor/formats/dfu.js"() {
      init_inject_globals();
      init_text();
    }
  });

  // src/vendor/ui/extra-views.js
  function bindPreviewCss(css) {
    if (typeof css === "string" && css) bundledCss = css;
  }
  function tr(t, key, fallback, params) {
    let value = null;
    if (typeof t === "function") {
      try {
        value = t(key, params);
      } catch (err) {
        value = null;
      }
    }
    if (typeof value !== "string" || value === "" || value === key) {
      value = extraLocales.zh && extraLocales.zh[key] || fallback || key;
    }
    if (!params || typeof value !== "string") return value;
    return value.replace(/\{(\w+)\}/g, (match, name) => Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match);
  }
  function bytesOf(content) {
    if (!content || content.data == null) return null;
    const data = content.data;
    if (data instanceof Uint8Array) return data;
    if (typeof ArrayBuffer !== "undefined" && data instanceof ArrayBuffer) return new Uint8Array(data);
    if (ArrayBuffer.isView && ArrayBuffer.isView(data)) return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
    return null;
  }
  function useFileName(props) {
    const hook = props && props.useTabInfo;
    let title = "";
    if (typeof hook === "function") {
      try {
        const info = hook();
        if (info && info.tab && typeof info.tab.title === "string") title = info.tab.title;
      } catch (err) {
        title = "";
      }
    }
    if (title) return title;
    const address = props && typeof props.resourceAddress === "string" ? props.resourceAddress : "";
    if (!address) return "file";
    const clean = address.split(/[?#]/)[0];
    const slash = Math.max(clean.lastIndexOf("/"), clean.lastIndexOf("\\"));
    return clean.slice(slash + 1) || "file";
  }
  function useExtraStyles() {
    react.useEffect(() => {
      if (typeof document === "undefined" || !document.head || typeof document.getElementById !== "function") return void 0;
      if (document.getElementById("dshpx-preview-extra-styles")) return void 0;
      if (typeof document.querySelector === "function" && document.querySelector("style[data-dsh-preview-extra]")) return void 0;
      const style = document.createElement("style");
      style.id = "dshpx-preview-extra-styles";
      style.setAttribute("data-dsh-preview-extra", "");
      style.textContent = bundledCss;
      document.head.appendChild(style);
      return void 0;
    }, []);
  }
  function useParsed(data, parse) {
    const [state, setState] = react.useState({ phase: "loading", doc: null });
    react.useEffect(() => {
      if (!data) {
        setState({ phase: "error", doc: null });
        return void 0;
      }
      let live = true;
      setState({ phase: "loading", doc: null });
      const timer = setTimeout(() => {
        if (!live) return;
        try {
          const doc = parse(data);
          if (!doc || doc.ok === false) {
            setState({ phase: "error", doc: null });
          } else {
            setState({ phase: "ready", doc });
          }
        } catch {
          setState({ phase: "error", doc: null });
        }
      }, 0);
      return () => {
        live = false;
        clearTimeout(timer);
      };
    }, [data]);
    return state;
  }
  function Badge(props) {
    return h2("span", { className: "dshpx-badge", "data-tone": props.tone || "accent" }, props.children);
  }
  function Stat(props) {
    return h2(
      "span",
      { className: "dshpx-stat dshpx-mono" },
      props.label ? h2("span", null, props.label) : null,
      h2("b", null, props.value)
    );
  }
  function Notice(props) {
    const items = (Array.isArray(props.items) ? props.items : [props.items]).filter(Boolean);
    if (!items.length) return null;
    return h2(
      "div",
      { className: "dshpx-notice", "data-tone": props.tone || "note", role: "status" },
      h2("span", { className: "dshpx-notice-icon", "aria-hidden": "true" }, props.tone === "warning" ? "!" : "i"),
      h2(
        "div",
        { className: "dshpx-notice-body" },
        items.map((item, index) => h2("div", { key: index, className: "dshpx-notice-line" }, item))
      )
    );
  }
  function StatePanel(props) {
    const tone = props.tone || "info";
    const icon2 = tone === "loading" ? h2("div", { className: "dshpx-spinner", "aria-hidden": "true" }) : h2("div", { className: "dshpx-state-badge", "aria-hidden": "true" }, tone === "error" ? "!" : "i");
    return h2(
      "div",
      { className: "dshpx-state", "data-tone": tone },
      icon2,
      props.title ? h2("div", { className: "dshpx-state-title" }, props.title) : null,
      props.detail ? h2("div", { className: "dshpx-state-detail" }, props.detail) : null
    );
  }
  function Frame(props) {
    return h2(
      "div",
      { className: "dshpx-root", "data-dshpx-body": props.kind },
      h2(
        "div",
        { className: "dshpx-toolbar" },
        h2("div", { className: "dshpx-toolbar-group" }, props.toolbar || null),
        props.toolbarRight ? h2("div", { className: "dshpx-toolbar-group dshpx-toolbar-right" }, props.toolbarRight) : null
      ),
      props.notices && props.notices.length ? h2(Notice, { tone: props.noticeTone || "warning", items: props.notices }) : null,
      props.children
    );
  }
  function bytesText(n) {
    if (typeof n !== "number" || !Number.isFinite(n) || n < 0) return "\u2014";
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(n < 10 * 1024 ? 1 : 0)} KB`;
    return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  }
  function hexAddr(value) {
    if (typeof value !== "number" || !Number.isFinite(value)) return "\u2014";
    return `0x${(value >>> 0).toString(16).toUpperCase().padStart(8, "0")}`;
  }
  function Table(props) {
    return h2(
      "table",
      { className: "dshpx-grid" },
      props.head ? h2("thead", null, h2("tr", null, props.head.map((label, index) => h2("th", { key: index }, label)))) : null,
      h2("tbody", null, props.rows)
    );
  }
  function TomlPreviewBody(props) {
    useExtraStyles();
    const t = props.t;
    const fileName = useFileName(props);
    const data = bytesOf(props.content);
    const state = useParsed(data, (bytes) => parseToml(decodeUtf8(bytes)));
    if (!data || state.phase === "error") return h2(PreviewUnavailable);
    if (state.phase !== "ready") {
      return h2(
        Frame,
        { kind: "toml", toolbar: h2(Badge, null, "TOML") },
        h2(StatePanel, { tone: "loading", title: tr(t, "extra.loading", "\u6B63\u5728\u89E3\u6790\u2026"), detail: fileName })
      );
    }
    const doc = state.doc;
    const sections = doc.sections.length ? doc.sections : [];
    return h2(Frame, {
      kind: "toml",
      notices: doc.warnings,
      toolbar: [
        h2(Badge, { key: "b" }, "TOML"),
        h2(Stat, { key: "k", label: tr(t, "toml.keys", "\u952E"), value: doc.counts.keys }),
        h2(Stat, { key: "tb", label: tr(t, "toml.tables", "\u8868"), value: doc.counts.tables }),
        h2(Stat, { key: "a", label: tr(t, "toml.arrays", "\u8868\u6570\u7EC4"), value: doc.counts.arrays })
      ]
    }, sections.length ? h2("div", { className: "dshpx-doc dshpx-scroll" }, sections.map((section) => h2(
      "section",
      { key: section.header || "root", className: "dshpx-section" },
      h2("h3", { className: "dshpx-section-title" }, section.header || tr(t, "toml.root", "\u6839\u8868")),
      section.rows.length ? h2(Table, {
        head: [tr(t, "common.name", "\u540D\u79F0"), tr(t, "toml.type", "\u7C7B\u578B"), tr(t, "toml.value", "\u503C"), tr(t, "toml.line", "\u884C")],
        rows: section.rows.map((item, index) => h2(
          "tr",
          { key: index },
          h2("td", { className: "dshpx-cell-key" }, item.key),
          h2("td", { className: "dshpx-cell-type" }, item.type),
          h2("td", { className: "dshpx-cell-value" }, item.text),
          h2("td", { className: "dshpx-cell-type" }, item.line)
        ))
      }) : null
    ))) : h2(StatePanel, { tone: "info", title: tr(t, "toml.empty", "\u6CA1\u6709\u89E3\u6790\u5230\u952E"), detail: fileName }));
  }
  function HexPreviewBody(props) {
    useExtraStyles();
    const t = props.t;
    const fileName = useFileName(props);
    const data = bytesOf(props.content);
    const state = useParsed(data, parseIntelHex);
    if (!data || state.phase === "error") return h2(PreviewUnavailable);
    if (state.phase !== "ready") {
      return h2(
        Frame,
        { kind: "ihex", toolbar: h2(Badge, null, "HEX") },
        h2(StatePanel, { tone: "loading", title: tr(t, "extra.loading", "\u6B63\u5728\u89E3\u6790\u2026"), detail: fileName })
      );
    }
    const doc = state.doc;
    const notices = doc.warnings.slice();
    if (doc.errors.length) notices.unshift(tr(t, "ihex.errors", "{n} \u6761\u8BB0\u5F55\u6709\u9519\u8BEF", { n: doc.errors.length }));
    const entry = doc.entry ? `${hexAddr(doc.entry.address)} (${doc.entry.kind})` : tr(t, "ihex.none", "\u65E0");
    const span = doc.start == null ? "\u2014" : `${hexAddr(doc.start)} \u2013 ${hexAddr((doc.end || 1) - 1)}`;
    return h2(Frame, {
      kind: "ihex",
      notices,
      toolbar: [
        h2(Badge, { key: "b" }, "HEX"),
        h2(Stat, { key: "r", label: tr(t, "ihex.records", "\u8BB0\u5F55"), value: doc.records }),
        h2(Stat, { key: "d", label: tr(t, "ihex.bytes", "\u6570\u636E"), value: bytesText(doc.dataBytes) }),
        h2(Stat, { key: "s", label: tr(t, "ihex.span", "\u5730\u5740\u8303\u56F4"), value: span }),
        h2(Stat, { key: "e", label: tr(t, "ihex.entry", "\u5165\u53E3"), value: entry })
      ]
    }, h2(
      "div",
      { className: "dshpx-doc dshpx-scroll" },
      doc.ranges.map((range) => h2(
        "section",
        { key: range.address, className: "dshpx-section" },
        h2(
          "h3",
          { className: "dshpx-section-title" },
          `${hexAddr(range.address)} \xB7 ${bytesText(range.length)}`
        ),
        h2("pre", { className: "dshpx-hex" }, formatHexDump(range.data, range.address, 160).join("\n"))
      )),
      doc.errors.length ? h2(
        "section",
        { className: "dshpx-section" },
        h2("h3", { className: "dshpx-section-title" }, tr(t, "common.error", "\u9519\u8BEF")),
        h2("pre", { className: "dshpx-hex" }, doc.errors.slice(0, 12).map((item) => `${item.line}: ${item.message}`).join("\n"))
      ) : null
    ));
  }
  function JcampPreviewBody(props) {
    useExtraStyles();
    const t = props.t;
    const fileName = useFileName(props);
    const data = bytesOf(props.content);
    const state = useParsed(data, parseJcamp);
    const canvasRef = react.useRef(null);
    react.useEffect(() => {
      if (!state.doc || state.phase !== "ready") return void 0;
      const canvas = canvasRef.current;
      if (!canvas || typeof canvas.getContext !== "function") return void 0;
      const draw = () => paintSpectrum(canvas, state.doc);
      draw();
      let observer = null;
      if (typeof ResizeObserver === "function") {
        observer = new ResizeObserver(draw);
        observer.observe(canvas);
      }
      return () => {
        if (observer) observer.disconnect();
      };
    }, [state.doc, state.phase]);
    if (!data || state.phase === "error") return h2(PreviewUnavailable);
    if (state.phase !== "ready") {
      return h2(
        Frame,
        { kind: "jcamp", toolbar: h2(Badge, null, "JCAMP") },
        h2(StatePanel, { tone: "loading", title: tr(t, "extra.loading", "\u6B63\u5728\u89E3\u6790\u2026"), detail: fileName })
      );
    }
    const doc = state.doc;
    const notices = doc.warnings.slice();
    if (doc.downsampled) {
      notices.unshift(tr(t, "jcamp.downsampled", "\u70B9\u6570\u8F83\u591A\uFF0C\u56FE\u4E0A\u505A\u4E86\u4FDD\u5CF0\u62BD\u6837", { shown: doc.plotted, total: doc.total }));
    }
    const range = doc.total ? `${formatNum(doc.xMin)} \u2026 ${formatNum(doc.xMax)}` : "\u2014";
    return h2(Frame, {
      kind: "jcamp",
      notices,
      noticeTone: "note",
      toolbar: [
        h2(Badge, { key: "b" }, doc.dataType ? doc.dataType.split(/\s+/)[0] : "JCAMP"),
        h2(Stat, { key: "p", label: tr(t, "jcamp.points", "\u6570\u636E\u70B9"), value: doc.total }),
        h2(Stat, { key: "x", label: doc.xUnits || tr(t, "jcamp.range", "\u8303\u56F4"), value: range }),
        doc.yUnits ? h2(Stat, { key: "y", label: "Y", value: doc.yUnits }) : null,
        doc.title ? h2(Stat, { key: "t", label: tr(t, "common.name", "\u540D\u79F0"), value: doc.title }) : null
      ]
    }, doc.total ? h2("canvas", { ref: canvasRef, className: "dshpx-plot", "aria-label": fileName }) : h2(StatePanel, { tone: "info", title: tr(t, "jcamp.empty", "\u6CA1\u6709\u53EF\u7ED8\u5236\u7684\u8C31\u56FE\u6570\u636E"), detail: fileName }));
  }
  function VcdPreviewBody(props) {
    useExtraStyles();
    const t = props.t;
    const fileName = useFileName(props);
    const data = bytesOf(props.content);
    const state = useParsed(data, parseVcd);
    const canvasRef = react.useRef(null);
    react.useEffect(() => {
      if (!state.doc || state.phase !== "ready") return void 0;
      const canvas = canvasRef.current;
      if (!canvas || typeof canvas.getContext !== "function") return void 0;
      const draw = () => paintVcd(canvas, state.doc);
      draw();
      let observer = null;
      if (typeof ResizeObserver === "function") {
        observer = new ResizeObserver(draw);
        observer.observe(canvas);
      }
      return () => {
        if (observer) observer.disconnect();
      };
    }, [state.doc, state.phase]);
    if (!data || state.phase === "error") return h2(PreviewUnavailable);
    if (state.phase !== "ready") {
      return h2(
        Frame,
        { kind: "vcd", toolbar: h2(Badge, null, "VCD") },
        h2(StatePanel, { tone: "loading", title: tr(t, "extra.loading", "\u6B63\u5728\u89E3\u6790\u2026"), detail: fileName })
      );
    }
    const doc = state.doc;
    const notices = doc.warnings.slice();
    const drawn = Math.min(doc.signals.length, 40);
    if (doc.signals.length > drawn) notices.push(tr(t, "vcd.more", "\u53EA\u753B\u51FA\u524D {n} \u6761\u4FE1\u53F7", { n: drawn }));
    const endLabel = doc.timescale ? `${doc.endTime} \xD7 ${doc.timescale.text}` : String(doc.endTime);
    return h2(Frame, {
      kind: "vcd",
      notices,
      toolbar: [
        h2(Badge, { key: "b" }, "VCD"),
        h2(Stat, { key: "s", label: tr(t, "vcd.signals", "\u4FE1\u53F7"), value: doc.signals.length }),
        h2(Stat, { key: "e", label: tr(t, "vcd.end", "\u7ED3\u675F\u65F6\u95F4"), value: endLabel }),
        doc.timescale ? h2(Stat, { key: "ts", label: tr(t, "vcd.timescale", "\u65F6\u95F4\u523B\u5EA6"), value: doc.timescale.text }) : null
      ]
    }, h2(
      "div",
      { className: "dshpx-doc dshpx-scroll" },
      h2("canvas", {
        ref: canvasRef,
        className: "dshpx-plot",
        "aria-label": fileName,
        style: { height: `${Math.max(160, 28 + drawn * 26)}px`, minHeight: "160px" }
      })
    ));
  }
  function KicadPreviewBody(props) {
    useExtraStyles();
    const t = props.t;
    const fileName = useFileName(props);
    const data = bytesOf(props.content);
    const state = useParsed(data, parseKicad);
    const canvasRef = react.useRef(null);
    react.useEffect(() => {
      if (!state.doc || state.phase !== "ready") return void 0;
      const canvas = canvasRef.current;
      if (!canvas || typeof canvas.getContext !== "function") return void 0;
      return mountKicad(canvas, state.doc);
    }, [state.doc, state.phase]);
    if (!data || state.phase === "error") return h2(PreviewUnavailable);
    if (state.phase !== "ready") {
      return h2(
        Frame,
        { kind: "kicad", toolbar: h2(Badge, null, "KiCad") },
        h2(StatePanel, { tone: "loading", title: tr(t, "extra.loading", "\u6B63\u5728\u89E3\u6790\u2026"), detail: fileName })
      );
    }
    const doc = state.doc;
    const stats = doc.stats || {};
    const kindLabel = doc.kind === "pcb" ? tr(t, "kicad.pcb", "\u7535\u8DEF\u677F") : tr(t, "kicad.sch", "\u539F\u7406\u56FE");
    const toolbar = [h2(Badge, { key: "b" }, kindLabel)];
    if (doc.kind === "sch") {
      toolbar.push(h2(Stat, { key: "w", label: tr(t, "kicad.wires", "\u5BFC\u7EBF"), value: stats.wires || 0 }));
      toolbar.push(h2(Stat, { key: "s", label: tr(t, "kicad.symbols", "\u7B26\u53F7"), value: stats.symbols || 0 }));
    } else {
      toolbar.push(h2(Stat, { key: "t", label: tr(t, "kicad.tracks", "\u8D70\u7EBF"), value: stats.tracks || 0 }));
      toolbar.push(h2(Stat, { key: "v", label: tr(t, "kicad.vias", "\u8FC7\u5B54"), value: stats.vias || 0 }));
      toolbar.push(h2(Stat, { key: "p", label: tr(t, "kicad.pads", "\u710A\u76D8"), value: stats.pads || 0 }));
      toolbar.push(h2(Stat, { key: "f", label: tr(t, "kicad.footprints", "\u5C01\u88C5"), value: stats.footprints || 0 }));
    }
    return h2(Frame, {
      kind: "kicad",
      notices: doc.warnings,
      toolbar,
      toolbarRight: h2("span", { className: "dshpx-stat" }, tr(t, "kicad.hint", "\u6EDA\u8F6E\u7F29\u653E \xB7 \u62D6\u62FD\u5E73\u79FB \xB7 \u53CC\u51FB\u590D\u4F4D"))
    }, h2("canvas", { ref: canvasRef, className: "dshpx-plot", "aria-label": doc.title || fileName }));
  }
  function DfuPreviewBody(props) {
    useExtraStyles();
    const t = props.t;
    const fileName = useFileName(props);
    const data = bytesOf(props.content);
    const state = useParsed(data, parseDfu);
    if (!data || state.phase === "error") return h2(PreviewUnavailable);
    if (state.phase !== "ready") {
      return h2(
        Frame,
        { kind: "dfu", toolbar: h2(Badge, null, "DFU") },
        h2(StatePanel, { tone: "loading", title: tr(t, "extra.loading", "\u6B63\u5728\u89E3\u6790\u2026"), detail: fileName })
      );
    }
    const doc = state.doc;
    const rows = [];
    doc.targets.forEach((target, targetIndex) => {
      const label = target.name || (doc.dfuse ? `${tr(t, "dfu.target", "\u76EE\u6807")} ${targetIndex + 1}` : tr(t, "dfu.plain", "\u5355\u955C\u50CF"));
      target.elements.forEach((element, elementIndex) => {
        rows.push(h2(
          "tr",
          { key: `${targetIndex}-${elementIndex}` },
          h2("td", null, label),
          h2("td", { className: "dshpx-cell-type" }, target.alt),
          h2("td", { className: "dshpx-cell-value" }, hexAddr(element.address)),
          h2("td", { className: "dshpx-cell-value" }, bytesText(element.size)),
          h2("td", null, h2("pre", { className: "dshpx-hex" }, formatHexDump(element.preview, element.address, 32).join("\n")))
        ));
      });
    });
    return h2(Frame, {
      kind: "dfu",
      notices: doc.warnings,
      noticeTone: doc.crcOk ? "note" : "warning",
      toolbar: [
        h2(Badge, { key: "b" }, doc.dfuse ? "DfuSe" : "DFU"),
        h2(Stat, { key: "v", label: tr(t, "dfu.vendor", "\u5382\u5546"), value: doc.vendor }),
        h2(Stat, { key: "p", label: tr(t, "dfu.product", "\u4EA7\u54C1"), value: doc.product }),
        h2(Stat, { key: "d", label: tr(t, "dfu.bcd", "DFU \u7248\u672C"), value: doc.bcdDfu }),
        h2(Stat, { key: "n", label: tr(t, "dfu.payload", "\u8F7D\u8377"), value: bytesText(doc.payloadBytes) }),
        h2(Stat, { key: "c", label: "CRC", value: doc.crcOk ? tr(t, "dfu.crcOk", "CRC \u901A\u8FC7") : tr(t, "dfu.crcBad", "CRC \u4E0D\u5339\u914D") })
      ]
    }, h2(
      "div",
      { className: "dshpx-doc dshpx-scroll" },
      h2(Table, {
        head: [
          tr(t, "dfu.target", "\u76EE\u6807"),
          tr(t, "dfu.alt", "\u5907\u7528\u8BBE\u7F6E"),
          tr(t, "dfu.address", "\u5730\u5740"),
          tr(t, "dfu.size", "\u5927\u5C0F"),
          tr(t, "common.format", "\u683C\u5F0F")
        ],
        rows
      })
    ));
  }
  function formatNum(value) {
    if (typeof value !== "number" || !Number.isFinite(value)) return "\u2014";
    const abs = Math.abs(value);
    if (abs >= 1e3 || abs === 0) return String(Math.round(value));
    if (abs >= 1) return value.toFixed(2);
    return value.toExponential(2);
  }
  function themeColor(canvas) {
    try {
      if (typeof getComputedStyle === "function") {
        const color = getComputedStyle(canvas).color;
        if (color) return color;
      }
    } catch (err) {
    }
    return "#d5d8de";
  }
  function paintSpectrum(canvas, doc) {
    const dpr = Math.min(2, typeof window !== "undefined" && window.devicePixelRatio || 1);
    const width = Math.max(280, canvas.clientWidth || 640);
    const height = Math.max(180, canvas.clientHeight || 280);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const color = themeColor(canvas);
    const left = 52;
    const right = 12;
    const top = 16;
    const bottom = 28;
    const plotW = Math.max(10, width - left - right);
    const plotH = Math.max(10, height - top - bottom);
    const x0 = doc.xMin;
    const x1 = doc.xMax === doc.xMin ? doc.xMin + 1 : doc.xMax;
    const y0 = doc.yMin;
    const y1 = doc.yMax === doc.yMin ? doc.yMin + 1 : doc.yMax;
    const xOf = (value) => left + (value - x0) / (x1 - x0) * plotW;
    const yOf = (value) => top + (1 - (value - y0) / (y1 - y0)) * plotH;
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i <= 4; i++) {
      const y = top + plotH * i / 4;
      ctx.moveTo(left, y);
      ctx.lineTo(left + plotW, y);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.beginPath();
    for (let i = 0; i < doc.x.length; i++) {
      const x = xOf(doc.x[i]);
      const y = yOf(doc.y[i]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.font = "11px ui-sans-serif, system-ui, sans-serif";
    ctx.globalAlpha = 0.75;
    ctx.fillStyle = color;
    ctx.fillText(formatNum(y1), 4, top + 10);
    ctx.fillText(formatNum(y0), 4, top + plotH);
    ctx.fillText(formatNum(x0), left, height - 8);
    const endLabel = formatNum(x1);
    ctx.fillText(endLabel, Math.max(left, left + plotW - endLabel.length * 7), height - 8);
    ctx.globalAlpha = 1;
  }
  function paintVcd(canvas, doc) {
    const dpr = Math.min(2, typeof window !== "undefined" && window.devicePixelRatio || 1);
    const width = Math.max(320, canvas.clientWidth || 720);
    const shown = doc.signals.slice(0, 40);
    const rowH = 26;
    const axisH = 22;
    const height = axisH + shown.length * rowH + 8;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const color = themeColor(canvas);
    const labelW = 148;
    const plotW = Math.max(20, width - labelW - 10);
    const end = Math.max(doc.endTime, 1);
    const xOf = (time) => labelW + time / end * plotW;
    ctx.font = "11px ui-sans-serif, system-ui, sans-serif";
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.65;
    ctx.fillText(doc.timescale ? `0` : "0", labelW, 14);
    const endText = String(doc.endTime);
    ctx.fillText(endText, width - 10 - endText.length * 7, 14);
    ctx.globalAlpha = 1;
    shown.forEach((signal, index) => {
      const mid = axisH + index * rowH + rowH / 2;
      const name = signal.scope ? `${signal.scope}.${signal.name}` : signal.name;
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = color;
      ctx.fillText(name.length > 22 ? `${name.slice(0, 21)}\u2026` : name, 8, mid + 4);
      ctx.globalAlpha = 0.18;
      ctx.fillRect(labelW, mid + 8, plotW, 1);
      ctx.globalAlpha = 1;
      const changes = signal.changes;
      if (!changes.length) return;
      const level = (value) => {
        const flag = String(value).toLowerCase();
        if (flag === "1") return mid - 7;
        if (flag === "0") return mid + 7;
        return mid;
      };
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.25;
      let y = level(changes[0].v);
      ctx.moveTo(xOf(changes[0].t), y);
      for (let i = 0; i < changes.length; i++) {
        const next = changes[i + 1];
        const x = xOf(next ? next.t : end);
        ctx.lineTo(x, y);
        if (next) {
          y = level(next.v);
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
      if (signal.width > 1) {
        ctx.font = "10px ui-monospace, Consolas, monospace";
        ctx.globalAlpha = 0.8;
        for (let i = 0; i < changes.length; i++) {
          const start2 = xOf(changes[i].t);
          const stop = xOf(changes[i + 1] ? changes[i + 1].t : end);
          if (stop - start2 < 28) continue;
          const raw = String(changes[i].v).replace(/^[brs]/i, "");
          ctx.fillText(raw.slice(0, 12), start2 + 3, mid - 8);
        }
        ctx.globalAlpha = 1;
        ctx.font = "11px ui-sans-serif, system-ui, sans-serif";
      }
    });
  }
  function mountKicad(canvas, doc) {
    const view = { zoom: 1, panX: 0, panY: 0 };
    let drag = null;
    const paint = () => paintKicad(canvas, doc, view);
    const onWheel = (event) => {
      if (event && typeof event.preventDefault === "function") event.preventDefault();
      const factor = event && event.deltaY > 0 ? 0.9 : 1.1;
      view.zoom = Math.min(48, Math.max(0.25, view.zoom * factor));
      paint();
    };
    const onDown = (event) => {
      drag = { x: event.clientX, y: event.clientY, panX: view.panX, panY: view.panY };
      if (typeof canvas.setPointerCapture === "function" && event.pointerId != null) {
        try {
          canvas.setPointerCapture(event.pointerId);
        } catch (err) {
        }
      }
    };
    const onMove = (event) => {
      if (!drag) return;
      view.panX = drag.panX + (event.clientX - drag.x);
      view.panY = drag.panY + (event.clientY - drag.y);
      paint();
    };
    const onUp = () => {
      drag = null;
    };
    const onDbl = () => {
      view.zoom = 1;
      view.panX = 0;
      view.panY = 0;
      paint();
    };
    const offs = [];
    const listen = (type, fn, options) => {
      if (typeof canvas.addEventListener !== "function") return;
      canvas.addEventListener(type, fn, options);
      offs.push(() => {
        if (typeof canvas.removeEventListener === "function") canvas.removeEventListener(type, fn, options);
      });
    };
    listen("wheel", onWheel, { passive: false });
    listen("pointerdown", onDown);
    listen("pointermove", onMove);
    listen("pointerup", onUp);
    listen("pointercancel", onUp);
    listen("dblclick", onDbl);
    let observer = null;
    if (typeof ResizeObserver === "function") {
      observer = new ResizeObserver(paint);
      observer.observe(canvas);
    }
    paint();
    return () => {
      if (observer) observer.disconnect();
      for (const off of offs) off();
    };
  }
  function paintKicad(canvas, doc, view) {
    const dpr = Math.min(2, typeof window !== "undefined" && window.devicePixelRatio || 1);
    const width = Math.max(280, canvas.clientWidth || 640);
    const height = Math.max(200, canvas.clientHeight || 420);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const bounds = doc.bounds;
    const pad = 24;
    const worldW = Math.max(1e-6, bounds.maxX - bounds.minX);
    const worldH = Math.max(1e-6, bounds.maxY - bounds.minY);
    const fit = Math.min((width - pad * 2) / worldW, (height - pad * 2) / worldH) * view.zoom;
    const ox = (width - worldW * fit) / 2 + view.panX;
    const oy = (height - worldH * fit) / 2 + view.panY;
    const mapX = (x) => ox + (x - bounds.minX) * fit;
    const mapY = (y) => doc.yDown ? oy + (y - bounds.minY) * fit : oy + (bounds.maxY - y) * fit;
    const theme = themeColor(canvas);
    const colorOf = (value) => value === "theme" ? theme : value;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const buckets = /* @__PURE__ */ new Map();
    for (const primitive of doc.primitives) {
      if (primitive.type !== "line") continue;
      const widthPx = Math.max(1, (primitive.width || 0.15) * fit);
      const key = `${colorOf(primitive.color)}|${widthPx.toFixed(2)}`;
      let bucket = buckets.get(key);
      if (!bucket) {
        bucket = { color: colorOf(primitive.color), width: widthPx, pts: [] };
        buckets.set(key, bucket);
      }
      bucket.pts.push(mapX(primitive.x1), mapY(primitive.y1), mapX(primitive.x2), mapY(primitive.y2));
    }
    for (const bucket of buckets.values()) {
      ctx.beginPath();
      ctx.strokeStyle = bucket.color;
      ctx.lineWidth = bucket.width;
      const pts = bucket.pts;
      for (let i = 0; i < pts.length; i += 4) {
        ctx.moveTo(pts[i], pts[i + 1]);
        ctx.lineTo(pts[i + 2], pts[i + 3]);
      }
      ctx.stroke();
    }
    for (const primitive of doc.primitives) {
      if (primitive.type === "poly") {
        ctx.beginPath();
        const pts = primitive.points;
        for (let i = 0; i < pts.length; i += 2) {
          const x = mapX(pts[i]);
          const y = mapY(pts[i + 1]);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        if (primitive.fill) {
          ctx.fillStyle = colorOf(primitive.color);
          ctx.globalAlpha = 0.9;
          ctx.fill();
          ctx.globalAlpha = 1;
        } else {
          ctx.strokeStyle = colorOf(primitive.color);
          ctx.lineWidth = Math.max(1, (primitive.width || 0.15) * fit);
          ctx.stroke();
        }
      } else if (primitive.type === "circle") {
        ctx.beginPath();
        ctx.arc(mapX(primitive.x), mapY(primitive.y), Math.max(0.8, primitive.r * fit), 0, Math.PI * 2);
        if (primitive.fill) {
          ctx.fillStyle = colorOf(primitive.color);
          ctx.fill();
        } else {
          ctx.strokeStyle = colorOf(primitive.color);
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
      }
    }
    ctx.font = "11px ui-sans-serif, system-ui, sans-serif";
    ctx.fillStyle = theme;
    for (const primitive of doc.primitives) {
      if (primitive.type !== "text") continue;
      if ((primitive.size || 1) * fit < 7) continue;
      ctx.fillText(String(primitive.text), mapX(primitive.x) + 2, mapY(primitive.y) - 2);
    }
  }
  var h2, EXTRA_PREVIEW_IDS, extraLocales, extraDefinitions, extraCss, bundledCss, extraBodies;
  var init_extra_views = __esm({
    "src/vendor/ui/extra-views.js"() {
      init_inject_globals();
      init_toml();
      init_ihex();
      init_jcamp();
      init_vcd();
      init_kicad();
      init_dfu();
      init_text();
      init_preview_unavailable();
      h2 = react.createElement;
      EXTRA_PREVIEW_IDS = Object.freeze({
        toml: "dsh-preview-extra/toml",
        ihex: "dsh-preview-extra/ihex",
        jcamp: "dsh-preview-extra/jcamp",
        vcd: "dsh-preview-extra/vcd",
        kicad: "dsh-preview-extra/kicad",
        dfu: "dsh-preview-extra/dfu"
      });
      extraLocales = {
        zh: {
          "title.toml": "TOML",
          "title.ihex": "Intel HEX",
          "title.jcamp": "JCAMP-DX",
          "title.vcd": "VCD \u6CE2\u5F62",
          "title.kicad": "KiCad",
          "title.dfu": "DFU",
          "extra.failed": "\u65E0\u6CD5\u89E3\u6790",
          "extra.empty": "\u6587\u4EF6\u662F\u7A7A\u7684",
          "extra.loading": "\u6B63\u5728\u89E3\u6790\u2026",
          "toml.keys": "\u952E",
          "toml.tables": "\u8868",
          "toml.arrays": "\u8868\u6570\u7EC4",
          "toml.empty": "\u6CA1\u6709\u89E3\u6790\u5230\u952E",
          "toml.root": "\u6839\u8868",
          "toml.type": "\u7C7B\u578B",
          "toml.value": "\u503C",
          "toml.line": "\u884C",
          "ihex.records": "\u8BB0\u5F55",
          "ihex.bytes": "\u6570\u636E",
          "ihex.span": "\u5730\u5740\u8303\u56F4",
          "ihex.entry": "\u5165\u53E3",
          "ihex.none": "\u65E0",
          "ihex.address": "\u5730\u5740",
          "ihex.length": "\u957F\u5EA6",
          "ihex.errors": "{n} \u6761\u8BB0\u5F55\u6709\u9519\u8BEF",
          "jcamp.points": "\u6570\u636E\u70B9",
          "jcamp.range": "\u8303\u56F4",
          "jcamp.empty": "\u6CA1\u6709\u53EF\u7ED8\u5236\u7684\u8C31\u56FE\u6570\u636E",
          "jcamp.downsampled": "\u70B9\u6570\u8F83\u591A\uFF0C\u56FE\u4E0A\u505A\u4E86\u4FDD\u5CF0\u62BD\u6837\uFF08{shown} / {total}\uFF09",
          "vcd.signals": "\u4FE1\u53F7",
          "vcd.end": "\u7ED3\u675F\u65F6\u95F4",
          "vcd.timescale": "\u65F6\u95F4\u523B\u5EA6",
          "vcd.more": "\u53EA\u753B\u51FA\u524D {n} \u6761\u4FE1\u53F7",
          "vcd.empty": "\u6CA1\u6709\u4FE1\u53F7\u8DF3\u53D8",
          "kicad.wires": "\u5BFC\u7EBF",
          "kicad.symbols": "\u7B26\u53F7",
          "kicad.tracks": "\u8D70\u7EBF",
          "kicad.vias": "\u8FC7\u5B54",
          "kicad.pads": "\u710A\u76D8",
          "kicad.footprints": "\u5C01\u88C5",
          "kicad.hint": "\u6EDA\u8F6E\u7F29\u653E \xB7 \u62D6\u62FD\u5E73\u79FB \xB7 \u53CC\u51FB\u590D\u4F4D",
          "kicad.sch": "\u539F\u7406\u56FE",
          "kicad.pcb": "\u7535\u8DEF\u677F",
          "dfu.vendor": "\u5382\u5546",
          "dfu.product": "\u4EA7\u54C1",
          "dfu.bcd": "DFU \u7248\u672C",
          "dfu.payload": "\u8F7D\u8377",
          "dfu.crcOk": "CRC \u901A\u8FC7",
          "dfu.crcBad": "CRC \u4E0D\u5339\u914D",
          "dfu.address": "\u5730\u5740",
          "dfu.size": "\u5927\u5C0F",
          "dfu.alt": "\u5907\u7528\u8BBE\u7F6E",
          "dfu.target": "\u76EE\u6807",
          "dfu.plain": "\u5355\u955C\u50CF"
        },
        en: {
          "title.toml": "TOML",
          "title.ihex": "Intel HEX",
          "title.jcamp": "JCAMP-DX",
          "title.vcd": "VCD waveform",
          "title.kicad": "KiCad",
          "title.dfu": "DFU",
          "extra.failed": "Could not parse",
          "extra.empty": "The file is empty",
          "extra.loading": "Parsing\u2026",
          "toml.keys": "Keys",
          "toml.tables": "Tables",
          "toml.arrays": "Table arrays",
          "toml.empty": "No keys found",
          "toml.root": "Root",
          "toml.type": "Type",
          "toml.value": "Value",
          "toml.line": "Line",
          "ihex.records": "Records",
          "ihex.bytes": "Data",
          "ihex.span": "Address span",
          "ihex.entry": "Entry",
          "ihex.none": "none",
          "ihex.address": "Address",
          "ihex.length": "Length",
          "ihex.errors": "{n} records have errors",
          "jcamp.points": "Points",
          "jcamp.range": "Range",
          "jcamp.empty": "No spectrum samples to plot",
          "jcamp.downsampled": "Downsampled for display, keeping peaks ({shown} / {total})",
          "vcd.signals": "Signals",
          "vcd.end": "End",
          "vcd.timescale": "Timescale",
          "vcd.more": "Only the first {n} signals are drawn",
          "vcd.empty": "No value changes",
          "kicad.wires": "Wires",
          "kicad.symbols": "Symbols",
          "kicad.tracks": "Tracks",
          "kicad.vias": "Vias",
          "kicad.pads": "Pads",
          "kicad.footprints": "Footprints",
          "kicad.hint": "Scroll to zoom \xB7 Drag to pan \xB7 Double-click to reset",
          "kicad.sch": "Schematic",
          "kicad.pcb": "Board",
          "dfu.vendor": "Vendor",
          "dfu.product": "Product",
          "dfu.bcd": "DFU version",
          "dfu.payload": "Payload",
          "dfu.crcOk": "CRC ok",
          "dfu.crcBad": "CRC mismatch",
          "dfu.address": "Address",
          "dfu.size": "Size",
          "dfu.alt": "Alt",
          "dfu.target": "Target",
          "dfu.plain": "Single image"
        }
      };
      extraDefinitions = [
        { id: EXTRA_PREVIEW_IDS.toml, titleKey: "title.toml", extensions: ["toml"], loading: "bytes-complete", wrap: false },
        { id: EXTRA_PREVIEW_IDS.ihex, titleKey: "title.ihex", extensions: ["hex"], loading: "bytes-complete", wrap: false },
        { id: EXTRA_PREVIEW_IDS.jcamp, titleKey: "title.jcamp", extensions: ["jdx", "dx"], loading: "bytes-complete", wrap: false },
        { id: EXTRA_PREVIEW_IDS.vcd, titleKey: "title.vcd", extensions: ["vcd"], loading: "bytes-complete", wrap: false },
        {
          id: EXTRA_PREVIEW_IDS.kicad,
          titleKey: "title.kicad",
          extensions: ["kicad_sch", "kicad_pcb"],
          loading: "bytes-complete",
          wrap: false
        },
        {
          id: EXTRA_PREVIEW_IDS.dfu,
          titleKey: "title.dfu",
          extensions: ["dfu"],
          binaryExtensions: ["dfu"],
          loading: "bytes-complete",
          wrap: false
        }
      ];
      extraCss = `
.dshpx-doc { flex: 1 1 auto; min-height: 0; overflow: auto; padding: 8px 12px 18px; }
.dshpx-section { margin: 0 0 14px; }
.dshpx-section-title {
  margin: 0 0 4px;
  font-size: 11px;
  font-weight: 650;
  color: color-mix(in srgb, currentColor 68%, transparent);
}
.dshpx-grid { width: 100%; border-collapse: collapse; }
.dshpx-grid th, .dshpx-grid td {
  text-align: left;
  padding: 3px 10px 3px 0;
  border-bottom: 1px solid color-mix(in srgb, currentColor 8%, transparent);
  vertical-align: top;
}
.dshpx-grid th {
  font-size: 10.5px;
  font-weight: 600;
  color: color-mix(in srgb, currentColor 55%, transparent);
}
.dshpx-cell-key { font-weight: 600; white-space: nowrap; }
.dshpx-cell-type { color: color-mix(in srgb, currentColor 50%, transparent); white-space: nowrap; }
.dshpx-cell-value { font-family: ui-monospace, SFMono-Regular, Consolas, monospace; white-space: pre-wrap; word-break: break-word; }
.dshpx-plot { flex: 1 1 auto; width: 100%; min-height: 0; display: block; touch-action: none; }
.dshpx-hex {
  margin: 4px 0 0;
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 11px;
  line-height: 1.45;
  white-space: pre;
}
`;
      bundledCss = extraCss;
      extraBodies = {
        [EXTRA_PREVIEW_IDS.toml]: TomlPreviewBody,
        [EXTRA_PREVIEW_IDS.ihex]: HexPreviewBody,
        [EXTRA_PREVIEW_IDS.jcamp]: JcampPreviewBody,
        [EXTRA_PREVIEW_IDS.vcd]: VcdPreviewBody,
        [EXTRA_PREVIEW_IDS.kicad]: KicadPreviewBody,
        [EXTRA_PREVIEW_IDS.dfu]: DfuPreviewBody
      };
    }
  });

  // src/vendor/archive/util.js
  function toBytes2(input) {
    if (input instanceof Uint8Array) return input;
    if (input instanceof ArrayBuffer) return new Uint8Array(input);
    if (ArrayBuffer.isView(input)) return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
    if (input && typeof input.byteLength === "number") return new Uint8Array(input);
    throw new ArchiveError("\u671F\u671B Uint8Array \u6216 ArrayBuffer \u4F5C\u4E3A\u5F52\u6863\u6570\u636E", "BAD_INPUT");
  }
  function readU16(b, o) {
    return b[o] | b[o + 1] << 8;
  }
  function readU32(b, o) {
    return (b[o] | b[o + 1] << 8 | b[o + 2] << 16 | b[o + 3] << 24) >>> 0;
  }
  function readU64(b, o) {
    return readU32(b, o) + readU32(b, o + 4) * 4294967296;
  }
  function concatBytes(chunks, total) {
    if (chunks.length === 1) return chunks[0];
    const out = new Uint8Array(total);
    let offset = 0;
    for (const c of chunks) {
      out.set(c, offset);
      offset += c.length;
    }
    return out;
  }
  function getDecoder(label, fatal = false) {
    const key = `${label}|${fatal}`;
    if (decoderCache.has(key)) return decoderCache.get(key);
    let decoder;
    try {
      decoder = new TextDecoder(label, { fatal });
    } catch {
      decoder = null;
    }
    decoderCache.set(key, decoder);
    return decoder;
  }
  function tryDecode(label, bytes, fatal) {
    const decoder = getDecoder(label, fatal);
    if (!decoder) return null;
    try {
      return decoder.decode(bytes);
    } catch {
      return null;
    }
  }
  function latin1(bytes) {
    let out = "";
    const STEP = 32768;
    for (let i = 0; i < bytes.length; i += STEP) {
      out += String.fromCharCode.apply(null, bytes.subarray(i, i + STEP));
    }
    return out;
  }
  function decodeFileName(bytes, { utf8Flag = false } = {}) {
    const b = toBytes2(bytes);
    if (b.length === 0) return { name: "", encoding: "utf-8" };
    const asUtf8 = tryDecode("utf-8", b, true);
    if (asUtf8 !== null) return { name: asUtf8, encoding: "utf-8" };
    if (utf8Flag) {
      return { name: tryDecode("utf-8", b, false) ?? latin1(b), encoding: "utf-8-lossy" };
    }
    const asGbk = tryDecode("gbk", b, true);
    if (asGbk !== null) return { name: asGbk, encoding: "gbk" };
    return { name: latin1(b), encoding: "latin1" };
  }
  function normalizeEntryPath(raw) {
    let p = String(raw ?? "");
    p = p.replace(/\\/g, "/");
    p = p.replace(/^\.\/+/, "");
    p = p.replace(/\/{2,}/g, "/");
    const isDir = /\/$/.test(p);
    if (isDir) p = p.replace(/\/+$/, "");
    return { path: p, trailingSlash: isDir };
  }
  function decodeTextBytes(input, { maxBytes = 4 * 1024 * 1024 } = {}) {
    let b = toBytes2(input);
    if (b.length > maxBytes) b = b.subarray(0, maxBytes);
    if (b.length >= 3 && b[0] === 239 && b[1] === 187 && b[2] === 191) {
      return { text: tryDecode("utf-8", b.subarray(3), false) ?? "", encoding: "utf-8" };
    }
    if (b.length >= 2 && b[0] === 255 && b[1] === 254) {
      return { text: tryDecode("utf-16le", b.subarray(2), false) ?? "", encoding: "utf-16le" };
    }
    if (b.length >= 2 && b[0] === 254 && b[1] === 255) {
      return { text: tryDecode("utf-16be", b.subarray(2), false) ?? "", encoding: "utf-16be" };
    }
    const asUtf8 = tryDecode("utf-8", b, true);
    if (asUtf8 !== null) return { text: asUtf8, encoding: "utf-8" };
    const asGbk = tryDecode("gbk", b, true);
    if (asGbk !== null) return { text: asGbk, encoding: "gbk" };
    return { text: latin1(b), encoding: "latin1" };
  }
  function isProbablyText(input) {
    const b = toBytes2(input);
    const n = Math.min(b.length, 4096);
    if (n === 0) return true;
    let ctrl = 0;
    for (let i = 0; i < n; i++) {
      const c = b[i];
      if (c === 0) return false;
      if (c < 9) return false;
      if (c > 13 && c < 32 || c === 127) ctrl++;
    }
    return ctrl / n < 0.02;
  }
  function utf8OrLatin1(input) {
    const b = toBytes2(input);
    const strict = tryDecode("utf-8", b, true);
    return strict !== null ? strict : latin1(b);
  }
  function classifyContent(input) {
    const b = toBytes2(input);
    if (b.length === 0) return { kind: "empty", mime: null };
    for (const item of IMAGE_SIGNATURES) {
      let hit = true;
      for (let i = 0; i < item.sig.length; i++) {
        if (b[i] !== item.sig[i]) {
          hit = false;
          break;
        }
      }
      if (hit) return { kind: "image", mime: item.mime };
    }
    if (b.length >= 12 && latin1(b.subarray(0, 4)) === "RIFF" && latin1(b.subarray(8, 12)) === "WEBP") {
      return { kind: "image", mime: "image/webp" };
    }
    if (b.length >= 4 && b[0] === 37 && b[1] === 80 && b[2] === 68 && b[3] === 70) {
      return { kind: "binary", mime: "application/pdf" };
    }
    return isProbablyText(b) ? { kind: "text", mime: null } : { kind: "binary", mime: null };
  }
  function makeCrcTable() {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
      table[i] = c >>> 0;
    }
    return table;
  }
  function crc322(bytes) {
    if (!crcTable) crcTable = makeCrcTable();
    let c = 4294967295;
    for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 255] ^ c >>> 8;
    return (c ^ 4294967295) >>> 0;
  }
  function formatBytes(n) {
    if (!Number.isFinite(n)) return "\u672A\u77E5";
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    if (n < 1024 * 1024 * 1024) return `${(n / 1024 / 1024).toFixed(1)} MB`;
    return `${(n / 1024 / 1024 / 1024).toFixed(2)} GB`;
  }
  function compareTreeNodes(a, b) {
    if (a.dir !== b.dir) return a.dir ? -1 : 1;
    return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
  }
  var ArchiveError, decoderCache, IMAGE_SIGNATURES, crcTable;
  var init_util = __esm({
    "src/vendor/archive/util.js"() {
      init_inject_globals();
      ArchiveError = class extends Error {
        constructor(message, code = "ARCHIVE_ERROR") {
          super(message);
          this.name = "ArchiveError";
          this.code = code;
        }
      };
      decoderCache = /* @__PURE__ */ new Map();
      IMAGE_SIGNATURES = [
        { mime: "image/png", sig: [137, 80, 78, 71, 13, 10, 26, 10] },
        { mime: "image/jpeg", sig: [255, 216, 255] },
        { mime: "image/gif", sig: [71, 73, 70, 56] },
        { mime: "image/bmp", sig: [66, 77] }
      ];
      crcTable = null;
    }
  });

  // src/vendor/archive/detect.js
  function extensionOf2(filename = "") {
    const base = String(filename).split(/[\\/]/).pop().toLowerCase();
    if (base.endsWith(".tar.gz")) return "tar.gz";
    if (base.endsWith(".tar.xz")) return "tar.xz";
    if (base.endsWith(".tar.bz2")) return "tar.bz2";
    const dot = base.lastIndexOf(".");
    return dot > 0 ? base.slice(dot + 1) : "";
  }
  function sniffFormat2(input) {
    const b = toBytes2(input);
    for (const check of MAGIC_CHECKS) {
      if (check.test(b)) return check.format;
    }
    if (b.length >= 263 && b[257] === 117 && b[258] === 115 && b[259] === 116 && b[260] === 97 && b[261] === 114) {
      if (b[262] === 0 || b[262] === 32) return "tar";
    }
    return null;
  }
  function detect(input, filename = "") {
    const bytes = toBytes2(input);
    const ext = extensionOf2(filename);
    const magic = sniffFormat2(bytes);
    if (magic) {
      let format = magic;
      if (magic === "gzip" && (ext === "tar.gz" || ext === "tgz")) format = "tar.gz";
      const info = FORMAT_INFO[format] || { supported: true, hint: "" };
      return { format, supported: info.supported, hint: info.hint, source: "magic", extension: ext };
    }
    if (ext && EXT_TO_FORMAT[ext]) {
      const format = EXT_TO_FORMAT[ext];
      const info = FORMAT_INFO[format] || { supported: true, hint: "" };
      let hint = info.hint;
      if (format === "tar") hint = "\u672A\u68C0\u6D4B\u5230 tar \u9B54\u6570\uFF08\u53EF\u80FD\u4E0D\u662F ustar \u683C\u5F0F\uFF09\uFF0C\u5C06\u5C1D\u8BD5\u6309 tar \u89E3\u6790";
      if (format === "gzip" || format === "tar.gz") hint = hint || "\u6269\u5C55\u540D\u8BC6\u522B\u4E3A gzip \u538B\u7F29\u6570\u636E";
      return { format, supported: info.supported, hint, source: "extension", extension: ext };
    }
    return {
      format: null,
      supported: false,
      hint: "\u65E0\u6CD5\u8BC6\u522B\u7684\u5F52\u6863\u683C\u5F0F\uFF1A\u4EC5\u652F\u6301 zip / tar / tar.gz\uFF08.tgz\uFF09\u30027z\u3001RAR\u3001xz\u3001bzip2 \u6682\u4E0D\u652F\u6301\u9884\u89C8\u3002",
      source: "none",
      extension: ext
    };
  }
  var FORMAT_INFO, EXT_TO_FORMAT, MAGIC_CHECKS;
  var init_detect = __esm({
    "src/vendor/archive/detect.js"() {
      init_inject_globals();
      init_util();
      FORMAT_INFO = {
        zip: { supported: true, hint: "" },
        tar: { supported: true, hint: "" },
        gzip: { supported: true, hint: "gzip \u538B\u7F29\u6570\u636E\uFF08\u82E5\u5185\u90E8\u662F tar \u4F1A\u81EA\u52A8\u6309 tar \u5217\u51FA\uFF09" },
        "tar.gz": { supported: true, hint: "gzip \u538B\u7F29\u7684 tar \u5F52\u6863\uFF0C\u5C06\u81EA\u52A8\u89E3\u538B\u540E\u6309 tar \u5217\u51FA" },
        "7z": {
          supported: false,
          hint: "\u6682\u4E0D\u652F\u6301 7z \u9884\u89C8\uFF1A\u6D4F\u89C8\u5668\u7AEF\u6CA1\u6709\u5185\u7F6E 7z \u89E3\u538B API\uFF0C\u8BF7\u5148\u89E3\u538B\u4E3A zip/tar \u540E\u518D\u9884\u89C8"
        },
        rar: {
          supported: false,
          hint: "\u6682\u4E0D\u652F\u6301 RAR \u9884\u89C8\uFF1ARAR \u4F7F\u7528\u4E13\u6709\u538B\u7F29\u7B97\u6CD5\uFF0C\u65E0\u6CD5\u5728\u7EAF Web \u73AF\u5883\u4E2D\u89E3\u538B\uFF0C\u8BF7\u5148\u8F6C\u6362\u4E3A zip"
        },
        xz: {
          supported: false,
          hint: "\u6682\u4E0D\u652F\u6301 xz \u538B\u7F29\uFF1A\u8BF7\u5148\u7528\u7CFB\u7EDF\u5DE5\u5177\u89E3\u538B\u4E3A .tar \u6216 .zip \u540E\u518D\u9884\u89C8"
        },
        bz2: {
          supported: false,
          hint: "\u6682\u4E0D\u652F\u6301 bzip2 \u538B\u7F29\uFF1A\u8BF7\u5148\u7528\u7CFB\u7EDF\u5DE5\u5177\u89E3\u538B\u4E3A .tar \u6216 .zip \u540E\u518D\u9884\u89C8"
        }
      };
      EXT_TO_FORMAT = {
        zip: "zip",
        jar: "zip",
        apk: "zip",
        epub: "zip",
        cbz: "zip",
        war: "zip",
        xpi: "zip",
        tar: "tar",
        gz: "gzip",
        tgz: "tar.gz",
        "tar.gz": "tar.gz",
        "7z": "7z",
        rar: "rar",
        xz: "xz",
        "tar.xz": "xz",
        txz: "xz",
        bz2: "bz2",
        "tar.bz2": "bz2",
        tbz2: "bz2",
        tbz: "bz2"
      };
      MAGIC_CHECKS = [
        {
          format: "zip",
          test: (b) => b.length >= 4 && b[0] === 80 && b[1] === 75 && (b[2] === 3 && b[3] === 4 || // 普通/空包
          b[2] === 5 && b[3] === 6 || // 空归档 EOCD
          b[2] === 7 && b[3] === 8)
          // 分卷
        },
        {
          format: "gzip",
          test: (b) => b.length >= 2 && b[0] === 31 && b[1] === 139
        },
        {
          format: "7z",
          test: (b) => b.length >= 6 && b[0] === 55 && b[1] === 122 && b[2] === 188 && b[3] === 175 && b[4] === 39 && b[5] === 28
        },
        {
          format: "rar",
          test: (b) => b.length >= 4 && b[0] === 82 && b[1] === 97 && b[2] === 114 && b[3] === 33
          // "Rar!"
        },
        {
          format: "xz",
          test: (b) => b.length >= 6 && b[0] === 253 && b[1] === 55 && b[2] === 122 && b[3] === 88 && b[4] === 90 && b[5] === 0
        },
        {
          format: "bz2",
          test: (b) => b.length >= 3 && b[0] === 66 && b[1] === 90 && b[2] === 104
          // "BZh"
        }
      ];
    }
  });

  // src/vendor/archive/inflate.js
  function isDecompressionSupported() {
    return typeof DecompressionStream === "function";
  }
  async function inflateBytes(input, format = "deflate-raw", options = {}) {
    const bytes = toBytes2(input);
    const maxBytes = options.maxBytes ?? Number.POSITIVE_INFINITY;
    if (maxBytes <= 0) return { bytes: new Uint8Array(0), truncated: bytes.length > 0 };
    if (!isDecompressionSupported()) {
      throw new ArchiveError("\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301 DecompressionStream\uFF0C\u65E0\u6CD5\u89E3\u538B\u538B\u7F29\u6761\u76EE", "NO_DECOMPRESSION");
    }
    let stream;
    try {
      stream = new DecompressionStream(format);
    } catch {
      throw new ArchiveError(`\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301 ${format} \u89E3\u538B`, "NO_DECOMPRESSION");
    }
    const writer = stream.writable.getWriter();
    const writeDone = writer.write(bytes).then(() => writer.close()).catch(() => {
    });
    const reader = stream.readable.getReader();
    const chunks = [];
    let total = 0;
    let truncated = false;
    try {
      for (; ; ) {
        const { done, value } = await reader.read();
        if (done) break;
        if (total + value.length > maxBytes) {
          const take = maxBytes - total;
          if (take > 0) chunks.push(value.subarray(0, take));
          total += take;
          truncated = true;
          await reader.cancel().catch(() => {
          });
          break;
        }
        chunks.push(value);
        total += value.length;
      }
    } catch (err) {
      throw new ArchiveError(`\u89E3\u538B\u5931\u8D25\uFF1A${err?.message || "\u6570\u636E\u635F\u574F"}`, "INFLATE_FAILED");
    } finally {
      await writeDone;
    }
    return { bytes: concatBytes(chunks, total), truncated };
  }
  var init_inflate = __esm({
    "src/vendor/archive/inflate.js"() {
      init_inject_globals();
      init_util();
    }
  });

  // src/vendor/archive/zip.js
  function zipMethodName(id) {
    return METHOD_NAMES[id] || `method-${id}`;
  }
  function findEocd(bytes) {
    const len = bytes.length;
    if (len < 22) return null;
    const min = Math.max(0, len - 22 - 65535);
    for (let i = len - 22; i >= min; i--) {
      if (readU32(bytes, i) !== SIG_EOCD) continue;
      if (i + 22 + readU16(bytes, i + 20) === len) return { offset: i, strict: true };
    }
    for (let i = len - 22; i >= min; i--) {
      if (readU32(bytes, i) === SIG_EOCD) return { offset: i, strict: false };
    }
    return null;
  }
  function readZip64Eocd(bytes, eocdOffset) {
    const locatorOffset = eocdOffset - 20;
    if (locatorOffset < 0 || readU32(bytes, locatorOffset) !== SIG_ZIP64_LOCATOR) return null;
    const recordOffset = readU64(bytes, locatorOffset + 8);
    if (recordOffset + 56 > bytes.length || readU32(bytes, recordOffset) !== SIG_ZIP64_EOCD) return null;
    return {
      totalEntries: readU64(bytes, recordOffset + 32),
      cdSize: readU64(bytes, recordOffset + 40),
      cdOffset: readU64(bytes, recordOffset + 48)
    };
  }
  function parseExtraFields(extra) {
    const map = /* @__PURE__ */ new Map();
    let p = 0;
    while (p + 4 <= extra.length) {
      const id = readU16(extra, p);
      const size = readU16(extra, p + 2);
      const start2 = p + 4;
      if (start2 + size > extra.length) break;
      map.set(id, extra.subarray(start2, start2 + size));
      p = start2 + size;
    }
    return map;
  }
  function dosDateTimeToMs(date16, time16) {
    const year = 1980 + (date16 >> 9 & 127);
    const month = date16 >> 5 & 15 || 1;
    const day = date16 & 31 || 1;
    const hour = time16 >> 11 & 31;
    const minute = time16 >> 5 & 63;
    const second = (time16 & 31) * 2;
    const d = new Date(year, month - 1, day, hour, minute, second);
    const ms = d.getTime();
    return Number.isFinite(ms) ? ms : null;
  }
  function parseCentralEntry(bytes, p, index) {
    const versionMadeBy = readU16(bytes, p + 4);
    const flags = readU16(bytes, p + 8);
    const methodId = readU16(bytes, p + 10);
    const time16 = readU16(bytes, p + 12);
    const date16 = readU16(bytes, p + 14);
    const crc = readU32(bytes, p + 16);
    let compressedSize = readU32(bytes, p + 20);
    let size = readU32(bytes, p + 24);
    const nameLen = readU16(bytes, p + 28);
    const extraLen = readU16(bytes, p + 30);
    const commentLen = readU16(bytes, p + 32);
    const diskStart = readU16(bytes, p + 34);
    const externalAttrs = readU32(bytes, p + 38);
    let localHeaderOffset = readU32(bytes, p + 42);
    const rawName = bytes.subarray(p + 46, p + 46 + nameLen);
    const extra = bytes.subarray(p + 46 + nameLen, p + 46 + nameLen + extraLen);
    const extras = parseExtraFields(extra);
    let zip64 = false;
    const z64 = extras.get(1);
    if (z64) {
      let q = 0;
      if (size === 4294967295 && q + 8 <= z64.length) {
        size = readU64(z64, q);
        q += 8;
        zip64 = true;
      }
      if (compressedSize === 4294967295 && q + 8 <= z64.length) {
        compressedSize = readU64(z64, q);
        q += 8;
        zip64 = true;
      }
      if (localHeaderOffset === 4294967295 && q + 8 <= z64.length) {
        localHeaderOffset = readU64(z64, q);
        q += 8;
        zip64 = true;
      }
    }
    const utf8Flag = (flags & SIG_UTF8) !== 0;
    const decoded = decodeFileName(rawName, { utf8Flag });
    const normalized = normalizeEntryPath(decoded.name);
    const unixMode = versionMadeBy >> 8 === 3 || versionMadeBy >> 8 === 19 ? externalAttrs >>> 16 : 0;
    const dir = normalized.trailingSlash || (externalAttrs & 16) !== 0 || (unixMode & 61440) === 16384;
    let mtime = dosDateTimeToMs(date16, time16);
    const ut = extras.get(21589);
    if (ut && ut.length >= 5 && (ut[0] & 1) !== 0) {
      const seconds = readU32(ut, 1);
      if (seconds > 0) mtime = seconds * 1e3;
    }
    return {
      index,
      path: normalized.path,
      dir,
      size,
      compressedSize,
      crc32: crc,
      mtime,
      encrypted: (flags & (SIG_ENCRYPTED | SIG_STRONG_ENCRYPT)) !== 0,
      method: zipMethodName(methodId),
      methodId,
      flags,
      utf8: utf8Flag,
      nameEncoding: decoded.encoding,
      localHeaderOffset,
      externalAttrs,
      mode: unixMode,
      diskStart,
      zip64,
      container: "zip"
    };
  }
  function parseZip(input, options = {}) {
    const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
    const maxEntries = options.maxEntries ?? Number.POSITIVE_INFINITY;
    const notes = [];
    const eocd = findEocd(bytes);
    if (!eocd) {
      throw new ArchiveError("\u672A\u627E\u5230 ZIP \u7684\u4E2D\u592E\u76EE\u5F55\u7ED3\u675F\u8BB0\u5F55\uFF08EOCD\uFF09\uFF0C\u6587\u4EF6\u53EF\u80FD\u4E0D\u662F ZIP \u6216\u5DF2\u635F\u574F", "BAD_ZIP");
    }
    const eocdOffset = eocd.offset;
    let totalEntries = readU16(bytes, eocdOffset + 10);
    let cdSize = readU32(bytes, eocdOffset + 12);
    let cdOffset = readU32(bytes, eocdOffset + 16);
    const commentLen = readU16(bytes, eocdOffset + 20);
    let comment = "";
    if (commentLen > 0) {
      const end = Math.min(eocdOffset + 22 + commentLen, bytes.length);
      comment = decodeFileName(bytes.subarray(eocdOffset + 22, end)).name;
    }
    let zip64 = false;
    if (totalEntries === 65535 || cdSize === 4294967295 || cdOffset === 4294967295) {
      const z = readZip64Eocd(bytes, eocdOffset);
      if (z) {
        totalEntries = z.totalEntries;
        cdSize = z.cdSize;
        cdOffset = z.cdOffset;
        zip64 = true;
      } else {
        notes.push("ZIP64 \u7ED3\u675F\u8BB0\u5F55\u7F3A\u5931\uFF0C\u5DF2\u6309\u666E\u901A ZIP \u5C1D\u8BD5\u89E3\u6790");
      }
    }
    if (cdOffset > bytes.length) {
      throw new ArchiveError("ZIP \u4E2D\u592E\u76EE\u5F55\u504F\u79FB\u8D8A\u754C\uFF0C\u6587\u4EF6\u53EF\u80FD\u88AB\u622A\u65AD", "BAD_ZIP");
    }
    if (cdOffset + cdSize > bytes.length) {
      notes.push("\u4E2D\u592E\u76EE\u5F55\u58F0\u660E\u957F\u5EA6\u8D85\u51FA\u6587\u4EF6\u672B\u5C3E\uFF0C\u5F52\u6863\u53EF\u80FD\u88AB\u622A\u65AD");
    }
    const entries = [];
    let truncated = false;
    let p = cdOffset;
    for (let i = 0; i < totalEntries; i++) {
      if (entries.length >= maxEntries) {
        truncated = true;
        notes.push(`\u6761\u76EE\u6570\u8D85\u8FC7\u4E0A\u9650 ${maxEntries}\uFF0C\u4EC5\u5217\u51FA\u524D ${maxEntries} \u9879`);
        break;
      }
      if (p + 46 > bytes.length) {
        if (i === 0) throw new ArchiveError("ZIP \u4E2D\u592E\u76EE\u5F55\u6570\u636E\u4E0D\u5B8C\u6574\uFF0C\u6587\u4EF6\u53EF\u80FD\u88AB\u622A\u65AD", "BAD_ZIP");
        notes.push(`\u4E2D\u592E\u76EE\u5F55\u5728\u7B2C ${i + 1} \u9879\u5904\u63D0\u524D\u7ED3\u675F\uFF0C\u5F52\u6863\u53EF\u80FD\u88AB\u622A\u65AD`);
        truncated = true;
        break;
      }
      if (readU32(bytes, p) !== SIG_CD) {
        if (i === 0) throw new ArchiveError("ZIP \u4E2D\u592E\u76EE\u5F55\u7B7E\u540D\u4E0D\u6B63\u786E\uFF0C\u6587\u4EF6\u53EF\u80FD\u5DF2\u635F\u574F", "BAD_ZIP");
        notes.push(`\u4E2D\u592E\u76EE\u5F55\u5728\u7B2C ${i + 1} \u9879\u5904\u683C\u5F0F\u5F02\u5E38\uFF0C\u5DF2\u505C\u6B62\u89E3\u6790`);
        truncated = true;
        break;
      }
      const nameLen = readU16(bytes, p + 28);
      const extraLen = readU16(bytes, p + 30);
      const cLen = readU16(bytes, p + 32);
      entries.push(parseCentralEntry(bytes, p, i));
      p += 46 + nameLen + extraLen + cLen;
    }
    if (!zip64 && entries.some((e) => e.zip64)) zip64 = true;
    return { entries, notes, truncated, comment, zip64, totalEntries };
  }
  function localDataOffset(bytes, entry) {
    const off = entry.localHeaderOffset;
    if (!Number.isFinite(off) || off + 30 > bytes.length) {
      throw new ArchiveError(`\u6761\u76EE\u300C${entry.path}\u300D\u7684\u672C\u5730\u6587\u4EF6\u5934\u504F\u79FB\u8D8A\u754C\uFF0C\u5F52\u6863\u53EF\u80FD\u88AB\u622A\u65AD`, "BAD_LOCAL_HEADER");
    }
    if (readU32(bytes, off) !== SIG_LOCAL) {
      throw new ArchiveError(`\u6761\u76EE\u300C${entry.path}\u300D\u7684\u672C\u5730\u6587\u4EF6\u5934\u7B7E\u540D\u4E0D\u6B63\u786E\uFF08\u504F\u79FB ${off}\uFF09`, "BAD_LOCAL_HEADER");
    }
    const nameLen = readU16(bytes, off + 26);
    const extraLen = readU16(bytes, off + 28);
    const dataOffset = off + 30 + nameLen + extraLen;
    if (dataOffset > bytes.length) {
      throw new ArchiveError(`\u6761\u76EE\u300C${entry.path}\u300D\u7684\u6570\u636E\u504F\u79FB\u8D8A\u754C\uFF0C\u5F52\u6863\u53EF\u80FD\u88AB\u622A\u65AD`, "BAD_LOCAL_HEADER");
    }
    return dataOffset;
  }
  async function readZipEntry(bytes, entry, options = {}) {
    const maxBytes = options.maxBytes ?? Number.POSITIVE_INFINITY;
    const verifyCrc = options.verifyCrc !== false;
    if (entry.encrypted) {
      throw new ArchiveError(
        `\u6761\u76EE\u300C${entry.path}\u300D\u5DF2\u52A0\u5BC6\uFF0C\u65E0\u6CD5\u9884\u89C8\u3002\u8BF7\u5148\u89E3\u538B\u5E76\u8F93\u5165\u5BC6\u7801\u540E\u518D\u67E5\u770B\u3002`,
        "ENCRYPTED"
      );
    }
    if (entry.dir) return { bytes: new Uint8Array(0), truncated: false, crcOk: null };
    if (entry.methodId !== 0 && entry.methodId !== 8) {
      throw new ArchiveError(
        `\u6761\u76EE\u300C${entry.path}\u300D\u4F7F\u7528\u4E86\u4E0D\u652F\u6301\u7684\u538B\u7F29\u65B9\u6CD5\uFF1A${entry.method}\uFF08\u5F53\u524D\u4EC5\u652F\u6301 stored / deflate\uFF09`,
        "UNSUPPORTED_METHOD"
      );
    }
    const dataOffset = localDataOffset(bytes, entry);
    const rawEnd = dataOffset + entry.compressedSize;
    if (rawEnd > bytes.length) {
      throw new ArchiveError(
        `\u6761\u76EE\u300C${entry.path}\u300D\u7684\u538B\u7F29\u6570\u636E\u8D85\u51FA\u6587\u4EF6\u672B\u5C3E\uFF08\u9700\u8981 ${formatBytes(entry.compressedSize)}\uFF0C\u5B9E\u9645\u53EA\u5269 ${formatBytes(bytes.length - dataOffset)}\uFF09\uFF0C\u5F52\u6863\u53EF\u80FD\u88AB\u622A\u65AD`,
        "BAD_ENTRY_DATA"
      );
    }
    const raw = bytes.subarray(dataOffset, rawEnd);
    let result;
    if (entry.methodId === 0) {
      let data = raw;
      let truncated = false;
      if (entry.size >= 0 && raw.length > entry.size) data = raw.subarray(0, entry.size);
      if (data.length > maxBytes) {
        data = data.subarray(0, Math.max(0, maxBytes));
        truncated = true;
      }
      if (entry.size > 0 && data.length < entry.size && data.length < maxBytes) {
        truncated = true;
      }
      result = { bytes: data, truncated, crcOk: null };
    } else {
      result = await inflateBytes(raw, "deflate-raw", { maxBytes });
      if (!result.truncated && entry.size >= 0 && result.bytes.length !== entry.size) {
        result.note = `\u89E3\u538B\u540E\u5927\u5C0F ${formatBytes(result.bytes.length)} \u4E0E\u4E2D\u592E\u76EE\u5F55\u58F0\u660E ${formatBytes(entry.size)} \u4E0D\u4E00\u81F4`;
      }
    }
    if (verifyCrc && !result.truncated && entry.size > 0) {
      result.crcOk = crc322(result.bytes) === entry.crc32;
      if (!result.crcOk) result.note = (result.note ? result.note + "\uFF1B" : "") + "CRC32 \u6821\u9A8C\u4E0D\u4E00\u81F4\uFF0C\u5185\u5BB9\u53EF\u80FD\u5DF2\u635F\u574F";
    } else if (!("crcOk" in result)) {
      result.crcOk = null;
    }
    return result;
  }
  var SIG_LOCAL, SIG_CD, SIG_EOCD, SIG_ZIP64_EOCD, SIG_ZIP64_LOCATOR, METHOD_NAMES, SIG_UTF8, SIG_ENCRYPTED, SIG_STRONG_ENCRYPT;
  var init_zip = __esm({
    "src/vendor/archive/zip.js"() {
      init_inject_globals();
      init_util();
      init_inflate();
      SIG_LOCAL = 67324752;
      SIG_CD = 33639248;
      SIG_EOCD = 101010256;
      SIG_ZIP64_EOCD = 101075792;
      SIG_ZIP64_LOCATOR = 117853008;
      METHOD_NAMES = {
        0: "stored",
        1: "shrink",
        6: "implode",
        8: "deflate",
        9: "deflate64",
        12: "bzip2",
        14: "lzma",
        93: "zstd",
        95: "xz",
        98: "ppmd"
      };
      SIG_UTF8 = 2048;
      SIG_ENCRYPTED = 1;
      SIG_STRONG_ENCRYPT = 64;
    }
  });

  // src/vendor/archive/tar.js
  function isTar(input) {
    const b = toBytes2(input);
    if (b.length >= 263) {
      const magic = latin1(b.subarray(257, 263));
      if (magic === "ustar\0" || magic === "ustar ") return true;
    }
    if (b.length >= 1024) return isZeroBlock(b.subarray(0, BLOCK)) && isZeroBlock(b.subarray(BLOCK, 2 * BLOCK));
    return false;
  }
  function isZeroBlock(block) {
    for (let i = 0; i < block.length; i++) if (block[i] !== 0) return false;
    return true;
  }
  function blockChecksum(block) {
    let unsigned = 0;
    let signed = 0;
    for (let i = 0; i < BLOCK; i++) {
      const c = i >= 148 && i < 156 ? 32 : block[i];
      unsigned += c;
      signed += c > 127 ? c - 256 : c;
    }
    return { unsigned, signed };
  }
  function parseNumericField(block, offset, length) {
    if (block[offset] & 128) {
      let v2 = block[offset] & 127;
      for (let i = 1; i < length; i++) v2 = v2 * 256 + block[offset + i];
      return v2;
    }
    const s = latin1(block.subarray(offset, offset + length)).replace(/[\0 ]+$/g, "").trim();
    if (!s) return 0;
    const v = parseInt(s, 8);
    return Number.isFinite(v) ? v : 0;
  }
  function decodeTarString(bytes) {
    let end = bytes.indexOf(0);
    if (end < 0) end = bytes.length;
    let slice = bytes.subarray(0, end);
    let tail = slice.length;
    while (tail > 0 && slice[tail - 1] === 32) tail--;
    slice = slice.subarray(0, tail);
    return decodeFileName(slice).name;
  }
  function parsePaxPayload(data) {
    const out = /* @__PURE__ */ Object.create(null);
    let p = 0;
    while (p < data.length) {
      let space = -1;
      const limit = Math.min(p + 12, data.length);
      for (let i = p; i < limit; i++) {
        if (data[i] === 32) {
          space = i;
          break;
        }
      }
      if (space < 0) break;
      const length = parseInt(latin1(data.subarray(p, space)), 10);
      if (!Number.isFinite(length) || length <= 0) break;
      const end = p + length;
      if (end > data.length) break;
      const body = data.subarray(space + 1, end > space + 1 && data[end - 1] === 10 ? end - 1 : end);
      const text = decodeFileName(body).name;
      const eq = text.indexOf("=");
      if (eq > 0) out[text.slice(0, eq)] = text.slice(eq + 1);
      p = end;
    }
    return out;
  }
  function parseTar(input, options = {}) {
    const bytes = toBytes2(input);
    const maxEntries = options.maxEntries ?? Number.POSITIVE_INFINITY;
    const entries = [];
    const notes = [];
    const paxState = { local: /* @__PURE__ */ Object.create(null) };
    let globalPax = /* @__PURE__ */ Object.create(null);
    let nextPath = null;
    let nextLink = null;
    let truncated = false;
    let endOfArchive = false;
    let p = 0;
    while (p + BLOCK <= bytes.length) {
      const block = bytes.subarray(p, p + BLOCK);
      if (isZeroBlock(block)) {
        endOfArchive = true;
        break;
      }
      const storedChecksum = parseNumericField(block, 148, 8);
      const sums = blockChecksum(block);
      if (storedChecksum !== sums.unsigned && storedChecksum !== sums.signed) {
        notes.push(`tar \u5934\u90E8\u6821\u9A8C\u5931\u8D25\uFF08\u504F\u79FB ${p}\uFF09\uFF0C\u7591\u4F3C\u6570\u636E\u635F\u574F\uFF0C\u5DF2\u505C\u6B62\u89E3\u6790`);
        truncated = true;
        break;
      }
      const typeFlag = String.fromCharCode(block[156] || 48);
      const declaredSize = parseNumericField(block, 124, 12);
      const mtimeSec = parseNumericField(block, 136, 12);
      const mode = parseNumericField(block, 100, 8);
      const dataOffset = p + BLOCK;
      const dataEnd = dataOffset + declaredSize;
      if (typeFlag === "x" || typeFlag === "g") {
        const payload = bytes.subarray(dataOffset, Math.min(dataEnd, bytes.length));
        if (typeFlag === "x") paxState.local = parsePaxPayload(payload);
        else globalPax = Object.assign(globalPax, parsePaxPayload(payload));
        p = dataOffset + Math.ceil(declaredSize / BLOCK) * BLOCK;
        continue;
      }
      if (typeFlag === "L" || typeFlag === "K") {
        const payload = bytes.subarray(dataOffset, Math.min(dataEnd, bytes.length));
        const name2 = decodeTarString(payload);
        if (typeFlag === "L") nextPath = name2;
        else nextLink = name2;
        p = dataOffset + Math.ceil(declaredSize / BLOCK) * BLOCK;
        continue;
      }
      if (entries.length >= maxEntries) {
        truncated = true;
        notes.push(`\u6761\u76EE\u6570\u8D85\u8FC7\u4E0A\u9650 ${maxEntries}\uFF0C\u4EC5\u5217\u51FA\u524D ${maxEntries} \u9879`);
        break;
      }
      const pax = Object.assign(/* @__PURE__ */ Object.create(null), globalPax, paxState.local);
      paxState.local = /* @__PURE__ */ Object.create(null);
      let effectiveSize = declaredSize;
      if (pax.size && Number.isFinite(Number(pax.size))) effectiveSize = Number(pax.size);
      if (!Number.isSafeInteger(effectiveSize) || effectiveSize < 0) {
        notes.push("\u5F52\u6863\u6761\u76EE\u5927\u5C0F\u65E0\u6548\uFF0C\u5DF2\u505C\u6B62\u8BFB\u53D6");
        truncated = true;
        break;
      }
      const nextOffset = dataOffset + Math.ceil(effectiveSize / BLOCK) * BLOCK;
      const effectiveEnd = dataOffset + effectiveSize;
      let name = nextPath || "";
      nextPath = null;
      if (!name) {
        const baseName = decodeTarString(block.subarray(0, 100));
        const prefix2 = decodeTarString(block.subarray(345, 500));
        name = prefix2 ? `${prefix2}/${baseName}` : baseName;
      }
      if (pax.path) name = pax.path;
      let linkname = nextLink || decodeTarString(block.subarray(157, 257));
      nextLink = null;
      if (pax.linkpath) linkname = pax.linkpath;
      let mtime = mtimeSec * 1e3 || null;
      if (pax.mtime !== void 0 && Number.isFinite(Number(pax.mtime))) {
        mtime = Math.round(Number(pax.mtime) * 1e3);
      }
      const type = TYPE_NAMES[typeFlag] || "other";
      const normalized = normalizeEntryPath(name);
      const dir = type === "dir" || normalized.trailingSlash;
      const entry = {
        index: entries.length,
        path: normalized.path,
        dir,
        size: dir ? 0 : effectiveSize,
        compressedSize: dir ? 0 : effectiveSize,
        mtime,
        encrypted: false,
        method: "none",
        type,
        linkname: linkname || null,
        mode,
        dataOffset,
        container: "tar"
      };
      if (type === "sparse") entry.note = "\u7A00\u758F\u6587\u4EF6\uFF1A\u6309\u666E\u901A\u6587\u4EF6\u5C55\u793A\uFF0C\u9884\u89C8\u5185\u5BB9\u53EF\u80FD\u4E0D\u5B8C\u6574";
      if (effectiveEnd > bytes.length) {
        notes.push(`\u6761\u76EE\u300C${entry.path}\u300D\u7684\u6570\u636E\u8D85\u51FA\u5F52\u6863\u672B\u5C3E\uFF0C\u5F52\u6863\u7591\u4F3C\u88AB\u622A\u65AD`);
        truncated = true;
        entries.push(entry);
        break;
      }
      entries.push(entry);
      p = nextOffset;
    }
    if (!endOfArchive && !truncated) {
      const tailStart = Math.min(p, bytes.length);
      const tailEnd = Math.min(bytes.length, tailStart + BLOCK);
      if (tailEnd > tailStart && !isZeroBlock(bytes.subarray(tailStart, tailEnd))) {
        notes.push("tar \u5F52\u6863\u5C3E\u90E8\u7F3A\u5C11\u7ED3\u675F\u6807\u8BB0\uFF08\u53EF\u80FD\u88AB\u622A\u65AD\u6216\u975E\u6807\u51C6\u5199\u5165\u5668\u751F\u6210\uFF09");
      }
    }
    return { entries, notes, truncated, endOfArchive };
  }
  function readTarEntry(bytes, entry, options = {}) {
    const maxBytes = options.maxBytes ?? Number.POSITIVE_INFINITY;
    if (entry.dir) return { bytes: new Uint8Array(0), truncated: false };
    if (entry.type === "symlink" || entry.type === "hardlink") {
      return { bytes: new Uint8Array(0), truncated: false, note: `\u8FD9\u662F\u6307\u5411\u300C${entry.linkname || "?"}\u300D\u7684\u94FE\u63A5\u6761\u76EE\uFF0C\u6CA1\u6709\u6587\u4EF6\u5185\u5BB9` };
    }
    if (entry.type === "char" || entry.type === "block" || entry.type === "fifo") {
      return { bytes: new Uint8Array(0), truncated: false, note: `\u8FD9\u662F\u8BBE\u5907/\u7BA1\u9053\u6761\u76EE\uFF08${entry.type}\uFF09\uFF0C\u6CA1\u6709\u6587\u4EF6\u5185\u5BB9` };
    }
    const start2 = entry.dataOffset;
    if (!Number.isFinite(start2) || start2 > bytes.length) {
      return { bytes: new Uint8Array(0), truncated: true, note: "\u6761\u76EE\u6570\u636E\u8D85\u51FA\u5F52\u6863\u672B\u5C3E\uFF08\u5F52\u6863\u88AB\u622A\u65AD\uFF09" };
    }
    const available = bytes.length - start2;
    const length = Math.max(0, Math.min(entry.size, available, maxBytes));
    const truncated = length < entry.size;
    return {
      bytes: bytes.subarray(start2, start2 + length),
      truncated,
      note: truncated ? `\u5185\u5BB9\u88AB\u622A\u65AD\uFF1A\u58F0\u660E ${formatBytes(entry.size)}\uFF0C\u5B9E\u9645\u53D6\u5230 ${formatBytes(length)}` : void 0
    };
  }
  var BLOCK, TYPE_NAMES;
  var init_tar = __esm({
    "src/vendor/archive/tar.js"() {
      init_inject_globals();
      init_util();
      BLOCK = 512;
      TYPE_NAMES = {
        "0": "file",
        "\0": "file",
        "": "file",
        "7": "file",
        // contiguous
        "1": "hardlink",
        "2": "symlink",
        "3": "char",
        "4": "block",
        "5": "dir",
        "6": "fifo",
        D: "dir",
        M: "other",
        V: "other",
        S: "sparse"
      };
    }
  });

  // src/vendor/archive/gzip.js
  function isGzip(input) {
    const b = toBytes2(input);
    return b.length >= 2 && b[0] === 31 && b[1] === 139;
  }
  function parseGzipHeader(input) {
    const b = toBytes2(input);
    if (!isGzip(b)) return null;
    if (b.length < 10) throw new ArchiveError("gzip \u5934\u90E8\u4E0D\u5B8C\u6574\uFF08\u4E0D\u8DB3 10 \u5B57\u8282\uFF09", "BAD_GZIP");
    const method = b[2];
    if (method !== 8) {
      throw new ArchiveError(`\u4E0D\u652F\u6301\u7684 gzip \u538B\u7F29\u65B9\u6CD5 ${method}\uFF08\u4EC5\u652F\u6301 deflate=8\uFF09`, "BAD_GZIP");
    }
    const flags = b[3];
    const mtimeSec = readU32(b, 4);
    const os = b[9];
    let p = 10;
    if (flags & FEXTRA) {
      if (p + 2 > b.length) throw new ArchiveError("gzip \u6269\u5C55\u5B57\u6BB5\u4E0D\u5B8C\u6574", "BAD_GZIP");
      const xlen = b[p] | b[p + 1] << 8;
      p += 2 + xlen;
    }
    let originalName = null;
    if (flags & FNAME) {
      const end = p < b.length ? b.indexOf(0, p) : -1;
      if (end < 0) throw new ArchiveError("gzip \u539F\u59CB\u6587\u4EF6\u540D\u5B57\u6BB5\u4E0D\u5B8C\u6574", "BAD_GZIP");
      originalName = decodeFileName(b.subarray(p, end)).name;
      p = end + 1;
    }
    let comment = null;
    if (flags & FCOMMENT) {
      const end = p < b.length ? b.indexOf(0, p) : -1;
      if (end < 0) throw new ArchiveError("gzip \u6CE8\u91CA\u5B57\u6BB5\u4E0D\u5B8C\u6574", "BAD_GZIP");
      comment = decodeFileName(b.subarray(p, end)).name;
      p = end + 1;
    }
    if (flags & FHCRC) p += 2;
    if (flags & FTEXT) {
    }
    if (p > b.length) throw new ArchiveError("gzip \u5934\u90E8\u5B57\u6BB5\u8D8A\u754C", "BAD_GZIP");
    return {
      mtime: mtimeSec > 0 ? mtimeSec * 1e3 : null,
      originalName,
      comment,
      flags,
      os,
      headerSize: p
    };
  }
  async function gunzip(input, options = {}) {
    const bytes = toBytes2(input);
    if (!isGzip(bytes)) throw new ArchiveError("\u4E0D\u662F gzip \u6570\u636E\uFF08\u7F3A\u5C11 1F 8B \u9B54\u6570\uFF09", "BAD_GZIP");
    parseGzipHeader(bytes);
    return inflateBytes(bytes, "gzip", { maxBytes: options.maxBytes ?? Number.POSITIVE_INFINITY });
  }
  async function gunzipCached(input, options = {}) {
    const bytes = toBytes2(input);
    const maxBytes = options.maxBytes ?? Number.POSITIVE_INFINITY;
    let slot = gzipCache.get(bytes);
    if (!slot) {
      slot = { full: null, pending: null };
      gzipCache.set(bytes, slot);
    }
    if (slot.full) return { bytes: slot.full, truncated: false };
    if (slot.pending) return slot.pending;
    const task = gunzip(bytes, { maxBytes }).then((res) => {
      if (!res.truncated) slot.full = res.bytes;
      slot.pending = null;
      return res;
    }).catch((err) => {
      slot.pending = null;
      throw err;
    });
    slot.pending = task;
    return task;
  }
  var FTEXT, FHCRC, FEXTRA, FNAME, FCOMMENT, gzipCache;
  var init_gzip = __esm({
    "src/vendor/archive/gzip.js"() {
      init_inject_globals();
      init_util();
      init_inflate();
      FTEXT = 1;
      FHCRC = 2;
      FEXTRA = 4;
      FNAME = 8;
      FCOMMENT = 16;
      gzipCache = /* @__PURE__ */ new WeakMap();
    }
  });

  // src/vendor/archive/index.js
  function formatBytes2(n) {
    return formatBytes(n);
  }
  function utf8OrLatin12(input) {
    return utf8OrLatin1(input);
  }
  function decodeTextBytes2(input, options) {
    return decodeTextBytes(input, options);
  }
  function getBudget(bytes) {
    let budget = budgets.get(bytes);
    if (!budget) {
      budget = { used: 0 };
      budgets.set(bytes, budget);
    }
    return budget;
  }
  function resolveLimits(options = {}) {
    const limits = { ...DEFAULT_LIMITS, ...options.limits || {} };
    for (const key of ["maxEntries", "maxEntryBytes", "maxTotalBytes"]) {
      if (options[key] != null) limits[key] = options[key];
    }
    return limits;
  }
  function finalize(format, entries, truncated, notes, det, limits) {
    const cleanNotes = notes.filter(Boolean);
    const declaredTotal = entries.reduce((sum, e) => sum + (e.dir ? 0 : e.size || 0), 0);
    if (declaredTotal > limits.maxTotalBytes) {
      cleanNotes.push(
        `\u5F52\u6863\u89E3\u538B\u540E\u603B\u5927\u5C0F\u7EA6 ${formatBytes2(declaredTotal)}\uFF0C\u8D85\u8FC7\u5355\u6B21\u9884\u89C8\u4E0A\u9650 ${formatBytes2(limits.maxTotalBytes)}\uFF0C\u8D85\u51FA\u90E8\u5206\u6761\u76EE\u53EF\u80FD\u65E0\u6CD5\u5B8C\u6574\u9884\u89C8`
      );
    }
    const nonUtf8 = entries.filter((e) => e.nameEncoding && e.nameEncoding !== "utf-8").length;
    if (nonUtf8 > 0) {
      cleanNotes.push(`${nonUtf8} \u4E2A\u6587\u4EF6\u540D\u4E0D\u662F\u5408\u6CD5 UTF-8\uFF0C\u5DF2\u6309 GBK / latin1 \u515C\u5E95\u89E3\u7801`);
    }
    return {
      format,
      supported: true,
      hint: det.hint || "",
      entries,
      truncated: !!truncated,
      notes: cleanNotes,
      totalEntries: entries.length,
      declaredTotalBytes: declaredTotal,
      detect: det
    };
  }
  async function listArchive(input, options = {}) {
    const bytes = toBytes2(input);
    const limits = resolveLimits(options);
    getBudget(bytes);
    const det = options.format ? { format: options.format, supported: true, hint: "", source: "option", extension: "" } : detect(bytes, options.filename || "");
    if (!det.supported) {
      const hint = det.hint || "\u4E0D\u652F\u6301\u7684\u5F52\u6863\u683C\u5F0F";
      return { format: det.format, supported: false, hint, entries: [], truncated: false, notes: [hint], detect: det };
    }
    try {
      if (det.format === "zip") {
        const parsed = parseZip(bytes, { maxEntries: limits.maxEntries });
        return finalize("zip", parsed.entries, parsed.truncated, parsed.notes, det, limits);
      }
      if (det.format === "tar") {
        const parsed = parseTar(bytes, { maxEntries: limits.maxEntries });
        return finalize("tar", parsed.entries, parsed.truncated, parsed.notes, det, limits);
      }
      if (det.format === "gzip" || det.format === "tar.gz") {
        if (!isGzip(bytes)) {
          throw new ArchiveError("\u6587\u4EF6\u6269\u5C55\u540D\u662F gzip\uFF0C\u4F46\u5185\u5BB9\u4E0D\u662F gzip \u6570\u636E\uFF08\u7F3A\u5C11 1F 8B \u9B54\u6570\uFF09", "BAD_GZIP");
        }
        const header = parseGzipHeader(bytes);
        const unpacked = await gunzip(bytes, { maxBytes: limits.maxTotalBytes });
        const notes = [];
        if (unpacked.truncated) {
          notes.push(`gzip \u89E3\u538B\u7ED3\u679C\u8D85\u8FC7 ${formatBytes2(limits.maxTotalBytes)} \u4E0A\u9650\uFF0C\u4EC5\u89E3\u6790\u524D\u4E00\u90E8\u5206`);
        }
        if (isTar(unpacked.bytes)) {
          const parsed = parseTar(unpacked.bytes, { maxEntries: limits.maxEntries });
          const entries = parsed.entries.map((e) => ({ ...e, container: "gzip-tar" }));
          return finalize("tar.gz", entries, parsed.truncated, [...notes, ...parsed.notes], det, limits);
        }
        if (det.format === "tar.gz") {
          notes.push("\u6269\u5C55\u540D\u4E3A .tar.gz / .tgz\uFF0C\u4F46\u89E3\u538B\u7ED3\u679C\u4E0D\u662F tar \u5F52\u6863\uFF0C\u5DF2\u6309\u666E\u901A gzip \u6587\u4EF6\u5904\u7406");
        }
        const derivedName = header && header.originalName || String(options.filename || "").replace(/^.*[\\/]/, "").replace(/\.(tar\.)?gz$/i, "") || "gzip-content";
        const entry = {
          index: 0,
          path: derivedName,
          dir: false,
          size: unpacked.bytes.length,
          compressedSize: bytes.length,
          mtime: header && header.mtime || null,
          encrypted: false,
          method: "gzip",
          type: "file",
          container: "gzip-raw"
        };
        return finalize("gzip", [entry], unpacked.truncated, notes, det, limits);
      }
      throw new ArchiveError(`\u4E0D\u652F\u6301\u7684\u5F52\u6863\u683C\u5F0F\uFF1A${det.format}`, "UNSUPPORTED_FORMAT");
    } catch (err) {
      if (err instanceof ArchiveError) throw err;
      throw new ArchiveError(`\u89E3\u6790\u5F52\u6863\u5931\u8D25\uFF1A${err && err.message ? err.message : err}`, "PARSE_FAILED");
    }
  }
  async function readEntry(input, entry, options = {}) {
    const bytes = toBytes2(input);
    const limits = resolveLimits(options);
    if (!entry || typeof entry !== "object") {
      throw new ArchiveError("\u65E0\u6548\u7684\u6761\u76EE\u5BF9\u8C61", "BAD_ENTRY");
    }
    if (entry.dir) {
      return { bytes: new Uint8Array(0), truncated: false, textualHint: "unknown", mime: null, note: "\u76EE\u5F55\u6761\u76EE\u6CA1\u6709\u5185\u5BB9" };
    }
    const budget = getBudget(bytes);
    const remaining = Math.max(0, limits.maxTotalBytes - budget.used);
    const cap = Math.min(limits.maxEntryBytes, remaining);
    let result;
    switch (entry.container) {
      case "zip":
        result = await readZipEntry(bytes, entry, { maxBytes: cap, verifyCrc: options.verifyCrc });
        break;
      case "tar":
        result = readTarEntry(bytes, entry, { maxBytes: cap });
        break;
      case "gzip-tar":
      case "gzip-raw": {
        const unpacked = await gunzipCached(bytes, { maxBytes: limits.maxTotalBytes });
        if (entry.container === "gzip-raw") {
          const length = Math.max(0, Math.min(entry.size, unpacked.bytes.length, cap));
          result = { bytes: unpacked.bytes.subarray(0, length), truncated: length < entry.size };
          if (result.truncated) {
            result.note = `\u5185\u5BB9\u88AB\u622A\u65AD\uFF1A\u58F0\u660E ${formatBytes2(entry.size)}\uFF0C\u5B9E\u9645\u53D6\u5230 ${formatBytes2(length)}`;
          }
        } else {
          result = readTarEntry(unpacked.bytes, entry, { maxBytes: cap });
        }
        break;
      }
      default:
        throw new ArchiveError(`\u6761\u76EE\u300C${entry.path}\u300D\u7F3A\u5C11\u5BB9\u5668\u4FE1\u606F\uFF08container=${entry.container}\uFF09`, "BAD_ENTRY");
    }
    if (!(result.bytes instanceof Uint8Array)) result.bytes = new Uint8Array(0);
    budget.used += result.bytes.length;
    if (entry.size > cap) {
      result.truncated = true;
      if (!result.note) {
        result.note = `\u5DF2\u622A\u65AD\uFF1A\u5355\u6761\u76EE\u4E0A\u9650 ${formatBytes2(limits.maxEntryBytes)}\uFF0C\u5269\u4F59\u7D2F\u8BA1\u9884\u7B97 ${formatBytes2(remaining)}`;
      }
    }
    const classification = classifyContent(result.bytes);
    result.textualHint = classification.kind;
    result.mime = classification.mime;
    return result;
  }
  function buildTree(entries) {
    const root = { name: "", path: "", dir: true, size: 0, mtime: null, children: [], entry: null };
    const map = /* @__PURE__ */ new Map([["", root]]);
    for (const entry of entries || []) {
      const parts = String(entry.path || "").split("/").filter(Boolean);
      if (parts.length === 0) continue;
      if (parts.length > 256) throw new Error("\u5F52\u6863\u76EE\u5F55\u5D4C\u5957\u8FC7\u6DF1");
      let parent = root;
      let base = "";
      for (let i = 0; i < parts.length; i++) {
        const name = parts[i];
        const path = base ? `${base}/${name}` : name;
        const isLeaf = i === parts.length - 1;
        let node = map.get(path);
        if (!node) {
          if (map.size >= 2e4) throw new Error("\u5F52\u6863\u76EE\u5F55\u6811\u8282\u70B9\u8FC7\u591A");
          node = {
            name,
            path,
            dir: isLeaf ? !!entry.dir : true,
            size: isLeaf && !entry.dir ? entry.size || 0 : 0,
            mtime: isLeaf ? entry.mtime ?? null : null,
            children: [],
            entry: isLeaf ? entry : null
          };
          map.set(path, node);
          parent.children.push(node);
        } else if (isLeaf) {
          node.dir = !!entry.dir || node.children.length > 0;
          node.size = entry.size || 0;
          node.mtime = entry.mtime ?? null;
          node.entry = entry;
        }
        parent = node;
        base = path;
      }
    }
    const pending = [root];
    while (pending.length) {
      const node = pending.pop();
      node.children.sort(compareTreeNodes);
      for (const child2 of node.children) pending.push(child2);
    }
    return root;
  }
  var DEFAULT_LIMITS, budgets;
  var init_archive = __esm({
    "src/vendor/archive/index.js"() {
      init_inject_globals();
      init_util();
      init_detect();
      init_zip();
      init_tar();
      init_gzip();
      DEFAULT_LIMITS = Object.freeze({
        maxEntries: 5e3,
        // 最多列出的条目数
        maxEntryBytes: 32 * 1024 * 1024,
        // 单次 readEntry 解压上限 32MB
        maxTotalBytes: 128 * 1024 * 1024
        // 同一归档累计解压上限 128MB
      });
      budgets = /* @__PURE__ */ new WeakMap();
    }
  });

  // src/vendor/ui/views.js
  function cx() {
    let out = "";
    for (let i = 0; i < arguments.length; i++) {
      const part = arguments[i];
      if (!part) continue;
      out = out ? out + " " + part : String(part);
    }
    return out;
  }
  function interpolate(text, params) {
    if (!params || typeof text !== "string") return text;
    return text.replace(/\{(\w+)\}/g, (match, key) => Object.prototype.hasOwnProperty.call(params, key) ? String(params[key]) : match);
  }
  function tr2(t, key, fallback, params) {
    let value = null;
    if (typeof t === "function") {
      try {
        value = t(key, params);
      } catch (err) {
        value = null;
      }
    }
    if (typeof value !== "string" || value === "" || value === key) {
      value = null;
      if (previewLocales.zh && typeof previewLocales.zh[key] === "string") value = previewLocales.zh[key];
      else if (previewLocales.en && typeof previewLocales.en[key] === "string") value = previewLocales.en[key];
      else value = fallback != null ? fallback : key;
    }
    return interpolate(value, params);
  }
  function messageOf(err) {
    if (!err) return tr2(null, "common.unknown", "\u672A\u77E5\u9519\u8BEF / Unknown error");
    if (typeof err === "string") return err;
    const msg = err.message || err.reason || String(err);
    const code = err.code ? " (" + err.code + ")" : "";
    return msg + code;
  }
  function bytesOf2(content) {
    if (!content) return null;
    const data = content.data;
    if (!data) return null;
    if (data instanceof Uint8Array) return data;
    if (typeof ArrayBuffer !== "undefined" && data instanceof ArrayBuffer) return new Uint8Array(data);
    if (ArrayBuffer.isView && ArrayBuffer.isView(data)) return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
    return null;
  }
  function bytesText2(n) {
    if (typeof n !== "number" || !Number.isFinite(n) || n < 0) return "\u2014";
    try {
      return formatBytes2(n);
    } catch (err) {
      return String(n) + " B";
    }
  }
  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }
  function formatMtime(ms) {
    if (typeof ms !== "number" || !Number.isFinite(ms) || ms <= 0) return "\u2014";
    const date = new Date(ms);
    if (Number.isNaN(date.getTime())) return "\u2014";
    return date.getFullYear() + "-" + pad2(date.getMonth() + 1) + "-" + pad2(date.getDate()) + " " + pad2(date.getHours()) + ":" + pad2(date.getMinutes());
  }
  function formatClock(ms, withMillis) {
    if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return "\u2014";
    const total = Math.round(ms);
    const hours = Math.floor(total / 36e5);
    const minutes = Math.floor(total % 36e5 / 6e4);
    const seconds = Math.floor(total % 6e4 / 1e3);
    const millis = total % 1e3;
    const head = hours > 0 ? hours + ":" + pad2(minutes) + ":" + pad2(seconds) : pad2(minutes) + ":" + pad2(seconds);
    return withMillis === false ? head : head + "." + String(millis).padStart(3, "0");
  }
  function formatNumber(value) {
    if (typeof value !== "number" || !Number.isFinite(value)) return "\u2014";
    const abs = Math.abs(value);
    if (abs === 0) return "0";
    let digits;
    if (abs >= 1e3) digits = 0;
    else if (abs >= 100) digits = 1;
    else if (abs >= 1) digits = 2;
    else if (abs >= 0.01) digits = 3;
    else return value.toExponential(1);
    return String(parseFloat(value.toFixed(digits)));
  }
  function extensionOf3(name) {
    const base = String(name || "").split(/[\\/]/).pop().toLowerCase();
    const dot = base.lastIndexOf(".");
    if (dot <= 0) return "";
    const ext = base.slice(dot + 1);
    return ext === "tar" ? "tar" : ext;
  }
  function baseNameOf(name) {
    return String(name || "").split(/[\\/]/).pop() || "";
  }
  function fileNameFromAddress(address) {
    if (typeof address !== "string" || !address) return "";
    const clean = address.split(/[?#]/)[0];
    const slash = Math.max(clean.lastIndexOf("/"), clean.lastIndexOf("\\"));
    const raw = slash >= 0 ? clean.slice(slash + 1) : clean;
    try {
      return decodeURIComponent(raw);
    } catch (err) {
      return raw;
    }
  }
  function usePreviewStyles() {
    react.useEffect(() => {
      if (typeof document === "undefined" || !document.head) return;
      if (document.getElementById(CSS_STYLE_ID)) return;
      if (typeof document.querySelector === "function" && document.querySelector("style[data-dsh-preview-extra]")) return;
      const style = document.createElement("style");
      style.id = CSS_STYLE_ID;
      style.setAttribute("data-dsh-preview-extra", "");
      style.textContent = previewCss;
      document.head.appendChild(style);
    }, []);
  }
  function useTabInfoSafe(props) {
    const hook = props && props.useTabInfo;
    if (typeof hook === "function") {
      try {
        const info = hook();
        if (info && info.tab) return info.tab;
      } catch (err) {
      }
    }
    return null;
  }
  function useFileName2(props) {
    const tab = useTabInfoSafe(props);
    const title = tab && typeof tab.title === "string" ? tab.title : "";
    const address = props && props.resourceAddress;
    return react.useMemo(() => title || fileNameFromAddress(address) || "file", [title, address]);
  }
  function useScrollport(props) {
    const external = props && typeof props.scrollportRef === "function" ? props.scrollportRef : null;
    const localRef = react.useRef(null);
    const attach = react.useCallback((el) => {
      localRef.current = el;
      if (external) external(el);
    }, [external]);
    return [localRef, attach];
  }
  function Badge2(props) {
    return h3(
      "span",
      { className: "dshpx-badge", "data-tone": props.tone || void 0, title: props.title || void 0 },
      props.children
    );
  }
  function Stat2(props) {
    return h3(
      "span",
      { className: cx("dshpx-stat", props.mono !== false && "dshpx-mono"), title: props.title || void 0 },
      props.label ? h3("span", null, props.label) : null,
      h3("b", null, props.value)
    );
  }
  function Notice2(props) {
    const items = (Array.isArray(props.items) ? props.items : [props.items]).filter(Boolean);
    if (!items.length) return null;
    const tone = props.tone || "note";
    return h3(
      "div",
      { className: "dshpx-notice", "data-tone": tone, role: tone === "error" ? "alert" : "status" },
      h3("span", { className: "dshpx-notice-icon", "aria-hidden": "true" }, tone === "note" ? "i" : "!"),
      h3(
        "div",
        { className: "dshpx-notice-body" },
        items.map((item, index) => h3("div", { key: index, className: "dshpx-notice-line" }, item))
      )
    );
  }
  function StatePanel2(props) {
    const tone = props.tone || "info";
    let icon2 = null;
    if (tone === "loading") icon2 = h3("div", { className: "dshpx-spinner", "aria-hidden": "true" });
    else if (tone === "error") icon2 = h3("div", { className: "dshpx-state-badge", "aria-hidden": "true" }, "!");
    else if (tone === "warning") icon2 = h3("div", { className: "dshpx-state-badge", "aria-hidden": "true" }, "!");
    else icon2 = h3("div", { className: "dshpx-state-badge", "aria-hidden": "true" }, "i");
    return h3(
      "div",
      { className: "dshpx-state", "data-tone": tone, "data-role": props.role || void 0 },
      icon2,
      props.title ? h3("div", { className: "dshpx-state-title" }, props.title) : null,
      props.detail ? h3("div", { className: "dshpx-state-detail" }, props.detail) : null,
      props.actions ? h3("div", { className: "dshpx-state-actions" }, props.actions) : null,
      props.children || null
    );
  }
  function ActionButton(props) {
    const rest = {};
    for (const key in props) {
      if (key === "variant" || key === "active" || key === "icon" || key === "children") continue;
      rest[key] = props[key];
    }
    const className = cx("dshpx-action", props.className);
    if (props.active !== void 0) {
      rest["data-active"] = props.active ? "true" : void 0;
      rest["aria-pressed"] = !!props.active;
    }
    if (PrimButton) {
      return h3(PrimButton, Object.assign({}, rest, {
        variant: props.variant || "ghost",
        size: "sm",
        className,
        icon: props.icon
      }), props.children);
    }
    return h3(
      "button",
      Object.assign({}, rest, { type: "button", className: cx("dshpx-btn", props.className) }),
      props.icon || null,
      props.children
    );
  }
  function normalizeModelResult(raw) {
    const scene = buildScene(raw);
    return {
      format: raw && raw.format ? raw.format : "unknown",
      variant: raw && raw.variant ? raw.variant : "",
      positions: scene.positions,
      normals: raw && raw.triangles && raw.triangles.normals ? raw.triangles.normals : null,
      triangleCount: scene.count,
      vertexCount: raw && raw.counts && Number.isFinite(raw.counts.vertices) ? raw.counts.vertices : scene.metrics.vertexCount,
      bounds: {
        min: scene.metrics.min.slice(),
        max: scene.metrics.max.slice()
      },
      warnings: raw && Array.isArray(raw.warnings) ? raw.warnings.filter(Boolean) : [],
      meta: raw && raw.meta ? raw.meta : {}
    };
  }
  function ModelPreviewBody(props) {
    usePreviewStyles();
    const t = props.t;
    const fileName = useFileName2(props);
    const data = bytesOf2(props.content);
    const [phase, setPhase] = react.useState("parsing");
    const [model, setModel] = react.useState(null);
    const [notice, setNotice] = react.useState("");
    const [wireframe, setWireframe] = react.useState(false);
    const canvasRef = react.useRef(null);
    const viewRef = react.useRef(null);
    const mountedRef = react.useRef(false);
    const wireframeRef = react.useRef(false);
    react.useEffect(() => {
      mountedRef.current = true;
      return () => {
        mountedRef.current = false;
      };
    }, []);
    react.useEffect(() => {
      if (!data) {
        setModel(null);
        setPhase("error");
        return void 0;
      }
      let cancelled = false;
      setPhase("parsing");
      setNotice("");
      const timer = setTimeout(() => {
        if (cancelled) return;
        try {
          if (data.byteLength > MODEL_SOFT_LIMIT) {
            throw new Error(
              "\u6A21\u578B\u6587\u4EF6\u8FC7\u5927 / file too large: " + bytesText2(data.byteLength) + " > " + bytesText2(MODEL_SOFT_LIMIT)
            );
          }
          const parsed = parseModel(fileName, data);
          if (parsed && parsed.error) {
            setModel(null);
            setPhase("error");
            return;
          }
          const normalized = normalizeModelResult(parsed);
          setModel(normalized);
          setPhase("ready");
        } catch {
          setModel(null);
          setPhase("error");
        }
      }, 0);
      return () => {
        cancelled = true;
        clearTimeout(timer);
      };
    }, [data, fileName]);
    react.useEffect(() => {
      if (!model || phase !== "ready") return void 0;
      const canvas = canvasRef.current;
      if (!canvas) return void 0;
      if (viewRef.current) {
        try {
          viewRef.current.setModel(model);
          viewRef.current.setWireframe(wireframeRef.current);
          viewRef.current.resetView();
        } catch {
          setPhase("error");
        }
        return void 0;
      }
      try {
        const view = createModelView({
          canvas,
          model,
          options: {
            wireframe: wireframeRef.current,
            onNotice: (message) => {
              if (mountedRef.current) setNotice(String(message || ""));
            }
          }
        });
        viewRef.current = view;
        view.setWireframe(wireframeRef.current);
        view.resetView();
      } catch {
        setPhase("error");
      }
      return void 0;
    }, [model, phase]);
    react.useEffect(() => {
      wireframeRef.current = wireframe;
      const view = viewRef.current;
      if (view) {
        try {
          view.setWireframe(wireframe);
        } catch (err) {
        }
      }
    }, [wireframe]);
    react.useEffect(() => () => {
      const view = viewRef.current;
      viewRef.current = null;
      if (view) {
        try {
          view.destroy();
        } catch (err) {
        }
      }
    }, []);
    const summary = react.useMemo(() => {
      if (!model) return null;
      const dims = [
        model.bounds.max[0] - model.bounds.min[0],
        model.bounds.max[1] - model.bounds.min[1],
        model.bounds.max[2] - model.bounds.min[2]
      ];
      return {
        format: String(model.format || "").toUpperCase() || "3D",
        triangles: model.triangleCount,
        vertices: model.vertexCount,
        dimensions: tr2(t, "model.dimensions", "{x} \xD7 {y} \xD7 {z}", {
          x: formatNumber(dims[0]),
          y: formatNumber(dims[1]),
          z: formatNumber(dims[2])
        }),
        large: model.triangleCount > 2e5
      };
    }, [model, t]);
    const notices = [];
    if (summary && summary.large) {
      notices.push(tr2(t, "model.large", "\u6A21\u578B\u8F83\u5927\uFF0C\u6E32\u67D3\u53EF\u80FD\u8F83\u6162", { n: summary.triangles }));
    }
    if (model && model.warnings.length) {
      for (let i = 0; i < model.warnings.length && i < 3; i++) {
        notices.push(tr2(t, "model.warnings", "\u89E3\u6790\u8B66\u544A") + ": " + model.warnings[i]);
      }
    }
    if (notice) notices.push(notice);
    if (!data || phase === "error") return h3(PreviewUnavailable);
    let overlay = null;
    if (phase === "parsing") {
      overlay = h3(StatePanel2, {
        tone: "loading",
        title: tr2(t, "model.parsing", "\u6B63\u5728\u89E3\u6790 3D \u6A21\u578B\u2026"),
        detail: fileName + " \xB7 " + bytesText2(data.byteLength)
      });
    }
    return h3(
      "div",
      { className: "dshpx-root", "data-dshpx-body": "model" },
      h3(
        "div",
        { className: "dshpx-toolbar" },
        h3(
          "div",
          { className: "dshpx-toolbar-group" },
          h3(Badge2, { tone: "accent" }, summary ? summary.format : "3D"),
          summary ? h3(Stat2, { label: tr2(t, "model.triangles", "\u4E09\u89D2\u5F62"), value: summary.triangles }) : null,
          summary ? h3(Stat2, { label: tr2(t, "model.vertices", "\u9876\u70B9"), value: summary.vertices }) : null,
          summary && model.meta && Number.isFinite(model.meta.meshes) ? h3(Stat2, { label: tr2(t, "model.meshes", "\u7F51\u683C"), value: model.meta.meshes }) : null,
          summary && model.meta && Number.isFinite(model.meta.materials) ? h3(Stat2, { label: tr2(t, "model.materials", "\u6750\u8D28"), value: model.meta.materials }) : null,
          summary && model.meta && model.meta.animations ? h3(Stat2, { label: tr2(t, "model.animations", "\u52A8\u753B"), value: model.meta.animations }) : null,
          summary ? h3(Stat2, { label: tr2(t, "model.bounds", "\u5305\u56F4\u76D2"), value: summary.dimensions, title: summary.dimensions }) : null
        ),
        h3(
          "div",
          { className: "dshpx-toolbar-group dshpx-toolbar-right" },
          h3(ActionButton, {
            active: wireframe,
            onClick: () => setWireframe((value) => !value),
            title: tr2(t, "model.wireframe", "\u7EBF\u6846"),
            disabled: !summary
          }, tr2(t, "model.wireframe", "\u7EBF\u6846")),
          h3(ActionButton, {
            onClick: () => {
              const view = viewRef.current;
              if (view) {
                try {
                  view.resetView();
                } catch (err) {
                }
              }
            },
            title: tr2(t, "model.reset", "\u91CD\u7F6E\u89C6\u89D2"),
            disabled: !summary
          }, tr2(t, "model.reset", "\u91CD\u7F6E\u89C6\u89D2"))
        )
      ),
      notices.length ? h3(Notice2, { tone: "warning", items: notices }) : null,
      h3(
        "div",
        { className: "dshpx-stage" },
        h3("canvas", {
          ref: canvasRef,
          className: "dshpx-canvas",
          "aria-label": fileName,
          style: { visibility: phase === "ready" ? "visible" : "hidden" }
        }),
        overlay ? h3("div", { className: "dshpx-stage-overlay" }, overlay) : null,
        phase === "ready" ? h3("div", { className: "dshpx-canvas-hint" }, tr2(t, "model.hint", "\u62D6\u62FD\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E")) : null
      )
    );
  }
  function mediaKindOf(ext, fileName) {
    const normalized = String(ext || "").toLowerCase();
    if (VIDEO_EXTENSIONS.indexOf(normalized) >= 0) return "video";
    if (AUDIO_EXTENSIONS.indexOf(normalized) >= 0) return "audio";
    if (/\.(mp4|webm|mov|mkv|m4v)$/i.test(String(fileName || ""))) return "video";
    return "audio";
  }
  function mediaMimeOf(ext, kind) {
    const normalized = String(ext || "").toLowerCase();
    const table = kind === "video" ? VIDEO_MIME : audioTypes;
    return table[normalized] || (kind === "video" ? "video/mp4" : "audio/mpeg");
  }
  function MediaPreviewBody(props) {
    usePreviewStyles();
    const t = props.t;
    const fileName = useFileName2(props);
    const data = bytesOf2(props.content);
    const ext = extensionOf3(fileName);
    const kind = props.videoType ? "video" : mediaKindOf(ext, fileName);
    const mime = props.videoType ?? mediaMimeOf(ext, kind);
    const [url, setUrl] = react.useState(null);
    const [failed, setFailed] = react.useState(false);
    react.useEffect(() => {
      setUrl(null);
      setFailed(false);
      if (!data) return void 0;
      if (typeof Blob === "undefined" || typeof URL === "undefined" || typeof URL.createObjectURL !== "function") {
        setFailed(true);
        return void 0;
      }
      let objectUrl = null;
      try {
        objectUrl = URL.createObjectURL(new Blob([data], { type: mime }));
        setUrl(objectUrl);
      } catch {
        setFailed(true);
      }
      return () => {
        if (objectUrl) {
          try {
            URL.revokeObjectURL(objectUrl);
          } catch (err) {
          }
        }
      };
    }, [data, mime]);
    const handleError = () => {
      if (url) {
        try {
          URL.revokeObjectURL(url);
        } catch (err) {
        }
      }
      setUrl(null);
      setFailed(true);
    };
    const toolbar = h3(
      "div",
      { className: "dshpx-toolbar" },
      h3(
        "div",
        { className: "dshpx-toolbar-group" },
        h3(Badge2, { tone: "accent" }, kind === "video" ? tr2(t, "media.video", "\u89C6\u9891") : tr2(t, "media.audio", "\u97F3\u9891")),
        h3(Badge2, null, data ? bytesText2(data.byteLength) : "\u2014"),
        h3(Badge2, null, mime),
        h3(Stat2, { value: fileName, title: fileName })
      )
    );
    if (!data || failed) return h3(PreviewUnavailable);
    let content;
    if (!url) {
      content = h3(StatePanel2, { tone: "loading", title: tr2(t, "common.loading", "\u52A0\u8F7D\u4E2D\u2026"), detail: fileName });
    } else {
      content = h3(
        "div",
        { className: "dshpx-media-stage" },
        h3(kind === "video" ? "video" : "audio", {
          src: url,
          controls: true,
          autoPlay: kind === "video" && props.autoPlay === true,
          preload: "metadata",
          className: cx("dshpx-media", kind === "audio" && "dshpx-media-audio"),
          onError: handleError,
          "aria-label": fileName,
          title: fileName
        }, tr2(t, "media.ready", "\u4F7F\u7528\u4E0B\u65B9\u63A7\u4EF6\u64AD\u653E"))
      );
    }
    return h3(
      "div",
      { className: "dshpx-root", "data-dshpx-body": "media" },
      toolbar,
      h3(Notice2, { tone: "note", items: [tr2(t, "media.hint", "\u64AD\u653E\u7531\u6D4F\u89C8\u5668\u539F\u751F\u89E3\u7801\u5668\u8D1F\u8D23")] }),
      h3("div", { className: "dshpx-media-wrap" }, content)
    );
  }
  function fontFormatOf(data) {
    if (!data || data.length < 4) return { format: "unknown", label: "" };
    const tag = String.fromCharCode(data[0], data[1], data[2], data[3]);
    if (tag === "OTTO") return { format: "otf", label: "OTTO" };
    if (tag === "wOFF") return { format: "woff", label: "wOFF" };
    if (tag === "wOF2") return { format: "woff2", label: "wOF2" };
    if (tag === "true") return { format: "ttf", label: "true" };
    if (tag === "ttcf") return { format: "ttc", label: "ttcf" };
    if (data[0] === 0 && data[1] === 1 && data[2] === 0 && data[3] === 0) return { format: "ttf", label: "00010000" };
    const hex = [];
    for (let i = 0; i < Math.min(4, data.length); i++) hex.push(data[i].toString(16).padStart(2, "0"));
    return { format: "unknown", label: hex.join(" ") };
  }
  function exactArrayBuffer(data) {
    if (data instanceof Uint8Array) {
      const copy = new Uint8Array(data.byteLength);
      copy.set(data);
      return copy.buffer;
    }
    return data;
  }
  function FontPreviewBody(props) {
    usePreviewStyles();
    const t = props.t;
    const fileName = useFileName2(props);
    const data = bytesOf2(props.content);
    const ext = extensionOf3(fileName);
    const [phase, setPhase] = react.useState("loading");
    const [family, setFamily] = react.useState("");
    const [, attachScroll] = useScrollport(props);
    const info = react.useMemo(() => fontFormatOf(data), [data]);
    react.useEffect(() => {
      let cancelled = false;
      let face = null;
      setFamily("");
      if (!data) {
        setPhase("nodata");
        return void 0;
      }
      setPhase("loading");
      if (typeof document === "undefined" || typeof FontFace === "undefined" || !document.fonts) {
        setPhase("error");
        return void 0;
      }
      fontInstanceSeq += 1;
      const nextFamily = "DshPreviewFont" + fontInstanceSeq + "_" + Math.random().toString(36).slice(2, 8);
      try {
        face = new FontFace(nextFamily, exactArrayBuffer(data));
      } catch {
        setPhase("error");
        return void 0;
      }
      face.load().then((loaded) => {
        if (cancelled) return;
        try {
          document.fonts.add(loaded);
        } catch {
          setPhase("error");
          return;
        }
        setFamily(nextFamily);
        setPhase("ready");
      }).catch(() => {
        if (!cancelled) {
          setPhase("error");
        }
      });
      return () => {
        cancelled = true;
        if (face) {
          try {
            document.fonts.delete(face);
          } catch (err) {
          }
        }
      };
    }, [data]);
    const toolbar = h3(
      "div",
      { className: "dshpx-toolbar" },
      h3(
        "div",
        { className: "dshpx-toolbar-group" },
        h3(Badge2, { tone: "accent" }, info.format === "unknown" ? tr2(t, "common.unknown", "\u672A\u77E5") : info.format.toUpperCase()),
        ext ? h3(Badge2, null, "." + ext) : null,
        h3(Badge2, null, data ? bytesText2(data.byteLength) : "\u2014"),
        h3(Stat2, { value: fileName, title: fileName })
      )
    );
    if (!data || phase === "error" || phase === "nodata") return h3(PreviewUnavailable);
    if (phase === "loading") {
      return h3(
        "div",
        { className: "dshpx-root", "data-dshpx-body": "font" },
        toolbar,
        h3(StatePanel2, {
          tone: "loading",
          title: tr2(t, "font.loading", "\u6B63\u5728\u52A0\u8F7D\u5B57\u4F53\u2026"),
          detail: fileName + " \xB7 " + bytesText2(data.byteLength)
        })
      );
    }
    const familyStack = '"' + family + '", ui-sans-serif, system-ui, "Microsoft YaHei", "PingFang SC", sans-serif';
    const knownFontExts = ["ttf", "otf", "woff", "woff2"];
    const mismatch = ext && knownFontExts.indexOf(ext) >= 0 && info.format !== "unknown" && info.format !== ext;
    const notices = [];
    if (mismatch) {
      notices.push(tr2(t, "font.mismatch", "\u6269\u5C55\u540D\u4E0E\u5B57\u4F53\u5185\u5BB9\u4E0D\u4E00\u81F4", { ext, format: info.format }));
    }
    notices.push(tr2(t, "font.fallbackNote", "\u5B57\u4F53\u7F3A\u5C11\u7684\u5B57\u7B26\u4F1A\u56DE\u9000\u5230\u7CFB\u7EDF\u5B57\u4F53\u663E\u793A\u3002"));
    const sampleLines = [
      ["font.latinPangram", "The quick brown fox jumps over the lazy dog. 0123456789", 18],
      ["font.cjkPangram", "\u5929\u5730\u7384\u9EC4\uFF0C\u5B87\u5B99\u6D2A\u8352\uFF1B\u65E5\u6708\u76C8\u6603\uFF0C\u8FB0\u5BBF\u5217\u5F20\u3002", 18],
      ["font.uppercase", "ABCDEFGHIJKLMNOPQRSTUVWXYZ", 16],
      ["font.lowercase", "abcdefghijklmnopqrstuvwxyz", 16],
      ["font.digits", "0123456789 !@#$%^&*()[]{}<>/\\|~", 16]
    ];
    const ladder = [12, 16, 20, 24, 32, 48];
    const sampleSection = h3(
      "div",
      { className: "dshpx-font-section" },
      h3("div", { className: "dshpx-font-section-title" }, tr2(t, "font.sample", "\u6837\u5F20")),
      sampleLines.map((item) => h3("div", {
        key: item[0],
        className: "dshpx-font-line",
        style: { fontFamily: familyStack, fontSize: item[2] + "px" }
      }, tr2(t, item[0], item[1])))
    );
    const ladderSection = h3(
      "div",
      { className: "dshpx-font-section" },
      h3("div", { className: "dshpx-font-section-title" }, tr2(t, "font.ladder", "\u5B57\u53F7\u9636\u68AF")),
      ladder.map((size) => h3(
        "div",
        { key: "ladder-" + size, className: "dshpx-font-ladder-row" },
        h3("span", { className: "dshpx-font-ladder-size" }, tr2(t, "font.px", "{n}px", { n: size })),
        h3("span", {
          className: "dshpx-font-ladder-text",
          style: { fontFamily: familyStack, fontSize: size + "px", lineHeight: 1.35 }
        }, tr2(t, "font.latinPangram", "The quick brown fox jumps over the lazy dog."))
      ))
    );
    return h3(
      "div",
      { className: "dshpx-root", "data-dshpx-body": "font" },
      toolbar,
      h3(Notice2, { tone: "note", items: notices }),
      h3(
        "div",
        { className: "dshpx-font-scroll dshpx-scroll", ref: attachScroll },
        h3("div", { className: "dshpx-font-hero", style: { fontFamily: familyStack }, title: fileName }, baseNameOf(fileName)),
        sampleSection,
        ladderSection
      )
    );
  }
  function initialExpandedPaths(tree) {
    const expanded = /* @__PURE__ */ new Set();
    if (!tree || !tree.children || !tree.children.length) return expanded;
    let level = tree.children;
    for (let depth = 0; depth < 4; depth++) {
      let onlyDir = null;
      for (const node of level) {
        if (node.dir) expanded.add(node.path);
      }
      if (level.length === 1 && level[0].dir) onlyDir = level[0];
      if (!onlyDir || !onlyDir.children || !onlyDir.children.length) break;
      level = onlyDir.children;
    }
    return expanded;
  }
  function flattenVisibleTree(root, expanded, limit) {
    const rows = [];
    if (!root || !root.children) return rows;
    const stack = [];
    for (let i = root.children.length - 1; i >= 0; i--) stack.push({ node: root.children[i], depth: 0 });
    while (stack.length && rows.length < limit) {
      const item = stack.pop();
      rows.push(item);
      const node = item.node;
      if (node.dir && expanded.has(node.path) && node.children && node.children.length) {
        for (let i = node.children.length - 1; i >= 0; i--) {
          stack.push({ node: node.children[i], depth: item.depth + 1 });
        }
      }
    }
    return rows;
  }
  function ArchiveEntryRow(props) {
    const node = props.node;
    const depth = props.depth || 0;
    const isDir = !!node.dir;
    const entry = node.entry;
    const open = isDir && props.open;
    const icon2 = fileIcon(node.path, isDir ? "directory" : "file", 14);
    const activate = () => props.onActivate(node);
    return h3(
      "div",
      {
        className: "dshpx-entry",
        "data-dir": isDir ? "true" : void 0,
        "data-file": !isDir ? "true" : void 0,
        "data-open": open ? "true" : void 0,
        "data-active": !isDir && props.active ? "true" : void 0,
        role: "treeitem",
        "aria-expanded": isDir ? open : void 0,
        tabIndex: 0,
        title: node.path,
        onClick: activate,
        onKeyDown: (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            activate();
          }
        }
      },
      h3("span", { className: "dshpx-tree-indent", style: { width: depth * 14 + "px" } }),
      h3("span", { className: "dshpx-entry-chevron", "aria-hidden": "true" }, isDir ? "\u25B8" : ""),
      icon2 ? h3("span", { className: "dshpx-entry-icon" }, icon2) : null,
      h3("span", { className: "dshpx-entry-name" }, node.name),
      h3("span", { className: "dshpx-entry-size" }, isDir ? "\u2014" : bytesText2(node.size || 0)),
      h3("span", { className: "dshpx-entry-time" }, isDir ? "" : formatMtime(node.mtime)),
      h3("span", { className: "dshpx-entry-method" }, isDir ? "" : entry && entry.method ? String(entry.method) : "")
    );
  }
  function ArchivePreviewBody(props) {
    usePreviewStyles();
    const t = props.t;
    const fileName = useFileName2(props);
    const data = bytesOf2(props.content);
    const [listState, setListState] = react.useState({ status: data ? "loading" : "empty" });
    const [selected, setSelected] = react.useState(null);
    const [expanded, setExpanded] = react.useState(() => /* @__PURE__ */ new Set());
    const [detail, setDetail] = react.useState({ status: "idle" });
    const [detailOpen, setDetailOpen] = react.useState(() => props.detailInitiallyOpen ?? true);
    const detailId = react.useId();
    const [detailScrollRef, attachDetailScroll] = useScrollport(props);
    react.useEffect(() => {
      if (!data) {
        setListState({ status: "empty" });
        return void 0;
      }
      let cancelled = false;
      setListState({ status: "loading" });
      setSelected(null);
      setDetail({ status: "idle" });
      (async () => {
        try {
          const result2 = await listArchive(data, { filename: fileName });
          if (cancelled) return;
          if (!result2 || result2.supported === false) {
            setListState({ status: "unsupported" });
          } else {
            setListState({ status: "ready", result: result2 });
          }
        } catch {
          if (!cancelled) setListState({ status: "error" });
        }
      })();
      return () => {
        cancelled = true;
      };
    }, [data, fileName]);
    const entries = listState.status === "ready" && listState.result && listState.result.entries ? listState.result.entries : EMPTY_ARRAY;
    const shownEntries = react.useMemo(
      () => entries.length > MAX_ARCHIVE_ROWS ? entries.slice(0, MAX_ARCHIVE_ROWS) : entries,
      [entries]
    );
    const tree = react.useMemo(() => shownEntries.length ? buildTree(shownEntries) : null, [shownEntries]);
    react.useEffect(() => {
      setExpanded(initialExpandedPaths(tree));
      setSelected(null);
      setDetail({ status: "idle" });
    }, [tree]);
    const rows = react.useMemo(
      () => tree ? flattenVisibleTree(tree, expanded, MAX_ARCHIVE_ROWS + 500) : EMPTY_ARRAY,
      [tree, expanded]
    );
    const togglePath = (path) => {
      setExpanded((prev) => {
        const next = new Set(prev);
        if (next.has(path)) next.delete(path);
        else next.add(path);
        return next;
      });
    };
    const activateNode = (node) => {
      if (!node) return;
      if (node.dir) {
        togglePath(node.path);
        return;
      }
      if (node.entry) setSelected(node.entry);
    };
    react.useEffect(() => {
      if (!detailOpen || !selected || !data) return void 0;
      let cancelled = false;
      let objectUrl = null;
      setDetail({ status: "loading", entry: selected });
      (async () => {
        try {
          if (selected.encrypted) {
            if (!cancelled) {
              setDetail({
                status: "error",
                entry: selected,
                error: tr2(t, "archive.encrypted", "\u8BE5\u6761\u76EE\u5DF2\u52A0\u5BC6\uFF0C\u65E0\u6CD5\u9884\u89C8 / encrypted entry")
              });
            }
            return;
          }
          const result2 = await readEntry(data, selected);
          if (cancelled) return;
          const hint = result2.textualHint;
          if (hint === "text") {
            const limit = Math.min(TEXT_PREVIEW_BYTES, result2.bytes.length);
            const slice = result2.bytes.subarray(0, limit);
            let decoded = null;
            try {
              decoded = decodeTextBytes2(slice, { maxBytes: TEXT_PREVIEW_BYTES });
            } catch (decodeErr) {
              decoded = null;
            }
            const text = decoded && typeof decoded.text === "string" ? decoded.text : utf8OrLatin12(slice);
            const allLines = text ? text.split("\n") : [];
            const truncatedLines = allLines.length > MAX_TEXT_LINES;
            const lines = truncatedLines ? allLines.slice(0, MAX_TEXT_LINES) : allLines;
            const gutter = [];
            for (let i = 1; i <= lines.length; i++) gutter.push(String(i));
            setDetail({
              status: "text",
              entry: selected,
              text: lines.join("\n"),
              gutter: gutter.join("\n"),
              lineCount: lines.length,
              encoding: decoded ? decoded.encoding : "unknown",
              truncated: !!result2.truncated || result2.bytes.length > limit || truncatedLines,
              note: result2.note || "",
              totalBytes: selected.size
            });
          } else if (hint === "image") {
            if (typeof Blob === "undefined" || typeof URL === "undefined" || typeof URL.createObjectURL !== "function") {
              setDetail({
                status: "binary",
                entry: selected,
                mime: result2.mime || "",
                note: result2.note || "",
                bytes: result2.bytes.length,
                truncated: !!result2.truncated
              });
              return;
            }
            const url = URL.createObjectURL(new Blob([result2.bytes], { type: result2.mime || "application/octet-stream" }));
            if (cancelled) {
              try {
                URL.revokeObjectURL(url);
              } catch (revokeErr) {
              }
              return;
            }
            objectUrl = url;
            setDetail({
              status: "image",
              entry: selected,
              url,
              mime: result2.mime || "",
              truncated: !!result2.truncated,
              note: result2.note || ""
            });
          } else if (hint === "empty") {
            setDetail({ status: "empty", entry: selected });
          } else {
            setDetail({
              status: "binary",
              entry: selected,
              mime: result2.mime || "",
              note: result2.note || "",
              bytes: result2.bytes.length,
              truncated: !!result2.truncated
            });
          }
        } catch (err) {
          if (!cancelled) {
            setDetail({
              status: "error",
              entry: selected,
              error: messageOf(err)
            });
          }
        }
      })();
      return () => {
        cancelled = true;
        if (objectUrl) {
          try {
            URL.revokeObjectURL(objectUrl);
          } catch (err) {
          }
        }
      };
    }, [detailOpen, selected, data]);
    react.useEffect(() => {
      const el = detailScrollRef.current;
      if (el && el.scrollTop) el.scrollTop = 0;
    }, [selected]);
    if (!data || listState.status === "error" || listState.status === "unsupported") {
      return h3(PreviewUnavailable);
    }
    if (listState.status === "loading") {
      return h3(
        "div",
        { className: "dshpx-root", "data-dshpx-body": "archive" },
        h3(StatePanel2, {
          tone: "loading",
          title: tr2(t, "archive.loading", "\u6B63\u5728\u8BFB\u53D6\u538B\u7F29\u5305\u2026"),
          detail: fileName + " \xB7 " + bytesText2(data.byteLength)
        })
      );
    }
    if (listState.status === "empty") {
      return h3(
        "div",
        { className: "dshpx-root", "data-dshpx-body": "archive" },
        h3(StatePanel2, { tone: "info", title: tr2(t, "archive.empty", "\u538B\u7F29\u5305\u662F\u7A7A\u7684"), detail: fileName })
      );
    }
    const result = listState.result || {};
    if (entries.length === 0) {
      return h3(
        "div",
        { className: "dshpx-root", "data-dshpx-body": "archive" },
        h3(StatePanel2, {
          tone: "info",
          title: tr2(t, "archive.empty", "\u538B\u7F29\u5305\u662F\u7A7A\u7684"),
          detail: [fileName, result.format ? tr2(t, "common.format", "\u683C\u5F0F") + ": " + String(result.format).toUpperCase() : ""].filter(Boolean).join("\n")
        })
      );
    }
    const notices = [];
    if (result.truncated) {
      notices.push(tr2(t, "archive.truncatedArchive", "\u5F52\u6863\u6761\u76EE\u8D85\u8FC7\u4E0A\u9650\uFF0C\u4EC5\u5217\u51FA\u524D {n} \u6761", { n: entries.length }));
    }
    if (entries.length > shownEntries.length) {
      notices.push(tr2(t, "archive.truncatedRows", "\u6761\u76EE\u8F83\u591A\uFF0C\u5217\u8868\u4EC5\u6E32\u67D3\u524D {n} \u6761", { n: shownEntries.length }));
    }
    if (result.hint) notices.push(result.hint);
    if (result.notes && result.notes.length) {
      for (let i = 0; i < result.notes.length && i < 4; i++) notices.push(result.notes[i]);
    }
    const toolbar = h3(
      "div",
      { className: "dshpx-toolbar" },
      h3(
        "div",
        { className: "dshpx-toolbar-group" },
        result.format ? h3(Badge2, { tone: "accent" }, String(result.format).toUpperCase()) : null,
        h3(Stat2, { label: tr2(t, "archive.entries", "\u6761\u76EE"), value: entries.length }),
        Number.isFinite(result.declaredTotalBytes) ? h3(Stat2, { label: tr2(t, "archive.unpacked", "\u89E3\u538B\u540E"), value: bytesText2(result.declaredTotalBytes) }) : null,
        h3(Stat2, { value: fileName, title: fileName })
      )
    );
    const list = h3(
      "div",
      { className: "dshpx-list dshpx-scroll", role: "tree", "aria-label": fileName },
      h3(
        "div",
        { className: "dshpx-list-head" },
        h3("span", { className: "dshpx-entry-chevron", "aria-hidden": "true" }),
        h3("span", { className: "dshpx-entry-name" }, tr2(t, "archive.name", "\u540D\u79F0")),
        h3("span", { className: "dshpx-entry-size" }, tr2(t, "common.size", "\u5927\u5C0F")),
        h3("span", { className: "dshpx-entry-time" }, tr2(t, "archive.mtime", "\u4FEE\u6539\u65F6\u95F4")),
        h3("span", { className: "dshpx-entry-method" }, tr2(t, "archive.method", "\u65B9\u6CD5"))
      ),
      rows.map((row) => h3(ArchiveEntryRow, {
        key: row.node.path || row.node.name + ":" + row.depth,
        node: row.node,
        depth: row.depth,
        open: expanded.has(row.node.path),
        active: !!selected && !!(row.node.entry && selected.path === row.node.entry.path),
        onActivate: activateNode
      }))
    );
    let detailHeader = null;
    let detailBody = null;
    if (!selected) {
      detailBody = h3(
        "div",
        { className: "dshpx-detail-body dshpx-scroll", ref: attachDetailScroll },
        h3(StatePanel2, {
          tone: "info",
          role: "inline",
          title: tr2(t, "archive.selectEntry", "\u9009\u62E9\u4E0A\u65B9\u6761\u76EE\u67E5\u770B\u5185\u5BB9"),
          detail: fileName
        })
      );
    } else {
      const entry = selected;
      detailHeader = h3(
        "div",
        { className: "dshpx-detail-head" },
        h3("span", { className: "dshpx-detail-path", title: entry.path }, entry.path),
        h3(Badge2, null, tr2(t, "common.size", "\u5927\u5C0F") + " " + bytesText2(entry.size)),
        entry.compressedSize != null ? h3("span", { className: "dshpx-kv" }, tr2(t, "archive.compressed", "\u538B\u7F29\u540E") + " " + bytesText2(entry.compressedSize)) : null,
        h3("span", { className: "dshpx-kv" }, tr2(t, "archive.mtime", "\u4FEE\u6539\u65F6\u95F4") + " " + formatMtime(entry.mtime)),
        entry.method ? h3(Badge2, null, String(entry.method)) : null,
        entry.encrypted ? h3(Badge2, { tone: "accent" }, tr2(t, "archive.encrypted", "\u5DF2\u52A0\u5BC6")) : null
      );
      if (detail.status === "loading" || detail.status === "idle") {
        detailBody = h3(StatePanel2, {
          tone: "loading",
          role: "inline",
          title: tr2(t, "archive.reading", "\u6B63\u5728\u8BFB\u53D6\u6761\u76EE\u2026"),
          detail: entry.path
        });
      } else if (detail.status === "error") {
        detailBody = h3(StatePanel2, {
          tone: "error",
          role: "inline",
          title: tr2(t, "archive.readFailed", "\u8BFB\u53D6\u6761\u76EE\u5931\u8D25"),
          detail: entry.path + "\n" + detail.error
        });
      } else if (detail.status === "empty") {
        detailBody = h3(StatePanel2, {
          tone: "info",
          role: "inline",
          title: tr2(t, "common.empty", "\uFF08\u7A7A\uFF09"),
          detail: entry.path
        });
      } else if (detail.status === "image") {
        detailBody = h3(
          "div",
          { className: "dshpx-image-wrap" },
          h3(
            "div",
            { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", maxWidth: "100%" } },
            h3("img", {
              className: "dshpx-image",
              src: detail.url,
              alt: entry.path,
              onError: () => setDetail({ status: "error", entry, error: tr2(t, "archive.readFailed", "\u8BFB\u53D6\u6761\u76EE\u5931\u8D25") })
            }),
            detail.truncated || detail.note ? h3(
              "div",
              { className: "dshpx-kv" },
              detail.note || tr2(t, "archive.imageTruncated", "\u56FE\u7247\u5185\u5BB9\u88AB\u622A\u65AD\uFF0C\u53EF\u80FD\u65E0\u6CD5\u5B8C\u6574\u663E\u793A")
            ) : null
          )
        );
      } else if (detail.status === "text") {
        detailBody = h3(
          "div",
          { className: "dshpx-code-wrap" },
          h3("pre", { className: "dshpx-gutter", "aria-hidden": "true" }, detail.gutter),
          h3("pre", { className: "dshpx-pre" }, detail.text)
        );
      } else if (detail.status === "binary") {
        detailBody = h3(StatePanel2, {
          tone: "info",
          role: "inline",
          title: tr2(t, "archive.binaryEntry", "\u4E8C\u8FDB\u5236\u6761\u76EE"),
          detail: [
            entry.path,
            tr2(t, "common.size", "\u5927\u5C0F") + ": " + bytesText2(detail.bytes || entry.size),
            detail.mime ? "MIME: " + detail.mime : "",
            detail.truncated ? tr2(t, "archive.imageTruncated", "\u5185\u5BB9\u88AB\u622A\u65AD") : "",
            detail.note || "",
            tr2(t, "archive.binaryHint", "\u8BE5\u6761\u76EE\u662F\u4E8C\u8FDB\u5236\u5185\u5BB9\uFF0C\u6682\u4E0D\u652F\u6301\u5185\u5D4C\u9884\u89C8\u3002")
          ].filter(Boolean).join("\n")
        });
      }
      if (detail.status === "text") {
        const textNotices = [];
        if (detail.truncated) {
          textNotices.push(tr2(t, "archive.textTruncated", "\u5185\u5BB9\u8FC7\u957F\uFF0C\u4EC5\u663E\u793A\u524D {bytes}", {
            bytes: bytesText2(TEXT_PREVIEW_BYTES)
          }));
        }
        if (detail.note) textNotices.push(detail.note);
        detailBody = h3(
          "div",
          { className: "dshpx-detail-body dshpx-scroll", ref: attachDetailScroll },
          textNotices.length ? h3(Notice2, { tone: "warning", items: textNotices }) : null,
          detailBody
        );
      } else {
        detailBody = h3("div", { className: "dshpx-detail-body dshpx-scroll", ref: attachDetailScroll }, detailBody);
      }
    }
    return h3(
      "div",
      { className: "dshpx-root", "data-dshpx-body": "archive" },
      toolbar,
      notices.length ? h3(Notice2, { tone: "warning", items: notices }) : null,
      h3(
        "div",
        { className: "dshpx-split", "data-dwe-archive-collapsed": !detailOpen || void 0 },
        list,
        h3(
          "div",
          { className: "dshpx-detail" },
          h3(
            "div",
            { className: "dwe-archive-detail-bar" },
            detailOpen && detailHeader,
            h3("button", {
              type: "button",
              className: "dwe-tool dwe-archive-toggle",
              "aria-label": detailOpen ? "\u5173\u95ED\u5185\u5BB9\u9884\u89C8" : "\u6253\u5F00\u5185\u5BB9\u9884\u89C8",
              title: detailOpen ? "\u5173\u95ED\u5185\u5BB9\u9884\u89C8" : "\u6253\u5F00\u5185\u5BB9\u9884\u89C8",
              "aria-expanded": detailOpen,
              "aria-controls": detailId,
              onClick: () => {
                if (detailOpen) setDetail({ status: "idle" });
                setDetailOpen(!detailOpen);
              }
            }, props.detailToggleIcon)
          ),
          h3("div", { id: detailId, className: "dwe-archive-detail-content", hidden: !detailOpen }, detailOpen && detailBody)
        )
      )
    );
  }
  function parseClockToMs(value) {
    if (typeof value !== "string") return null;
    const match = value.trim().match(/^(?:(\d+):)?(\d{1,3}):(\d{1,2})(?:[.,](\d{1,3}))?$/);
    if (!match) return null;
    const hours = match[1] !== void 0 ? parseInt(match[1], 10) : 0;
    const minutes = parseInt(match[2], 10);
    const seconds = parseInt(match[3], 10);
    if (!Number.isFinite(hours) || !Number.isFinite(minutes) || !Number.isFinite(seconds)) return null;
    let millis = 0;
    if (match[4] !== void 0) millis = Math.round(parseFloat("0." + match[4]) * 1e3);
    return ((hours * 60 + minutes) * 60 + seconds) * 1e3 + millis;
  }
  function cleanCueText(text) {
    return String(text == null ? "" : text).replace(/\r\n?/g, "\n").replace(/\{[^}]*\}/g, "").replace(/<[^>]+>/g, "").replace(/\\N/g, "\n").replace(/\\n/g, "\n").replace(/\\h/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, '"').replace(/&#39;/g, "'").trim();
  }
  function parseSrtVttCues(text) {
    const cues = [];
    const warnings = [];
    const blocks = String(text || "").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").split(/\n{2,}/);
    for (const block of blocks) {
      if (!block.trim()) continue;
      if (/^\s*WEBVTT/i.test(block)) continue;
      if (/^\s*(NOTE|STYLE|REGION)\b/i.test(block)) continue;
      const lines = block.split("\n");
      let timeIndex = -1;
      for (let i = 0; i < lines.length && i < 3; i++) {
        if (lines[i].indexOf("-->") >= 0) {
          timeIndex = i;
          break;
        }
      }
      if (timeIndex < 0) {
        warnings.push("block");
        continue;
      }
      const halves = lines[timeIndex].split("-->");
      const start2 = parseClockToMs((halves[0] || "").trim());
      const endToken = (halves[1] || "").trim().split(/\s+/)[0];
      const end = parseClockToMs(endToken);
      if (start2 === null || end === null) {
        warnings.push("time");
        continue;
      }
      const body = lines.slice(timeIndex + 1).join("\n");
      cues.push({ start: start2, end, text: cleanCueText(body), style: "" });
    }
    return { cues, warnings };
  }
  function splitLimited(value, count) {
    const parts = [];
    let rest = String(value == null ? "" : value);
    for (let i = 0; i < count - 1; i++) {
      const comma = rest.indexOf(",");
      if (comma < 0) {
        parts.push(rest);
        return parts;
      }
      parts.push(rest.slice(0, comma));
      rest = rest.slice(comma + 1);
    }
    parts.push(rest);
    return parts;
  }
  function parseAssCues(text) {
    const cues = [];
    const warnings = [];
    const lines = String(text || "").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").split("\n");
    let section = "";
    let formatFields = null;
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.charAt(0) === "[" && line.charAt(line.length - 1) === "]") {
        section = line.slice(1, -1).trim().toLowerCase();
        continue;
      }
      if (section !== "events") continue;
      if (/^format\s*:/i.test(line)) {
        formatFields = line.slice(line.indexOf(":") + 1).split(",").map((part) => part.trim().toLowerCase());
        continue;
      }
      if (!/^dialogue\s*:/i.test(line)) continue;
      const value = line.slice(line.indexOf(":") + 1).trim();
      const fields = formatFields || [
        "layer",
        "start",
        "end",
        "style",
        "name",
        "marginl",
        "marginr",
        "marginv",
        "effect",
        "text"
      ];
      const parts = splitLimited(value, fields.length);
      const readField = (name) => {
        const index = fields.indexOf(name);
        return index >= 0 && index < parts.length ? parts[index] : null;
      };
      const start2 = parseClockToMs(readField("start"));
      const end = parseClockToMs(readField("end"));
      if (start2 === null || end === null) {
        warnings.push("time");
        continue;
      }
      cues.push({
        start: start2,
        end,
        text: cleanCueText(readField("text") || ""),
        style: readField("style") || ""
      });
    }
    return { cues, warnings };
  }
  function detectSubtitleFormat(text, ext) {
    const head = String(text || "").slice(0, 8192);
    if (/^\s*WEBVTT/i.test(head)) return "vtt";
    if (/\[Script Info\]/i.test(head)) {
      if (/ScriptType\s*:\s*v4\.00\+/i.test(head)) return "ass";
      return ext === "ass" ? "ass" : "ssa";
    }
    if (/\[Events\]/i.test(head)) return "ass";
    const normalized = String(ext || "").toLowerCase();
    if (normalized === "ass" || normalized === "ssa") return normalized;
    if (/-->/.test(head)) return normalized === "vtt" ? "vtt" : "srt";
    return SUBTITLE_EXTENSIONS.indexOf(normalized) >= 0 ? normalized : "srt";
  }
  function parseSubtitleText(text, format) {
    if (format === "ass" || format === "ssa") return parseAssCues(text);
    return parseSrtVttCues(text);
  }
  function SubtitlePreviewBody(props) {
    usePreviewStyles();
    const t = props.t;
    const fileName = useFileName2(props);
    const data = bytesOf2(props.content);
    const [state, setState] = react.useState({ status: data ? "loading" : "empty" });
    const [viewMode, setViewMode] = react.useState("cues");
    const [, attachScroll] = useScrollport(props);
    react.useEffect(() => {
      if (!data) {
        setState({ status: "empty" });
        return void 0;
      }
      let cancelled = false;
      setState({ status: "loading" });
      (async () => {
        try {
          const limit = Math.min(MAX_SUBTITLE_BYTES, data.byteLength);
          const slice = data.subarray(0, limit);
          const decoded = decodeTextBytes2(slice, { maxBytes: MAX_SUBTITLE_BYTES });
          if (cancelled) return;
          const text = decoded && typeof decoded.text === "string" ? decoded.text : utf8OrLatin12(slice);
          const format = detectSubtitleFormat(text, extensionOf3(fileName));
          const parsed = parseSubtitleText(text, format);
          const allCues = parsed.cues || [];
          const totalCues = allCues.length;
          const cues = totalCues > MAX_SUBTITLE_CUES ? allCues.slice(0, MAX_SUBTITLE_CUES) : allCues;
          setState({
            status: "ready",
            format,
            encoding: decoded ? decoded.encoding : "unknown",
            text,
            cues,
            totalCues,
            truncated: data.byteLength > limit,
            warnings: parsed.warnings || []
          });
        } catch {
          if (!cancelled) setState({ status: "error" });
        }
      })();
      return () => {
        cancelled = true;
      };
    }, [data, fileName]);
    const duration = react.useMemo(() => {
      if (state.status !== "ready" || !state.cues || !state.cues.length) return null;
      let end = 0;
      for (const cue of state.cues) {
        if (cue.end > end) end = cue.end;
      }
      return end;
    }, [state]);
    const ready = state.status === "ready";
    const toolbar = h3(
      "div",
      { className: "dshpx-toolbar" },
      h3(
        "div",
        { className: "dshpx-toolbar-group" },
        ready ? h3(Badge2, { tone: "accent" }, String(state.format || "").toUpperCase()) : null,
        ready ? h3(Stat2, { label: tr2(t, "subtitle.cues", "\u5B57\u5E55\u6761\u6570"), value: state.totalCues }) : null,
        ready ? h3(Badge2, null, tr2(t, "subtitle.encoding", "\u7F16\u7801") + " " + state.encoding) : null,
        duration != null ? h3(Stat2, { label: tr2(t, "subtitle.duration", "\u603B\u65F6\u957F"), value: formatClock(duration, false) }) : null,
        h3(Stat2, { value: fileName, title: fileName })
      ),
      h3(
        "div",
        { className: "dshpx-toolbar-group dshpx-toolbar-right" },
        h3(ActionButton, {
          active: viewMode === "cues",
          disabled: !ready,
          onClick: () => setViewMode("cues")
        }, tr2(t, "subtitle.cueList", "\u5B57\u5E55\u5217\u8868")),
        h3(ActionButton, {
          active: viewMode === "raw",
          disabled: !ready,
          onClick: () => setViewMode("raw")
        }, tr2(t, "subtitle.raw", "\u539F\u59CB\u6587\u672C"))
      )
    );
    if (!data || state.status === "empty" || state.status === "error") return h3(PreviewUnavailable);
    if (state.status === "loading") {
      return h3(
        "div",
        { className: "dshpx-root", "data-dshpx-body": "subtitle" },
        toolbar,
        h3(StatePanel2, {
          tone: "loading",
          title: tr2(t, "subtitle.loading", "\u6B63\u5728\u89E3\u6790\u5B57\u5E55\u2026"),
          detail: fileName + " \xB7 " + bytesText2(data.byteLength)
        })
      );
    }
    const notices = [];
    if (state.truncated) {
      notices.push(tr2(t, "subtitle.truncated", "\u6587\u4EF6\u8F83\u5927\uFF0C\u4EC5\u89E3\u6790\u4E86\u524D {bytes}", { bytes: bytesText2(MAX_SUBTITLE_BYTES) }));
    }
    if (state.totalCues > state.cues.length) {
      notices.push(tr2(t, "subtitle.tooManyCues", "\u5B57\u5E55\u6761\u6570\u8FC7\u591A\uFF0C\u4EC5\u663E\u793A\u524D {n} \u6761", { n: state.cues.length }));
    }
    if (state.warnings && state.warnings.length) {
      notices.push(tr2(t, "subtitle.invalid", "\u89E3\u6790\u65F6\u6709 {n} \u4E2A\u5757\u65E0\u6CD5\u8BC6\u522B\uFF0C\u5DF2\u8DF3\u8FC7", { n: state.warnings.length }));
    }
    let body;
    if (viewMode === "raw") {
      body = h3("pre", { className: "dshpx-raw-pre dshpx-scroll", ref: attachScroll }, state.text || "");
    } else if (!state.cues.length) {
      body = h3(StatePanel2, {
        tone: "info",
        title: tr2(t, "subtitle.empty", "\u672A\u89E3\u6790\u5230\u5B57\u5E55\u6761\u76EE"),
        detail: tr2(t, "subtitle.emptyHint", "\u6587\u4EF6\u53EF\u80FD\u4E0D\u662F SRT / VTT / ASS / SSA \u5B57\u5E55\u3002") + "\n" + fileName
      });
    } else {
      body = h3(
        "div",
        { className: "dshpx-cues dshpx-scroll", ref: attachScroll, role: "list", "aria-label": fileName },
        state.cues.map((cue, index) => h3(
          "div",
          { key: index, className: "dshpx-cue", role: "listitem" },
          h3("span", { className: "dshpx-cue-index", "aria-hidden": "true" }, index + 1),
          h3("span", { className: "dshpx-cue-time" }, formatClock(cue.start) + " \u2192 " + formatClock(cue.end)),
          h3("span", { className: "dshpx-cue-body" }, cue.text || tr2(t, "subtitle.noCues", "\uFF08\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5B57\u5E55\uFF09"))
        ))
      );
    }
    return h3(
      "div",
      { className: "dshpx-root", "data-dshpx-body": "subtitle" },
      toolbar,
      notices.length ? h3(Notice2, { tone: "warning", items: notices }) : null,
      body
    );
  }
  var h3, Prim, PrimButton, PREVIEW_IDS, CSS_STYLE_ID, TEXT_PREVIEW_BYTES, MAX_TEXT_LINES, MAX_ARCHIVE_ROWS, MAX_SUBTITLE_CUES, MAX_SUBTITLE_BYTES, MODEL_SOFT_LIMIT, AUDIO_EXTENSIONS, VIDEO_EXTENSIONS, SUBTITLE_EXTENSIONS, EMPTY_ARRAY, VIDEO_MIME, previewLocales, previewDefinitions, previewCssBase, previewCss, fontInstanceSeq, previewBodies;
  var init_views = __esm({
    "src/vendor/ui/views.js"() {
      init_inject_globals();
      init_detect3d();
      init_renderer();
      init_preview_unavailable();
      init_file_icon();
      init_audio_types();
      init_extra_views();
      init_archive();
      h3 = react.createElement;
      Prim = typeof primitives2 !== "undefined" && primitives2 ? primitives2 : {};
      PrimButton = Prim.Button || null;
      PREVIEW_IDS = Object.freeze({
        model: "dsh-preview-extra/model",
        archive: "dsh-preview-extra/archive",
        media: "dsh-preview-extra/media",
        font: "dsh-preview-extra/font",
        subtitle: "dsh-preview-extra/subtitle",
        ...EXTRA_PREVIEW_IDS
      });
      CSS_STYLE_ID = "dshpx-preview-extra-styles";
      TEXT_PREVIEW_BYTES = 200 * 1024;
      MAX_TEXT_LINES = 8e3;
      MAX_ARCHIVE_ROWS = 2e3;
      MAX_SUBTITLE_CUES = 3e3;
      MAX_SUBTITLE_BYTES = 1024 * 1024;
      MODEL_SOFT_LIMIT = 64 * 1024 * 1024;
      AUDIO_EXTENSIONS = ["mp3", "wav", "ogg", "oga", "m4a", "aac", "flac", "opus"];
      VIDEO_EXTENSIONS = ["mp4", "webm", "m4v", "mov", "mkv"];
      SUBTITLE_EXTENSIONS = ["srt", "vtt", "ass", "ssa"];
      EMPTY_ARRAY = [];
      VIDEO_MIME = {
        mp4: "video/mp4",
        m4v: "video/mp4",
        webm: "video/webm",
        mov: "video/quicktime",
        mkv: "video/x-matroska"
      };
      previewLocales = {
        zh: {
          "common.loading": "\u52A0\u8F7D\u4E2D\u2026",
          "common.parsing": "\u89E3\u6790\u4E2D\u2026",
          "common.error": "\u9519\u8BEF",
          "common.warning": "\u8B66\u544A",
          "common.note": "\u63D0\u793A",
          "common.size": "\u5927\u5C0F",
          "common.format": "\u683C\u5F0F",
          "common.name": "\u540D\u79F0",
          "common.empty": "\uFF08\u7A7A\uFF09",
          "common.unknown": "\u672A\u77E5",
          "common.noData": "\u6CA1\u6709\u6536\u5230\u53EF\u9884\u89C8\u7684\u6587\u4EF6\u5B57\u8282\uFF08content \u4E0D\u662F bytes \u6A21\u5F0F\uFF09",
          "title.model": "3D \u6A21\u578B",
          "model.parsing": "\u6B63\u5728\u89E3\u6790 3D \u6A21\u578B\u2026",
          "model.failed": "\u65E0\u6CD5\u89E3\u6790 3D \u6A21\u578B",
          "model.noData": "\u6CA1\u6709\u6536\u5230\u6A21\u578B\u6587\u4EF6\u5185\u5BB9",
          "model.triangles": "\u4E09\u89D2\u5F62",
          "model.vertices": "\u9876\u70B9",
          "model.bounds": "\u5305\u56F4\u76D2\u5C3A\u5BF8",
          "model.wireframe": "\u7EBF\u6846",
          "model.reset": "\u91CD\u7F6E\u89C6\u89D2",
          "model.hint": "\u62D6\u62FD\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u53F3\u952E / Shift \u62D6\u62FD\u5E73\u79FB \xB7 \u53CC\u51FB\u91CD\u7F6E\u89C6\u89D2",
          "model.large": "\u6A21\u578B\u8F83\u5927\uFF08{n} \u4E2A\u4E09\u89D2\u5F62\uFF09\uFF0C\u6E32\u67D3\u53EF\u80FD\u8F83\u6162\uFF1B\u8D85\u8FC7\u4E0A\u9650\u65F6\u4F1A\u81EA\u52A8\u62BD\u6837\u964D\u7EA7",
          "model.warnings": "\u89E3\u6790\u8B66\u544A",
          "model.dimensions": "{x} \xD7 {y} \xD7 {z}",
          "model.meshes": "\u7F51\u683C",
          "model.materials": "\u6750\u8D28",
          "model.animations": "\u52A8\u753B",
          "title.archive": "\u538B\u7F29\u5305",
          "archive.loading": "\u6B63\u5728\u8BFB\u53D6\u538B\u7F29\u5305\u2026",
          "archive.failed": "\u65E0\u6CD5\u89E3\u6790\u538B\u7F29\u5305",
          "archive.unsupported": "\u6682\u4E0D\u652F\u6301\u8BE5\u538B\u7F29\u683C\u5F0F",
          "archive.entries": "\u6761\u76EE",
          "archive.totalEntries": "\u5171 {n} \u4E2A\u6761\u76EE",
          "archive.unpacked": "\u89E3\u538B\u540E\u5927\u5C0F",
          "archive.name": "\u540D\u79F0",
          "archive.mtime": "\u4FEE\u6539\u65F6\u95F4",
          "archive.method": "\u65B9\u6CD5",
          "archive.encrypted": "\u5DF2\u52A0\u5BC6\uFF0C\u65E0\u6CD5\u9884\u89C8",
          "archive.dir": "\u76EE\u5F55",
          "archive.empty": "\u538B\u7F29\u5305\u662F\u7A7A\u7684",
          "archive.selectEntry": "\u9009\u62E9\u4E0A\u65B9\u6761\u76EE\u67E5\u770B\u5185\u5BB9",
          "archive.reading": "\u6B63\u5728\u8BFB\u53D6\u6761\u76EE\u2026",
          "archive.readFailed": "\u8BFB\u53D6\u6761\u76EE\u5931\u8D25",
          "archive.textTruncated": "\u5185\u5BB9\u8FC7\u957F\uFF0C\u4EC5\u663E\u793A\u524D {bytes}",
          "archive.binaryEntry": "\u4E8C\u8FDB\u5236\u6761\u76EE",
          "archive.binaryHint": "\u8BE5\u6761\u76EE\u662F\u4E8C\u8FDB\u5236\u5185\u5BB9\uFF0C\u6682\u4E0D\u652F\u6301\u5185\u5D4C\u9884\u89C8\uFF1B\u53EF\u5728\u672C\u5730\u5E94\u7528\u4E2D\u6253\u5F00\u3002",
          "archive.image": "\u56FE\u7247",
          "archive.imageTruncated": "\u56FE\u7247\u5185\u5BB9\u88AB\u622A\u65AD\uFF0C\u53EF\u80FD\u65E0\u6CD5\u5B8C\u6574\u663E\u793A",
          "archive.encoding": "\u7F16\u7801",
          "archive.truncatedRows": "\u6761\u76EE\u8F83\u591A\uFF0C\u5217\u8868\u4EC5\u6E32\u67D3\u524D {n} \u6761",
          "archive.truncatedArchive": "\u5F52\u6863\u6761\u76EE\u8D85\u8FC7\u4E0A\u9650\uFF0C\u4EC5\u5217\u51FA\u524D {n} \u6761",
          "archive.notes": "\u8BF4\u660E",
          "archive.detail": "\u5185\u5BB9\u9884\u89C8",
          "archive.compressed": "\u538B\u7F29\u540E",
          "archive.file": "\u6587\u4EF6",
          "archive.mtimeUnknown": "\u2014",
          "title.media": "\u5A92\u4F53",
          "media.audio": "\u97F3\u9891",
          "media.video": "\u89C6\u9891",
          "media.unsupported": "\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u8BE5\u7F16\u7801",
          "media.unsupportedHint": "\u6D4F\u89C8\u5668\u65E0\u6CD5\u89E3\u7801\u6B64\u97F3\u9891 / \u89C6\u9891\u7F16\u7801\u3002\u53EF\u5C1D\u8BD5\u8F6C\u6362\u4E3A MP4(H.264) / WebM(VP9)\uFF0C\u6216\u4F7F\u7528\u672C\u5730\u5E94\u7528\u6253\u5F00\u3002",
          "media.error": "\u5A92\u4F53\u52A0\u8F7D\u5931\u8D25",
          "media.mime": "MIME",
          "media.noData": "\u6CA1\u6709\u6536\u5230\u5A92\u4F53\u6587\u4EF6\u5185\u5BB9",
          "media.hint": "\u64AD\u653E\u7531\u6D4F\u89C8\u5668\u539F\u751F\u89E3\u7801\u5668\u8D1F\u8D23\uFF1BMKV / MOV / FLAC \u7B49\u683C\u5F0F\u7684\u652F\u6301\u53D6\u51B3\u4E8E\u5177\u4F53\u6D4F\u89C8\u5668\u3002",
          "media.ready": "\u4F7F\u7528\u4E0B\u65B9\u63A7\u4EF6\u64AD\u653E",
          "title.font": "\u5B57\u4F53",
          "font.loading": "\u6B63\u5728\u52A0\u8F7D\u5B57\u4F53\u2026",
          "font.failed": "\u5B57\u4F53\u52A0\u8F7D\u5931\u8D25",
          "font.unsupported": "\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301 FontFace API",
          "font.hint": "\u5B57\u4F53\u6587\u4EF6\u53EF\u80FD\u5DF2\u635F\u574F\uFF0C\u6216\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u8BE5\u5B57\u4F53\u683C\u5F0F\u3002",
          "font.format": "\u683C\u5F0F",
          "font.size": "\u5927\u5C0F",
          "font.sample": "\u6837\u5F20",
          "font.latinPangram": "The quick brown fox jumps over the lazy dog. 0123456789",
          "font.cjkPangram": "\u5929\u5730\u7384\u9EC4\uFF0C\u5B87\u5B99\u6D2A\u8352\uFF1B\u65E5\u6708\u76C8\u6603\uFF0C\u8FB0\u5BBF\u5217\u5F20\u3002",
          "font.uppercase": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
          "font.lowercase": "abcdefghijklmnopqrstuvwxyz",
          "font.digits": "0123456789 !@#$%^&*()[]{}<>/\\|~",
          "font.ladder": "\u5B57\u53F7\u9636\u68AF",
          "font.fallbackNote": "\u5B57\u4F53\u7F3A\u5C11\u7684\u5B57\u7B26\u4F1A\u81EA\u52A8\u56DE\u9000\u5230\u7CFB\u7EDF\u5B57\u4F53\u663E\u793A\uFF1B\u4E2D\u6587\u5B57\u5F62\u53D6\u51B3\u4E8E\u5B57\u4F53\u672C\u8EAB\u662F\u5426\u5305\u542B CJK\u3002",
          "font.mismatch": "\u6269\u5C55\u540D\uFF08.{ext}\uFF09\u4E0E\u5B57\u4F53\u5185\u5BB9\uFF08{format}\uFF09\u4E0D\u4E00\u81F4",
          "font.px": "{n}px",
          "title.subtitle": "\u5B57\u5E55",
          "subtitle.loading": "\u6B63\u5728\u89E3\u6790\u5B57\u5E55\u2026",
          "subtitle.failed": "\u5B57\u5E55\u89E3\u6790\u5931\u8D25",
          "subtitle.noData": "\u6CA1\u6709\u6536\u5230\u5B57\u5E55\u6587\u4EF6\u5185\u5BB9",
          "subtitle.cues": "\u5B57\u5E55\u6761\u6570",
          "subtitle.encoding": "\u7F16\u7801",
          "subtitle.duration": "\u603B\u65F6\u957F",
          "subtitle.empty": "\u672A\u89E3\u6790\u5230\u5B57\u5E55\u6761\u76EE",
          "subtitle.emptyHint": "\u6587\u4EF6\u53EF\u80FD\u4E0D\u662F SRT / VTT / ASS / SSA \u5B57\u5E55\uFF0C\u6216\u683C\u5F0F\u4E0D\u5E38\u89C1\uFF1B\u53EF\u5207\u6362\u5230\u300C\u539F\u59CB\u6587\u672C\u300D\u67E5\u770B\u3002",
          "subtitle.raw": "\u539F\u59CB\u6587\u672C",
          "subtitle.cueList": "\u5B57\u5E55\u5217\u8868",
          "subtitle.tooManyCues": "\u5B57\u5E55\u6761\u6570\u8FC7\u591A\uFF0C\u4EC5\u663E\u793A\u524D {n} \u6761",
          "subtitle.truncated": "\u6587\u4EF6\u8F83\u5927\uFF0C\u4EC5\u89E3\u6790\u4E86\u524D {bytes}",
          "subtitle.invalid": "\u89E3\u6790\u65F6\u6709 {n} \u4E2A\u5757\u65E0\u6CD5\u8BC6\u522B\uFF0C\u5DF2\u8DF3\u8FC7",
          "subtitle.noCues": "\uFF08\u6CA1\u6709\u53EF\u663E\u793A\u7684\u5B57\u5E55\uFF09"
        },
        en: {
          "common.loading": "Loading\u2026",
          "common.parsing": "Parsing\u2026",
          "common.error": "Error",
          "common.warning": "Warning",
          "common.note": "Note",
          "common.size": "Size",
          "common.format": "Format",
          "common.name": "Name",
          "common.empty": "(empty)",
          "common.unknown": "unknown",
          "common.noData": "No file bytes received (content is not in bytes mode)",
          "title.model": "3D model",
          "model.parsing": "Parsing 3D model\u2026",
          "model.failed": "Could not parse the 3D model",
          "model.noData": "No model file content received",
          "model.triangles": "Triangles",
          "model.vertices": "Vertices",
          "model.bounds": "Bounds",
          "model.wireframe": "Wireframe",
          "model.reset": "Reset view",
          "model.hint": "Drag to rotate \xB7 Scroll to zoom \xB7 Right / Shift-drag to pan \xB7 Double-click to reset",
          "model.large": "Large model ({n} triangles); rendering may be slow and is downsampled above the limit",
          "model.warnings": "Parse warnings",
          "model.dimensions": "{x} \xD7 {y} \xD7 {z}",
          "model.meshes": "Meshes",
          "model.materials": "Materials",
          "model.animations": "Animations",
          "title.archive": "Archive",
          "archive.loading": "Reading archive\u2026",
          "archive.failed": "Could not parse the archive",
          "archive.unsupported": "This archive format is not supported yet",
          "archive.entries": "Entries",
          "archive.totalEntries": "{n} entries",
          "archive.unpacked": "Unpacked size",
          "archive.name": "Name",
          "archive.mtime": "Modified",
          "archive.method": "Method",
          "archive.encrypted": "Encrypted entries cannot be previewed",
          "archive.dir": "Folder",
          "archive.empty": "The archive is empty",
          "archive.selectEntry": "Select an entry above to preview it",
          "archive.reading": "Reading entry\u2026",
          "archive.readFailed": "Could not read the entry",
          "archive.textTruncated": "Content is too long; showing the first {bytes}",
          "archive.binaryEntry": "Binary entry",
          "archive.binaryHint": "This entry is binary content and cannot be previewed inline; open it in the native app instead.",
          "archive.image": "Image",
          "archive.imageTruncated": "The image data was truncated and may not render completely",
          "archive.encoding": "Encoding",
          "archive.truncatedRows": "Too many entries; only the first {n} rows are rendered",
          "archive.truncatedArchive": "The archive exceeds the entry limit; only the first {n} entries are listed",
          "archive.notes": "Notes",
          "archive.detail": "Entry preview",
          "archive.compressed": "Compressed",
          "archive.file": "File",
          "archive.mtimeUnknown": "\u2014",
          "title.media": "Media",
          "media.audio": "Audio",
          "media.video": "Video",
          "media.unsupported": "This codec is not supported by the browser",
          "media.unsupportedHint": "The browser cannot decode this audio/video codec. Try converting to MP4(H.264) / WebM(VP9) or open it in the native app.",
          "media.error": "Could not load the media",
          "media.mime": "MIME",
          "media.noData": "No media file content received",
          "media.hint": "Playback uses the browser\u2019s native decoders; MKV / MOV / FLAC support depends on the browser.",
          "media.ready": "Use the controls below to play",
          "title.font": "Font",
          "font.loading": "Loading font\u2026",
          "font.failed": "Could not load the font",
          "font.unsupported": "FontFace API is not available in this environment",
          "font.hint": "The font file may be corrupt, or the browser does not support this font format.",
          "font.format": "Format",
          "font.size": "Size",
          "font.sample": "Sample",
          "font.latinPangram": "The quick brown fox jumps over the lazy dog. 0123456789",
          "font.cjkPangram": "\u5929\u5730\u7384\u9EC4\uFF0C\u5B87\u5B99\u6D2A\u8352\uFF1B\u65E5\u6708\u76C8\u6603\uFF0C\u8FB0\u5BBF\u5217\u5F20\u3002",
          "font.uppercase": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
          "font.lowercase": "abcdefghijklmnopqrstuvwxyz",
          "font.digits": "0123456789 !@#$%^&*()[]{}<>/\\|~",
          "font.ladder": "Size ladder",
          "font.fallbackNote": "Missing glyphs fall back to system fonts; CJK rendering depends on whether the font contains CJK glyphs.",
          "font.mismatch": "Extension (.{ext}) does not match the font content ({format})",
          "font.px": "{n}px",
          "title.subtitle": "Subtitles",
          "subtitle.loading": "Parsing subtitles\u2026",
          "subtitle.failed": "Could not parse the subtitles",
          "subtitle.noData": "No subtitle file content received",
          "subtitle.cues": "Cues",
          "subtitle.encoding": "Encoding",
          "subtitle.duration": "Duration",
          "subtitle.empty": "No subtitle cues found",
          "subtitle.emptyHint": "The file may not be SRT/VTT/ASS/SSA, or uses an uncommon variant; switch to \u201CRaw text\u201D to inspect it.",
          "subtitle.raw": "Raw text",
          "subtitle.cueList": "Cue list",
          "subtitle.tooManyCues": "Too many cues; only the first {n} are rendered",
          "subtitle.truncated": "Large file; only the first {bytes} were parsed",
          "subtitle.invalid": "{n} blocks could not be parsed and were skipped",
          "subtitle.noCues": "(no cues to display)"
        }
      };
      Object.assign(previewLocales.zh, extraLocales.zh);
      Object.assign(previewLocales.en, extraLocales.en);
      previewDefinitions = [
        {
          id: PREVIEW_IDS.model,
          titleKey: "title.model",
          extensions: ["stl", "obj", "ply", "gltf", "glb"],
          // ASCII STL / glTF JSON 仍可能是文本；二进制网格按后缀抑制「纯文本」候选。
          binaryExtensions: ["stl", "ply", "glb"],
          loading: "bytes-complete",
          wrap: false
        },
        {
          id: PREVIEW_IDS.archive,
          titleKey: "title.archive",
          extensions: ["zip", "jar", "war", "apk", "tar", "gz", "tgz", "bz2", "xz", "zst", "7z", "rar"],
          binaryExtensions: ["zip", "jar", "war", "apk", "tar", "gz", "tgz", "bz2", "xz", "zst", "7z", "rar"],
          loading: "bytes-complete",
          wrap: false
        },
        {
          id: PREVIEW_IDS.media,
          titleKey: "title.media",
          extensions: ["mp3", "wav", "ogg", "oga", "m4a", "aac", "flac", "opus", "mp4", "webm", "m4v", "mov", "mkv"],
          binaryExtensions: ["mp3", "wav", "ogg", "oga", "m4a", "aac", "flac", "opus", "mp4", "webm", "m4v", "mov", "mkv"],
          loading: "bytes-complete",
          wrap: false
        },
        {
          id: PREVIEW_IDS.font,
          titleKey: "title.font",
          extensions: ["ttf", "otf", "woff", "woff2"],
          binaryExtensions: ["ttf", "otf", "woff", "woff2"],
          loading: "bytes-complete",
          wrap: false
        },
        {
          id: PREVIEW_IDS.subtitle,
          titleKey: "title.subtitle",
          extensions: ["srt", "vtt", "ass", "ssa"],
          // 字幕是纯文本，保留内置「纯文本」候选项。
          loading: "bytes-complete",
          wrap: false
        },
        ...extraDefinitions
      ];
      previewCssBase = `
.dshpx-root {
  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  color: inherit;
  font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", "Microsoft YaHei", "PingFang SC", sans-serif;
  font-size: 12px;
  line-height: 1.45;
  text-align: left;
  white-space: normal;
}
.dshpx-root *, .dshpx-root *::before, .dshpx-root *::after { box-sizing: border-box; }
.dshpx-scroll {
  overflow: auto;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, currentColor 22%, transparent) transparent;
}
.dshpx-scroll::-webkit-scrollbar { width: 10px; height: 10px; }
.dshpx-scroll::-webkit-scrollbar-track { background: transparent; }
.dshpx-scroll::-webkit-scrollbar-thumb {
  background: color-mix(in srgb, currentColor 18%, transparent);
  background-clip: padding-box;
  border: 2px solid transparent;
  border-radius: 999px;
}
.dshpx-scroll::-webkit-scrollbar-thumb:hover { background: color-mix(in srgb, currentColor 32%, transparent); background-clip: padding-box; }

.dshpx-toolbar {
  flex: 0 0 auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 10px;
  padding: 6px 10px;
  border-bottom: 1px solid color-mix(in srgb, currentColor 12%, transparent);
  background: color-mix(in srgb, currentColor 3%, transparent);
}
.dshpx-toolbar-group { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; min-width: 0; }
.dshpx-toolbar-right { margin-left: auto; justify-content: flex-end; }
.dshpx-stat {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  white-space: nowrap;
  color: color-mix(in srgb, currentColor 62%, transparent);
}
.dshpx-stat b { font-weight: 600; color: currentColor; font-variant-numeric: tabular-nums; }
.dshpx-badge {
  display: inline-flex;
  align-items: center;
  height: 17px;
  padding: 0 6px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, currentColor 18%, transparent);
  background: color-mix(in srgb, currentColor 5%, transparent);
  color: color-mix(in srgb, currentColor 78%, transparent);
  font-size: 10.5px;
  letter-spacing: 0.02em;
  white-space: nowrap;
}
.dshpx-badge[data-tone="accent"] {
  border-color: color-mix(in srgb, currentColor 32%, transparent);
  color: currentColor;
}
.dshpx-mono {
  font-family: ui-monospace, SFMono-Regular, "Cascadia Mono", Consolas, "Liberation Mono", monospace;
  font-variant-numeric: tabular-nums;
}
.dshpx-notice {
  flex: 0 0 auto;
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 5px 10px;
  border-bottom: 1px solid color-mix(in srgb, currentColor 10%, transparent);
  background: color-mix(in srgb, currentColor 4%, transparent);
  color: color-mix(in srgb, currentColor 74%, transparent);
  font-size: 11px;
  line-height: 1.5;
}
.dshpx-notice[data-tone="warning"] {
  color: color-mix(in srgb, #d97706 55%, currentColor);
  background: color-mix(in srgb, #d97706 9%, transparent);
  border-bottom-color: color-mix(in srgb, #d97706 22%, transparent);
}
.dshpx-notice[data-tone="error"] {
  color: color-mix(in srgb, #e5484d 62%, currentColor);
  background: color-mix(in srgb, #e5484d 9%, transparent);
  border-bottom-color: color-mix(in srgb, #e5484d 24%, transparent);
}
.dshpx-notice-icon {
  flex: 0 0 auto;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  border: 1px solid currentColor;
  font-size: 9px;
  font-weight: 700;
  opacity: 0.85;
}
.dshpx-notice-body { min-width: 0; }
.dshpx-notice-line + .dshpx-notice-line { margin-top: 2px; }

.dshpx-state {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 24px 18px;
  text-align: center;
  overflow: auto;
}
.dshpx-state[data-tone="inline"] { padding: 16px 12px; }
.dshpx-state-badge {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  font-weight: 700;
  border: 1px solid color-mix(in srgb, currentColor 20%, transparent);
  background: color-mix(in srgb, currentColor 6%, transparent);
  color: color-mix(in srgb, currentColor 75%, transparent);
}
.dshpx-state[data-tone="error"] .dshpx-state-badge {
  color: color-mix(in srgb, #e5484d 70%, currentColor);
  border-color: color-mix(in srgb, #e5484d 38%, transparent);
  background: color-mix(in srgb, #e5484d 10%, transparent);
}
.dshpx-state[data-tone="warning"] .dshpx-state-badge {
  color: color-mix(in srgb, #d97706 62%, currentColor);
  border-color: color-mix(in srgb, #d97706 36%, transparent);
  background: color-mix(in srgb, #d97706 10%, transparent);
}
.dshpx-state-title { font-size: 13px; font-weight: 600; max-width: 46em; color: currentColor; }
.dshpx-state-detail {
  max-width: 48em;
  font-size: 11.5px;
  line-height: 1.6;
  color: color-mix(in srgb, currentColor 62%, transparent);
  white-space: pre-wrap;
  word-break: break-word;
  user-select: text;
}
.dshpx-state-actions { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; margin-top: 2px; }
.dshpx-spinner {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid color-mix(in srgb, currentColor 16%, transparent);
  border-top-color: color-mix(in srgb, currentColor 62%, transparent);
  animation: dshpx-spin 0.9s linear infinite;
}
@keyframes dshpx-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .dshpx-spinner { animation-duration: 2.4s; }
}

.dshpx-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid color-mix(in srgb, currentColor 16%, transparent);
  background: color-mix(in srgb, currentColor 6%, transparent);
  color: inherit;
  font: inherit;
  font-size: 11.5px;
  cursor: pointer;
  white-space: nowrap;
}
.dshpx-btn:hover { background: color-mix(in srgb, currentColor 11%, transparent); }
.dshpx-btn[data-active="true"] {
  background: color-mix(in srgb, currentColor 16%, transparent);
  border-color: color-mix(in srgb, currentColor 30%, transparent);
}
.dshpx-btn:focus-visible { outline: 2px solid color-mix(in srgb, currentColor 42%, transparent); outline-offset: 1px; }
.dshpx-action[data-active="true"] {
  background: color-mix(in srgb, currentColor 15%, transparent) !important;
  border-color: color-mix(in srgb, currentColor 30%, transparent) !important;
}

.dshpx-stage {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
  background: color-mix(in srgb, currentColor 4%, transparent);
}
.dshpx-canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; }
.dshpx-stage-overlay { position: absolute; inset: 0; display: flex; flex-direction: column; min-height: 0; }
.dshpx-canvas-hint {
  position: absolute;
  left: 8px;
  bottom: 8px;
  right: 8px;
  pointer-events: none;
  padding: 3px 8px;
  border-radius: 6px;
  background: rgba(10, 14, 20, 0.55);
  color: #e8eef6;
  font-size: 10.5px;
  line-height: 1.5;
  opacity: 0.85;
  transition: opacity 0.2s ease;
}
.dshpx-stage:hover .dshpx-canvas-hint { opacity: 0.4; }

.dshpx-split { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; }
.dshpx-list {
  flex: 0 0 42%;
  min-height: 96px;
  border-bottom: 1px solid color-mix(in srgb, currentColor 12%, transparent);
}
.dshpx-list-head {
  position: sticky;
  top: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  font-size: 10.5px;
  color: color-mix(in srgb, currentColor 52%, transparent);
  background: color-mix(in srgb, currentColor 8%, transparent);
  backdrop-filter: blur(3px);
}
.dshpx-entry {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 23px;
  padding: 1px 10px 1px 4px;
  white-space: nowrap;
  font-size: 11.5px;
}
.dshpx-entry:hover { background: color-mix(in srgb, currentColor 6%, transparent); }
.dshpx-entry[data-active="true"] {
  background: color-mix(in srgb, currentColor 12%, transparent);
  box-shadow: inset 2px 0 0 color-mix(in srgb, currentColor 42%, transparent);
}
.dshpx-entry[data-dir="true"] { cursor: pointer; }
.dshpx-entry[data-file="true"] { cursor: pointer; }
.dshpx-entry:focus-visible { outline: 2px solid color-mix(in srgb, currentColor 38%, transparent); outline-offset: -2px; }
.dshpx-entry-chevron {
  flex: 0 0 12px;
  width: 12px;
  text-align: center;
  font-size: 9px;
  opacity: 0.6;
  transition: transform 0.12s ease;
}
.dshpx-entry[data-open="true"] .dshpx-entry-chevron { transform: rotate(90deg); }
.dshpx-entry-icon { flex: 0 0 auto; display: inline-flex; align-items: center; opacity: 0.8; }
.dshpx-entry-name { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.dshpx-entry[data-dir="true"] .dshpx-entry-name { font-weight: 600; }
.dshpx-entry-size, .dshpx-entry-time, .dshpx-entry-method {
  flex: 0 0 auto;
  color: color-mix(in srgb, currentColor 55%, transparent);
  font-size: 10.5px;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.dshpx-entry-size { width: 66px; }
.dshpx-entry-time { width: 112px; }
.dshpx-entry-method { width: 54px; opacity: 0.72; }
.dshpx-tree-indent { flex: 0 0 auto; }
@media (max-width: 720px) {
  .dshpx-entry-time { display: none; }
  .dshpx-list-head .dshpx-entry-time { display: none; }
}

.dshpx-detail { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; }
.dshpx-detail-head {
  flex: 0 0 auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 10px;
  padding: 4px 10px;
  border-bottom: 1px solid color-mix(in srgb, currentColor 10%, transparent);
  background: color-mix(in srgb, currentColor 3%, transparent);
  font-size: 11px;
}
.dshpx-detail-path {
  min-width: 0;
  flex: 1 1 160px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ui-monospace, SFMono-Regular, "Cascadia Mono", Consolas, monospace;
}
.dshpx-detail-body { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; overflow: auto; }
.dshpx-code-wrap { flex: 0 0 auto; min-height: 100%; display: flex; align-items: flex-start; }
.dshpx-gutter {
  position: sticky;
  left: 0;
  flex: 0 0 auto;
  margin: 0;
  padding: 6px 8px 10px 10px;
  border-right: 1px solid color-mix(in srgb, currentColor 10%, transparent);
  background: color-mix(in srgb, currentColor 4%, transparent);
  color: color-mix(in srgb, currentColor 42%, transparent);
  font-family: ui-monospace, SFMono-Regular, "Cascadia Mono", Consolas, monospace;
  font-size: 10.5px;
  line-height: 1.55;
  text-align: right;
  white-space: pre;
  user-select: none;
}
.dshpx-pre {
  margin: 0;
  padding: 6px 12px 10px 8px;
  flex: 1 1 auto;
  min-width: 0;
  color: inherit;
  font-family: ui-monospace, SFMono-Regular, "Cascadia Mono", Consolas, monospace;
  font-size: 11.5px;
  line-height: 1.55;
  white-space: pre;
  tab-size: 2;
  user-select: text;
}
.dshpx-image-wrap {
  flex: 0 0 auto;
  min-height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
}
.dshpx-image {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 4px;
  background: color-mix(in srgb, currentColor 4%, transparent);
}
.dshpx-kv { display: flex; flex-wrap: wrap; gap: 3px 10px; color: color-mix(in srgb, currentColor 62%, transparent); font-size: 11px; }

.dshpx-media-wrap {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
  padding: 10px;
  overflow: auto;
}
.dshpx-media-stage {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, currentColor 5%, transparent);
  border: 1px solid color-mix(in srgb, currentColor 10%, transparent);
  border-radius: 6px;
  overflow: hidden;
}
.dshpx-media {
  display: block;
  max-width: 100%;
  max-height: 100%;
  width: 100%;
  border: 0;
  background: #000;
}
.dshpx-media-audio { max-width: 560px; background: transparent; }

.dshpx-font-scroll { flex: 1 1 auto; min-height: 0; padding: 12px 16px 28px; }
.dshpx-font-hero {
  font-size: 30px;
  line-height: 1.3;
  word-break: break-word;
  margin-bottom: 10px;
  user-select: text;
}
.dshpx-font-section {
  margin-top: 14px;
  padding-top: 10px;
  border-top: 1px solid color-mix(in srgb, currentColor 10%, transparent);
}
.dshpx-font-section-title {
  font-size: 10.5px;
  color: color-mix(in srgb, currentColor 48%, transparent);
  margin-bottom: 6px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.dshpx-font-line { font-size: 16px; line-height: 1.6; word-break: break-word; user-select: text; }
.dshpx-font-ladder-row { display: flex; align-items: baseline; gap: 10px; margin-top: 2px; }
.dshpx-font-ladder-size {
  flex: 0 0 44px;
  text-align: right;
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 10px;
  color: color-mix(in srgb, currentColor 45%, transparent);
}
.dshpx-font-ladder-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.dshpx-cues { flex: 1 1 auto; min-height: 0; padding: 2px 0 12px; }
.dshpx-cue {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  padding: 4px 12px;
  border-bottom: 1px solid color-mix(in srgb, currentColor 6%, transparent);
}
.dshpx-cue:hover { background: color-mix(in srgb, currentColor 5%, transparent); }
.dshpx-cue-index {
  flex: 0 0 30px;
  text-align: right;
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 10px;
  line-height: 1.7;
  color: color-mix(in srgb, currentColor 38%, transparent);
}
.dshpx-cue-time {
  flex: 0 0 auto;
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 10.5px;
  line-height: 1.65;
  color: color-mix(in srgb, currentColor 50%, transparent);
  white-space: nowrap;
}
.dshpx-cue-body {
  flex: 1 1 auto;
  min-width: 0;
  white-space: pre-wrap;
  word-break: break-word;
  user-select: text;
}
.dshpx-raw-pre {
  flex: 1 1 auto;
  min-height: 0;
  margin: 0;
  padding: 8px 12px 16px;
  overflow: auto;
  font-family: ui-monospace, SFMono-Regular, "Cascadia Mono", Consolas, monospace;
  font-size: 11.5px;
  line-height: 1.55;
  white-space: pre;
  tab-size: 2;
  user-select: text;
}
`;
      previewCss = previewCssBase + extraCss;
      bindPreviewCss(previewCss);
      fontInstanceSeq = 0;
      previewBodies = {
        [PREVIEW_IDS.model]: ModelPreviewBody,
        [PREVIEW_IDS.archive]: ArchivePreviewBody,
        [PREVIEW_IDS.media]: MediaPreviewBody,
        [PREVIEW_IDS.font]: FontPreviewBody,
        [PREVIEW_IDS.subtitle]: SubtitlePreviewBody,
        ...extraBodies
      };
    }
  });

  // src/document-types.js
  var officeExtensions, officeAssetsPath, pdfAssetsPath, previewTicketLifetime;
  var init_document_types = __esm({
    "src/document-types.js"() {
      init_inject_globals();
      officeExtensions = /* @__PURE__ */ new Set(["doc", "docx", "xls", "xlsx", "ppt", "pptx"]);
      officeAssetsPath = "/api/agy.workspaceExplorer/office";
      pdfAssetsPath = "/api/agy.workspaceExplorer/pdf";
      previewTicketLifetime = 2 * 60 * 60 * 1e3;
    }
  });

  // src/ui/platform.js
  var platform, isMac, isLinux, supportedPlatform, fileManagerLabel;
  var init_platform = __esm({
    "src/ui/platform.js"() {
      init_inject_globals();
      platform = globalThis.navigator?.platform ?? "";
      isMac = platform.startsWith("Mac");
      isLinux = platform.startsWith("Linux");
      supportedPlatform = isMac || isLinux || platform.startsWith("Win");
      fileManagerLabel = isMac ? "\u8BBF\u8FBE" : isLinux ? "\u6587\u4EF6\u7BA1\u7406\u5668" : "\u8D44\u6E90\u7BA1\u7406\u5668";
    }
  });

  // src/ui/preview-surface.js
  var previewWillMoveEvent, previewMovedEvent;
  var init_preview_surface = __esm({
    "src/ui/preview-surface.js"() {
      init_inject_globals();
      init_navigation();
      init_workspace();
      init_audio_types();
      init_thumbnail_types();
      previewWillMoveEvent = "dwe-preview-will-move";
      previewMovedEvent = "dwe-preview-moved";
    }
  });

  // src/ui/preview-zoom.js
  function wheelZoom(event, height, zoom) {
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1;
    const delta = Math.max(-100, Math.min(100, event.deltaY * unit));
    return Math.max(0.25, Math.min(6, zoom * Math.exp(-delta * 2e-3)));
  }
  function installPointerPan(element, signal, canPan, moveBy) {
    let pointer;
    function start2(event) {
      if (event.button !== 0 || pointer || !canPan(event)) return;
      event.preventDefault();
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
      element.setPointerCapture(pointer.id);
      element.setAttribute("data-dwe-panning", "");
    }
    function move(event) {
      if (pointer?.id !== event.pointerId) return;
      moveBy(event.clientX - pointer.x, event.clientY - pointer.y);
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    }
    function end(event) {
      if (pointer?.id !== event.pointerId) return;
      pointer = void 0;
      element.removeAttribute("data-dwe-panning");
    }
    element.addEventListener("pointerdown", start2, { signal });
    element.addEventListener("pointermove", move, { signal });
    element.addEventListener("lostpointercapture", end, { signal });
  }
  function usePreviewZoom(viewport, renderAtZoom, position) {
    useLayoutEffect(() => {
      const element = viewport.current;
      const controller = new AbortController();
      const { signal } = controller;
      let zoom = position.zoom ?? 1;
      let settle;
      element.style.setProperty("--dwe-preview-zoom", zoom);
      element.toggleAttribute("data-dwe-pan-ready", zoom > 1);
      function wheel(event) {
        if (!(event.ctrlKey || isMac && event.metaKey) || !event.deltaY) return;
        event.preventDefault();
        event.stopPropagation();
        const next = wheelZoom(event, element.clientHeight, zoom);
        if (next === zoom) return;
        const surface = event.target instanceof Element && event.target.closest("[data-dwe-zoom-surface]");
        const before = surface ? surface.getBoundingClientRect() : element.getBoundingClientRect();
        const x = event.clientX - before.left;
        const y = event.clientY - before.top;
        const ratio = next / zoom;
        const { scrollLeft, scrollTop } = element;
        zoom = next;
        position.zoom = zoom;
        element.style.setProperty("--dwe-preview-zoom", zoom);
        element.toggleAttribute("data-dwe-pan-ready", zoom > 1);
        if (surface) {
          const after = surface.getBoundingClientRect();
          element.scrollLeft += after.left + x * ratio - event.clientX;
          element.scrollTop += after.top + y * ratio - event.clientY;
        } else {
          element.scrollLeft = (scrollLeft + x) * ratio - x;
          element.scrollTop = (scrollTop + y) * ratio - y;
        }
        if (renderAtZoom) {
          clearTimeout(settle);
          settle = setTimeout(() => renderAtZoom(zoom), 120);
        }
      }
      element.addEventListener("wheel", wheel, { passive: false, signal });
      installPointerPan(element, signal, (event) => zoom > 1 && event.pointerType === "mouse", (dx, dy) => {
        element.scrollLeft -= dx;
        element.scrollTop -= dy;
      });
      return () => {
        controller.abort();
        clearTimeout(settle);
      };
    }, [viewport, renderAtZoom, position]);
  }
  function topBar(viewport) {
    const header = viewport.closest(".dwe-preview-body")?.previousElementSibling;
    return header?.matches(".dwe-preview-bar") ? header : null;
  }
  function previewTopInset(viewport, top = viewport.getBoundingClientRect().top, header = topBar(viewport)) {
    return header ? Math.max(0, header.getBoundingClientRect().bottom - top) : 0;
  }
  function useMediaViewport(viewport) {
    useEffect(() => {
      const element = viewport.current;
      const controller = new AbortController();
      const { signal } = controller;
      let zoom = 1;
      let x = 0;
      let y = 0;
      const image = element.firstElementChild;
      let header = null;
      let moveFrame;
      let width = 0;
      let height = 0;
      let centerX = 0;
      let centerY = 0;
      let fitWidth = 0;
      let fitHeight = 0;
      let appliedX;
      let appliedY;
      let pointer;
      function setOffset() {
        const limitX = Math.max(width, fitWidth * zoom) / 2;
        const limitY = Math.max(height, fitHeight * zoom) / 2;
        x = Math.max(-limitX, Math.min(limitX, x));
        y = Math.max(-limitY, Math.min(limitY, y));
        if (appliedX !== x) {
          element.style.setProperty("--dwe-image-x", x + "px");
          appliedX = x;
        }
        if (appliedY !== y) {
          element.style.setProperty("--dwe-image-y", y + "px");
          appliedY = y;
        }
      }
      function measurePosition(view = element.getBoundingClientRect(), inset = previewTopInset(element, view.top)) {
        centerX = view.left + view.width / 2;
        centerY = view.top + (view.height + inset) / 2;
      }
      function measureGeometry() {
        const nextHeader = topBar(element);
        if (nextHeader !== header) {
          if (header) observer.unobserve(header);
          header = nextHeader;
          if (header) observer.observe(header);
        }
        const view = element.getBoundingClientRect();
        const inset = previewTopInset(element, view.top, header);
        if (!view.width || view.height <= inset) return;
        width = view.width;
        height = view.height - inset;
        measurePosition(view, inset);
        const ratio = image.naturalWidth / image.naturalHeight || 1;
        const smallWindow = element.closest("[data-dwe-file-preview-float]:not([data-dwe-float-maximized])");
        fitWidth = Math.min(smallWindow ? Infinity : image.naturalWidth, width, height * ratio);
        fitHeight = fitWidth / ratio;
        image.style.setProperty("--dwe-fit-width", fitWidth + "px");
        setOffset();
      }
      function wheel(event) {
        if (!event.deltaY) return;
        event.preventDefault();
        event.stopPropagation();
        const next = wheelZoom(event, height, zoom);
        if (next === zoom) return;
        const ratio = next / zoom;
        x += (event.clientX - centerX - x) * (1 - ratio);
        y += (event.clientY - centerY - y) * (1 - ratio);
        zoom = next;
        element.style.setProperty("--dwe-preview-zoom", zoom);
        setOffset();
      }
      function start2(event) {
        if (event.button !== 0 || pointer || event.target.closest("button, input")) return;
        pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
      }
      function move(event) {
        if (pointer?.id !== event.pointerId) return;
        if (!(event.buttons & 1)) {
          end();
          return;
        }
        const dx = event.clientX - pointer.x;
        const dy = event.clientY - pointer.y;
        if (!pointer.dragging) {
          if (Math.hypot(dx, dy) < 6) return;
          pointer.dragging = true;
          element.setAttribute("data-dwe-panning", "");
          element.setPointerCapture(pointer.id);
        }
        if (event.cancelable) event.preventDefault();
        x += dx;
        y += dy;
        setOffset();
        pointer.x = event.clientX;
        pointer.y = event.clientY;
      }
      function end(event) {
        if (event?.pointerId !== void 0 && pointer?.id !== event.pointerId) return;
        const id = pointer?.id;
        pointer = void 0;
        element.removeAttribute("data-dwe-panning");
        if (id !== void 0 && element.hasPointerCapture(id)) element.releasePointerCapture(id);
      }
      element.addEventListener("wheel", wheel, { passive: false, signal });
      element.addEventListener("pointerenter", () => measurePosition(), { signal });
      element.addEventListener("pointerdown", start2, { signal });
      element.addEventListener("lostpointercapture", end, { signal });
      window.addEventListener("pointermove", move, { signal });
      window.addEventListener("pointerup", end, { signal });
      window.addEventListener("pointercancel", end, { signal });
      window.addEventListener("blur", end, { signal });
      document.addEventListener("scroll", (event) => {
        if (event.target === document || event.target.contains?.(element)) measurePosition();
      }, { capture: true, passive: true, signal });
      const observer = new ResizeObserver(measureGeometry);
      observer.observe(element);
      document.addEventListener(previewMovedEvent, (event) => {
        if (moveFrame !== void 0 || !event.target.contains?.(element)) return;
        moveFrame = requestAnimationFrame(() => {
          moveFrame = void 0;
          measureGeometry();
        });
      }, { signal });
      image.addEventListener("load", measureGeometry, { signal });
      measureGeometry();
      return () => {
        end();
        controller.abort();
        cancelAnimationFrame(moveFrame);
        observer.disconnect();
        element.style.removeProperty("--dwe-preview-zoom");
        element.style.removeProperty("--dwe-image-x");
        element.style.removeProperty("--dwe-image-y");
      };
    }, [viewport]);
  }
  var useEffect, useLayoutEffect;
  var init_preview_zoom = __esm({
    "src/ui/preview-zoom.js"() {
      init_inject_globals();
      init_platform();
      init_preview_surface();
      ({ useEffect, useLayoutEffect } = react);
    }
  });

  // src/ui/pdf-preview.js
  function asset(file) {
    return resolveSidecarUrl(pdfAssetsPath + "?file=" + file);
  }
  async function scriptBlob(file) {
    const response = await fetch(asset(file));
    if (!response.ok) throw new Error("PDF runtime request failed (" + response.status + ")");
    return new Blob([await response.arrayBuffer()], { type: "text/javascript" });
  }
  function loadRuntime() {
    runtime ??= (async () => {
      const [main, worker] = await Promise.all([
        scriptBlob("build/pdf.min.mjs"),
        scriptBlob("build/pdf.worker.min.mjs")
      ]);
      const url = URL.createObjectURL(main);
      try {
        const { getDocument, GlobalWorkerOptions, PDFDataRangeTransport } = await import(url);
        GlobalWorkerOptions.workerSrc = URL.createObjectURL(worker);
        return { getDocument, PDFDataRangeTransport };
      } finally {
        URL.revokeObjectURL(url);
      }
    })().catch((error) => {
      runtime = void 0;
      throw error;
    });
    return runtime;
  }
  function rememberPosition(viewport, position) {
    const pages = viewport.children;
    if (!pages[0]?.dataset.pdfPage) return;
    const top = viewport.scrollTop + previewTopInset(viewport);
    let first = 0;
    let last = pages.length - (viewport.lastElementChild.dataset.pdfPage ? 1 : 2);
    while (first < last) {
      const mid = Math.ceil((first + last) / 2);
      if (pages[mid].offsetTop <= top) first = mid;
      else last = mid - 1;
    }
    const page = pages[first];
    if (!page.offsetHeight) return;
    position.page = Number(page.dataset.pdfPage);
    position.offset = (top - page.offsetTop) / page.offsetHeight;
    position.atTop = viewport.scrollTop === 0;
    position.horizontal = viewport.scrollLeft / Math.max(1, viewport.scrollWidth - viewport.clientWidth);
  }
  function restorePosition(viewport, position) {
    if (!position.page) return true;
    const page = viewport.querySelector('[data-pdf-page="' + position.page + '"]');
    if (!page?.offsetHeight) return false;
    viewport.scrollTop = position.atTop ? 0 : page.offsetTop + page.offsetHeight * position.offset - previewTopInset(viewport);
    viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) * position.horizontal;
    return true;
  }
  function PdfPages({ pdf, initialSize, position, onReady }) {
    const scroll = useRef(null);
    const committedWidth = useRef(0);
    const restoring = useRef(true);
    const [width, setWidth] = useState(0);
    const [visible, setVisible] = useState(() => /* @__PURE__ */ new Set());
    const page = Math.min(position.page ?? 1, pdf.numPages);
    const [count, setCount] = useState(() => Math.min(pdf.numPages, page + pageBatch - 1));
    const [renderZoom, setRenderZoom] = useState(() => position.zoom ?? 1);
    usePreviewZoom(scroll, setRenderZoom, position);
    const measured = width > 0;
    useLayoutEffect2(() => {
      const viewport = scroll.current;
      committedWidth.current = width;
      if (restoring.current && width > 0 && viewport.clientWidth > 16) {
        restoring.current = !restorePosition(viewport, position);
      }
    }, [width, count, position]);
    useLayoutEffect2(() => {
      const viewport = scroll.current;
      const controller = new AbortController();
      const { signal } = controller;
      let requestedWidth = 0;
      function capture() {
        if (!restoring.current && committedWidth.current > 0 && viewport.clientHeight && viewport.clientWidth - 16 === committedWidth.current) rememberPosition(viewport, position);
      }
      function measure() {
        const next = viewport.clientWidth - 16;
        if (next <= 0 || !viewport.clientHeight) {
          restoring.current = true;
        } else if (next !== requestedWidth) {
          requestedWidth = next;
          restoring.current = true;
          setWidth(next);
        } else if (restoring.current && committedWidth.current === next) {
          restoring.current = !restorePosition(viewport, position);
        }
      }
      viewport.addEventListener("scroll", capture, { passive: true, signal });
      document.addEventListener(previewWillMoveEvent, (event) => {
        if (event.target.contains?.(viewport)) capture();
      }, { signal });
      document.addEventListener(previewMovedEvent, (event) => {
        if (!event.target.contains?.(viewport)) return;
        restoring.current = true;
        measure();
      }, { signal });
      const observer = new ResizeObserver(measure);
      observer.observe(viewport);
      measure();
      return () => {
        capture();
        controller.abort();
        observer.disconnect();
      };
    }, [position]);
    useEffect2(() => {
      if (!measured) return;
      const viewport = scroll.current;
      const observer = new IntersectionObserver((entries) => {
        if (!viewport.clientWidth || !viewport.clientHeight) return;
        setVisible((current) => {
          const next = new Set(current);
          for (const entry of entries) {
            const number = Number(entry.target.dataset.pdfPage);
            if (!number) continue;
            if (entry.isIntersecting) next.add(number);
            else next.delete(number);
          }
          return next;
        });
        if (entries.some((entry) => !entry.target.dataset.pdfPage && entry.isIntersecting)) {
          setCount((current) => Math.min(pdf.numPages, current + pageBatch));
        }
      }, { root: viewport, rootMargin: "180px 0px" });
      for (const node of viewport.children) observer.observe(node);
      return () => observer.disconnect();
    }, [count, measured, pdf]);
    return h4(
      "div",
      { className: "dwe-pdf-scroll", ref: scroll, tabIndex: 0, "aria-label": "\u6587\u6863\u9884\u89C8\uFF0C\u5171 " + pdf.numPages + " \u9875" },
      measured && Array.from({ length: count }, (_, index) => h4(PdfPage, {
        key: index + 1,
        pdf,
        number: index + 1,
        initialSize,
        width,
        renderZoom,
        position,
        onReady,
        visible: visible.has(index + 1)
      })),
      measured && count < pdf.numPages && h4("div", { key: "more", className: "dwe-pdf-more", "aria-hidden": true })
    );
  }
  function PdfPreview({ source, standalone, position, beforePresent, onReady }) {
    const localPosition = useRef({});
    const reading = position ?? localPosition.current;
    const [document2, setDocument] = useState(null);
    const [failed, setFailed] = useState(false);
    useEffect2(() => {
      const controller = new AbortController();
      const { signal } = controller;
      let task;
      async function load() {
        try {
          const { getDocument, PDFDataRangeTransport } = await loadRuntime();
          if (signal.aborted) return;
          if (!Number.isSafeInteger(source.size) || source.size <= 0) throw new Error("\u6587\u6863\u4E3A\u7A7A");
          const range = new PDFDataRangeTransport(source.size, null);
          range.abort = () => controller.abort();
          range.requestDataRange = (begin, end) => {
            void (async () => {
              const span = begin + "-" + (end - 1);
              const expected = "bytes " + span + "/" + source.size;
              const response = await fetch(source.url, { signal, headers: { Range: "bytes=" + span } });
              if (response.status !== 206 || response.headers.get("content-range") !== expected) {
                await response.body?.cancel();
                throw new Error("\u65E0\u6CD5\u8BFB\u53D6\u6587\u6863\u5206\u6BB5");
              }
              const chunk = new Uint8Array(await response.arrayBuffer());
              if (chunk.length !== end - begin) throw new Error("\u6587\u6863\u5206\u6BB5\u4E0D\u5B8C\u6574");
              if (!signal.aborted) range.onDataRange(begin, chunk);
            })().catch(() => {
              if (signal.aborted) return;
              setFailed(true);
              controller.abort();
              void task?.destroy().catch(() => {
              });
            });
          };
          task = getDocument({
            range,
            disableStream: true,
            disableAutoFetch: true,
            cMapPacked: true,
            useWorkerFetch: false,
            cMapUrl: asset("cmaps/"),
            standardFontDataUrl: asset("standard_fonts/"),
            wasmUrl: asset("wasm/"),
            enableXfa: false,
            isEvalSupported: false
          });
          const pdf = await task.promise;
          if (signal.aborted) return;
          const first = await pdf.getPage(1);
          await beforePresent?.();
          if (!signal.aborted) {
            if (reading.page > pdf.numPages) {
              reading.page = pdf.numPages;
              reading.offset = 0;
            }
            setDocument({ pdf, initialSize: first.getViewport({ scale: 1 }) });
          }
        } catch {
          if (!signal.aborted) setFailed(true);
        }
      }
      void load();
      return () => {
        controller.abort();
        void task?.destroy().catch(() => {
        });
      };
    }, [source, reading, beforePresent]);
    useEffect2(() => {
      if (failed) onReady?.();
    }, [failed, onReady]);
    if (failed) return h4(PreviewUnavailable, { standalone });
    return document2 ? h4(PdfPages, { ...document2, position: reading, onReady }) : h4("p", { className: "dwe-preview-hint", role: "status" }, "\u6B63\u5728\u52A0\u8F7D\u6587\u6863\u9875\u9762\u2026");
  }
  var h4, useEffect2, useLayoutEffect2, useRef, useState, runtime, pageBatch, PdfPage;
  var init_pdf_preview = __esm({
    "src/ui/pdf-preview.js"() {
      init_inject_globals();
      init_document_types();
      init_workspace();
      init_preview_unavailable();
      init_preview_zoom();
      init_preview_surface();
      ({ createElement: h4, useEffect: useEffect2, useLayoutEffect: useLayoutEffect2, useRef, useState } = react);
      pageBatch = 24;
      PdfPage = react.memo(function PdfPage2({ pdf, number, initialSize, width, visible, renderZoom, position, onReady }) {
        const [size, setSize] = useState(() => position.sizes?.get(number) ?? initialSize);
        const [failed, setFailed] = useState(false);
        const bitmapHost = useRef(null);
        useEffect2(() => {
          if (!visible) return;
          const host = bitmapHost.current;
          let canceled = false;
          let page;
          let task;
          async function render() {
            try {
              page = await pdf.getPage(number);
              if (canceled) return;
              const natural = page.getViewport({ scale: 1 });
              const bounds = { width: natural.width, height: natural.height };
              (position.sizes ??= /* @__PURE__ */ new Map()).set(number, bounds);
              setSize(bounds);
              const pageViewport = page.getViewport({ scale: Math.min(width / natural.width, 2) * renderZoom });
              const pixels = Math.min(window.devicePixelRatio || 1, 4096 / Math.max(pageViewport.width, pageViewport.height));
              const bitmap = host.ownerDocument.createElement("canvas");
              bitmap.width = Math.max(1, Math.floor(pageViewport.width * pixels));
              bitmap.height = Math.max(1, Math.floor(pageViewport.height * pixels));
              task = page.render({
                canvas: bitmap,
                viewport: pageViewport,
                transform: [pixels, 0, 0, pixels, 0, 0]
              });
              await task.promise;
              if (canceled) return;
              host.replaceChildren(bitmap);
              setFailed(false);
              onReady?.();
            } catch {
              if (!canceled && !host.firstChild) {
                setFailed(true);
                onReady?.();
              }
            }
          }
          void render();
          return () => {
            canceled = true;
            task?.cancel();
            page?.cleanup();
          };
        }, [pdf, number, visible, width, renderZoom, position, onReady]);
        const displayWidth = Math.min(width, size.width * 2);
        return h4(
          "div",
          {
            className: "dwe-pdf-page",
            "data-pdf-page": number,
            "data-dwe-zoom-surface": "",
            style: { "--dwe-fit-width": displayWidth + "px", "--dwe-fit-height": displayWidth * size.height / size.width + "px" }
          },
          visible && h4("div", { ref: bitmapHost, className: "dwe-pdf-bitmap", role: "img", "aria-label": "\u6587\u6863\u7B2C " + number + " \u9875", hidden: failed }),
          failed && h4("p", { className: "dwe-preview-hint" }, "\u7B2C " + number + " \u9875\u65E0\u6CD5\u663E\u793A")
        );
      });
    }
  });

  // src/ui/quote-message.js
  function quoteExcerpt(text) {
    let label = "";
    let count = 0;
    for (const { segment } of characters.segment(text.trim().replace(/\s+/gu, " "))) {
      if (count++ === 5) return { label: label + "\u2026", truncated: true };
      label += segment;
    }
    return { label, truncated: false };
  }
  function quoteMessage(file, location2, text) {
    const body = `\u6587\u4EF6\uFF1A${file.absolute}
\u4F4D\u7F6E\uFF1A${location2}
\u539F\u6587\uFF1A
${text}
${footer}`.replace(/\r\n?/gu, "\n");
    const length = body.length + 2 * body.split("\n").length;
    return `${marker} (${length})
${body}`;
  }
  var characters, marker, footer, h5;
  var init_quote_message = __esm({
    "src/ui/quote-message.js"() {
      init_inject_globals();
      init_navigation();
      characters = new Intl.Segmenter(void 0, { granularity: "grapheme" });
      marker = "Explorer \u5F15\u7528";
      footer = "Explorer \u5F15\u7528\u7ED3\u675F";
      h5 = react.createElement;
    }
  });

  // src/ui/preview-quote.js
  function insertPreviewQuote(input, file, { text, location: location2 }) {
    const { label, truncated } = quoteExcerpt(text);
    if (!label || !input?.insertQuote?.(quoteMessage(file, location2, text), {
      // DSH displays detail in the popover and also renders body inline.
      label,
      title: file.name,
      detail: truncated ? `${location2}
\u539F\u6587\uFF1A${text}` : location2,
      body: ""
    })) return false;
    input.persistDraft?.();
    input.focus?.();
    return true;
  }
  function selectionElement(node) {
    return node?.nodeType === 1 ? node : node?.parentElement;
  }
  function selectionOffset(element, node, offset) {
    const prefix2 = element.ownerDocument.createRange();
    prefix2.selectNodeContents(element);
    prefix2.setEnd(node, offset);
    return prefix2.toString().length;
  }
  function usePreviewQuote(surface, onQuote, readSelection, frame, source) {
    const [quote, setQuote] = useState2(null);
    const [error, setError] = useState2(false);
    const popup = useRef2(null);
    const latest = useRef2(readSelection);
    latest.current = readSelection;
    const enabled = Boolean(onQuote);
    useEffect3(() => {
      if (!enabled || !surface.current) return;
      const host = surface.current;
      const iframe = frame?.current;
      const lifetime = new AbortController();
      let selectionEvents;
      let timer;
      const hide = () => {
        clearTimeout(timer);
        setQuote(null);
        setError(false);
      };
      const outside = (event) => {
        if (!event.target.closest?.(".dwe-selection-quote")) hide();
      };
      function bind() {
        selectionEvents?.abort();
        let scope;
        try {
          scope = iframe ? iframe.contentDocument : host;
        } catch {
          return;
        }
        if (!scope) return;
        selectionEvents = new AbortController();
        const options = { capture: true, signal: selectionEvents.signal };
        if (iframe) scope.addEventListener("pointerdown", outside, options);
        scope.addEventListener("scroll", hide, options);
        function collect2(event) {
          if (event.type === "pointerup" && (event.button !== 0 || event.target.closest?.(".dwe-selection-quote"))) return;
          if (event.type === "keyup" && event.key === "Escape") {
            hide();
            return;
          }
          if (event.type === "keyup" && !/^(?:Arrow\w+|Home|End|PageUp|PageDown|Shift|a)$/i.test(event.key)) return;
          clearTimeout(timer);
          timer = setTimeout(() => {
            let doc = host.ownerDocument;
            if (iframe) {
              try {
                doc = iframe.contentDocument ?? doc;
              } catch {
                return;
              }
            }
            const selection = doc.getSelection();
            const picked = latest.current(selection, event);
            if (!picked?.rect || !picked.text.trim()) {
              hide();
              return;
            }
            const bounds = host.getBoundingClientRect();
            const parent = iframe?.getBoundingClientRect();
            const rect = picked.rect;
            const inset = previewTopInset(host, bounds.top);
            const left = rect.left + rect.width / 2 + (parent?.left ?? 0) - bounds.left;
            const top = rect.top + (parent?.top ?? 0) - bounds.top;
            const bottom = top + rect.height;
            if (bottom < inset || top > bounds.height) {
              hide();
              return;
            }
            setError(false);
            setQuote({
              text: picked.text,
              location: picked.location,
              center: left,
              top,
              bottom,
              inset
            });
          }, 0);
        }
        scope.addEventListener("pointerup", collect2, options);
        scope.addEventListener("keyup", collect2, options);
      }
      bind();
      iframe?.addEventListener("load", bind, { signal: lifetime.signal });
      host.ownerDocument.addEventListener("pointerdown", outside, { capture: true, signal: lifetime.signal });
      return () => {
        lifetime.abort();
        selectionEvents?.abort();
        hide();
      };
    }, [surface, frame, source, enabled]);
    useLayoutEffect3(() => {
      if (!popup.current || !surface.current || !quote) return;
      const button = popup.current;
      const { clientWidth, clientHeight } = surface.current;
      const { offsetWidth, offsetHeight } = button;
      const above = quote.top - offsetHeight - 5;
      const top = above >= quote.inset ? above : quote.bottom + 5;
      button.style.left = Math.max(6, Math.min(quote.center - offsetWidth / 2, clientWidth - offsetWidth - 6)) + "px";
      button.style.top = Math.max(quote.inset, Math.min(top, clientHeight - offsetHeight)) + "px";
    }, [surface, quote, error, enabled]);
    return enabled && quote && h6("button", {
      ref: popup,
      className: "dwe-selection-quote",
      type: "button",
      onPointerDown: (event) => event.preventDefault(),
      onClick: () => {
        if (onQuote(quote)) setQuote(null);
        else setError(true);
      }
    }, error ? "\u6682\u65E0\u6CD5\u5F15\u7528" : "\u5F15\u7528\u5230\u5BF9\u8BDD");
  }
  var h6, useEffect3, useLayoutEffect3, useRef2, useState2;
  var init_preview_quote = __esm({
    "src/ui/preview-quote.js"() {
      init_inject_globals();
      init_preview_zoom();
      init_quote_message();
      ({ createElement: h6, useEffect: useEffect3, useLayoutEffect: useLayoutEffect3, useRef: useRef2, useState: useState2 } = react);
    }
  });

  // src/ui/office-preview.js
  function wordTablePoint(element) {
    const cell = element.closest("td, th");
    const table = cell?.closest("table.de-tbl");
    if (!table) return;
    const numbered = table.closest("[data-dwe-word-table]");
    const outer = numbered?.querySelector("table.de-tbl");
    const number = numbered?.dataset.dweWordTable;
    const parts = [number ? `\u6B63\u6587\u7B2C ${number} \u4E2A\u8868\u683C` : "\u8868\u683C"];
    const nested = [];
    for (let current = cell; current; ) {
      const grid = current.closest("table.de-tbl");
      const parentCell = grid.parentElement.closest("td, th");
      nested.unshift(`\u7B2C ${current.parentElement.rowIndex + 1} \u884C\u7B2C ${current.cellIndex + 1} \u4E2A\u5355\u5143\u683C`);
      if (grid === outer || !parentCell) break;
      const children2 = [...parentCell.querySelectorAll("table.de-tbl")].filter((item) => item.parentElement.closest("td, th") === parentCell);
      nested.unshift(`\u7B2C ${children2.indexOf(grid) + 1} \u4E2A\u5185\u5D4C\u8868\u683C`);
      current = parentCell;
    }
    const paragraph = element.closest(".de-p");
    const paragraphs = [...cell.querySelectorAll(".de-p")].filter((item) => item.closest("td, th") === cell);
    const index = paragraphs.indexOf(paragraph);
    parts.push(...nested);
    if (index >= 0) parts.push(`\u5355\u5143\u683C\u5185\u7B2C ${index + 1} \u6BB5`);
    return { position: parts.join(" \xB7 "), container: index >= 0 ? paragraph : cell };
  }
  function officePoint(node, offset, end = false) {
    const element = selectionElement(node);
    const page = element?.closest("[data-page], [data-slide]");
    if (!page) return;
    const section = element.closest("[data-pa], [data-sid], [data-top]");
    const { page: pageNumber, slide } = page.dataset;
    const position = pageNumber ? `\u9884\u89C8\u7B2C ${pageNumber} \u9875` : `\u7B2C ${slide} \u5F20\u5E7B\u706F\u7247`;
    const table = pageNumber && wordTablePoint(element);
    if (table) {
      const character2 = Math.max(1, selectionOffset(table.container, node, offset) + Number(!end));
      return `${position} \xB7 ${table.position} \xB7 \u7B2C ${character2} \u5B57\u7B26`;
    }
    if (!section || !page.contains(section)) return position;
    const { pa, sid, top } = section.dataset;
    const id = pageNumber ? pa : sid ?? top;
    if (id === void 0) return position;
    const character = Math.max(1, selectionOffset(section, node, offset) + Number(!end));
    return `${position} \xB7 ${pageNumber ? "\u6BB5\u843D" : "\u5BF9\u8C61"} ${id} \xB7 \u7B2C ${character} \u5B57\u7B26`;
  }
  function columnName(index) {
    let name = "";
    for (let column = index + 1; column > 0; column = Math.floor((column - 1) / 26)) {
      name = String.fromCharCode(65 + (column - 1) % 26) + name;
    }
    return name;
  }
  function cellAddress(row, col) {
    return columnName(col) + (row + 1);
  }
  function sheetName(workbook) {
    return workbook?.querySelector('.de-tab[aria-selected="true"]')?.textContent;
  }
  function sheetTextSelection(selection, event, range) {
    const field = selectionElement(range.startContainer)?.closest(".de-fx-val, [data-dwe-sheet-text]");
    if (!field?.contains(range.endContainer) || !field.contains(event.target)) return;
    const workbook = field.closest(".de-xlsx");
    const name = sheetName(workbook);
    const address = field.dataset.dweCell ?? workbook?.querySelector(".de-grid")?.dataset.dweActiveCell;
    if (!name || !address) return;
    const [row, col] = address.split(",").map(Number);
    return {
      text: selection.toString(),
      location: `${name}!${cellAddress(row, col)} \xB7 \u5355\u5143\u683C\u5185\u6587\u5B57`,
      rect: range.getClientRects()[0]
    };
  }
  function sheetSelection(event) {
    const sheet = event.target.closest?.(".de-grid");
    if (!sheet || event.target.closest("[data-row], [data-col], [data-grip-row], [data-grip-col]")) return;
    const range = sheet.dataset.dweSheetRange?.split(",").map(Number);
    if (!range) return;
    const [r0, c0, r1, c1] = range;
    if ((r1 - r0 + 1) * (c1 - c0 + 1) > 1e3) return;
    const workbook = sheet.closest(".de-xlsx");
    const name = sheetName(workbook);
    const rect = sheet.querySelector(".de-range, .de-sel")?.getBoundingClientRect();
    if (!name || !rect) return;
    const start2 = cellAddress(r0, c0);
    const end = cellAddress(r1, c1);
    const view = sheet.ownerDocument.defaultView;
    const clipboardData = new view.DataTransfer();
    sheet.dispatchEvent(new view.ClipboardEvent("copy", { clipboardData, bubbles: true, cancelable: true }));
    return { text: clipboardData.getData("text/plain"), location: `${name}!${start2 === end ? start2 : start2 + ":" + end}`, rect };
  }
  function officeAppearance(surface) {
    const body = surface?.closest(".dwe-preview-body");
    const style = body && getComputedStyle(body);
    const start2 = parseFloat(style?.getPropertyValue("--dwe-preview-action-inset")) || 10;
    return { dark: darkTheme(), inset: surface ? Math.round(previewTopInset(surface)) : 0, outlineTop: start2 };
  }
  function OfficePreview({ file, root, standalone, onQuote, beforePresent, onReady }) {
    const surface = useRef3(null);
    const frame = useRef3(null);
    const [src, setSrc] = useState3("");
    const [status, setStatus] = useState3("loading");
    const { absolute, name } = file;
    const quoteButton = usePreviewQuote(surface, status === "loaded" && onQuote, (selection, event) => {
      const range = selection?.rangeCount && !selection.isCollapsed ? selection.getRangeAt(0) : null;
      if (event.target.closest?.(".de-xlsx")) {
        if (event.target.closest(".de-fx-val, [data-dwe-sheet-text]")) {
          return range && sheetTextSelection(selection, event, range);
        }
        return sheetSelection(event);
      }
      if (!range) return;
      const from = officePoint(range.startContainer, range.startOffset);
      const to = officePoint(range.endContainer, range.endOffset, true);
      if (!from || !to) return;
      return {
        text: selection.toString(),
        location: from === to ? from : from + " \u81F3 " + to,
        rect: range.getClientRects()[0]
      };
    }, frame, src);
    useEffect4(() => {
      const controller = new AbortController();
      const { signal } = controller;
      let ticket;
      void disks.officePreview(absolute, signal, root).then(async (source) => {
        if (signal.aborted) {
          void disks.releasePreview(source.ticket);
          return;
        }
        ticket = source.ticket;
        await beforePresent?.();
        if (signal.aborted) return;
        const url = new URL(resolveSidecarUrl(officeAssetsPath));
        const { dark, inset, outlineTop } = officeAppearance(surface.current);
        url.search = new URLSearchParams({ file: "viewer", ticket, name, theme: dark ? "dark" : "light", inset, outlineTop }).toString();
        setSrc(url.href);
      }).catch(async () => {
        await beforePresent?.();
        if (!signal.aborted) setStatus("failed");
      });
      return () => {
        controller.abort();
        if (ticket) void disks.releasePreview(ticket);
      };
    }, [absolute, name, root, beforePresent]);
    useEffect4(() => {
      if (status !== "loading") onReady?.();
    }, [status, onReady]);
    useLayoutEffect4(() => {
      if (!src) return;
      let ready = false;
      let lastAppearance;
      const controller = new AbortController();
      let frameOrigin = "";
      try {
        const parsed = new URL(src, location.href).origin;
        if (parsed && parsed !== "null") frameOrigin = parsed;
      } catch {
      }
      const postTargetOrigin = frameOrigin || (location.origin && location.origin !== "null" ? location.origin : "*");
      const update = () => {
        if (!ready || !surface.current?.isConnected) return;
        const appearance = officeAppearance(surface.current);
        if (lastAppearance?.dark === appearance.dark && lastAppearance.inset === appearance.inset && lastAppearance.outlineTop === appearance.outlineTop) return;
        lastAppearance = appearance;
        frame.current?.contentWindow?.postMessage({ type: "dwe-office-appearance", ...appearance }, postTargetOrigin);
      };
      const bootTimer = setTimeout(() => setStatus("failed"), 25e3);
      window.addEventListener("message", (event) => {
        const originAllowed = event.origin === location.origin || frameOrigin && event.origin === frameOrigin || location.origin === "null" || event.origin === "null" || location.protocol === "plugin:" && String(event.origin).startsWith("plugin://");
        if (!frame.current || event.source !== frame.current.contentWindow || !originAllowed || event.data?.type !== "dwe-office-state") return;
        clearTimeout(bootTimer);
        if (event.data.state === "ready") {
          ready = true;
          update();
        } else if (event.data.state === "loaded" || event.data.state === "failed") {
          setStatus(event.data.state);
        }
      }, { signal: controller.signal });
      const theme = new MutationObserver(update);
      theme.observe(document.body, { attributes: true, attributeFilter: ["data-ds-dark-theme"] });
      const resize = new ResizeObserver(update);
      resize.observe(surface.current);
      return () => {
        clearTimeout(bootTimer);
        controller.abort();
        theme.disconnect();
        resize.disconnect();
      };
    }, [src]);
    if (status === "failed") return h7(PreviewUnavailable, { standalone });
    return h7(
      "div",
      { ref: surface, className: "dwe-office-preview", "data-dwe-outline": /\.docx?$/i.test(name) || void 0 },
      src && h7("iframe", {
        ref: frame,
        src,
        title: name,
        className: "dwe-office-frame",
        sandbox: "allow-scripts allow-same-origin",
        referrerPolicy: "no-referrer",
        "data-loading": status === "loading" || void 0
      }),
      status === "loading" && h7("p", { className: "dwe-preview-hint", role: "status" }, "\u6B63\u5728\u6253\u5F00 Office \u6587\u6863\u2026"),
      quoteButton
    );
  }
  var h7, useEffect4, useLayoutEffect4, useRef3, useState3, darkTheme;
  var init_office_preview = __esm({
    "src/ui/office-preview.js"() {
      init_inject_globals();
      init_document_types();
      init_preview_unavailable();
      init_workspace();
      init_preview_quote();
      init_preview_zoom();
      ({ createElement: h7, useEffect: useEffect4, useLayoutEffect: useLayoutEffect4, useRef: useRef3, useState: useState3 } = react);
      darkTheme = () => document.body.hasAttribute("data-ds-dark-theme");
    }
  });

  // src/ui/text-preview.js
  function textChunks(text) {
    const chunks = [];
    let start2 = 0;
    let firstLine = 1;
    while (start2 < text.length) {
      let end = Math.min(start2 + chunkSize, text.length);
      let lastBreak = -1;
      let breaks = 0;
      for (let i = start2; i < end; i++) {
        if (text[i] !== "\n") continue;
        lastBreak = i;
        if (++breaks === maxLines) break;
      }
      const atBreak = lastBreak >= start2 && (end < text.length || breaks === maxLines);
      if (atBreak) end = lastBreak;
      else if (end < text.length && /[\uDC00-\uDFFF]/u.test(text[end])) end--;
      const value = text.slice(start2, end).replace(/\r$/u, "");
      const lengths = value.split("\n").map((line) => line.length);
      chunks.push({ value, lengths, firstLine, start: start2 });
      firstLine += lengths.length - Number(!atBreak);
      start2 = end + Number(atBreak);
    }
    return chunks;
  }
  function chunkAt(offsets, position) {
    let from = 0;
    let to = offsets.length - 1;
    while (from < to) {
      const middle = Math.floor((from + to + 1) / 2);
      if (offsets[middle] <= position) from = middle;
      else to = middle - 1;
    }
    return from;
  }
  function sourcePosition(text, offset, firstLine, firstColumn) {
    const lines = text.slice(0, offset).split("\n");
    const line = firstLine + lines.length - 1;
    const column = (lines.length === 1 ? firstColumn : 1) + lines.at(-1).length;
    return `\u7B2C ${line} \u884C\u7B2C ${column} \u5217`;
  }
  function TextPreview({ text, eof, file, onReachEnd, surface, onQuote, firstLine, firstColumn }) {
    const viewport = useRef4(null);
    const heightCache = useRef4(/* @__PURE__ */ new Map());
    const pendingLine = useRef4(null);
    const [size, setSize] = useState4({ columns: 50, height: 300 });
    const [top, setTop] = useState4(0);
    const [revision, setRevision] = useState4(0);
    const chunks = useMemo(() => textChunks(text || "\uFF08\u7A7A\u6587\u4EF6\uFF09"), [text]);
    const quoteButton = usePreviewQuote(surface, onQuote, (selection) => {
      if (!text || !selection?.rangeCount || selection.isCollapsed) return;
      const range = selection.getRangeAt(0);
      function offset(node, position) {
        const row = selectionElement(node)?.closest("[data-text-chunk]");
        if (!row || !viewport.current?.contains(row)) return;
        const chunk = chunks[Number(row.dataset.textChunk)];
        return chunk.start + Math.min(chunk.value.length, selectionOffset(row, node, position));
      }
      const start2 = offset(range.startContainer, range.startOffset);
      const end = offset(range.endContainer, range.endOffset);
      if (start2 === void 0 || end === void 0 || end <= start2) return;
      const from = sourcePosition(text, start2, firstLine, firstColumn);
      const to = sourcePosition(text, end - 1, firstLine, firstColumn);
      return {
        text: text.slice(start2, end),
        location: from === to ? from : from + "\u81F3" + to,
        rect: range.getClientRects()[0]
      };
    });
    const offsets = useMemo(() => {
      const result = [0];
      for (const chunk of chunks) {
        const estimate = chunk.lengths.reduce((count, length) => count + Math.max(1, Math.ceil(length / size.columns)), 0) * lineHeight;
        result.push(result.at(-1) + (heightCache.current.get(chunk) ?? estimate));
      }
      return result;
    }, [chunks, size.columns, revision]);
    useLayoutEffect5(() => {
      const node = viewport.current;
      let width = -1;
      function resize() {
        if (width !== node.clientWidth) {
          width = node.clientWidth;
          heightCache.current.clear();
          setRevision((value) => value + 1);
        }
        const columns = Math.max(1, Math.floor((width - 2 * padding) / 7.25));
        const height = node.clientHeight;
        setSize((previous) => previous.columns === columns && previous.height === height ? previous : { columns, height });
      }
      resize();
      const observer = new ResizeObserver(resize);
      observer.observe(node);
      return () => observer.disconnect();
    }, []);
    useLayoutEffect5(() => {
      if (!file.line) return;
      const index = chunks.findIndex((chunk) => file.line >= chunk.firstLine && file.line < chunk.firstLine + chunk.lengths.length);
      if (index < 0) return;
      pendingLine.current = { index, line: file.line };
      viewport.current.scrollTop = offsets[index];
      setTop(viewport.current.scrollTop);
    }, [chunks, file.line]);
    const first = Math.min(chunks.length - 1, chunkAt(offsets, Math.max(0, top - size.height)));
    const last = Math.min(chunks.length, chunkAt(offsets, top + 2 * size.height) + 1);
    useLayoutEffect5(() => {
      const node = viewport.current;
      const anchor = chunkAt(offsets, node.scrollTop);
      let correction = 0;
      let changed = false;
      for (const row2 of node.querySelectorAll("[data-text-chunk]")) {
        const index = Number(row2.dataset.textChunk);
        const measured = row2.getBoundingClientRect().height;
        const estimate = offsets[index + 1] - offsets[index];
        if (!measured || Math.abs(measured - estimate) < 0.02) continue;
        heightCache.current.set(chunks[index], measured);
        if (index < anchor) correction += measured - estimate;
        changed = true;
      }
      if (changed) {
        setRevision((value) => value + 1);
        if (correction) {
          node.scrollTop += correction;
          setTop(node.scrollTop);
        }
        return;
      }
      const target = pendingLine.current;
      const row = target && node.querySelector('[data-text-chunk="' + target.index + '"]');
      if (row) {
        pendingLine.current = null;
        const chunk = chunks[target.index];
        const offset = chunk.lengths.slice(0, target.line - chunk.firstLine).reduce((sum, length) => sum + length + 1, 0);
        const range = document.createRange();
        range.setStart(row.firstChild, Math.min(offset, chunk.value.length));
        range.collapse(true);
        const lineTop = range.getClientRects().length ? range.getBoundingClientRect().top : row.getBoundingClientRect().top;
        node.scrollTop += lineTop - node.getBoundingClientRect().top - padding - previewTopInset(node);
        setTop(node.scrollTop);
      }
    }, [chunks, first, last, offsets, file.line]);
    return h8(react.Fragment, null, h8(
      "div",
      {
        ref: viewport,
        className: "dwe-text",
        tabIndex: 0,
        "aria-label": "\u6587\u672C\u9884\u89C8",
        onScroll: (event) => {
          const node = event.currentTarget;
          setTop(node.scrollTop);
          if (node.scrollTop > top && node.scrollTop + node.clientHeight >= node.scrollHeight - 4) onReachEnd?.();
        }
      },
      h8("div", { style: { height: offsets[first] }, "aria-hidden": true }),
      ...chunks.slice(first, last).map((chunk, index) => h8(
        "div",
        { key: first + index, "data-text-chunk": first + index },
        !chunk.value || chunk.value.endsWith("\n") ? chunk.value + "\u200B" : chunk.value
      )),
      h8("div", { style: { height: offsets.at(-1) - offsets[last] }, "aria-hidden": true }),
      !eof && h8("p", { className: "dwe-text-limit" }, "\u2026 \u4EC5\u663E\u793A\u6587\u4EF6\u5F00\u5934\uFF0C\u53EF\u5728\u539F\u751F\u9884\u89C8\u4E2D\u7EE7\u7EED\u67E5\u770B")
    ), quoteButton);
  }
  function TextFilePreview({ file, root, standalone, onQuote, beforePresent, onReady }) {
    const surface = useRef4(null);
    const [cursors, setCursors] = useState4([null]);
    const [index, setIndex] = useState4(0);
    const [result, setResult] = useState4(null);
    const cursor = cursors[index];
    const page = result?.cursor === cursor ? result.page : void 0;
    const failed = result?.cursor === cursor && !page;
    useEffect5(() => {
      const controller = new AbortController();
      const { signal } = controller;
      void disks.readTextWindow(file.absolute, signal, root, cursor, cursor ? void 0 : file.line).catch(() => null).then(async (data) => {
        await beforePresent?.();
        if (!signal.aborted) setResult({ cursor, page: data });
      });
      return () => controller.abort();
    }, [file.absolute, file.line, root, cursor, beforePresent]);
    useEffect5(() => {
      if (page || failed) onReady?.();
    }, [page, failed, onReady]);
    function next() {
      if (!page?.next) return;
      setCursors((previous) => {
        const known = previous[index + 1];
        return known?.version === page.next.version && known.offset === page.next.offset ? previous : [...previous.slice(0, index + 1), page.next];
      });
      setIndex(index + 1);
    }
    return h8(
      "div",
      { className: "dwe-text-file", ref: surface },
      page ? h8(TextPreview, {
        key: index,
        text: page.text,
        eof: page.eof ?? true,
        file: page.legacy ? file : {},
        firstLine: page.firstLine ?? 1,
        firstColumn: page.firstColumn ?? 1,
        onReachEnd: next,
        surface,
        onQuote
      }) : failed ? h8(PreviewUnavailable, { standalone }) : h8("p", { className: "dwe-preview-hint", role: "status" }, "\u6B63\u5728\u8BFB\u53D6\u6587\u672C\u2026"),
      (index > 0 || page?.next) && h8(
        "div",
        { className: "dwe-text-pages", "aria-label": "\u6587\u672C\u5206\u6BB5" },
        h8("button", { type: "button", disabled: !index, onClick: () => setIndex(index - 1) }, "\u4E0A\u4E00\u6BB5"),
        h8("button", { type: "button", disabled: !page?.next, onClick: next }, "\u4E0B\u4E00\u6BB5")
      )
    );
  }
  var h8, useEffect5, useLayoutEffect5, useMemo, useRef4, useState4, chunkSize, maxLines, lineHeight, padding;
  var init_text_preview = __esm({
    "src/ui/text-preview.js"() {
      init_inject_globals();
      init_workspace();
      init_preview_unavailable();
      init_preview_zoom();
      init_preview_quote();
      ({ createElement: h8, useEffect: useEffect5, useLayoutEffect: useLayoutEffect5, useMemo, useRef: useRef4, useState: useState4 } = react);
      chunkSize = 2048;
      maxLines = 32;
      lineHeight = 18.6;
      padding = 12;
    }
  });

  // src/ui/markdown.js
  function isMarkdownFile(name) {
    const dot = typeof name === "string" ? name.lastIndexOf(".") : -1;
    return dot > 0 && markdownExtensions.has(name.slice(dot + 1).toLowerCase());
  }
  function resolveMarkdownAsset(absolute, source) {
    if (typeof absolute !== "string" || typeof source !== "string" || !source) return null;
    if (!absolute || /^[a-z][a-z0-9+.-]*:/iu.test(source) || source.startsWith("//")) return null;
    let value = source.split("#")[0].split("?")[0];
    try {
      value = decodeURIComponent(value);
    } catch {
      return null;
    }
    if (!value) return null;
    value = value.replace(/\\/gu, "/");
    if (/^[a-z]:\//iu.test(value)) return normalizeSegments(value.replace(/\//gu, "\\"));
    if (value.startsWith("/")) return normalizeSegments(value);
    const windows = /^[a-z]:[\\/]/iu.test(absolute) || absolute.includes("\\") && !absolute.startsWith("/");
    const segments = windows ? absolute.split(/[\\/]/u) : absolute.split("/");
    segments.pop();
    for (const part of value.split("/")) {
      if (!part || part === ".") continue;
      if (part === "..") {
        if (segments.length > 1) segments.pop();
        continue;
      }
      segments.push(part);
    }
    return normalizeSegments(segments.join(windows ? "\\" : "/"));
  }
  function normalizeSegments(value) {
    if (value.startsWith("/")) {
      const parts2 = [];
      for (const part of value.split("/")) {
        if (!part || part === ".") continue;
        if (part === "..") parts2.pop();
        else parts2.push(part);
      }
      return "/" + parts2.join("/");
    }
    const parts = value.split("\\");
    if (parts[0].length === 2 && parts[0][1] === ":") {
      const head = [parts[0].toUpperCase()];
      for (const part of parts.slice(1)) {
        if (!part || part === ".") continue;
        if (part === "..") {
          if (head.length > 1) head.pop();
          continue;
        }
        head.push(part);
      }
      return head.join("\\");
    }
    const relative = [];
    for (const part of value.split(/[\\/]/u)) {
      if (!part || part === ".") continue;
      if (part === "..") {
        if (relative.length) relative.pop();
        continue;
      }
      relative.push(part);
    }
    return relative.join("\\");
  }
  function parseMarkdown(text) {
    const lines = scanLines(String(text ?? "").replace(/^\uFEFF/u, ""));
    return { blocks: parseBlocks(lines, 0, lines.length), lineCount: lines.length };
  }
  function scanLines(text) {
    const lines = [];
    let start2 = 0;
    let number = 1;
    for (; ; ) {
      const newline = text.indexOf("\n", start2);
      const end = newline < 0 ? text.length : newline;
      const value = text.slice(start2, end).replace(/\r$/u, "");
      lines.push({ text: value.replace(/^\t+/u, (tabs) => "    ".repeat(tabs.length)), line: number });
      if (newline < 0) break;
      start2 = end + 1;
      number += 1;
    }
    return lines;
  }
  function parseBlocks(lines, from, to) {
    const blocks = [];
    let index = from;
    while (index < to) {
      const line = lines[index];
      if (!line.text.trim()) {
        index += 1;
        continue;
      }
      const fence = fenceStart(line.text);
      if (fence) {
        const result = readFence(lines, index, to, fence);
        blocks.push(result.block);
        index = result.next;
        continue;
      }
      const heading = atxHeading(line.text);
      if (heading) {
        blocks.push({ type: "heading", level: heading.level, inline: parseInline(heading.text), line: line.line });
        index += 1;
        continue;
      }
      if (isRule(line.text)) {
        blocks.push({ type: "hr", line: line.line });
        index += 1;
        continue;
      }
      if (/^ {0,3}>/u.test(line.text)) {
        const result = readQuote(lines, index, to);
        blocks.push(result.block);
        index = result.next;
        continue;
      }
      const marker2 = listMarker(line.text);
      if (marker2) {
        const result = readList(lines, index, to, marker2);
        blocks.push(result.block);
        index = result.next;
        continue;
      }
      const table = readTable(lines, index, to);
      if (table) {
        blocks.push(table.block);
        index = table.next;
        continue;
      }
      const setext = index + 1 < to ? /^ {0,3}(=+|-+)[ \t]*$/u.exec(lines[index + 1].text) : null;
      if (setext) {
        blocks.push({ type: "heading", level: setext[1][0] === "=" ? 1 : 2, inline: parseInline(line.text.trim()), line: line.line });
        index += 2;
        continue;
      }
      if (/^ {4}/u.test(line.text)) {
        const result = readIndentedCode(lines, index, to);
        blocks.push(result.block);
        index = result.next;
        continue;
      }
      const paragraph = readParagraph(lines, index, to);
      blocks.push(paragraph.block);
      index = paragraph.next;
    }
    return blocks;
  }
  function startsBlock(lines, index, to) {
    const text = lines[index].text;
    if (!text.trim()) return true;
    if (atxHeading(text) || fenceStart(text) || isRule(text) || /^ {0,3}>/u.test(text)) return true;
    if (listMarker(text)) return true;
    if (/^ {4}/u.test(text)) return true;
    return index + 1 < to && Boolean(tableHeader(lines, index, to));
  }
  function readParagraph(lines, index, to) {
    const parts = [];
    let cursor = index;
    while (cursor < to) {
      const current = lines[cursor];
      if (!current.text.trim()) break;
      if (cursor > index && startsBlock(lines, cursor, to)) break;
      parts.push(current.text.replace(/^ {0,3}/u, ""));
      cursor += 1;
    }
    return { block: { type: "paragraph", inline: parseInline(parts.join("\n")), line: lines[index].line }, next: cursor };
  }
  function atxHeading(text) {
    const match = /^ {0,3}(#{1,6})(?:[ \t]+(.*?))?[ \t]*$/u.exec(text);
    if (!match) return null;
    return { level: match[1].length, text: (match[2] ?? "").replace(/[ \t]+#+[ \t]*$/u, "").trim() };
  }
  function isRule(text) {
    return /^ {0,3}(?:(?:\*[ \t]*){3,}|(?:-[ \t]*){3,}|(?:_[ \t]*){3,})$/u.test(text);
  }
  function fenceStart(text) {
    const match = /^ {0,3}(`{3,}|~{3,})(.*)$/u.exec(text);
    if (!match) return null;
    if (match[1][0] === "`" && match[2].includes("`")) return null;
    return { marker: match[1][0], length: match[1].length, info: match[2].trim() };
  }
  function readFence(lines, index, to, fence) {
    const close = new RegExp("^ {0,3}" + fence.marker.repeat(fence.length) + "+[ \\t]*$", "u");
    const value = [];
    let cursor = index + 1;
    while (cursor < to) {
      if (close.test(lines[cursor].text)) {
        cursor += 1;
        break;
      }
      value.push(lines[cursor].text);
      cursor += 1;
    }
    const lang = (fence.info.split(/\s+/u)[0] ?? "").replace(/[^A-Za-z0-9_+#.-]/gu, "");
    return { block: { type: "code", value: value.join("\n"), lang, line: lines[index].line }, next: cursor };
  }
  function readQuote(lines, index, to) {
    const inner = [];
    let cursor = index;
    while (cursor < to) {
      const text = lines[cursor].text;
      const match = /^ {0,3}>[ \t]?(.*)$/u.exec(text);
      if (match) {
        inner.push({ text: match[1], line: lines[cursor].line });
        cursor += 1;
        continue;
      }
      if (!text.trim()) {
        let look = cursor + 1;
        while (look < to && !lines[look].text.trim()) look += 1;
        if (look < to && /^ {0,3}>/u.test(lines[look].text)) {
          inner.push({ text: "", line: lines[cursor].line });
          cursor += 1;
          continue;
        }
        break;
      }
      if (startsBlock(lines, cursor, to)) break;
      inner.push({ text, line: lines[cursor].line });
      cursor += 1;
    }
    return {
      block: { type: "quote", blocks: parseBlocks(inner, 0, inner.length), line: lines[index].line },
      next: cursor
    };
  }
  function listMarker(text) {
    const match = /^( {0,3})([-*+]|\d{1,9}[.)])([ \t]+|$)(.*)$/u.exec(text);
    if (!match) return null;
    const ordered = /\d/u.test(match[2]);
    const spacing = match[3].length === 0 ? 1 : match[3].length > 4 ? 1 : match[3].length;
    return {
      indent: match[1].length,
      ordered,
      start: ordered ? Number.parseInt(match[2], 10) : 1,
      contentIndent: match[1].length + match[2].length + spacing,
      text: match[4]
    };
  }
  function readList(lines, index, to, first) {
    const items = [];
    const base = first.indent;
    let cursor = index;
    while (cursor < to) {
      const line = lines[cursor];
      const marker2 = listMarker(line.text);
      if (!marker2 || marker2.ordered !== first.ordered || marker2.indent > base) break;
      const content = [{ text: marker2.text, line: line.line }];
      let next = cursor + 1;
      let blanks = 0;
      while (next < to) {
        const current = lines[next];
        const indent = /^ */u.exec(current.text)[0].length;
        if (!current.text.trim()) {
          blanks += 1;
          content.push({ text: "", line: current.line });
          next += 1;
          continue;
        }
        if (indent >= marker2.contentIndent) {
          content.push({ text: current.text.slice(marker2.contentIndent), line: current.line });
          blanks = 0;
          next += 1;
          continue;
        }
        if (blanks === 0 && !startsBlock(lines, next, to) && !listMarker(current.text)) {
          content.push({ text: current.text.replace(/^ {0,3}/u, ""), line: current.line });
          next += 1;
          continue;
        }
        break;
      }
      while (content.length && !content[content.length - 1].text.trim()) content.pop();
      let checked;
      const task = /^\[([ xX])\](?:[ \t]+(.*))?$/u.exec(content[0]?.text ?? "");
      if (task) {
        checked = task[1] !== " ";
        content[0] = { text: task[2] ?? "", line: content[0].line };
      }
      items.push({ line: line.line, checked, blocks: parseBlocks(content, 0, content.length) });
      cursor = next;
    }
    return {
      block: { type: "list", ordered: first.ordered, start: first.start, items, line: lines[index].line },
      next: cursor
    };
  }
  function readIndentedCode(lines, index, to) {
    const value = [];
    let cursor = index;
    while (cursor < to) {
      const text = lines[cursor].text;
      if (!text.trim()) {
        value.push("");
        cursor += 1;
        continue;
      }
      if (!/^ {4}/u.test(text)) break;
      value.push(text.slice(4));
      cursor += 1;
    }
    while (value.length && !value[value.length - 1]) value.pop();
    return { block: { type: "code", value: value.join("\n"), lang: "", line: lines[index].line }, next: cursor };
  }
  function tableHeader(lines, index, to) {
    if (index + 1 >= to) return null;
    if (!lines[index].text.includes("|")) return null;
    const header = splitRow(lines[index].text);
    const delimiter = splitRow(lines[index + 1].text);
    if (!header || !delimiter || header.length !== delimiter.length) return null;
    const align = [];
    for (const cell of delimiter) {
      const value = cell.trim();
      if (!/^:?-{1,}:?$/u.test(value)) return null;
      align.push(value.startsWith(":") && value.endsWith(":") ? "center" : value.endsWith(":") ? "right" : value.startsWith(":") ? "left" : null);
    }
    return { header, align };
  }
  function readTable(lines, index, to) {
    const head = tableHeader(lines, index, to);
    if (!head) return null;
    const rows = [];
    let cursor = index + 2;
    while (cursor < to) {
      const text = lines[cursor].text;
      if (!text.trim() || !text.includes("|")) break;
      if (listMarker(text) || atxHeading(text) || fenceStart(text) || isRule(text)) break;
      const cells = splitRow(text);
      if (!cells) break;
      rows.push(Array.from({ length: head.header.length }, (_, cell) => cells[cell] ?? ""));
      cursor += 1;
    }
    return {
      block: { type: "table", header: head.header.map(parseInline), align: head.align, rows: rows.map((row) => row.map(parseInline)), line: lines[index].line },
      next: cursor
    };
  }
  function splitRow(text) {
    if (!text.includes("|")) return null;
    let value = text.trim();
    if (value.startsWith("|")) value = value.slice(1);
    if (value.endsWith("|") && !value.endsWith("\\|")) value = value.slice(0, -1);
    const cells = [];
    let cell = "";
    for (let index = 0; index < value.length; index++) {
      const character = value[index];
      if (character === "\\" && value[index + 1] === "|") {
        cell += "|";
        index += 1;
        continue;
      }
      if (character === "|") {
        cells.push(cell.trim());
        cell = "";
        continue;
      }
      cell += character;
    }
    cells.push(cell.trim());
    return cells;
  }
  function parseInline(source) {
    const text = String(source ?? "");
    const nodes = [];
    let buffer = "";
    let index = 0;
    const flush = () => {
      if (!buffer) return;
      nodes.push({ type: "text", value: buffer });
      buffer = "";
    };
    while (index < text.length) {
      const character = text[index];
      if (character === "\\" && escapable.has(text[index + 1])) {
        buffer += text[index + 1];
        index += 2;
        continue;
      }
      if (character === "`") {
        const run = /^`+/u.exec(text.slice(index))[0];
        const close = closingBackticks(text, index + run.length, run);
        if (close >= 0) {
          let value = text.slice(index + run.length, close).replace(/\n/gu, " ");
          if (value.length > 2 && value.startsWith(" ") && value.endsWith(" ") && value.trim()) value = value.slice(1, -1);
          flush();
          nodes.push({ type: "code", value });
          index = close + run.length;
          continue;
        }
        buffer += run;
        index += run.length;
        continue;
      }
      if (character === "!" && text[index + 1] === "[") {
        const image = readInlineTarget(text, index + 1);
        if (image) {
          flush();
          nodes.push({ type: "image", src: image.href, alt: image.label, title: image.title });
          index = image.end;
          continue;
        }
      }
      if (character === "[") {
        const link = readInlineTarget(text, index);
        if (link) {
          flush();
          nodes.push({ type: "link", href: link.href, title: link.title, children: parseInline(link.label) });
          index = link.end;
          continue;
        }
      }
      if (character === "~" && text[index + 1] === "~") {
        const close = findMarker(text, index, "~~", 2);
        if (close >= 0) {
          flush();
          nodes.push({ type: "del", children: parseInline(text.slice(index + 2, close)) });
          index = close + 2;
          continue;
        }
      }
      if (character === "*" || character === "_") {
        const double = text[index + 1] === character;
        const emphasis = double ? readEmphasis(text, index, character + character) : null;
        if (emphasis) {
          flush();
          nodes.push({ type: "strong", children: parseInline(emphasis.inner) });
          index = emphasis.end;
          continue;
        }
        const single = readEmphasis(text, index, character);
        if (single) {
          flush();
          nodes.push({ type: "em", children: parseInline(single.inner) });
          index = single.end;
          continue;
        }
        buffer += character;
        index += 1;
        continue;
      }
      if (character === "<") {
        const rest = text.slice(index);
        const autolink = /^<((?:https?|mailto):[^<>\s]+)>/iu.exec(rest);
        const mail = /^<([a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+)>/iu.exec(rest);
        if (autolink || mail) {
          const href = autolink ? autolink[1] : "mailto:" + mail[1];
          const label = autolink ? autolink[1] : mail[1];
          flush();
          nodes.push({ type: "link", href, title: void 0, children: [{ type: "text", value: label }] });
          index += (autolink ?? mail)[0].length;
          continue;
        }
        buffer += character;
        index += 1;
        continue;
      }
      if (character === "\n") {
        const hard = / {2,}$/u.test(buffer) || /\\$/u.test(buffer);
        if (hard) {
          buffer = buffer.replace(/ {2,}$/u, "").replace(/\\$/u, "");
          flush();
          nodes.push({ type: "break" });
        } else buffer += " ";
        index += 1;
        continue;
      }
      buffer += character;
      index += 1;
    }
    flush();
    return nodes;
  }
  function closingBackticks(text, from, run) {
    let cursor = from;
    while (cursor < text.length) {
      const next = text.indexOf(run, cursor);
      if (next < 0) return -1;
      if (text[next - 1] === "`" || text[next + run.length] === "`") {
        cursor = next + 1;
        continue;
      }
      return next;
    }
    return -1;
  }
  function findMarker(text, index, marker2, skip) {
    let cursor = index + skip;
    while (cursor < text.length) {
      const found = text.indexOf(marker2, cursor);
      if (found < 0) return -1;
      if (text[found - 1] === "\\") {
        cursor = found + 1;
        continue;
      }
      if (found === index + skip) {
        cursor = found + marker2.length;
        continue;
      }
      return found;
    }
    return -1;
  }
  function readEmphasis(text, index, marker2) {
    if (marker2[0] === "_" && index > 0 && /[A-Za-z0-9]/u.test(text[index - 1])) return null;
    const after = index + marker2.length;
    if (after >= text.length || /\s/u.test(text[after])) return null;
    let cursor = after;
    while (cursor < text.length) {
      const found = text.indexOf(marker2, cursor);
      if (found < 0) return null;
      if (text[found - 1] === "\\" || text[found - 1] === " " || text[found - 1] === "\n") {
        cursor = found + marker2.length;
        continue;
      }
      if (marker2[0] === "_" && /[A-Za-z0-9]/u.test(text[found + marker2.length] ?? "")) {
        cursor = found + marker2.length;
        continue;
      }
      return { inner: text.slice(after, found), end: found + marker2.length };
    }
    return null;
  }
  function readInlineTarget(text, index) {
    let depth = 0;
    let cursor = index;
    let close = -1;
    for (; cursor < text.length; cursor++) {
      const character = text[cursor];
      if (character === "\\") {
        cursor += 1;
        continue;
      }
      if (character === "[") depth += 1;
      else if (character === "]") {
        depth -= 1;
        if (depth === 0) {
          close = cursor;
          break;
        }
      }
    }
    if (close < 0 || text[close + 1] !== "(") return null;
    let end = close + 2;
    let nested = 0;
    for (; end < text.length; end++) {
      const character = text[end];
      if (character === "\\") {
        end += 1;
        continue;
      }
      if (character === "(") nested += 1;
      else if (character === ")") {
        if (nested === 0) break;
        nested -= 1;
      }
    }
    if (end >= text.length) return null;
    const destination = splitDestination(text.slice(close + 2, end).trim());
    return { label: text.slice(index + 1, close), href: destination.href, title: destination.title, end: end + 1 };
  }
  function splitDestination(value) {
    if (!value) return { href: "", title: void 0 };
    if (value.startsWith("<")) {
      const close = value.indexOf(">");
      if (close > 0) {
        const title = value.slice(close + 1).trim().replace(/^["'(]/u, "").replace(/["')]$/u, "");
        return { href: value.slice(1, close), title: title || void 0 };
      }
    }
    const match = /^(\S+)(?:\s+(?:"([^"]*)"|'([^']*)'|\(([^)]*)\)))?$/u.exec(value);
    if (!match) return { href: value, title: void 0 };
    return { href: match[1], title: match[2] ?? match[3] ?? match[4] };
  }
  var markdownExtensions, escapable;
  var init_markdown = __esm({
    "src/ui/markdown.js"() {
      init_inject_globals();
      markdownExtensions = /* @__PURE__ */ new Set(["md", "markdown", "mdown", "mkd"]);
      escapable = /* @__PURE__ */ new Set(["\\", "`", "*", "_", "{", "}", "[", "]", "(", ")", "#", "+", "-", ".", "!", "~", "|", ">"]);
    }
  });

  // src/ui/markdown-preview.js
  function viewKey(file, root) {
    return (root ?? "") + "\0" + file.absolute;
  }
  function readMarkdown(file, root, active, beforePresent) {
    const [state, setState] = useState5({ status: "idle" });
    useEffect6(() => {
      if (!active) return;
      const controller = new AbortController();
      const { signal } = controller;
      setState({ status: "loading" });
      void disks.read(file.absolute, signal, root).then(async (page) => {
        await beforePresent?.();
        if (signal.aborted) return;
        const text = typeof page?.text === "string" ? page.text : "";
        setState({ status: "ready", text, eof: page?.eof !== false });
      }).catch(async () => {
        await beforePresent?.();
        if (!signal.aborted) setState({ status: "failed" });
      });
      return () => controller.abort();
    }, [active, file.absolute, root, beforePresent]);
    return state;
  }
  function MarkdownImage({ path, alt, root }) {
    const [state, setState] = useState5({ status: path ? "loading" : "missing" });
    useEffect6(() => {
      if (!path) {
        setState({ status: "missing" });
        return;
      }
      const controller = new AbortController();
      let ticket;
      setState({ status: "loading" });
      void disks.imagePreview(path, controller.signal, root).then((source) => {
        if (controller.signal.aborted) {
          void disks.releasePreview(source.ticket);
          return;
        }
        ticket = source.ticket;
        setState({ status: "ready", url: source.url });
      }).catch(() => {
        if (!controller.signal.aborted) setState({ status: "failed" });
      });
      return () => {
        controller.abort();
        if (ticket) void disks.releasePreview(ticket);
      };
    }, [path, root]);
    if (state.status === "ready") {
      return h9("img", {
        className: "dwe-md-image",
        src: state.url,
        alt: alt ?? "",
        draggable: false,
        onError: () => setState({ status: "failed" })
      });
    }
    const label = alt?.trim();
    return h9(
      "span",
      { className: "dwe-md-image-missing", "data-state": state.status, title: path ?? void 0 },
      state.status === "loading" ? "\u6B63\u5728\u8BFB\u53D6\u56FE\u7247\u2026" : label ? "\u56FE\u7247\uFF1A" + label : "\u56FE\u7247\u65E0\u6CD5\u663E\u793A"
    );
  }
  function externalLink(href) {
    return /^(?:https?|mailto):/iu.test(href ?? "");
  }
  function inlineChildren(nodes, key, context) {
    return nodes.map((node, index) => {
      const id = key + ":" + index;
      switch (node.type) {
        case "text":
          return node.value;
        case "break":
          return h9("br", { key: id });
        case "code":
          return h9("code", { key: id, className: "dwe-md-inline-code" }, node.value);
        case "strong":
          return h9("strong", { key: id }, ...inlineChildren(node.children, id, context));
        case "em":
          return h9("em", { key: id }, ...inlineChildren(node.children, id, context));
        case "del":
          return h9("del", { key: id }, ...inlineChildren(node.children, id, context));
        case "link":
          return externalLink(node.href) ? h9("a", {
            key: id,
            href: node.href,
            title: node.title,
            target: "_blank",
            rel: "noopener noreferrer",
            onClick: (event) => event.stopPropagation()
          }, ...inlineChildren(node.children, id, context)) : h9("span", { key: id, className: "dwe-md-link", title: node.href }, ...inlineChildren(node.children, id, context));
        case "image":
          return h9(MarkdownImage, {
            key: id,
            path: resolveMarkdownAsset(context.absolute, node.src),
            alt: node.alt,
            root: context.root
          });
        default:
          return null;
      }
    });
  }
  function renderListItem(item, index, context) {
    const box = item.checked === void 0 ? null : h9("span", {
      key: "task",
      className: "dwe-md-task",
      "data-done": item.checked || void 0,
      role: "img",
      "aria-label": item.checked ? "\u5DF2\u5B8C\u6210" : "\u672A\u5B8C\u6210"
    }, "\u2713");
    let children2;
    if (box && item.blocks[0]?.type === "paragraph") {
      const first = item.blocks[0];
      children2 = [
        h9("p", { key: "taskp", "data-md-block": first.line }, box, ...inlineChildren(first.inline, "taskp", context)),
        ...renderBlocks(item.blocks.slice(1), context)
      ];
    } else children2 = renderBlocks(item.blocks, context);
    return h9("li", {
      key: "i" + index,
      "data-md-block": item.line,
      "data-task": item.checked === void 0 ? void 0 : item.checked ? "done" : "open"
    }, ...children2);
  }
  function renderBlocks(blocks, context) {
    return blocks.map((block, index) => {
      const key = "b" + index;
      switch (block.type) {
        case "heading": {
          const Tag = "h" + Math.min(6, Math.max(1, block.level));
          return h9(Tag, { key, "data-md-block": block.line }, ...inlineChildren(block.inline, key, context));
        }
        case "paragraph":
          return h9("p", { key, "data-md-block": block.line }, ...inlineChildren(block.inline, key, context));
        case "code":
          return h9(
            "pre",
            { key, "data-md-block": block.line, className: "dwe-md-block" },
            h9("code", { className: block.lang ? "language-" + block.lang : void 0 }, block.value)
          );
        case "quote":
          return h9("blockquote", { key, "data-md-block": block.line }, ...renderBlocks(block.blocks, context));
        case "hr":
          return h9("hr", { key, "data-md-block": block.line });
        case "list": {
          const Tag = block.ordered ? "ol" : "ul";
          const props = { key, "data-md-block": block.line };
          if (block.ordered && block.start !== 1) props.start = block.start;
          return h9(Tag, props, ...block.items.map((item, itemIndex) => renderListItem(item, itemIndex, context)));
        }
        case "table":
          return h9(
            "div",
            { key, className: "dwe-md-table", "data-md-block": block.line },
            h9(
              "table",
              null,
              h9("thead", null, h9("tr", null, ...block.header.map((cell, cellIndex) => h9("th", {
                key: "h" + cellIndex,
                style: block.align[cellIndex] ? { textAlign: block.align[cellIndex] } : void 0
              }, ...inlineChildren(cell, key + "h" + cellIndex, context))))),
              h9("tbody", null, ...block.rows.map((row, rowIndex) => h9(
                "tr",
                { key: "r" + rowIndex },
                ...row.map((cell, cellIndex) => h9("td", {
                  key: "c" + cellIndex,
                  style: block.align[cellIndex] ? { textAlign: block.align[cellIndex] } : void 0
                }, ...inlineChildren(cell, key + "r" + rowIndex + "c" + cellIndex, context)))
              )))
            )
          );
        default:
          return null;
      }
    });
  }
  function quoteBlock(node) {
    const element = node?.nodeType === 1 ? node : node?.parentElement;
    return element?.closest?.("[data-md-block]");
  }
  function MarkdownDocument({ blocks, absolute, root }) {
    const context = { absolute, root };
    return h9("div", { className: "dwe-markdown" }, ...renderBlocks(blocks, context));
  }
  function MarkdownFilePreview({ file, root, standalone, onQuote, beforePresent, onReady }) {
    const surface = useRef5(null);
    const scroll = useRef5(null);
    const key = viewKey(file, root);
    const [view, setView] = useState5(() => viewMemory.get(key) ?? "rendered");
    const state = readMarkdown(file, root, view === "rendered", beforePresent);
    const parsed = useMemo2(() => {
      if (state.status !== "ready") return null;
      try {
        const text = state.text ?? "";
        if (text.length <= renderLimit) return { blocks: parseMarkdown(text).blocks, truncated: false };
        const cut = text.lastIndexOf("\n", renderLimit);
        return { blocks: parseMarkdown(text.slice(0, cut > 0 ? cut : renderLimit)).blocks, truncated: true };
      } catch {
        return null;
      }
    }, [state.status, state.text]);
    useEffect6(() => {
      if (view === "rendered" && (state.status === "ready" || state.status === "failed")) onReady?.();
    }, [view, state.status, onReady]);
    useLayoutEffect6(() => {
      const box = scroll.current;
      if (view !== "rendered" || !parsed || !box || !Number.isSafeInteger(file.line) || file.line < 1) return;
      let target = null;
      for (const block2 of box.querySelectorAll("[data-md-block]")) {
        if (Number(block2.dataset.mdBlock) > file.line) break;
        target = block2;
      }
      if (!target) return;
      const block = target.getBoundingClientRect();
      const frame = box.getBoundingClientRect();
      box.scrollTop += block.top - frame.top - 16;
    }, [view, parsed, file.line]);
    const readQuote2 = (selection, event) => {
      const range = selection?.rangeCount && !selection.isCollapsed ? selection.getRangeAt(0) : null;
      if (!range || !surface.current?.contains(range.startContainer)) return;
      const text = selection.toString();
      if (!text.trim()) return;
      if (event?.target?.closest?.(".dwe-selection-quote")) return;
      const from = Number(quoteBlock(range.startContainer)?.dataset.mdBlock);
      const to = Number(quoteBlock(range.endContainer)?.dataset.mdBlock);
      const location2 = Number.isSafeInteger(from) && from > 0 ? "\u7B2C " + from + " \u884C" + (Number.isSafeInteger(to) && to !== from ? " \u81F3 " + to + " \u884C" : "") : "\u6E32\u67D3\u9884\u89C8";
      return { text, location: location2, rect: range.getClientRects()[0] };
    };
    const quoteButton = usePreviewQuote(surface, view === "rendered" && state.status === "ready" ? onQuote : void 0, readQuote2);
    const choose = (next) => {
      viewMemory.set(key, next);
      setView(next);
    };
    const toggle = (label, value) => h9("button", {
      type: "button",
      "aria-pressed": view === value,
      onClick: () => choose(value)
    }, label);
    let status = "";
    if (view === "rendered" && state.status === "ready") {
      if (!parsed) status = "\u65E0\u6CD5\u6E32\u67D3\u6B64\u6587\u4EF6\uFF0C\u5DF2\u663E\u793A\u6E90\u7801";
      else if (state.eof === false) status = "\u4EC5\u663E\u793A\u6587\u4EF6\u5F00\u5934\uFF0C\u53EF\u5728\u6E90\u7801\u4E2D\u67E5\u770B\u5168\u6587";
      else if (parsed.truncated) status = "\u4EC5\u6E32\u67D3\u524D 512 KB\uFF0C\u53EF\u5728\u6E90\u7801\u4E2D\u67E5\u770B\u5168\u6587";
    }
    return h9(
      "div",
      { className: "dwe-markdown-file", ref: surface },
      view === "source" ? h9(TextFilePreview, {
        key: "source",
        file,
        root,
        standalone,
        onQuote,
        beforePresent,
        onReady
      }) : state.status === "failed" ? h9(PreviewUnavailable, { standalone }) : state.status === "ready" && parsed ? h9("div", {
        ref: scroll,
        className: "dwe-markdown-scroll",
        tabIndex: 0,
        "aria-label": "Markdown \u9884\u89C8"
      }, h9(MarkdownDocument, { blocks: parsed.blocks, absolute: file.absolute, root })) : state.status === "ready" ? h9(TextFilePreview, { key: "fallback", file, root, standalone, onQuote, beforePresent, onReady }) : h9("p", { className: "dwe-preview-hint", role: "status" }, "\u6B63\u5728\u8BFB\u53D6 Markdown\u2026"),
      state.status !== "failed" && h9(
        "div",
        { className: "dwe-markdown-bar" },
        h9("span", { className: "dwe-markdown-status", role: "status" }, status),
        h9(
          "div",
          { className: "dwe-markdown-switch", role: "group", "aria-label": "Markdown \u663E\u793A\u65B9\u5F0F" },
          toggle("\u9884\u89C8", "rendered"),
          toggle("\u6E90\u7801", "source")
        )
      ),
      quoteButton
    );
  }
  var h9, useEffect6, useLayoutEffect6, useMemo2, useRef5, useState5, renderLimit, viewMemory;
  var init_markdown_preview = __esm({
    "src/ui/markdown-preview.js"() {
      init_inject_globals();
      init_preview_unavailable();
      init_text_preview();
      init_workspace();
      init_markdown();
      init_preview_quote();
      ({ createElement: h9, useEffect: useEffect6, useLayoutEffect: useLayoutEffect6, useMemo: useMemo2, useRef: useRef5, useState: useState5 } = react);
      renderLimit = 512 * 1024;
      viewMemory = /* @__PURE__ */ new Map();
    }
  });

  // src/ui/file-size.js
  function formatSize(bytes) {
    if (typeof bytes !== "number") return "\u2014";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 ** 2) return (bytes / 1024).toFixed(1) + " KB";
    if (bytes < 1024 ** 3) return (bytes / 1024 ** 2).toFixed(1) + " MB";
    return (bytes / 1024 ** 3).toFixed(1) + " GB";
  }
  var init_file_size = __esm({
    "src/ui/file-size.js"() {
      init_inject_globals();
    }
  });

  // src/ui/media-controls.js
  function mediaIcon(name, size) {
    if (name === "replay") return icon("video-replay", size);
    const svg = { width: size, height: size, "aria-hidden": true, fill: "none" };
    if (name === "info") {
      return h10(
        "svg",
        { ...svg, viewBox: "31 26 10 10" },
        h10("path", { d: "M36 33V31", stroke: "currentColor", strokeLinecap: "round" }),
        h10("circle", { cx: 36, cy: 29.0832, r: 0.583333, fill: "currentColor" }),
        h10("circle", { cx: 36, cy: 31.0002, r: 4.41667, stroke: "currentColor", strokeWidth: 0.5 })
      );
    }
    const filled = filledArtwork[name];
    if (filled) {
      const [viewBox2, d2] = filled;
      return h10("svg", { ...svg, viewBox: viewBox2 }, h10("path", { d: d2, fill: "currentColor" }));
    }
    const shape = outlines[name];
    const [viewBox, d, strokeWidth2] = Array.isArray(shape) ? shape : ["0 0 24 24", shape, 1.7];
    return h10("svg", {
      ...svg,
      viewBox,
      stroke: "currentColor",
      strokeWidth: strokeWidth2,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, h10("path", { d }));
  }
  function mediaButton(name, label, onClick, className, disabled = false) {
    return h10(
      "button",
      { type: "button", className, title: label, "aria-label": label, disabled, onClick },
      mediaIcon(name, 20)
    );
  }
  function timeLabel(value) {
    const seconds = Math.floor(Number.isFinite(value) ? Math.max(0, value) : 0);
    const hours = Math.floor(seconds / 3600);
    const minutes = String(Math.floor(seconds / 60) % 60).padStart(hours ? 2 : 1, "0");
    const rest = String(seconds % 60).padStart(2, "0");
    return hours ? hours + ":" + minutes + ":" + rest : minutes + ":" + rest;
  }
  function MediaProgress({ current, duration, seek, inactive }) {
    const length = Number.isFinite(duration) && duration > 0 ? duration : 0;
    const position = Math.min(length, Number.isFinite(current) ? current : 0);
    return h10(
      "div",
      { className: "dwe-media-progress" },
      h10("span", { className: "dwe-media-time" }, timeLabel(position)),
      h10("input", {
        className: "dwe-media-seek",
        type: "range",
        min: 0,
        max: length,
        step: "any",
        value: position,
        disabled: inactive || !length,
        "aria-label": "\u64AD\u653E\u8FDB\u5EA6",
        "aria-valuetext": timeLabel(position) + " / " + timeLabel(length),
        style: { "--dwe-media-progress": (length ? position / length * 100 : 0) + "%" },
        onChange: (event) => seek(Number(event.currentTarget.value))
      })
    );
  }
  var h10, videoPlayPath, musicPlayPath, filledArtwork, outlines;
  var init_media_controls = __esm({
    "src/ui/media-controls.js"() {
      init_inject_globals();
      init_interface_icon();
      h10 = react.createElement;
      videoPlayPath = "M132.676 78.0936C131.011 77.0345 128.833 78.2301 128.833 80.2028V85.7972C128.833 87.7699 131.011 88.9655 132.676 87.9064L137.071 85.1092C138.615 84.1268 138.615 81.8732 137.071 80.8908L132.676 78.0936Z";
      musicPlayPath = "M187.611 106.113C185.613 104.842 183 106.276 183 108.644V115.357C183 117.724 185.613 119.159 187.611 117.888L192.885 114.531C194.738 113.352 194.738 110.648 192.885 109.469L187.611 106.113Z";
      filledArtwork = {
        play: ["126.531 75.5 14 15", videoPlayPath],
        videoPlay: ["119 69 28 28", videoPlayPath],
        musicPlay: ["172 96 31 31", musicPlayPath],
        thumbnailPlay: ["13 68.3 11.5 12", "M17.8422 69.3949C16.1779 68.3358 14 69.5313 14 71.5041V77.0985C14 79.0712 16.1779 80.2667 17.8422 79.2076L22.2378 76.4104C23.7816 75.428 23.7815 73.1745 22.2378 72.1921L17.8422 69.3949Z"]
      };
      outlines = {
        pause: ["19 136.5 14 14", "M23 139.5V147.5M29 139.5V147.5", 3],
        capsulePause: ["51.5 44 48 48", "M70.5 62.5V74.5M80.5 62.5V74.5", 5],
        musicPause: ["61 54 29 29", "M70.5 62.5V74.5M80.5 62.5V74.5", 5]
      };
    }
  });

  // src/ui/thumbnail.js
  function waitForFrame(media, event, signal) {
    return new Promise((resolve, reject) => {
      const handlers = new AbortController();
      function settle(error) {
        handlers.abort();
        signal.removeEventListener("abort", cancel);
        if (error) reject(error);
        else resolve();
      }
      function cancel() {
        settle(signal.reason);
      }
      if (signal.aborted) {
        cancel();
        return;
      }
      const options = { once: true, signal: handlers.signal };
      signal.addEventListener("abort", cancel, { once: true });
      media.addEventListener(event, () => settle(), options);
      media.addEventListener("error", () => settle(new Error("\u65E0\u6CD5\u89E3\u7801\u7F29\u7565\u56FE")), options);
    });
  }
  async function makeThumbnail(path, type, signal, root, poster = false, beforeDraw, onSourceSize) {
    const { url } = await disks.thumbnail(path, signal, root);
    signal.throwIfAborted();
    const video = type.startsWith("video/");
    const media = document.createElement(video ? "video" : "img");
    if (video) {
      media.preload = "auto";
      media.muted = true;
    }
    try {
      const firstFrame = waitForFrame(media, video ? "loadeddata" : "load", signal);
      media.src = url;
      await firstFrame;
      if (video && !poster && Number.isFinite(media.duration) && media.duration > 0.2) {
        const seeked = waitForFrame(media, "seeked", signal);
        media.currentTime = Math.min(0.7, media.duration * 0.12);
        await seeked;
      }
      await beforeDraw?.();
      signal.throwIfAborted();
      const width = video ? media.videoWidth : media.naturalWidth;
      const height = video ? media.videoHeight : media.naturalHeight;
      if (!width || !height) throw new Error("\u7F29\u7565\u56FE\u4E3A\u7A7A");
      onSourceSize?.(width, height);
      const [maxWidth, maxHeight] = poster ? [640, 360] : [192, 136];
      const scale = Math.min(maxWidth / width, maxHeight / height, poster ? 1 : Infinity);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      canvas.getContext("2d").drawImage(media, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL("image/webp", 0.85);
    } finally {
      media.removeAttribute("src");
      if (video) media.load();
    }
  }
  var h11, useEffect7, useRef6, useState6;
  var init_thumbnail = __esm({
    "src/ui/thumbnail.js"() {
      init_inject_globals();
      init_thumbnail_types();
      init_workspace();
      init_media_controls();
      ({ createElement: h11, useEffect: useEffect7, useRef: useRef6, useState: useState6 } = react);
    }
  });

  // src/ui/media-source.js
  async function openMediaSource(path, mime, signal, root, buffered = false) {
    if (!buffered) {
      try {
        const { url } = await disks.playback(path, signal, root);
        if (typeof url === "string" && url) return { url };
      } catch {
        signal.throwIfAborted();
      }
    }
    const bytes = await disks.readBytes(path, signal, root);
    signal.throwIfAborted();
    return { url: URL.createObjectURL(new Blob([bytes], { type: mime })), bytes };
  }
  async function bufferMediaSource(url, path, mime, signal, root) {
    try {
      const response = await fetch(url || (await disks.playback(path, signal, root)).url, { signal });
      if (!response.ok || response.status === 206) throw new Error("\u65E0\u6CD5\u5B8C\u6574\u8BFB\u53D6\u5A92\u4F53");
      const blob = await response.blob();
      signal.throwIfAborted();
      return { url: URL.createObjectURL(blob) };
    } catch {
      signal.throwIfAborted();
    }
    return openMediaSource(path, mime, signal, root, true);
  }
  function mediaCanSeek(media, time) {
    if (time === 0) return true;
    const { seekable } = media;
    for (let index = 0; index < seekable.length; index++) {
      if (time >= seekable.start(index) && time <= seekable.end(index)) return true;
    }
    return false;
  }
  function releaseMediaSource(source) {
    if (source?.url.startsWith("blob:")) URL.revokeObjectURL(source.url);
  }
  var init_media_source = __esm({
    "src/ui/media-source.js"() {
      init_inject_globals();
      init_workspace();
    }
  });

  // src/ui/video-preview.js
  function VideoPlaybackBar({ playback, seek, play }) {
    const dock = useRef7(null);
    useLayoutEffect7(() => {
      if (!playback.ended) dock.current.removeAttribute("data-replay-condensed");
    }, [playback.ended]);
    const toggle = playback.playing ? "pause" : playback.ended ? "replay" : "play";
    const label = { pause: "\u6682\u505C", replay: "\u91CD\u65B0\u64AD\u653E", play: "\u64AD\u653E" }[toggle];
    return h12("div", {
      ref: dock,
      className: "dwe-video-dock",
      "data-autohide": !playback.ended || void 0,
      "data-ended": playback.ended || void 0,
      onTransitionEnd: (event) => {
        if (playback.ended && event.propertyName === "visibility" && event.target.classList.contains("dwe-media-progress") && getComputedStyle(event.target).visibility === "hidden") {
          dock.current.setAttribute("data-replay-condensed", "");
        }
      }
    }, h12(
      "div",
      { className: "dwe-video-control-row" },
      h12("div", { className: "dwe-video-controls" }, h12(MediaProgress, { ...playback, seek })),
      mediaButton(toggle, label, play, "dwe-video-toggle")
    ));
  }
  function VideoPreview({ file, root, mime, onConfirm, beforePresent, onReady, onMediaSize }) {
    const player2 = useRef7(null);
    const restorePlayback = useRef7(null);
    const infoId = useId();
    const [started, setStarted] = useState7(false);
    const [poster, setPoster] = useState7(null);
    const [source, setSource] = useState7(null);
    const [useBuffer, setUseBuffer] = useState7(false);
    const [size, setSize] = useState7(file.size);
    const [aspect, setAspect] = useState7(16 / 9);
    const [playback, setPlayback] = useState7({ current: 0, duration: 0, playing: false, ended: false });
    const [failed, setFailed] = useState7(false);
    const [ready, setReady] = useState7(false);
    const fit = useCallback((width, height) => {
      if (!width || !height) return;
      setAspect(width / height);
      onMediaSize?.(width, height);
    }, [onMediaSize]);
    useEffect8(() => {
      const controller = new AbortController();
      const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(6e3)]);
      void makeThumbnail(file.absolute, mime, signal, root, true, beforePresent, (width, height) => {
        if (!player2.current?.videoWidth) fit(width, height);
      }).then((image) => {
        if (!signal.aborted) setPoster(image);
      }).catch(async () => {
        await beforePresent?.();
        if (!controller.signal.aborted) onReady?.();
      });
      if (file.size === void 0) {
        void disks.locate(file.absolute, controller.signal, root).then((info) => {
          if (!controller.signal.aborted) setSize(info.size);
        }, () => {
        });
      }
      return () => controller.abort();
    }, [file.absolute, file.size, root, mime, beforePresent, onReady, fit]);
    useEffect8(() => {
      if (!started) return;
      const controller = new AbortController();
      let opened;
      const open = useBuffer ? bufferMediaSource(restorePlayback.current?.url, file.absolute, mime, controller.signal, root) : openMediaSource(file.absolute, mime, controller.signal, root);
      void open.then((result) => {
        if (controller.signal.aborted) {
          releaseMediaSource(result);
          return;
        }
        opened = result;
        setSource(result);
      }, () => {
        if (controller.signal.aborted) return;
        restorePlayback.current = null;
        setFailed(true);
      });
      return () => {
        controller.abort();
        releaseMediaSource(opened);
      };
    }, [file.absolute, mime, root, started, useBuffer]);
    function recover(video, current, playing) {
      restorePlayback.current = { current, playing, url: source?.url };
      video.pause();
      setUseBuffer(true);
    }
    function mediaError(event) {
      if (!useBuffer && !source?.url.startsWith("blob:")) {
        const video = event.currentTarget;
        recover(video, video.currentTime, !ready || playback.playing);
      } else if (source?.url.startsWith("blob:")) {
        restorePlayback.current = null;
        setFailed(true);
      }
    }
    function sync(event) {
      const video = event.currentTarget;
      if (restorePlayback.current) return;
      setPlayback({
        current: video.currentTime,
        duration: video.duration,
        playing: !video.paused && !video.ended,
        ended: video.ended
      });
    }
    function loadedMetadata(event) {
      const video = event.currentTarget;
      fit(video.videoWidth, video.videoHeight);
      const restore = restorePlayback.current;
      if (restore && useBuffer && source?.url.startsWith("blob:")) {
        restorePlayback.current = null;
        video.currentTime = Math.min(restore.current, video.duration);
        if (restore.playing) void video.play().catch(() => {
        });
      }
      sync(event);
    }
    function seek(time) {
      const video = player2.current;
      if (!video || !Number.isFinite(time) || !Number.isFinite(video.duration)) return;
      const current = Math.max(0, Math.min(time, video.duration));
      const restore = restorePlayback.current;
      if (restore) restore.current = current;
      else if (!useBuffer && !source?.url.startsWith("blob:") && !mediaCanSeek(video, current)) {
        recover(video, current, !video.paused && !video.ended);
      } else video.currentTime = current;
      setPlayback((previous) => ({ ...previous, current, ended: current === video.duration && previous.ended }));
    }
    function play() {
      if (!started) {
        setStarted(true);
        onConfirm?.();
        return;
      }
      const video = player2.current;
      if (!video) return;
      if (restorePlayback.current) {
        const restore = restorePlayback.current;
        restore.playing = !restore.playing;
        setPlayback((previous) => ({ ...previous, playing: restore.playing }));
        return;
      }
      if (!video.paused && !video.ended) video.pause();
      else {
        if (video.ended) video.currentTime = 0;
        void video.play().catch(() => {
        });
      }
    }
    const message = failed ? "\u65E0\u6CD5\u9884\u89C8\u6B64\u89C6\u9891" : restorePlayback.current && ready ? "\u6B63\u5728\u5B9A\u4F4D\u64AD\u653E\u4F4D\u7F6E\u2026" : started && !ready ? "\u6B63\u5728\u52A0\u8F7D\u89C6\u9891\u2026" : null;
    return h12(
      "div",
      { className: "dwe-video-viewport", "aria-label": "\u89C6\u9891\u9884\u89C8", style: { "--dwe-video-aspect": aspect } },
      h12(
        "div",
        { className: "dwe-video-stage" },
        poster && !ready && h12("img", {
          className: "dwe-video-frame",
          src: poster,
          alt: "",
          draggable: false,
          onLoad: onReady,
          onError: onReady
        }),
        source && h12("video", {
          ref: player2,
          className: "dwe-video-frame",
          src: source.url,
          playsInline: true,
          autoPlay: !useBuffer,
          "data-ready": ready || void 0,
          onResize: (event) => fit(event.currentTarget.videoWidth, event.currentTarget.videoHeight),
          onLoadedMetadata: loadedMetadata,
          onDurationChange: sync,
          onTimeUpdate: sync,
          onSeeked: sync,
          onPlay: sync,
          onPause: sync,
          onEnded: sync,
          onLoadedData: () => setReady(true),
          onError: mediaError
        }),
        !started && h12(
          "div",
          { className: "dwe-video-intro" },
          mediaButton("videoPlay", "\u64AD\u653E\u89C6\u9891", play, "dwe-video-start"),
          h12(
            "div",
            { className: "dwe-video-details" },
            h12("div", { className: "dwe-video-name", title: file.name }, file.name),
            h12(
              "div",
              { className: "dwe-video-size" },
              h12("span", null, formatSize(size)),
              h12("button", {
                type: "button",
                className: "dwe-video-info",
                "aria-label": "\u89C6\u9891\u4FE1\u606F",
                "aria-describedby": infoId
              }, mediaIcon("info", 10))
            ),
            h12(
              "div",
              { className: "dwe-video-tooltip", role: "tooltip", id: infoId },
              h12("span", { className: "dwe-video-meta-file" }, file.name),
              h12("span", null, "\u89C6\u9891 \xB7 " + formatSize(size) + " \xB7 " + mime)
            )
          )
        ),
        message && h12("span", { className: "dwe-video-message", role: "status" }, message),
        ready && !failed && h12(VideoPlaybackBar, { playback, seek, play })
      )
    );
  }
  var h12, useCallback, useEffect8, useId, useLayoutEffect7, useRef7, useState7;
  var init_video_preview = __esm({
    "src/ui/video-preview.js"() {
      init_inject_globals();
      init_workspace();
      init_thumbnail();
      init_media_controls();
      init_file_size();
      init_media_source();
      ({ createElement: h12, useCallback, useEffect: useEffect8, useId, useLayoutEffect: useLayoutEffect7, useRef: useRef7, useState: useState7 } = react);
    }
  });

  // src/ui/audio-tags.js
  function syncSafe(bytes, at) {
    return bytes[at] << 21 | bytes[at + 1] << 14 | bytes[at + 2] << 7 | bytes[at + 3];
  }
  function picture(frame) {
    const mimeEnd = frame.indexOf(0, 1);
    if (mimeEnd < 0) return;
    const mime = latin.decode(frame.subarray(1, mimeEnd)).toLowerCase();
    if (!artworkTypes.includes(mime)) return;
    const step = frame[0] === 1 || frame[0] === 2 ? 2 : 1;
    for (let i = mimeEnd + 2; i + step < frame.length; i += step) {
      if (frame[i] === 0 && (step === 1 || frame[i + 1] === 0)) {
        return { blob: new Blob([frame.subarray(i + step)], { type: mime }), front: frame[mimeEnd + 1] === 3 };
      }
    }
  }
  function id3Tags(bytes) {
    const tags = {};
    if (bytes.length < 10 || latin.decode(bytes.subarray(0, 3)) !== "ID3") return tags;
    const version = bytes[3];
    if (![3, 4].includes(version) || bytes[5] & 128) return tags;
    const end = Math.min(bytes.length, syncSafe(bytes, 6) + 10);
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let at = 10;
    if (bytes[5] & 64 && end >= 14) at += version === 4 ? syncSafe(bytes, at) : 4 + view.getUint32(at);
    let front = false;
    while (at + 10 <= end) {
      const id = latin.decode(bytes.subarray(at, at + 4));
      const size = version === 4 ? syncSafe(bytes, at + 4) : view.getUint32(at + 4);
      if (!/^[A-Z0-9]{4}$/.test(id) || size <= 0 || at + 10 + size > end) break;
      const flags = bytes[at + 9];
      const frame = bytes.subarray(at + 10, at + 10 + size);
      at += 10 + size;
      if (flags || !encodings[frame[0]]) continue;
      if ((id === "TIT2" || id === "TPE1") && frame.length < 16384) {
        tags[id === "TIT2" ? "title" : "artist"] = new TextDecoder(encodings[frame[0]]).decode(frame.subarray(1)).split("\0")[0].trim();
      } else if (id === "APIC" && !front && frame.length < metadataLimit) {
        const cover = picture(frame);
        if (cover && (!tags.cover || cover.front)) {
          tags.cover = cover.blob;
          front = cover.front;
        }
      }
    }
    return tags;
  }
  async function prefix(url, length, signal) {
    const response = await fetch(url, { signal, headers: { Range: "bytes=0-" + (length - 1) } });
    if (response.status !== 206) {
      await response.body?.cancel();
      return new Uint8Array();
    }
    return new Uint8Array(await response.arrayBuffer());
  }
  async function readId3Tags(source, signal) {
    if (source.bytes) return id3Tags(source.bytes);
    const header = await prefix(source.url, 10, signal);
    if (header.length < 10 || latin.decode(header.subarray(0, 3)) !== "ID3") return {};
    const length = syncSafe(header, 6) + 10;
    if (length <= 10 || length > metadataLimit) return {};
    return id3Tags(await prefix(source.url, length, signal));
  }
  function flacBlock(bytes, start2) {
    if (start2 + 4 > bytes.length) return;
    const end = start2 + 4 + (bytes[start2 + 1] << 16 | bytes[start2 + 2] << 8 | bytes[start2 + 3]);
    return { end, kind: bytes[start2] & 127, last: Boolean(bytes[start2] & 128) };
  }
  function flacComments(bytes, tags) {
    if (bytes.length < 8) return;
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let offset = 4 + view.getUint32(0, true);
    if (offset + 4 > bytes.length) return;
    const count = Math.min(view.getUint32(offset, true), 2048);
    offset += 4;
    for (let index = 0; index < count && offset + 4 <= bytes.length; index++) {
      const length = view.getUint32(offset, true);
      offset += 4;
      if (offset + length > bytes.length) return;
      if (length < 16384) {
        const field = utf8.decode(bytes.subarray(offset, offset + length));
        const equals = field.indexOf("=");
        const name = field.slice(0, equals).toLowerCase();
        if (equals > 0 && (name === "title" || name === "artist") && !tags[name]) tags[name] = field.slice(equals + 1).trim();
      }
      offset += length;
    }
  }
  function flacCover(bytes) {
    if (bytes.length < 32) return;
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const mimeLength = view.getUint32(4);
    const mimeEnd = 8 + mimeLength;
    if (mimeLength > 32 || mimeEnd + 24 > bytes.length) return;
    const type = latin.decode(bytes.subarray(8, mimeEnd)).toLowerCase();
    if (!artworkTypes.includes(type)) return;
    const image = mimeEnd + 24 + view.getUint32(mimeEnd);
    if (image > bytes.length) return;
    const size = view.getUint32(image - 4);
    if (!size || image + size > bytes.length) return;
    return { blob: new Blob([bytes.subarray(image, image + size)], { type }), front: view.getUint32(0) === 3 };
  }
  async function readFlacTags(source, signal) {
    const tags = {};
    let bytes = source.bytes ?? await prefix(source.url, 64 * 1024, signal);
    if (latin.decode(bytes.subarray(0, 4)) !== "fLaC") return tags;
    let front = false;
    let at = 4;
    for (let index = 0; index < 128 && at < metadataLimit; index++) {
      let block = flacBlock(bytes, at);
      if (!block || block.end > bytes.length) {
        const needed = block?.end ?? at + 4;
        if (source.bytes || needed > metadataLimit) break;
        const length = Math.min(metadataLimit, Math.max(bytes.length * 2, needed));
        bytes = await prefix(source.url, length, signal);
        block = flacBlock(bytes, at);
        if (!block || block.end > bytes.length) break;
      }
      if (block.kind === 4) flacComments(bytes.subarray(at + 4, block.end), tags);
      if (block.kind === 6 && !front) {
        const cover = flacCover(bytes.subarray(at + 4, block.end));
        if (cover && (!tags.cover || cover.front)) {
          tags.cover = cover.blob;
          front = cover.front;
        }
      }
      if (block.last || front && tags.title && tags.artist) break;
      at = block.end;
    }
    return tags;
  }
  async function readAudioTags(source, mime, signal) {
    if (mime === "audio/mpeg") return readId3Tags(source, signal);
    if (mime === "audio/flac") return readFlacTags(source, signal);
    return {};
  }
  var encodings, latin, utf8, artworkTypes, metadataLimit;
  var init_audio_tags = __esm({
    "src/ui/audio-tags.js"() {
      init_inject_globals();
      encodings = ["iso-8859-1", "utf-16", "utf-16be", "utf-8"];
      latin = new TextDecoder("iso-8859-1");
      utf8 = new TextDecoder();
      artworkTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
      metadataLimit = 12 * 1024 ** 2;
    }
  });

  // src/ui/music-player.js
  function publish(update) {
    if (Object.keys(update).every((key) => snapshot[key] === update[key])) return;
    snapshot = { ...snapshot, ...update };
    for (const listener of listeners) listener();
  }
  function subscribeMusic(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }
  function musicSnapshot() {
    return snapshot;
  }
  function subscribeMusicProgress(listener) {
    progressListeners.add(listener);
    return () => progressListeners.delete(listener);
  }
  function musicProgress() {
    return progress;
  }
  function publishProgress(current, duration) {
    if (progress.current === current && progress.duration === duration) return;
    progress = { current, duration };
    for (const listener of progressListeners) listener();
  }
  async function previewArtwork(cover) {
    if (!cover) return;
    try {
      const image = await createImageBitmap(cover);
      try {
        const side = Math.min(image.width, image.height);
        const size = Math.min(256, side);
        if (image.width === size && image.height === size) return cover;
        const canvas = new OffscreenCanvas(size, size);
        canvas.getContext("2d").drawImage(
          image,
          (image.width - side) / 2,
          (image.height - side) / 2,
          side,
          side,
          0,
          0,
          size,
          size
        );
        return await canvas.convertToBlob({ type: "image/webp", quality: 0.9 });
      } finally {
        image.close();
      }
    } catch {
      return cover;
    }
  }
  function trackKey(file) {
    return pathKey(file.absolute);
  }
  async function openAudioSource(file, mime, signal, root) {
    if (file.size === void 0 || file.size <= bufferedAudioLimit) {
      try {
        return await openMediaSource(file.absolute, mime, signal, root, true);
      } catch {
        signal.throwIfAborted();
      }
    }
    return openMediaSource(file.absolute, mime, signal, root);
  }
  function retainTrack(file, root, mime) {
    const key = trackKey(file);
    const existing = tracks.get(key);
    if (existing) {
      existing.refs++;
      return existing;
    }
    const controller = new AbortController();
    const track = { key, file, controller, refs: 1, root, mime };
    tracks.set(key, track);
    track.load = openAudioSource(file, mime, controller.signal, root).then(async (source) => {
      const tags = await readAudioTags(source, mime, controller.signal).catch(() => ({}));
      if (controller.signal.aborted) {
        releaseMediaSource(source);
        return;
      }
      const cover = await previewArtwork(tags.cover);
      if (controller.signal.aborted) {
        releaseMediaSource(source);
        return;
      }
      Object.assign(track, {
        title: tags.title || file.name.replace(/\.[^.]+$/, ""),
        artist: tags.artist,
        cover: cover && URL.createObjectURL(cover),
        url: source.url
      });
    }).catch(() => {
      if (!controller.signal.aborted) track.failed = true;
    });
    return track;
  }
  function releaseTrack(track) {
    if (--track.refs) return;
    tracks.delete(track.key);
    track.controller.abort();
    if (track.cover) URL.revokeObjectURL(track.cover);
    if (track.url) releaseMediaSource(track);
  }
  function syncProgress(force) {
    if (!snapshot.track || snapshot.track.pendingSeek !== void 0) return;
    const now = performance.now();
    if (!force && now - lastProgressAt < 200) return;
    lastProgressAt = now;
    publishProgress(audio.currentTime, Number.isFinite(audio.duration) ? audio.duration : 0);
  }
  function syncPlayback() {
    if (!snapshot.track) return;
    publish({ playing: !audio.paused && !audio.ended, failed: Boolean(snapshot.track.failed) });
    syncProgress(true);
  }
  async function recoverPlayback() {
    const { track } = snapshot;
    if (!track || track.recovering) return;
    if (!track.url.startsWith("blob:")) {
      track.recovering = true;
      track.pendingSeek ??= progress.current;
      audio.pause();
      try {
        const source = await bufferMediaSource(track.url, track.file.absolute, track.mime, track.controller.signal, track.root);
        if (track.controller.signal.aborted) {
          releaseMediaSource(source);
          return;
        }
        track.url = source.url;
        if (snapshot.track === track) audio.src = track.url;
        else track.pendingSeek = void 0;
        return;
      } catch {
        if (track.controller.signal.aborted) return;
      } finally {
        track.recovering = false;
      }
    }
    track.pendingSeek = void 0;
    track.failed = true;
    if (snapshot.track === track) syncPlayback();
  }
  function player() {
    if (!audio) {
      audio = new Audio();
      audio.preload = "metadata";
      for (const event of ["play", "pause", "ended"]) {
        audio.addEventListener(event, syncPlayback);
      }
      audio.addEventListener("timeupdate", () => syncProgress(false));
      audio.addEventListener("loadedmetadata", () => {
        const { track } = snapshot;
        if (!track?.url.startsWith("blob:") || track.pendingSeek === void 0 || audio.currentSrc !== track.url) return;
        const time = track.pendingSeek;
        track.pendingSeek = void 0;
        if (Number.isFinite(audio.duration)) audio.currentTime = Math.min(audio.duration, time);
        if (track.playRequested) void audio.play().catch(() => {
        });
        syncPlayback();
      });
      for (const event of ["durationchange", "seeked"]) audio.addEventListener(event, () => syncProgress(true));
      audio.addEventListener("error", recoverPlayback);
      audio.addEventListener("ended", () => {
        if (snapshot.track) snapshot.track.playRequested = false;
      });
    }
    return audio;
  }
  function stopMusic() {
    const { track } = snapshot;
    if (!track) return;
    track.playRequested = false;
    restorePreview = void 0;
    publish({ track: null, capsule: false, playing: false, failed: false });
    publishProgress(0, 0);
    lastProgressAt = -Infinity;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    releaseTrack(track);
  }
  function selectTrack(track) {
    if (snapshot.track === track) return;
    stopMusic();
    track.refs++;
    player().src = track.url;
    publish({ track });
  }
  function primeMusic(track) {
    if (!snapshot.track && track.url && !track.failed) selectTrack(track);
  }
  function toggleMusic(track) {
    if (!track?.url || track.failed) return;
    selectTrack(track);
    track.playRequested = track.recovering ? !track.playRequested : audio.paused;
    if (track.playRequested) void audio.play().catch(() => {
    });
    else audio.pause();
  }
  function seekMusic(track, time) {
    if (track !== snapshot.track || !Number.isFinite(time)) return;
    const duration = track.pendingSeek !== void 0 ? progress.duration : audio.duration;
    if (!Number.isFinite(duration) || duration <= 0) return;
    const current = Math.min(duration, Math.max(0, time));
    if (track.pendingSeek !== void 0 || !track.url.startsWith("blob:") && !mediaCanSeek(audio, current)) {
      track.pendingSeek = current;
      publishProgress(current, duration);
      if (!track.url.startsWith("blob:")) void recoverPlayback();
      return;
    }
    audio.currentTime = current;
    syncProgress(true);
  }
  function minimizeMusic(track, restore) {
    if (!track?.url || track.failed) return false;
    selectTrack(track);
    restorePreview = restore;
    publish({ capsule: true });
    return true;
  }
  function leaveMusicPreview(track) {
    queueMicrotask(() => {
      if (snapshot.track === track && !snapshot.capsule && track.refs === 1) stopMusic();
    });
  }
  function readMusicPlayback() {
    const track = snapshot.track;
    if (!track) return null;
    return {
      file: track.file?.absolute || track.key || "",
      currentTime: Number.isFinite(progress.current) ? progress.current : 0,
      duration: Number.isFinite(progress.duration) ? progress.duration : 0,
      playing: Boolean(snapshot.playing),
      paused: !snapshot.playing,
      muted: audio ? Boolean(audio.muted) : false,
      volume: audio && Number.isFinite(audio.volume) ? audio.volume : 1
    };
  }
  function seekMusicPlayback(info) {
    if (!info || typeof info !== "object") return;
    const track = snapshot.track;
    if (!track) return;
    const target = Number.isFinite(info.currentTime) ? info.currentTime : Number.isFinite(info.current) ? info.current : void 0;
    const apply = () => {
      if (snapshot.track !== track) return;
      if (typeof info.muted === "boolean" && audio) audio.muted = info.muted;
      if (Number.isFinite(info.volume) && audio) audio.volume = info.volume;
      if (target !== void 0 && target > 0) {
        if (audio && audio.readyState >= 1) seekMusic(track, target);
        else track.pendingSeek = target;
      }
      const wantPlay2 = info.playing === true || info.paused === false;
      if (wantPlay2 && audio && audio.paused && !track.playRequested) toggleMusic(track);
      else if (!wantPlay2 && audio && !audio.paused) toggleMusic(track);
    };
    if (audio && audio.readyState >= 1) {
      apply();
      return;
    }
    if (target !== void 0 && target > 0) track.pendingSeek = target;
    const wantPlay = info.playing === true || info.paused === false;
    if (wantPlay) track.playRequested = true;
    const startedAt = Date.now();
    const timer = setInterval(() => {
      if (snapshot.track !== track || !audio || audio.readyState >= 1 || Date.now() - startedAt > 6e3) {
        clearInterval(timer);
        apply();
      }
    }, 120);
  }
  var tracks, listeners, progressListeners, bufferedAudioLimit, emptyMusicProgress, audio, restorePreview, snapshot, progress, lastProgressAt;
  var init_music_player = __esm({
    "src/ui/music-player.js"() {
      init_inject_globals();
      init_media_source();
      init_audio_tags();
      init_navigation();
      tracks = /* @__PURE__ */ new Map();
      listeners = /* @__PURE__ */ new Set();
      progressListeners = /* @__PURE__ */ new Set();
      bufferedAudioLimit = 32 * 1024 ** 2;
      emptyMusicProgress = { current: 0, duration: 0 };
      snapshot = { track: null, capsule: false, playing: false, failed: false };
      progress = emptyMusicProgress;
      lastProgressAt = -Infinity;
    }
  });

  // src/ui/music-preview.js
  function useMusicMotion(target, active) {
    useEffect9(() => {
      if (!active) return;
      const element = target.current;
      let inView = false;
      function update() {
        element.toggleAttribute("data-dwe-motion", inView && !document.hidden);
      }
      const observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        update();
      });
      observer.observe(element.parentElement);
      document.addEventListener("visibilitychange", update);
      return () => {
        observer.disconnect();
        document.removeEventListener("visibilitychange", update);
        element.removeAttribute("data-dwe-motion");
      };
    }, [target, active]);
  }
  function Cover({ track, playing, children: children2 }) {
    const artwork = useRef8(null);
    useMusicMotion(artwork, playing);
    return h13(
      "div",
      { className: "dwe-music-cover", "data-playing": playing || void 0 },
      h13(
        "span",
        { ref: artwork, className: "dwe-music-artwork", "aria-hidden": true },
        track?.cover ? h13("img", { src: track.cover, alt: "", draggable: false }) : icon("music-default-cover", 85)
      ),
      children2
    );
  }
  function MusicTitle({ title, playing }) {
    const container = useRef8(null);
    const text = useRef8(null);
    const track = useRef8(null);
    const [scrollDuration, setScrollDuration] = useState8(0);
    useLayoutEffect8(() => {
      const element = container.current;
      function measure() {
        const width = Math.ceil(text.current.getBoundingClientRect().width);
        const gap = Number.parseFloat(getComputedStyle(text.current).fontSize) * 1.25;
        setScrollDuration(width > element.clientWidth + 1 ? (width + gap) / 34 : 0);
      }
      const observer = new ResizeObserver(measure);
      observer.observe(element);
      measure();
      return () => observer.disconnect();
    }, [title]);
    const scrolling = playing && scrollDuration > 0;
    useMusicMotion(track, scrolling);
    return h13(
      "div",
      { ref: container, className: "dwe-music-title", title, "data-scrolling": scrolling || void 0 },
      h13(
        "span",
        { ref: track, className: "dwe-music-title-track", style: { "--dwe-marquee-duration": scrollDuration + "s" } },
        h13("span", { ref: text }, title),
        scrolling && h13("span", { "aria-hidden": true }, title)
      )
    );
  }
  function MusicProgress({ track, active }) {
    const progress2 = useSyncExternalStore(
      active ? subscribeMusicProgress : subscribeInactive,
      active ? musicProgress : inactiveProgress
    );
    return h13(MediaProgress, { ...progress2, seek: (time) => seekMusic(track, time) });
  }
  function MusicDetails({ track, file, active, playing, capsule }) {
    return h13(
      "div",
      { className: "dwe-music-details" },
      h13(MusicTitle, { title: track?.title ?? file.name, playing }),
      !capsule && h13(
        "div",
        { className: "dwe-music-artist", title: track?.artist },
        track?.artist ? "By " + track.artist : "\u672A\u77E5\u827A\u672F\u5BB6"
      ),
      h13(MusicProgress, { track, active })
    );
  }
  function playButton(track, playing, capsule = false) {
    return mediaButton(
      playing ? capsule ? "capsulePause" : "musicPause" : "musicPlay",
      playing ? "\u6682\u505C" : "\u64AD\u653E",
      () => toggleMusic(track),
      "dwe-music-play",
      !track?.url || track.failed
    );
  }
  function MusicAction({ name, label, onClick, disabled }) {
    return h13("button", {
      type: "button",
      className: "dwe-tool dwe-music-action dwe-music-" + name + (name === "minimize" ? " dwe-preview-media-action" : ""),
      title: label,
      "aria-label": label,
      disabled,
      onClick
    }, icon(name === "restore" ? "preview-return-inline" : "music-" + name));
  }
  function MusicCard({ track, file, active, playing }) {
    const cardRef = useRef8(null);
    useLayoutEffect8(() => {
      const card = cardRef.current;
      const viewport = card.parentElement;
      const cover = card.querySelector(".dwe-music-cover");
      const details = card.querySelector(".dwe-music-details");
      const parts = [cover, details];
      const motion = matchMedia("(prefers-reduced-motion: no-preference)");
      let animations = [];
      function fit(animate) {
        const coverSize = card.clientWidth * 0.3003;
        const needed = coverSize + details.offsetHeight + parseFloat(getComputedStyle(card).gap);
        const horizontal = viewport.clientHeight <= needed;
        if (horizontal === card.hasAttribute("data-horizontal")) return;
        const first = animate && motion.matches && !document.documentElement.hasAttribute("data-dwe-motion-off") ? parts.map((part) => part.getBoundingClientRect()) : null;
        for (const animation of animations) animation.cancel();
        card.toggleAttribute("data-horizontal", horizontal);
        animations = first ? parts.map((part, index) => {
          const end = part.getBoundingClientRect();
          const dx = first[index].left - end.left;
          const dy = first[index].top - end.top;
          return part.animate([
            { transform: "translate(" + dx + "px," + dy + "px)" },
            { transform: "translate(0px, 0px)" }
          ], { duration: 220, easing: "cubic-bezier(.2,.7,.3,1)" });
        }) : [];
      }
      const observer = new ResizeObserver(() => fit(true));
      observer.observe(viewport);
      observer.observe(details);
      fit(false);
      return () => {
        observer.disconnect();
        for (const animation of animations) animation.cancel();
      };
    }, []);
    return h13(
      "div",
      { ref: cardRef, className: "dwe-music-card" },
      h13(Cover, { track, playing }, playButton(track, playing)),
      h13(MusicDetails, { track, file, active, playing }),
      track?.failed && h13("span", { className: "dwe-music-error", role: "status" }, "\u65E0\u6CD5\u9884\u89C8\u6B64\u97F3\u9891")
    );
  }
  function MusicPreview({ file, root, mime, onRestore, beforePresent, onReady }) {
    const [loaded, setLoaded] = useState8(null);
    const state = useSyncExternalStore(subscribeMusic, musicSnapshot);
    const key = trackKey(file);
    const track = loaded?.key === key ? loaded : null;
    const playback = state.track?.key === key ? state : null;
    useEffect9(() => {
      const entry = retainTrack(file, root, mime);
      let active = true;
      void entry.load.then(async () => {
        await beforePresent?.();
        if (!active) return;
        setLoaded(entry);
        primeMusic(entry);
      });
      return () => {
        active = false;
        releaseTrack(entry);
        leaveMusicPreview(entry);
      };
    }, [key, mime, root, beforePresent]);
    useEffect9(() => {
      if (track) onReady?.();
    }, [track, onReady]);
    if (playback?.capsule) return h13("p", { className: "dwe-preview-hint" }, "\u5355\u51FB\u4E00\u4E2A\u6587\u4EF6\u8FDB\u884C\u9884\u89C8");
    const minimize = onRestore && h13(MusicAction, {
      name: "minimize",
      label: "\u7F29\u5C0F\u4E3A\u97F3\u4E50\u80F6\u56CA",
      disabled: !track?.url || track.failed,
      onClick: () => minimizeMusic(track, onRestore)
    });
    return h13(
      react.Fragment,
      null,
      h13(
        "div",
        { className: "dwe-music-viewport" },
        h13(MusicCard, { track, file, active: Boolean(playback), playing: playback?.playing })
      ),
      minimize
    );
  }
  var h13, useEffect9, useLayoutEffect8, useRef8, useState8, useSyncExternalStore, subscribeInactive, inactiveProgress;
  var init_music_preview = __esm({
    "src/ui/music-preview.js"() {
      init_inject_globals();
      init_media_controls();
      init_interface_icon();
      init_music_player();
      ({ createElement: h13, useEffect: useEffect9, useLayoutEffect: useLayoutEffect8, useRef: useRef8, useState: useState8, useSyncExternalStore } = react);
      subscribeInactive = () => () => {
      };
      inactiveProgress = () => emptyMusicProgress;
    }
  });

  // src/ui/preview.js
  function PreviewCover({ file, root, label, start: start2 }) {
    const [resolvedSize, setResolvedSize] = useState9(void 0);
    const { absolute, name, size } = file;
    useEffect10(() => {
      if (size !== void 0) return;
      const controller = new AbortController();
      void disks.locate(absolute, controller.signal, root).then((result) => {
        if (!controller.signal.aborted) setResolvedSize(result.size);
      }, () => {
      });
      return () => controller.abort();
    }, [absolute, size, root]);
    return h14(
      "div",
      { className: "dwe-preview-cover" },
      h14(
        "div",
        { className: "dwe-cover-content" },
        h14(
          "div",
          { className: "dwe-cover-action" },
          fileIcon(file.name, "file", 36),
          h14("button", {
            type: "button",
            className: "dwe-cover-open",
            title: label,
            "aria-label": label,
            onClick: start2
          }, label)
        ),
        h14(
          "div",
          { className: "dwe-cover-details" },
          h14("div", { className: "dwe-cover-file", title: name }, name),
          h14("div", { className: "dwe-cover-size" }, formatSize(size ?? resolvedSize))
        )
      )
    );
  }
  function ImagePreview({ url, name, onError, onReady, onMediaSize }) {
    const scroll = useRef9(null);
    useMediaViewport(scroll);
    return h14(
      "div",
      { className: "dwe-image-scroll", ref: scroll, tabIndex: 0, "aria-label": "\u56FE\u7247\u9884\u89C8" },
      h14("img", {
        className: "dwe-image",
        src: url,
        alt: name,
        draggable: false,
        "data-dwe-zoom-surface": "",
        onLoad: ({ currentTarget: image }) => {
          onMediaSize?.(image.naturalWidth, image.naturalHeight);
          onReady?.();
        },
        onError
      })
    );
  }
  function Preview({
    file,
    root,
    openImmediately = false,
    confirmed = openImmediately,
    onConfirm,
    onRestore,
    sendQuote,
    pdfPosition,
    beforePresent,
    onReady,
    onMediaSize
  }) {
    const dot = file.name.lastIndexOf(".");
    const extension = dot > 0 ? file.name.slice(dot + 1).toLowerCase() : "";
    const mediaType = thumbnailType(file.name);
    if (mediaType?.startsWith("video/")) {
      return h14(VideoPreview, { file, root, mime: mediaType, onConfirm, beforePresent, onReady, onMediaSize });
    }
    const audio2 = audioType(file.name);
    if (audio2) {
      return h14(MusicPreview, { file, root, mime: audio2, onRestore, beforePresent, onReady });
    }
    return h14(FilePreview, {
      file,
      root,
      openImmediately,
      confirmed,
      onConfirm,
      extension,
      mime: mediaType,
      sendQuote,
      pdfPosition,
      beforePresent,
      onReady,
      onMediaSize
    });
  }
  function FilePreview({ file, root, openImmediately, confirmed, onConfirm, extension, mime, sendQuote, pdfPosition, beforePresent, onReady, onMediaSize }) {
    const [result, setResult] = useState9({ kind: "loading" });
    const isHtml = extension === "html" || extension === "htm";
    const definition = previewDefinitions.find((entry) => entry.extensions.includes(extension));
    const isOffice = officeExtensions.has(extension);
    const isDocument = extension === "pdf" || isOffice;
    const Body = previewBodies[definition?.id];
    const isMarkdown = isMarkdownFile(file.name) && !mime;
    const waiting = !isDocument && Boolean(Body) && !confirmed;
    const isText = !isHtml && !isDocument && !Body && !mime && !isMarkdown;
    const onQuote = sendQuote && ((selection) => sendQuote(file, selection));
    useEffect10(() => {
      if (waiting || isText || isOffice || isMarkdown) return;
      const controller = new AbortController();
      const signal = controller.signal;
      let objectUrl;
      let previewTicket;
      async function load() {
        try {
          if (isHtml || Body) {
            const data = await disks.readBytes(file.absolute, signal, root);
            await beforePresent?.();
            if (signal.aborted) return;
            if (isHtml) {
              objectUrl = URL.createObjectURL(new Blob([data], { type: "text/html" }));
              setResult({ kind: "html", url: objectUrl });
            } else {
              setResult({ kind: "vendor", Body, data });
            }
          } else {
            const read = isDocument ? disks.documentPreview : disks.imagePreview;
            const source = await read(file.absolute, signal, root);
            if (signal.aborted) {
              void disks.releasePreview(source.ticket);
              return;
            }
            previewTicket = source.ticket;
            if (!isDocument) await beforePresent?.();
            if (!signal.aborted) setResult({ kind: isDocument ? "pdf" : "image", source });
          }
        } catch {
          await beforePresent?.();
          if (!signal.aborted) setResult({ kind: "unavailable" });
        }
      }
      void load();
      return () => {
        controller.abort();
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        if (previewTicket) void disks.releasePreview(previewTicket);
      };
    }, [file.absolute, root, waiting, Body, isDocument, isHtml, isText, isOffice, isMarkdown, beforePresent]);
    useEffect10(() => {
      if (isMarkdown) return;
      if (waiting || result.kind === "vendor" || result.kind === "unavailable") onReady?.();
    }, [isMarkdown, waiting, result.kind, onReady]);
    if (isMarkdown) return h14(MarkdownFilePreview, {
      key: JSON.stringify([file.absolute, file.line, root]),
      file,
      root,
      standalone: openImmediately,
      onQuote,
      beforePresent,
      onReady
    });
    if (isText) return h14(TextFilePreview, {
      key: JSON.stringify([file.absolute, file.line, root]),
      file,
      root,
      standalone: openImmediately,
      onQuote,
      beforePresent,
      onReady
    });
    if (waiting) {
      const label = isHtml ? "\u6253\u5F00\u7F51\u9875\u9884\u89C8" : coverActions[definition?.id] ?? "\u67E5\u770B\u9884\u89C8";
      return h14(PreviewCover, { file, root, label, start: onConfirm });
    }
    if (isOffice) return h14(OfficePreview, {
      key: JSON.stringify([file.absolute, root]),
      file,
      root,
      standalone: openImmediately,
      onQuote,
      beforePresent,
      onReady
    });
    switch (result.kind) {
      case "html":
        return h14("iframe", {
          className: "dwe-html-preview",
          src: result.url,
          title: file.name,
          onLoad: onReady,
          sandbox: "allow-scripts",
          referrerPolicy: "no-referrer"
        });
      case "vendor":
        return h14(result.Body, {
          content: { kind: "bytes", data: result.data },
          resourceAddress: file.address,
          wrap: true,
          detailInitiallyOpen: openImmediately,
          detailToggleIcon: definition?.id === PREVIEW_IDS.archive ? icon("preview", 18) : void 0
        });
      case "pdf":
        return h14(PdfPreview, { source: result.source, standalone: openImmediately, position: pdfPosition, beforePresent, onReady });
      case "image":
        return h14(ImagePreview, {
          url: result.source.url,
          name: file.name,
          onReady,
          onMediaSize,
          onError: () => setResult({ kind: "unavailable" })
        });
      case "unavailable":
        return h14(PreviewUnavailable, { standalone: openImmediately });
      default:
        return h14(
          "p",
          { className: "dwe-preview-hint", role: "status" },
          isDocument ? "\u6B63\u5728\u52A0\u8F7D\u6587\u6863\u2026" : "\u6B63\u5728\u8BFB\u53D6\u6587\u4EF6\u2026"
        );
    }
  }
  var h14, useEffect10, useRef9, useState9, coverActions, PreviewBoundary;
  var init_preview = __esm({
    "src/ui/preview.js"() {
      init_inject_globals();
      init_views();
      init_document_types();
      init_thumbnail_types();
      init_workspace();
      init_preview_unavailable();
      init_pdf_preview();
      init_office_preview();
      init_preview_zoom();
      init_text_preview();
      init_markdown_preview();
      init_markdown();
      init_file_size();
      init_video_preview();
      init_music_preview();
      init_audio_types();
      init_file_icon();
      init_interface_icon();
      ({ createElement: h14, useEffect: useEffect10, useRef: useRef9, useState: useState9 } = react);
      coverActions = {
        [PREVIEW_IDS.archive]: "\u89E3\u538B\u9884\u89C8",
        [PREVIEW_IDS.model]: "\u67E5\u770B\u6A21\u578B",
        [PREVIEW_IDS.font]: "\u67E5\u770B\u5B57\u6837",
        [PREVIEW_IDS.subtitle]: "\u67E5\u770B\u5B57\u5E55",
        [PREVIEW_IDS.toml]: "\u67E5\u770B\u914D\u7F6E",
        [PREVIEW_IDS.vcd]: "\u67E5\u770B\u6CE2\u5F62",
        [PREVIEW_IDS.jcamp]: "\u67E5\u770B\u5149\u8C31",
        [PREVIEW_IDS.kicad]: "\u67E5\u770B\u7535\u8DEF\u56FE",
        [PREVIEW_IDS.ihex]: "\u67E5\u770B\u56FA\u4EF6",
        [PREVIEW_IDS.dfu]: "\u67E5\u770B\u56FA\u4EF6"
      };
      PreviewBoundary = class extends react.Component {
        state = { failed: false };
        static getDerivedStateFromError() {
          return { failed: true };
        }
        componentDidCatch() {
          this.props.onReady?.();
        }
        render() {
          return this.state.failed ? h14(PreviewUnavailable, { standalone: this.props.standalone }) : this.props.children;
        }
      };
    }
  });

  // src/ui/styles.js
  var explorerCss;
  var init_styles = __esm({
    "src/ui/styles.js"() {
      init_inject_globals();
      explorerCss = `
body {
  --dwe-panel-inset: 10px;
  --dwe-ui-radius: 8px;
  --dwe-tool-size: 28px;
  --dwe-fullscreen-rail: calc(var(--dwe-tool-size) + 24px);
  --dwe-tool-background: #fff;
  --dwe-tool-hover: #e1e3e8;
  --dwe-tool-active: #f1f3f5;
  --dwe-toolbar-icon: #61666b;
  --dwe-toolbar-icon-disabled: #adb2b8;
  --dwe-file-shortcut-background: #fff;
  --dwe-file-shortcut-marker: #c7cbd4;
  --dwe-file-shortcut-active: #e1e3e8;
  --dwe-preview-loading-surface: #fff;
  --dwe-file-shortcut-border: #e0e0e0;
  --dwe-floating-tool-fill: 20%;
  --dwe-floating-tool-blur: 3px;
  --dwe-preview-tool-color: var(--dsw-alias-label-primary, #212529);
  --dwe-file-menu-surface: #f8f9fa;
  --dwe-floating-tool-shadow: 0 1px 2px #0f172a1a, 0 2px 8px #0f172a0f;
  --dwe-file-row-size: 28px;
  --dwe-file-icon-size: 16px;
  --dwe-file-icon-inset: calc((var(--dwe-file-row-size) - var(--dwe-file-icon-size)) / 2);
  --dwe-hover-delay: 50ms;
  --dwe-line: var(--dsw-alias-border-l3, color-mix(in srgb, currentColor 14%, transparent));
  --dwe-hairline: var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.04));
  --dwe-tint: color-mix(in srgb, currentColor 5%, transparent);
  --dwe-path-surface: #f1f3f5;
  --dwe-path-muted: #92959e;
  --dwe-path-hover-muted: #6e7076;
  --dwe-hover: color-mix(in srgb, currentColor 8%, transparent);
  --dwe-accent: var(--dsw-alias-button-info-fill, #4176E6);
  --dwe-accent-hover: var(--dsw-alias-button-info-hover, #5686FE);
  --dwe-icon-ink: currentColor;
  --dwe-media-hue: 260;
  --dwe-media-collapse-delay: 1s;
  --dwe-media-light: oklch(.988 .008 var(--dwe-media-hue));
  --dwe-video-ink: oklch(from #4f3422 l c var(--dwe-media-hue));
  --dwe-video-overlay-ink: oklch(.15 .021 var(--dwe-media-hue));
  --dwe-music-ink-source: #4f3422;
  --dwe-music-control-source: #edebeb;
  --dwe-music-secondary-source: #7e7472;
  --dwe-music-track-source: #e8ddd9;
  --dwe-media-header-ink-source: var(--dsw-alias-label-primary, #212529);
  --dwe-preview-tab-active: #f1f3f5;
  --dwe-media-action-hover-source: #270700;
  --dwe-music-surface: var(--dwe-media-light);
  --dwe-music-ink: oklch(from var(--dwe-music-ink-source) l c var(--dwe-media-hue));
  --dwe-music-secondary: oklch(from var(--dwe-music-secondary-source) l c var(--dwe-media-hue));
  --dwe-music-control: oklch(from var(--dwe-music-control-source) l c var(--dwe-media-hue));
  --dwe-seek-track: oklch(from var(--dwe-music-track-source) l c var(--dwe-media-hue));
  --dwe-music-control-hover: oklch(from color-mix(in srgb, var(--dwe-music-control-source) 87%, var(--dwe-music-ink-source)) l c var(--dwe-media-hue));
  --dwe-shadow-xs: 0 1px 4px rgb(0 0 0 / 24%);
  --dwe-shadow-sm: 0 2px 8px rgb(0 0 0 / 24%);
  --dwe-shadow-md: 0 4px 16px rgb(0 0 0 / 20%);
  --dwe-shadow-lg: 0 8px 32px rgb(0 0 0 / 26%);
}
body[data-ds-dark-theme] {
  --dwe-tool-background: var(--dsw-alias-bg-base, #151517);
  --dwe-tool-hover: #30333a;
  --dwe-tool-active: #26282e;
  --dwe-toolbar-icon: #c0c2c4;
  --dwe-toolbar-icon-disabled: #64696e;
  /* Reflect the light palette's OKLab lightness differences around the dark surface. */
  --dwe-file-shortcut-background: #222225;
  --dwe-file-shortcut-marker: #676b74;
  --dwe-file-shortcut-active: #35373e;
  --dwe-preview-loading-surface: #222225;
  --dwe-file-shortcut-border: #39393c;
  --dwe-preview-tool-color: var(--dsw-alias-label-primary, #eee);
  --dwe-file-menu-surface: #303136;
  --dwe-floating-tool-shadow: 0 1px 2px #00000080, 0 2px 10px #00000073;
  --dwe-path-surface: var(--dsw-alias-interactive-bg-active, #30343b);
  --dwe-path-hover-muted: var(--dsw-alias-label-secondary, #b6b8c1);
  --dwe-icon-muted: #aaa4a1;
  --dwe-icon-highlight: #272321;
  --dwe-icon-star-edge: #ffd0a0;
  --dwe-music-ink-source: #efdad0;
  --dwe-music-control-source: #433631;
  --dwe-music-secondary-source: #baaaa3;
  --dwe-music-track-source: #53433d;
  --dwe-media-header-ink-source: var(--dsw-alias-label-primary, #eee);
  --dwe-preview-tab-active: var(--dsw-alias-interactive-bg-active, #30343b);
  --dwe-media-action-hover-source: var(--dsw-alias-label-primary, #eee);
  --dwe-music-surface: oklch(from #292323 l c var(--dwe-media-hue));
  --dwe-shadow-xs: 0 1px 4px rgb(0 0 0 / 55%);
  --dwe-shadow-sm: 0 2px 8px rgb(0 0 0 / 55%);
  --dwe-shadow-md: 0 4px 16px rgb(0 0 0 / 50%);
  --dwe-shadow-lg: 0 8px 32px rgb(0 0 0 / 58%);
}
[data-dwe-sidebar-handoff] {
  grid-template-columns: var(--dwe-handoff-columns) !important;
  transition: none !important;
}
[data-dwe-sidebar-track-instant],
[data-dwe-sidebar-handoff] [data-sidebar-right-panel] :is([data-dockkit-host='dock'], [data-dockkit-empty], [data-dockkit-divider]),
:root[data-dwe-motion-off] [data-sidebar-right-panel] :is([data-dockkit-host='dock'], [data-dockkit-empty], [data-dockkit-divider]) {
  transition: none !important;
}
[data-dwe-sidebar-conversation-lock] {
  box-sizing: border-box;
  inline-size: var(--dwe-sidebar-conversation-width) !important;
  min-inline-size: 0 !important;
  max-inline-size: none !important;
}
[data-dwe-sidebar-conversation-fade]::view-transition { pointer-events: none; }
[data-dwe-sidebar-conversation-fade]::view-transition-group(root) { animation: none; }
[data-dwe-sidebar-conversation-fade]::view-transition-old(root),
[data-dwe-sidebar-conversation-fade]::view-transition-new(root) {
  inline-size: auto;
  block-size: auto;
  inset: 0 auto auto 0;
  mix-blend-mode: plus-lighter;
}
[data-dwe-sidebar-conversation-fade]::view-transition-old(root) {
  animation: dwe-conversation-fade-out 220ms ease-in-out both;
}
[data-dwe-sidebar-conversation-fade]::view-transition-new(root) {
  animation: dwe-conversation-fade-in 220ms ease-in-out both;
}
@keyframes dwe-conversation-fade-out { from { opacity: 1; } to { opacity: 0; } }
@keyframes dwe-conversation-fade-in { from { opacity: 0; } to { opacity: 1; } }
.dwe-guide-entry {
  display: flex; box-sizing: border-box; width: 100%; max-width: 380px;
  min-height: 56px; overflow: hidden;
  border: .5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsl-guide-entry-radius, 20px);
  background: var(--dsw-alias-bg-layer-1);
}
.dwe-guide-entry > button {
  display: flex; align-items: center; border: 0; background: transparent;
  color: var(--dsw-alias-label-primary); font: inherit; cursor: pointer;
}
.dwe-guide-entry > button:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dwe-guide-entry > button:focus-visible { outline: 2px solid currentColor; outline-offset: -3px; }
.dwe-guide-entry .dwe-guide-main {
  flex: 1; min-width: 0; gap: 14px; padding: 14px 20px; text-align: start;
}
.dwe-guide-entry svg { flex: none; }
.dwe-guide-copy { display: grid; gap: 3px; min-width: 0; line-height: 1.4; }
.dwe-guide-title, .dwe-guide-description { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.dwe-guide-title { font-size: 14px; }
.dwe-guide-description { font-size: 11px; color: var(--dsw-alias-label-tertiary); }
.dwe-guide-entry .dwe-guide-computer {
  flex: 0 0 56px; justify-content: center; padding: 0;
  border-inline-start: .5px solid var(--dsw-alias-border-l3);
}
.dwe-guide-compat-computer {
  align-self: stretch; display: grid; place-items: center; flex: 0 0 48px; padding: 0;
  border: 0; border-inline-start: .5px solid var(--dwe-line); border-radius: 0 12px 12px 0;
  color: inherit; background: transparent; cursor: pointer;
}
.dwe-guide-compat-computer:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dwe-guide-compat-computer:focus-visible { outline: 2px solid currentColor; outline-offset: -3px; }
.dwe-conversation-drop {
  position: fixed; inset: 0; z-index: calc(var(--dsh-dockkit-float-layer, 60) - 1);
  display: grid; box-sizing: border-box; padding: 0 6px 6px 3px;
  --dwe-drop-blue: var(--dwe-accent, #4176E6);
  pointer-events: none; user-select: none;
}
.dwe-conversation-drop-area, .dwe-path-drop-frame { border-radius: 15px; }
.dwe-conversation-drop-area[hidden] { display: none; }
.dwe-preview-page-drop { padding: 3px; }
.dwe-preview-page-drop[data-dwe-floating-drop] { position: absolute; z-index: 5; }
.dwe-parked-preview-surfaces {
  position: fixed; inset: 0 auto auto -10000px; visibility: hidden; pointer-events: none;
}
.dwe-parked-preview-surfaces > .dwe-preview-surface {
  width: var(--dwe-parked-width, 1px); height: var(--dwe-parked-height, 1px);
}
.dwe-conversation-drop-area {
  position: relative; display: grid; place-items: center; padding: 24px;
  overflow: hidden;
  background: color-mix(in srgb, var(--dsw-alias-bg-base, Canvas) 38%, transparent);
  backdrop-filter: blur(7.5px); color: var(--dwe-drop-blue);
  text-align: center; font-size: 24px;
}
.dwe-conversation-drop-area::before {
  content: ''; position: absolute; inset: 0; border: 4px solid var(--dwe-drop-blue); border-radius: inherit;
}
.dwe-conversation-drop[data-dwe-drop-active] .dwe-conversation-drop-area::before { border-width: 8px; }
.dwe-conversation-drag-icon {
  position: fixed; top: 0; left: 0; width: 40px; height: 40px;
  z-index: 2147483647; pointer-events: none;
  display: grid; place-items: center; border-radius: 8px;
  background: var(--dsw-alias-bg-base, Canvas); box-shadow: var(--dwe-shadow-sm);
  transform: translate3d(clamp(0px, var(--dwe-drag-x), 100vw - 44px), clamp(0px, var(--dwe-drag-y), 100vh - 44px), 0);
}
.dwe-conversation-drag-icon[hidden] { display: none; }
.dwe-sidebar-tab-drag {
  position: fixed; top: 0; left: 0; z-index: 2147483647;
  display: grid; place-items: center; width: 36px; height: 36px;
  border-radius: 9px; pointer-events: none; user-select: none;
  color: var(--dsw-alias-label-primary, CanvasText);
  background: var(--dsw-alias-bg-base, Canvas);
  box-shadow: var(--dwe-shadow-sm);
  transform: translate3d(clamp(0px, var(--dwe-drag-x), 100vw - 40px), clamp(0px, var(--dwe-drag-y), 100vh - 40px), 0);
}
.dwe-sidebar-tab-drag > :is(svg, img) { width: 22px; height: 22px; object-fit: contain; }
.dwe-float-dock-drag {
  width: var(--dwe-tool-size); height: var(--dwe-tool-size);
  background: none; box-shadow: none;
  will-change: transform;
}
.dwe-float-dock-drag-face {
  display: grid; place-items: center; box-sizing: border-box; width: 100%; height: 100%;
  border: 1px solid var(--dwe-file-shortcut-border); border-radius: var(--dwe-ui-radius);
  background: var(--dwe-file-shortcut-background); box-shadow: var(--dwe-shadow-sm);
  scale: 1;
}
.dwe-float-dock-drag-face > svg { width: var(--dwe-file-icon-size); height: var(--dwe-file-icon-size); }
.dwe-float-dock-drag[data-dwe-shortcut-open-zone] > .dwe-float-dock-drag-face { scale: 2; }
@media (prefers-reduced-motion: no-preference) {
  .dwe-float-dock-drag-face { transition: scale 180ms ease-out; }
  @starting-style {
    .dwe-float-dock-drag[data-dwe-shortcut-open-zone] > .dwe-float-dock-drag-face { scale: 1; }
  }
}
.dwe-shortcut-drop-label {
  position: absolute; right: calc(100% + 19px); top: 50%; translate: 0 -50%;
  padding: 4px 8px; border: 1px solid var(--dwe-line); border-radius: 6px;
  background: var(--dwe-file-shortcut-background); box-shadow: var(--dwe-floating-tool-shadow);
  font-size: 12px; line-height: 18px; white-space: nowrap;
}
.dwe-shortcut-drop-label:empty { display: none; }
[data-dwe-shortcut-label-right] > .dwe-shortcut-drop-label { left: calc(100% + 19px); right: auto; }
.dwe-shortcut-release-stage {
  position: fixed; inset: 0; z-index: 2147483647; pointer-events: none;
}
.dwe-shortcut-release-panel, .dwe-shortcut-release-icon {
  position: absolute; top: 0; left: 0; transform-origin: center;
  will-change: transform, opacity;
}
.dwe-shortcut-release-panel { background: var(--dwe-preview-loading-surface); transform-origin: 0 0; }
.dwe-shortcut-release-panel[data-dwe-window] { border-radius: 15px; }
.dwe-shortcut-release-icon { width: 40px; height: 40px; object-fit: contain; }
[data-dwe-shortcut-drop] { outline: 2px solid var(--dwe-accent); outline-offset: -2px; }
.dwe-float-dock-drag[data-opened] > .dwe-float-dock-drag-face { background-color: var(--dwe-file-shortcut-active); }
[data-dwe-shortcut-flight-target] { visibility: hidden; }
.dwe-preview-shortcut-flight {
  position: fixed; top: 0; left: 0; z-index: 2147483647; overflow: hidden;
  box-sizing: border-box; outline: 1px solid transparent; outline-offset: -1px; pointer-events: none;
}
.dwe-preview-shortcut-flight > * { position: absolute; top: 0; left: 0; }
.dwe-preview-shortcut-flight > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dwe-preview-file-shortcut-flight { overflow: visible; outline: 0; }
.dwe-preview-file-shortcut-flight > * { transform-origin: 0 0; }
.dwe-preview-file-shortcut-flight > div {
  box-sizing: border-box; outline: 1px solid transparent; outline-offset: -1px;
}
:is([data-dwe-mouse-gesture-tracking], [data-dwe-preview-dragging],
  [data-dwe-explorer-file-drag], [data-dwe-desktop-preview-drag], [data-dwe-conversation-file-drag])
  :is(iframe, webview, object, embed) { pointer-events: none !important; }
.dwe-mouse-gesture {
  position: fixed; inset: 0; z-index: 2147483647;
  display: grid; place-items: center; pointer-events: none; user-select: none;
}
.dwe-mouse-gesture-trail {
  position: absolute; inset: 0; width: 100%; height: 100%;
  fill: none; stroke: var(--dwe-accent, #3262E9); stroke-width: 6px; stroke-linecap: round; stroke-linejoin: round;
}
.dwe-mouse-gesture[data-stable-click] .dwe-mouse-gesture-trail { visibility: hidden; }
.dwe-mouse-gesture[data-finished] .dwe-mouse-gesture-trail {
  animation: dwe-mouse-gesture-trail-fade 220ms ease-out forwards;
}
@keyframes dwe-mouse-gesture-trail-fade { to { opacity: 0; } }
.dwe-mouse-gesture-badge {
  position: absolute; left: var(--dwe-gesture-badge-x); top: var(--dwe-gesture-badge-y);
  transform: translate(-50%, -50%);
  display: none; flex-direction: column; align-items: center; justify-content: center;
  width: 112px; height: 112px; gap: 8px; border-radius: 20px;
  background: rgb(0 0 0 / 74%); color: white; font-size: 14px; font-weight: 600; line-height: 1.25;
}
.dwe-mouse-gesture[data-action] .dwe-mouse-gesture-badge { display: flex; }
:root[data-dwe-motion-off] .dwe-mouse-gesture-trail { visibility: hidden; animation: none; }
@media (prefers-reduced-motion: no-preference) {
  :root[data-dwe-motion-off] .dwe-mouse-gesture[data-action] .dwe-mouse-gesture-badge {
    animation: dwe-mouse-gesture-badge-fade 400ms ease-out both;
  }
}
@keyframes dwe-mouse-gesture-badge-fade {
  0%, 100% { opacity: 0; }
  20%, 75% { opacity: 1; }
}
.dwe-mouse-gesture-badge svg {
  --dwe-icon-ink: #fff;
  width: 46px; height: 46px;
}
.dwe-host { height: 100%; min-height: 0; min-width: 0; }
/* Keep the native pane and tab record while giving the preview its own fixed slot. */
[data-dockkit-strip-tabs] > [data-dockkit-tab]:has([data-dwe-preview-window-title]),
[data-dockkit-strip-tabs] > :not([data-dockkit-tab], [data-dockkit-caret]):has(+ [data-dockkit-tab]:has([data-dwe-preview-window-title])),
[data-dockkit-strip-tabs] > [data-dockkit-tab]:has([data-dwe-preview-window-title]):first-child + :not([data-dockkit-tab], [data-dockkit-caret]) {
  display: none !important;
}
.dwe [data-dwe-tool="delete"]:not(:disabled) { color: var(--dsw-alias-state-error-primary, #b83540); }
[data-dockkit-strip]:has([data-dockkit-tab][aria-selected="true"] [data-dwe-tab-title]) {
  --dsh-dockkit-strip-inline-start: var(--dwe-panel-inset);
}
[data-dockkit-strip]:has([data-dockkit-tab][aria-selected="true"] [data-dwe-tab-title])
  :is([data-dockkit-add-tab], [data-dockkit-split-button], [data-dockkit-strip-chrome] button),
[data-dockkit-tab]:has([data-dwe-tab-title]) [data-dockkit-tab-close] { border-radius: var(--dwe-ui-radius); }
[data-dockkit-tab]:has([data-dwe-tab-title]) {
  flex-shrink: 0; min-inline-size: calc(5em + 59px); max-inline-size: max(170px, calc(5em + 59px));
  box-sizing: border-box; block-size: var(--dwe-file-row-size);
  padding-inline: var(--dwe-file-icon-inset) 27px; border-radius: var(--dwe-ui-radius);
}
[data-dockkit-tab][aria-selected]:has([data-dwe-workspace-fold]) {
  transition: min-inline-size var(--dwe-workspace-tab-duration, 0s) ease,
    max-inline-size var(--dwe-workspace-tab-duration, 0s) ease,
    padding-inline-end var(--dwe-workspace-tab-duration, 0s) ease;
}
@media (prefers-reduced-motion: no-preference) {
  :root:not([data-dwe-motion-off]) [data-dockkit-tab]:has([data-dwe-workspace-fold]) { --dwe-workspace-tab-duration: 140ms; }
}
[data-dockkit-tab][aria-selected="false"]:has([data-dwe-workspace-fold]) {
  min-inline-size: var(--dwe-file-row-size); max-inline-size: var(--dwe-file-row-size);
  padding-inline-end: var(--dwe-file-icon-inset);
}
[data-dockkit-tab][aria-selected="false"]:has([data-dwe-workspace-fold]):is(:hover:not([data-dwe-tab-wait]), :focus-visible, :has(:focus-visible)) {
  min-inline-size: min(calc(5em + 59px), var(--dwe-tab-fit-width, 100vw));
  max-inline-size: min(max(170px, calc(5em + 59px)), var(--dwe-tab-fit-width, 100vw));
  padding-inline-end: 27px;
}
[data-dockkit-tab][aria-selected="false"]:has([data-dwe-workspace-fold]) [data-dockkit-tab-close] {
  visibility: hidden; transition: visibility 0s;
}
[data-dockkit-tab][aria-selected="false"]:has([data-dwe-workspace-fold]):is(:hover:not([data-dwe-tab-wait]), :focus-visible, :has(:focus-visible)) [data-dockkit-tab-close] {
  visibility: visible; transition-delay: var(--dwe-workspace-tab-duration, 0s);
}
[data-dockkit-tab][aria-selected="false"]:has([data-dwe-workspace-fold]):hover:not(:focus-visible, :has(:focus-visible)) {
  transition-delay: var(--dwe-hover-delay);
}
[data-dockkit-tab][aria-selected="false"]:has([data-dwe-workspace-fold]):hover:not(:focus-visible, :has(:focus-visible)) [data-dockkit-tab-close] {
  transition-delay: calc(var(--dwe-hover-delay) + var(--dwe-workspace-tab-duration, 0s));
}
[data-dockkit-strip-tabs]:has(> [aria-selected="false"][data-dwe-tab-snap]) {
  scroll-snap-type: x mandatory;
  scroll-padding-inline-end: var(--dwe-left-expansion-inset, 0px);
}
[data-dwe-tab-snap] { scroll-snap-align: end; }
[data-dockkit-strip-tabs][data-dockkit-strip-scroll]:has(> [data-dwe-tab-expand-left]) { mask-image: none; }
[data-dockkit-strip-tabs][data-dockkit-strip-scroll~="start"]:has(> [data-dwe-tab-expand-left]) {
  mask-image: linear-gradient(to right, transparent, black 24px);
}
[data-dockkit-tab]:has([data-dwe-tab-title]) > [data-dockkit-tab-title] { mask-image: none; }
[data-dockkit-tab][aria-selected]:has([data-dwe-workspace-fold]):is(:hover, :focus-within, [aria-selected="true"]) > [data-dockkit-tab-title] {
  mask-image: none;
}
[data-dwe-tab-title] {
  display: flex; align-items: center; gap: 5px; min-inline-size: 0; max-inline-size: 100%;
}
[data-dwe-workspace-tab] { min-inline-size: var(--dwe-file-icon-size); }
[data-dwe-tab-title] svg { flex: none; }
[data-dwe-tab-title] > span { min-inline-size: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dwe {
  --dwe-rule-inset: var(--dwe-panel-inset);
  --dwe-blue: var(--dwe-accent, #4176E6);
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  height: 100%;
  overflow: hidden;
  font-size: 13px;
  container-type: inline-size;
}
.dwe-folder { position: relative; display: flex; flex-direction: column; flex: 1 1 0; min-height: 0; }
.dwe[data-preview-open] {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: minmax(min(var(--dwe-folder-min, 123px), 48%), var(--dwe-upper)) 0 minmax(min(72px, 44%), var(--dwe-lower));
}
.dwe[data-workspace-mode] { --dwe-folder-min: 155px; }
.dwe-divider {
  position: relative; z-index: 2; align-self: center; height: 8px; box-sizing: border-box;
  cursor: row-resize; user-select: none; touch-action: none;
  background: linear-gradient(var(--dwe-line), var(--dwe-line)) center / 100% 1px no-repeat;
}
.dwe-divider:focus-visible {
  outline: none; background-image: linear-gradient(var(--dsw-alias-label-tertiary, #7A7A7A), var(--dsw-alias-label-tertiary, #7A7A7A));
}
.dwe-toolbar, .dwe-preview-bar {
  display: flex; flex: none; align-items: center; gap: 6px;
  padding: 3px var(--dwe-panel-inset); min-width: 0; border-bottom: 1px solid transparent;
}
.dwe-toolbar, .dwe-status-bar {
  background-image: linear-gradient(var(--dwe-hairline), var(--dwe-hairline));
  background-repeat: no-repeat; background-origin: border-box;
  background-size: calc(100% - 2 * var(--dwe-rule-inset)) 1px; background-position: center bottom;
}
.dwe-address-bar { display: flex; min-width: 0; flex: none; align-items: center; gap: 3px; padding: 5px var(--dwe-panel-inset) 0; }
.dwe-toolbar { justify-content: space-between; gap: 4px; overflow-x: auto; scrollbar-width: none; }
.dwe-toolbar-navigation > .dwe-tool > .dwe-interface-icon { scale: .8; }
.dwe :is(.dwe-toolbar .dwe-tool:not([data-dwe-tool="delete"]), .dwe-favorites-tool) .dwe-interface-icon {
  color: var(--dwe-toolbar-icon); --dwe-icon-ink: currentColor;
}
.dwe .dwe-toolbar .dwe-tool:not([data-dwe-tool="delete"]):disabled { opacity: 1; }
.dwe .dwe-toolbar .dwe-tool:not([data-dwe-tool="delete"]):disabled .dwe-interface-icon { color: var(--dwe-toolbar-icon-disabled); }
.dwe .dwe-toolbar .dwe-tool:disabled .dwe-expanding-label { opacity: .4; }
.dwe-nav { display: flex; align-items: center; gap: 2px; flex: none; }
.dwe-v-divider { flex: 0 0 1px; height: 15px; margin-inline: 3px; background: var(--dwe-line); }
.dwe button {
  font: inherit; color: inherit; border: 0; background: transparent; cursor: default;
}
.dwe :where(button) { border-radius: var(--dwe-ui-radius); }
.dwe button:focus-visible { outline: 2px solid var(--dwe-blue); outline-offset: -2px; }
.dwe-tool {
  box-sizing: border-box; width: var(--dwe-tool-size); height: var(--dwe-tool-size); flex: 0 0 var(--dwe-tool-size);
  display: grid; place-items: center; padding: 0; border-radius: var(--dwe-ui-radius);
}
.dwe-interface-icon { display: block; flex: none; }
body[data-ds-dark-theme] [data-dwe-interface-icon="file-folder-workspace"] > path { fill: #c4c4c4; }
body[data-ds-dark-theme] [data-dwe-interface-icon="file-folder-workspace"] > rect { fill: #646464; }
body:has(.dwe-sidebar-header-controls:not([hidden]) > [data-dwe-sidebar-toggle-proxy]:not([hidden]))
  :is([data-dwe-header-proxied], [data-dockkit-split-control]:has([data-dwe-header-proxied])) {
  visibility: hidden !important;
  pointer-events: none;
}
body:has(.dwe-sidebar-header-controls:not([hidden]) > [data-dwe-sidebar-toggle-proxy]:not([hidden]))
  [data-sidebar-right-expand][data-dwe-header-proxied] { display: none !important; }
[data-dwe-wide-tabs] { position: relative; }
[data-dwe-wide-tabs] > [data-dockkit-split-control]:has([data-dwe-header-proxied]),
[data-dwe-wide-tabs] > [data-dockkit-split-button][data-dwe-header-proxied],
[data-dwe-wide-tabs] > [data-dockkit-strip-chrome]:has([data-dwe-header-proxied]):not(:has(button:not([data-dwe-header-proxied]))) {
  position: absolute; inset-inline-end: 0; inline-size: max-content;
  visibility: hidden; pointer-events: none;
}
[data-conversation-header-corner][data-dwe-shortcut-offset] {
  position: relative; align-self: stretch;
  padding-inline-end: var(--dwe-tool-size);
  margin-inline-end: -20px;
}
.dwe-sidebar-header-controls {
  position: fixed; z-index: calc(var(--dsh-dockkit-float-layer, 60) - 1);
  top: var(--dwe-shortcut-top, 8px); right: var(--dwe-shortcut-right, 8px); width: var(--dwe-tool-size);
  display: flex; flex-direction: column; align-items: center; gap: 3px;
}
.dwe-sidebar-header-controls[data-dwe-shortcut-backdrop]::before,
.dwe-sidebar-header-controls[data-dwe-shortcut-backdrop]::after {
  content: ''; position: fixed; z-index: -1; pointer-events: none;
  left: var(--dwe-shortcut-backdrop-left, auto); right: var(--dwe-shortcut-backdrop-edge, var(--dwe-shortcut-backdrop-right));
  top: var(--dwe-shortcut-backdrop-top);
  height: var(--dwe-shortcut-backdrop-height);
  width: var(--dwe-shortcut-backdrop-span, var(--dwe-shortcut-backdrop-available));
  opacity: var(--dwe-shortcut-backdrop-opacity, 0); visibility: var(--dwe-shortcut-backdrop-visibility, hidden);
}
.dwe-sidebar-header-controls[data-dwe-shortcut-backdrop]::before {
  backdrop-filter: blur(6px);
}
:is(.dwe-sidebar-header-controls, .dwe-preview-float-backdrop) {
  --dwe-shortcut-tint: #fff;
  --dwe-shortcut-tint-near: var(--dsw-specific-sidebar-fill, var(--dwe-shortcut-tint));
  --dwe-shortcut-tint-strength: .4;
}
body[data-ds-dark-theme] :is(.dwe-sidebar-header-controls, .dwe-preview-float-backdrop) {
  --dwe-shortcut-tint: var(--dwe-conversation-backdrop-color, var(--dsw-alias-bg-base, #151517));
}
.dwe-sidebar-header-controls[data-dwe-shortcut-backdrop]::after {
  width: min(var(--dwe-shortcut-backdrop-span, var(--dwe-shortcut-backdrop-available)), clamp(220px, 30vw, 420px));
  background: linear-gradient(var(--dwe-shortcut-backdrop-direction, to right) in srgb,
    rgb(from var(--dwe-shortcut-tint) r g b / 1), rgb(from var(--dwe-shortcut-tint-near) r g b / 1));
  mask-image: linear-gradient(var(--dwe-shortcut-backdrop-direction, to right), transparent,
    rgb(from var(--dwe-shortcut-tint) 0 0 0 / calc(alpha * var(--dwe-shortcut-tint-strength))));
}
.dwe-sidebar-header-controls[data-dwe-shortcut-backdrop]:is(
  :has(> .dwe-preview-float-dock[data-dwe-shortcut-labels-open]), :has(> .dwe-preview-float-dock > [data-dwe-shortcut-keyboard-focus])
):not(:has(> .dwe-preview-float-dock > [data-dwe-float-dragging])):has(
  > .dwe-preview-float-dock > .dwe-float-dock-slot > .dwe-float-dock-button:not([data-dwe-shortcut-flight-target])
) {
  --dwe-shortcut-backdrop-opacity: 1;
  --dwe-shortcut-backdrop-visibility: visible;
  --dwe-shortcut-backdrop-hide-delay: 0s;
}
@media (prefers-reduced-motion: no-preference) {
  .dwe-sidebar-header-controls[data-dwe-shortcut-backdrop]::before,
  .dwe-sidebar-header-controls[data-dwe-shortcut-backdrop]::after {
    transition: opacity 220ms ease-out, visibility 0s var(--dwe-shortcut-backdrop-hide-delay, 220ms);
  }
}
.dwe-sidebar-header-controls[data-dwe-shortcuts-detached] { top: calc(var(--dwe-window-content-top, 0px) + 8px); right: 8px; }
[data-sidebar-right-panel="fullscreen"][data-sidebar-right-open] {
  box-sizing: border-box; padding-left: var(--dwe-fullscreen-rail);
}
[data-sidebar-right-panel="fullscreen"][data-sidebar-right-open] [data-dockkit-column="0"][data-dockkit-pane] {
  border-top-left-radius: 0 !important;
}
[data-sidebar-right-panel="fullscreen"][data-sidebar-right-open]::before {
  content: ''; position: absolute; inset: 0 auto 0 0; width: var(--dwe-fullscreen-rail);
  box-sizing: border-box; background: var(--dsw-alias-bg-base, Canvas);
  border-right: .5px solid var(--dwe-line); pointer-events: none;
}
.dwe-sidebar-header-controls[data-dwe-shortcuts-fullscreen] {
  --dwe-rail-top: calc(var(--dwe-window-content-top, 0px) + 8px);
  --dwe-shortcut-backdrop-left: calc(var(--dwe-shortcut-panel-left, 0px) + var(--dwe-fullscreen-rail));
  --dwe-shortcut-backdrop-edge: auto;
  --dwe-shortcut-backdrop-span: max(0px, calc(var(--dwe-shortcut-backdrop-available) - var(--dwe-fullscreen-rail)));
  --dwe-shortcut-backdrop-direction: to left;
  left: calc(var(--dwe-shortcut-panel-left, 0px) + (var(--dwe-fullscreen-rail) - var(--dwe-tool-size)) / 2);
  right: auto; top: var(--dwe-rail-top);
  max-height: calc(100dvh - var(--dwe-rail-top) - 8px);
}
html[data-platform="darwin"]:not([data-fullscreen]) .dwe-sidebar-header-controls[data-dwe-shortcuts-fullscreen] {
  --dwe-rail-top: 40px;
}
[data-dwe-sidebar-fullscreen-enter]::before {
  animation: dwe-fullscreen-edge-enter 330ms cubic-bezier(.16, 1, .3, 1) backwards;
}
body:has([data-dwe-sidebar-fullscreen-enter]) .dwe-sidebar-header-controls[data-dwe-shortcuts-fullscreen] {
  animation: dwe-fullscreen-rail-enter 330ms cubic-bezier(.16, 1, .3, 1) backwards;
}
[data-dwe-sidebar-fullscreen-exit] :is([data-dockkit-host="dock"], [data-dockkit-empty], [data-dockkit-divider]):not([hidden]) {
  visibility: visible !important; transform: none;
}
[data-dwe-sidebar-fullscreen-exit] :is([data-dockkit-host="dock"], [data-dockkit-empty], [data-dockkit-divider]) * {
  pointer-events: none !important;
}
@keyframes dwe-fullscreen-edge-enter {
  from { translate: var(--dwe-fullscreen-rail-offset) 0; }
  to { translate: 0 0; }
}
@keyframes dwe-fullscreen-rail-enter {
  from { left: calc(var(--dwe-shortcut-panel-left, 0px) + (var(--dwe-fullscreen-rail) - var(--dwe-tool-size)) / 2 + var(--dwe-fullscreen-rail-offset)); }
  to { left: calc(var(--dwe-shortcut-panel-left, 0px) + (var(--dwe-fullscreen-rail) - var(--dwe-tool-size)) / 2); }
}
.dwe-sidebar-header-controls[hidden] { display: none; }
.dwe-sidebar-header-controls[data-dwe-shortcuts-detached]:not([data-dwe-shortcuts-fullscreen]) .dwe-shortcut-extensions { display: none; }
/* Position the host Turn Navigator itself, including its markers and preview. */
nav[class$="_frame"]:has(> div > div[class$="_marks"]) { left: 12px !important; right: auto !important; }
nav[class$="_frame"]:has(> div > div[class$="_marks"]) button[data-index]::before {
  left: 0; right: auto; transform-origin: left center;
}
nav[class$="_frame"]:has(> div > div[class$="_marks"]) button[data-index]:focus-visible::after { inset: 0 auto 0 0; }
nav[class$="_frame"]:has(> div > div[class$="_marks"]) > [role="tooltip"] {
  left: calc(100% + 10px); right: auto;
}
[data-conversation-header-corner]:not(:first-child):has([data-sidebar-right-expand]:not(:disabled, [data-dwe-header-proxied]))::before {
  content: ''; flex: 0 0 1px; height: 15px; margin-inline-end: 6px;
  background: #D6D6D6;
}
.dwe-sidebar-header-controls > button, .dwe-sidebar-header-controls .dwe-extension-button,
.dwe-float-dock-button, .dwe-float-dock-add, .dwe-merge-sidebar-pane {
  --dwe-floating-tool-background: color-mix(in srgb, var(--dwe-tool-state-background, var(--dwe-tool-background)) var(--dwe-floating-tool-fill), transparent);
  display: grid; place-items: center; flex: none; box-sizing: border-box; padding: 0;
  inline-size: var(--dwe-tool-size); block-size: var(--dwe-tool-size);
  border: 1px solid var(--dwe-line); border-radius: var(--dwe-ui-radius);
  background: var(--dwe-floating-tool-background);
  backdrop-filter: blur(var(--dwe-floating-tool-blur));
  box-shadow: var(--dwe-floating-tool-shadow); color: #64696E; cursor: pointer;
}
.dwe-sidebar-header-controls > button[hidden] { display: none; }
[data-dwe-split-pane-strip] > :is([data-dockkit-split-control], [data-dockkit-split-button]) { display: none; }
.dwe-merge-sidebar-pane { -webkit-app-region: no-drag; }
.dwe-sidebar-header-controls[data-dwe-rail-split] > [data-dwe-split-proxy] {
  position: absolute; inset-inline-start: 0; inset-block-start: calc(var(--dwe-tool-size) + 3px);
  opacity: 0; pointer-events: none;
}
@media (prefers-reduced-motion: no-preference) {
  .dwe-sidebar-header-controls > [data-dwe-split-proxy], .dwe-merge-sidebar-pane { transition: opacity 150ms ease-out; }
  @starting-style { .dwe-merge-sidebar-pane { opacity: 0; } }
}
.dwe-sidebar-header-controls button:disabled { color: #C0C2C4; }
body[data-ds-dark-theme] :is(.dwe-sidebar-header-controls button, .dwe-merge-sidebar-pane) { color: #C0C2C4; }
body[data-ds-dark-theme] .dwe-sidebar-header-controls button:disabled { color: #64696E; }
:is(.dwe-sidebar-header-controls > button, .dwe-shortcut-extensions .dwe-extension-button, .dwe-float-dock-add, .dwe-merge-sidebar-pane) > svg {
  display: block; width: var(--dwe-shortcut-icon-size, 16px); height: var(--dwe-shortcut-icon-size, 16px);
}
.dwe-shortcut-extensions { display: contents; }
.dwe-extension-group { display: flex; flex: none; align-items: center; gap: 2px; }
.dwe-sidebar-header-controls .dwe-extension-group {
  flex-direction: column; gap: 3px; max-height: 45vh; overflow-y: auto; scrollbar-width: none;
  padding: 8px; margin: -8px;
}
.dwe-extension-button { --dwe-icon-ink: currentColor; }
:is(.dwe-sidebar-header-controls button, .dwe-merge-sidebar-pane):focus-visible { outline: 2px solid var(--dwe-accent); outline-offset: -2px; }
[data-dwe-float-backdrop-host] { isolation: isolate; }
[data-sidebar-right-panel] :is([data-dockkit-host="dock"], [data-dockkit-empty])::after {
  content: ''; position: absolute; inset: 0; z-index: 50; pointer-events: none;
  background-color: transparent; backdrop-filter: blur(0); visibility: hidden;
}
[data-dwe-float-sidebar-backdrop] :is([data-dockkit-host="dock"], [data-dockkit-empty])::after {
  background-color: rgb(255 255 255 / 20%); backdrop-filter: blur(6px);
  visibility: visible; pointer-events: auto;
}
.dwe-preview-float-backdrop {
  position: fixed; inset: var(--dwe-window-content-top, 0px) 0 0;
  z-index: calc(var(--dsh-dockkit-float-layer, 60) - 2);
  clip-path: inset(0 var(--dwe-float-backdrop-right-gap, 0px) 0 0);
  pointer-events: none; visibility: hidden;
  background-color: transparent; backdrop-filter: blur(0); touch-action: none; outline: none;
}
html[data-platform="darwin"]:not([data-fullscreen]) .dwe-preview-float-backdrop {
  --dwe-window-content-top: var(--dsh-frame-top-clearance, 48px);
}
.dwe-preview-float-backdrop[data-dwe-float-backdrop-visible]:not([data-dwe-float-sidebar-only]) {
  background-color: rgb(from var(--dwe-shortcut-tint-near) r g b / var(--dwe-shortcut-tint-strength));
  backdrop-filter: blur(6px); visibility: visible; pointer-events: auto;
}
@media (prefers-reduced-motion: no-preference) {
  :root:not([data-dwe-motion-off]) .dwe-preview-float-backdrop:not([data-dwe-float-sidebar-only]),
  :root:not([data-dwe-motion-off]) [data-sidebar-right-panel] :is([data-dockkit-host="dock"], [data-dockkit-empty])::after {
    transition: backdrop-filter 220ms ease-out, background-color 220ms ease-out, visibility 0s 220ms;
  }
  :root:not([data-dwe-motion-off]) .dwe-preview-float-backdrop[data-dwe-float-backdrop-visible]:not([data-dwe-float-sidebar-only]),
  :root:not([data-dwe-motion-off]) [data-sidebar-right-panel][data-dwe-float-sidebar-backdrop]
    :is([data-dockkit-host="dock"], [data-dockkit-empty])::after {
    transition-delay: 0s;
  }
  @starting-style {
    :root:not([data-dwe-motion-off]) .dwe-preview-float-backdrop[data-dwe-float-backdrop-visible]:not([data-dwe-float-sidebar-only]),
    :root:not([data-dwe-motion-off]) [data-dwe-float-sidebar-backdrop] :is([data-dockkit-host="dock"], [data-dockkit-empty])::after {
      background-color: transparent; backdrop-filter: blur(0);
    }
  }
}
html[data-windows-titlebar]:not([data-fullscreen]) :is([data-dwe-file-preview-float], .dwe-sidebar-header-controls, .dwe-preview-float-backdrop) {
  --dwe-window-content-top: var(--dsh-windows-titlebar-height, 36px);
}
.dwe-preview-float-dock { display: grid; width: 100%; gap: 3px; }
.dwe-preview-float-dock:empty { display: none; }
.dwe-float-dock-add { opacity: 0; pointer-events: none; -webkit-app-region: no-drag; }
:is(.dwe-sidebar-header-controls, .dwe-preview-float-dock):hover .dwe-float-dock-add,
.dwe-float-dock-add:focus-visible {
  opacity: 1; pointer-events: auto;
}
.dwe-float-dock-add:focus-visible { outline: 2px solid var(--dwe-accent); outline-offset: -2px; }
.dwe-float-dock-slot {
  --dwe-float-label-gap: 6px;
  --dwe-float-label-close-width: 26px;
  --dwe-float-slot-hover-scale: 1.1;
  --dwe-float-shortcut-surface: var(--dwe-file-shortcut-background);
  width: var(--dwe-tool-size); height: var(--dwe-tool-size); position: relative;
}
.dwe-float-dock-slot:is([data-dwe-float-collapsing], :has(> .dwe-float-dock-button:is([aria-pressed="true"], [data-dwe-shortcut-retracting]))) {
  --dwe-float-shortcut-surface: var(--dwe-file-shortcut-active);
}
.dwe-float-dock-button {
  --dwe-file-shortcut-current-marker: var(--dwe-file-shortcut-marker);
  --dwe-file-shortcut-stroke: 1.35px;
  position: absolute; z-index: 1; right: 0; top: 0; display: grid; place-items: center;
  width: var(--dwe-tool-size); overflow: hidden;
  background-color: var(--dwe-float-shortcut-surface); border-color: var(--dwe-file-shortcut-border);
  backdrop-filter: none;
  touch-action: none; -webkit-app-region: no-drag;
}
.dwe-preview-float-dock:not([data-dwe-shortcut-hover-handoff]) > .dwe-float-dock-slot:not([data-dwe-float-dragging], [data-dwe-shortcut-row-ghost]):hover,
.dwe-float-dock-slot:not([data-dwe-float-dragging]):is([data-dwe-shortcut-keyboard-focus], [data-dwe-shortcut-motion-hover]) {
  --dwe-float-label-scale: var(--dwe-float-slot-hover-scale);
  --dwe-float-label-actions-size: var(--dwe-float-label-close-width);
  --dwe-float-label-close-visibility: visible;
  z-index: 1;
}
.dwe-float-dock-slot[data-dwe-shortcut-row-ghost] { pointer-events: none; z-index: 2; }
.dwe-float-dock-close-hit { position: fixed; z-index: 3; cursor: pointer; -webkit-app-region: no-drag; }
.dwe-float-dock-file-icon {
  position: absolute; inset-block: 0; right: 0; width: calc(var(--dwe-tool-size) - 2px);
  display: grid; place-items: center; pointer-events: none;
}
.dwe-float-dock-label {
  --dwe-float-label-available: calc(var(--dwe-shortcut-available-width, 100vw - 16px) - var(--dwe-tool-size) - var(--dwe-float-label-gap));
  position: absolute; right: calc(100% + var(--dwe-float-label-gap)); top: 0;
  box-sizing: border-box; width: max-content; height: var(--dwe-tool-size);
  display: flex; align-items: center;
  border: 1px solid var(--dwe-file-shortcut-border); border-radius: var(--dwe-ui-radius);
  background: var(--dwe-float-shortcut-surface); box-shadow: var(--dwe-floating-tool-shadow);
  font: var(--dsh-content-font-size-secondary, 13px)/calc(var(--dwe-tool-size) - 2px) system-ui, sans-serif;
  color: var(--dwe-preview-tool-color); opacity: 0; visibility: hidden; pointer-events: none;
  transform: translateX(4px); scale: var(--dwe-float-label-scale, 1); transform-origin: right center;
}
.dwe-float-dock-label::after {
  content: ''; position: absolute; top: 0; bottom: 0; left: 100%;
  width: calc(var(--dwe-float-label-gap) + 2px);
}
.dwe-sidebar-header-controls[data-dwe-shortcuts-fullscreen] .dwe-float-dock-label {
  --dwe-float-label-available: calc(100vw - var(--dwe-shortcut-panel-left, 0px) - var(--dwe-fullscreen-rail));
  right: auto; left: calc(100% + var(--dwe-float-label-gap));
  transform: translateX(-4px); transform-origin: left center;
}
.dwe-sidebar-header-controls[data-dwe-shortcuts-fullscreen] .dwe-float-dock-label::after { left: auto; right: 100%; }
.dwe-float-dock-label-content {
  display: flex; align-items: center; gap: 6px; padding-inline: 8px; overflow: hidden; min-width: 0;
  box-sizing: border-box;
  max-width: max(0px, calc(var(--dwe-float-label-available) / var(--dwe-float-slot-hover-scale) - var(--dwe-float-label-close-width) - 2px));
}
.dwe-float-dock-label-content > svg { flex: none; }
.dwe-float-dock-label-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dwe-float-dock-label-actions {
  flex: none; inline-size: var(--dwe-float-label-actions-size, 0px); overflow: hidden;
  visibility: var(--dwe-float-label-interactive, hidden);
}
.dwe-float-dock-label-close {
  --dwe-icon-ink: currentColor;
  display: grid; place-items: center; width: calc(var(--dwe-float-label-close-width) - 4px); height: 22px;
  padding: 0; margin-inline-end: 4px; border: 0; border-radius: 5px; background: none;
  color: inherit; cursor: pointer; -webkit-app-region: no-drag;
}
.dwe-sidebar-header-controls[data-dwe-shortcuts-fullscreen] .dwe-float-dock-label-actions { order: -1; }
.dwe-sidebar-header-controls[data-dwe-shortcuts-fullscreen] .dwe-float-dock-label-close { margin-inline: 4px 0; }
.dwe-float-dock-label-close:is(:hover, :active) { background: var(--dwe-tool-hover); }
.dwe-float-dock-label-close > svg { pointer-events: none; }
.dwe-preview-float-dock:is([data-dwe-shortcut-labels-open], :has(> [data-dwe-shortcut-keyboard-focus])):not(:has(> [data-dwe-float-dragging]))
  > .dwe-float-dock-slot > .dwe-float-dock-button:not([data-dwe-shortcut-flight-target]) + .dwe-float-dock-label {
  --dwe-float-label-interactive: var(--dwe-float-label-close-visibility, hidden);
  opacity: 1; visibility: visible; pointer-events: auto; transform: translateX(0); transition-delay: 0s;
}
.dwe-float-dock-outline {
  position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;
  color: var(--dwe-file-shortcut-current-marker);
  fill: none; stroke: currentColor; stroke-width: var(--dwe-file-shortcut-stroke);
}
[data-dwe-preview-mode="sidebar"] .dwe-float-dock-outline { transform: scaleX(-1); }
.dwe-float-dock-button:focus-visible { outline: 2px solid var(--dwe-accent); outline-offset: -2px; }
.dwe-float-dock-button:is([aria-pressed="true"], [data-dwe-shortcut-retracting]),
.dwe-float-dock-slot[data-dwe-float-collapsing] > .dwe-float-dock-button {
  --dwe-file-shortcut-current-marker: var(--dwe-file-shortcut-background);
  --dwe-file-shortcut-stroke: 2px;
}
.dwe-float-dock-button { transform: scale(var(--dwe-float-label-scale, 1)); }
.dwe-float-dock-add:is(:hover, :focus-visible, :active) {
  --dwe-tool-state-background: var(--dwe-tool-hover);
}
.dwe-float-dock-slot[data-dwe-float-dragging] > button { opacity: 0; }
.dwe-float-dock-slot[data-dwe-float-insert]::after {
  content: ''; position: absolute; left: 0; right: 0; height: 2px; border-radius: 2px;
  background: var(--dwe-accent); pointer-events: none; z-index: 2;
}
.dwe-float-dock-slot[data-dwe-float-insert="before"]::after { top: -2px; }
.dwe-float-dock-slot[data-dwe-float-insert="after"]::after { bottom: -2px; }
@media (prefers-reduced-motion: no-preference) {
  .dwe-float-dock-button { transition: background-color 100ms ease-out, transform 160ms ease-out; }
  .dwe-float-dock-outline { transition: color 100ms ease-out, stroke-width 100ms ease-out; }
  .dwe-float-dock-label {
    transition: transform 360ms cubic-bezier(.25, .7, .35, 1), scale 160ms ease-out, background-color 100ms ease-out,
      opacity 280ms ease-out, visibility 0s 280ms;
  }
  .dwe-float-dock-label-actions { transition: inline-size 180ms ease-in-out; }
  .dwe-float-dock-add { transition: opacity 150ms ease-out; }
}
:root[data-dwe-motion-off] .dwe-float-dock-slot { --dwe-float-slot-hover-scale: 1; }
:root[data-dwe-motion-off] :is(.dwe-float-dock-button, .dwe-float-dock-outline, .dwe-float-dock-label,
  .dwe-float-dock-label-actions, .dwe-float-dock-add, .dwe-float-dock-drag-face),
:root[data-dwe-motion-off] .dwe-sidebar-header-controls[data-dwe-shortcut-backdrop]::before,
:root[data-dwe-motion-off] .dwe-sidebar-header-controls[data-dwe-shortcut-backdrop]::after {
  transition: none;
}
:root[data-dwe-motion-off] .dwe-float-dock-drag[data-dwe-shortcut-open-zone] > .dwe-float-dock-drag-face { scale: 1; }
:root[data-dwe-motion-off] .dwe-sidebar-header-controls[data-dwe-shortcut-backdrop]::before { backdrop-filter: none; }
:root[data-dwe-motion-off] .dwe-shortcut-drop-label { display: none; }
:root[data-dwe-motion-off] [data-dwe-shortcut-drop] { outline: none; }
.dwe-preferences {
  --dwe-preference-ink: #000;
  --dwe-preference-heading: #000;
  --dwe-preference-note: #b2b7bd;
  --dwe-preference-surface: #eff1f2;
  --dwe-preference-select-fill: #f5f6f7;
  --dwe-preference-picker-fill: var(--dsw-menu-surface-fill, #f8f9fa);
  --dwe-preference-switch-on: #0f1115;
  --dwe-preference-switch-off: #e0e0e0;
  --dwe-preference-switch-thumb: #fff;
  --dwe-preference-switch-on-thumb: var(--dwe-preference-switch-thumb);
  --dwe-preference-rule: #aab0b7;
  --dwe-preference-blue: #3f6fe6;
  --dwe-preference-control-size: calc(28em / 15);
  --dwe-preference-control-radius: calc(8em / 15);
  box-sizing: border-box; inline-size: 100%;
  padding: calc(26em / 15) clamp(calc(16em / 15), 5%, 2em) 2.8em;
  display: grid; gap: 2em; container-type: inline-size;
  font-size: var(--dsh-content-font-size, 14px); line-height: 1.25; font-weight: 400;
  color: var(--dwe-preference-ink);
}
body[data-ds-dark-theme] .dwe-preferences {
  --dwe-preference-ink: var(--dsw-alias-label-primary, #d6d9df);
  --dwe-preference-heading: var(--dsw-static-neutral-00, #fff);
  --dwe-preference-note: var(--dsw-alias-label-tertiary, #a4aab4);
  --dwe-preference-surface: var(--dsw-alias-interactive-bg-hover, #292b30);
  --dwe-preference-select-fill: #292b30;
  --dwe-preference-picker-fill: var(--dsw-menu-surface-fill, #303136);
  --dwe-preference-switch-on: var(--dsw-alias-label-primary, #d6d9df);
  --dwe-preference-switch-off: #44464e;
  --dwe-preference-switch-on-thumb: #151517;
  --dwe-preference-rule: var(--dsw-alias-border-l3, #50545b);
}
.dwe-preferences fieldset {
  min-inline-size: 0; margin: 0; padding: 0 0 2.2em;
  border: 0; border-block-end: 1px solid var(--dwe-preference-rule);
}
.dwe-preferences legend {
  padding: 0; font-size: inherit; line-height: 1.716; font-weight: 700;
  color: inherit;
}
.dwe-preference-rows { display: grid; gap: calc(13em / 15); padding-block-start: 2.6em; }
.dwe-preference-presets {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .6em; padding-block-start: 1em;
}
.dwe-preference-preset {
  display: flex; align-items: baseline; gap: .55em; padding: .8em; border-radius: .7em;
  border: 1px solid transparent; background: var(--dwe-preference-select-fill); cursor: pointer;
}
.dwe-preference-preset:hover { background: var(--dwe-preference-surface); }
.dwe-preference-preset:has(:checked) { border-color: currentColor; }
.dwe-preference-preset:has(:focus-visible) { outline: 2px solid var(--dwe-preference-blue); outline-offset: 2px; }
.dwe-preference-preset input { margin: 0; accent-color: var(--dwe-preference-switch-on); }
.dwe-preference-preset small { display: block; margin-block-start: .35em; line-height: 1.45; }
@container (max-width: 25em) {
  .dwe-preference-presets { grid-template-columns: 1fr; }
}
.dwe-preference-motion { margin-block-start: 1lh; }
.dwe-preference-row {
  display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 38%);
  align-items: center; gap: calc(10em / 15); min-block-size: 2.2em;
  padding-inline-end: min(1.6%, 9px);
}
.dwe-preference-copy { min-inline-size: 0; }
.dwe-preference-copy > label { display: inline; }
.dwe-preference-icon {
  display: inline-grid; place-items: center; inline-size: var(--dwe-preference-control-size); block-size: var(--dwe-preference-control-size);
  margin-inline-start: calc(8em / 15); vertical-align: middle; border-radius: var(--dwe-preference-control-radius);
  background: var(--dwe-preference-surface); --dwe-icon-ink: var(--dwe-preference-heading);
}
.dwe-preference-icon > svg { inline-size: calc(22em / 15); block-size: calc(22em / 15); }
.dwe-preference-select { position: relative; min-inline-size: 0; }
.dwe-preference-row select {
  appearance: none; display: block; box-sizing: border-box; inline-size: 100%; min-block-size: 2.4em;
  padding-block: .35em; padding-inline: .9em 2.1em;
  border: 0; border-radius: .7em; background: var(--dwe-preference-select-fill);
  color: inherit; font: inherit; cursor: pointer; text-overflow: ellipsis;
}
.dwe-preference-chevron {
  position: absolute; inset-inline-end: 1.15em; inset-block-start: 50%;
  inline-size: .4em; block-size: .4em; border: solid currentColor; border-width: 0 .1em .1em 0;
  transform: translateY(-70%) rotate(45deg); pointer-events: none;
}
.dwe-preference-row select:hover:not(:open) {
  background: color-mix(in srgb, var(--dwe-preference-select-fill) 94%, currentColor);
}
.dwe-preference-range {
  display: flex; align-items: center; gap: .65em; min-inline-size: 0;
}
.dwe-preference-range input {
  appearance: none; margin: 0; flex: 1; min-inline-size: 0; block-size: 1.6em;
  background: transparent; cursor: pointer;
  accent-color: var(--dwe-preference-switch-on);
}
.dwe-preference-range input::-webkit-slider-runnable-track {
  block-size: .4em; border-radius: 999px; background: var(--dwe-preference-switch-off);
}
.dwe-preference-range input::-webkit-slider-thumb {
  appearance: none; block-size: 1em; inline-size: 1em; margin-block-start: -.3em; border: 0;
  border-radius: 50%; background: var(--dwe-preference-switch-on);
}
.dwe-preference-range input:focus-visible {
  outline: 1px solid currentColor; outline-offset: 3px; border-radius: 4px;
}
.dwe-preference-range output {
  flex: none; min-inline-size: 3ch; font-variant-numeric: tabular-nums; text-align: end;
}
body[data-ds-dark-theme] .dwe-preferences select { color-scheme: dark; }
@supports (appearance: base-select) and selector(::picker(select)) {
  .dwe-preference-row select, .dwe-preference-row select::picker(select) { appearance: base-select; }
  .dwe-preference-row select::picker-icon { display: none; }
  .dwe-preference-row select::picker(select) {
    position-area: block-end span-inline-start; justify-self: end;
    position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;
    box-sizing: border-box; inline-size: max-content;
    min-inline-size: min(calc(anchor-size(inline) + 1.35em), calc(100vi - 16px));
    max-inline-size: calc(100vi - 16px); max-block-size: min(19em, calc(100dvb - 16px));
    margin-block: .24em; padding: .32em; overflow: auto;
    border: 1px solid var(--dwe-hairline); border-radius: .85em;
    background: var(--dwe-preference-picker-fill); color: inherit; font: inherit;
    --dsw-elevation-stroke-color: var(--dwe-hairline);
    backdrop-filter: var(--dsw-menu-backdrop-filter, blur(12px));
    box-shadow: var(--dsw-elevation-prominent, 0 4px 14px rgb(0 0 0 / 9%));
  }
  .dwe-preference-row option {
    align-items: center; gap: .8em; min-block-size: 2.3em; padding: .45em .6em;
    box-sizing: border-box; border-radius: .5em; cursor: pointer; white-space: normal; overflow-wrap: anywhere;
  }
  .dwe-preference-row option:is(:hover, :focus-visible) {
    background: color-mix(in srgb, currentColor 7%, transparent); outline: none;
  }
  .dwe-preference-row option::checkmark {
    content: ''; order: 1; flex: 0 0 auto; margin-inline-start: auto;
    inline-size: .62em; block-size: .32em; border: solid currentColor; border-width: 0 0 .1em .1em;
    transform: translateY(-.1em) rotate(-45deg);
  }
}
.dwe-preferences button.dwe-preference-switch {
  appearance: none; display: block; justify-self: start; box-sizing: border-box;
  block-size: 1.45em; inline-size: calc(1.45em * 58 / 32); min-block-size: 0; min-inline-size: 0;
  margin: 0; padding: 0; border: 0; border-radius: 999px;
  background: none; box-shadow: none; font: inherit; cursor: pointer;
}
.dwe-preferences button.dwe-preference-switch > svg {
  display: block; inline-size: 100%; block-size: 100%; pointer-events: none;
}
.dwe-preference-switch:dir(rtl) > svg { transform: scaleX(-1); }
.dwe-preference-switch-track { fill: var(--dwe-preference-switch-off); }
.dwe-preference-switch-thumb { fill: var(--dwe-preference-switch-thumb); }
.dwe-preference-switch[aria-checked="true"] .dwe-preference-switch-track {
  fill: var(--dwe-preference-switch-on);
}
.dwe-preference-switch[aria-checked="true"] .dwe-preference-switch-thumb {
  fill: var(--dwe-preference-switch-on-thumb); transform: translateX(26px);
}
.dwe-preference-row :is(select, button):focus-visible {
  outline: 2px solid var(--dwe-preference-blue); outline-offset: 2px;
}
@media (prefers-reduced-motion: no-preference) {
  .dwe-preference-switch-track { transition: fill 140ms ease; }
  .dwe-preference-switch-thumb { transition: fill 140ms ease, transform 140ms ease; }
}
.dwe-preference-description { margin: 0; font-size: calc(11em / 15); color: var(--dwe-preference-note); }
.dwe-preference-subgroup {
  display: grid; gap: calc(5em / 15); box-sizing: border-box; inline-size: 70%;
  margin-block: .4em calc(10em / 15); padding: calc(14em / 15) calc(14em / 15) calc(13em / 15) calc(20em / 15);
  border: 1px solid var(--dwe-preference-rule); border-radius: 1.4em;
}
.dwe-preference-subgroup .dwe-preference-row {
  grid-template-columns: minmax(0, 1fr) minmax(0, 60%);
  min-block-size: var(--dwe-preference-control-size); padding-inline-end: 0;
}
@container (max-width: 25em) {
  .dwe-preference-rows { padding-block-start: 1.6em; }
  .dwe-preference-row { grid-template-columns: minmax(0, 1fr); gap: calc(8em / 15); padding-inline-end: 0; }
  .dwe-preference-subgroup { inline-size: 100%; padding-inline: .8em; }
}
.dwe-file-mark > :not([data-file-type-mark]),
.dwe-file-language:not(:has(> svg[viewBox="0 0 20 20"])),
.dwe-file-language:has(> svg[viewBox="0 0 20 20"]) + .dwe-file-mark { display: none; }
.dwe-file-mark > [data-file-type-mark] { color: var(--dsw-static-neutral-00, white); }
.dwe button:where(:not(.dwe-tool), .dwe-preview-name > .dwe-tool):hover:not(:disabled) { background: var(--dwe-hover); }
.dwe button:disabled { opacity: .4; }
.dwe :is(.dwe-address-bar, .dwe-toolbar, .dwe-status-bar) { --dwe-resting-tool-background: transparent; }
.dwe button.dwe-tool:where(:not(.dwe-preview-name > .dwe-tool)) {
  background: var(--dwe-tool-state-background, var(--dwe-resting-tool-background, var(--dwe-tool-background))); cursor: pointer;
}
:is(.dwe button.dwe-tool:where(:not(.dwe-preview-name > .dwe-tool)), .dwe-sidebar-header-controls button):is([aria-pressed="true"], [aria-expanded="true"]):not(:disabled) {
  --dwe-tool-state-background: var(--dwe-tool-active);
}
:is(.dwe button.dwe-tool:where(:not(.dwe-preview-name > .dwe-tool)), .dwe-sidebar-header-controls button, .dwe-merge-sidebar-pane):is(:hover, :active):not(:disabled) {
  --dwe-tool-state-background: var(--dwe-tool-hover);
}
:is(.dwe button.dwe-tool, .dwe-sidebar-header-controls button):disabled { cursor: default; }
.dwe-favorites {
  position: absolute; z-index: 4; display: flex; flex-direction: column; box-sizing: border-box;
  width: min(calc(10em + 53px), calc(100% - 8px)); max-height: min(250px, 50vh); overflow: hidden;
  padding: 3px 4px 4px; border: 1px solid var(--dwe-line); border-radius: var(--dwe-ui-radius);
  background: var(--dsw-alias-bg-base, Canvas); box-shadow: var(--dwe-shadow-md);
}
.dwe-favorites header {
  display: flex; align-items: center; justify-content: space-between; gap: 6px; flex: none;
  padding-inline-start: 6px; min-height: 25px;
}
.dwe-favorites[data-editing] header { justify-content: flex-start; gap: 2px; }
.dwe-favorites ul { list-style: none; margin: 0; padding: 0; overflow: auto; }
.dwe-favorites li { position: relative; display: flex; align-items: center; gap: 4px; }
.dwe-favorites li[data-dwe-favorite-drop]::after {
  content: ''; position: absolute; inset-inline: 4px; height: 2px; background: var(--dwe-blue); pointer-events: none;
}
.dwe-favorites li[data-dwe-favorite-drop='before']::after { top: 0; }
.dwe-favorites li[data-dwe-favorite-drop='after']::after { bottom: 0; }
.dwe-favorite-location {
  display: flex; flex: 1; min-width: 0; align-items: center; gap: 7px; text-align: start;
  min-height: var(--dwe-file-row-size); padding: 0 var(--dwe-file-icon-inset); border-radius: var(--dwe-ui-radius);
}
.dwe-favorite-location svg { flex: none; }
.dwe-favorite-location[aria-current] { background: color-mix(in srgb, var(--dwe-blue) 14%, transparent); }
.dwe-favorites[data-editing] li, .dwe-favorites[data-editing] .dwe-favorite-location { cursor: grab; }
.dwe-favorites[data-editing] .dwe-favorite-location:active { cursor: grabbing; }
.dwe-favorites[data-editing] .dwe-favorite-location::before {
  content: ''; flex: 0 0 2px; height: 8px; border-radius: 1px; pointer-events: none;
  background: var(--dsw-alias-label-tertiary, #777); opacity: .5;
}
.dwe-favorite-text { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.dwe-favorites p { opacity: .72; }
.dwe-favorites p { margin: 3px 6px 6px; font-size: 12px; }
.dwe .dwe-clear-favorites { color: var(--dsw-alias-state-error-primary, #d93025); }
.dwe-favorites-exit { margin-inline-start: auto; }
.dwe-clear-favorites, .dwe-favorites-exit { padding: 3px 6px; }
.dwe-tool.dwe-expanding-tool {
  display: flex; align-items: center; justify-content: flex-start;
  width: max-content; min-width: var(--dwe-tool-size); height: var(--dwe-tool-size);
  flex: none; white-space: nowrap; border: 1px solid var(--dwe-path-surface);
}
.dwe-expanding-icon {
  display: grid; place-items: center; flex: none; width: calc(var(--dwe-tool-size) - 2px); height: 100%;
}
.dwe-expanding-label {
  display: grid; grid-template-columns: 0fr; padding-inline-end: 0;
  transition: grid-template-columns var(--dwe-expand-duration, 0s) ease,
    padding-inline-end var(--dwe-expand-duration, 0s) ease;
}
.dwe-expanding-label > span { min-width: 0; overflow: hidden; }
.dwe-expanding-tool:is([data-dwe-label-display="expanded"], [data-dwe-label-display="auto"]:is(:hover, :focus-visible):not(:disabled))
  .dwe-expanding-label {
  grid-template-columns: 1fr; padding-inline-end: 8px;
}
.dwe-expanding-tool[data-dwe-label-display="auto"]:hover:not(:focus-visible, :disabled) .dwe-expanding-label {
  transition-delay: var(--dwe-hover-delay);
}
@media (prefers-reduced-motion: no-preference) {
  :root:not([data-dwe-motion-off]) .dwe-expanding-label { --dwe-expand-duration: 130ms; }
}
.dwe-search {
  display: flex; flex: none; align-items: center; gap: 6px; min-width: 0; height: 28px;
  margin: 4px var(--dwe-panel-inset); padding-inline: 7px; border: 1px solid var(--dwe-line); border-radius: var(--dwe-ui-radius);
  background: var(--dwe-tint);
}
.dwe-search:focus-within { border-color: var(--dwe-blue); }
.dwe-search > svg { flex: none; opacity: .7; }
.dwe-search input { flex: 1; min-width: 0; border: 0; padding: 0; outline: none; font: inherit; color: inherit; background: transparent; }
.dwe-row.dwe-search-hit {
  display: flex; align-items: center; gap: 7px;
  padding: 4px 8px 4px calc((33px - var(--dwe-file-icon-size)) / 2); min-height: 33px;
}
.dwe-search-hit > svg { flex: none; }
.dwe-search-hit > span { display: grid; min-width: 0; }
.dwe-search-hit > span > * { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.dwe-search-hit small { opacity: .68; }
.dwe-address {
  display: flex; align-items: center; flex: 1; min-width: 0;
}
.dwe-address input {
  flex: 1; min-width: 0; border: 0; padding: 3px 7px; outline: none;
  background: transparent; color: inherit; font: inherit;
}
.dwe-path-field {
  display: flex; align-items: center; flex: 1; min-width: 0; height: 28px;
  gap: 1px; border: 1px solid var(--dwe-path-surface); border-radius: var(--dwe-ui-radius);
  color: var(--dwe-path-muted); background: transparent;
}
.dwe-path-field:not([data-editing]):is(:hover, :has(:focus-visible)) {
  color: var(--dwe-path-hover-muted); background: var(--dwe-path-surface);
}
.dwe-path-field[data-editing] {
  border-color: var(--dwe-blue); background: var(--dwe-tint);
  color: var(--dsw-alias-label-primary, CanvasText);
}
.dwe-path-field:not(:hover) > [data-dwe-tool="star"]:not(:focus-visible) {
  opacity: 0; pointer-events: none;
}
.dwe-path {
  display: flex; align-items: center; align-self: stretch; flex: 1; min-width: 0;
  gap: 1px; white-space: nowrap; overflow: auto; scrollbar-width: none;
}
.dwe-path button, .dwe-crumb { display: flex; align-items: center; gap: 4px; flex: none; }
.dwe-path button { padding: 3px 6px; }
.dwe .dwe-path button:hover:not(:disabled) { background: transparent; }
.dwe .dwe-path-field:is(:hover, :has(:focus-visible)) .dwe-path button:is([aria-current], :hover, :focus-visible):not(:disabled) {
  color: var(--dsw-alias-label-primary, CanvasText);
}
.dwe-path button[aria-current] { font-weight: 600; }
.dwe-crumb > svg { width: 12px; --dwe-icon-muted: currentColor; }
.dwe-list { flex: 1 1 auto; min-height: 0; overflow: auto; }
.dwe-columns { display: grid; grid-template-columns: minmax(0, 1fr) 94px 70px; align-items: center; }
.dwe-columns > span { padding-inline: 8px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dwe-head {
  position: sticky; top: 0; z-index: 1; padding: 5px var(--dwe-panel-inset); font-size: 12px;
  padding-block-end: 6px;
}
.dwe-head > span { color: color-mix(in srgb, currentColor 80%, transparent); }
.dwe-head > span:first-of-type { padding-inline-start: 0; }
.dwe-head span + span { border-inline-start: 1px solid var(--dwe-line); }
.dwe-columns > span:last-child { text-align: end; }
.dwe-entries { list-style: none; margin: 0; padding: 3px var(--dwe-panel-inset); }
.dwe-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 106px), 1fr));
  gap: 4px; padding-block: 8px;
}
.dwe-row { width: 100%; text-align: start; padding: 0; min-height: var(--dwe-file-row-size); user-select: none; }
.dwe-row.dwe-columns > .dwe-name { padding-inline-start: var(--dwe-file-icon-inset); }
.dwe .dwe-tile { min-height: 99px; height: 100%; padding: 6px 5px; text-align: center; }
.dwe-tile .dwe-name { flex-direction: column; gap: 5px; }
.dwe-thumbnail {
  position: relative; display: grid; place-items: center; inline-size: 100%; max-inline-size: 110px;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr); block-size: 60px; pointer-events: none;
}
.dwe-thumbnail-frame {
  position: relative; inline-size: min(100%, 97px); aspect-ratio: 154 / 95;
  overflow: hidden; border-radius: 13% / 21%; corner-shape: round;
}
.dwe-thumbnail-frame img {
  display: block; inline-size: 100%; block-size: 100%; object-fit: contain;
}
.dwe-thumbnail-frame:not([data-video]) {
  display: grid; place-items: center; grid-template: minmax(0, 1fr) / minmax(0, 1fr);
}
.dwe-thumbnail-frame:not([data-video]) img {
  inline-size: auto; block-size: auto; max-inline-size: 100%; max-block-size: 100%;
  border-radius: 13px; corner-shape: round;
}
.dwe-thumbnail-frame[data-video] img { object-fit: cover; }
.dwe-thumbnail-frame[data-video]::after {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(transparent 50%, oklch(from var(--dwe-video-overlay-ink) l c h / 46.667%));
}
.dwe-video-mark {
  position: absolute; display: flex; z-index: 1; inset-inline-start: 8.44%; inset-block-end: 15.48%; color: var(--dwe-media-light);
}
.dwe-video-mark svg { width: 7.5cqw; max-width: 8px; height: auto; }
.dwe-tile .dwe-name > span:last-child {
  flex: none; block-size: 2lh;
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2;
  white-space: normal; overflow-wrap: anywhere;
}
.dwe-row[aria-pressed="true"], .dwe-row[aria-pressed="true"]:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dwe-blue) 20%, transparent);
}
.dwe-name, .dwe-preview-name, .dwe-preview-drag { display: flex; align-items: center; gap: 7px; }
.dwe-name svg, .dwe-preview-name svg { flex: none; }
.dwe-name > span:last-child, .dwe-preview-filename {
  min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.dwe-meta { opacity: .72; font-size: 12px; }
.dwe-status { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; }
.dwe-status, .dwe-status-bar .dwe-tool { color: var(--dsw-alias-label-tertiary, #7A7A7A); }
.dwe-status-bar {
  flex: none; display: flex; align-items: center; gap: 4px;
  padding: 2px var(--dwe-panel-inset); border-top: 1px solid transparent; background-position: center top;
}
.dwe-status-actions { margin-inline-start: auto; }
.dwe[data-preview-open] .dwe-status-bar:not(:hover, :focus-within) > :not(.dwe-status, [data-dwe-tool="preview"]) {
  opacity: 0; pointer-events: none;
}
@media (prefers-reduced-motion: no-preference) {
  .dwe-status-bar > :not(.dwe-status) { transition: opacity 150ms ease-out; }
}
.dwe-status-bar > .dwe-extension-group { flex: 0 1 auto; min-width: min(28px, 100%); max-width: 45%; overflow-x: auto; scrollbar-width: none; }
.dwe-preview {
  min-height: 0; display: flex; flex-direction: column;
  --dwe-preview-bar-height: calc(var(--dwe-file-row-size) + 7px);
}
.dwe-preview-mount, .dwe-preview-pane-host {
  display: flex; flex-direction: column; min-height: 0; min-width: 0; height: 100%;
}
.dwe-preview-mount[hidden] { display: none; }
.dwe-preview-pane-host > .dwe-preview { flex: 1; }
[data-dockkit-float-grip]:has([data-dwe-preview-window-title]) {
  box-sizing: border-box; height: 44px; padding-block: 0; cursor: default;
}
[data-dwe-preview-window-title] { display: flex; align-items: center; gap: 6px; min-width: 0; }
[data-dwe-file-preview-float] [data-dockkit-float-title]:has([data-dwe-preview-window-title]):hover,
[data-dwe-file-preview-float] [data-dwe-preview-window-title]:hover { background: transparent; box-shadow: none; }
[data-dwe-preview-window-title] > svg { flex: none; }
[data-dwe-preview-window-title] > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
[data-dwe-file-preview-float] [data-dockkit-float-dock] { display: none !important; }
[data-dwe-file-preview-float][data-dwe-float-maximized] {
  position: fixed !important; inset: var(--dwe-window-content-top, 0px) 0 0 !important;
  width: auto !important; height: auto !important; max-width: none; max-height: none;
  border-radius: 0; margin: 0;
}
[data-dwe-float-maximized] [data-dockkit-float-resize] { display: none; }
[data-dwe-float-maximized] [data-dockkit-float-grip] { cursor: default; }
@media (prefers-reduced-motion: no-preference) {
  :root:not([data-dwe-motion-off]) [data-dwe-file-preview-float][data-dwe-float-sidebar-moving] {
    transition-property: left, top, transform, translate;
    transition-duration: 330ms;
    transition-timing-function: cubic-bezier(.16, 1, .3, 1);
  }
}
[data-dwe-file-preview-float][data-dwe-float-minimized]:not([data-dwe-float-motion]) { visibility: hidden; }
[data-dwe-file-preview-float][data-dwe-float-minimized] { pointer-events: none; }
[data-dockkit-host="float"]:has(> [data-dwe-file-preview-float][data-dwe-float-motion]),
[data-dwe-file-preview-float][data-dwe-float-motion] {
  z-index: calc(var(--dsh-dockkit-float-layer, 60) + 1) !important;
}
.dwe-preview-float-controls { display: flex; flex: none; align-items: center; gap: 3px; }
@media (hover: hover) {
  .dwe-preview-bar:has(> .dwe-preview-float-controls) { pointer-events: auto; }
  :is(.dwe-preview-bar, [data-dockkit-float-grip]):not(:hover, :has(:focus-visible))
    > .dwe-preview-float-controls > [data-dwe-preview-secondary] {
    opacity: 0; pointer-events: none;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .dwe-preview-float-controls > [data-dwe-preview-secondary] { transition: opacity 160ms ease-out; }
}
.dwe-preview-float-controls > button,
[data-dwe-file-preview-float] [data-dockkit-float-grip] > button[data-dockkit-float-close] {
  --dwe-icon-ink: currentColor;
  display: grid; place-items: center; flex: none; width: var(--dwe-tool-size); height: var(--dwe-tool-size);
  padding: 0; border: none; border-radius: var(--dwe-ui-radius); background: transparent;
  color: var(--dwe-preview-tool-color); cursor: pointer;
}
:is(.dwe-preview-float-controls > button, [data-dwe-file-preview-float] [data-dockkit-float-grip] > button[data-dockkit-float-close]):is(:hover, :active):not(:disabled) {
  background: var(--dwe-preview-header-hover, var(--dwe-tool-hover));
}
:is(.dwe-preview-float-controls > button, [data-dwe-file-preview-float] [data-dockkit-float-grip] > button[data-dockkit-float-close]):focus-visible {
  outline: 2px solid var(--dwe-accent); outline-offset: -2px;
}
.dwe-preview-float-controls > button > svg { pointer-events: none; }
.dwe-preview-bar > .dwe-preview-float-controls { margin-inline-start: auto; pointer-events: auto; }
.dwe-preview-bar {
  --dwe-preview-header-hover: color-mix(in srgb, var(--dwe-tool-hover) 40%, transparent);
  position: relative; z-index: 1; box-sizing: border-box;
  height: var(--dwe-preview-bar-height);
  border-bottom: 0; pointer-events: none;
}
:is(.dwe-head, .dwe-preview-bar) {
  --dwe-header-rgb: 255 255 255;
  --dwe-header-rule-top: rgb(255 255 255 / 60%);
  --dwe-header-rule-bottom: rgb(128 128 128 / 10%);
  --dwe-header-rule-inset: var(--dwe-rule-inset);
}
body[data-ds-dark-theme] :is(.dwe-head, .dwe-preview-bar) {
  --dwe-header-rgb: 21 21 23;
  --dwe-header-rule-top: rgb(255 255 255 / 10%);
  --dwe-header-rule-bottom: rgb(35 35 37 / 30%);
  --dwe-header-rule-inset: 0px;
}
:is(.dwe-head, .dwe-preview-bar)::before, :is(.dwe-head, .dwe-preview-bar)::after,
:is(.dwe-head, .dwe-preview-bar) .dwe-header-blur {
  content: ''; position: absolute; inset: 0; pointer-events: none;
}
:is(.dwe-head, .dwe-preview-bar)::before {
  z-index: -4; backdrop-filter: blur(3px);
}
/* Stacked Gaussian variances add. The feathered layers raise 3px to 10px, then to 20px. */
:is(.dwe-head, .dwe-preview-bar) .dwe-header-blur {
  z-index: -3; backdrop-filter: blur(9.54px);
  mask-image: linear-gradient(to bottom, #000 75%, transparent);
}
:is(.dwe-head, .dwe-preview-bar)::after {
  z-index: -2; backdrop-filter: blur(17.32px);
  mask-image: linear-gradient(to bottom, #000 50%, transparent 75%);
}
:is(.dwe-head, .dwe-preview-bar) .dwe-header-tint {
  position: absolute; z-index: -1; inset: 0; pointer-events: none;
  background:
    linear-gradient(var(--dwe-header-rule-top), var(--dwe-header-rule-top))
      center calc(100% - 1px) / 100% 1px no-repeat,
    linear-gradient(var(--dwe-header-rule-bottom), var(--dwe-header-rule-bottom))
      center bottom / calc(100% - 2 * var(--dwe-header-rule-inset)) 1px no-repeat,
    linear-gradient(to bottom, rgb(var(--dwe-header-rgb)), rgb(var(--dwe-header-rgb) / 25%));
}
.dwe-preview-bar > .dwe-preview-tabs { pointer-events: auto; }
[data-dwe-docked-preview] > .dwe-preview-bar > .dwe-header-tint::before {
  content: ''; position: absolute; inset: 0 0 auto;
  border-block-start: .5px solid var(--dsw-alias-border-l4, var(--dwe-line));
  background: var(--dsw-alias-bg-base, var(--dwe-tool-background));
}
html[data-dwe-dock-preview-drag] [data-sidebar-right-panel] [data-dockkit-caret] { visibility: hidden; }
[data-sidebar-right-panel] [data-dockkit-pane]:has([data-dwe-docked-preview]) [data-dockkit-strip] :is(
  [data-dockkit-tab]:not(:hover, :focus-visible, :has(:focus-visible)) > [data-dockkit-tab-title],
  :is([data-dockkit-add-tab], [data-dockkit-split-button], [data-dockkit-strip-chrome] button):not(:hover, :focus-visible) > svg
) { opacity: .45; }
.dwe-preview-bar + .dwe-preview-body:has(
  > .dwe-preview-anchor > .dwe-preview-surface > :is(.dwe-image-scroll, .dwe-pdf-scroll, .dwe-office-preview),
  > .dwe-preview-anchor > .dwe-preview-surface > .dwe-text-file > .dwe-text,
  > .dwe-preview-anchor > .dwe-preview-surface > .dwe-markdown-file > .dwe-markdown-scroll,
  > .dwe-preview-anchor > .dwe-preview-surface > .dwe-markdown-file > .dwe-text-file > .dwe-text
) {
  --dwe-preview-top-inset: var(--dwe-preview-bar-height);
  margin-block-start: calc(-1 * var(--dwe-preview-top-inset));
}
.dwe-preview-bar[data-dwe-media-header] {
  color: oklch(from var(--dwe-media-header-ink-source) l max(c, .014) var(--dwe-media-hue));
}
.dwe-preview-tabs {
  display: flex; flex: 1 1 auto; min-width: 0; align-items: center;
  padding-inline: 3px;
}
.dwe-preview-name {
  flex: 0 0 auto; max-width: 100%; height: var(--dwe-file-row-size);
  box-sizing: border-box;
}
.dwe button.dwe-preview-drag, .dwe button.dwe-preview-drag:hover:not(:disabled) {
  min-width: 0; height: 100%; width: 100%; box-sizing: border-box;
  padding-inline: var(--dwe-file-icon-inset);
  text-align: start; background: transparent; user-select: none; cursor: var(--dwe-preview-label-cursor, default);
}
.dwe-preview-drag[data-dwe-locate] { --dwe-preview-label-cursor: pointer; }
.dwe-preview-icon { display: grid; place-items: center; flex: 0 0 var(--dwe-file-icon-size); pointer-events: none; }
.dwe-preview-drag[data-draggable] { touch-action: none; }
html[data-dwe-preview-dragging], html[data-dwe-preview-dragging] * { cursor: grabbing !important; }
html[data-dwe-preview-dragging] iframe { pointer-events: none !important; }
.dwe-preview-body {
  --dwe-preview-action-inset: 10px;
  --dwe-preview-action-gap: 6px;
  --dwe-preview-action-step: calc(var(--dwe-tool-size) + var(--dwe-preview-action-gap));
  --dwe-preview-action-start: calc(var(--dwe-preview-top-inset, 0px) + var(--dwe-preview-action-inset));
  position: relative; flex: 1 1 auto; min-height: 0; overflow: auto;
}
.dwe-preview-anchor, .dwe-preview-surface { height: 100%; min-height: 0; }
.dwe-preview-anchor { display: contents; }
.dwe-preview-anchor:empty { display: none; }
.dwe-preview-placeholder { position: absolute; inset: 0; }
.dwe-preview-loading-cover {
  position: absolute; inset: var(--dwe-preview-top-inset, 0px) 0 0; z-index: 2;
  display: grid; place-items: center; background: var(--dwe-preview-loading-surface);
}
.dwe-preview-loading-cover[data-ready] { opacity: 0; visibility: hidden; pointer-events: none; }
@media (prefers-reduced-motion: no-preference) {
  .dwe-preview-loading-cover[data-ready] { transition: opacity 180ms ease-out, visibility 0s 180ms; }
}
.dwe-preview-body:has(.dwe-preview-media-action, .dwe-office-preview[data-dwe-outline]) { --dwe-extra-slot: var(--dwe-preview-action-step); }
.dwe button.dwe-preview-media-action {
  position: absolute; z-index: 2;
  top: var(--dwe-preview-action-start); right: 20px;
}
.dwe-preview-body > [data-dwe-extension-area="preview-actions"] {
  --dwe-extension-top: calc(var(--dwe-preview-action-start) + var(--dwe-extra-slot, 0px));
  position: absolute; z-index: 2; top: var(--dwe-extension-top); right: 12px;
  flex-direction: column; gap: var(--dwe-preview-action-gap); padding: 8px; margin-top: -8px;
  max-height: max(var(--dwe-tool-size), calc(100% - var(--dwe-extension-top))); overflow-y: auto; scrollbar-width: none;
}
.dwe-preview-body :is(button.dwe-preview-media-action, button.dwe-extension-button) {
  --dwe-icon-ink: currentColor;
  color: var(--dwe-preview-tool-color); border: 1px solid var(--dwe-line);
  background: color-mix(in srgb, var(--dwe-tool-state-background, var(--dwe-tool-background)) var(--dwe-preview-tool-fill, 50%), transparent);
  backdrop-filter: blur(6px);
  box-shadow: var(--dwe-floating-tool-shadow);
}
.dwe-preview-body :is(button.dwe-preview-media-action, button.dwe-extension-button):hover:not(:disabled) {
  --dwe-preview-tool-fill: 80%;
}
.dwe-preview-body :is(button.dwe-preview-media-action, button.dwe-extension-button):disabled {
  color: color-mix(in srgb, var(--dwe-preview-tool-color) 40%, var(--dwe-tool-background)); opacity: 1;
}
.dwe-preview-body :is(button.dwe-preview-media-action, button.dwe-extension-button) > svg {
  width: 18px; height: 18px;
}
.dwe-preview-action-error { position: absolute; z-index: 2; top: var(--dwe-preview-action-start); margin: 0 54px 0 10px; }
.dwe [data-dshpx-body="archive"] [data-dwe-archive-collapsed] > .dshpx-list { flex: 1 1 auto; min-height: 0; }
.dwe [data-dshpx-body="archive"] [data-dwe-archive-collapsed] > .dshpx-detail { flex: none; }
.dwe-archive-detail-bar {
  display: flex; align-items: center; flex: none; min-width: 0;
  min-height: var(--dwe-file-row-size); padding-inline-end: var(--dwe-panel-inset);
  border-bottom: 1px solid var(--dwe-hairline);
}
.dwe .dwe-archive-detail-bar > .dshpx-detail-head {
  flex: 1 1 auto; min-width: 0; border: 0; background: transparent;
}
.dwe-archive-detail-content:not([hidden]) { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; }
.dwe .dwe-archive-toggle { margin-inline-start: auto; }
.dwe-html-preview { display: block; width: 100%; height: 100%; border: 0; }
.dwe-preview-cover {
  position: relative; display: grid; place-items: center; isolation: isolate;
  height: 100%; min-height: 112px; box-sizing: border-box; padding: 6px 12px;
  overflow: hidden; background: var(--dwe-tint);
}
.dwe-cover-content { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: center; gap: 8px; width: 100%; }
.dwe-cover-action { display: flex; align-items: center; gap: 10px; }
.dwe .dwe-cover-open {
  padding: 7px 12px; border: 1px solid var(--dwe-line); border-radius: var(--dwe-ui-radius);
  background: var(--dsw-alias-bg-base, Canvas); white-space: nowrap; cursor: pointer;
}
.dwe-cover-details {
  display: grid; grid-template-columns: minmax(0, 1fr); justify-items: center; gap: 3px;
  max-width: 100%; min-width: 0; box-sizing: border-box; padding: 2px 8px; border-radius: 5px;
}
.dwe-cover-file { max-width: 100%; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dwe-cover-size { font-size: 12px; opacity: .72; }
.dwe-pdf-scroll {
  position: relative; overflow-anchor: none; box-sizing: border-box; height: 100%; padding-block-start: var(--dwe-preview-top-inset, 0px);
  overflow: auto; scrollbar-gutter: stable both-edges; background: var(--dwe-tint);
}
.dwe-pdf-scroll[data-dwe-pan-ready] { cursor: grab; }
.dwe-pdf-scroll:focus-visible, .dwe-image-scroll:focus-visible { outline: 2px solid var(--dwe-blue); outline-offset: -2px; }
.dwe [data-dwe-zoom-surface] { width: calc(var(--dwe-fit-width, 0px) * var(--dwe-preview-zoom, 1)); }
.dwe-pdf-page {
  height: calc(var(--dwe-fit-height) * var(--dwe-preview-zoom, 1));
  margin: 8px auto; background: white; color: #202124; box-shadow: 0 1px 3px #0002;
}
.dwe-pdf-bitmap:not([hidden]), .dwe-pdf-bitmap canvas { display: block; width: 100%; height: 100%; }
.dwe-pdf-more { height: 1px; }
.dwe-office-preview { position: relative; height: 100%; background: var(--dsw-alias-bg-base, Canvas); }
.dwe-office-frame { display: block; box-sizing: border-box; width: 100%; height: 100%; border: 0; }
.dwe-office-frame:focus { outline: none; }
.dwe-office-frame[data-loading] { position: absolute; inset: 0; visibility: hidden; pointer-events: none; }
.dwe-office-preview > .dwe-preview-hint { padding-block-start: calc(12px + var(--dwe-preview-top-inset, 0px)); }
.dwe-preview-hint {
  display: grid; place-items: center; min-height: 100%; margin: 0; padding: 12px; box-sizing: border-box;
  color: color-mix(in srgb, currentColor 62%, transparent); text-align: center; font-weight: 400;
}
.dwe-image-scroll {
  position: relative; height: 100%; overflow: hidden; touch-action: none; user-select: none;
}
.dwe-pdf-scroll[data-dwe-panning], .dwe-image-scroll[data-dwe-panning] { cursor: grabbing; }
.dwe-image {
  position: absolute; top: calc(50% + var(--dwe-preview-top-inset, 0px) / 2); left: 50%; display: block; height: auto;
  transform: translate(calc(-50% + var(--dwe-image-x, 0px)), calc(-50% + var(--dwe-image-y, 0px)));
}
.dwe-video-viewport {
  height: 100%; min-height: 0; display: grid; place-items: center; overflow: hidden;
  container-type: size; background: var(--dsw-alias-bg-base, var(--dwe-tool-background)); user-select: none;
}
.dwe-video-stage {
  position: relative; container-type: size; overflow: hidden;
  width: min(100cqw, calc(100cqh * var(--dwe-video-aspect)));
  height: min(100cqh, calc(100cqw / var(--dwe-video-aspect)));
  background: #1d1b1a; color: white;
}
.dwe-video-frame { display: block; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; pointer-events: none; }
video.dwe-video-frame:not([data-ready]) { visibility: hidden; }
.dwe-video-intro {
  --dwe-video-play-size: clamp(22px, min(13cqw, 17cqh), 44px);
  position: absolute; inset: 0; background: rgb(0 0 0 / 26%);
}
.dwe :is(.dwe-video-start, .dwe-video-toggle, .dwe-music-play) {
  display: grid; place-items: center; flex: none; padding: 0; cursor: pointer;
}
.dwe button.dwe-video-start {
  position: absolute; top: 50%; left: 50%; translate: -50% -50%;
  width: var(--dwe-video-play-size); height: var(--dwe-video-play-size);
  box-sizing: border-box; aspect-ratio: 1; border-radius: 50%; corner-shape: round; clip-path: circle(50%);
  color: var(--dwe-video-ink);
  background: color-mix(in srgb, var(--dwe-media-light) 40%, transparent);
  backdrop-filter: blur(6px);
}
.dwe button.dwe-video-start:is(:hover, :active):not(:disabled) {
  background: color-mix(in srgb, oklch(from #f2e9e2 l c var(--dwe-media-hue)) 40%, transparent);
}
.dwe-video-start svg { width: 100%; height: 100%; }
.dwe-video-details {
  position: absolute; inset: calc(50% + var(--dwe-video-play-size) / 2 + min(3cqh, 8px)) 8px auto;
  display: grid; justify-items: center; gap: 2px; text-align: center; pointer-events: none;
}
.dwe-video-name {
  max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 700;
  font-size: clamp(9px, min(5cqh, 6cqw), 14px); line-height: 1.15;
}
.dwe-video-size { display: flex; align-items: center; gap: 3px; font-size: 10px; line-height: 1.1; }
.dwe button.dwe-video-info {
  display: grid; place-items: center; flex: none; padding: 0; width: 13px; height: 13px;
  border-radius: 50%; cursor: help; pointer-events: auto;
}
.dwe-video-info svg { display: block; width: 10px; height: 10px; }
.dwe button.dwe-video-info:is(:hover, :active):not(:disabled) { background: rgb(255 255 255 / 16%); }
.dwe-video-tooltip {
  display: none; position: absolute; bottom: calc(100% + 5px); left: 50%; translate: -50% 0;
  width: max-content; max-width: min(270px, 100%); box-sizing: border-box;
  gap: 3px; padding: 7px 9px; border-radius: 6px;
  background: rgb(15 15 16 / 85%); color: white;
  font-size: 11px; line-height: 1.35; overflow-wrap: anywhere;
}
.dwe-video-details:has(.dwe-video-info:is(:hover, :focus-visible)) .dwe-video-tooltip { display: grid; }
.dwe-video-meta-file { font-weight: 550; }
.dwe-video-message {
  position: absolute; top: 50%; left: 50%; translate: -50% -50%;
  color: white; background: rgb(15 15 16 / 60%); padding: 5px 8px; border-radius: 5px; white-space: nowrap;
}
.dwe-video-dock {
  --dwe-video-controls-size: 26px;
  position: absolute; z-index: 2; inset: auto 0 0;
  padding: 16px min(3cqw, 12px) min(3cqh, 10px);
}
.dwe-video-dock::before {
  content: ''; position: absolute; inset: 0; pointer-events: none; opacity: 1;
  background: linear-gradient(to top, rgb(0 0 0 / 40%), transparent);
  transition: opacity var(--dwe-video-bar-duration, 0s) ease-out;
}
.dwe-video-dock[data-autohide]:not(:hover, :has(:focus-visible))::before {
  opacity: 0; transition-delay: var(--dwe-media-collapse-delay);
}
.dwe-video-control-row {
  position: relative; opacity: 1; transform: translateY(0);
  transition: opacity var(--dwe-video-bar-duration, 0s) ease-out,
    transform var(--dwe-video-bar-duration, 0s) ease-out;
}
.dwe-video-dock[data-autohide]:not(:hover, :has(:focus-visible)) > .dwe-video-control-row {
  opacity: 0; transform: translateY(var(--dwe-video-bar-slide, 0px));
  transition-delay: var(--dwe-media-collapse-delay);
}
.dwe-video-controls {
  height: var(--dwe-video-controls-size); padding-inline-start: var(--dwe-video-controls-size);
  display: flex; align-items: center; border-radius: 999px;
  clip-path: inset(0 var(--dwe-video-progress-inset, 0px) 0 0 round 999px);
  transition: clip-path var(--dwe-media-collapse-duration, 0s) ease var(--dwe-video-progress-delay, 0s);
  background: color-mix(in srgb, var(--dwe-media-light) 40%, transparent);
  backdrop-filter: blur(6px); color: var(--dwe-video-ink);
  --dwe-seek-track: oklch(from #e8ddd9 l c var(--dwe-media-hue));
}
.dwe button.dwe-video-toggle {
  position: absolute; inset: 0 auto auto 0;
  width: var(--dwe-video-controls-size); height: var(--dwe-video-controls-size);
  border-radius: 50%; color: var(--dwe-video-ink);
}
.dwe-video-toggle svg { width: 14px; height: 14px; pointer-events: none; }
.dwe-video-dock[data-ended]:not([data-replay-condensed], :hover, :has(:focus-visible)) .dwe-video-controls,
.dwe-video-dock[data-ended][data-replay-condensed]
  .dwe-video-control-row:not(:has(> .dwe-video-toggle:is(:hover, :focus-visible)))
  > .dwe-video-controls:not(:hover, :has(:focus-visible)) {
  --dwe-video-progress-inset: calc(100% - var(--dwe-video-controls-size));
  --dwe-video-progress-delay: var(--dwe-media-collapse-delay);
  --dwe-video-progress-visibility: hidden;
  --dwe-video-progress-hide: calc(var(--dwe-media-collapse-delay) + var(--dwe-media-collapse-duration, 0s));
}
.dwe-video-controls > .dwe-media-progress {
  visibility: var(--dwe-video-progress-visibility, visible);
  transition: visibility 0s var(--dwe-video-progress-hide, 0s);
}
@media (prefers-reduced-motion: no-preference) {
  :root:not([data-dwe-motion-off]) :is(.dwe-video-controls, .dwe-music-capsule) { --dwe-media-collapse-duration: 150ms; }
  .dwe-video-dock { --dwe-video-bar-duration: 180ms; }
  :root:not([data-dwe-motion-off]) .dwe-video-dock { --dwe-video-bar-slide: 10px; }
}
@starting-style {
  .dwe-video-dock[data-autohide]:not(:hover, :has(:focus-visible))::before { opacity: 1; }
  .dwe-video-dock[data-autohide]:not(:hover, :has(:focus-visible)) > .dwe-video-control-row {
    opacity: 1; transform: translateY(0);
  }
  .dwe-video-dock[data-ended] > .dwe-video-control-row {
    opacity: 0; transform: translateY(var(--dwe-video-bar-slide, 0px));
  }
  .dwe-video-controls { clip-path: inset(0 round 999px); }
  .dwe-video-controls > .dwe-media-progress { visibility: visible; }
}
.dwe-media-progress { flex: 1; display: flex; min-width: 0; align-items: center; gap: .85em; font-size: inherit; }
.dwe-media-time { flex: none; font-variant-numeric: tabular-nums; font-weight: 750; letter-spacing: .045em; }
.dwe-video-controls .dwe-media-progress {
  margin-inline: 3px 10px;
  font-size: 11px;
}
.dwe-media-seek {
  appearance: none; cursor: pointer; display: block; flex: 1; min-width: 0; width: 0; height: 16px; margin: 0;
  background: transparent; color: inherit;
}
.dwe-media-seek::-webkit-slider-runnable-track {
  height: var(--dwe-seek-height, 4px); border-radius: 999px;
  background: linear-gradient(to right, currentColor var(--dwe-media-progress), var(--dwe-seek-track) var(--dwe-media-progress));
}
.dwe-media-seek::-webkit-slider-thumb {
  appearance: none; width: var(--dwe-seek-height, 4px); height: var(--dwe-seek-height, 4px); border-radius: 50%; background: currentColor;
}
.dwe-media-seek:disabled { cursor: default; }
.dwe-music-viewport {
  position: relative; display: grid; place-items: center; overflow: hidden;
  height: 100%; min-height: 0; box-sizing: border-box; container-type: size;
  color: var(--dwe-music-ink); background: var(--dsw-alias-bg-base, Canvas);
}
.dwe-music-card, .dwe-music-capsule {
  position: relative; container-type: inline-size;
}
.dwe-music-card {
  display: flex; flex-direction: column; align-items: center;
  width: min(calc(100% - 24px), 343px); gap: clamp(10px, 4.3cqw, 16px);
}
.dwe-music-card[data-horizontal] { flex-direction: row; }
.dwe-music-cover {
  position: relative; display: grid; place-items: center; flex: none; overflow: hidden; contain: paint;
  border-radius: 50%; corner-shape: round;
  background: var(--dwe-music-control); color: var(--dwe-music-secondary);
}
.dwe-music-artwork { position: absolute; inset: 0; display: grid; place-items: center; pointer-events: none; }
.dwe-music-artwork img { width: 100%; height: 100%; object-fit: cover; position: absolute; inset: 0; }
.dwe-music-artwork svg { width: 100%; height: 100%; }
@media (prefers-reduced-motion: no-preference) {
  :root:not([data-dwe-motion-off]) .dwe-music-artwork { animation: dwe-music-rotate 20s linear infinite paused; }
  :root:not([data-dwe-motion-off]) .dwe-music-cover[data-playing] > .dwe-music-artwork[data-dwe-motion] { animation-play-state: running; }
}
@keyframes dwe-music-rotate { to { transform: rotate(1turn); } }
.dwe-music-card > .dwe-music-cover {
  width: 30.03cqw; height: 30.03cqw;
}
.dwe-music-card[data-horizontal] > .dwe-music-cover {
  width: min(30.03cqw, calc(100cqh - 8px)); height: min(30.03cqw, calc(100cqh - 8px));
}
.dwe button.dwe-music-play {
  position: absolute; width: var(--dwe-circle-size); height: var(--dwe-circle-size);
  border-radius: 50%; corner-shape: round; clip-path: circle(50%);
  background: var(--dwe-music-control); color: var(--dwe-music-ink);
}
.dwe button.dwe-music-play:is(:hover, :active):not(:disabled) {
  background: var(--dwe-music-control-hover);
}
.dwe .dwe-video-toggle:is(:hover, :active):not(:disabled) {
  background: oklch(from currentColor l max(c, .025) var(--dwe-media-hue) / 8%);
}
.dwe-music-play svg { width: 100%; height: 100%; }
.dwe-music-card .dwe-music-play { --dwe-circle-size: min(9.04cqw, 30cqh); }
.dwe-music-details { min-width: 0; display: grid; gap: 2.6cqw; }
.dwe-music-card > .dwe-music-details { width: 68%; }
.dwe-music-card[data-horizontal] > .dwe-music-details { flex: 1; width: auto; gap: min(2.6cqw, 6cqh); }
.dwe-music-title, .dwe-music-artist { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dwe-music-title-track { display: block; overflow: hidden; text-overflow: ellipsis; }
.dwe-music-title-track > [aria-hidden] { display: none; }
@media (prefers-reduced-motion: no-preference) {
  :root:not([data-dwe-motion-off]) .dwe-music-title[data-scrolling] > .dwe-music-title-track {
    position: relative; display: flex; gap: 1.25em; width: max-content;
    animation: dwe-music-marquee var(--dwe-marquee-duration) linear infinite paused;
  }
  :root:not([data-dwe-motion-off]) .dwe-music-title[data-scrolling] > .dwe-music-title-track[data-dwe-motion] { animation-play-state: running; }
  :root:not([data-dwe-motion-off]) .dwe-music-title[data-scrolling] > .dwe-music-title-track > [aria-hidden] { display: block; }
}
@keyframes dwe-music-marquee { to { transform: translateX(calc(-50% - .625em)); } }
.dwe-music-title { font-size: clamp(15px, 6.85cqw, 24px); line-height: 1.15; font-weight: 750; }
.dwe-music-artist { font-size: clamp(11px, 4.45cqw, 16px); line-height: 1.2; font-weight: 450; color: var(--dwe-music-secondary); }
.dwe-music-details .dwe-media-progress { font-size: clamp(9px, 3cqw, 11px); }
.dwe-music-card[data-horizontal] .dwe-music-title { font-size: min(clamp(15px, 6.85cqw, 24px), 25cqh); }
.dwe-music-card[data-horizontal] .dwe-music-artist { font-size: min(clamp(11px, 4.45cqw, 16px), 19cqh); }
.dwe-music-card[data-horizontal] .dwe-media-progress { font-size: min(clamp(9px, 3cqw, 11px), 18cqh); }
.dwe-music-card[data-horizontal] .dwe-media-seek { height: min(16px, 24cqh); }
.dwe .dwe-music-restore {
  color: oklch(from var(--dsw-alias-label-tertiary, #7a7a7a) l max(c, .022) var(--dwe-media-hue));
}
.dwe .dwe-music-restore:is(:hover, :active, :focus-visible):not(:disabled) {
  color: oklch(from var(--dwe-media-action-hover-source) l max(c, .022) var(--dwe-media-hue));
}
.dwe-music-error { position: absolute; top: calc(100% + 2px); width: 100%; text-align: center; font-size: 10px; color: var(--dwe-music-secondary); }
.dwe.dwe-music-float {
  position: fixed; z-index: 300; inset: auto 16px 20px auto; height: auto;
  width: min(202px, calc((100vw - 32px) / 2)); overflow: visible; container-type: normal;
  pointer-events: none;
  filter: drop-shadow(0 3px 7px oklch(from rgb(55 32 20 / 24%) l c var(--dwe-media-hue) / alpha));
}
.dwe.dwe-music-float[data-dwe-in-conversation] {
  inset: var(--dwe-capsule-top) var(--dwe-capsule-right) auto auto;
  width: min(202px, calc(var(--dwe-capsule-width) / 2));
}
.dwe.dwe-music-float[data-dwe-positioned] { inset: var(--dwe-capsule-y) auto auto var(--dwe-capsule-x); }
.dwe-music-capsule {
  --dwe-capsule-ratio: calc(120 / 404);
  --dwe-capsule-travel: calc(1 - var(--dwe-capsule-ratio));
  --dwe-capsule-delay: 0s;
  --dwe-capsule-duration: var(--dwe-media-collapse-duration, 0s);
  display: grid; align-items: center; grid-template-columns: 26.4% minmax(0, 1fr) 28px; column-gap: 6.4%;
  box-sizing: border-box; height: auto; aspect-ratio: 404 / 120; padding: 0 6% 0 3%;
  border-radius: 999px; corner-shape: round;
  background: var(--dwe-music-surface); color: var(--dwe-music-ink);
  pointer-events: auto; user-select: none; touch-action: none; clip-path: inset(0 round 999px);
  transition: clip-path var(--dwe-capsule-duration) ease var(--dwe-capsule-delay);
}
.dwe-music-capsule[data-dwe-dragging] { cursor: grabbing; }
.dwe-music-capsule:not(:hover, :has(:focus-visible), [data-dwe-dragging]) {
  --dwe-capsule-delay: var(--dwe-media-collapse-delay);
  clip-path: inset(0 calc(100% * var(--dwe-capsule-travel)) 0 0 round 999px);
}
.dwe-music-capsule > .dwe-music-cover {
  --dwe-capsule-cover-size: 26.4cqw;
  position: absolute; z-index: 1;
  left: calc(50% * var(--dwe-capsule-ratio)); top: 50%; translate: -50% -50%;
  width: var(--dwe-capsule-cover-size); height: var(--dwe-capsule-cover-size);
  transition: width var(--dwe-capsule-duration) ease var(--dwe-capsule-delay),
    height var(--dwe-capsule-duration) ease var(--dwe-capsule-delay);
}
.dwe-music-capsule:not(:hover, :has(:focus-visible), [data-dwe-dragging]) > .dwe-music-cover {
  /* Container units exclude the capsule's 9% horizontal padding. */
  --dwe-capsule-cover-size: calc(100cqw / .91 * var(--dwe-capsule-ratio));
}
.dwe-music-capsule :is(.dwe-music-details, .dwe-music-restore, .dwe-music-play) {
  transition: opacity var(--dwe-capsule-duration) ease var(--dwe-capsule-delay), visibility 0s;
}
.dwe-music-capsule:not(:hover, :has(:focus-visible), [data-dwe-dragging]) :is(.dwe-music-details, .dwe-music-restore, .dwe-music-play) {
  opacity: 0; visibility: hidden;
  transition-delay: var(--dwe-capsule-delay), calc(var(--dwe-capsule-delay) + var(--dwe-capsule-duration));
}
@starting-style {
  .dwe-music-capsule:not(:hover, :has(:focus-visible), [data-dwe-dragging]) { clip-path: inset(0 round 999px); }
  .dwe-music-capsule:not(:hover, :has(:focus-visible), [data-dwe-dragging]) > .dwe-music-cover {
    --dwe-capsule-cover-size: 26.4cqw;
  }
  .dwe-music-capsule:not(:hover, :has(:focus-visible), [data-dwe-dragging]) :is(.dwe-music-details, .dwe-music-restore, .dwe-music-play) {
    opacity: 1; visibility: visible;
  }
}
.dwe-music-capsule > .dwe-music-details { grid-column: 2; }
.dwe-music-capsule > .dwe-music-restore { grid-column: 3; }
.dwe-music-capsule .dwe-music-play {
  --dwe-circle-size: 13.2cqw;
  background: color-mix(in srgb, var(--dwe-music-control) 94%, transparent);
  box-shadow: inset 0 0 0 .7cqw oklch(from var(--dwe-media-light) l c h / 22%);
}
.dwe-music-capsule .dwe-music-details { --dwe-capsule-text-size: clamp(9px, 7cqw, 13px); gap: 2.1cqw; }
.dwe-music-capsule :is(.dwe-music-title, .dwe-music-details .dwe-media-progress) { font-size: var(--dwe-capsule-text-size); }
.dwe-music-capsule .dwe-media-progress { gap: .4em; }
.dwe-music-capsule .dwe-media-seek { --dwe-seek-height: 3px; height: 14px; }
.dwe-text {
  box-sizing: border-box; height: 100%; overflow: auto; overflow-anchor: none;
  margin: 0; padding: calc(12px + var(--dwe-preview-top-inset, 0px)) 12px 12px;
  white-space: pre-wrap; overflow-wrap: anywhere; font: 12px/18.6px monospace;
}
.dwe-text-limit { margin: 18.6px 0 0; }
.dwe-text-file { position: relative; display: flex; flex-direction: column; height: 100%; min-height: 0; }
.dwe-text-file > :is(.dwe-text, .dwe-preview-hint) { flex: 1; min-height: 0; }
.dwe button.dwe-selection-quote {
  --dwe-quote-fill: var(--dsw-alias-markdown-tag, var(--dwe-preview-tab-active));
  position: absolute; z-index: 2; box-sizing: border-box; height: var(--dwe-file-row-size);
  max-width: calc(100% - 12px); padding: 0 10px; border: 1px solid currentColor;
  border-radius: var(--dsw-radius-sm, var(--dwe-ui-radius));
  background: var(--dwe-quote-fill);
  color: var(--dsw-alias-label-link, #3262e9); box-shadow: var(--dwe-floating-tool-shadow);
  font-size: var(--dsh-content-font-size-secondary, 13px); font-weight: 400; line-height: 1.4;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; cursor: pointer;
}
.dwe button.dwe-selection-quote:hover:not(:disabled) {
  background-color: color-mix(in srgb, var(--dwe-quote-fill) 90%, black);
}
.dwe-message-quote {
  color: var(--dsw-alias-label-link, #3262e9); white-space: pre-wrap; overflow-wrap: anywhere;
  font: inherit; padding: 0; border: 0; background: transparent; max-inline-size: 100%; text-align: start;
}
button.dwe-message-quote { cursor: pointer; }
button.dwe-message-quote:hover { text-decoration: underline; }
.dwe-text-pages {
  display: flex; flex: none; justify-content: flex-end; gap: 6px; padding: 3px 8px;
  border-top: 1px solid var(--dwe-hairline);
}
.dwe-text-pages button { padding: 3px 8px; }
.dwe-markdown-file { position: relative; display: flex; flex-direction: column; height: 100%; min-height: 0; }
.dwe-markdown-file > .dwe-text-file { flex: 1; min-height: 0; }
.dwe-markdown-scroll {
  box-sizing: border-box; flex: 1; min-height: 0; overflow: auto; overscroll-behavior: contain;
  padding: calc(16px + var(--dwe-preview-top-inset, 0px)) clamp(14px, 5%, 34px) 22px;
  color: var(--dsw-alias-label-primary, #212529); overflow-wrap: anywhere;
  font-family: var(--dsw-alias-font-family-base, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif);
  font-size: var(--dsh-content-font-size-secondary, 13px); line-height: 1.72;
}
.dwe-markdown-scroll:focus-visible { outline: 2px solid var(--dwe-blue); outline-offset: -2px; }
.dwe-markdown { max-width: 820px; margin: 0 auto; }
.dwe-markdown > :first-child { margin-block-start: 0; }
.dwe-markdown :is(h1, h2, h3, h4, h5, h6) { margin: 1.5em 0 .55em; font-weight: 600; line-height: 1.3; }
.dwe-markdown h1 { font-size: 1.75em; }
.dwe-markdown h2 { padding-block-end: .22em; border-block-end: 1px solid var(--dwe-hairline); font-size: 1.4em; }
.dwe-markdown h3 { font-size: 1.18em; }
.dwe-markdown h4 { font-size: 1.05em; }
.dwe-markdown :is(h5, h6) { color: var(--dsw-alias-label-secondary, #555); font-size: 1em; }
.dwe-markdown p { margin: .8em 0; }
.dwe-markdown :is(ul, ol) { margin: .7em 0; padding-inline-start: 1.7em; }
.dwe-markdown li { margin: .28em 0; }
.dwe-markdown li > :is(ul, ol) { margin: .3em 0; }
.dwe-markdown li[data-task] { list-style: none; }
.dwe-markdown .dwe-md-task {
  display: inline-grid; place-items: center; box-sizing: border-box; width: 1em; height: 1em;
  margin-inline-end: .4em; vertical-align: -.05em; border: 1px solid var(--dwe-line); border-radius: 3px;
  font-size: .82em; line-height: 1; color: transparent; user-select: none;
}
.dwe-markdown .dwe-md-task[data-done] {
  color: var(--dwe-accent); border-color: var(--dwe-accent);
  background: color-mix(in srgb, var(--dwe-accent) 14%, transparent);
}
.dwe-markdown blockquote {
  margin: .9em 0; padding: .15em 0 .15em 14px;
  border-inline-start: 3px solid var(--dwe-line); color: var(--dsw-alias-label-secondary, #555);
}
.dwe-markdown blockquote > :first-child { margin-block-start: 0; }
.dwe-markdown blockquote > :last-child { margin-block-end: 0; }
.dwe-markdown hr { margin: 1.5em 0; border: 0; border-block-start: 1px solid var(--dwe-line); }
.dwe-markdown a { color: var(--dsw-alias-label-link, #3262e9); text-decoration: none; }
.dwe-markdown a:hover { text-decoration: underline; }
.dwe-markdown .dwe-md-link { border-block-end: 1px dotted var(--dwe-line); }
.dwe-markdown .dwe-md-inline-code {
  padding: .12em .35em; border-radius: 4px; background: var(--dwe-tint); font-size: .92em;
  font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace;
}
.dwe-markdown pre {
  margin: .9em 0; padding: 10px 12px; overflow: auto; border-radius: 6px; background: var(--dwe-path-surface);
}
.dwe-markdown pre code {
  font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace;
  font-size: 12px; line-height: 1.55; white-space: pre; tab-size: 4;
}
.dwe-md-table { margin: 1em 0; overflow-x: auto; }
.dwe-markdown table { min-width: 50%; border-collapse: collapse; font-size: .96em; }
.dwe-markdown :is(th, td) { padding: 5px 10px; border: 1px solid var(--dwe-line); text-align: start; }
.dwe-markdown th { background: var(--dwe-tint); font-weight: 600; }
.dwe-md-image { display: block; max-width: 100%; height: auto; margin: .9em 0; border-radius: 4px; }
.dwe-md-image-missing {
  display: inline-block; padding: 1px 8px; border: 1px dashed var(--dwe-line); border-radius: 4px;
  color: var(--dsw-alias-label-tertiary, #7a7a7a); font-size: .92em;
}
.dwe-markdown-bar {
  display: flex; flex: none; align-items: center; justify-content: space-between; gap: 8px;
  padding: 3px 8px; border-block-start: 1px solid var(--dwe-hairline);
  color: var(--dsw-alias-label-tertiary, #7a7a7a); font-size: 11px;
}
.dwe-markdown-status { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dwe-markdown-switch { display: flex; flex: none; gap: 2px; padding: 2px; border-radius: 999px; background: var(--dwe-tint); }
.dwe-markdown-switch button {
  padding: 2px 10px; border: 0; border-radius: 999px; background: transparent; color: inherit;
  font: inherit; line-height: 18px; cursor: pointer;
}
.dwe-markdown-switch button[aria-pressed="true"] {
  background: var(--dwe-tool-background); color: var(--dsw-alias-label-primary, #212529);
  box-shadow: var(--dwe-shadow-xs);
}
.dwe-markdown-switch button:focus-visible { outline: 2px solid var(--dwe-accent); outline-offset: 1px; }
.dwe-message { padding: 0 12px; margin: 12px 0; overflow-wrap: anywhere; }
.dwe-error { color: var(--dsw-alias-state-error-primary, #cf4d52); }
.dwe-path-drop-frame {
  position: fixed; z-index: calc(var(--dsh-dockkit-float-layer, 60) - 1); pointer-events: none; box-sizing: border-box;
  margin: 0 4px 4px; border: 4px solid var(--dwe-accent, #4176E6);
}
.dwe-path-drop-frame[data-drop-frame="tabs"] { margin: 0; }
.dwe-path-drop-frame[data-active] { border-width: 8px; }
.dwe-path-drop-frame[data-drop-frame="conversation"]::before {
  content: ''; position: absolute; inset: 0; border-radius: inherit; opacity: 0;
  background: color-mix(in srgb, var(--dsw-alias-bg-base, Canvas) 16%, transparent);
  backdrop-filter: blur(7.5px);
}
.dwe-path-drop-frame[data-drop-frame="conversation"][data-active]::before { opacity: 1; }
:root[data-dwe-motion-off] .dwe-conversation-drop-area,
:root[data-dwe-motion-off] .dwe-path-drop-frame[data-drop-frame="conversation"]::before { backdrop-filter: none; }
@media (prefers-reduced-motion: no-preference) {
  .dwe-path-drop-frame[data-drop-frame="conversation"]::before { transition: opacity 140ms ease-out; }
  :root:not([data-dwe-motion-off]) .dwe-conversation-drop-area::before,
  :root:not([data-dwe-motion-off]) .dwe-path-drop-frame {
    transition: border-width 100ms ease-out;
  }
  @starting-style {
    .dwe-conversation-drop[data-dwe-drop-active] .dwe-conversation-drop-area::before,
    .dwe-path-drop-frame[data-active] { border-width: 4px; }
  }
}
.dwe-file-menu {
  position: fixed; z-index: 100000; box-sizing: border-box; min-width: 172px;
  display: grid; gap: 6px; padding: 4px;
  max-width: calc(100vw - 8px); max-height: calc(100dvh - 8px); overflow: auto; scrollbar-width: thin;
  color: var(--dsw-alias-label-primary, CanvasText);
}
.dwe-file-menu-panel {
  min-width: 0; padding: 4px; border-radius: var(--dsw-radius-lg, 12px);
  background: var(--dsw-menu-surface-fill, var(--dwe-file-menu-surface));
  backdrop-filter: var(--dsw-menu-backdrop-filter, blur(12px));
  --dsw-elevation-stroke-color: var(--dwe-hairline);
  box-shadow: var(--dsw-elevation-prominent, 0 0 0 .5px var(--dwe-hairline), var(--dwe-floating-tool-shadow));
}
.dwe-file-menu button {
  display: flex; align-items: center; gap: 6px; box-sizing: border-box; width: 100%; min-height: 34px; padding: 6px 8px;
  border: 0; border-radius: var(--dsw-radius-md, var(--dwe-ui-radius)); background: transparent; color: inherit;
  font: inherit; font-size: 13px; font-weight: 400; line-height: 20px; text-align: start; cursor: pointer;
}
.dwe-file-menu button > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dwe-file-menu-divider { height: .5px; margin: 3px 8px; background: var(--dsw-alias-border-l2, var(--dwe-line)); }
.dwe-file-menu button:disabled { opacity: .4; cursor: default; }
.dwe-file-menu button:not(:disabled):is(:hover, :focus-visible) {
  background: var(--dsw-alias-interactive-bg-hover, var(--dwe-tool-hover)); outline: none;
}
.dwe-file-menu svg { display: block; flex: none; width: 14px; height: 14px; color: var(--dsw-alias-menu-icon, currentColor); }
.dwe-file-menu :is([data-dwe-action="delete"], [data-dwe-destructive]):not(:disabled) {
  color: var(--dsw-alias-state-error-primary, #b83540);
}
.dwe-file-menu :is([data-dwe-action="delete"], [data-dwe-destructive]) > svg {
  color: inherit; --dwe-icon-ink: currentColor;
}
.dwe-file-dialog {
  box-sizing: border-box; width: min(340px, calc(100vw - 24px)); padding: 16px;
  border: 1px solid var(--dwe-line); border-radius: 10px;
  color: var(--dsw-alias-label-primary, CanvasText); background: var(--dsw-alias-bg-base, Canvas);
  box-shadow: var(--dwe-shadow-lg);
}
.dwe-file-dialog::backdrop { background: var(--dsw-alias-bg-mask-1, rgb(0 0 0 / 25%)); }
.dwe-file-dialog h2 { margin: 0 0 12px; font-size: 15px; }
.dwe-file-dialog label { display: grid; gap: 5px; }
.dwe-file-dialog input {
  min-width: 0; padding: 6px 8px; border-radius: 5px; border: 1px solid var(--dwe-line);
  background: var(--dwe-tint); color: inherit; font: inherit;
}
.dwe-file-dialog p { color: var(--dsw-alias-state-error-primary, #cf4d52); }
.dwe-delete-path { overflow-wrap: anywhere; margin-bottom: 12px; }
.dwe-delete-paths { max-height: 180px; overflow: auto; padding-inline-start: 20px; }
.dwe-delete-paths li + li { margin-top: 4px; }
.dwe-dialog-actions { display: flex; justify-content: flex-end; gap: 6px; margin-top: 12px; }
.dwe-dialog-actions button { padding: 5px 12px; border-radius: var(--dwe-ui-radius); border: 1px solid var(--dwe-line); }
.dwe-dialog-actions button[type="submit"] { background: color-mix(in srgb, var(--dwe-blue) 23%, transparent); }
.dwe-dialog-actions button[data-dwe-action="delete"] { background: #ad303d; color: #fff; }
.dwe-dialog-actions button[data-dwe-action="delete"]:hover:not(:disabled) { background: #942634; }
@container (max-width: 380px) {
  .dwe-columns { grid-template-columns: minmax(0, 1fr) min(62px, 30%); }
  .dwe-columns > .dwe-type-column { display: none; }
}
`;
    }
  });

  // src/extensions/registry.js
  function createExtensionRegistry(definitions) {
    const features = /* @__PURE__ */ new Map();
    const byArea = new Map([...areas].map((area) => [area, []]));
    for (const feature of definitions) {
      let validateValues = function(values) {
        if (!Array.isArray(values) || !values.length || values.some((value) => !matches(preference, value))) {
          invalid("expected values supported by its setting");
        }
        return Object.freeze([...values]);
      };
      const { id, setting, buttons = [], activate, activeValues } = feature;
      const invalid = (detail) => {
        throw new TypeError(`Explorer extension ${id}: ${detail}`);
      };
      if (typeof id !== "string" || !slug.test(id) || features.has(id)) invalid("invalid or duplicate id");
      if (!isLabel(setting?.label) || setting.description !== void 0 && !isLabel(setting.description)) invalid("invalid setting text");
      if (setting.options !== void 0 && (!setting.options || typeof setting.options !== "object" || Array.isArray(setting.options) || Object.keys(setting.options).length < 2 || Object.entries(setting.options).some(([key, label]) => !slug.test(key) || !isLabel(label)))) invalid("invalid options");
      const preference = Object.freeze({
        label: setting.label,
        description: setting.description,
        options: setting.options && Object.freeze({ ...setting.options }),
        default: setting.default ?? (setting.options ? void 0 : false)
      });
      if (!matches(preference, preference.default)) invalid("invalid setting default");
      const enabledValues = validateValues(activeValues ?? (preference.options ? Object.keys(preference.options).filter((value) => value !== preference.default) : [true]));
      if (activate !== void 0 && typeof activate !== "function") invalid("invalid activation handler");
      if (!Array.isArray(buttons)) invalid("buttons must be an array");
      const buttonIds = /* @__PURE__ */ new Set();
      for (const button of buttons) {
        if (typeof button.id !== "string" || !slug.test(button.id) || buttonIds.has(button.id) || !areas.has(button.area) || !isLabel(button.label) || typeof button.icon !== "string" || !Object.hasOwn(interfaceIconAssets, button.icon) || typeof button.run !== "function" || ["visible", "disabled", "pressed"].some((key) => button[key] !== void 0 && typeof button[key] !== "function")) {
          invalid("invalid or duplicate button");
        }
        buttonIds.add(button.id);
        byArea.get(button.area).push(Object.freeze({
          ...button,
          featureId: id,
          values: validateValues(button.values ?? enabledValues)
        }));
      }
      features.set(id, Object.freeze({ id, setting: preference, activate, activeValues: enabledValues }));
    }
    for (const buttons of byArea.values()) Object.freeze(buttons);
    const empty = Object.freeze([]);
    return Object.freeze({
      features: Object.freeze([...features.values()]),
      buttons: (area) => byArea.get(area) ?? empty,
      read(id, values) {
        const setting = features.get(id)?.setting;
        const value = values?.[id];
        return setting && (matches(setting, value) ? value : setting.default);
      },
      accepts(id, value) {
        const setting = features.get(id)?.setting;
        return Boolean(setting && matches(setting, value));
      }
    });
  }
  var extensionAreas, areas, slug, isLabel, matches;
  var init_registry = __esm({
    "src/extensions/registry.js"() {
      init_inject_globals();
      init_interface_icon_assets();
      extensionAreas = Object.freeze({
        sidebarShortcuts: "sidebar-shortcuts",
        previewActions: "preview-actions",
        fileFooter: "file-footer",
        fileToolbar: "file-toolbar"
      });
      areas = new Set(Object.values(extensionAreas));
      slug = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
      isLabel = (value) => typeof value === "string" && value.trim().length > 0;
      matches = (setting, value) => setting.options ? typeof value === "string" && Object.hasOwn(setting.options, value) : typeof value === "boolean";
    }
  });

  // src/extensions/index.js
  var extensions;
  var init_extensions = __esm({
    "src/extensions/index.js"() {
      init_inject_globals();
      init_registry();
      extensions = createExtensionRegistry([]);
    }
  });

  // src/client/preview-float-size.js
  var defaultAspect, previewFloatBlurPercent;
  var init_preview_float_size = __esm({
    "src/client/preview-float-size.js"() {
      init_inject_globals();
      defaultAspect = 380 / 300;
      previewFloatBlurPercent = 40;
    }
  });

  // src/client/preferences.js
  function normalize2(value) {
    const legacy = !Number.isInteger(value?.preferencesVersion) || value.preferencesVersion < preferencesVersion;
    const rawDoubleClick = Object.hasOwn(fileDoubleClickActions, value?.fileDoubleClick) ? value.fileDoubleClick : void 0;
    const savedDoubleClick = legacy && rawDoubleClick === "native" ? "smart" : rawDoubleClick;
    const fileDoubleClick = savedDoubleClick ?? browseFileOpenSettings.fileDoubleClick;
    const oldInlineAction = rawDoubleClick === void 0 ? browseFileOpenSettings.inlinePreviewAction : rawDoubleClick === "preview" ? "window" : rawDoubleClick === "fullscreen" ? "maximized" : "sidebar";
    const previewFloatPercent = Number(value?.previewFloatPercent);
    return {
      preferencesVersion,
      tabScope: Object.hasOwn(tabScopes, value?.tabScope) ? value.tabScope : "global",
      conversationFileView: Object.hasOwn(conversationFileViews, value?.conversationFileView) ? value.conversationFileView : "split",
      previewFloatPercent: Number.isInteger(previewFloatPercent) && previewFloatPercent >= 10 && previewFloatPercent <= 100 ? previewFloatPercent : previewFloatBlurPercent,
      fileDoubleClick,
      inlinePreviewAction: Object.hasOwn(inlinePreviewActions, value?.inlinePreviewAction) ? value.inlinePreviewAction : oldInlineAction,
      quickFloatMinimize: Object.hasOwn(quickFloatMinimizeActions, value?.quickFloatMinimize) ? value.quickFloatMinimize : "composer",
      motionEnabled: value?.motionEnabled !== false,
      initialSidebarPercent: Number.isInteger(Number(value?.initialSidebarPercent)) && Number(value.initialSidebarPercent) >= 15 && Number(value.initialSidebarPercent) <= 80 ? Number(value.initialSidebarPercent) : 30,
      newTabPreviewOpen: value?.newTabPreviewOpen !== false,
      workspaceTabsAutoCollapse: value?.workspaceTabsAutoCollapse !== false,
      favoritesDisplay: Object.hasOwn(buttonDisplays, value?.favoritesDisplay) ? value.favoritesDisplay : "auto",
      workspaceButtonDisplay: Object.hasOwn(buttonDisplays, value?.workspaceButtonDisplay) ? value.workspaceButtonDisplay : "auto",
      gesturesEnabled: value?.gesturesEnabled !== false,
      extensions: Object.freeze(Object.fromEntries(Object.entries(value?.extensions ?? {}).filter(
        ([id, option]) => /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(id) && (typeof option === "boolean" || typeof option === "string")
      ))),
      gestures: Object.fromEntries(gestureDirections.map(([direction]) => {
        const action = value?.gestures?.[direction];
        return [direction, Object.hasOwn(gestureActions, action) ? action : defaultGestures[direction]];
      }))
    };
  }
  function decode(raw) {
    try {
      return normalize2(JSON.parse(raw));
    } catch {
      return normalize2(null);
    }
  }
  function createPreferences(registry = extensions) {
    let raw;
    try {
      raw = localStorage.getItem(preferenceKey);
    } catch {
    }
    let value = decode(raw);
    const listeners2 = /* @__PURE__ */ new Set();
    function replace(next) {
      value = next;
      for (const listener of listeners2) listener();
    }
    function update(patch) {
      const next = normalize2({ ...value, ...patch });
      try {
        localStorage.setItem(preferenceKey, JSON.stringify(next));
      } catch {
      }
      replace(next);
    }
    return {
      registry,
      get: () => value,
      subscribe(listener) {
        listeners2.add(listener);
        return () => {
          listeners2.delete(listener);
        };
      },
      update,
      setExtension(id, option) {
        if (!registry.accepts(id, option)) return false;
        update({ extensions: { ...value.extensions, [id]: option } });
        return true;
      },
      onStorage(event) {
        if (event.storageArea === localStorage && event.key === preferenceKey) replace(decode(event.newValue));
      }
    };
  }
  var preferenceKey, tabScopes, buttonDisplays, conversationFileViews, fileDoubleClickActions, inlinePreviewActions, browseFileOpenSettings, quickFloatMinimizeActions, gestureDirections, gestureActions, preferencesVersion, defaultGestures;
  var init_preferences = __esm({
    "src/client/preferences.js"() {
      init_inject_globals();
      init_extensions();
      init_platform();
      init_preview_float_size();
      preferenceKey = "dsh-workspace-explorer.preferences";
      tabScopes = {
        global: "\u5B8C\u5168\u72EC\u7ACB",
        workspace: "\u6309\u5DE5\u4F5C\u533A\u5207\u6362",
        session: "\u6309\u4F1A\u8BDD\u5207\u6362"
      };
      buttonDisplays = {
        expanded: "\u5E38\u6001\u5C55\u5F00",
        auto: "\u81EA\u52A8\u6298\u53E0",
        collapsed: "\u5E38\u6001\u6298\u53E0"
      };
      conversationFileViews = {
        split: "\u5B9A\u4F4D\u6587\u4EF6\u5E76\u5728\u5E95\u90E8\u9884\u89C8",
        full: "\u5728\u53F3\u4FA7\u680F\u9605\u8BFB",
        window: "\u4F7F\u7528\u5C0F\u7A97\u6253\u5F00",
        maximized: "\u6700\u5927\u5316\u9884\u89C8"
      };
      fileDoubleClickActions = {
        smart: "\u667A\u80FD\u6253\u5F00\uFF08\u6587\u6863\u7B49\u53EF\u9884\u89C8\u6587\u4EF6\u9884\u89C8\uFF0C\u53EF\u6267\u884C\u6587\u4EF6\u7528\u672C\u673A\u7A0B\u5E8F\u6253\u5F00\uFF09",
        preview: "\u4F7F\u7528\u5C0F\u7A97\u6253\u5F00",
        sidebar: "\u4F7F\u7528\u53F3\u4FA7\u680F\u6253\u5F00",
        fullscreen: "\u6700\u5927\u5316\u9884\u89C8",
        shortcut: "\u6DFB\u52A0\u5230\u4FA7\u5217\u5FEB\u6377\u952E",
        reveal: "\u5728" + fileManagerLabel + "\u4E2D\u663E\u793A",
        native: "\u59CB\u7EC8\u4F7F\u7528\u672C\u673A\u7A0B\u5E8F\u6253\u5F00"
      };
      inlinePreviewActions = {
        window: "\u5C0F\u7A97\u6253\u5F00",
        sidebar: "\u4FA7\u680F\u6253\u5F00",
        maximized: "\u6700\u5927\u5316\u9884\u89C8"
      };
      browseFileOpenSettings = {
        conversationFileView: "split",
        fileDoubleClick: "smart",
        inlinePreviewAction: "window",
        newTabPreviewOpen: true
      };
      quickFloatMinimizeActions = {
        anywhere: "\u4EFB\u610F\u533A\u57DF\u4E09\u51FB",
        composer: "\u5BF9\u8BDD\u6846\u53CC\u51FB",
        none: "\u65E0"
      };
      gestureDirections = [
        ["left", "\u5411\u5DE6"],
        ["right", "\u5411\u53F3"],
        ["up", "\u5411\u4E0A"],
        ["down", "\u5411\u4E0B"]
      ];
      gestureActions = {
        back: "\u540E\u9000",
        forward: "\u524D\u8FDB",
        up: "\u8FD4\u56DE\u4E0A\u4E00\u7EA7",
        none: "\u65E0"
      };
      preferencesVersion = 2;
      defaultGestures = { left: "back", right: "forward", up: "up", down: "none" };
    }
  });

  // src/agy-bridge/quote-bridge.js
  function nextQuoteId() {
    quoteCounter += 1;
    const rand = Math.random().toString(36).slice(2, 8);
    return "dwe-quote-" + Date.now().toString(36) + "-" + quoteCounter + "-" + rand;
  }
  function parseQuoteMessage(message) {
    const text = String(message || "");
    const pathMatch = /文件：([^\n]+)/u.exec(text);
    const locationMatch = /位置：([^\n]+)/u.exec(text);
    const origMatch = /原文：\n([\s\S]*?)\nExplorer 引用结束/u.exec(text);
    const absolute = pathMatch ? localPath(pathMatch[1].trim()) || pathMatch[1].trim() : void 0;
    return {
      absolute,
      location: locationMatch ? locationMatch[1].trim() : "",
      original: origMatch ? origMatch[1] : ""
    };
  }
  function buildSidecarLink(file) {
    if (!file?.absolute) return "sidecar://agy-workspace-explorer/explorer/";
    return "sidecar://agy-workspace-explorer/explorer/?file=" + encodeURIComponent(file.absolute);
  }
  function ensureRemovalBridge() {
    try {
      if (removedSubscribers.size > 0) return;
      if (typeof globalThis.sidecar?.ui?.onArtifactCommentRemoved !== "function") return;
      globalThis.sidecar.ui.onArtifactCommentRemoved((id) => {
        pendingQuotes.delete(id);
        for (const listener of [...removedSubscribers]) {
          try {
            listener(id);
          } catch {
          }
        }
      });
      removedSubscribers.add(() => {
      });
    } catch {
    }
  }
  async function copyFallback(text) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
    }
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand?.("copy");
      area.remove();
      return Boolean(ok);
    } catch {
      return false;
    }
  }
  function createQuoteBridge({ notify = () => {
  } } = {}) {
    ensureRemovalBridge();
    function addArtifactComment(comment, file, selection) {
      const id = nextQuoteId();
      const absolute = file?.absolute || "";
      const title = file?.name || (absolute ? pathName(absolute) : "Workspace Explorer \u5F15\u7528");
      const sidecarViewLink = buildSidecarLink({ absolute });
      const uri = absolute ? pathToFileUri(absolute) : sidecarViewLink;
      const payload = {
        id,
        uri,
        comment: String(comment || ""),
        selection: typeof selection === "string" ? selection : "",
        pageTitle: title,
        sidecarViewLink,
        fallbackConversationId: globalThis.sidecar?.conversationId || void 0
      };
      try {
        if (typeof globalThis.sidecar?.ui?.addArtifactComment === "function") {
          globalThis.sidecar.ui.addArtifactComment(payload);
          pendingQuotes.set(id, payload);
          notify("info", "\u5DF2\u6DFB\u52A0\u5230\u5BF9\u8BDD\u6846\u5F85\u53D1\u9001\u8BC4\u8BBA");
          return true;
        }
      } catch {
      }
      void copyFallback(payload.comment);
      pendingQuotes.set(id, payload);
      notify("info", "\u5F15\u7528\u5185\u5BB9\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F");
      return true;
    }
    function insertReferences(items, sessionId) {
      if (!Array.isArray(items) || !items.length) return false;
      const refs = items.map((item) => {
        const raw = String(item.path || "");
        const normalized = raw.startsWith("/") ? raw : raw.replaceAll("\\", "/");
        const target = item.folder && !normalized.endsWith("/") ? normalized + "/" : normalized;
        return /\s/u.test(target) ? '@"' + target + '"' : "@" + target;
      });
      const comment = refs.join(" ");
      const first = items[0] || {};
      return addArtifactComment(comment, { absolute: localPath(first.path) || first.path, name: first.name || pathName(first.path) }, comment);
    }
    function getInput(sessionId) {
      return {
        insertQuote(message, meta = {}) {
          const parsed = parseQuoteMessage(message);
          const file = parsed.absolute ? { absolute: parsed.absolute, name: pathName(parsed.absolute) } : null;
          const selection = meta?.detail || parsed.original || parsed.location || meta?.label || "";
          return addArtifactComment(message, file, selection);
        },
        insertText(text) {
          return addArtifactComment(String(text || ""), null, String(text || "").slice(0, 80));
        },
        addFiles(references) {
          const items = (Array.isArray(references) ? references : []).map((ref) => {
            const target = String(ref?.clipboardText || ref?.label || "").replace(/^@"?/, "").replace(/"$/, "");
            return { path: target, name: ref?.label, folder: ref?.appearance === "folder" };
          });
          return insertReferences(items, sessionId);
        },
        async insertComposerItems(items, mode = "text") {
          const list = Array.isArray(items) ? items : [];
          if (!list.length) return false;
          if (mode === "reference") {
            return insertReferences(list, sessionId);
          }
          if (mode === "attachment") {
            const ok = insertReferences(list, sessionId);
            if (ok) notify("info", "\u5DF2\u4EE5\u8DEF\u5F84\u5F15\u7528\u5F62\u5F0F\u6DFB\u52A0\u5230\u5BF9\u8BDD\u6846");
            return ok;
          }
          const text = list.map((item) => item.path).filter(Boolean).join("\n");
          if (!text) return false;
          return addArtifactComment(text, null, text.slice(0, 80));
        },
        notify(type, message) {
          notify(type, message);
        },
        focus() {
        },
        persistDraft() {
        }
      };
    }
    function revealPendingQuotes(listener) {
      removedSubscribers.add(listener);
      return () => removedSubscribers.delete(listener);
    }
    return { getInput, addArtifactComment, revealPendingQuotes };
  }
  var quoteCounter, pendingQuotes, removedSubscribers;
  var init_quote_bridge = __esm({
    "src/agy-bridge/quote-bridge.js"() {
      init_inject_globals();
      init_host_adapter();
      init_navigation();
      quoteCounter = 0;
      pendingQuotes = /* @__PURE__ */ new Map();
      removedSubscribers = /* @__PURE__ */ new Set();
    }
  });

  // src/agy-bridge/adapter-css.js
  var adapterCss;
  var init_adapter_css = __esm({
    "src/agy-bridge/adapter-css.js"() {
      init_inject_globals();
      adapterCss = `
:root {
  color-scheme: light dark;
}
html, body, #root {
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
}
body {
  --dsw-alias-bg-base: var(--background, #fafafa);
  --dsw-alias-bg-layer-1: var(--surface, #ffffff);
  --dsw-alias-label-primary: var(--foreground, #212529);
  --dsw-alias-label-secondary: color-mix(in srgb, var(--foreground, #212529) 72%, transparent);
  --dsw-alias-label-tertiary: color-mix(in srgb, var(--foreground, #212529) 54%, transparent);
  --dsw-alias-border-l1: color-mix(in srgb, var(--foreground, #212529) 6%, transparent);
  --dsw-alias-border-l2: color-mix(in srgb, var(--foreground, #212529) 10%, transparent);
  --dsw-alias-border-l3: color-mix(in srgb, var(--foreground, #212529) 15%, transparent);
  --dsw-alias-border-l4: color-mix(in srgb, var(--foreground, #212529) 22%, transparent);
  --dsw-alias-button-info-fill: #4176E6;
  --dsw-alias-button-info-hover: #5686FE;
  --dsw-alias-interactive-bg-hover: color-mix(in srgb, var(--foreground, #212529) 7%, transparent);
  --dsw-alias-interactive-bg-active: color-mix(in srgb, var(--foreground, #212529) 11%, transparent);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
}
body[data-ds-dark-theme] {
  --dsw-alias-bg-base: var(--background, #151517);
  --dsw-alias-bg-layer-1: var(--surface, #1e1e21);
  --dsw-alias-label-primary: var(--foreground, #eeeeec);
  --dsw-alias-label-secondary: color-mix(in srgb, var(--foreground, #eeeeec) 72%, transparent);
  --dsw-alias-label-tertiary: color-mix(in srgb, var(--foreground, #eeeeec) 52%, transparent);
  --dsw-alias-border-l1: color-mix(in srgb, var(--foreground, #eeeeec) 7%, transparent);
  --dsw-alias-border-l2: color-mix(in srgb, var(--foreground, #eeeeec) 11%, transparent);
  --dsw-alias-border-l3: color-mix(in srgb, var(--foreground, #eeeeec) 17%, transparent);
  --dsw-alias-border-l4: color-mix(in srgb, var(--foreground, #eeeeec) 25%, transparent);
  --dsw-alias-interactive-bg-hover: color-mix(in srgb, var(--foreground, #eeeeec) 9%, transparent);
  --dsw-alias-interactive-bg-active: color-mix(in srgb, var(--foreground, #eeeeec) 14%, transparent);
}
.agy-we-root {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  min-height: 0;
  min-width: 0;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", Roboto, sans-serif;
  font-size: 13px;
}
.agy-we-topbar {
  display: flex;
  flex: none;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-layer-1);
  min-width: 0;
}
.agy-we-brand {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  white-space: nowrap;
  flex: none;
}
.agy-we-brand img { width: 20px; height: 20px; }
.agy-we-workspace {
  min-width: 90px;
  max-width: 240px;
  height: 26px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
  color: inherit;
  padding: 0 6px;
  font: inherit;
}
.agy-we-tabs {
  display: flex;
  align-items: center;
  gap: 3px;
  flex: 1 1 auto;
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
}
.agy-we-tab {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  max-width: 180px;
  padding: 0 6px 0 9px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: inherit;
  cursor: default;
  white-space: nowrap;
}
.agy-we-tab[data-active] {
  background: var(--dsw-alias-interactive-bg-active);
  border-color: var(--dsw-alias-border-l3);
}
.agy-we-tab-title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.agy-we-tab-close {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  display: inline-grid;
  place-items: center;
  border: 0;
  background: transparent;
  color: inherit;
  opacity: .62;
  cursor: default;
}
.agy-we-tab-close:hover { opacity: 1; background: var(--dsw-alias-interactive-bg-hover); }
.agy-we-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: none;
}
.agy-we-btn {
  height: 26px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
  color: inherit;
  font: inherit;
  cursor: default;
  white-space: nowrap;
}
.agy-we-btn:hover { background: var(--dsw-alias-interactive-bg-hover); }
.agy-we-btn[data-active] { background: var(--dsw-alias-interactive-bg-active); border-color: var(--dsw-alias-border-l4); }
.agy-we-btn[disabled] { opacity: .45; }
.agy-we-main {
  display: flex;
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  position: relative;
}
.agy-we-pane {
  display: flex;
  flex-direction: column;
  flex: 1 1 0;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.agy-we-pane[hidden] { display: none !important; }
.agy-we-pane[data-rightbar-col] { position: relative; }
.agy-we-split-divider {
  flex: none;
  width: 5px;
  cursor: col-resize;
  background: transparent;
  position: relative;
}
.agy-we-split-divider::after {
  content: "";
  position: absolute;
  inset: 0 2px;
  background: var(--dsw-alias-border-l3);
}
.agy-we-dock {
  display: flex;
  flex-direction: column;
  flex: none;
  width: var(--agy-we-dock-width, 42%);
  min-width: 280px;
  max-width: 72%;
  min-height: 0;
  border-left: 1px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
  position: relative;
  overflow: hidden;
}
.agy-we-dock > .dwe { height: auto; flex: 1 1 auto; min-height: 0; }
.agy-we-dock-header {
  display: flex;
  flex: none;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-bottom: 1px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-layer-1);
}
.agy-we-dock-title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}
.agy-we-empty-dock {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 24px;
  color: var(--dsw-alias-label-tertiary);
  text-align: center;
}
.agy-we-float {
  position: fixed;
  z-index: 70;
  display: flex;
  flex-direction: column;
  min-width: 320px;
  min-height: 240px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l4);
  background: var(--dsw-alias-bg-base);
  box-shadow: 0 12px 42px rgb(0 0 0 / 28%);
}
.agy-we-float-header, .agy-we-max-header, .agy-we-popout-header {
  display: flex;
  flex: none;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  background: var(--dsw-alias-bg-layer-1);
  border-bottom: 1px solid var(--dsw-alias-border-l3);
  user-select: none;
  cursor: move;
  min-width: 0;
}
.agy-we-popout-header { cursor: default; }
.agy-we-float-title, .agy-we-max-title, .agy-we-popout-title {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
}
.agy-we-float-body, .agy-we-max-body {
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  position: relative;
}
.agy-we-float-body > .dwe-preview-anchor,
.agy-we-max-body > .dwe-preview-anchor {
  display: block;
  flex: 1 1 auto;
  height: auto;
  min-height: 0;
  position: relative;
  overflow: hidden;
}
.agy-we-float-resize {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 16px;
  height: 16px;
  cursor: nwse-resize;
  z-index: 5;
}
.agy-we-float-resize::after {
  content: "";
  position: absolute;
  right: 4px;
  bottom: 4px;
  width: 8px;
  height: 8px;
  border-right: 2px solid var(--dsw-alias-label-tertiary);
  border-bottom: 2px solid var(--dsw-alias-label-tertiary);
  border-radius: 0 0 2px 0;
}
.agy-we-max {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: flex;
  flex-direction: column;
  background: var(--dsw-alias-bg-base);
}
.agy-we-rail {
  display: flex;
  flex: none;
  flex-direction: row;
  gap: 4px;
  padding: 4px 8px;
  border-top: 1px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-layer-1);
  overflow-x: auto;
  scrollbar-width: none;
  align-items: center;
}
.agy-we-rail-label {
  flex: none;
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
  padding-inline: 2px;
}
.agy-we-rail-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 6px;
  border-radius: 5px;
  border: 1px solid var(--dsw-alias-border-l3);
  background: var(--dsw-alias-bg-base);
  color: inherit;
  font: inherit;
  cursor: default;
  white-space: nowrap;
  max-width: 180px;
}
.agy-we-rail-item[data-active] { border-color: var(--dsw-alias-button-info-fill); }
.agy-we-rail-item span { overflow: hidden; text-overflow: ellipsis; }
.agy-we-rail-close {
  border: 0;
  background: transparent;
  color: inherit;
  opacity: .6;
  padding: 0 2px;
  cursor: default;
}
.agy-we-settings {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(440px, 92%);
  z-index: 60;
  background: var(--dsw-alias-bg-base);
  border-left: 1px solid var(--dsw-alias-border-l3);
  box-shadow: -10px 0 32px rgb(0 0 0 / 20%);
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.agy-we-settings-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--dsw-alias-border-l3);
  font-weight: 600;
  flex: none;
}
.agy-we-settings-body {
  flex: 1 1 auto;
  overflow: auto;
  padding: 10px;
  min-height: 0;
}
.agy-we-toast {
  position: fixed;
  left: 50%;
  bottom: 18px;
  transform: translateX(-50%);
  z-index: 120;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  border: 1px solid var(--dsw-alias-border-l4);
  border-radius: 8px;
  padding: 7px 14px;
  box-shadow: 0 6px 24px rgb(0 0 0 / 24%);
  font-size: 12px;
  max-width: 80vw;
  pointer-events: none;
}
.agy-we-status-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
  flex: none;
}
.agy-we-status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-label-tertiary);
}
.agy-we-status-dot[data-state="open"] { background: #35b36b; }
.agy-we-status-dot[data-state="error"] { background: #e05252; }
.agy-we-popout-body {
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}
.agy-we-popout-body > .dwe {
  height: 100%;
  flex: 1 1 auto;
}
.agy-we-popout-body > .dwe-preview-surface { flex: 1 1 auto; height: 100%; }
.agy-we-loading {
  display: grid;
  place-items: center;
  height: 100%;
  color: var(--dsw-alias-label-tertiary);
}
.dwe-parked-preview-surfaces {
  position: fixed !important;
  left: -10000px !important;
  top: 0 !important;
  width: var(--dwe-parked-width, 600px) !important;
  height: var(--dwe-parked-height, 480px) !important;
  overflow: hidden !important;
  pointer-events: none !important;
  visibility: hidden;
}
`;
    }
  });

  // src/agy-bridge/popout-client.jsx
  var popout_client_exports = {};
  __export(popout_client_exports, {
    mountPopout: () => mountPopout
  });
  function ensurePopoutStyles() {
    if (popoutStylesInjected || typeof document === "undefined") return;
    popoutStylesInjected = true;
    const style = document.createElement("style");
    style.id = "agy-workspace-explorer-popout-styles";
    style.textContent = explorerCss + "\n" + adapterCss;
    document.head.appendChild(style);
  }
  function keyForFile(file) {
    const absolute = localPath(file?.absolute) || file?.absolute || "";
    return pathKey(absolute) || absolute;
  }
  function snapshotFromFile(file) {
    if (!file?.absolute) return null;
    const absolute = localPath(file.absolute) || file.absolute;
    return {
      absolute,
      name: file.name || pathName(absolute) || absolute,
      address: file.address || "",
      ...file.size !== void 0 ? { size: file.size } : {},
      ...Number.isSafeInteger(file.line) && file.line > 0 ? { line: file.line } : {}
    };
  }
  function readMediaSnapshot(host) {
    const result = {};
    if (host) {
      const media = host.querySelector("video, audio");
      if (media) {
        result.currentTime = Number.isFinite(media.currentTime) ? media.currentTime : 0;
        result.paused = Boolean(media.paused);
        result.muted = Boolean(media.muted);
        result.volume = Number.isFinite(media.volume) ? media.volume : 1;
      }
    }
    const music = readMusicPlayback();
    if (music?.track) {
      result.music = music;
    }
    return Object.keys(result).length ? result : void 0;
  }
  function applyMediaSnapshot(host, state, options = {}) {
    if (!state || typeof state !== "object") return;
    if (host) {
      const media = host.querySelector("video, audio");
      if (media) {
        try {
          if (typeof state.muted === "boolean") media.muted = state.muted;
          if (Number.isFinite(state.volume)) media.volume = state.volume;
          if (options.seek && Number.isFinite(state.currentTime)) {
            const applyTime = () => {
              try {
                media.currentTime = state.currentTime;
              } catch {
              }
            };
            if (media.readyState >= 1) applyTime();
            else media.addEventListener("loadedmetadata", applyTime, { once: true });
          }
          if (state.paused === false) media.play?.().catch(() => {
          });
          else if (state.paused === true) media.pause?.();
        } catch {
        }
      }
    }
    if (options.seek && state.music) {
      seekMusicPlayback(state.music);
    }
  }
  function PopoutApp() {
    ensurePopoutStyles();
    const boot = (0, import_react2.useMemo)(() => getBoot(), []);
    const query = (0, import_react2.useMemo)(() => new URLSearchParams(globalThis.location?.search || ""), []);
    const winId = boot.winId || query.get("winId") || "";
    const sessionId = (0, import_react2.useMemo)(() => getSessionId(), []);
    const [preferences] = (0, import_react2.useState)(() => createPreferences());
    const prefs = (0, import_react2.useSyncExternalStore)(preferences.subscribe, preferences.get);
    const [file, setFile] = (0, import_react2.useState)(null);
    const [fileKey, setFileKey] = (0, import_react2.useState)("");
    const [root, setRoot] = (0, import_react2.useState)(null);
    const [pdfPosition, setPdfPosition] = (0, import_react2.useState)(void 0);
    const [loading, setLoading] = (0, import_react2.useState)(true);
    const [error, setError] = (0, import_react2.useState)("");
    const [status, setStatus] = (0, import_react2.useState)("connecting");
    const [toast, setToast] = (0, import_react2.useState)("");
    const toastTimerRef = (0, import_react2.useRef)(null);
    const notifyToast = (0, import_react2.useCallback)((message) => {
      if (!message) return;
      setToast(String(message));
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      toastTimerRef.current = setTimeout(() => setToast(""), 2800);
    }, []);
    const quoteBridge = (0, import_react2.useMemo)(() => createQuoteBridge({ notify: (_t, message) => notifyToast(message) }), [notifyToast]);
    const previewHostRef = (0, import_react2.useRef)(null);
    const pdfPositionRef = (0, import_react2.useRef)(void 0);
    const mediaRestoreRef = (0, import_react2.useRef)(void 0);
    const mediaAppliedRef = (0, import_react2.useRef)(false);
    const fileRef = (0, import_react2.useRef)(null);
    const fileKeyRef = (0, import_react2.useRef)("");
    const closingRef = (0, import_react2.useRef)(false);
    const notifiedCloseRef = (0, import_react2.useRef)(false);
    const lastSyncRef = (0, import_react2.useRef)("");
    fileRef.current = file;
    fileKeyRef.current = fileKey;
    (0, import_react2.useEffect)(() => {
      applyMotionPreference(prefs.motionEnabled);
    }, [prefs.motionEnabled]);
    (0, import_react2.useEffect)(() => {
      let cancelled = false;
      async function load() {
        try {
          const listing = await listWindows();
          if (cancelled) return;
          const windows = Array.isArray(listing?.windows) ? listing.windows : [];
          const states = Array.isArray(listing?.states) ? listing.states : [];
          const win = windows.find((entry2) => entry2.winId === winId) || null;
          const key = win?.fileKey || "";
          const entry = key && states.find((item) => item.fileKey === key) || null;
          const state = entry?.state && typeof entry.state === "object" ? entry.state : {};
          const savedFile = snapshotFromFile(state.file) || snapshotFromFile({
            absolute: win?.path || query.get("path") || "",
            name: win?.name || query.get("name") || ""
          });
          if (!savedFile) {
            setError("\u672A\u627E\u5230\u9884\u89C8\u4F1A\u8BDD\u4FE1\u606F\uFF0C\u8BF7\u8FD4\u56DE\u4FA7\u680F\u91CD\u65B0\u6253\u5F00\u72EC\u7ACB\u9884\u89C8\u3002");
            setLoading(false);
            return;
          }
          const normalizedKey = key || keyForFile(savedFile);
          setFile(savedFile);
          setFileKey(normalizedKey);
          fileKeyRef.current = normalizedKey;
          fileRef.current = savedFile;
          setRoot(null);
          const isPdf = /\.pdf$/i.test(savedFile.name || savedFile.absolute || "");
          const nextPdfPosition = isPdf ? state.pdfPosition && typeof state.pdfPosition === "object" ? { ...state.pdfPosition } : {} : void 0;
          pdfPositionRef.current = nextPdfPosition;
          setPdfPosition(nextPdfPosition);
          mediaRestoreRef.current = state.media && typeof state.media === "object" ? state.media : void 0;
          mediaAppliedRef.current = false;
          setLoading(false);
        } catch (err) {
          if (cancelled) return;
          setError("\u52A0\u8F7D\u9884\u89C8\u5931\u8D25\uFF1A" + (err?.message || err));
          setLoading(false);
        }
      }
      void load();
      return () => {
        cancelled = true;
      };
    }, [winId, query]);
    (0, import_react2.useEffect)(() => {
      if (!fileKey) return void 0;
      return openEventStream({
        role: "popout",
        fileKey,
        winId,
        onStatus: (next) => setStatus(next === "connecting" || next === "open" ? next : "error"),
        onEvent: (eventName, payload) => {
          if (eventName === "hello" && payload?.state) {
            const state = payload.state.state;
            if (state?.pdfPosition && pdfPositionRef.current) {
              Object.assign(pdfPositionRef.current, state.pdfPosition);
            }
            return;
          }
          if (eventName === "preview-state" && payload?.fileKey === fileKey) {
            if (payload.sourceId === getClientId()) return;
            const state = payload.state;
            if (!state) return;
            if (state.pdfPosition && typeof state.pdfPosition === "object" && pdfPositionRef.current) {
              Object.assign(pdfPositionRef.current, state.pdfPosition);
            }
            if (state.media && previewHostRef.current) {
              applyMediaSnapshot(previewHostRef.current, state.media, { seek: false });
            }
            return;
          }
          if (eventName === "popout-close" && payload?.winId === winId) {
            closingRef.current = true;
            notifiedCloseRef.current = true;
            try {
              window.close();
            } catch {
            }
            if (payload.reason !== "docked") notifyToast("\u4E3B\u7A97\u53E3\u5DF2\u5173\u95ED\u8BE5\u72EC\u7ACB\u9884\u89C8");
            return;
          }
          if (eventName === "agent-command") {
            const action = String(payload?.action || payload?.command || payload?.type || "");
            if ((action === "close-popout" || action === "close-window") && (!payload?.winId || payload.winId === winId)) {
              closingRef.current = true;
              notifiedCloseRef.current = true;
              try {
                window.close();
              } catch {
              }
            }
          }
        }
      });
    }, [fileKey, winId, notifyToast]);
    const handleReady = (0, import_react2.useCallback)(() => {
      if (mediaAppliedRef.current) return;
      const restore = mediaRestoreRef.current;
      if (!restore) return;
      const host = previewHostRef.current;
      const needsDom = typeof restore.currentTime === "number" || typeof restore.paused === "boolean" || typeof restore.muted === "boolean";
      const domReady = !needsDom || Boolean(host?.querySelector("video, audio"));
      const musicReady = !restore.music || Boolean(readMusicPlayback());
      if (!domReady || !musicReady) return;
      mediaAppliedRef.current = true;
      applyMediaSnapshot(host, restore, { seek: true });
    }, []);
    (0, import_react2.useEffect)(() => {
      if (!file || mediaAppliedRef.current || !mediaRestoreRef.current) return void 0;
      let attempts = 0;
      const timer = setInterval(() => {
        attempts += 1;
        handleReady();
        if (mediaAppliedRef.current || attempts > 40) clearInterval(timer);
      }, 250);
      return () => clearInterval(timer);
    }, [file, handleReady]);
    (0, import_react2.useEffect)(() => {
      if (!file || !fileKey) return void 0;
      const timer = setInterval(() => {
        const current = fileRef.current;
        if (!current) return;
        const snapshot2 = {
          previewMode: "popout",
          file: snapshotFromFile(current),
          pdfPosition: /\.pdf$/i.test(current.name || current.absolute || "") ? pdfPositionRef.current : void 0,
          media: readMediaSnapshot(previewHostRef.current)
        };
        const serialized = JSON.stringify({ pdfPosition: snapshot2.pdfPosition, media: snapshot2.media });
        if (lastSyncRef.current === serialized) return;
        const hadPrevious = Boolean(lastSyncRef.current);
        lastSyncRef.current = serialized;
        if (!hadPrevious && !snapshot2.media && !snapshot2.pdfPosition) return;
        void publishPreviewState({
          fileKey: fileKeyRef.current,
          path: current.absolute,
          name: current.name,
          state: snapshot2,
          previewMode: "popout",
          sourceId: getClientId()
        }).catch(() => {
        });
      }, 600);
      return () => clearInterval(timer);
    }, [file, fileKey]);
    (0, import_react2.useEffect)(() => {
      const onPageHide = () => {
        if (notifiedCloseRef.current || !fileKeyRef.current) return;
        notifiedCloseRef.current = true;
        try {
          void sidecarFetch("/api/agy.workspaceExplorer/window/close", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ winId, reason: "closed" }),
            keepalive: true
          }).catch(() => {
          });
        } catch {
        }
      };
      window.addEventListener("pagehide", onPageHide);
      window.addEventListener("beforeunload", onPageHide);
      return () => {
        window.removeEventListener("pagehide", onPageHide);
        window.removeEventListener("beforeunload", onPageHide);
      };
    }, [winId]);
    const sendFinalState = (0, import_react2.useCallback)(async () => {
      const current = fileRef.current;
      if (!current) return;
      try {
        await publishPreviewState({
          fileKey: fileKeyRef.current,
          path: current.absolute,
          name: current.name,
          state: {
            previewMode: "popout",
            file: snapshotFromFile(current),
            pdfPosition: /\.pdf$/i.test(current.name || current.absolute || "") ? pdfPositionRef.current : void 0,
            media: readMediaSnapshot(previewHostRef.current)
          },
          previewMode: "popout",
          sourceId: getClientId()
        });
      } catch {
      }
    }, []);
    const dockBack = (0, import_react2.useCallback)(async () => {
      if (closingRef.current) return;
      closingRef.current = true;
      notifiedCloseRef.current = true;
      try {
        await sendFinalState();
        await closePopoutWindow(winId, "docked");
        try {
          window.close();
        } catch {
        }
        notifyToast("\u5DF2\u505C\u9760\u56DE\u4FA7\u680F\u9884\u89C8\uFF0C\u53EF\u5173\u95ED\u6B64\u72EC\u7ACB\u7A97\u53E3");
      } catch (err) {
        closingRef.current = false;
        notifiedCloseRef.current = false;
        notifyToast("\u505C\u9760\u5F52\u4F4D\u5931\u8D25 \xB7 " + (err?.message || err));
      }
    }, [winId, sendFinalState, notifyToast]);
    const closeWindow = (0, import_react2.useCallback)(async () => {
      if (closingRef.current) return;
      closingRef.current = true;
      notifiedCloseRef.current = true;
      try {
        await sendFinalState();
        await closePopoutWindow(winId, "closed");
      } catch {
      }
      try {
        window.close();
      } catch {
      }
    }, [winId, sendFinalState]);
    const sendQuote = (0, import_react2.useCallback)((targetFile, selection) => {
      if (!targetFile || !selection) return false;
      try {
        return insertPreviewQuote(quoteBridge.getInput(sessionId), targetFile, selection);
      } catch {
        return false;
      }
    }, [quoteBridge, sessionId]);
    return /* @__PURE__ */ import_react2.default.createElement("div", { className: "agy-we-root", style: { position: "relative" } }, /* @__PURE__ */ import_react2.default.createElement("header", { className: "agy-we-popout-header" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "agy-we-popout-title" }, file ? fileIcon(file.name) : null, /* @__PURE__ */ import_react2.default.createElement("span", null, file ? file.name : "\u72EC\u7ACB\u9884\u89C8\u7A97\u53E3")), /* @__PURE__ */ import_react2.default.createElement("span", { className: "agy-we-status-chip", title: "\u9884\u89C8\u72B6\u6001\u540C\u6B65\u8FDE\u63A5" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "agy-we-status-dot", "data-state": status }), /* @__PURE__ */ import_react2.default.createElement("span", null, winId ? "\u72EC\u7ACB\u7A97\u53E3" : "\u9884\u89C8")), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "agy-we-btn", onClick: dockBack }, "\u505C\u9760\u5F52\u4F4D"), /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", className: "agy-we-btn", onClick: closeWindow }, "\u5173\u95ED")), /* @__PURE__ */ import_react2.default.createElement("div", { className: "agy-we-popout-body", ref: previewHostRef }, loading ? /* @__PURE__ */ import_react2.default.createElement("div", { className: "agy-we-loading" }, "\u6B63\u5728\u52A0\u8F7D\u9884\u89C8\u2026") : error ? /* @__PURE__ */ import_react2.default.createElement("div", { className: "agy-we-loading" }, error) : file ? /* @__PURE__ */ import_react2.default.createElement("div", { className: "dwe-preview-surface" }, /* @__PURE__ */ import_react2.default.createElement(PreviewBoundary, { onReady: handleReady }, /* @__PURE__ */ import_react2.default.createElement(
      Preview,
      {
        file,
        root,
        openImmediately: true,
        confirmed: true,
        sendQuote,
        pdfPosition,
        beforePresent: async () => {
        },
        onReady: handleReady,
        onMediaSize: () => {
        },
        onRestore: () => {
        }
      }
    ))) : /* @__PURE__ */ import_react2.default.createElement("div", { className: "agy-we-loading" }, "\u6CA1\u6709\u53EF\u9884\u89C8\u7684\u6587\u4EF6")), toast && /* @__PURE__ */ import_react2.default.createElement("div", { className: "agy-we-toast", role: "status" }, toast));
  }
  function mountPopout(element) {
    ensurePopoutStyles();
    const root = (0, import_client.createRoot)(element);
    root.render(/* @__PURE__ */ import_react2.default.createElement(PopoutApp, null));
    return root;
  }
  var import_react2, import_client, popoutStylesInjected;
  var init_popout_client = __esm({
    "src/agy-bridge/popout-client.jsx"() {
      init_inject_globals();
      import_react2 = __toESM(require_react(), 1);
      import_client = __toESM(require_client(), 1);
      init_preview();
      init_styles();
      init_preferences();
      init_file_icon();
      init_navigation();
      init_preview_quote();
      init_music_player();
      init_host_adapter();
      init_quote_bridge();
      init_adapter_css();
      popoutStylesInjected = false;
    }
  });

  // src/agy-bridge/popout-boot.js
  init_inject_globals();
  init_host_adapter();
  async function start() {
    try {
      await bootstrapState();
    } catch {
    }
    applyThemeFromDocument();
    try {
      matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => applyThemeFromDocument());
    } catch {
    }
    const { mountPopout: mountPopout2 } = await Promise.resolve().then(() => (init_popout_client(), popout_client_exports));
    const rootEl = document.getElementById("root");
    if (rootEl) mountPopout2(rootEl);
  }
  void start();
})();
