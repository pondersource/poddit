/*! Poddit | AGPL-3.0 | source: https://github.com/pondersource/poddit */
var $c = { exports: {} }, mu = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Fs;
function jv() {
  if (Fs) return mu;
  Fs = 1;
  var y = Symbol.for("react.transitional.element"), U = Symbol.for("react.fragment");
  function R(d, X, C) {
    var lt = null;
    if (C !== void 0 && (lt = "" + C), X.key !== void 0 && (lt = "" + X.key), "key" in X) {
      C = {};
      for (var tt in X)
        tt !== "key" && (C[tt] = X[tt]);
    } else C = X;
    return X = C.ref, {
      $$typeof: y,
      type: d,
      key: lt,
      ref: X !== void 0 ? X : null,
      props: C
    };
  }
  return mu.Fragment = U, mu.jsx = R, mu.jsxs = R, mu;
}
var Is;
function Yv() {
  return Is || (Is = 1, $c.exports = jv()), $c.exports;
}
var T = Yv(), Fc = { exports: {} }, yu = {}, Ic = { exports: {} }, Pc = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ps;
function Bv() {
  return Ps || (Ps = 1, (function(y) {
    function U(p, z) {
      var Y = p.length;
      p.push(z);
      t: for (; 0 < Y; ) {
        var ct = Y - 1 >>> 1, r = p[ct];
        if (0 < X(r, z))
          p[ct] = z, p[Y] = r, Y = ct;
        else break t;
      }
    }
    function R(p) {
      return p.length === 0 ? null : p[0];
    }
    function d(p) {
      if (p.length === 0) return null;
      var z = p[0], Y = p.pop();
      if (Y !== z) {
        p[0] = Y;
        t: for (var ct = 0, r = p.length, E = r >>> 1; ct < E; ) {
          var M = 2 * (ct + 1) - 1, A = p[M], H = M + 1, F = p[H];
          if (0 > X(A, Y))
            H < r && 0 > X(F, A) ? (p[ct] = F, p[H] = Y, ct = H) : (p[ct] = A, p[M] = Y, ct = M);
          else if (H < r && 0 > X(F, Y))
            p[ct] = F, p[H] = Y, ct = H;
          else break t;
        }
      }
      return z;
    }
    function X(p, z) {
      var Y = p.sortIndex - z.sortIndex;
      return Y !== 0 ? Y : p.id - z.id;
    }
    if (y.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var C = performance;
      y.unstable_now = function() {
        return C.now();
      };
    } else {
      var lt = Date, tt = lt.now();
      y.unstable_now = function() {
        return lt.now() - tt;
      };
    }
    var D = [], x = [], _ = 1, K = null, W = 3, pt = !1, jt = !1, dl = !1, Bt = !1, da = typeof setTimeout == "function" ? setTimeout : null, Tl = typeof clearTimeout == "function" ? clearTimeout : null, Dt = typeof setImmediate < "u" ? setImmediate : null;
    function vl(p) {
      for (var z = R(x); z !== null; ) {
        if (z.callback === null) d(x);
        else if (z.startTime <= p)
          d(x), z.sortIndex = z.expirationTime, U(D, z);
        else break;
        z = R(x);
      }
    }
    function $(p) {
      if (dl = !1, vl(p), !jt)
        if (R(D) !== null)
          jt = !0, Vt || (Vt = !0, Ut());
        else {
          var z = R(x);
          z !== null && Nt($, z.startTime - p);
        }
    }
    var Vt = !1, Lt = -1, kt = 5, yl = -1;
    function Ra() {
      return Bt ? !0 : !(y.unstable_now() - yl < kt);
    }
    function Al() {
      if (Bt = !1, Vt) {
        var p = y.unstable_now();
        yl = p;
        var z = !0;
        try {
          t: {
            jt = !1, dl && (dl = !1, Tl(Lt), Lt = -1), pt = !0;
            var Y = W;
            try {
              l: {
                for (vl(p), K = R(D); K !== null && !(K.expirationTime > p && Ra()); ) {
                  var ct = K.callback;
                  if (typeof ct == "function") {
                    K.callback = null, W = K.priorityLevel;
                    var r = ct(
                      K.expirationTime <= p
                    );
                    if (p = y.unstable_now(), typeof r == "function") {
                      K.callback = r, vl(p), z = !0;
                      break l;
                    }
                    K === R(D) && d(D), vl(p);
                  } else d(D);
                  K = R(D);
                }
                if (K !== null) z = !0;
                else {
                  var E = R(x);
                  E !== null && Nt(
                    $,
                    E.startTime - p
                  ), z = !1;
                }
              }
              break t;
            } finally {
              K = null, W = Y, pt = !1;
            }
            z = void 0;
          }
        } finally {
          z ? Ut() : Vt = !1;
        }
      }
    }
    var Ut;
    if (typeof Dt == "function")
      Ut = function() {
        Dt(Al);
      };
    else if (typeof MessageChannel < "u") {
      var va = new MessageChannel(), ha = va.port2;
      va.port1.onmessage = Al, Ut = function() {
        ha.postMessage(null);
      };
    } else
      Ut = function() {
        da(Al, 0);
      };
    function Nt(p, z) {
      Lt = da(function() {
        p(y.unstable_now());
      }, z);
    }
    y.unstable_IdlePriority = 5, y.unstable_ImmediatePriority = 1, y.unstable_LowPriority = 4, y.unstable_NormalPriority = 3, y.unstable_Profiling = null, y.unstable_UserBlockingPriority = 2, y.unstable_cancelCallback = function(p) {
      p.callback = null;
    }, y.unstable_forceFrameRate = function(p) {
      0 > p || 125 < p ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : kt = 0 < p ? Math.floor(1e3 / p) : 5;
    }, y.unstable_getCurrentPriorityLevel = function() {
      return W;
    }, y.unstable_next = function(p) {
      switch (W) {
        case 1:
        case 2:
        case 3:
          var z = 3;
          break;
        default:
          z = W;
      }
      var Y = W;
      W = z;
      try {
        return p();
      } finally {
        W = Y;
      }
    }, y.unstable_requestPaint = function() {
      Bt = !0;
    }, y.unstable_runWithPriority = function(p, z) {
      switch (p) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          p = 3;
      }
      var Y = W;
      W = p;
      try {
        return z();
      } finally {
        W = Y;
      }
    }, y.unstable_scheduleCallback = function(p, z, Y) {
      var ct = y.unstable_now();
      switch (typeof Y == "object" && Y !== null ? (Y = Y.delay, Y = typeof Y == "number" && 0 < Y ? ct + Y : ct) : Y = ct, p) {
        case 1:
          var r = -1;
          break;
        case 2:
          r = 250;
          break;
        case 5:
          r = 1073741823;
          break;
        case 4:
          r = 1e4;
          break;
        default:
          r = 5e3;
      }
      return r = Y + r, p = {
        id: _++,
        callback: z,
        priorityLevel: p,
        startTime: Y,
        expirationTime: r,
        sortIndex: -1
      }, Y > ct ? (p.sortIndex = Y, U(x, p), R(D) === null && p === R(x) && (dl ? (Tl(Lt), Lt = -1) : dl = !0, Nt($, Y - ct))) : (p.sortIndex = r, U(D, p), jt || pt || (jt = !0, Vt || (Vt = !0, Ut()))), p;
    }, y.unstable_shouldYield = Ra, y.unstable_wrapCallback = function(p) {
      var z = W;
      return function() {
        var Y = W;
        W = z;
        try {
          return p.apply(this, arguments);
        } finally {
          W = Y;
        }
      };
    };
  })(Pc)), Pc;
}
var td;
function Gv() {
  return td || (td = 1, Ic.exports = Bv()), Ic.exports;
}
var tf = { exports: {} }, Q = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ld;
function Xv() {
  if (ld) return Q;
  ld = 1;
  var y = Symbol.for("react.transitional.element"), U = Symbol.for("react.portal"), R = Symbol.for("react.fragment"), d = Symbol.for("react.strict_mode"), X = Symbol.for("react.profiler"), C = Symbol.for("react.consumer"), lt = Symbol.for("react.context"), tt = Symbol.for("react.forward_ref"), D = Symbol.for("react.suspense"), x = Symbol.for("react.memo"), _ = Symbol.for("react.lazy"), K = Symbol.iterator;
  function W(r) {
    return r === null || typeof r != "object" ? null : (r = K && r[K] || r["@@iterator"], typeof r == "function" ? r : null);
  }
  var pt = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, jt = Object.assign, dl = {};
  function Bt(r, E, M) {
    this.props = r, this.context = E, this.refs = dl, this.updater = M || pt;
  }
  Bt.prototype.isReactComponent = {}, Bt.prototype.setState = function(r, E) {
    if (typeof r != "object" && typeof r != "function" && r != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, r, E, "setState");
  }, Bt.prototype.forceUpdate = function(r) {
    this.updater.enqueueForceUpdate(this, r, "forceUpdate");
  };
  function da() {
  }
  da.prototype = Bt.prototype;
  function Tl(r, E, M) {
    this.props = r, this.context = E, this.refs = dl, this.updater = M || pt;
  }
  var Dt = Tl.prototype = new da();
  Dt.constructor = Tl, jt(Dt, Bt.prototype), Dt.isPureReactComponent = !0;
  var vl = Array.isArray, $ = { H: null, A: null, T: null, S: null, V: null }, Vt = Object.prototype.hasOwnProperty;
  function Lt(r, E, M, A, H, F) {
    return M = F.ref, {
      $$typeof: y,
      type: r,
      key: E,
      ref: M !== void 0 ? M : null,
      props: F
    };
  }
  function kt(r, E) {
    return Lt(
      r.type,
      E,
      void 0,
      void 0,
      void 0,
      r.props
    );
  }
  function yl(r) {
    return typeof r == "object" && r !== null && r.$$typeof === y;
  }
  function Ra(r) {
    var E = { "=": "=0", ":": "=2" };
    return "$" + r.replace(/[=:]/g, function(M) {
      return E[M];
    });
  }
  var Al = /\/+/g;
  function Ut(r, E) {
    return typeof r == "object" && r !== null && r.key != null ? Ra("" + r.key) : E.toString(36);
  }
  function va() {
  }
  function ha(r) {
    switch (r.status) {
      case "fulfilled":
        return r.value;
      case "rejected":
        throw r.reason;
      default:
        switch (typeof r.status == "string" ? r.then(va, va) : (r.status = "pending", r.then(
          function(E) {
            r.status === "pending" && (r.status = "fulfilled", r.value = E);
          },
          function(E) {
            r.status === "pending" && (r.status = "rejected", r.reason = E);
          }
        )), r.status) {
          case "fulfilled":
            return r.value;
          case "rejected":
            throw r.reason;
        }
    }
    throw r;
  }
  function Nt(r, E, M, A, H) {
    var F = typeof r;
    (F === "undefined" || F === "boolean") && (r = null);
    var G = !1;
    if (r === null) G = !0;
    else
      switch (F) {
        case "bigint":
        case "string":
        case "number":
          G = !0;
          break;
        case "object":
          switch (r.$$typeof) {
            case y:
            case U:
              G = !0;
              break;
            case _:
              return G = r._init, Nt(
                G(r._payload),
                E,
                M,
                A,
                H
              );
          }
      }
    if (G)
      return H = H(r), G = A === "" ? "." + Ut(r, 0) : A, vl(H) ? (M = "", G != null && (M = G.replace(Al, "$&/") + "/"), Nt(H, E, M, "", function(Cl) {
        return Cl;
      })) : H != null && (yl(H) && (H = kt(
        H,
        M + (H.key == null || r && r.key === H.key ? "" : ("" + H.key).replace(
          Al,
          "$&/"
        ) + "/") + G
      )), E.push(H)), 1;
    G = 0;
    var Kt = A === "" ? "." : A + ":";
    if (vl(r))
      for (var ot = 0; ot < r.length; ot++)
        A = r[ot], F = Kt + Ut(A, ot), G += Nt(
          A,
          E,
          M,
          F,
          H
        );
    else if (ot = W(r), typeof ot == "function")
      for (r = ot.call(r), ot = 0; !(A = r.next()).done; )
        A = A.value, F = Kt + Ut(A, ot++), G += Nt(
          A,
          E,
          M,
          F,
          H
        );
    else if (F === "object") {
      if (typeof r.then == "function")
        return Nt(
          ha(r),
          E,
          M,
          A,
          H
        );
      throw E = String(r), Error(
        "Objects are not valid as a React child (found: " + (E === "[object Object]" ? "object with keys {" + Object.keys(r).join(", ") + "}" : E) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return G;
  }
  function p(r, E, M) {
    if (r == null) return r;
    var A = [], H = 0;
    return Nt(r, A, "", "", function(F) {
      return E.call(M, F, H++);
    }), A;
  }
  function z(r) {
    if (r._status === -1) {
      var E = r._result;
      E = E(), E.then(
        function(M) {
          (r._status === 0 || r._status === -1) && (r._status = 1, r._result = M);
        },
        function(M) {
          (r._status === 0 || r._status === -1) && (r._status = 2, r._result = M);
        }
      ), r._status === -1 && (r._status = 0, r._result = E);
    }
    if (r._status === 1) return r._result.default;
    throw r._result;
  }
  var Y = typeof reportError == "function" ? reportError : function(r) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var E = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof r == "object" && r !== null && typeof r.message == "string" ? String(r.message) : String(r),
        error: r
      });
      if (!window.dispatchEvent(E)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", r);
      return;
    }
    console.error(r);
  };
  function ct() {
  }
  return Q.Children = {
    map: p,
    forEach: function(r, E, M) {
      p(
        r,
        function() {
          E.apply(this, arguments);
        },
        M
      );
    },
    count: function(r) {
      var E = 0;
      return p(r, function() {
        E++;
      }), E;
    },
    toArray: function(r) {
      return p(r, function(E) {
        return E;
      }) || [];
    },
    only: function(r) {
      if (!yl(r))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return r;
    }
  }, Q.Component = Bt, Q.Fragment = R, Q.Profiler = X, Q.PureComponent = Tl, Q.StrictMode = d, Q.Suspense = D, Q.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = $, Q.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(r) {
      return $.H.useMemoCache(r);
    }
  }, Q.cache = function(r) {
    return function() {
      return r.apply(null, arguments);
    };
  }, Q.cloneElement = function(r, E, M) {
    if (r == null)
      throw Error(
        "The argument must be a React element, but you passed " + r + "."
      );
    var A = jt({}, r.props), H = r.key, F = void 0;
    if (E != null)
      for (G in E.ref !== void 0 && (F = void 0), E.key !== void 0 && (H = "" + E.key), E)
        !Vt.call(E, G) || G === "key" || G === "__self" || G === "__source" || G === "ref" && E.ref === void 0 || (A[G] = E[G]);
    var G = arguments.length - 2;
    if (G === 1) A.children = M;
    else if (1 < G) {
      for (var Kt = Array(G), ot = 0; ot < G; ot++)
        Kt[ot] = arguments[ot + 2];
      A.children = Kt;
    }
    return Lt(r.type, H, void 0, void 0, F, A);
  }, Q.createContext = function(r) {
    return r = {
      $$typeof: lt,
      _currentValue: r,
      _currentValue2: r,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, r.Provider = r, r.Consumer = {
      $$typeof: C,
      _context: r
    }, r;
  }, Q.createElement = function(r, E, M) {
    var A, H = {}, F = null;
    if (E != null)
      for (A in E.key !== void 0 && (F = "" + E.key), E)
        Vt.call(E, A) && A !== "key" && A !== "__self" && A !== "__source" && (H[A] = E[A]);
    var G = arguments.length - 2;
    if (G === 1) H.children = M;
    else if (1 < G) {
      for (var Kt = Array(G), ot = 0; ot < G; ot++)
        Kt[ot] = arguments[ot + 2];
      H.children = Kt;
    }
    if (r && r.defaultProps)
      for (A in G = r.defaultProps, G)
        H[A] === void 0 && (H[A] = G[A]);
    return Lt(r, F, void 0, void 0, null, H);
  }, Q.createRef = function() {
    return { current: null };
  }, Q.forwardRef = function(r) {
    return { $$typeof: tt, render: r };
  }, Q.isValidElement = yl, Q.lazy = function(r) {
    return {
      $$typeof: _,
      _payload: { _status: -1, _result: r },
      _init: z
    };
  }, Q.memo = function(r, E) {
    return {
      $$typeof: x,
      type: r,
      compare: E === void 0 ? null : E
    };
  }, Q.startTransition = function(r) {
    var E = $.T, M = {};
    $.T = M;
    try {
      var A = r(), H = $.S;
      H !== null && H(M, A), typeof A == "object" && A !== null && typeof A.then == "function" && A.then(ct, Y);
    } catch (F) {
      Y(F);
    } finally {
      $.T = E;
    }
  }, Q.unstable_useCacheRefresh = function() {
    return $.H.useCacheRefresh();
  }, Q.use = function(r) {
    return $.H.use(r);
  }, Q.useActionState = function(r, E, M) {
    return $.H.useActionState(r, E, M);
  }, Q.useCallback = function(r, E) {
    return $.H.useCallback(r, E);
  }, Q.useContext = function(r) {
    return $.H.useContext(r);
  }, Q.useDebugValue = function() {
  }, Q.useDeferredValue = function(r, E) {
    return $.H.useDeferredValue(r, E);
  }, Q.useEffect = function(r, E, M) {
    var A = $.H;
    if (typeof M == "function")
      throw Error(
        "useEffect CRUD overload is not enabled in this build of React."
      );
    return A.useEffect(r, E);
  }, Q.useId = function() {
    return $.H.useId();
  }, Q.useImperativeHandle = function(r, E, M) {
    return $.H.useImperativeHandle(r, E, M);
  }, Q.useInsertionEffect = function(r, E) {
    return $.H.useInsertionEffect(r, E);
  }, Q.useLayoutEffect = function(r, E) {
    return $.H.useLayoutEffect(r, E);
  }, Q.useMemo = function(r, E) {
    return $.H.useMemo(r, E);
  }, Q.useOptimistic = function(r, E) {
    return $.H.useOptimistic(r, E);
  }, Q.useReducer = function(r, E, M) {
    return $.H.useReducer(r, E, M);
  }, Q.useRef = function(r) {
    return $.H.useRef(r);
  }, Q.useState = function(r) {
    return $.H.useState(r);
  }, Q.useSyncExternalStore = function(r, E, M) {
    return $.H.useSyncExternalStore(
      r,
      E,
      M
    );
  }, Q.useTransition = function() {
    return $.H.useTransition();
  }, Q.version = "19.1.1", Q;
}
var ad;
function af() {
  return ad || (ad = 1, tf.exports = Xv()), tf.exports;
}
var lf = { exports: {} }, qt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ed;
function Cv() {
  if (ed) return qt;
  ed = 1;
  var y = af();
  function U(D) {
    var x = "https://react.dev/errors/" + D;
    if (1 < arguments.length) {
      x += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var _ = 2; _ < arguments.length; _++)
        x += "&args[]=" + encodeURIComponent(arguments[_]);
    }
    return "Minified React error #" + D + "; visit " + x + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function R() {
  }
  var d = {
    d: {
      f: R,
      r: function() {
        throw Error(U(522));
      },
      D: R,
      C: R,
      L: R,
      m: R,
      X: R,
      S: R,
      M: R
    },
    p: 0,
    findDOMNode: null
  }, X = Symbol.for("react.portal");
  function C(D, x, _) {
    var K = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: X,
      key: K == null ? null : "" + K,
      children: D,
      containerInfo: x,
      implementation: _
    };
  }
  var lt = y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function tt(D, x) {
    if (D === "font") return "";
    if (typeof x == "string")
      return x === "use-credentials" ? x : "";
  }
  return qt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = d, qt.createPortal = function(D, x) {
    var _ = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!x || x.nodeType !== 1 && x.nodeType !== 9 && x.nodeType !== 11)
      throw Error(U(299));
    return C(D, x, null, _);
  }, qt.flushSync = function(D) {
    var x = lt.T, _ = d.p;
    try {
      if (lt.T = null, d.p = 2, D) return D();
    } finally {
      lt.T = x, d.p = _, d.d.f();
    }
  }, qt.preconnect = function(D, x) {
    typeof D == "string" && (x ? (x = x.crossOrigin, x = typeof x == "string" ? x === "use-credentials" ? x : "" : void 0) : x = null, d.d.C(D, x));
  }, qt.prefetchDNS = function(D) {
    typeof D == "string" && d.d.D(D);
  }, qt.preinit = function(D, x) {
    if (typeof D == "string" && x && typeof x.as == "string") {
      var _ = x.as, K = tt(_, x.crossOrigin), W = typeof x.integrity == "string" ? x.integrity : void 0, pt = typeof x.fetchPriority == "string" ? x.fetchPriority : void 0;
      _ === "style" ? d.d.S(
        D,
        typeof x.precedence == "string" ? x.precedence : void 0,
        {
          crossOrigin: K,
          integrity: W,
          fetchPriority: pt
        }
      ) : _ === "script" && d.d.X(D, {
        crossOrigin: K,
        integrity: W,
        fetchPriority: pt,
        nonce: typeof x.nonce == "string" ? x.nonce : void 0
      });
    }
  }, qt.preinitModule = function(D, x) {
    if (typeof D == "string")
      if (typeof x == "object" && x !== null) {
        if (x.as == null || x.as === "script") {
          var _ = tt(
            x.as,
            x.crossOrigin
          );
          d.d.M(D, {
            crossOrigin: _,
            integrity: typeof x.integrity == "string" ? x.integrity : void 0,
            nonce: typeof x.nonce == "string" ? x.nonce : void 0
          });
        }
      } else x == null && d.d.M(D);
  }, qt.preload = function(D, x) {
    if (typeof D == "string" && typeof x == "object" && x !== null && typeof x.as == "string") {
      var _ = x.as, K = tt(_, x.crossOrigin);
      d.d.L(D, _, {
        crossOrigin: K,
        integrity: typeof x.integrity == "string" ? x.integrity : void 0,
        nonce: typeof x.nonce == "string" ? x.nonce : void 0,
        type: typeof x.type == "string" ? x.type : void 0,
        fetchPriority: typeof x.fetchPriority == "string" ? x.fetchPriority : void 0,
        referrerPolicy: typeof x.referrerPolicy == "string" ? x.referrerPolicy : void 0,
        imageSrcSet: typeof x.imageSrcSet == "string" ? x.imageSrcSet : void 0,
        imageSizes: typeof x.imageSizes == "string" ? x.imageSizes : void 0,
        media: typeof x.media == "string" ? x.media : void 0
      });
    }
  }, qt.preloadModule = function(D, x) {
    if (typeof D == "string")
      if (x) {
        var _ = tt(x.as, x.crossOrigin);
        d.d.m(D, {
          as: typeof x.as == "string" && x.as !== "script" ? x.as : void 0,
          crossOrigin: _,
          integrity: typeof x.integrity == "string" ? x.integrity : void 0
        });
      } else d.d.m(D);
  }, qt.requestFormReset = function(D) {
    d.d.r(D);
  }, qt.unstable_batchedUpdates = function(D, x) {
    return D(x);
  }, qt.useFormState = function(D, x, _) {
    return lt.H.useFormState(D, x, _);
  }, qt.useFormStatus = function() {
    return lt.H.useHostTransitionStatus();
  }, qt.version = "19.1.1", qt;
}
var ud;
function Qv() {
  if (ud) return lf.exports;
  ud = 1;
  function y() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y);
      } catch (U) {
        console.error(U);
      }
  }
  return y(), lf.exports = Cv(), lf.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var nd;
function Zv() {
  if (nd) return yu;
  nd = 1;
  var y = Gv(), U = af(), R = Qv();
  function d(t) {
    var l = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      l += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        l += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + t + "; visit " + l + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function X(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function C(t) {
    var l = t, a = t;
    if (t.alternate) for (; l.return; ) l = l.return;
    else {
      t = l;
      do
        l = t, (l.flags & 4098) !== 0 && (a = l.return), t = l.return;
      while (t);
    }
    return l.tag === 3 ? a : null;
  }
  function lt(t) {
    if (t.tag === 13) {
      var l = t.memoizedState;
      if (l === null && (t = t.alternate, t !== null && (l = t.memoizedState)), l !== null) return l.dehydrated;
    }
    return null;
  }
  function tt(t) {
    if (C(t) !== t)
      throw Error(d(188));
  }
  function D(t) {
    var l = t.alternate;
    if (!l) {
      if (l = C(t), l === null) throw Error(d(188));
      return l !== t ? null : t;
    }
    for (var a = t, e = l; ; ) {
      var u = a.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (e = u.return, e !== null) {
          a = e;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === a) return tt(u), t;
          if (n === e) return tt(u), l;
          n = n.sibling;
        }
        throw Error(d(188));
      }
      if (a.return !== e.return) a = u, e = n;
      else {
        for (var i = !1, c = u.child; c; ) {
          if (c === a) {
            i = !0, a = u, e = n;
            break;
          }
          if (c === e) {
            i = !0, e = u, a = n;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = n.child; c; ) {
            if (c === a) {
              i = !0, a = n, e = u;
              break;
            }
            if (c === e) {
              i = !0, e = n, a = u;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(d(189));
        }
      }
      if (a.alternate !== e) throw Error(d(190));
    }
    if (a.tag !== 3) throw Error(d(188));
    return a.stateNode.current === a ? t : l;
  }
  function x(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t;
    for (t = t.child; t !== null; ) {
      if (l = x(t), l !== null) return l;
      t = t.sibling;
    }
    return null;
  }
  var _ = Object.assign, K = Symbol.for("react.element"), W = Symbol.for("react.transitional.element"), pt = Symbol.for("react.portal"), jt = Symbol.for("react.fragment"), dl = Symbol.for("react.strict_mode"), Bt = Symbol.for("react.profiler"), da = Symbol.for("react.provider"), Tl = Symbol.for("react.consumer"), Dt = Symbol.for("react.context"), vl = Symbol.for("react.forward_ref"), $ = Symbol.for("react.suspense"), Vt = Symbol.for("react.suspense_list"), Lt = Symbol.for("react.memo"), kt = Symbol.for("react.lazy"), yl = Symbol.for("react.activity"), Ra = Symbol.for("react.memo_cache_sentinel"), Al = Symbol.iterator;
  function Ut(t) {
    return t === null || typeof t != "object" ? null : (t = Al && t[Al] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var va = Symbol.for("react.client.reference");
  function ha(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === va ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case jt:
        return "Fragment";
      case Bt:
        return "Profiler";
      case dl:
        return "StrictMode";
      case $:
        return "Suspense";
      case Vt:
        return "SuspenseList";
      case yl:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case pt:
          return "Portal";
        case Dt:
          return (t.displayName || "Context") + ".Provider";
        case Tl:
          return (t._context.displayName || "Context") + ".Consumer";
        case vl:
          var l = t.render;
          return t = t.displayName, t || (t = l.displayName || l.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case Lt:
          return l = t.displayName || null, l !== null ? l : ha(t.type) || "Memo";
        case kt:
          l = t._payload, t = t._init;
          try {
            return ha(t(l));
          } catch {
          }
      }
    return null;
  }
  var Nt = Array.isArray, p = U.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, z = R.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Y = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ct = [], r = -1;
  function E(t) {
    return { current: t };
  }
  function M(t) {
    0 > r || (t.current = ct[r], ct[r] = null, r--);
  }
  function A(t, l) {
    r++, ct[r] = t.current, t.current = l;
  }
  var H = E(null), F = E(null), G = E(null), Kt = E(null);
  function ot(t, l) {
    switch (A(G, l), A(F, t), A(H, null), l.nodeType) {
      case 9:
      case 11:
        t = (t = l.documentElement) && (t = t.namespaceURI) ? As(t) : 0;
        break;
      default:
        if (t = l.tagName, l = l.namespaceURI)
          l = As(l), t = zs(l, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    M(H), A(H, t);
  }
  function Cl() {
    M(H), M(F), M(G);
  }
  function qn(t) {
    t.memoizedState !== null && A(Kt, t);
    var l = H.current, a = zs(l, t.type);
    l !== a && (A(F, t), A(H, a));
  }
  function bu(t) {
    F.current === t && (M(H), M(F)), Kt.current === t && (M(Kt), su._currentValue = Y);
  }
  var jn = Object.prototype.hasOwnProperty, Yn = y.unstable_scheduleCallback, Bn = y.unstable_cancelCallback, hd = y.unstable_shouldYield, gd = y.unstable_requestPaint, bl = y.unstable_now, md = y.unstable_getCurrentPriorityLevel, ef = y.unstable_ImmediatePriority, uf = y.unstable_UserBlockingPriority, pu = y.unstable_NormalPriority, yd = y.unstable_LowPriority, nf = y.unstable_IdlePriority, bd = y.log, pd = y.unstable_setDisableYieldValue, pe = null, Jt = null;
  function Ql(t) {
    if (typeof bd == "function" && pd(t), Jt && typeof Jt.setStrictMode == "function")
      try {
        Jt.setStrictMode(pe, t);
      } catch {
      }
  }
  var Wt = Math.clz32 ? Math.clz32 : xd, Sd = Math.log, wd = Math.LN2;
  function xd(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Sd(t) / wd | 0) | 0;
  }
  var Su = 256, wu = 4194304;
  function ga(t) {
    var l = t & 42;
    if (l !== 0) return l;
    switch (t & -t) {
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
        return 64;
      case 128:
        return 128;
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
        return t & 4194048;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function xu(t, l, a) {
    var e = t.pendingLanes;
    if (e === 0) return 0;
    var u = 0, n = t.suspendedLanes, i = t.pingedLanes;
    t = t.warmLanes;
    var c = e & 134217727;
    return c !== 0 ? (e = c & ~n, e !== 0 ? u = ga(e) : (i &= c, i !== 0 ? u = ga(i) : a || (a = c & ~t, a !== 0 && (u = ga(a))))) : (c = e & ~n, c !== 0 ? u = ga(c) : i !== 0 ? u = ga(i) : a || (a = e & ~t, a !== 0 && (u = ga(a)))), u === 0 ? 0 : l !== 0 && l !== u && (l & n) === 0 && (n = u & -u, a = l & -l, n >= a || n === 32 && (a & 4194048) !== 0) ? l : u;
  }
  function Se(t, l) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & l) === 0;
  }
  function Ed(t, l) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return l + 250;
      case 16:
      case 32:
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
        return l + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function cf() {
    var t = Su;
    return Su <<= 1, (Su & 4194048) === 0 && (Su = 256), t;
  }
  function ff() {
    var t = wu;
    return wu <<= 1, (wu & 62914560) === 0 && (wu = 4194304), t;
  }
  function Gn(t) {
    for (var l = [], a = 0; 31 > a; a++) l.push(t);
    return l;
  }
  function we(t, l) {
    t.pendingLanes |= l, l !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Td(t, l, a, e, u, n) {
    var i = t.pendingLanes;
    t.pendingLanes = a, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= a, t.entangledLanes &= a, t.errorRecoveryDisabledLanes &= a, t.shellSuspendCounter = 0;
    var c = t.entanglements, f = t.expirationTimes, h = t.hiddenUpdates;
    for (a = i & ~a; 0 < a; ) {
      var b = 31 - Wt(a), w = 1 << b;
      c[b] = 0, f[b] = -1;
      var g = h[b];
      if (g !== null)
        for (h[b] = null, b = 0; b < g.length; b++) {
          var m = g[b];
          m !== null && (m.lane &= -536870913);
        }
      a &= ~w;
    }
    e !== 0 && rf(t, e, 0), n !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= n & ~(i & ~l));
  }
  function rf(t, l, a) {
    t.pendingLanes |= l, t.suspendedLanes &= ~l;
    var e = 31 - Wt(l);
    t.entangledLanes |= l, t.entanglements[e] = t.entanglements[e] | 1073741824 | a & 4194090;
  }
  function of(t, l) {
    var a = t.entangledLanes |= l;
    for (t = t.entanglements; a; ) {
      var e = 31 - Wt(a), u = 1 << e;
      u & l | t[e] & l && (t[e] |= l), a &= ~u;
    }
  }
  function Xn(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Cn(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function sf() {
    var t = z.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Ls(t.type));
  }
  function Ad(t, l) {
    var a = z.p;
    try {
      return z.p = t, l();
    } finally {
      z.p = a;
    }
  }
  var Zl = Math.random().toString(36).slice(2), Rt = "__reactFiber$" + Zl, Gt = "__reactProps$" + Zl, Ha = "__reactContainer$" + Zl, Qn = "__reactEvents$" + Zl, zd = "__reactListeners$" + Zl, Md = "__reactHandles$" + Zl, df = "__reactResources$" + Zl, xe = "__reactMarker$" + Zl;
  function Zn(t) {
    delete t[Rt], delete t[Gt], delete t[Qn], delete t[zd], delete t[Md];
  }
  function qa(t) {
    var l = t[Rt];
    if (l) return l;
    for (var a = t.parentNode; a; ) {
      if (l = a[Ha] || a[Rt]) {
        if (a = l.alternate, l.child !== null || a !== null && a.child !== null)
          for (t = Ds(t); t !== null; ) {
            if (a = t[Rt]) return a;
            t = Ds(t);
          }
        return l;
      }
      t = a, a = t.parentNode;
    }
    return null;
  }
  function ja(t) {
    if (t = t[Rt] || t[Ha]) {
      var l = t.tag;
      if (l === 5 || l === 6 || l === 13 || l === 26 || l === 27 || l === 3)
        return t;
    }
    return null;
  }
  function Ee(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t.stateNode;
    throw Error(d(33));
  }
  function Ya(t) {
    var l = t[df];
    return l || (l = t[df] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), l;
  }
  function xt(t) {
    t[xe] = !0;
  }
  var vf = /* @__PURE__ */ new Set(), hf = {};
  function ma(t, l) {
    Ba(t, l), Ba(t + "Capture", l);
  }
  function Ba(t, l) {
    for (hf[t] = l, t = 0; t < l.length; t++)
      vf.add(l[t]);
  }
  var _d = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), gf = {}, mf = {};
  function Od(t) {
    return jn.call(mf, t) ? !0 : jn.call(gf, t) ? !1 : _d.test(t) ? mf[t] = !0 : (gf[t] = !0, !1);
  }
  function Eu(t, l, a) {
    if (Od(l))
      if (a === null) t.removeAttribute(l);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(l);
            return;
          case "boolean":
            var e = l.toLowerCase().slice(0, 5);
            if (e !== "data-" && e !== "aria-") {
              t.removeAttribute(l);
              return;
            }
        }
        t.setAttribute(l, "" + a);
      }
  }
  function Tu(t, l, a) {
    if (a === null) t.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttribute(l, "" + a);
    }
  }
  function zl(t, l, a, e) {
    if (e === null) t.removeAttribute(a);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(a);
          return;
      }
      t.setAttributeNS(l, a, "" + e);
    }
  }
  var Vn, yf;
  function Ga(t) {
    if (Vn === void 0)
      try {
        throw Error();
      } catch (a) {
        var l = a.stack.trim().match(/\n( *(at )?)/);
        Vn = l && l[1] || "", yf = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Vn + t + yf;
  }
  var Ln = !1;
  function kn(t, l) {
    if (!t || Ln) return "";
    Ln = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var e = {
        DetermineComponentFrameRoot: function() {
          try {
            if (l) {
              var w = function() {
                throw Error();
              };
              if (Object.defineProperty(w.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(w, []);
                } catch (m) {
                  var g = m;
                }
                Reflect.construct(t, [], w);
              } else {
                try {
                  w.call();
                } catch (m) {
                  g = m;
                }
                t.call(w.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (m) {
                g = m;
              }
              (w = t()) && typeof w.catch == "function" && w.catch(function() {
              });
            }
          } catch (m) {
            if (m && g && typeof m.stack == "string")
              return [m.stack, g.stack];
          }
          return [null, null];
        }
      };
      e.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        e.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        e.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = e.DetermineComponentFrameRoot(), i = n[0], c = n[1];
      if (i && c) {
        var f = i.split(`
`), h = c.split(`
`);
        for (u = e = 0; e < f.length && !f[e].includes("DetermineComponentFrameRoot"); )
          e++;
        for (; u < h.length && !h[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (e === f.length || u === h.length)
          for (e = f.length - 1, u = h.length - 1; 1 <= e && 0 <= u && f[e] !== h[u]; )
            u--;
        for (; 1 <= e && 0 <= u; e--, u--)
          if (f[e] !== h[u]) {
            if (e !== 1 || u !== 1)
              do
                if (e--, u--, 0 > u || f[e] !== h[u]) {
                  var b = `
` + f[e].replace(" at new ", " at ");
                  return t.displayName && b.includes("<anonymous>") && (b = b.replace("<anonymous>", t.displayName)), b;
                }
              while (1 <= e && 0 <= u);
            break;
          }
      }
    } finally {
      Ln = !1, Error.prepareStackTrace = a;
    }
    return (a = t ? t.displayName || t.name : "") ? Ga(a) : "";
  }
  function Dd(t) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Ga(t.type);
      case 16:
        return Ga("Lazy");
      case 13:
        return Ga("Suspense");
      case 19:
        return Ga("SuspenseList");
      case 0:
      case 15:
        return kn(t.type, !1);
      case 11:
        return kn(t.type.render, !1);
      case 1:
        return kn(t.type, !0);
      case 31:
        return Ga("Activity");
      default:
        return "";
    }
  }
  function bf(t) {
    try {
      var l = "";
      do
        l += Dd(t), t = t.return;
      while (t);
      return l;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  function el(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function pf(t) {
    var l = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (l === "checkbox" || l === "radio");
  }
  function Ud(t) {
    var l = pf(t) ? "checked" : "value", a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      l
    ), e = "" + t[l];
    if (!t.hasOwnProperty(l) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, n = a.set;
      return Object.defineProperty(t, l, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(i) {
          e = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(t, l, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(i) {
          e = "" + i;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[l];
        }
      };
    }
  }
  function Au(t) {
    t._valueTracker || (t._valueTracker = Ud(t));
  }
  function Sf(t) {
    if (!t) return !1;
    var l = t._valueTracker;
    if (!l) return !0;
    var a = l.getValue(), e = "";
    return t && (e = pf(t) ? t.checked ? "true" : "false" : t.value), t = e, t !== a ? (l.setValue(t), !0) : !1;
  }
  function zu(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var Nd = /[\n"\\]/g;
  function ul(t) {
    return t.replace(
      Nd,
      function(l) {
        return "\\" + l.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Kn(t, l, a, e, u, n, i, c) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), l != null ? i === "number" ? (l === 0 && t.value === "" || t.value != l) && (t.value = "" + el(l)) : t.value !== "" + el(l) && (t.value = "" + el(l)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), l != null ? Jn(t, i, el(l)) : a != null ? Jn(t, i, el(a)) : e != null && t.removeAttribute("value"), u == null && n != null && (t.defaultChecked = !!n), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.name = "" + el(c) : t.removeAttribute("name");
  }
  function wf(t, l, a, e, u, n, i, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (t.type = n), l != null || a != null) {
      if (!(n !== "submit" && n !== "reset" || l != null))
        return;
      a = a != null ? "" + el(a) : "", l = l != null ? "" + el(l) : a, c || l === t.value || (t.value = l), t.defaultValue = l;
    }
    e = e ?? u, e = typeof e != "function" && typeof e != "symbol" && !!e, t.checked = c ? t.checked : !!e, t.defaultChecked = !!e, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i);
  }
  function Jn(t, l, a) {
    l === "number" && zu(t.ownerDocument) === t || t.defaultValue === "" + a || (t.defaultValue = "" + a);
  }
  function Xa(t, l, a, e) {
    if (t = t.options, l) {
      l = {};
      for (var u = 0; u < a.length; u++)
        l["$" + a[u]] = !0;
      for (a = 0; a < t.length; a++)
        u = l.hasOwnProperty("$" + t[a].value), t[a].selected !== u && (t[a].selected = u), u && e && (t[a].defaultSelected = !0);
    } else {
      for (a = "" + el(a), l = null, u = 0; u < t.length; u++) {
        if (t[u].value === a) {
          t[u].selected = !0, e && (t[u].defaultSelected = !0);
          return;
        }
        l !== null || t[u].disabled || (l = t[u]);
      }
      l !== null && (l.selected = !0);
    }
  }
  function xf(t, l, a) {
    if (l != null && (l = "" + el(l), l !== t.value && (t.value = l), a == null)) {
      t.defaultValue !== l && (t.defaultValue = l);
      return;
    }
    t.defaultValue = a != null ? "" + el(a) : "";
  }
  function Ef(t, l, a, e) {
    if (l == null) {
      if (e != null) {
        if (a != null) throw Error(d(92));
        if (Nt(e)) {
          if (1 < e.length) throw Error(d(93));
          e = e[0];
        }
        a = e;
      }
      a == null && (a = ""), l = a;
    }
    a = el(l), t.defaultValue = a, e = t.textContent, e === a && e !== "" && e !== null && (t.value = e);
  }
  function Ca(t, l) {
    if (l) {
      var a = t.firstChild;
      if (a && a === t.lastChild && a.nodeType === 3) {
        a.nodeValue = l;
        return;
      }
    }
    t.textContent = l;
  }
  var Rd = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Tf(t, l, a) {
    var e = l.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? e ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "" : e ? t.setProperty(l, a) : typeof a != "number" || a === 0 || Rd.has(l) ? l === "float" ? t.cssFloat = a : t[l] = ("" + a).trim() : t[l] = a + "px";
  }
  function Af(t, l, a) {
    if (l != null && typeof l != "object")
      throw Error(d(62));
    if (t = t.style, a != null) {
      for (var e in a)
        !a.hasOwnProperty(e) || l != null && l.hasOwnProperty(e) || (e.indexOf("--") === 0 ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "");
      for (var u in l)
        e = l[u], l.hasOwnProperty(u) && a[u] !== e && Tf(t, u, e);
    } else
      for (var n in l)
        l.hasOwnProperty(n) && Tf(t, n, l[n]);
  }
  function Wn(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Hd = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), qd = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Mu(t) {
    return qd.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  var $n = null;
  function Fn(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Qa = null, Za = null;
  function zf(t) {
    var l = ja(t);
    if (l && (t = l.stateNode)) {
      var a = t[Gt] || null;
      t: switch (t = l.stateNode, l.type) {
        case "input":
          if (Kn(
            t,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), l = a.name, a.type === "radio" && l != null) {
            for (a = t; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + ul(
                "" + l
              ) + '"][type="radio"]'
            ), l = 0; l < a.length; l++) {
              var e = a[l];
              if (e !== t && e.form === t.form) {
                var u = e[Gt] || null;
                if (!u) throw Error(d(90));
                Kn(
                  e,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (l = 0; l < a.length; l++)
              e = a[l], e.form === t.form && Sf(e);
          }
          break t;
        case "textarea":
          xf(t, a.value, a.defaultValue);
          break t;
        case "select":
          l = a.value, l != null && Xa(t, !!a.multiple, l, !1);
      }
    }
  }
  var In = !1;
  function Mf(t, l, a) {
    if (In) return t(l, a);
    In = !0;
    try {
      var e = t(l);
      return e;
    } finally {
      if (In = !1, (Qa !== null || Za !== null) && (vn(), Qa && (l = Qa, t = Za, Za = Qa = null, zf(l), t)))
        for (l = 0; l < t.length; l++) zf(t[l]);
    }
  }
  function Te(t, l) {
    var a = t.stateNode;
    if (a === null) return null;
    var e = a[Gt] || null;
    if (e === null) return null;
    a = e[l];
    t: switch (l) {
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
        (e = !e.disabled) || (t = t.type, e = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !e;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (a && typeof a != "function")
      throw Error(
        d(231, l, typeof a)
      );
    return a;
  }
  var Ml = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Pn = !1;
  if (Ml)
    try {
      var Ae = {};
      Object.defineProperty(Ae, "passive", {
        get: function() {
          Pn = !0;
        }
      }), window.addEventListener("test", Ae, Ae), window.removeEventListener("test", Ae, Ae);
    } catch {
      Pn = !1;
    }
  var Vl = null, ti = null, _u = null;
  function _f() {
    if (_u) return _u;
    var t, l = ti, a = l.length, e, u = "value" in Vl ? Vl.value : Vl.textContent, n = u.length;
    for (t = 0; t < a && l[t] === u[t]; t++) ;
    var i = a - t;
    for (e = 1; e <= i && l[a - e] === u[n - e]; e++) ;
    return _u = u.slice(t, 1 < e ? 1 - e : void 0);
  }
  function Ou(t) {
    var l = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && l === 13 && (t = 13)) : t = l, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Du() {
    return !0;
  }
  function Of() {
    return !1;
  }
  function Xt(t) {
    function l(a, e, u, n, i) {
      this._reactName = a, this._targetInst = u, this.type = e, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var c in t)
        t.hasOwnProperty(c) && (a = t[c], this[c] = a ? a(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Du : Of, this.isPropagationStopped = Of, this;
    }
    return _(l.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Du);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Du);
      },
      persist: function() {
      },
      isPersistent: Du
    }), l;
  }
  var ya = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Uu = Xt(ya), ze = _({}, ya, { view: 0, detail: 0 }), jd = Xt(ze), li, ai, Me, Nu = _({}, ze, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: ui,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Me && (Me && t.type === "mousemove" ? (li = t.screenX - Me.screenX, ai = t.screenY - Me.screenY) : ai = li = 0, Me = t), li);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : ai;
    }
  }), Df = Xt(Nu), Yd = _({}, Nu, { dataTransfer: 0 }), Bd = Xt(Yd), Gd = _({}, ze, { relatedTarget: 0 }), ei = Xt(Gd), Xd = _({}, ya, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Cd = Xt(Xd), Qd = _({}, ya, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Zd = Xt(Qd), Vd = _({}, ya, { data: 0 }), Uf = Xt(Vd), Ld = {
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
  }, kd = {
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
  }, Kd = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Jd(t) {
    var l = this.nativeEvent;
    return l.getModifierState ? l.getModifierState(t) : (t = Kd[t]) ? !!l[t] : !1;
  }
  function ui() {
    return Jd;
  }
  var Wd = _({}, ze, {
    key: function(t) {
      if (t.key) {
        var l = Ld[t.key] || t.key;
        if (l !== "Unidentified") return l;
      }
      return t.type === "keypress" ? (t = Ou(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? kd[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ui,
    charCode: function(t) {
      return t.type === "keypress" ? Ou(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Ou(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), $d = Xt(Wd), Fd = _({}, Nu, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), Nf = Xt(Fd), Id = _({}, ze, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ui
  }), Pd = Xt(Id), t0 = _({}, ya, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), l0 = Xt(t0), a0 = _({}, Nu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), e0 = Xt(a0), u0 = _({}, ya, {
    newState: 0,
    oldState: 0
  }), n0 = Xt(u0), i0 = [9, 13, 27, 32], ni = Ml && "CompositionEvent" in window, _e = null;
  Ml && "documentMode" in document && (_e = document.documentMode);
  var c0 = Ml && "TextEvent" in window && !_e, Rf = Ml && (!ni || _e && 8 < _e && 11 >= _e), Hf = " ", qf = !1;
  function jf(t, l) {
    switch (t) {
      case "keyup":
        return i0.indexOf(l.keyCode) !== -1;
      case "keydown":
        return l.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Yf(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Va = !1;
  function f0(t, l) {
    switch (t) {
      case "compositionend":
        return Yf(l);
      case "keypress":
        return l.which !== 32 ? null : (qf = !0, Hf);
      case "textInput":
        return t = l.data, t === Hf && qf ? null : t;
      default:
        return null;
    }
  }
  function r0(t, l) {
    if (Va)
      return t === "compositionend" || !ni && jf(t, l) ? (t = _f(), _u = ti = Vl = null, Va = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(l.ctrlKey || l.altKey || l.metaKey) || l.ctrlKey && l.altKey) {
          if (l.char && 1 < l.char.length)
            return l.char;
          if (l.which) return String.fromCharCode(l.which);
        }
        return null;
      case "compositionend":
        return Rf && l.locale !== "ko" ? null : l.data;
      default:
        return null;
    }
  }
  var o0 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function Bf(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l === "input" ? !!o0[t.type] : l === "textarea";
  }
  function Gf(t, l, a, e) {
    Qa ? Za ? Za.push(e) : Za = [e] : Qa = e, l = pn(l, "onChange"), 0 < l.length && (a = new Uu(
      "onChange",
      "change",
      null,
      a,
      e
    ), t.push({ event: a, listeners: l }));
  }
  var Oe = null, De = null;
  function s0(t) {
    Ss(t, 0);
  }
  function Ru(t) {
    var l = Ee(t);
    if (Sf(l)) return t;
  }
  function Xf(t, l) {
    if (t === "change") return l;
  }
  var Cf = !1;
  if (Ml) {
    var ii;
    if (Ml) {
      var ci = "oninput" in document;
      if (!ci) {
        var Qf = document.createElement("div");
        Qf.setAttribute("oninput", "return;"), ci = typeof Qf.oninput == "function";
      }
      ii = ci;
    } else ii = !1;
    Cf = ii && (!document.documentMode || 9 < document.documentMode);
  }
  function Zf() {
    Oe && (Oe.detachEvent("onpropertychange", Vf), De = Oe = null);
  }
  function Vf(t) {
    if (t.propertyName === "value" && Ru(De)) {
      var l = [];
      Gf(
        l,
        De,
        t,
        Fn(t)
      ), Mf(s0, l);
    }
  }
  function d0(t, l, a) {
    t === "focusin" ? (Zf(), Oe = l, De = a, Oe.attachEvent("onpropertychange", Vf)) : t === "focusout" && Zf();
  }
  function v0(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Ru(De);
  }
  function h0(t, l) {
    if (t === "click") return Ru(l);
  }
  function g0(t, l) {
    if (t === "input" || t === "change")
      return Ru(l);
  }
  function m0(t, l) {
    return t === l && (t !== 0 || 1 / t === 1 / l) || t !== t && l !== l;
  }
  var $t = typeof Object.is == "function" ? Object.is : m0;
  function Ue(t, l) {
    if ($t(t, l)) return !0;
    if (typeof t != "object" || t === null || typeof l != "object" || l === null)
      return !1;
    var a = Object.keys(t), e = Object.keys(l);
    if (a.length !== e.length) return !1;
    for (e = 0; e < a.length; e++) {
      var u = a[e];
      if (!jn.call(l, u) || !$t(t[u], l[u]))
        return !1;
    }
    return !0;
  }
  function Lf(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function kf(t, l) {
    var a = Lf(t);
    t = 0;
    for (var e; a; ) {
      if (a.nodeType === 3) {
        if (e = t + a.textContent.length, t <= l && e >= l)
          return { node: a, offset: l - t };
        t = e;
      }
      t: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break t;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = Lf(a);
    }
  }
  function Kf(t, l) {
    return t && l ? t === l ? !0 : t && t.nodeType === 3 ? !1 : l && l.nodeType === 3 ? Kf(t, l.parentNode) : "contains" in t ? t.contains(l) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(l) & 16) : !1 : !1;
  }
  function Jf(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var l = zu(t.document); l instanceof t.HTMLIFrameElement; ) {
      try {
        var a = typeof l.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) t = l.contentWindow;
      else break;
      l = zu(t.document);
    }
    return l;
  }
  function fi(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l && (l === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || l === "textarea" || t.contentEditable === "true");
  }
  var y0 = Ml && "documentMode" in document && 11 >= document.documentMode, La = null, ri = null, Ne = null, oi = !1;
  function Wf(t, l, a) {
    var e = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    oi || La == null || La !== zu(e) || (e = La, "selectionStart" in e && fi(e) ? e = { start: e.selectionStart, end: e.selectionEnd } : (e = (e.ownerDocument && e.ownerDocument.defaultView || window).getSelection(), e = {
      anchorNode: e.anchorNode,
      anchorOffset: e.anchorOffset,
      focusNode: e.focusNode,
      focusOffset: e.focusOffset
    }), Ne && Ue(Ne, e) || (Ne = e, e = pn(ri, "onSelect"), 0 < e.length && (l = new Uu(
      "onSelect",
      "select",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }), l.target = La)));
  }
  function ba(t, l) {
    var a = {};
    return a[t.toLowerCase()] = l.toLowerCase(), a["Webkit" + t] = "webkit" + l, a["Moz" + t] = "moz" + l, a;
  }
  var ka = {
    animationend: ba("Animation", "AnimationEnd"),
    animationiteration: ba("Animation", "AnimationIteration"),
    animationstart: ba("Animation", "AnimationStart"),
    transitionrun: ba("Transition", "TransitionRun"),
    transitionstart: ba("Transition", "TransitionStart"),
    transitioncancel: ba("Transition", "TransitionCancel"),
    transitionend: ba("Transition", "TransitionEnd")
  }, si = {}, $f = {};
  Ml && ($f = document.createElement("div").style, "AnimationEvent" in window || (delete ka.animationend.animation, delete ka.animationiteration.animation, delete ka.animationstart.animation), "TransitionEvent" in window || delete ka.transitionend.transition);
  function pa(t) {
    if (si[t]) return si[t];
    if (!ka[t]) return t;
    var l = ka[t], a;
    for (a in l)
      if (l.hasOwnProperty(a) && a in $f)
        return si[t] = l[a];
    return t;
  }
  var Ff = pa("animationend"), If = pa("animationiteration"), Pf = pa("animationstart"), b0 = pa("transitionrun"), p0 = pa("transitionstart"), S0 = pa("transitioncancel"), tr = pa("transitionend"), lr = /* @__PURE__ */ new Map(), di = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  di.push("scrollEnd");
  function hl(t, l) {
    lr.set(t, l), ma(l, [t]);
  }
  var ar = /* @__PURE__ */ new WeakMap();
  function nl(t, l) {
    if (typeof t == "object" && t !== null) {
      var a = ar.get(t);
      return a !== void 0 ? a : (l = {
        value: t,
        source: l,
        stack: bf(l)
      }, ar.set(t, l), l);
    }
    return {
      value: t,
      source: l,
      stack: bf(l)
    };
  }
  var il = [], Ka = 0, vi = 0;
  function Hu() {
    for (var t = Ka, l = vi = Ka = 0; l < t; ) {
      var a = il[l];
      il[l++] = null;
      var e = il[l];
      il[l++] = null;
      var u = il[l];
      il[l++] = null;
      var n = il[l];
      if (il[l++] = null, e !== null && u !== null) {
        var i = e.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), e.pending = u;
      }
      n !== 0 && er(a, u, n);
    }
  }
  function qu(t, l, a, e) {
    il[Ka++] = t, il[Ka++] = l, il[Ka++] = a, il[Ka++] = e, vi |= e, t.lanes |= e, t = t.alternate, t !== null && (t.lanes |= e);
  }
  function hi(t, l, a, e) {
    return qu(t, l, a, e), ju(t);
  }
  function Ja(t, l) {
    return qu(t, null, null, l), ju(t);
  }
  function er(t, l, a) {
    t.lanes |= a;
    var e = t.alternate;
    e !== null && (e.lanes |= a);
    for (var u = !1, n = t.return; n !== null; )
      n.childLanes |= a, e = n.alternate, e !== null && (e.childLanes |= a), n.tag === 22 && (t = n.stateNode, t === null || t._visibility & 1 || (u = !0)), t = n, n = n.return;
    return t.tag === 3 ? (n = t.stateNode, u && l !== null && (u = 31 - Wt(a), t = n.hiddenUpdates, e = t[u], e === null ? t[u] = [l] : e.push(l), l.lane = a | 536870912), n) : null;
  }
  function ju(t) {
    if (50 < eu)
      throw eu = 0, Sc = null, Error(d(185));
    for (var l = t.return; l !== null; )
      t = l, l = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Wa = {};
  function w0(t, l, a, e) {
    this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = l, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = e, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ft(t, l, a, e) {
    return new w0(t, l, a, e);
  }
  function gi(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function _l(t, l) {
    var a = t.alternate;
    return a === null ? (a = Ft(
      t.tag,
      l,
      t.key,
      t.mode
    ), a.elementType = t.elementType, a.type = t.type, a.stateNode = t.stateNode, a.alternate = t, t.alternate = a) : (a.pendingProps = l, a.type = t.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = t.flags & 65011712, a.childLanes = t.childLanes, a.lanes = t.lanes, a.child = t.child, a.memoizedProps = t.memoizedProps, a.memoizedState = t.memoizedState, a.updateQueue = t.updateQueue, l = t.dependencies, a.dependencies = l === null ? null : { lanes: l.lanes, firstContext: l.firstContext }, a.sibling = t.sibling, a.index = t.index, a.ref = t.ref, a.refCleanup = t.refCleanup, a;
  }
  function ur(t, l) {
    t.flags &= 65011714;
    var a = t.alternate;
    return a === null ? (t.childLanes = 0, t.lanes = l, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = a.childLanes, t.lanes = a.lanes, t.child = a.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = a.memoizedProps, t.memoizedState = a.memoizedState, t.updateQueue = a.updateQueue, t.type = a.type, l = a.dependencies, t.dependencies = l === null ? null : {
      lanes: l.lanes,
      firstContext: l.firstContext
    }), t;
  }
  function Yu(t, l, a, e, u, n) {
    var i = 0;
    if (e = t, typeof t == "function") gi(t) && (i = 1);
    else if (typeof t == "string")
      i = Ev(
        t,
        a,
        H.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (t) {
        case yl:
          return t = Ft(31, a, l, u), t.elementType = yl, t.lanes = n, t;
        case jt:
          return Sa(a.children, u, n, l);
        case dl:
          i = 8, u |= 24;
          break;
        case Bt:
          return t = Ft(12, a, l, u | 2), t.elementType = Bt, t.lanes = n, t;
        case $:
          return t = Ft(13, a, l, u), t.elementType = $, t.lanes = n, t;
        case Vt:
          return t = Ft(19, a, l, u), t.elementType = Vt, t.lanes = n, t;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case da:
              case Dt:
                i = 10;
                break t;
              case Tl:
                i = 9;
                break t;
              case vl:
                i = 11;
                break t;
              case Lt:
                i = 14;
                break t;
              case kt:
                i = 16, e = null;
                break t;
            }
          i = 29, a = Error(
            d(130, t === null ? "null" : typeof t, "")
          ), e = null;
      }
    return l = Ft(i, a, l, u), l.elementType = t, l.type = e, l.lanes = n, l;
  }
  function Sa(t, l, a, e) {
    return t = Ft(7, t, e, l), t.lanes = a, t;
  }
  function mi(t, l, a) {
    return t = Ft(6, t, null, l), t.lanes = a, t;
  }
  function yi(t, l, a) {
    return l = Ft(
      4,
      t.children !== null ? t.children : [],
      t.key,
      l
    ), l.lanes = a, l.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, l;
  }
  var $a = [], Fa = 0, Bu = null, Gu = 0, cl = [], fl = 0, wa = null, Ol = 1, Dl = "";
  function xa(t, l) {
    $a[Fa++] = Gu, $a[Fa++] = Bu, Bu = t, Gu = l;
  }
  function nr(t, l, a) {
    cl[fl++] = Ol, cl[fl++] = Dl, cl[fl++] = wa, wa = t;
    var e = Ol;
    t = Dl;
    var u = 32 - Wt(e) - 1;
    e &= ~(1 << u), a += 1;
    var n = 32 - Wt(l) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (e & (1 << i) - 1).toString(32), e >>= i, u -= i, Ol = 1 << 32 - Wt(l) + u | a << u | e, Dl = n + t;
    } else
      Ol = 1 << n | a << u | e, Dl = t;
  }
  function bi(t) {
    t.return !== null && (xa(t, 1), nr(t, 1, 0));
  }
  function pi(t) {
    for (; t === Bu; )
      Bu = $a[--Fa], $a[Fa] = null, Gu = $a[--Fa], $a[Fa] = null;
    for (; t === wa; )
      wa = cl[--fl], cl[fl] = null, Dl = cl[--fl], cl[fl] = null, Ol = cl[--fl], cl[fl] = null;
  }
  var Yt = null, vt = null, P = !1, Ea = null, pl = !1, Si = Error(d(519));
  function Ta(t) {
    var l = Error(d(418, ""));
    throw qe(nl(l, t)), Si;
  }
  function ir(t) {
    var l = t.stateNode, a = t.type, e = t.memoizedProps;
    switch (l[Rt] = t, l[Gt] = e, a) {
      case "dialog":
        k("cancel", l), k("close", l);
        break;
      case "iframe":
      case "object":
      case "embed":
        k("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < nu.length; a++)
          k(nu[a], l);
        break;
      case "source":
        k("error", l);
        break;
      case "img":
      case "image":
      case "link":
        k("error", l), k("load", l);
        break;
      case "details":
        k("toggle", l);
        break;
      case "input":
        k("invalid", l), wf(
          l,
          e.value,
          e.defaultValue,
          e.checked,
          e.defaultChecked,
          e.type,
          e.name,
          !0
        ), Au(l);
        break;
      case "select":
        k("invalid", l);
        break;
      case "textarea":
        k("invalid", l), Ef(l, e.value, e.defaultValue, e.children), Au(l);
    }
    a = e.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || l.textContent === "" + a || e.suppressHydrationWarning === !0 || Ts(l.textContent, a) ? (e.popover != null && (k("beforetoggle", l), k("toggle", l)), e.onScroll != null && k("scroll", l), e.onScrollEnd != null && k("scrollend", l), e.onClick != null && (l.onclick = Sn), l = !0) : l = !1, l || Ta(t);
  }
  function cr(t) {
    for (Yt = t.return; Yt; )
      switch (Yt.tag) {
        case 5:
        case 13:
          pl = !1;
          return;
        case 27:
        case 3:
          pl = !0;
          return;
        default:
          Yt = Yt.return;
      }
  }
  function Re(t) {
    if (t !== Yt) return !1;
    if (!P) return cr(t), P = !0, !1;
    var l = t.tag, a;
    if ((a = l !== 3 && l !== 27) && ((a = l === 5) && (a = t.type, a = !(a !== "form" && a !== "button") || jc(t.type, t.memoizedProps)), a = !a), a && vt && Ta(t), cr(t), l === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(d(317));
      t: {
        for (t = t.nextSibling, l = 0; t; ) {
          if (t.nodeType === 8)
            if (a = t.data, a === "/$") {
              if (l === 0) {
                vt = ml(t.nextSibling);
                break t;
              }
              l--;
            } else
              a !== "$" && a !== "$!" && a !== "$?" || l++;
          t = t.nextSibling;
        }
        vt = null;
      }
    } else
      l === 27 ? (l = vt, ia(t.type) ? (t = Xc, Xc = null, vt = t) : vt = l) : vt = Yt ? ml(t.stateNode.nextSibling) : null;
    return !0;
  }
  function He() {
    vt = Yt = null, P = !1;
  }
  function fr() {
    var t = Ea;
    return t !== null && (Zt === null ? Zt = t : Zt.push.apply(
      Zt,
      t
    ), Ea = null), t;
  }
  function qe(t) {
    Ea === null ? Ea = [t] : Ea.push(t);
  }
  var wi = E(null), Aa = null, Ul = null;
  function Ll(t, l, a) {
    A(wi, l._currentValue), l._currentValue = a;
  }
  function Nl(t) {
    t._currentValue = wi.current, M(wi);
  }
  function xi(t, l, a) {
    for (; t !== null; ) {
      var e = t.alternate;
      if ((t.childLanes & l) !== l ? (t.childLanes |= l, e !== null && (e.childLanes |= l)) : e !== null && (e.childLanes & l) !== l && (e.childLanes |= l), t === a) break;
      t = t.return;
    }
  }
  function Ei(t, l, a, e) {
    var u = t.child;
    for (u !== null && (u.return = t); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        t: for (; n !== null; ) {
          var c = n;
          n = u;
          for (var f = 0; f < l.length; f++)
            if (c.context === l[f]) {
              n.lanes |= a, c = n.alternate, c !== null && (c.lanes |= a), xi(
                n.return,
                a,
                t
              ), e || (i = null);
              break t;
            }
          n = c.next;
        }
      } else if (u.tag === 18) {
        if (i = u.return, i === null) throw Error(d(341));
        i.lanes |= a, n = i.alternate, n !== null && (n.lanes |= a), xi(i, a, t), i = null;
      } else i = u.child;
      if (i !== null) i.return = u;
      else
        for (i = u; i !== null; ) {
          if (i === t) {
            i = null;
            break;
          }
          if (u = i.sibling, u !== null) {
            u.return = i.return, i = u;
            break;
          }
          i = i.return;
        }
      u = i;
    }
  }
  function je(t, l, a, e) {
    t = null;
    for (var u = l, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var i = u.alternate;
        if (i === null) throw Error(d(387));
        if (i = i.memoizedProps, i !== null) {
          var c = u.type;
          $t(u.pendingProps.value, i.value) || (t !== null ? t.push(c) : t = [c]);
        }
      } else if (u === Kt.current) {
        if (i = u.alternate, i === null) throw Error(d(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (t !== null ? t.push(su) : t = [su]);
      }
      u = u.return;
    }
    t !== null && Ei(
      l,
      t,
      a,
      e
    ), l.flags |= 262144;
  }
  function Xu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!$t(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function za(t) {
    Aa = t, Ul = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Ht(t) {
    return rr(Aa, t);
  }
  function Cu(t, l) {
    return Aa === null && za(t), rr(t, l);
  }
  function rr(t, l) {
    var a = l._currentValue;
    if (l = { context: l, memoizedValue: a, next: null }, Ul === null) {
      if (t === null) throw Error(d(308));
      Ul = l, t.dependencies = { lanes: 0, firstContext: l }, t.flags |= 524288;
    } else Ul = Ul.next = l;
    return a;
  }
  var x0 = typeof AbortController < "u" ? AbortController : function() {
    var t = [], l = this.signal = {
      aborted: !1,
      addEventListener: function(a, e) {
        t.push(e);
      }
    };
    this.abort = function() {
      l.aborted = !0, t.forEach(function(a) {
        return a();
      });
    };
  }, E0 = y.unstable_scheduleCallback, T0 = y.unstable_NormalPriority, St = {
    $$typeof: Dt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ti() {
    return {
      controller: new x0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ye(t) {
    t.refCount--, t.refCount === 0 && E0(T0, function() {
      t.controller.abort();
    });
  }
  var Be = null, Ai = 0, Ia = 0, Pa = null;
  function A0(t, l) {
    if (Be === null) {
      var a = Be = [];
      Ai = 0, Ia = Mc(), Pa = {
        status: "pending",
        value: void 0,
        then: function(e) {
          a.push(e);
        }
      };
    }
    return Ai++, l.then(or, or), l;
  }
  function or() {
    if (--Ai === 0 && Be !== null) {
      Pa !== null && (Pa.status = "fulfilled");
      var t = Be;
      Be = null, Ia = 0, Pa = null;
      for (var l = 0; l < t.length; l++) (0, t[l])();
    }
  }
  function z0(t, l) {
    var a = [], e = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        a.push(u);
      }
    };
    return t.then(
      function() {
        e.status = "fulfilled", e.value = l;
        for (var u = 0; u < a.length; u++) (0, a[u])(l);
      },
      function(u) {
        for (e.status = "rejected", e.reason = u, u = 0; u < a.length; u++)
          (0, a[u])(void 0);
      }
    ), e;
  }
  var sr = p.S;
  p.S = function(t, l) {
    typeof l == "object" && l !== null && typeof l.then == "function" && A0(t, l), sr !== null && sr(t, l);
  };
  var Ma = E(null);
  function zi() {
    var t = Ma.current;
    return t !== null ? t : rt.pooledCache;
  }
  function Qu(t, l) {
    l === null ? A(Ma, Ma.current) : A(Ma, l.pool);
  }
  function dr() {
    var t = zi();
    return t === null ? null : { parent: St._currentValue, pool: t };
  }
  var Ge = Error(d(460)), vr = Error(d(474)), Zu = Error(d(542)), Mi = { then: function() {
  } };
  function hr(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Vu() {
  }
  function gr(t, l, a) {
    switch (a = t[a], a === void 0 ? t.push(l) : a !== l && (l.then(Vu, Vu), l = a), l.status) {
      case "fulfilled":
        return l.value;
      case "rejected":
        throw t = l.reason, yr(t), t;
      default:
        if (typeof l.status == "string") l.then(Vu, Vu);
        else {
          if (t = rt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(d(482));
          t = l, t.status = "pending", t.then(
            function(e) {
              if (l.status === "pending") {
                var u = l;
                u.status = "fulfilled", u.value = e;
              }
            },
            function(e) {
              if (l.status === "pending") {
                var u = l;
                u.status = "rejected", u.reason = e;
              }
            }
          );
        }
        switch (l.status) {
          case "fulfilled":
            return l.value;
          case "rejected":
            throw t = l.reason, yr(t), t;
        }
        throw Xe = l, Ge;
    }
  }
  var Xe = null;
  function mr() {
    if (Xe === null) throw Error(d(459));
    var t = Xe;
    return Xe = null, t;
  }
  function yr(t) {
    if (t === Ge || t === Zu)
      throw Error(d(483));
  }
  var kl = !1;
  function _i(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Oi(t, l) {
    t = t.updateQueue, l.updateQueue === t && (l.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Kl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Jl(t, l, a) {
    var e = t.updateQueue;
    if (e === null) return null;
    if (e = e.shared, (at & 2) !== 0) {
      var u = e.pending;
      return u === null ? l.next = l : (l.next = u.next, u.next = l), e.pending = l, l = ju(t), er(t, null, a), l;
    }
    return qu(t, e, l, a), ju(t);
  }
  function Ce(t, l, a) {
    if (l = l.updateQueue, l !== null && (l = l.shared, (a & 4194048) !== 0)) {
      var e = l.lanes;
      e &= t.pendingLanes, a |= e, l.lanes = a, of(t, a);
    }
  }
  function Di(t, l) {
    var a = t.updateQueue, e = t.alternate;
    if (e !== null && (e = e.updateQueue, a === e)) {
      var u = null, n = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var i = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = i : n = n.next = i, a = a.next;
        } while (a !== null);
        n === null ? u = n = l : n = n.next = l;
      } else u = n = l;
      a = {
        baseState: e.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: e.shared,
        callbacks: e.callbacks
      }, t.updateQueue = a;
      return;
    }
    t = a.lastBaseUpdate, t === null ? a.firstBaseUpdate = l : t.next = l, a.lastBaseUpdate = l;
  }
  var Ui = !1;
  function Qe() {
    if (Ui) {
      var t = Pa;
      if (t !== null) throw t;
    }
  }
  function Ze(t, l, a, e) {
    Ui = !1;
    var u = t.updateQueue;
    kl = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, c = u.shared.pending;
    if (c !== null) {
      u.shared.pending = null;
      var f = c, h = f.next;
      f.next = null, i === null ? n = h : i.next = h, i = f;
      var b = t.alternate;
      b !== null && (b = b.updateQueue, c = b.lastBaseUpdate, c !== i && (c === null ? b.firstBaseUpdate = h : c.next = h, b.lastBaseUpdate = f));
    }
    if (n !== null) {
      var w = u.baseState;
      i = 0, b = h = f = null, c = n;
      do {
        var g = c.lane & -536870913, m = g !== c.lane;
        if (m ? (J & g) === g : (e & g) === g) {
          g !== 0 && g === Ia && (Ui = !0), b !== null && (b = b.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          t: {
            var B = t, q = c;
            g = l;
            var it = a;
            switch (q.tag) {
              case 1:
                if (B = q.payload, typeof B == "function") {
                  w = B.call(it, w, g);
                  break t;
                }
                w = B;
                break t;
              case 3:
                B.flags = B.flags & -65537 | 128;
              case 0:
                if (B = q.payload, g = typeof B == "function" ? B.call(it, w, g) : B, g == null) break t;
                w = _({}, w, g);
                break t;
              case 2:
                kl = !0;
            }
          }
          g = c.callback, g !== null && (t.flags |= 64, m && (t.flags |= 8192), m = u.callbacks, m === null ? u.callbacks = [g] : m.push(g));
        } else
          m = {
            lane: g,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, b === null ? (h = b = m, f = w) : b = b.next = m, i |= g;
        if (c = c.next, c === null) {
          if (c = u.shared.pending, c === null)
            break;
          m = c, c = m.next, m.next = null, u.lastBaseUpdate = m, u.shared.pending = null;
        }
      } while (!0);
      b === null && (f = w), u.baseState = f, u.firstBaseUpdate = h, u.lastBaseUpdate = b, n === null && (u.shared.lanes = 0), aa |= i, t.lanes = i, t.memoizedState = w;
    }
  }
  function br(t, l) {
    if (typeof t != "function")
      throw Error(d(191, t));
    t.call(l);
  }
  function pr(t, l) {
    var a = t.callbacks;
    if (a !== null)
      for (t.callbacks = null, t = 0; t < a.length; t++)
        br(a[t], l);
  }
  var te = E(null), Lu = E(0);
  function Sr(t, l) {
    t = Gl, A(Lu, t), A(te, l), Gl = t | l.baseLanes;
  }
  function Ni() {
    A(Lu, Gl), A(te, te.current);
  }
  function Ri() {
    Gl = Lu.current, M(te), M(Lu);
  }
  var Wl = 0, Z = null, ut = null, yt = null, ku = !1, le = !1, _a = !1, Ku = 0, Ve = 0, ae = null, M0 = 0;
  function gt() {
    throw Error(d(321));
  }
  function Hi(t, l) {
    if (l === null) return !1;
    for (var a = 0; a < l.length && a < t.length; a++)
      if (!$t(t[a], l[a])) return !1;
    return !0;
  }
  function qi(t, l, a, e, u, n) {
    return Wl = n, Z = l, l.memoizedState = null, l.updateQueue = null, l.lanes = 0, p.H = t === null || t.memoizedState === null ? eo : uo, _a = !1, n = a(e, u), _a = !1, le && (n = xr(
      l,
      a,
      e,
      u
    )), wr(t), n;
  }
  function wr(t) {
    p.H = Pu;
    var l = ut !== null && ut.next !== null;
    if (Wl = 0, yt = ut = Z = null, ku = !1, Ve = 0, ae = null, l) throw Error(d(300));
    t === null || Et || (t = t.dependencies, t !== null && Xu(t) && (Et = !0));
  }
  function xr(t, l, a, e) {
    Z = t;
    var u = 0;
    do {
      if (le && (ae = null), Ve = 0, le = !1, 25 <= u) throw Error(d(301));
      if (u += 1, yt = ut = null, t.updateQueue != null) {
        var n = t.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      p.H = H0, n = l(a, e);
    } while (le);
    return n;
  }
  function _0() {
    var t = p.H, l = t.useState()[0];
    return l = typeof l.then == "function" ? Le(l) : l, t = t.useState()[0], (ut !== null ? ut.memoizedState : null) !== t && (Z.flags |= 1024), l;
  }
  function ji() {
    var t = Ku !== 0;
    return Ku = 0, t;
  }
  function Yi(t, l, a) {
    l.updateQueue = t.updateQueue, l.flags &= -2053, t.lanes &= ~a;
  }
  function Bi(t) {
    if (ku) {
      for (t = t.memoizedState; t !== null; ) {
        var l = t.queue;
        l !== null && (l.pending = null), t = t.next;
      }
      ku = !1;
    }
    Wl = 0, yt = ut = Z = null, le = !1, Ve = Ku = 0, ae = null;
  }
  function Ct() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return yt === null ? Z.memoizedState = yt = t : yt = yt.next = t, yt;
  }
  function bt() {
    if (ut === null) {
      var t = Z.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = ut.next;
    var l = yt === null ? Z.memoizedState : yt.next;
    if (l !== null)
      yt = l, ut = t;
    else {
      if (t === null)
        throw Z.alternate === null ? Error(d(467)) : Error(d(310));
      ut = t, t = {
        memoizedState: ut.memoizedState,
        baseState: ut.baseState,
        baseQueue: ut.baseQueue,
        queue: ut.queue,
        next: null
      }, yt === null ? Z.memoizedState = yt = t : yt = yt.next = t;
    }
    return yt;
  }
  function Gi() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Le(t) {
    var l = Ve;
    return Ve += 1, ae === null && (ae = []), t = gr(ae, t, l), l = Z, (yt === null ? l.memoizedState : yt.next) === null && (l = l.alternate, p.H = l === null || l.memoizedState === null ? eo : uo), t;
  }
  function Ju(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Le(t);
      if (t.$$typeof === Dt) return Ht(t);
    }
    throw Error(d(438, String(t)));
  }
  function Xi(t) {
    var l = null, a = Z.updateQueue;
    if (a !== null && (l = a.memoCache), l == null) {
      var e = Z.alternate;
      e !== null && (e = e.updateQueue, e !== null && (e = e.memoCache, e != null && (l = {
        data: e.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (l == null && (l = { data: [], index: 0 }), a === null && (a = Gi(), Z.updateQueue = a), a.memoCache = l, a = l.data[l.index], a === void 0)
      for (a = l.data[l.index] = Array(t), e = 0; e < t; e++)
        a[e] = Ra;
    return l.index++, a;
  }
  function Rl(t, l) {
    return typeof l == "function" ? l(t) : l;
  }
  function Wu(t) {
    var l = bt();
    return Ci(l, ut, t);
  }
  function Ci(t, l, a) {
    var e = t.queue;
    if (e === null) throw Error(d(311));
    e.lastRenderedReducer = a;
    var u = t.baseQueue, n = e.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        u.next = n.next, n.next = i;
      }
      l.baseQueue = u = n, e.pending = null;
    }
    if (n = t.baseState, u === null) t.memoizedState = n;
    else {
      l = u.next;
      var c = i = null, f = null, h = l, b = !1;
      do {
        var w = h.lane & -536870913;
        if (w !== h.lane ? (J & w) === w : (Wl & w) === w) {
          var g = h.revertLane;
          if (g === 0)
            f !== null && (f = f.next = {
              lane: 0,
              revertLane: 0,
              action: h.action,
              hasEagerState: h.hasEagerState,
              eagerState: h.eagerState,
              next: null
            }), w === Ia && (b = !0);
          else if ((Wl & g) === g) {
            h = h.next, g === Ia && (b = !0);
            continue;
          } else
            w = {
              lane: 0,
              revertLane: h.revertLane,
              action: h.action,
              hasEagerState: h.hasEagerState,
              eagerState: h.eagerState,
              next: null
            }, f === null ? (c = f = w, i = n) : f = f.next = w, Z.lanes |= g, aa |= g;
          w = h.action, _a && a(n, w), n = h.hasEagerState ? h.eagerState : a(n, w);
        } else
          g = {
            lane: w,
            revertLane: h.revertLane,
            action: h.action,
            hasEagerState: h.hasEagerState,
            eagerState: h.eagerState,
            next: null
          }, f === null ? (c = f = g, i = n) : f = f.next = g, Z.lanes |= w, aa |= w;
        h = h.next;
      } while (h !== null && h !== l);
      if (f === null ? i = n : f.next = c, !$t(n, t.memoizedState) && (Et = !0, b && (a = Pa, a !== null)))
        throw a;
      t.memoizedState = n, t.baseState = i, t.baseQueue = f, e.lastRenderedState = n;
    }
    return u === null && (e.lanes = 0), [t.memoizedState, e.dispatch];
  }
  function Qi(t) {
    var l = bt(), a = l.queue;
    if (a === null) throw Error(d(311));
    a.lastRenderedReducer = t;
    var e = a.dispatch, u = a.pending, n = l.memoizedState;
    if (u !== null) {
      a.pending = null;
      var i = u = u.next;
      do
        n = t(n, i.action), i = i.next;
      while (i !== u);
      $t(n, l.memoizedState) || (Et = !0), l.memoizedState = n, l.baseQueue === null && (l.baseState = n), a.lastRenderedState = n;
    }
    return [n, e];
  }
  function Er(t, l, a) {
    var e = Z, u = bt(), n = P;
    if (n) {
      if (a === void 0) throw Error(d(407));
      a = a();
    } else a = l();
    var i = !$t(
      (ut || u).memoizedState,
      a
    );
    i && (u.memoizedState = a, Et = !0), u = u.queue;
    var c = zr.bind(null, e, u, t);
    if (ke(2048, 8, c, [t]), u.getSnapshot !== l || i || yt !== null && yt.memoizedState.tag & 1) {
      if (e.flags |= 2048, ee(
        9,
        $u(),
        Ar.bind(
          null,
          e,
          u,
          a,
          l
        ),
        null
      ), rt === null) throw Error(d(349));
      n || (Wl & 124) !== 0 || Tr(e, l, a);
    }
    return a;
  }
  function Tr(t, l, a) {
    t.flags |= 16384, t = { getSnapshot: l, value: a }, l = Z.updateQueue, l === null ? (l = Gi(), Z.updateQueue = l, l.stores = [t]) : (a = l.stores, a === null ? l.stores = [t] : a.push(t));
  }
  function Ar(t, l, a, e) {
    l.value = a, l.getSnapshot = e, Mr(l) && _r(t);
  }
  function zr(t, l, a) {
    return a(function() {
      Mr(l) && _r(t);
    });
  }
  function Mr(t) {
    var l = t.getSnapshot;
    t = t.value;
    try {
      var a = l();
      return !$t(t, a);
    } catch {
      return !0;
    }
  }
  function _r(t) {
    var l = Ja(t, 2);
    l !== null && al(l, t, 2);
  }
  function Zi(t) {
    var l = Ct();
    if (typeof t == "function") {
      var a = t;
      if (t = a(), _a) {
        Ql(!0);
        try {
          a();
        } finally {
          Ql(!1);
        }
      }
    }
    return l.memoizedState = l.baseState = t, l.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Rl,
      lastRenderedState: t
    }, l;
  }
  function Or(t, l, a, e) {
    return t.baseState = a, Ci(
      t,
      ut,
      typeof e == "function" ? e : Rl
    );
  }
  function O0(t, l, a, e, u) {
    if (Iu(t)) throw Error(d(485));
    if (t = l.action, t !== null) {
      var n = {
        payload: u,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          n.listeners.push(i);
        }
      };
      p.T !== null ? a(!0) : n.isTransition = !1, e(n), a = l.pending, a === null ? (n.next = l.pending = n, Dr(l, n)) : (n.next = a.next, l.pending = a.next = n);
    }
  }
  function Dr(t, l) {
    var a = l.action, e = l.payload, u = t.state;
    if (l.isTransition) {
      var n = p.T, i = {};
      p.T = i;
      try {
        var c = a(u, e), f = p.S;
        f !== null && f(i, c), Ur(t, l, c);
      } catch (h) {
        Vi(t, l, h);
      } finally {
        p.T = n;
      }
    } else
      try {
        n = a(u, e), Ur(t, l, n);
      } catch (h) {
        Vi(t, l, h);
      }
  }
  function Ur(t, l, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(e) {
        Nr(t, l, e);
      },
      function(e) {
        return Vi(t, l, e);
      }
    ) : Nr(t, l, a);
  }
  function Nr(t, l, a) {
    l.status = "fulfilled", l.value = a, Rr(l), t.state = a, l = t.pending, l !== null && (a = l.next, a === l ? t.pending = null : (a = a.next, l.next = a, Dr(t, a)));
  }
  function Vi(t, l, a) {
    var e = t.pending;
    if (t.pending = null, e !== null) {
      e = e.next;
      do
        l.status = "rejected", l.reason = a, Rr(l), l = l.next;
      while (l !== e);
    }
    t.action = null;
  }
  function Rr(t) {
    t = t.listeners;
    for (var l = 0; l < t.length; l++) (0, t[l])();
  }
  function Hr(t, l) {
    return l;
  }
  function qr(t, l) {
    if (P) {
      var a = rt.formState;
      if (a !== null) {
        t: {
          var e = Z;
          if (P) {
            if (vt) {
              l: {
                for (var u = vt, n = pl; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break l;
                  }
                  if (u = ml(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break l;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                vt = ml(
                  u.nextSibling
                ), e = u.data === "F!";
                break t;
              }
            }
            Ta(e);
          }
          e = !1;
        }
        e && (l = a[0]);
      }
    }
    return a = Ct(), a.memoizedState = a.baseState = l, e = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Hr,
      lastRenderedState: l
    }, a.queue = e, a = to.bind(
      null,
      Z,
      e
    ), e.dispatch = a, e = Zi(!1), n = Wi.bind(
      null,
      Z,
      !1,
      e.queue
    ), e = Ct(), u = {
      state: l,
      dispatch: null,
      action: t,
      pending: null
    }, e.queue = u, a = O0.bind(
      null,
      Z,
      u,
      n,
      a
    ), u.dispatch = a, e.memoizedState = t, [l, a, !1];
  }
  function jr(t) {
    var l = bt();
    return Yr(l, ut, t);
  }
  function Yr(t, l, a) {
    if (l = Ci(
      t,
      l,
      Hr
    )[0], t = Wu(Rl)[0], typeof l == "object" && l !== null && typeof l.then == "function")
      try {
        var e = Le(l);
      } catch (i) {
        throw i === Ge ? Zu : i;
      }
    else e = l;
    l = bt();
    var u = l.queue, n = u.dispatch;
    return a !== l.memoizedState && (Z.flags |= 2048, ee(
      9,
      $u(),
      D0.bind(null, u, a),
      null
    )), [e, n, t];
  }
  function D0(t, l) {
    t.action = l;
  }
  function Br(t) {
    var l = bt(), a = ut;
    if (a !== null)
      return Yr(l, a, t);
    bt(), l = l.memoizedState, a = bt();
    var e = a.queue.dispatch;
    return a.memoizedState = t, [l, e, !1];
  }
  function ee(t, l, a, e) {
    return t = { tag: t, create: a, deps: e, inst: l, next: null }, l = Z.updateQueue, l === null && (l = Gi(), Z.updateQueue = l), a = l.lastEffect, a === null ? l.lastEffect = t.next = t : (e = a.next, a.next = t, t.next = e, l.lastEffect = t), t;
  }
  function $u() {
    return { destroy: void 0, resource: void 0 };
  }
  function Gr() {
    return bt().memoizedState;
  }
  function Fu(t, l, a, e) {
    var u = Ct();
    e = e === void 0 ? null : e, Z.flags |= t, u.memoizedState = ee(
      1 | l,
      $u(),
      a,
      e
    );
  }
  function ke(t, l, a, e) {
    var u = bt();
    e = e === void 0 ? null : e;
    var n = u.memoizedState.inst;
    ut !== null && e !== null && Hi(e, ut.memoizedState.deps) ? u.memoizedState = ee(l, n, a, e) : (Z.flags |= t, u.memoizedState = ee(
      1 | l,
      n,
      a,
      e
    ));
  }
  function Xr(t, l) {
    Fu(8390656, 8, t, l);
  }
  function Cr(t, l) {
    ke(2048, 8, t, l);
  }
  function Qr(t, l) {
    return ke(4, 2, t, l);
  }
  function Zr(t, l) {
    return ke(4, 4, t, l);
  }
  function Vr(t, l) {
    if (typeof l == "function") {
      t = t();
      var a = l(t);
      return function() {
        typeof a == "function" ? a() : l(null);
      };
    }
    if (l != null)
      return t = t(), l.current = t, function() {
        l.current = null;
      };
  }
  function Lr(t, l, a) {
    a = a != null ? a.concat([t]) : null, ke(4, 4, Vr.bind(null, l, t), a);
  }
  function Li() {
  }
  function kr(t, l) {
    var a = bt();
    l = l === void 0 ? null : l;
    var e = a.memoizedState;
    return l !== null && Hi(l, e[1]) ? e[0] : (a.memoizedState = [t, l], t);
  }
  function Kr(t, l) {
    var a = bt();
    l = l === void 0 ? null : l;
    var e = a.memoizedState;
    if (l !== null && Hi(l, e[1]))
      return e[0];
    if (e = t(), _a) {
      Ql(!0);
      try {
        t();
      } finally {
        Ql(!1);
      }
    }
    return a.memoizedState = [e, l], e;
  }
  function ki(t, l, a) {
    return a === void 0 || (Wl & 1073741824) !== 0 ? t.memoizedState = l : (t.memoizedState = a, t = Fo(), Z.lanes |= t, aa |= t, a);
  }
  function Jr(t, l, a, e) {
    return $t(a, l) ? a : te.current !== null ? (t = ki(t, a, e), $t(t, l) || (Et = !0), t) : (Wl & 42) === 0 ? (Et = !0, t.memoizedState = a) : (t = Fo(), Z.lanes |= t, aa |= t, l);
  }
  function Wr(t, l, a, e, u) {
    var n = z.p;
    z.p = n !== 0 && 8 > n ? n : 8;
    var i = p.T, c = {};
    p.T = c, Wi(t, !1, l, a);
    try {
      var f = u(), h = p.S;
      if (h !== null && h(c, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var b = z0(
          f,
          e
        );
        Ke(
          t,
          l,
          b,
          ll(t)
        );
      } else
        Ke(
          t,
          l,
          e,
          ll(t)
        );
    } catch (w) {
      Ke(
        t,
        l,
        { then: function() {
        }, status: "rejected", reason: w },
        ll()
      );
    } finally {
      z.p = n, p.T = i;
    }
  }
  function U0() {
  }
  function Ki(t, l, a, e) {
    if (t.tag !== 5) throw Error(d(476));
    var u = $r(t).queue;
    Wr(
      t,
      u,
      l,
      Y,
      a === null ? U0 : function() {
        return Fr(t), a(e);
      }
    );
  }
  function $r(t) {
    var l = t.memoizedState;
    if (l !== null) return l;
    l = {
      memoizedState: Y,
      baseState: Y,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Rl,
        lastRenderedState: Y
      },
      next: null
    };
    var a = {};
    return l.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Rl,
        lastRenderedState: a
      },
      next: null
    }, t.memoizedState = l, t = t.alternate, t !== null && (t.memoizedState = l), l;
  }
  function Fr(t) {
    var l = $r(t).next.queue;
    Ke(t, l, {}, ll());
  }
  function Ji() {
    return Ht(su);
  }
  function Ir() {
    return bt().memoizedState;
  }
  function Pr() {
    return bt().memoizedState;
  }
  function N0(t) {
    for (var l = t.return; l !== null; ) {
      switch (l.tag) {
        case 24:
        case 3:
          var a = ll();
          t = Kl(a);
          var e = Jl(l, t, a);
          e !== null && (al(e, l, a), Ce(e, l, a)), l = { cache: Ti() }, t.payload = l;
          return;
      }
      l = l.return;
    }
  }
  function R0(t, l, a) {
    var e = ll();
    a = {
      lane: e,
      revertLane: 0,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Iu(t) ? lo(l, a) : (a = hi(t, l, a, e), a !== null && (al(a, t, e), ao(a, l, e)));
  }
  function to(t, l, a) {
    var e = ll();
    Ke(t, l, a, e);
  }
  function Ke(t, l, a, e) {
    var u = {
      lane: e,
      revertLane: 0,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Iu(t)) lo(l, u);
    else {
      var n = t.alternate;
      if (t.lanes === 0 && (n === null || n.lanes === 0) && (n = l.lastRenderedReducer, n !== null))
        try {
          var i = l.lastRenderedState, c = n(i, a);
          if (u.hasEagerState = !0, u.eagerState = c, $t(c, i))
            return qu(t, l, u, 0), rt === null && Hu(), !1;
        } catch {
        } finally {
        }
      if (a = hi(t, l, u, e), a !== null)
        return al(a, t, e), ao(a, l, e), !0;
    }
    return !1;
  }
  function Wi(t, l, a, e) {
    if (e = {
      lane: 2,
      revertLane: Mc(),
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Iu(t)) {
      if (l) throw Error(d(479));
    } else
      l = hi(
        t,
        a,
        e,
        2
      ), l !== null && al(l, t, 2);
  }
  function Iu(t) {
    var l = t.alternate;
    return t === Z || l !== null && l === Z;
  }
  function lo(t, l) {
    le = ku = !0;
    var a = t.pending;
    a === null ? l.next = l : (l.next = a.next, a.next = l), t.pending = l;
  }
  function ao(t, l, a) {
    if ((a & 4194048) !== 0) {
      var e = l.lanes;
      e &= t.pendingLanes, a |= e, l.lanes = a, of(t, a);
    }
  }
  var Pu = {
    readContext: Ht,
    use: Ju,
    useCallback: gt,
    useContext: gt,
    useEffect: gt,
    useImperativeHandle: gt,
    useLayoutEffect: gt,
    useInsertionEffect: gt,
    useMemo: gt,
    useReducer: gt,
    useRef: gt,
    useState: gt,
    useDebugValue: gt,
    useDeferredValue: gt,
    useTransition: gt,
    useSyncExternalStore: gt,
    useId: gt,
    useHostTransitionStatus: gt,
    useFormState: gt,
    useActionState: gt,
    useOptimistic: gt,
    useMemoCache: gt,
    useCacheRefresh: gt
  }, eo = {
    readContext: Ht,
    use: Ju,
    useCallback: function(t, l) {
      return Ct().memoizedState = [
        t,
        l === void 0 ? null : l
      ], t;
    },
    useContext: Ht,
    useEffect: Xr,
    useImperativeHandle: function(t, l, a) {
      a = a != null ? a.concat([t]) : null, Fu(
        4194308,
        4,
        Vr.bind(null, l, t),
        a
      );
    },
    useLayoutEffect: function(t, l) {
      return Fu(4194308, 4, t, l);
    },
    useInsertionEffect: function(t, l) {
      Fu(4, 2, t, l);
    },
    useMemo: function(t, l) {
      var a = Ct();
      l = l === void 0 ? null : l;
      var e = t();
      if (_a) {
        Ql(!0);
        try {
          t();
        } finally {
          Ql(!1);
        }
      }
      return a.memoizedState = [e, l], e;
    },
    useReducer: function(t, l, a) {
      var e = Ct();
      if (a !== void 0) {
        var u = a(l);
        if (_a) {
          Ql(!0);
          try {
            a(l);
          } finally {
            Ql(!1);
          }
        }
      } else u = l;
      return e.memoizedState = e.baseState = u, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: u
      }, e.queue = t, t = t.dispatch = R0.bind(
        null,
        Z,
        t
      ), [e.memoizedState, t];
    },
    useRef: function(t) {
      var l = Ct();
      return t = { current: t }, l.memoizedState = t;
    },
    useState: function(t) {
      t = Zi(t);
      var l = t.queue, a = to.bind(null, Z, l);
      return l.dispatch = a, [t.memoizedState, a];
    },
    useDebugValue: Li,
    useDeferredValue: function(t, l) {
      var a = Ct();
      return ki(a, t, l);
    },
    useTransition: function() {
      var t = Zi(!1);
      return t = Wr.bind(
        null,
        Z,
        t.queue,
        !0,
        !1
      ), Ct().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, l, a) {
      var e = Z, u = Ct();
      if (P) {
        if (a === void 0)
          throw Error(d(407));
        a = a();
      } else {
        if (a = l(), rt === null)
          throw Error(d(349));
        (J & 124) !== 0 || Tr(e, l, a);
      }
      u.memoizedState = a;
      var n = { value: a, getSnapshot: l };
      return u.queue = n, Xr(zr.bind(null, e, n, t), [
        t
      ]), e.flags |= 2048, ee(
        9,
        $u(),
        Ar.bind(
          null,
          e,
          n,
          a,
          l
        ),
        null
      ), a;
    },
    useId: function() {
      var t = Ct(), l = rt.identifierPrefix;
      if (P) {
        var a = Dl, e = Ol;
        a = (e & ~(1 << 32 - Wt(e) - 1)).toString(32) + a, l = "«" + l + "R" + a, a = Ku++, 0 < a && (l += "H" + a.toString(32)), l += "»";
      } else
        a = M0++, l = "«" + l + "r" + a.toString(32) + "»";
      return t.memoizedState = l;
    },
    useHostTransitionStatus: Ji,
    useFormState: qr,
    useActionState: qr,
    useOptimistic: function(t) {
      var l = Ct();
      l.memoizedState = l.baseState = t;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return l.queue = a, l = Wi.bind(
        null,
        Z,
        !0,
        a
      ), a.dispatch = l, [t, l];
    },
    useMemoCache: Xi,
    useCacheRefresh: function() {
      return Ct().memoizedState = N0.bind(
        null,
        Z
      );
    }
  }, uo = {
    readContext: Ht,
    use: Ju,
    useCallback: kr,
    useContext: Ht,
    useEffect: Cr,
    useImperativeHandle: Lr,
    useInsertionEffect: Qr,
    useLayoutEffect: Zr,
    useMemo: Kr,
    useReducer: Wu,
    useRef: Gr,
    useState: function() {
      return Wu(Rl);
    },
    useDebugValue: Li,
    useDeferredValue: function(t, l) {
      var a = bt();
      return Jr(
        a,
        ut.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = Wu(Rl)[0], l = bt().memoizedState;
      return [
        typeof t == "boolean" ? t : Le(t),
        l
      ];
    },
    useSyncExternalStore: Er,
    useId: Ir,
    useHostTransitionStatus: Ji,
    useFormState: jr,
    useActionState: jr,
    useOptimistic: function(t, l) {
      var a = bt();
      return Or(a, ut, t, l);
    },
    useMemoCache: Xi,
    useCacheRefresh: Pr
  }, H0 = {
    readContext: Ht,
    use: Ju,
    useCallback: kr,
    useContext: Ht,
    useEffect: Cr,
    useImperativeHandle: Lr,
    useInsertionEffect: Qr,
    useLayoutEffect: Zr,
    useMemo: Kr,
    useReducer: Qi,
    useRef: Gr,
    useState: function() {
      return Qi(Rl);
    },
    useDebugValue: Li,
    useDeferredValue: function(t, l) {
      var a = bt();
      return ut === null ? ki(a, t, l) : Jr(
        a,
        ut.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = Qi(Rl)[0], l = bt().memoizedState;
      return [
        typeof t == "boolean" ? t : Le(t),
        l
      ];
    },
    useSyncExternalStore: Er,
    useId: Ir,
    useHostTransitionStatus: Ji,
    useFormState: Br,
    useActionState: Br,
    useOptimistic: function(t, l) {
      var a = bt();
      return ut !== null ? Or(a, ut, t, l) : (a.baseState = t, [t, a.queue.dispatch]);
    },
    useMemoCache: Xi,
    useCacheRefresh: Pr
  }, ue = null, Je = 0;
  function tn(t) {
    var l = Je;
    return Je += 1, ue === null && (ue = []), gr(ue, t, l);
  }
  function We(t, l) {
    l = l.props.ref, t.ref = l !== void 0 ? l : null;
  }
  function ln(t, l) {
    throw l.$$typeof === K ? Error(d(525)) : (t = Object.prototype.toString.call(l), Error(
      d(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(l).join(", ") + "}" : t
      )
    ));
  }
  function no(t) {
    var l = t._init;
    return l(t._payload);
  }
  function io(t) {
    function l(s, o) {
      if (t) {
        var v = s.deletions;
        v === null ? (s.deletions = [o], s.flags |= 16) : v.push(o);
      }
    }
    function a(s, o) {
      if (!t) return null;
      for (; o !== null; )
        l(s, o), o = o.sibling;
      return null;
    }
    function e(s) {
      for (var o = /* @__PURE__ */ new Map(); s !== null; )
        s.key !== null ? o.set(s.key, s) : o.set(s.index, s), s = s.sibling;
      return o;
    }
    function u(s, o) {
      return s = _l(s, o), s.index = 0, s.sibling = null, s;
    }
    function n(s, o, v) {
      return s.index = v, t ? (v = s.alternate, v !== null ? (v = v.index, v < o ? (s.flags |= 67108866, o) : v) : (s.flags |= 67108866, o)) : (s.flags |= 1048576, o);
    }
    function i(s) {
      return t && s.alternate === null && (s.flags |= 67108866), s;
    }
    function c(s, o, v, S) {
      return o === null || o.tag !== 6 ? (o = mi(v, s.mode, S), o.return = s, o) : (o = u(o, v), o.return = s, o);
    }
    function f(s, o, v, S) {
      var O = v.type;
      return O === jt ? b(
        s,
        o,
        v.props.children,
        S,
        v.key
      ) : o !== null && (o.elementType === O || typeof O == "object" && O !== null && O.$$typeof === kt && no(O) === o.type) ? (o = u(o, v.props), We(o, v), o.return = s, o) : (o = Yu(
        v.type,
        v.key,
        v.props,
        null,
        s.mode,
        S
      ), We(o, v), o.return = s, o);
    }
    function h(s, o, v, S) {
      return o === null || o.tag !== 4 || o.stateNode.containerInfo !== v.containerInfo || o.stateNode.implementation !== v.implementation ? (o = yi(v, s.mode, S), o.return = s, o) : (o = u(o, v.children || []), o.return = s, o);
    }
    function b(s, o, v, S, O) {
      return o === null || o.tag !== 7 ? (o = Sa(
        v,
        s.mode,
        S,
        O
      ), o.return = s, o) : (o = u(o, v), o.return = s, o);
    }
    function w(s, o, v) {
      if (typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint")
        return o = mi(
          "" + o,
          s.mode,
          v
        ), o.return = s, o;
      if (typeof o == "object" && o !== null) {
        switch (o.$$typeof) {
          case W:
            return v = Yu(
              o.type,
              o.key,
              o.props,
              null,
              s.mode,
              v
            ), We(v, o), v.return = s, v;
          case pt:
            return o = yi(
              o,
              s.mode,
              v
            ), o.return = s, o;
          case kt:
            var S = o._init;
            return o = S(o._payload), w(s, o, v);
        }
        if (Nt(o) || Ut(o))
          return o = Sa(
            o,
            s.mode,
            v,
            null
          ), o.return = s, o;
        if (typeof o.then == "function")
          return w(s, tn(o), v);
        if (o.$$typeof === Dt)
          return w(
            s,
            Cu(s, o),
            v
          );
        ln(s, o);
      }
      return null;
    }
    function g(s, o, v, S) {
      var O = o !== null ? o.key : null;
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return O !== null ? null : c(s, o, "" + v, S);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case W:
            return v.key === O ? f(s, o, v, S) : null;
          case pt:
            return v.key === O ? h(s, o, v, S) : null;
          case kt:
            return O = v._init, v = O(v._payload), g(s, o, v, S);
        }
        if (Nt(v) || Ut(v))
          return O !== null ? null : b(s, o, v, S, null);
        if (typeof v.then == "function")
          return g(
            s,
            o,
            tn(v),
            S
          );
        if (v.$$typeof === Dt)
          return g(
            s,
            o,
            Cu(s, v),
            S
          );
        ln(s, v);
      }
      return null;
    }
    function m(s, o, v, S, O) {
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return s = s.get(v) || null, c(o, s, "" + S, O);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case W:
            return s = s.get(
              S.key === null ? v : S.key
            ) || null, f(o, s, S, O);
          case pt:
            return s = s.get(
              S.key === null ? v : S.key
            ) || null, h(o, s, S, O);
          case kt:
            var V = S._init;
            return S = V(S._payload), m(
              s,
              o,
              v,
              S,
              O
            );
        }
        if (Nt(S) || Ut(S))
          return s = s.get(v) || null, b(o, s, S, O, null);
        if (typeof S.then == "function")
          return m(
            s,
            o,
            v,
            tn(S),
            O
          );
        if (S.$$typeof === Dt)
          return m(
            s,
            o,
            v,
            Cu(o, S),
            O
          );
        ln(o, S);
      }
      return null;
    }
    function B(s, o, v, S) {
      for (var O = null, V = null, N = o, j = o = 0, At = null; N !== null && j < v.length; j++) {
        N.index > j ? (At = N, N = null) : At = N.sibling;
        var I = g(
          s,
          N,
          v[j],
          S
        );
        if (I === null) {
          N === null && (N = At);
          break;
        }
        t && N && I.alternate === null && l(s, N), o = n(I, o, j), V === null ? O = I : V.sibling = I, V = I, N = At;
      }
      if (j === v.length)
        return a(s, N), P && xa(s, j), O;
      if (N === null) {
        for (; j < v.length; j++)
          N = w(s, v[j], S), N !== null && (o = n(
            N,
            o,
            j
          ), V === null ? O = N : V.sibling = N, V = N);
        return P && xa(s, j), O;
      }
      for (N = e(N); j < v.length; j++)
        At = m(
          N,
          s,
          j,
          v[j],
          S
        ), At !== null && (t && At.alternate !== null && N.delete(
          At.key === null ? j : At.key
        ), o = n(
          At,
          o,
          j
        ), V === null ? O = At : V.sibling = At, V = At);
      return t && N.forEach(function(sa) {
        return l(s, sa);
      }), P && xa(s, j), O;
    }
    function q(s, o, v, S) {
      if (v == null) throw Error(d(151));
      for (var O = null, V = null, N = o, j = o = 0, At = null, I = v.next(); N !== null && !I.done; j++, I = v.next()) {
        N.index > j ? (At = N, N = null) : At = N.sibling;
        var sa = g(s, N, I.value, S);
        if (sa === null) {
          N === null && (N = At);
          break;
        }
        t && N && sa.alternate === null && l(s, N), o = n(sa, o, j), V === null ? O = sa : V.sibling = sa, V = sa, N = At;
      }
      if (I.done)
        return a(s, N), P && xa(s, j), O;
      if (N === null) {
        for (; !I.done; j++, I = v.next())
          I = w(s, I.value, S), I !== null && (o = n(I, o, j), V === null ? O = I : V.sibling = I, V = I);
        return P && xa(s, j), O;
      }
      for (N = e(N); !I.done; j++, I = v.next())
        I = m(N, s, j, I.value, S), I !== null && (t && I.alternate !== null && N.delete(I.key === null ? j : I.key), o = n(I, o, j), V === null ? O = I : V.sibling = I, V = I);
      return t && N.forEach(function(qv) {
        return l(s, qv);
      }), P && xa(s, j), O;
    }
    function it(s, o, v, S) {
      if (typeof v == "object" && v !== null && v.type === jt && v.key === null && (v = v.props.children), typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case W:
            t: {
              for (var O = v.key; o !== null; ) {
                if (o.key === O) {
                  if (O = v.type, O === jt) {
                    if (o.tag === 7) {
                      a(
                        s,
                        o.sibling
                      ), S = u(
                        o,
                        v.props.children
                      ), S.return = s, s = S;
                      break t;
                    }
                  } else if (o.elementType === O || typeof O == "object" && O !== null && O.$$typeof === kt && no(O) === o.type) {
                    a(
                      s,
                      o.sibling
                    ), S = u(o, v.props), We(S, v), S.return = s, s = S;
                    break t;
                  }
                  a(s, o);
                  break;
                } else l(s, o);
                o = o.sibling;
              }
              v.type === jt ? (S = Sa(
                v.props.children,
                s.mode,
                S,
                v.key
              ), S.return = s, s = S) : (S = Yu(
                v.type,
                v.key,
                v.props,
                null,
                s.mode,
                S
              ), We(S, v), S.return = s, s = S);
            }
            return i(s);
          case pt:
            t: {
              for (O = v.key; o !== null; ) {
                if (o.key === O)
                  if (o.tag === 4 && o.stateNode.containerInfo === v.containerInfo && o.stateNode.implementation === v.implementation) {
                    a(
                      s,
                      o.sibling
                    ), S = u(o, v.children || []), S.return = s, s = S;
                    break t;
                  } else {
                    a(s, o);
                    break;
                  }
                else l(s, o);
                o = o.sibling;
              }
              S = yi(v, s.mode, S), S.return = s, s = S;
            }
            return i(s);
          case kt:
            return O = v._init, v = O(v._payload), it(
              s,
              o,
              v,
              S
            );
        }
        if (Nt(v))
          return B(
            s,
            o,
            v,
            S
          );
        if (Ut(v)) {
          if (O = Ut(v), typeof O != "function") throw Error(d(150));
          return v = O.call(v), q(
            s,
            o,
            v,
            S
          );
        }
        if (typeof v.then == "function")
          return it(
            s,
            o,
            tn(v),
            S
          );
        if (v.$$typeof === Dt)
          return it(
            s,
            o,
            Cu(s, v),
            S
          );
        ln(s, v);
      }
      return typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint" ? (v = "" + v, o !== null && o.tag === 6 ? (a(s, o.sibling), S = u(o, v), S.return = s, s = S) : (a(s, o), S = mi(v, s.mode, S), S.return = s, s = S), i(s)) : a(s, o);
    }
    return function(s, o, v, S) {
      try {
        Je = 0;
        var O = it(
          s,
          o,
          v,
          S
        );
        return ue = null, O;
      } catch (N) {
        if (N === Ge || N === Zu) throw N;
        var V = Ft(29, N, null, s.mode);
        return V.lanes = S, V.return = s, V;
      } finally {
      }
    };
  }
  var ne = io(!0), co = io(!1), rl = E(null), Sl = null;
  function $l(t) {
    var l = t.alternate;
    A(wt, wt.current & 1), A(rl, t), Sl === null && (l === null || te.current !== null || l.memoizedState !== null) && (Sl = t);
  }
  function fo(t) {
    if (t.tag === 22) {
      if (A(wt, wt.current), A(rl, t), Sl === null) {
        var l = t.alternate;
        l !== null && l.memoizedState !== null && (Sl = t);
      }
    } else Fl();
  }
  function Fl() {
    A(wt, wt.current), A(rl, rl.current);
  }
  function Hl(t) {
    M(rl), Sl === t && (Sl = null), M(wt);
  }
  var wt = E(0);
  function an(t) {
    for (var l = t; l !== null; ) {
      if (l.tag === 13) {
        var a = l.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || a.data === "$?" || Gc(a)))
          return l;
      } else if (l.tag === 19 && l.memoizedProps.revealOrder !== void 0) {
        if ((l.flags & 128) !== 0) return l;
      } else if (l.child !== null) {
        l.child.return = l, l = l.child;
        continue;
      }
      if (l === t) break;
      for (; l.sibling === null; ) {
        if (l.return === null || l.return === t) return null;
        l = l.return;
      }
      l.sibling.return = l.return, l = l.sibling;
    }
    return null;
  }
  function $i(t, l, a, e) {
    l = t.memoizedState, a = a(e, l), a = a == null ? l : _({}, l, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a);
  }
  var Fi = {
    enqueueSetState: function(t, l, a) {
      t = t._reactInternals;
      var e = ll(), u = Kl(e);
      u.payload = l, a != null && (u.callback = a), l = Jl(t, u, e), l !== null && (al(l, t, e), Ce(l, t, e));
    },
    enqueueReplaceState: function(t, l, a) {
      t = t._reactInternals;
      var e = ll(), u = Kl(e);
      u.tag = 1, u.payload = l, a != null && (u.callback = a), l = Jl(t, u, e), l !== null && (al(l, t, e), Ce(l, t, e));
    },
    enqueueForceUpdate: function(t, l) {
      t = t._reactInternals;
      var a = ll(), e = Kl(a);
      e.tag = 2, l != null && (e.callback = l), l = Jl(t, e, a), l !== null && (al(l, t, a), Ce(l, t, a));
    }
  };
  function ro(t, l, a, e, u, n, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(e, n, i) : l.prototype && l.prototype.isPureReactComponent ? !Ue(a, e) || !Ue(u, n) : !0;
  }
  function oo(t, l, a, e) {
    t = l.state, typeof l.componentWillReceiveProps == "function" && l.componentWillReceiveProps(a, e), typeof l.UNSAFE_componentWillReceiveProps == "function" && l.UNSAFE_componentWillReceiveProps(a, e), l.state !== t && Fi.enqueueReplaceState(l, l.state, null);
  }
  function Oa(t, l) {
    var a = l;
    if ("ref" in l) {
      a = {};
      for (var e in l)
        e !== "ref" && (a[e] = l[e]);
    }
    if (t = t.defaultProps) {
      a === l && (a = _({}, a));
      for (var u in t)
        a[u] === void 0 && (a[u] = t[u]);
    }
    return a;
  }
  var en = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var l = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(l)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  };
  function so(t) {
    en(t);
  }
  function vo(t) {
    console.error(t);
  }
  function ho(t) {
    en(t);
  }
  function un(t, l) {
    try {
      var a = t.onUncaughtError;
      a(l.value, { componentStack: l.stack });
    } catch (e) {
      setTimeout(function() {
        throw e;
      });
    }
  }
  function go(t, l, a) {
    try {
      var e = t.onCaughtError;
      e(a.value, {
        componentStack: a.stack,
        errorBoundary: l.tag === 1 ? l.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function Ii(t, l, a) {
    return a = Kl(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      un(t, l);
    }, a;
  }
  function mo(t) {
    return t = Kl(t), t.tag = 3, t;
  }
  function yo(t, l, a, e) {
    var u = a.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = e.value;
      t.payload = function() {
        return u(n);
      }, t.callback = function() {
        go(l, a, e);
      };
    }
    var i = a.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      go(l, a, e), typeof u != "function" && (ea === null ? ea = /* @__PURE__ */ new Set([this]) : ea.add(this));
      var c = e.stack;
      this.componentDidCatch(e.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function q0(t, l, a, e, u) {
    if (a.flags |= 32768, e !== null && typeof e == "object" && typeof e.then == "function") {
      if (l = a.alternate, l !== null && je(
        l,
        a,
        u,
        !0
      ), a = rl.current, a !== null) {
        switch (a.tag) {
          case 13:
            return Sl === null ? xc() : a.alternate === null && ht === 0 && (ht = 3), a.flags &= -257, a.flags |= 65536, a.lanes = u, e === Mi ? a.flags |= 16384 : (l = a.updateQueue, l === null ? a.updateQueue = /* @__PURE__ */ new Set([e]) : l.add(e), Tc(t, e, u)), !1;
          case 22:
            return a.flags |= 65536, e === Mi ? a.flags |= 16384 : (l = a.updateQueue, l === null ? (l = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([e])
            }, a.updateQueue = l) : (a = l.retryQueue, a === null ? l.retryQueue = /* @__PURE__ */ new Set([e]) : a.add(e)), Tc(t, e, u)), !1;
        }
        throw Error(d(435, a.tag));
      }
      return Tc(t, e, u), xc(), !1;
    }
    if (P)
      return l = rl.current, l !== null ? ((l.flags & 65536) === 0 && (l.flags |= 256), l.flags |= 65536, l.lanes = u, e !== Si && (t = Error(d(422), { cause: e }), qe(nl(t, a)))) : (e !== Si && (l = Error(d(423), {
        cause: e
      }), qe(
        nl(l, a)
      )), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, e = nl(e, a), u = Ii(
        t.stateNode,
        e,
        u
      ), Di(t, u), ht !== 4 && (ht = 2)), !1;
    var n = Error(d(520), { cause: e });
    if (n = nl(n, a), au === null ? au = [n] : au.push(n), ht !== 4 && (ht = 2), l === null) return !0;
    e = nl(e, a), a = l;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, t = u & -u, a.lanes |= t, t = Ii(a.stateNode, e, t), Di(a, t), !1;
        case 1:
          if (l = a.type, n = a.stateNode, (a.flags & 128) === 0 && (typeof l.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (ea === null || !ea.has(n))))
            return a.flags |= 65536, u &= -u, a.lanes |= u, u = mo(u), yo(
              u,
              t,
              a,
              e
            ), Di(a, u), !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var bo = Error(d(461)), Et = !1;
  function zt(t, l, a, e) {
    l.child = t === null ? co(l, null, a, e) : ne(
      l,
      t.child,
      a,
      e
    );
  }
  function po(t, l, a, e, u) {
    a = a.render;
    var n = l.ref;
    if ("ref" in e) {
      var i = {};
      for (var c in e)
        c !== "ref" && (i[c] = e[c]);
    } else i = e;
    return za(l), e = qi(
      t,
      l,
      a,
      i,
      n,
      u
    ), c = ji(), t !== null && !Et ? (Yi(t, l, u), ql(t, l, u)) : (P && c && bi(l), l.flags |= 1, zt(t, l, e, u), l.child);
  }
  function So(t, l, a, e, u) {
    if (t === null) {
      var n = a.type;
      return typeof n == "function" && !gi(n) && n.defaultProps === void 0 && a.compare === null ? (l.tag = 15, l.type = n, wo(
        t,
        l,
        n,
        e,
        u
      )) : (t = Yu(
        a.type,
        null,
        e,
        l,
        l.mode,
        u
      ), t.ref = l.ref, t.return = l, l.child = t);
    }
    if (n = t.child, !ic(t, u)) {
      var i = n.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Ue, a(i, e) && t.ref === l.ref)
        return ql(t, l, u);
    }
    return l.flags |= 1, t = _l(n, e), t.ref = l.ref, t.return = l, l.child = t;
  }
  function wo(t, l, a, e, u) {
    if (t !== null) {
      var n = t.memoizedProps;
      if (Ue(n, e) && t.ref === l.ref)
        if (Et = !1, l.pendingProps = e = n, ic(t, u))
          (t.flags & 131072) !== 0 && (Et = !0);
        else
          return l.lanes = t.lanes, ql(t, l, u);
    }
    return Pi(
      t,
      l,
      a,
      e,
      u
    );
  }
  function xo(t, l, a) {
    var e = l.pendingProps, u = e.children, n = t !== null ? t.memoizedState : null;
    if (e.mode === "hidden") {
      if ((l.flags & 128) !== 0) {
        if (e = n !== null ? n.baseLanes | a : a, t !== null) {
          for (u = l.child = t.child, n = 0; u !== null; )
            n = n | u.lanes | u.childLanes, u = u.sibling;
          l.childLanes = n & ~e;
        } else l.childLanes = 0, l.child = null;
        return Eo(
          t,
          l,
          e,
          a
        );
      }
      if ((a & 536870912) !== 0)
        l.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Qu(
          l,
          n !== null ? n.cachePool : null
        ), n !== null ? Sr(l, n) : Ni(), fo(l);
      else
        return l.lanes = l.childLanes = 536870912, Eo(
          t,
          l,
          n !== null ? n.baseLanes | a : a,
          a
        );
    } else
      n !== null ? (Qu(l, n.cachePool), Sr(l, n), Fl(), l.memoizedState = null) : (t !== null && Qu(l, null), Ni(), Fl());
    return zt(t, l, u, a), l.child;
  }
  function Eo(t, l, a, e) {
    var u = zi();
    return u = u === null ? null : { parent: St._currentValue, pool: u }, l.memoizedState = {
      baseLanes: a,
      cachePool: u
    }, t !== null && Qu(l, null), Ni(), fo(l), t !== null && je(t, l, e, !0), null;
  }
  function nn(t, l) {
    var a = l.ref;
    if (a === null)
      t !== null && t.ref !== null && (l.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(d(284));
      (t === null || t.ref !== a) && (l.flags |= 4194816);
    }
  }
  function Pi(t, l, a, e, u) {
    return za(l), a = qi(
      t,
      l,
      a,
      e,
      void 0,
      u
    ), e = ji(), t !== null && !Et ? (Yi(t, l, u), ql(t, l, u)) : (P && e && bi(l), l.flags |= 1, zt(t, l, a, u), l.child);
  }
  function To(t, l, a, e, u, n) {
    return za(l), l.updateQueue = null, a = xr(
      l,
      e,
      a,
      u
    ), wr(t), e = ji(), t !== null && !Et ? (Yi(t, l, n), ql(t, l, n)) : (P && e && bi(l), l.flags |= 1, zt(t, l, a, n), l.child);
  }
  function Ao(t, l, a, e, u) {
    if (za(l), l.stateNode === null) {
      var n = Wa, i = a.contextType;
      typeof i == "object" && i !== null && (n = Ht(i)), n = new a(e, n), l.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = Fi, l.stateNode = n, n._reactInternals = l, n = l.stateNode, n.props = e, n.state = l.memoizedState, n.refs = {}, _i(l), i = a.contextType, n.context = typeof i == "object" && i !== null ? Ht(i) : Wa, n.state = l.memoizedState, i = a.getDerivedStateFromProps, typeof i == "function" && ($i(
        l,
        a,
        i,
        e
      ), n.state = l.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && Fi.enqueueReplaceState(n, n.state, null), Ze(l, e, n, u), Qe(), n.state = l.memoizedState), typeof n.componentDidMount == "function" && (l.flags |= 4194308), e = !0;
    } else if (t === null) {
      n = l.stateNode;
      var c = l.memoizedProps, f = Oa(a, c);
      n.props = f;
      var h = n.context, b = a.contextType;
      i = Wa, typeof b == "object" && b !== null && (i = Ht(b));
      var w = a.getDerivedStateFromProps;
      b = typeof w == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = l.pendingProps !== c, b || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || h !== i) && oo(
        l,
        n,
        e,
        i
      ), kl = !1;
      var g = l.memoizedState;
      n.state = g, Ze(l, e, n, u), Qe(), h = l.memoizedState, c || g !== h || kl ? (typeof w == "function" && ($i(
        l,
        a,
        w,
        e
      ), h = l.memoizedState), (f = kl || ro(
        l,
        a,
        f,
        e,
        g,
        h,
        i
      )) ? (b || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (l.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (l.flags |= 4194308), l.memoizedProps = e, l.memoizedState = h), n.props = e, n.state = h, n.context = i, e = f) : (typeof n.componentDidMount == "function" && (l.flags |= 4194308), e = !1);
    } else {
      n = l.stateNode, Oi(t, l), i = l.memoizedProps, b = Oa(a, i), n.props = b, w = l.pendingProps, g = n.context, h = a.contextType, f = Wa, typeof h == "object" && h !== null && (f = Ht(h)), c = a.getDerivedStateFromProps, (h = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== w || g !== f) && oo(
        l,
        n,
        e,
        f
      ), kl = !1, g = l.memoizedState, n.state = g, Ze(l, e, n, u), Qe();
      var m = l.memoizedState;
      i !== w || g !== m || kl || t !== null && t.dependencies !== null && Xu(t.dependencies) ? (typeof c == "function" && ($i(
        l,
        a,
        c,
        e
      ), m = l.memoizedState), (b = kl || ro(
        l,
        a,
        b,
        e,
        g,
        m,
        f
      ) || t !== null && t.dependencies !== null && Xu(t.dependencies)) ? (h || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(e, m, f), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        e,
        m,
        f
      )), typeof n.componentDidUpdate == "function" && (l.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (l.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (l.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (l.flags |= 1024), l.memoizedProps = e, l.memoizedState = m), n.props = e, n.state = m, n.context = f, e = b) : (typeof n.componentDidUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (l.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && g === t.memoizedState || (l.flags |= 1024), e = !1);
    }
    return n = e, nn(t, l), e = (l.flags & 128) !== 0, n || e ? (n = l.stateNode, a = e && typeof a.getDerivedStateFromError != "function" ? null : n.render(), l.flags |= 1, t !== null && e ? (l.child = ne(
      l,
      t.child,
      null,
      u
    ), l.child = ne(
      l,
      null,
      a,
      u
    )) : zt(t, l, a, u), l.memoizedState = n.state, t = l.child) : t = ql(
      t,
      l,
      u
    ), t;
  }
  function zo(t, l, a, e) {
    return He(), l.flags |= 256, zt(t, l, a, e), l.child;
  }
  var tc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function lc(t) {
    return { baseLanes: t, cachePool: dr() };
  }
  function ac(t, l, a) {
    return t = t !== null ? t.childLanes & ~a : 0, l && (t |= ol), t;
  }
  function Mo(t, l, a) {
    var e = l.pendingProps, u = !1, n = (l.flags & 128) !== 0, i;
    if ((i = n) || (i = t !== null && t.memoizedState === null ? !1 : (wt.current & 2) !== 0), i && (u = !0, l.flags &= -129), i = (l.flags & 32) !== 0, l.flags &= -33, t === null) {
      if (P) {
        if (u ? $l(l) : Fl(), P) {
          var c = vt, f;
          if (f = c) {
            t: {
              for (f = c, c = pl; f.nodeType !== 8; ) {
                if (!c) {
                  c = null;
                  break t;
                }
                if (f = ml(
                  f.nextSibling
                ), f === null) {
                  c = null;
                  break t;
                }
              }
              c = f;
            }
            c !== null ? (l.memoizedState = {
              dehydrated: c,
              treeContext: wa !== null ? { id: Ol, overflow: Dl } : null,
              retryLane: 536870912,
              hydrationErrors: null
            }, f = Ft(
              18,
              null,
              null,
              0
            ), f.stateNode = c, f.return = l, l.child = f, Yt = l, vt = null, f = !0) : f = !1;
          }
          f || Ta(l);
        }
        if (c = l.memoizedState, c !== null && (c = c.dehydrated, c !== null))
          return Gc(c) ? l.lanes = 32 : l.lanes = 536870912, null;
        Hl(l);
      }
      return c = e.children, e = e.fallback, u ? (Fl(), u = l.mode, c = cn(
        { mode: "hidden", children: c },
        u
      ), e = Sa(
        e,
        u,
        a,
        null
      ), c.return = l, e.return = l, c.sibling = e, l.child = c, u = l.child, u.memoizedState = lc(a), u.childLanes = ac(
        t,
        i,
        a
      ), l.memoizedState = tc, e) : ($l(l), ec(l, c));
    }
    if (f = t.memoizedState, f !== null && (c = f.dehydrated, c !== null)) {
      if (n)
        l.flags & 256 ? ($l(l), l.flags &= -257, l = uc(
          t,
          l,
          a
        )) : l.memoizedState !== null ? (Fl(), l.child = t.child, l.flags |= 128, l = null) : (Fl(), u = e.fallback, c = l.mode, e = cn(
          { mode: "visible", children: e.children },
          c
        ), u = Sa(
          u,
          c,
          a,
          null
        ), u.flags |= 2, e.return = l, u.return = l, e.sibling = u, l.child = e, ne(
          l,
          t.child,
          null,
          a
        ), e = l.child, e.memoizedState = lc(a), e.childLanes = ac(
          t,
          i,
          a
        ), l.memoizedState = tc, l = u);
      else if ($l(l), Gc(c)) {
        if (i = c.nextSibling && c.nextSibling.dataset, i) var h = i.dgst;
        i = h, e = Error(d(419)), e.stack = "", e.digest = i, qe({ value: e, source: null, stack: null }), l = uc(
          t,
          l,
          a
        );
      } else if (Et || je(t, l, a, !1), i = (a & t.childLanes) !== 0, Et || i) {
        if (i = rt, i !== null && (e = a & -a, e = (e & 42) !== 0 ? 1 : Xn(e), e = (e & (i.suspendedLanes | a)) !== 0 ? 0 : e, e !== 0 && e !== f.retryLane))
          throw f.retryLane = e, Ja(t, e), al(i, t, e), bo;
        c.data === "$?" || xc(), l = uc(
          t,
          l,
          a
        );
      } else
        c.data === "$?" ? (l.flags |= 192, l.child = t.child, l = null) : (t = f.treeContext, vt = ml(
          c.nextSibling
        ), Yt = l, P = !0, Ea = null, pl = !1, t !== null && (cl[fl++] = Ol, cl[fl++] = Dl, cl[fl++] = wa, Ol = t.id, Dl = t.overflow, wa = l), l = ec(
          l,
          e.children
        ), l.flags |= 4096);
      return l;
    }
    return u ? (Fl(), u = e.fallback, c = l.mode, f = t.child, h = f.sibling, e = _l(f, {
      mode: "hidden",
      children: e.children
    }), e.subtreeFlags = f.subtreeFlags & 65011712, h !== null ? u = _l(h, u) : (u = Sa(
      u,
      c,
      a,
      null
    ), u.flags |= 2), u.return = l, e.return = l, e.sibling = u, l.child = e, e = u, u = l.child, c = t.child.memoizedState, c === null ? c = lc(a) : (f = c.cachePool, f !== null ? (h = St._currentValue, f = f.parent !== h ? { parent: h, pool: h } : f) : f = dr(), c = {
      baseLanes: c.baseLanes | a,
      cachePool: f
    }), u.memoizedState = c, u.childLanes = ac(
      t,
      i,
      a
    ), l.memoizedState = tc, e) : ($l(l), a = t.child, t = a.sibling, a = _l(a, {
      mode: "visible",
      children: e.children
    }), a.return = l, a.sibling = null, t !== null && (i = l.deletions, i === null ? (l.deletions = [t], l.flags |= 16) : i.push(t)), l.child = a, l.memoizedState = null, a);
  }
  function ec(t, l) {
    return l = cn(
      { mode: "visible", children: l },
      t.mode
    ), l.return = t, t.child = l;
  }
  function cn(t, l) {
    return t = Ft(22, t, null, l), t.lanes = 0, t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }, t;
  }
  function uc(t, l, a) {
    return ne(l, t.child, null, a), t = ec(
      l,
      l.pendingProps.children
    ), t.flags |= 2, l.memoizedState = null, t;
  }
  function _o(t, l, a) {
    t.lanes |= l;
    var e = t.alternate;
    e !== null && (e.lanes |= l), xi(t.return, l, a);
  }
  function nc(t, l, a, e, u) {
    var n = t.memoizedState;
    n === null ? t.memoizedState = {
      isBackwards: l,
      rendering: null,
      renderingStartTime: 0,
      last: e,
      tail: a,
      tailMode: u
    } : (n.isBackwards = l, n.rendering = null, n.renderingStartTime = 0, n.last = e, n.tail = a, n.tailMode = u);
  }
  function Oo(t, l, a) {
    var e = l.pendingProps, u = e.revealOrder, n = e.tail;
    if (zt(t, l, e.children, a), e = wt.current, (e & 2) !== 0)
      e = e & 1 | 2, l.flags |= 128;
    else {
      if (t !== null && (t.flags & 128) !== 0)
        t: for (t = l.child; t !== null; ) {
          if (t.tag === 13)
            t.memoizedState !== null && _o(t, a, l);
          else if (t.tag === 19)
            _o(t, a, l);
          else if (t.child !== null) {
            t.child.return = t, t = t.child;
            continue;
          }
          if (t === l) break t;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === l)
              break t;
            t = t.return;
          }
          t.sibling.return = t.return, t = t.sibling;
        }
      e &= 1;
    }
    switch (A(wt, e), u) {
      case "forwards":
        for (a = l.child, u = null; a !== null; )
          t = a.alternate, t !== null && an(t) === null && (u = a), a = a.sibling;
        a = u, a === null ? (u = l.child, l.child = null) : (u = a.sibling, a.sibling = null), nc(
          l,
          !1,
          u,
          a,
          n
        );
        break;
      case "backwards":
        for (a = null, u = l.child, l.child = null; u !== null; ) {
          if (t = u.alternate, t !== null && an(t) === null) {
            l.child = u;
            break;
          }
          t = u.sibling, u.sibling = a, a = u, u = t;
        }
        nc(
          l,
          !0,
          a,
          null,
          n
        );
        break;
      case "together":
        nc(l, !1, null, null, void 0);
        break;
      default:
        l.memoizedState = null;
    }
    return l.child;
  }
  function ql(t, l, a) {
    if (t !== null && (l.dependencies = t.dependencies), aa |= l.lanes, (a & l.childLanes) === 0)
      if (t !== null) {
        if (je(
          t,
          l,
          a,
          !1
        ), (a & l.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && l.child !== t.child)
      throw Error(d(153));
    if (l.child !== null) {
      for (t = l.child, a = _l(t, t.pendingProps), l.child = a, a.return = l; t.sibling !== null; )
        t = t.sibling, a = a.sibling = _l(t, t.pendingProps), a.return = l;
      a.sibling = null;
    }
    return l.child;
  }
  function ic(t, l) {
    return (t.lanes & l) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Xu(t)));
  }
  function j0(t, l, a) {
    switch (l.tag) {
      case 3:
        ot(l, l.stateNode.containerInfo), Ll(l, St, t.memoizedState.cache), He();
        break;
      case 27:
      case 5:
        qn(l);
        break;
      case 4:
        ot(l, l.stateNode.containerInfo);
        break;
      case 10:
        Ll(
          l,
          l.type,
          l.memoizedProps.value
        );
        break;
      case 13:
        var e = l.memoizedState;
        if (e !== null)
          return e.dehydrated !== null ? ($l(l), l.flags |= 128, null) : (a & l.child.childLanes) !== 0 ? Mo(t, l, a) : ($l(l), t = ql(
            t,
            l,
            a
          ), t !== null ? t.sibling : null);
        $l(l);
        break;
      case 19:
        var u = (t.flags & 128) !== 0;
        if (e = (a & l.childLanes) !== 0, e || (je(
          t,
          l,
          a,
          !1
        ), e = (a & l.childLanes) !== 0), u) {
          if (e)
            return Oo(
              t,
              l,
              a
            );
          l.flags |= 128;
        }
        if (u = l.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), A(wt, wt.current), e) break;
        return null;
      case 22:
      case 23:
        return l.lanes = 0, xo(t, l, a);
      case 24:
        Ll(l, St, t.memoizedState.cache);
    }
    return ql(t, l, a);
  }
  function Do(t, l, a) {
    if (t !== null)
      if (t.memoizedProps !== l.pendingProps)
        Et = !0;
      else {
        if (!ic(t, a) && (l.flags & 128) === 0)
          return Et = !1, j0(
            t,
            l,
            a
          );
        Et = (t.flags & 131072) !== 0;
      }
    else
      Et = !1, P && (l.flags & 1048576) !== 0 && nr(l, Gu, l.index);
    switch (l.lanes = 0, l.tag) {
      case 16:
        t: {
          t = l.pendingProps;
          var e = l.elementType, u = e._init;
          if (e = u(e._payload), l.type = e, typeof e == "function")
            gi(e) ? (t = Oa(e, t), l.tag = 1, l = Ao(
              null,
              l,
              e,
              t,
              a
            )) : (l.tag = 0, l = Pi(
              null,
              l,
              e,
              t,
              a
            ));
          else {
            if (e != null) {
              if (u = e.$$typeof, u === vl) {
                l.tag = 11, l = po(
                  null,
                  l,
                  e,
                  t,
                  a
                );
                break t;
              } else if (u === Lt) {
                l.tag = 14, l = So(
                  null,
                  l,
                  e,
                  t,
                  a
                );
                break t;
              }
            }
            throw l = ha(e) || e, Error(d(306, l, ""));
          }
        }
        return l;
      case 0:
        return Pi(
          t,
          l,
          l.type,
          l.pendingProps,
          a
        );
      case 1:
        return e = l.type, u = Oa(
          e,
          l.pendingProps
        ), Ao(
          t,
          l,
          e,
          u,
          a
        );
      case 3:
        t: {
          if (ot(
            l,
            l.stateNode.containerInfo
          ), t === null) throw Error(d(387));
          e = l.pendingProps;
          var n = l.memoizedState;
          u = n.element, Oi(t, l), Ze(l, e, null, a);
          var i = l.memoizedState;
          if (e = i.cache, Ll(l, St, e), e !== n.cache && Ei(
            l,
            [St],
            a,
            !0
          ), Qe(), e = i.element, n.isDehydrated)
            if (n = {
              element: e,
              isDehydrated: !1,
              cache: i.cache
            }, l.updateQueue.baseState = n, l.memoizedState = n, l.flags & 256) {
              l = zo(
                t,
                l,
                e,
                a
              );
              break t;
            } else if (e !== u) {
              u = nl(
                Error(d(424)),
                l
              ), qe(u), l = zo(
                t,
                l,
                e,
                a
              );
              break t;
            } else {
              switch (t = l.stateNode.containerInfo, t.nodeType) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (vt = ml(t.firstChild), Yt = l, P = !0, Ea = null, pl = !0, a = co(
                l,
                null,
                e,
                a
              ), l.child = a; a; )
                a.flags = a.flags & -3 | 4096, a = a.sibling;
            }
          else {
            if (He(), e === u) {
              l = ql(
                t,
                l,
                a
              );
              break t;
            }
            zt(
              t,
              l,
              e,
              a
            );
          }
          l = l.child;
        }
        return l;
      case 26:
        return nn(t, l), t === null ? (a = Hs(
          l.type,
          null,
          l.pendingProps,
          null
        )) ? l.memoizedState = a : P || (a = l.type, t = l.pendingProps, e = wn(
          G.current
        ).createElement(a), e[Rt] = l, e[Gt] = t, _t(e, a, t), xt(e), l.stateNode = e) : l.memoizedState = Hs(
          l.type,
          t.memoizedProps,
          l.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return qn(l), t === null && P && (e = l.stateNode = Us(
          l.type,
          l.pendingProps,
          G.current
        ), Yt = l, pl = !0, u = vt, ia(l.type) ? (Xc = u, vt = ml(
          e.firstChild
        )) : vt = u), zt(
          t,
          l,
          l.pendingProps.children,
          a
        ), nn(t, l), t === null && (l.flags |= 4194304), l.child;
      case 5:
        return t === null && P && ((u = e = vt) && (e = ov(
          e,
          l.type,
          l.pendingProps,
          pl
        ), e !== null ? (l.stateNode = e, Yt = l, vt = ml(
          e.firstChild
        ), pl = !1, u = !0) : u = !1), u || Ta(l)), qn(l), u = l.type, n = l.pendingProps, i = t !== null ? t.memoizedProps : null, e = n.children, jc(u, n) ? e = null : i !== null && jc(u, i) && (l.flags |= 32), l.memoizedState !== null && (u = qi(
          t,
          l,
          _0,
          null,
          null,
          a
        ), su._currentValue = u), nn(t, l), zt(t, l, e, a), l.child;
      case 6:
        return t === null && P && ((t = a = vt) && (a = sv(
          a,
          l.pendingProps,
          pl
        ), a !== null ? (l.stateNode = a, Yt = l, vt = null, t = !0) : t = !1), t || Ta(l)), null;
      case 13:
        return Mo(t, l, a);
      case 4:
        return ot(
          l,
          l.stateNode.containerInfo
        ), e = l.pendingProps, t === null ? l.child = ne(
          l,
          null,
          e,
          a
        ) : zt(
          t,
          l,
          e,
          a
        ), l.child;
      case 11:
        return po(
          t,
          l,
          l.type,
          l.pendingProps,
          a
        );
      case 7:
        return zt(
          t,
          l,
          l.pendingProps,
          a
        ), l.child;
      case 8:
        return zt(
          t,
          l,
          l.pendingProps.children,
          a
        ), l.child;
      case 12:
        return zt(
          t,
          l,
          l.pendingProps.children,
          a
        ), l.child;
      case 10:
        return e = l.pendingProps, Ll(l, l.type, e.value), zt(
          t,
          l,
          e.children,
          a
        ), l.child;
      case 9:
        return u = l.type._context, e = l.pendingProps.children, za(l), u = Ht(u), e = e(u), l.flags |= 1, zt(t, l, e, a), l.child;
      case 14:
        return So(
          t,
          l,
          l.type,
          l.pendingProps,
          a
        );
      case 15:
        return wo(
          t,
          l,
          l.type,
          l.pendingProps,
          a
        );
      case 19:
        return Oo(t, l, a);
      case 31:
        return e = l.pendingProps, a = l.mode, e = {
          mode: e.mode,
          children: e.children
        }, t === null ? (a = cn(
          e,
          a
        ), a.ref = l.ref, l.child = a, a.return = l, l = a) : (a = _l(t.child, e), a.ref = l.ref, l.child = a, a.return = l, l = a), l;
      case 22:
        return xo(t, l, a);
      case 24:
        return za(l), e = Ht(St), t === null ? (u = zi(), u === null && (u = rt, n = Ti(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= a), u = n), l.memoizedState = {
          parent: e,
          cache: u
        }, _i(l), Ll(l, St, u)) : ((t.lanes & a) !== 0 && (Oi(t, l), Ze(l, null, null, a), Qe()), u = t.memoizedState, n = l.memoizedState, u.parent !== e ? (u = { parent: e, cache: e }, l.memoizedState = u, l.lanes === 0 && (l.memoizedState = l.updateQueue.baseState = u), Ll(l, St, e)) : (e = n.cache, Ll(l, St, e), e !== u.cache && Ei(
          l,
          [St],
          a,
          !0
        ))), zt(
          t,
          l,
          l.pendingProps.children,
          a
        ), l.child;
      case 29:
        throw l.pendingProps;
    }
    throw Error(d(156, l.tag));
  }
  function jl(t) {
    t.flags |= 4;
  }
  function Uo(t, l) {
    if (l.type !== "stylesheet" || (l.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Gs(l)) {
      if (l = rl.current, l !== null && ((J & 4194048) === J ? Sl !== null : (J & 62914560) !== J && (J & 536870912) === 0 || l !== Sl))
        throw Xe = Mi, vr;
      t.flags |= 8192;
    }
  }
  function fn(t, l) {
    l !== null && (t.flags |= 4), t.flags & 16384 && (l = t.tag !== 22 ? ff() : 536870912, t.lanes |= l, re |= l);
  }
  function $e(t, l) {
    if (!P)
      switch (t.tailMode) {
        case "hidden":
          l = t.tail;
          for (var a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? t.tail = null : a.sibling = null;
          break;
        case "collapsed":
          a = t.tail;
          for (var e = null; a !== null; )
            a.alternate !== null && (e = a), a = a.sibling;
          e === null ? l || t.tail === null ? t.tail = null : t.tail.sibling = null : e.sibling = null;
      }
  }
  function dt(t) {
    var l = t.alternate !== null && t.alternate.child === t.child, a = 0, e = 0;
    if (l)
      for (var u = t.child; u !== null; )
        a |= u.lanes | u.childLanes, e |= u.subtreeFlags & 65011712, e |= u.flags & 65011712, u.return = t, u = u.sibling;
    else
      for (u = t.child; u !== null; )
        a |= u.lanes | u.childLanes, e |= u.subtreeFlags, e |= u.flags, u.return = t, u = u.sibling;
    return t.subtreeFlags |= e, t.childLanes = a, l;
  }
  function Y0(t, l, a) {
    var e = l.pendingProps;
    switch (pi(l), l.tag) {
      case 31:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return dt(l), null;
      case 1:
        return dt(l), null;
      case 3:
        return a = l.stateNode, e = null, t !== null && (e = t.memoizedState.cache), l.memoizedState.cache !== e && (l.flags |= 2048), Nl(St), Cl(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (t === null || t.child === null) && (Re(l) ? jl(l) : t === null || t.memoizedState.isDehydrated && (l.flags & 256) === 0 || (l.flags |= 1024, fr())), dt(l), null;
      case 26:
        return a = l.memoizedState, t === null ? (jl(l), a !== null ? (dt(l), Uo(l, a)) : (dt(l), l.flags &= -16777217)) : a ? a !== t.memoizedState ? (jl(l), dt(l), Uo(l, a)) : (dt(l), l.flags &= -16777217) : (t.memoizedProps !== e && jl(l), dt(l), l.flags &= -16777217), null;
      case 27:
        bu(l), a = G.current;
        var u = l.type;
        if (t !== null && l.stateNode != null)
          t.memoizedProps !== e && jl(l);
        else {
          if (!e) {
            if (l.stateNode === null)
              throw Error(d(166));
            return dt(l), null;
          }
          t = H.current, Re(l) ? ir(l) : (t = Us(u, e, a), l.stateNode = t, jl(l));
        }
        return dt(l), null;
      case 5:
        if (bu(l), a = l.type, t !== null && l.stateNode != null)
          t.memoizedProps !== e && jl(l);
        else {
          if (!e) {
            if (l.stateNode === null)
              throw Error(d(166));
            return dt(l), null;
          }
          if (t = H.current, Re(l))
            ir(l);
          else {
            switch (u = wn(
              G.current
            ), t) {
              case 1:
                t = u.createElementNS(
                  "http://www.w3.org/2000/svg",
                  a
                );
                break;
              case 2:
                t = u.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  a
                );
                break;
              default:
                switch (a) {
                  case "svg":
                    t = u.createElementNS(
                      "http://www.w3.org/2000/svg",
                      a
                    );
                    break;
                  case "math":
                    t = u.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a
                    );
                    break;
                  case "script":
                    t = u.createElement("div"), t.innerHTML = "<script><\/script>", t = t.removeChild(t.firstChild);
                    break;
                  case "select":
                    t = typeof e.is == "string" ? u.createElement("select", { is: e.is }) : u.createElement("select"), e.multiple ? t.multiple = !0 : e.size && (t.size = e.size);
                    break;
                  default:
                    t = typeof e.is == "string" ? u.createElement(a, { is: e.is }) : u.createElement(a);
                }
            }
            t[Rt] = l, t[Gt] = e;
            t: for (u = l.child; u !== null; ) {
              if (u.tag === 5 || u.tag === 6)
                t.appendChild(u.stateNode);
              else if (u.tag !== 4 && u.tag !== 27 && u.child !== null) {
                u.child.return = u, u = u.child;
                continue;
              }
              if (u === l) break t;
              for (; u.sibling === null; ) {
                if (u.return === null || u.return === l)
                  break t;
                u = u.return;
              }
              u.sibling.return = u.return, u = u.sibling;
            }
            l.stateNode = t;
            t: switch (_t(t, a, e), a) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                t = !!e.autoFocus;
                break t;
              case "img":
                t = !0;
                break t;
              default:
                t = !1;
            }
            t && jl(l);
          }
        }
        return dt(l), l.flags &= -16777217, null;
      case 6:
        if (t && l.stateNode != null)
          t.memoizedProps !== e && jl(l);
        else {
          if (typeof e != "string" && l.stateNode === null)
            throw Error(d(166));
          if (t = G.current, Re(l)) {
            if (t = l.stateNode, a = l.memoizedProps, e = null, u = Yt, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  e = u.memoizedProps;
              }
            t[Rt] = l, t = !!(t.nodeValue === a || e !== null && e.suppressHydrationWarning === !0 || Ts(t.nodeValue, a)), t || Ta(l);
          } else
            t = wn(t).createTextNode(
              e
            ), t[Rt] = l, l.stateNode = t;
        }
        return dt(l), null;
      case 13:
        if (e = l.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (u = Re(l), e !== null && e.dehydrated !== null) {
            if (t === null) {
              if (!u) throw Error(d(318));
              if (u = l.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(d(317));
              u[Rt] = l;
            } else
              He(), (l.flags & 128) === 0 && (l.memoizedState = null), l.flags |= 4;
            dt(l), u = !1;
          } else
            u = fr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return l.flags & 256 ? (Hl(l), l) : (Hl(l), null);
        }
        if (Hl(l), (l.flags & 128) !== 0)
          return l.lanes = a, l;
        if (a = e !== null, t = t !== null && t.memoizedState !== null, a) {
          e = l.child, u = null, e.alternate !== null && e.alternate.memoizedState !== null && e.alternate.memoizedState.cachePool !== null && (u = e.alternate.memoizedState.cachePool.pool);
          var n = null;
          e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== u && (e.flags |= 2048);
        }
        return a !== t && a && (l.child.flags |= 8192), fn(l, l.updateQueue), dt(l), null;
      case 4:
        return Cl(), t === null && Uc(l.stateNode.containerInfo), dt(l), null;
      case 10:
        return Nl(l.type), dt(l), null;
      case 19:
        if (M(wt), u = l.memoizedState, u === null) return dt(l), null;
        if (e = (l.flags & 128) !== 0, n = u.rendering, n === null)
          if (e) $e(u, !1);
          else {
            if (ht !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = l.child; t !== null; ) {
                if (n = an(t), n !== null) {
                  for (l.flags |= 128, $e(u, !1), t = n.updateQueue, l.updateQueue = t, fn(l, t), l.subtreeFlags = 0, t = a, a = l.child; a !== null; )
                    ur(a, t), a = a.sibling;
                  return A(
                    wt,
                    wt.current & 1 | 2
                  ), l.child;
                }
                t = t.sibling;
              }
            u.tail !== null && bl() > sn && (l.flags |= 128, e = !0, $e(u, !1), l.lanes = 4194304);
          }
        else {
          if (!e)
            if (t = an(n), t !== null) {
              if (l.flags |= 128, e = !0, t = t.updateQueue, l.updateQueue = t, fn(l, t), $e(u, !0), u.tail === null && u.tailMode === "hidden" && !n.alternate && !P)
                return dt(l), null;
            } else
              2 * bl() - u.renderingStartTime > sn && a !== 536870912 && (l.flags |= 128, e = !0, $e(u, !1), l.lanes = 4194304);
          u.isBackwards ? (n.sibling = l.child, l.child = n) : (t = u.last, t !== null ? t.sibling = n : l.child = n, u.last = n);
        }
        return u.tail !== null ? (l = u.tail, u.rendering = l, u.tail = l.sibling, u.renderingStartTime = bl(), l.sibling = null, t = wt.current, A(wt, e ? t & 1 | 2 : t & 1), l) : (dt(l), null);
      case 22:
      case 23:
        return Hl(l), Ri(), e = l.memoizedState !== null, t !== null ? t.memoizedState !== null !== e && (l.flags |= 8192) : e && (l.flags |= 8192), e ? (a & 536870912) !== 0 && (l.flags & 128) === 0 && (dt(l), l.subtreeFlags & 6 && (l.flags |= 8192)) : dt(l), a = l.updateQueue, a !== null && fn(l, a.retryQueue), a = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), e = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), e !== a && (l.flags |= 2048), t !== null && M(Ma), null;
      case 24:
        return a = null, t !== null && (a = t.memoizedState.cache), l.memoizedState.cache !== a && (l.flags |= 2048), Nl(St), dt(l), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(d(156, l.tag));
  }
  function B0(t, l) {
    switch (pi(l), l.tag) {
      case 1:
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 3:
        return Nl(St), Cl(), t = l.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (l.flags = t & -65537 | 128, l) : null;
      case 26:
      case 27:
      case 5:
        return bu(l), null;
      case 13:
        if (Hl(l), t = l.memoizedState, t !== null && t.dehydrated !== null) {
          if (l.alternate === null)
            throw Error(d(340));
          He();
        }
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 19:
        return M(wt), null;
      case 4:
        return Cl(), null;
      case 10:
        return Nl(l.type), null;
      case 22:
      case 23:
        return Hl(l), Ri(), t !== null && M(Ma), t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 24:
        return Nl(St), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function No(t, l) {
    switch (pi(l), l.tag) {
      case 3:
        Nl(St), Cl();
        break;
      case 26:
      case 27:
      case 5:
        bu(l);
        break;
      case 4:
        Cl();
        break;
      case 13:
        Hl(l);
        break;
      case 19:
        M(wt);
        break;
      case 10:
        Nl(l.type);
        break;
      case 22:
      case 23:
        Hl(l), Ri(), t !== null && M(Ma);
        break;
      case 24:
        Nl(St);
    }
  }
  function Fe(t, l) {
    try {
      var a = l.updateQueue, e = a !== null ? a.lastEffect : null;
      if (e !== null) {
        var u = e.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            e = void 0;
            var n = a.create, i = a.inst;
            e = n(), i.destroy = e;
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (c) {
      ft(l, l.return, c);
    }
  }
  function Il(t, l, a) {
    try {
      var e = l.updateQueue, u = e !== null ? e.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        e = n;
        do {
          if ((e.tag & t) === t) {
            var i = e.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, u = l;
              var f = a, h = c;
              try {
                h();
              } catch (b) {
                ft(
                  u,
                  f,
                  b
                );
              }
            }
          }
          e = e.next;
        } while (e !== n);
      }
    } catch (b) {
      ft(l, l.return, b);
    }
  }
  function Ro(t) {
    var l = t.updateQueue;
    if (l !== null) {
      var a = t.stateNode;
      try {
        pr(l, a);
      } catch (e) {
        ft(t, t.return, e);
      }
    }
  }
  function Ho(t, l, a) {
    a.props = Oa(
      t.type,
      t.memoizedProps
    ), a.state = t.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (e) {
      ft(t, l, e);
    }
  }
  function Ie(t, l) {
    try {
      var a = t.ref;
      if (a !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var e = t.stateNode;
            break;
          case 30:
            e = t.stateNode;
            break;
          default:
            e = t.stateNode;
        }
        typeof a == "function" ? t.refCleanup = a(e) : a.current = e;
      }
    } catch (u) {
      ft(t, l, u);
    }
  }
  function wl(t, l) {
    var a = t.ref, e = t.refCleanup;
    if (a !== null)
      if (typeof e == "function")
        try {
          e();
        } catch (u) {
          ft(t, l, u);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (u) {
          ft(t, l, u);
        }
      else a.current = null;
  }
  function qo(t) {
    var l = t.type, a = t.memoizedProps, e = t.stateNode;
    try {
      t: switch (l) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && e.focus();
          break t;
        case "img":
          a.src ? e.src = a.src : a.srcSet && (e.srcset = a.srcSet);
      }
    } catch (u) {
      ft(t, t.return, u);
    }
  }
  function cc(t, l, a) {
    try {
      var e = t.stateNode;
      nv(e, t.type, a, l), e[Gt] = l;
    } catch (u) {
      ft(t, t.return, u);
    }
  }
  function jo(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && ia(t.type) || t.tag === 4;
  }
  function fc(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || jo(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && ia(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function rc(t, l, a) {
    var e = t.tag;
    if (e === 5 || e === 6)
      t = t.stateNode, l ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(t, l) : (l = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, l.appendChild(t), a = a._reactRootContainer, a != null || l.onclick !== null || (l.onclick = Sn));
    else if (e !== 4 && (e === 27 && ia(t.type) && (a = t.stateNode, l = null), t = t.child, t !== null))
      for (rc(t, l, a), t = t.sibling; t !== null; )
        rc(t, l, a), t = t.sibling;
  }
  function rn(t, l, a) {
    var e = t.tag;
    if (e === 5 || e === 6)
      t = t.stateNode, l ? a.insertBefore(t, l) : a.appendChild(t);
    else if (e !== 4 && (e === 27 && ia(t.type) && (a = t.stateNode), t = t.child, t !== null))
      for (rn(t, l, a), t = t.sibling; t !== null; )
        rn(t, l, a), t = t.sibling;
  }
  function Yo(t) {
    var l = t.stateNode, a = t.memoizedProps;
    try {
      for (var e = t.type, u = l.attributes; u.length; )
        l.removeAttributeNode(u[0]);
      _t(l, e, a), l[Rt] = t, l[Gt] = a;
    } catch (n) {
      ft(t, t.return, n);
    }
  }
  var Yl = !1, mt = !1, oc = !1, Bo = typeof WeakSet == "function" ? WeakSet : Set, Tt = null;
  function G0(t, l) {
    if (t = t.containerInfo, Hc = Mn, t = Jf(t), fi(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var e = a.getSelection && a.getSelection();
          if (e && e.rangeCount !== 0) {
            a = e.anchorNode;
            var u = e.anchorOffset, n = e.focusNode;
            e = e.focusOffset;
            try {
              a.nodeType, n.nodeType;
            } catch {
              a = null;
              break t;
            }
            var i = 0, c = -1, f = -1, h = 0, b = 0, w = t, g = null;
            l: for (; ; ) {
              for (var m; w !== a || u !== 0 && w.nodeType !== 3 || (c = i + u), w !== n || e !== 0 && w.nodeType !== 3 || (f = i + e), w.nodeType === 3 && (i += w.nodeValue.length), (m = w.firstChild) !== null; )
                g = w, w = m;
              for (; ; ) {
                if (w === t) break l;
                if (g === a && ++h === u && (c = i), g === n && ++b === e && (f = i), (m = w.nextSibling) !== null) break;
                w = g, g = w.parentNode;
              }
              w = m;
            }
            a = c === -1 || f === -1 ? null : { start: c, end: f };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (qc = { focusedElem: t, selectionRange: a }, Mn = !1, Tt = l; Tt !== null; )
      if (l = Tt, t = l.child, (l.subtreeFlags & 1024) !== 0 && t !== null)
        t.return = l, Tt = t;
      else
        for (; Tt !== null; ) {
          switch (l = Tt, n = l.alternate, t = l.flags, l.tag) {
            case 0:
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && n !== null) {
                t = void 0, a = l, u = n.memoizedProps, n = n.memoizedState, e = a.stateNode;
                try {
                  var B = Oa(
                    a.type,
                    u,
                    a.elementType === a.type
                  );
                  t = e.getSnapshotBeforeUpdate(
                    B,
                    n
                  ), e.__reactInternalSnapshotBeforeUpdate = t;
                } catch (q) {
                  ft(
                    a,
                    a.return,
                    q
                  );
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (t = l.stateNode.containerInfo, a = t.nodeType, a === 9)
                  Bc(t);
                else if (a === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Bc(t);
                      break;
                    default:
                      t.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((t & 1024) !== 0) throw Error(d(163));
          }
          if (t = l.sibling, t !== null) {
            t.return = l.return, Tt = t;
            break;
          }
          Tt = l.return;
        }
  }
  function Go(t, l, a) {
    var e = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Pl(t, a), e & 4 && Fe(5, a);
        break;
      case 1:
        if (Pl(t, a), e & 4)
          if (t = a.stateNode, l === null)
            try {
              t.componentDidMount();
            } catch (i) {
              ft(a, a.return, i);
            }
          else {
            var u = Oa(
              a.type,
              l.memoizedProps
            );
            l = l.memoizedState;
            try {
              t.componentDidUpdate(
                u,
                l,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              ft(
                a,
                a.return,
                i
              );
            }
          }
        e & 64 && Ro(a), e & 512 && Ie(a, a.return);
        break;
      case 3:
        if (Pl(t, a), e & 64 && (t = a.updateQueue, t !== null)) {
          if (l = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                l = a.child.stateNode;
                break;
              case 1:
                l = a.child.stateNode;
            }
          try {
            pr(t, l);
          } catch (i) {
            ft(a, a.return, i);
          }
        }
        break;
      case 27:
        l === null && e & 4 && Yo(a);
      case 26:
      case 5:
        Pl(t, a), l === null && e & 4 && qo(a), e & 512 && Ie(a, a.return);
        break;
      case 12:
        Pl(t, a);
        break;
      case 13:
        Pl(t, a), e & 4 && Qo(t, a), e & 64 && (t = a.memoizedState, t !== null && (t = t.dehydrated, t !== null && (a = J0.bind(
          null,
          a
        ), dv(t, a))));
        break;
      case 22:
        if (e = a.memoizedState !== null || Yl, !e) {
          l = l !== null && l.memoizedState !== null || mt, u = Yl;
          var n = mt;
          Yl = e, (mt = l) && !n ? ta(
            t,
            a,
            (a.subtreeFlags & 8772) !== 0
          ) : Pl(t, a), Yl = u, mt = n;
        }
        break;
      case 30:
        break;
      default:
        Pl(t, a);
    }
  }
  function Xo(t) {
    var l = t.alternate;
    l !== null && (t.alternate = null, Xo(l)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (l = t.stateNode, l !== null && Zn(l)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var st = null, Qt = !1;
  function Bl(t, l, a) {
    for (a = a.child; a !== null; )
      Co(t, l, a), a = a.sibling;
  }
  function Co(t, l, a) {
    if (Jt && typeof Jt.onCommitFiberUnmount == "function")
      try {
        Jt.onCommitFiberUnmount(pe, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        mt || wl(a, l), Bl(
          t,
          l,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        mt || wl(a, l);
        var e = st, u = Qt;
        ia(a.type) && (st = a.stateNode, Qt = !1), Bl(
          t,
          l,
          a
        ), cu(a.stateNode), st = e, Qt = u;
        break;
      case 5:
        mt || wl(a, l);
      case 6:
        if (e = st, u = Qt, st = null, Bl(
          t,
          l,
          a
        ), st = e, Qt = u, st !== null)
          if (Qt)
            try {
              (st.nodeType === 9 ? st.body : st.nodeName === "HTML" ? st.ownerDocument.body : st).removeChild(a.stateNode);
            } catch (n) {
              ft(
                a,
                l,
                n
              );
            }
          else
            try {
              st.removeChild(a.stateNode);
            } catch (n) {
              ft(
                a,
                l,
                n
              );
            }
        break;
      case 18:
        st !== null && (Qt ? (t = st, Os(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          a.stateNode
        ), gu(t)) : Os(st, a.stateNode));
        break;
      case 4:
        e = st, u = Qt, st = a.stateNode.containerInfo, Qt = !0, Bl(
          t,
          l,
          a
        ), st = e, Qt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        mt || Il(2, a, l), mt || Il(4, a, l), Bl(
          t,
          l,
          a
        );
        break;
      case 1:
        mt || (wl(a, l), e = a.stateNode, typeof e.componentWillUnmount == "function" && Ho(
          a,
          l,
          e
        )), Bl(
          t,
          l,
          a
        );
        break;
      case 21:
        Bl(
          t,
          l,
          a
        );
        break;
      case 22:
        mt = (e = mt) || a.memoizedState !== null, Bl(
          t,
          l,
          a
        ), mt = e;
        break;
      default:
        Bl(
          t,
          l,
          a
        );
    }
  }
  function Qo(t, l) {
    if (l.memoizedState === null && (t = l.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        gu(t);
      } catch (a) {
        ft(l, l.return, a);
      }
  }
  function X0(t) {
    switch (t.tag) {
      case 13:
      case 19:
        var l = t.stateNode;
        return l === null && (l = t.stateNode = new Bo()), l;
      case 22:
        return t = t.stateNode, l = t._retryCache, l === null && (l = t._retryCache = new Bo()), l;
      default:
        throw Error(d(435, t.tag));
    }
  }
  function sc(t, l) {
    var a = X0(t);
    l.forEach(function(e) {
      var u = W0.bind(null, t, e);
      a.has(e) || (a.add(e), e.then(u, u));
    });
  }
  function It(t, l) {
    var a = l.deletions;
    if (a !== null)
      for (var e = 0; e < a.length; e++) {
        var u = a[e], n = t, i = l, c = i;
        t: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (ia(c.type)) {
                st = c.stateNode, Qt = !1;
                break t;
              }
              break;
            case 5:
              st = c.stateNode, Qt = !1;
              break t;
            case 3:
            case 4:
              st = c.stateNode.containerInfo, Qt = !0;
              break t;
          }
          c = c.return;
        }
        if (st === null) throw Error(d(160));
        Co(n, i, u), st = null, Qt = !1, n = u.alternate, n !== null && (n.return = null), u.return = null;
      }
    if (l.subtreeFlags & 13878)
      for (l = l.child; l !== null; )
        Zo(l, t), l = l.sibling;
  }
  var gl = null;
  function Zo(t, l) {
    var a = t.alternate, e = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        It(l, t), Pt(t), e & 4 && (Il(3, t, t.return), Fe(3, t), Il(5, t, t.return));
        break;
      case 1:
        It(l, t), Pt(t), e & 512 && (mt || a === null || wl(a, a.return)), e & 64 && Yl && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (a = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = a === null ? e : a.concat(e))));
        break;
      case 26:
        var u = gl;
        if (It(l, t), Pt(t), e & 512 && (mt || a === null || wl(a, a.return)), e & 4) {
          var n = a !== null ? a.memoizedState : null;
          if (e = t.memoizedState, a === null)
            if (e === null)
              if (t.stateNode === null) {
                t: {
                  e = t.type, a = t.memoizedProps, u = u.ownerDocument || u;
                  l: switch (e) {
                    case "title":
                      n = u.getElementsByTagName("title")[0], (!n || n[xe] || n[Rt] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = u.createElement(e), u.head.insertBefore(
                        n,
                        u.querySelector("head > title")
                      )), _t(n, e, a), n[Rt] = t, xt(n), e = n;
                      break t;
                    case "link":
                      var i = Ys(
                        "link",
                        "href",
                        u
                      ).get(e + (a.href || ""));
                      if (i) {
                        for (var c = 0; c < i.length; c++)
                          if (n = i[c], n.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && n.getAttribute("rel") === (a.rel == null ? null : a.rel) && n.getAttribute("title") === (a.title == null ? null : a.title) && n.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                            i.splice(c, 1);
                            break l;
                          }
                      }
                      n = u.createElement(e), _t(n, e, a), u.head.appendChild(n);
                      break;
                    case "meta":
                      if (i = Ys(
                        "meta",
                        "content",
                        u
                      ).get(e + (a.content || ""))) {
                        for (c = 0; c < i.length; c++)
                          if (n = i[c], n.getAttribute("content") === (a.content == null ? null : "" + a.content) && n.getAttribute("name") === (a.name == null ? null : a.name) && n.getAttribute("property") === (a.property == null ? null : a.property) && n.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && n.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                            i.splice(c, 1);
                            break l;
                          }
                      }
                      n = u.createElement(e), _t(n, e, a), u.head.appendChild(n);
                      break;
                    default:
                      throw Error(d(468, e));
                  }
                  n[Rt] = t, xt(n), e = n;
                }
                t.stateNode = e;
              } else
                Bs(
                  u,
                  t.type,
                  t.stateNode
                );
            else
              t.stateNode = js(
                u,
                e,
                t.memoizedProps
              );
          else
            n !== e ? (n === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : n.count--, e === null ? Bs(
              u,
              t.type,
              t.stateNode
            ) : js(
              u,
              e,
              t.memoizedProps
            )) : e === null && t.stateNode !== null && cc(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        }
        break;
      case 27:
        It(l, t), Pt(t), e & 512 && (mt || a === null || wl(a, a.return)), a !== null && e & 4 && cc(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (It(l, t), Pt(t), e & 512 && (mt || a === null || wl(a, a.return)), t.flags & 32) {
          u = t.stateNode;
          try {
            Ca(u, "");
          } catch (m) {
            ft(t, t.return, m);
          }
        }
        e & 4 && t.stateNode != null && (u = t.memoizedProps, cc(
          t,
          u,
          a !== null ? a.memoizedProps : u
        )), e & 1024 && (oc = !0);
        break;
      case 6:
        if (It(l, t), Pt(t), e & 4) {
          if (t.stateNode === null)
            throw Error(d(162));
          e = t.memoizedProps, a = t.stateNode;
          try {
            a.nodeValue = e;
          } catch (m) {
            ft(t, t.return, m);
          }
        }
        break;
      case 3:
        if (Tn = null, u = gl, gl = xn(l.containerInfo), It(l, t), gl = u, Pt(t), e & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            gu(l.containerInfo);
          } catch (m) {
            ft(t, t.return, m);
          }
        oc && (oc = !1, Vo(t));
        break;
      case 4:
        e = gl, gl = xn(
          t.stateNode.containerInfo
        ), It(l, t), Pt(t), gl = e;
        break;
      case 12:
        It(l, t), Pt(t);
        break;
      case 13:
        It(l, t), Pt(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (yc = bl()), e & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, sc(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null;
        var f = a !== null && a.memoizedState !== null, h = Yl, b = mt;
        if (Yl = h || u, mt = b || f, It(l, t), mt = b, Yl = h, Pt(t), e & 8192)
          t: for (l = t.stateNode, l._visibility = u ? l._visibility & -2 : l._visibility | 1, u && (a === null || f || Yl || mt || Da(t)), a = null, l = t; ; ) {
            if (l.tag === 5 || l.tag === 26) {
              if (a === null) {
                f = a = l;
                try {
                  if (n = f.stateNode, u)
                    i = n.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
                  else {
                    c = f.stateNode;
                    var w = f.memoizedProps.style, g = w != null && w.hasOwnProperty("display") ? w.display : null;
                    c.style.display = g == null || typeof g == "boolean" ? "" : ("" + g).trim();
                  }
                } catch (m) {
                  ft(f, f.return, m);
                }
              }
            } else if (l.tag === 6) {
              if (a === null) {
                f = l;
                try {
                  f.stateNode.nodeValue = u ? "" : f.memoizedProps;
                } catch (m) {
                  ft(f, f.return, m);
                }
              }
            } else if ((l.tag !== 22 && l.tag !== 23 || l.memoizedState === null || l === t) && l.child !== null) {
              l.child.return = l, l = l.child;
              continue;
            }
            if (l === t) break t;
            for (; l.sibling === null; ) {
              if (l.return === null || l.return === t) break t;
              a === l && (a = null), l = l.return;
            }
            a === l && (a = null), l.sibling.return = l.return, l = l.sibling;
          }
        e & 4 && (e = t.updateQueue, e !== null && (a = e.retryQueue, a !== null && (e.retryQueue = null, sc(t, a))));
        break;
      case 19:
        It(l, t), Pt(t), e & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, sc(t, e)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        It(l, t), Pt(t);
    }
  }
  function Pt(t) {
    var l = t.flags;
    if (l & 2) {
      try {
        for (var a, e = t.return; e !== null; ) {
          if (jo(e)) {
            a = e;
            break;
          }
          e = e.return;
        }
        if (a == null) throw Error(d(160));
        switch (a.tag) {
          case 27:
            var u = a.stateNode, n = fc(t);
            rn(t, n, u);
            break;
          case 5:
            var i = a.stateNode;
            a.flags & 32 && (Ca(i, ""), a.flags &= -33);
            var c = fc(t);
            rn(t, c, i);
            break;
          case 3:
          case 4:
            var f = a.stateNode.containerInfo, h = fc(t);
            rc(
              t,
              h,
              f
            );
            break;
          default:
            throw Error(d(161));
        }
      } catch (b) {
        ft(t, t.return, b);
      }
      t.flags &= -3;
    }
    l & 4096 && (t.flags &= -4097);
  }
  function Vo(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var l = t;
        Vo(l), l.tag === 5 && l.flags & 1024 && l.stateNode.reset(), t = t.sibling;
      }
  }
  function Pl(t, l) {
    if (l.subtreeFlags & 8772)
      for (l = l.child; l !== null; )
        Go(t, l.alternate, l), l = l.sibling;
  }
  function Da(t) {
    for (t = t.child; t !== null; ) {
      var l = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Il(4, l, l.return), Da(l);
          break;
        case 1:
          wl(l, l.return);
          var a = l.stateNode;
          typeof a.componentWillUnmount == "function" && Ho(
            l,
            l.return,
            a
          ), Da(l);
          break;
        case 27:
          cu(l.stateNode);
        case 26:
        case 5:
          wl(l, l.return), Da(l);
          break;
        case 22:
          l.memoizedState === null && Da(l);
          break;
        case 30:
          Da(l);
          break;
        default:
          Da(l);
      }
      t = t.sibling;
    }
  }
  function ta(t, l, a) {
    for (a = a && (l.subtreeFlags & 8772) !== 0, l = l.child; l !== null; ) {
      var e = l.alternate, u = t, n = l, i = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          ta(
            u,
            n,
            a
          ), Fe(4, n);
          break;
        case 1:
          if (ta(
            u,
            n,
            a
          ), e = n, u = e.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (h) {
              ft(e, e.return, h);
            }
          if (e = n, u = e.updateQueue, u !== null) {
            var c = e.stateNode;
            try {
              var f = u.shared.hiddenCallbacks;
              if (f !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < f.length; u++)
                  br(f[u], c);
            } catch (h) {
              ft(e, e.return, h);
            }
          }
          a && i & 64 && Ro(n), Ie(n, n.return);
          break;
        case 27:
          Yo(n);
        case 26:
        case 5:
          ta(
            u,
            n,
            a
          ), a && e === null && i & 4 && qo(n), Ie(n, n.return);
          break;
        case 12:
          ta(
            u,
            n,
            a
          );
          break;
        case 13:
          ta(
            u,
            n,
            a
          ), a && i & 4 && Qo(u, n);
          break;
        case 22:
          n.memoizedState === null && ta(
            u,
            n,
            a
          ), Ie(n, n.return);
          break;
        case 30:
          break;
        default:
          ta(
            u,
            n,
            a
          );
      }
      l = l.sibling;
    }
  }
  function dc(t, l) {
    var a = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), t = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (t = l.memoizedState.cachePool.pool), t !== a && (t != null && t.refCount++, a != null && Ye(a));
  }
  function vc(t, l) {
    t = null, l.alternate !== null && (t = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== t && (l.refCount++, t != null && Ye(t));
  }
  function xl(t, l, a, e) {
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        Lo(
          t,
          l,
          a,
          e
        ), l = l.sibling;
  }
  function Lo(t, l, a, e) {
    var u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        xl(
          t,
          l,
          a,
          e
        ), u & 2048 && Fe(9, l);
        break;
      case 1:
        xl(
          t,
          l,
          a,
          e
        );
        break;
      case 3:
        xl(
          t,
          l,
          a,
          e
        ), u & 2048 && (t = null, l.alternate !== null && (t = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== t && (l.refCount++, t != null && Ye(t)));
        break;
      case 12:
        if (u & 2048) {
          xl(
            t,
            l,
            a,
            e
          ), t = l.stateNode;
          try {
            var n = l.memoizedProps, i = n.id, c = n.onPostCommit;
            typeof c == "function" && c(
              i,
              l.alternate === null ? "mount" : "update",
              t.passiveEffectDuration,
              -0
            );
          } catch (f) {
            ft(l, l.return, f);
          }
        } else
          xl(
            t,
            l,
            a,
            e
          );
        break;
      case 13:
        xl(
          t,
          l,
          a,
          e
        );
        break;
      case 23:
        break;
      case 22:
        n = l.stateNode, i = l.alternate, l.memoizedState !== null ? n._visibility & 2 ? xl(
          t,
          l,
          a,
          e
        ) : Pe(t, l) : n._visibility & 2 ? xl(
          t,
          l,
          a,
          e
        ) : (n._visibility |= 2, ie(
          t,
          l,
          a,
          e,
          (l.subtreeFlags & 10256) !== 0
        )), u & 2048 && dc(i, l);
        break;
      case 24:
        xl(
          t,
          l,
          a,
          e
        ), u & 2048 && vc(l.alternate, l);
        break;
      default:
        xl(
          t,
          l,
          a,
          e
        );
    }
  }
  function ie(t, l, a, e, u) {
    for (u = u && (l.subtreeFlags & 10256) !== 0, l = l.child; l !== null; ) {
      var n = t, i = l, c = a, f = e, h = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          ie(
            n,
            i,
            c,
            f,
            u
          ), Fe(8, i);
          break;
        case 23:
          break;
        case 22:
          var b = i.stateNode;
          i.memoizedState !== null ? b._visibility & 2 ? ie(
            n,
            i,
            c,
            f,
            u
          ) : Pe(
            n,
            i
          ) : (b._visibility |= 2, ie(
            n,
            i,
            c,
            f,
            u
          )), u && h & 2048 && dc(
            i.alternate,
            i
          );
          break;
        case 24:
          ie(
            n,
            i,
            c,
            f,
            u
          ), u && h & 2048 && vc(i.alternate, i);
          break;
        default:
          ie(
            n,
            i,
            c,
            f,
            u
          );
      }
      l = l.sibling;
    }
  }
  function Pe(t, l) {
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; ) {
        var a = t, e = l, u = e.flags;
        switch (e.tag) {
          case 22:
            Pe(a, e), u & 2048 && dc(
              e.alternate,
              e
            );
            break;
          case 24:
            Pe(a, e), u & 2048 && vc(e.alternate, e);
            break;
          default:
            Pe(a, e);
        }
        l = l.sibling;
      }
  }
  var tu = 8192;
  function ce(t) {
    if (t.subtreeFlags & tu)
      for (t = t.child; t !== null; )
        ko(t), t = t.sibling;
  }
  function ko(t) {
    switch (t.tag) {
      case 26:
        ce(t), t.flags & tu && t.memoizedState !== null && Av(
          gl,
          t.memoizedState,
          t.memoizedProps
        );
        break;
      case 5:
        ce(t);
        break;
      case 3:
      case 4:
        var l = gl;
        gl = xn(t.stateNode.containerInfo), ce(t), gl = l;
        break;
      case 22:
        t.memoizedState === null && (l = t.alternate, l !== null && l.memoizedState !== null ? (l = tu, tu = 16777216, ce(t), tu = l) : ce(t));
        break;
      default:
        ce(t);
    }
  }
  function Ko(t) {
    var l = t.alternate;
    if (l !== null && (t = l.child, t !== null)) {
      l.child = null;
      do
        l = t.sibling, t.sibling = null, t = l;
      while (t !== null);
    }
  }
  function lu(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var a = 0; a < l.length; a++) {
          var e = l[a];
          Tt = e, Wo(
            e,
            t
          );
        }
      Ko(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Jo(t), t = t.sibling;
  }
  function Jo(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        lu(t), t.flags & 2048 && Il(9, t, t.return);
        break;
      case 3:
        lu(t);
        break;
      case 12:
        lu(t);
        break;
      case 22:
        var l = t.stateNode;
        t.memoizedState !== null && l._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (l._visibility &= -3, on(t)) : lu(t);
        break;
      default:
        lu(t);
    }
  }
  function on(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var a = 0; a < l.length; a++) {
          var e = l[a];
          Tt = e, Wo(
            e,
            t
          );
        }
      Ko(t);
    }
    for (t = t.child; t !== null; ) {
      switch (l = t, l.tag) {
        case 0:
        case 11:
        case 15:
          Il(8, l, l.return), on(l);
          break;
        case 22:
          a = l.stateNode, a._visibility & 2 && (a._visibility &= -3, on(l));
          break;
        default:
          on(l);
      }
      t = t.sibling;
    }
  }
  function Wo(t, l) {
    for (; Tt !== null; ) {
      var a = Tt;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Il(8, a, l);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var e = a.memoizedState.cachePool.pool;
            e != null && e.refCount++;
          }
          break;
        case 24:
          Ye(a.memoizedState.cache);
      }
      if (e = a.child, e !== null) e.return = a, Tt = e;
      else
        t: for (a = t; Tt !== null; ) {
          e = Tt;
          var u = e.sibling, n = e.return;
          if (Xo(e), e === a) {
            Tt = null;
            break t;
          }
          if (u !== null) {
            u.return = n, Tt = u;
            break t;
          }
          Tt = n;
        }
    }
  }
  var C0 = {
    getCacheForType: function(t) {
      var l = Ht(St), a = l.data.get(t);
      return a === void 0 && (a = t(), l.data.set(t, a)), a;
    }
  }, Q0 = typeof WeakMap == "function" ? WeakMap : Map, at = 0, rt = null, L = null, J = 0, et = 0, tl = null, la = !1, fe = !1, hc = !1, Gl = 0, ht = 0, aa = 0, Ua = 0, gc = 0, ol = 0, re = 0, au = null, Zt = null, mc = !1, yc = 0, sn = 1 / 0, dn = null, ea = null, Mt = 0, ua = null, oe = null, se = 0, bc = 0, pc = null, $o = null, eu = 0, Sc = null;
  function ll() {
    if ((at & 2) !== 0 && J !== 0)
      return J & -J;
    if (p.T !== null) {
      var t = Ia;
      return t !== 0 ? t : Mc();
    }
    return sf();
  }
  function Fo() {
    ol === 0 && (ol = (J & 536870912) === 0 || P ? cf() : 536870912);
    var t = rl.current;
    return t !== null && (t.flags |= 32), ol;
  }
  function al(t, l, a) {
    (t === rt && (et === 2 || et === 9) || t.cancelPendingCommit !== null) && (de(t, 0), na(
      t,
      J,
      ol,
      !1
    )), we(t, a), ((at & 2) === 0 || t !== rt) && (t === rt && ((at & 2) === 0 && (Ua |= a), ht === 4 && na(
      t,
      J,
      ol,
      !1
    )), El(t));
  }
  function Io(t, l, a) {
    if ((at & 6) !== 0) throw Error(d(327));
    var e = !a && (l & 124) === 0 && (l & t.expiredLanes) === 0 || Se(t, l), u = e ? L0(t, l) : Ec(t, l, !0), n = e;
    do {
      if (u === 0) {
        fe && !e && na(t, l, 0, !1);
        break;
      } else {
        if (a = t.current.alternate, n && !Z0(a)) {
          u = Ec(t, l, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = l, t.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = t.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            l = i;
            t: {
              var c = t;
              u = au;
              var f = c.current.memoizedState.isDehydrated;
              if (f && (de(c, i).flags |= 256), i = Ec(
                c,
                i,
                !1
              ), i !== 2) {
                if (hc && !f) {
                  c.errorRecoveryDisabledLanes |= n, Ua |= n, u = 4;
                  break t;
                }
                n = Zt, Zt = u, n !== null && (Zt === null ? Zt = n : Zt.push.apply(
                  Zt,
                  n
                ));
              }
              u = i;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          de(t, 0), na(t, l, 0, !0);
          break;
        }
        t: {
          switch (e = t, n = u, n) {
            case 0:
            case 1:
              throw Error(d(345));
            case 4:
              if ((l & 4194048) !== l) break;
            case 6:
              na(
                e,
                l,
                ol,
                !la
              );
              break t;
            case 2:
              Zt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(d(329));
          }
          if ((l & 62914560) === l && (u = yc + 300 - bl(), 10 < u)) {
            if (na(
              e,
              l,
              ol,
              !la
            ), xu(e, 0, !0) !== 0) break t;
            e.timeoutHandle = Ms(
              Po.bind(
                null,
                e,
                a,
                Zt,
                dn,
                mc,
                l,
                ol,
                Ua,
                re,
                la,
                n,
                2,
                -0,
                0
              ),
              u
            );
            break t;
          }
          Po(
            e,
            a,
            Zt,
            dn,
            mc,
            l,
            ol,
            Ua,
            re,
            la,
            n,
            0,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    El(t);
  }
  function Po(t, l, a, e, u, n, i, c, f, h, b, w, g, m) {
    if (t.timeoutHandle = -1, w = l.subtreeFlags, (w & 8192 || (w & 16785408) === 16785408) && (ou = { stylesheets: null, count: 0, unsuspend: Tv }, ko(l), w = zv(), w !== null)) {
      t.cancelPendingCommit = w(
        is.bind(
          null,
          t,
          l,
          n,
          a,
          e,
          u,
          i,
          c,
          f,
          b,
          1,
          g,
          m
        )
      ), na(t, n, i, !h);
      return;
    }
    is(
      t,
      l,
      n,
      a,
      e,
      u,
      i,
      c,
      f
    );
  }
  function Z0(t) {
    for (var l = t; ; ) {
      var a = l.tag;
      if ((a === 0 || a === 11 || a === 15) && l.flags & 16384 && (a = l.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var e = 0; e < a.length; e++) {
          var u = a[e], n = u.getSnapshot;
          u = u.value;
          try {
            if (!$t(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = l.child, l.subtreeFlags & 16384 && a !== null)
        a.return = l, l = a;
      else {
        if (l === t) break;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t) return !0;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    }
    return !0;
  }
  function na(t, l, a, e) {
    l &= ~gc, l &= ~Ua, t.suspendedLanes |= l, t.pingedLanes &= ~l, e && (t.warmLanes |= l), e = t.expirationTimes;
    for (var u = l; 0 < u; ) {
      var n = 31 - Wt(u), i = 1 << n;
      e[n] = -1, u &= ~i;
    }
    a !== 0 && rf(t, a, l);
  }
  function vn() {
    return (at & 6) === 0 ? (uu(0), !1) : !0;
  }
  function wc() {
    if (L !== null) {
      if (et === 0)
        var t = L.return;
      else
        t = L, Ul = Aa = null, Bi(t), ue = null, Je = 0, t = L;
      for (; t !== null; )
        No(t.alternate, t), t = t.return;
      L = null;
    }
  }
  function de(t, l) {
    var a = t.timeoutHandle;
    a !== -1 && (t.timeoutHandle = -1, cv(a)), a = t.cancelPendingCommit, a !== null && (t.cancelPendingCommit = null, a()), wc(), rt = t, L = a = _l(t.current, null), J = l, et = 0, tl = null, la = !1, fe = Se(t, l), hc = !1, re = ol = gc = Ua = aa = ht = 0, Zt = au = null, mc = !1, (l & 8) !== 0 && (l |= l & 32);
    var e = t.entangledLanes;
    if (e !== 0)
      for (t = t.entanglements, e &= l; 0 < e; ) {
        var u = 31 - Wt(e), n = 1 << u;
        l |= t[u], e &= ~n;
      }
    return Gl = l, Hu(), a;
  }
  function ts(t, l) {
    Z = null, p.H = Pu, l === Ge || l === Zu ? (l = mr(), et = 3) : l === vr ? (l = mr(), et = 4) : et = l === bo ? 8 : l !== null && typeof l == "object" && typeof l.then == "function" ? 6 : 1, tl = l, L === null && (ht = 1, un(
      t,
      nl(l, t.current)
    ));
  }
  function ls() {
    var t = p.H;
    return p.H = Pu, t === null ? Pu : t;
  }
  function as() {
    var t = p.A;
    return p.A = C0, t;
  }
  function xc() {
    ht = 4, la || (J & 4194048) !== J && rl.current !== null || (fe = !0), (aa & 134217727) === 0 && (Ua & 134217727) === 0 || rt === null || na(
      rt,
      J,
      ol,
      !1
    );
  }
  function Ec(t, l, a) {
    var e = at;
    at |= 2;
    var u = ls(), n = as();
    (rt !== t || J !== l) && (dn = null, de(t, l)), l = !1;
    var i = ht;
    t: do
      try {
        if (et !== 0 && L !== null) {
          var c = L, f = tl;
          switch (et) {
            case 8:
              wc(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              rl.current === null && (l = !0);
              var h = et;
              if (et = 0, tl = null, ve(t, c, f, h), a && fe) {
                i = 0;
                break t;
              }
              break;
            default:
              h = et, et = 0, tl = null, ve(t, c, f, h);
          }
        }
        V0(), i = ht;
        break;
      } catch (b) {
        ts(t, b);
      }
    while (!0);
    return l && t.shellSuspendCounter++, Ul = Aa = null, at = e, p.H = u, p.A = n, L === null && (rt = null, J = 0, Hu()), i;
  }
  function V0() {
    for (; L !== null; ) es(L);
  }
  function L0(t, l) {
    var a = at;
    at |= 2;
    var e = ls(), u = as();
    rt !== t || J !== l ? (dn = null, sn = bl() + 500, de(t, l)) : fe = Se(
      t,
      l
    );
    t: do
      try {
        if (et !== 0 && L !== null) {
          l = L;
          var n = tl;
          l: switch (et) {
            case 1:
              et = 0, tl = null, ve(t, l, n, 1);
              break;
            case 2:
            case 9:
              if (hr(n)) {
                et = 0, tl = null, us(l);
                break;
              }
              l = function() {
                et !== 2 && et !== 9 || rt !== t || (et = 7), El(t);
              }, n.then(l, l);
              break t;
            case 3:
              et = 7;
              break t;
            case 4:
              et = 5;
              break t;
            case 7:
              hr(n) ? (et = 0, tl = null, us(l)) : (et = 0, tl = null, ve(t, l, n, 7));
              break;
            case 5:
              var i = null;
              switch (L.tag) {
                case 26:
                  i = L.memoizedState;
                case 5:
                case 27:
                  var c = L;
                  if (!i || Gs(i)) {
                    et = 0, tl = null;
                    var f = c.sibling;
                    if (f !== null) L = f;
                    else {
                      var h = c.return;
                      h !== null ? (L = h, hn(h)) : L = null;
                    }
                    break l;
                  }
              }
              et = 0, tl = null, ve(t, l, n, 5);
              break;
            case 6:
              et = 0, tl = null, ve(t, l, n, 6);
              break;
            case 8:
              wc(), ht = 6;
              break t;
            default:
              throw Error(d(462));
          }
        }
        k0();
        break;
      } catch (b) {
        ts(t, b);
      }
    while (!0);
    return Ul = Aa = null, p.H = e, p.A = u, at = a, L !== null ? 0 : (rt = null, J = 0, Hu(), ht);
  }
  function k0() {
    for (; L !== null && !hd(); )
      es(L);
  }
  function es(t) {
    var l = Do(t.alternate, t, Gl);
    t.memoizedProps = t.pendingProps, l === null ? hn(t) : L = l;
  }
  function us(t) {
    var l = t, a = l.alternate;
    switch (l.tag) {
      case 15:
      case 0:
        l = To(
          a,
          l,
          l.pendingProps,
          l.type,
          void 0,
          J
        );
        break;
      case 11:
        l = To(
          a,
          l,
          l.pendingProps,
          l.type.render,
          l.ref,
          J
        );
        break;
      case 5:
        Bi(l);
      default:
        No(a, l), l = L = ur(l, Gl), l = Do(a, l, Gl);
    }
    t.memoizedProps = t.pendingProps, l === null ? hn(t) : L = l;
  }
  function ve(t, l, a, e) {
    Ul = Aa = null, Bi(l), ue = null, Je = 0;
    var u = l.return;
    try {
      if (q0(
        t,
        u,
        l,
        a,
        J
      )) {
        ht = 1, un(
          t,
          nl(a, t.current)
        ), L = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw L = u, n;
      ht = 1, un(
        t,
        nl(a, t.current)
      ), L = null;
      return;
    }
    l.flags & 32768 ? (P || e === 1 ? t = !0 : fe || (J & 536870912) !== 0 ? t = !1 : (la = t = !0, (e === 2 || e === 9 || e === 3 || e === 6) && (e = rl.current, e !== null && e.tag === 13 && (e.flags |= 16384))), ns(l, t)) : hn(l);
  }
  function hn(t) {
    var l = t;
    do {
      if ((l.flags & 32768) !== 0) {
        ns(
          l,
          la
        );
        return;
      }
      t = l.return;
      var a = Y0(
        l.alternate,
        l,
        Gl
      );
      if (a !== null) {
        L = a;
        return;
      }
      if (l = l.sibling, l !== null) {
        L = l;
        return;
      }
      L = l = t;
    } while (l !== null);
    ht === 0 && (ht = 5);
  }
  function ns(t, l) {
    do {
      var a = B0(t.alternate, t);
      if (a !== null) {
        a.flags &= 32767, L = a;
        return;
      }
      if (a = t.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !l && (t = t.sibling, t !== null)) {
        L = t;
        return;
      }
      L = t = a;
    } while (t !== null);
    ht = 6, L = null;
  }
  function is(t, l, a, e, u, n, i, c, f) {
    t.cancelPendingCommit = null;
    do
      gn();
    while (Mt !== 0);
    if ((at & 6) !== 0) throw Error(d(327));
    if (l !== null) {
      if (l === t.current) throw Error(d(177));
      if (n = l.lanes | l.childLanes, n |= vi, Td(
        t,
        a,
        n,
        i,
        c,
        f
      ), t === rt && (L = rt = null, J = 0), oe = l, ua = t, se = a, bc = n, pc = u, $o = e, (l.subtreeFlags & 10256) !== 0 || (l.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, $0(pu, function() {
        return ss(), null;
      })) : (t.callbackNode = null, t.callbackPriority = 0), e = (l.flags & 13878) !== 0, (l.subtreeFlags & 13878) !== 0 || e) {
        e = p.T, p.T = null, u = z.p, z.p = 2, i = at, at |= 4;
        try {
          G0(t, l, a);
        } finally {
          at = i, z.p = u, p.T = e;
        }
      }
      Mt = 1, cs(), fs(), rs();
    }
  }
  function cs() {
    if (Mt === 1) {
      Mt = 0;
      var t = ua, l = oe, a = (l.flags & 13878) !== 0;
      if ((l.subtreeFlags & 13878) !== 0 || a) {
        a = p.T, p.T = null;
        var e = z.p;
        z.p = 2;
        var u = at;
        at |= 4;
        try {
          Zo(l, t);
          var n = qc, i = Jf(t.containerInfo), c = n.focusedElem, f = n.selectionRange;
          if (i !== c && c && c.ownerDocument && Kf(
            c.ownerDocument.documentElement,
            c
          )) {
            if (f !== null && fi(c)) {
              var h = f.start, b = f.end;
              if (b === void 0 && (b = h), "selectionStart" in c)
                c.selectionStart = h, c.selectionEnd = Math.min(
                  b,
                  c.value.length
                );
              else {
                var w = c.ownerDocument || document, g = w && w.defaultView || window;
                if (g.getSelection) {
                  var m = g.getSelection(), B = c.textContent.length, q = Math.min(f.start, B), it = f.end === void 0 ? q : Math.min(f.end, B);
                  !m.extend && q > it && (i = it, it = q, q = i);
                  var s = kf(
                    c,
                    q
                  ), o = kf(
                    c,
                    it
                  );
                  if (s && o && (m.rangeCount !== 1 || m.anchorNode !== s.node || m.anchorOffset !== s.offset || m.focusNode !== o.node || m.focusOffset !== o.offset)) {
                    var v = w.createRange();
                    v.setStart(s.node, s.offset), m.removeAllRanges(), q > it ? (m.addRange(v), m.extend(o.node, o.offset)) : (v.setEnd(o.node, o.offset), m.addRange(v));
                  }
                }
              }
            }
            for (w = [], m = c; m = m.parentNode; )
              m.nodeType === 1 && w.push({
                element: m,
                left: m.scrollLeft,
                top: m.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < w.length; c++) {
              var S = w[c];
              S.element.scrollLeft = S.left, S.element.scrollTop = S.top;
            }
          }
          Mn = !!Hc, qc = Hc = null;
        } finally {
          at = u, z.p = e, p.T = a;
        }
      }
      t.current = l, Mt = 2;
    }
  }
  function fs() {
    if (Mt === 2) {
      Mt = 0;
      var t = ua, l = oe, a = (l.flags & 8772) !== 0;
      if ((l.subtreeFlags & 8772) !== 0 || a) {
        a = p.T, p.T = null;
        var e = z.p;
        z.p = 2;
        var u = at;
        at |= 4;
        try {
          Go(t, l.alternate, l);
        } finally {
          at = u, z.p = e, p.T = a;
        }
      }
      Mt = 3;
    }
  }
  function rs() {
    if (Mt === 4 || Mt === 3) {
      Mt = 0, gd();
      var t = ua, l = oe, a = se, e = $o;
      (l.subtreeFlags & 10256) !== 0 || (l.flags & 10256) !== 0 ? Mt = 5 : (Mt = 0, oe = ua = null, os(t, t.pendingLanes));
      var u = t.pendingLanes;
      if (u === 0 && (ea = null), Cn(a), l = l.stateNode, Jt && typeof Jt.onCommitFiberRoot == "function")
        try {
          Jt.onCommitFiberRoot(
            pe,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (e !== null) {
        l = p.T, u = z.p, z.p = 2, p.T = null;
        try {
          for (var n = t.onRecoverableError, i = 0; i < e.length; i++) {
            var c = e[i];
            n(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          p.T = l, z.p = u;
        }
      }
      (se & 3) !== 0 && gn(), El(t), u = t.pendingLanes, (a & 4194090) !== 0 && (u & 42) !== 0 ? t === Sc ? eu++ : (eu = 0, Sc = t) : eu = 0, uu(0);
    }
  }
  function os(t, l) {
    (t.pooledCacheLanes &= l) === 0 && (l = t.pooledCache, l != null && (t.pooledCache = null, Ye(l)));
  }
  function gn(t) {
    return cs(), fs(), rs(), ss();
  }
  function ss() {
    if (Mt !== 5) return !1;
    var t = ua, l = bc;
    bc = 0;
    var a = Cn(se), e = p.T, u = z.p;
    try {
      z.p = 32 > a ? 32 : a, p.T = null, a = pc, pc = null;
      var n = ua, i = se;
      if (Mt = 0, oe = ua = null, se = 0, (at & 6) !== 0) throw Error(d(331));
      var c = at;
      if (at |= 4, Jo(n.current), Lo(
        n,
        n.current,
        i,
        a
      ), at = c, uu(0, !1), Jt && typeof Jt.onPostCommitFiberRoot == "function")
        try {
          Jt.onPostCommitFiberRoot(pe, n);
        } catch {
        }
      return !0;
    } finally {
      z.p = u, p.T = e, os(t, l);
    }
  }
  function ds(t, l, a) {
    l = nl(a, l), l = Ii(t.stateNode, l, 2), t = Jl(t, l, 2), t !== null && (we(t, 2), El(t));
  }
  function ft(t, l, a) {
    if (t.tag === 3)
      ds(t, t, a);
    else
      for (; l !== null; ) {
        if (l.tag === 3) {
          ds(
            l,
            t,
            a
          );
          break;
        } else if (l.tag === 1) {
          var e = l.stateNode;
          if (typeof l.type.getDerivedStateFromError == "function" || typeof e.componentDidCatch == "function" && (ea === null || !ea.has(e))) {
            t = nl(a, t), a = mo(2), e = Jl(l, a, 2), e !== null && (yo(
              a,
              e,
              l,
              t
            ), we(e, 2), El(e));
            break;
          }
        }
        l = l.return;
      }
  }
  function Tc(t, l, a) {
    var e = t.pingCache;
    if (e === null) {
      e = t.pingCache = new Q0();
      var u = /* @__PURE__ */ new Set();
      e.set(l, u);
    } else
      u = e.get(l), u === void 0 && (u = /* @__PURE__ */ new Set(), e.set(l, u));
    u.has(a) || (hc = !0, u.add(a), t = K0.bind(null, t, l, a), l.then(t, t));
  }
  function K0(t, l, a) {
    var e = t.pingCache;
    e !== null && e.delete(l), t.pingedLanes |= t.suspendedLanes & a, t.warmLanes &= ~a, rt === t && (J & a) === a && (ht === 4 || ht === 3 && (J & 62914560) === J && 300 > bl() - yc ? (at & 2) === 0 && de(t, 0) : gc |= a, re === J && (re = 0)), El(t);
  }
  function vs(t, l) {
    l === 0 && (l = ff()), t = Ja(t, l), t !== null && (we(t, l), El(t));
  }
  function J0(t) {
    var l = t.memoizedState, a = 0;
    l !== null && (a = l.retryLane), vs(t, a);
  }
  function W0(t, l) {
    var a = 0;
    switch (t.tag) {
      case 13:
        var e = t.stateNode, u = t.memoizedState;
        u !== null && (a = u.retryLane);
        break;
      case 19:
        e = t.stateNode;
        break;
      case 22:
        e = t.stateNode._retryCache;
        break;
      default:
        throw Error(d(314));
    }
    e !== null && e.delete(l), vs(t, a);
  }
  function $0(t, l) {
    return Yn(t, l);
  }
  var mn = null, he = null, Ac = !1, yn = !1, zc = !1, Na = 0;
  function El(t) {
    t !== he && t.next === null && (he === null ? mn = he = t : he = he.next = t), yn = !0, Ac || (Ac = !0, I0());
  }
  function uu(t, l) {
    if (!zc && yn) {
      zc = !0;
      do
        for (var a = !1, e = mn; e !== null; ) {
          if (t !== 0) {
            var u = e.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = e.suspendedLanes, c = e.pingedLanes;
              n = (1 << 31 - Wt(42 | t) + 1) - 1, n &= u & ~(i & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (a = !0, ys(e, n));
          } else
            n = J, n = xu(
              e,
              e === rt ? n : 0,
              e.cancelPendingCommit !== null || e.timeoutHandle !== -1
            ), (n & 3) === 0 || Se(e, n) || (a = !0, ys(e, n));
          e = e.next;
        }
      while (a);
      zc = !1;
    }
  }
  function F0() {
    hs();
  }
  function hs() {
    yn = Ac = !1;
    var t = 0;
    Na !== 0 && (iv() && (t = Na), Na = 0);
    for (var l = bl(), a = null, e = mn; e !== null; ) {
      var u = e.next, n = gs(e, l);
      n === 0 ? (e.next = null, a === null ? mn = u : a.next = u, u === null && (he = a)) : (a = e, (t !== 0 || (n & 3) !== 0) && (yn = !0)), e = u;
    }
    uu(t);
  }
  function gs(t, l) {
    for (var a = t.suspendedLanes, e = t.pingedLanes, u = t.expirationTimes, n = t.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - Wt(n), c = 1 << i, f = u[i];
      f === -1 ? ((c & a) === 0 || (c & e) !== 0) && (u[i] = Ed(c, l)) : f <= l && (t.expiredLanes |= c), n &= ~c;
    }
    if (l = rt, a = J, a = xu(
      t,
      t === l ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), e = t.callbackNode, a === 0 || t === l && (et === 2 || et === 9) || t.cancelPendingCommit !== null)
      return e !== null && e !== null && Bn(e), t.callbackNode = null, t.callbackPriority = 0;
    if ((a & 3) === 0 || Se(t, a)) {
      if (l = a & -a, l === t.callbackPriority) return l;
      switch (e !== null && Bn(e), Cn(a)) {
        case 2:
        case 8:
          a = uf;
          break;
        case 32:
          a = pu;
          break;
        case 268435456:
          a = nf;
          break;
        default:
          a = pu;
      }
      return e = ms.bind(null, t), a = Yn(a, e), t.callbackPriority = l, t.callbackNode = a, l;
    }
    return e !== null && e !== null && Bn(e), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function ms(t, l) {
    if (Mt !== 0 && Mt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var a = t.callbackNode;
    if (gn() && t.callbackNode !== a)
      return null;
    var e = J;
    return e = xu(
      t,
      t === rt ? e : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), e === 0 ? null : (Io(t, e, l), gs(t, bl()), t.callbackNode != null && t.callbackNode === a ? ms.bind(null, t) : null);
  }
  function ys(t, l) {
    if (gn()) return null;
    Io(t, l, !0);
  }
  function I0() {
    fv(function() {
      (at & 6) !== 0 ? Yn(
        ef,
        F0
      ) : hs();
    });
  }
  function Mc() {
    return Na === 0 && (Na = cf()), Na;
  }
  function bs(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Mu("" + t);
  }
  function ps(t, l) {
    var a = l.ownerDocument.createElement("input");
    return a.name = l.name, a.value = l.value, t.id && a.setAttribute("form", t.id), l.parentNode.insertBefore(a, l), t = new FormData(t), a.parentNode.removeChild(a), t;
  }
  function P0(t, l, a, e, u) {
    if (l === "submit" && a && a.stateNode === u) {
      var n = bs(
        (u[Gt] || null).action
      ), i = e.submitter;
      i && (l = (l = i[Gt] || null) ? bs(l.formAction) : i.getAttribute("formAction"), l !== null && (n = l, i = null));
      var c = new Uu(
        "action",
        "action",
        null,
        e,
        u
      );
      t.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (e.defaultPrevented) {
                if (Na !== 0) {
                  var f = i ? ps(u, i) : new FormData(u);
                  Ki(
                    a,
                    {
                      pending: !0,
                      data: f,
                      method: u.method,
                      action: n
                    },
                    null,
                    f
                  );
                }
              } else
                typeof n == "function" && (c.preventDefault(), f = i ? ps(u, i) : new FormData(u), Ki(
                  a,
                  {
                    pending: !0,
                    data: f,
                    method: u.method,
                    action: n
                  },
                  n,
                  f
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var _c = 0; _c < di.length; _c++) {
    var Oc = di[_c], tv = Oc.toLowerCase(), lv = Oc[0].toUpperCase() + Oc.slice(1);
    hl(
      tv,
      "on" + lv
    );
  }
  hl(Ff, "onAnimationEnd"), hl(If, "onAnimationIteration"), hl(Pf, "onAnimationStart"), hl("dblclick", "onDoubleClick"), hl("focusin", "onFocus"), hl("focusout", "onBlur"), hl(b0, "onTransitionRun"), hl(p0, "onTransitionStart"), hl(S0, "onTransitionCancel"), hl(tr, "onTransitionEnd"), Ba("onMouseEnter", ["mouseout", "mouseover"]), Ba("onMouseLeave", ["mouseout", "mouseover"]), Ba("onPointerEnter", ["pointerout", "pointerover"]), Ba("onPointerLeave", ["pointerout", "pointerover"]), ma(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ma(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ma("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ma(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ma(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ma(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var nu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), av = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(nu)
  );
  function Ss(t, l) {
    l = (l & 4) !== 0;
    for (var a = 0; a < t.length; a++) {
      var e = t[a], u = e.event;
      e = e.listeners;
      t: {
        var n = void 0;
        if (l)
          for (var i = e.length - 1; 0 <= i; i--) {
            var c = e[i], f = c.instance, h = c.currentTarget;
            if (c = c.listener, f !== n && u.isPropagationStopped())
              break t;
            n = c, u.currentTarget = h;
            try {
              n(u);
            } catch (b) {
              en(b);
            }
            u.currentTarget = null, n = f;
          }
        else
          for (i = 0; i < e.length; i++) {
            if (c = e[i], f = c.instance, h = c.currentTarget, c = c.listener, f !== n && u.isPropagationStopped())
              break t;
            n = c, u.currentTarget = h;
            try {
              n(u);
            } catch (b) {
              en(b);
            }
            u.currentTarget = null, n = f;
          }
      }
    }
  }
  function k(t, l) {
    var a = l[Qn];
    a === void 0 && (a = l[Qn] = /* @__PURE__ */ new Set());
    var e = t + "__bubble";
    a.has(e) || (ws(l, t, 2, !1), a.add(e));
  }
  function Dc(t, l, a) {
    var e = 0;
    l && (e |= 4), ws(
      a,
      t,
      e,
      l
    );
  }
  var bn = "_reactListening" + Math.random().toString(36).slice(2);
  function Uc(t) {
    if (!t[bn]) {
      t[bn] = !0, vf.forEach(function(a) {
        a !== "selectionchange" && (av.has(a) || Dc(a, !1, t), Dc(a, !0, t));
      });
      var l = t.nodeType === 9 ? t : t.ownerDocument;
      l === null || l[bn] || (l[bn] = !0, Dc("selectionchange", !1, l));
    }
  }
  function ws(t, l, a, e) {
    switch (Ls(l)) {
      case 2:
        var u = Ov;
        break;
      case 8:
        u = Dv;
        break;
      default:
        u = Lc;
    }
    a = u.bind(
      null,
      l,
      a,
      t
    ), u = void 0, !Pn || l !== "touchstart" && l !== "touchmove" && l !== "wheel" || (u = !0), e ? u !== void 0 ? t.addEventListener(l, a, {
      capture: !0,
      passive: u
    }) : t.addEventListener(l, a, !0) : u !== void 0 ? t.addEventListener(l, a, {
      passive: u
    }) : t.addEventListener(l, a, !1);
  }
  function Nc(t, l, a, e, u) {
    var n = e;
    if ((l & 1) === 0 && (l & 2) === 0 && e !== null)
      t: for (; ; ) {
        if (e === null) return;
        var i = e.tag;
        if (i === 3 || i === 4) {
          var c = e.stateNode.containerInfo;
          if (c === u) break;
          if (i === 4)
            for (i = e.return; i !== null; ) {
              var f = i.tag;
              if ((f === 3 || f === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = qa(c), i === null) return;
            if (f = i.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              e = n = i;
              continue t;
            }
            c = c.parentNode;
          }
        }
        e = e.return;
      }
    Mf(function() {
      var h = n, b = Fn(a), w = [];
      t: {
        var g = lr.get(t);
        if (g !== void 0) {
          var m = Uu, B = t;
          switch (t) {
            case "keypress":
              if (Ou(a) === 0) break t;
            case "keydown":
            case "keyup":
              m = $d;
              break;
            case "focusin":
              B = "focus", m = ei;
              break;
            case "focusout":
              B = "blur", m = ei;
              break;
            case "beforeblur":
            case "afterblur":
              m = ei;
              break;
            case "click":
              if (a.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              m = Df;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              m = Bd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              m = Pd;
              break;
            case Ff:
            case If:
            case Pf:
              m = Cd;
              break;
            case tr:
              m = l0;
              break;
            case "scroll":
            case "scrollend":
              m = jd;
              break;
            case "wheel":
              m = e0;
              break;
            case "copy":
            case "cut":
            case "paste":
              m = Zd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              m = Nf;
              break;
            case "toggle":
            case "beforetoggle":
              m = n0;
          }
          var q = (l & 4) !== 0, it = !q && (t === "scroll" || t === "scrollend"), s = q ? g !== null ? g + "Capture" : null : g;
          q = [];
          for (var o = h, v; o !== null; ) {
            var S = o;
            if (v = S.stateNode, S = S.tag, S !== 5 && S !== 26 && S !== 27 || v === null || s === null || (S = Te(o, s), S != null && q.push(
              iu(o, S, v)
            )), it) break;
            o = o.return;
          }
          0 < q.length && (g = new m(
            g,
            B,
            null,
            a,
            b
          ), w.push({ event: g, listeners: q }));
        }
      }
      if ((l & 7) === 0) {
        t: {
          if (g = t === "mouseover" || t === "pointerover", m = t === "mouseout" || t === "pointerout", g && a !== $n && (B = a.relatedTarget || a.fromElement) && (qa(B) || B[Ha]))
            break t;
          if ((m || g) && (g = b.window === b ? b : (g = b.ownerDocument) ? g.defaultView || g.parentWindow : window, m ? (B = a.relatedTarget || a.toElement, m = h, B = B ? qa(B) : null, B !== null && (it = C(B), q = B.tag, B !== it || q !== 5 && q !== 27 && q !== 6) && (B = null)) : (m = null, B = h), m !== B)) {
            if (q = Df, S = "onMouseLeave", s = "onMouseEnter", o = "mouse", (t === "pointerout" || t === "pointerover") && (q = Nf, S = "onPointerLeave", s = "onPointerEnter", o = "pointer"), it = m == null ? g : Ee(m), v = B == null ? g : Ee(B), g = new q(
              S,
              o + "leave",
              m,
              a,
              b
            ), g.target = it, g.relatedTarget = v, S = null, qa(b) === h && (q = new q(
              s,
              o + "enter",
              B,
              a,
              b
            ), q.target = v, q.relatedTarget = it, S = q), it = S, m && B)
              l: {
                for (q = m, s = B, o = 0, v = q; v; v = ge(v))
                  o++;
                for (v = 0, S = s; S; S = ge(S))
                  v++;
                for (; 0 < o - v; )
                  q = ge(q), o--;
                for (; 0 < v - o; )
                  s = ge(s), v--;
                for (; o--; ) {
                  if (q === s || s !== null && q === s.alternate)
                    break l;
                  q = ge(q), s = ge(s);
                }
                q = null;
              }
            else q = null;
            m !== null && xs(
              w,
              g,
              m,
              q,
              !1
            ), B !== null && it !== null && xs(
              w,
              it,
              B,
              q,
              !0
            );
          }
        }
        t: {
          if (g = h ? Ee(h) : window, m = g.nodeName && g.nodeName.toLowerCase(), m === "select" || m === "input" && g.type === "file")
            var O = Xf;
          else if (Bf(g))
            if (Cf)
              O = g0;
            else {
              O = v0;
              var V = d0;
            }
          else
            m = g.nodeName, !m || m.toLowerCase() !== "input" || g.type !== "checkbox" && g.type !== "radio" ? h && Wn(h.elementType) && (O = Xf) : O = h0;
          if (O && (O = O(t, h))) {
            Gf(
              w,
              O,
              a,
              b
            );
            break t;
          }
          V && V(t, g, h), t === "focusout" && h && g.type === "number" && h.memoizedProps.value != null && Jn(g, "number", g.value);
        }
        switch (V = h ? Ee(h) : window, t) {
          case "focusin":
            (Bf(V) || V.contentEditable === "true") && (La = V, ri = h, Ne = null);
            break;
          case "focusout":
            Ne = ri = La = null;
            break;
          case "mousedown":
            oi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            oi = !1, Wf(w, a, b);
            break;
          case "selectionchange":
            if (y0) break;
          case "keydown":
          case "keyup":
            Wf(w, a, b);
        }
        var N;
        if (ni)
          t: {
            switch (t) {
              case "compositionstart":
                var j = "onCompositionStart";
                break t;
              case "compositionend":
                j = "onCompositionEnd";
                break t;
              case "compositionupdate":
                j = "onCompositionUpdate";
                break t;
            }
            j = void 0;
          }
        else
          Va ? jf(t, a) && (j = "onCompositionEnd") : t === "keydown" && a.keyCode === 229 && (j = "onCompositionStart");
        j && (Rf && a.locale !== "ko" && (Va || j !== "onCompositionStart" ? j === "onCompositionEnd" && Va && (N = _f()) : (Vl = b, ti = "value" in Vl ? Vl.value : Vl.textContent, Va = !0)), V = pn(h, j), 0 < V.length && (j = new Uf(
          j,
          t,
          null,
          a,
          b
        ), w.push({ event: j, listeners: V }), N ? j.data = N : (N = Yf(a), N !== null && (j.data = N)))), (N = c0 ? f0(t, a) : r0(t, a)) && (j = pn(h, "onBeforeInput"), 0 < j.length && (V = new Uf(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          b
        ), w.push({
          event: V,
          listeners: j
        }), V.data = N)), P0(
          w,
          t,
          h,
          a,
          b
        );
      }
      Ss(w, l);
    });
  }
  function iu(t, l, a) {
    return {
      instance: t,
      listener: l,
      currentTarget: a
    };
  }
  function pn(t, l) {
    for (var a = l + "Capture", e = []; t !== null; ) {
      var u = t, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = Te(t, a), u != null && e.unshift(
        iu(t, u, n)
      ), u = Te(t, l), u != null && e.push(
        iu(t, u, n)
      )), t.tag === 3) return e;
      t = t.return;
    }
    return [];
  }
  function ge(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function xs(t, l, a, e, u) {
    for (var n = l._reactName, i = []; a !== null && a !== e; ) {
      var c = a, f = c.alternate, h = c.stateNode;
      if (c = c.tag, f !== null && f === e) break;
      c !== 5 && c !== 26 && c !== 27 || h === null || (f = h, u ? (h = Te(a, n), h != null && i.unshift(
        iu(a, h, f)
      )) : u || (h = Te(a, n), h != null && i.push(
        iu(a, h, f)
      ))), a = a.return;
    }
    i.length !== 0 && t.push({ event: l, listeners: i });
  }
  var ev = /\r\n?/g, uv = /\u0000|\uFFFD/g;
  function Es(t) {
    return (typeof t == "string" ? t : "" + t).replace(ev, `
`).replace(uv, "");
  }
  function Ts(t, l) {
    return l = Es(l), Es(t) === l;
  }
  function Sn() {
  }
  function nt(t, l, a, e, u, n) {
    switch (a) {
      case "children":
        typeof e == "string" ? l === "body" || l === "textarea" && e === "" || Ca(t, e) : (typeof e == "number" || typeof e == "bigint") && l !== "body" && Ca(t, "" + e);
        break;
      case "className":
        Tu(t, "class", e);
        break;
      case "tabIndex":
        Tu(t, "tabindex", e);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Tu(t, a, e);
        break;
      case "style":
        Af(t, e, n);
        break;
      case "data":
        if (l !== "object") {
          Tu(t, "data", e);
          break;
        }
      case "src":
      case "href":
        if (e === "" && (l !== "a" || a !== "href")) {
          t.removeAttribute(a);
          break;
        }
        if (e == null || typeof e == "function" || typeof e == "symbol" || typeof e == "boolean") {
          t.removeAttribute(a);
          break;
        }
        e = Mu("" + e), t.setAttribute(a, e);
        break;
      case "action":
      case "formAction":
        if (typeof e == "function") {
          t.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (a === "formAction" ? (l !== "input" && nt(t, l, "name", u.name, u, null), nt(
            t,
            l,
            "formEncType",
            u.formEncType,
            u,
            null
          ), nt(
            t,
            l,
            "formMethod",
            u.formMethod,
            u,
            null
          ), nt(
            t,
            l,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (nt(t, l, "encType", u.encType, u, null), nt(t, l, "method", u.method, u, null), nt(t, l, "target", u.target, u, null)));
        if (e == null || typeof e == "symbol" || typeof e == "boolean") {
          t.removeAttribute(a);
          break;
        }
        e = Mu("" + e), t.setAttribute(a, e);
        break;
      case "onClick":
        e != null && (t.onclick = Sn);
        break;
      case "onScroll":
        e != null && k("scroll", t);
        break;
      case "onScrollEnd":
        e != null && k("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (e != null) {
          if (typeof e != "object" || !("__html" in e))
            throw Error(d(61));
          if (a = e.__html, a != null) {
            if (u.children != null) throw Error(d(60));
            t.innerHTML = a;
          }
        }
        break;
      case "multiple":
        t.multiple = e && typeof e != "function" && typeof e != "symbol";
        break;
      case "muted":
        t.muted = e && typeof e != "function" && typeof e != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (e == null || typeof e == "function" || typeof e == "boolean" || typeof e == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        a = Mu("" + e), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        e != null && typeof e != "function" && typeof e != "symbol" ? t.setAttribute(a, "" + e) : t.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        e && typeof e != "function" && typeof e != "symbol" ? t.setAttribute(a, "") : t.removeAttribute(a);
        break;
      case "capture":
      case "download":
        e === !0 ? t.setAttribute(a, "") : e !== !1 && e != null && typeof e != "function" && typeof e != "symbol" ? t.setAttribute(a, e) : t.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        e != null && typeof e != "function" && typeof e != "symbol" && !isNaN(e) && 1 <= e ? t.setAttribute(a, e) : t.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        e == null || typeof e == "function" || typeof e == "symbol" || isNaN(e) ? t.removeAttribute(a) : t.setAttribute(a, e);
        break;
      case "popover":
        k("beforetoggle", t), k("toggle", t), Eu(t, "popover", e);
        break;
      case "xlinkActuate":
        zl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          e
        );
        break;
      case "xlinkArcrole":
        zl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          e
        );
        break;
      case "xlinkRole":
        zl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          e
        );
        break;
      case "xlinkShow":
        zl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          e
        );
        break;
      case "xlinkTitle":
        zl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          e
        );
        break;
      case "xlinkType":
        zl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          e
        );
        break;
      case "xmlBase":
        zl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          e
        );
        break;
      case "xmlLang":
        zl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          e
        );
        break;
      case "xmlSpace":
        zl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          e
        );
        break;
      case "is":
        Eu(t, "is", e);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = Hd.get(a) || a, Eu(t, a, e));
    }
  }
  function Rc(t, l, a, e, u, n) {
    switch (a) {
      case "style":
        Af(t, e, n);
        break;
      case "dangerouslySetInnerHTML":
        if (e != null) {
          if (typeof e != "object" || !("__html" in e))
            throw Error(d(61));
          if (a = e.__html, a != null) {
            if (u.children != null) throw Error(d(60));
            t.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof e == "string" ? Ca(t, e) : (typeof e == "number" || typeof e == "bigint") && Ca(t, "" + e);
        break;
      case "onScroll":
        e != null && k("scroll", t);
        break;
      case "onScrollEnd":
        e != null && k("scrollend", t);
        break;
      case "onClick":
        e != null && (t.onclick = Sn);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!hf.hasOwnProperty(a))
          t: {
            if (a[0] === "o" && a[1] === "n" && (u = a.endsWith("Capture"), l = a.slice(2, u ? a.length - 7 : void 0), n = t[Gt] || null, n = n != null ? n[a] : null, typeof n == "function" && t.removeEventListener(l, n, u), typeof e == "function")) {
              typeof n != "function" && n !== null && (a in t ? t[a] = null : t.hasAttribute(a) && t.removeAttribute(a)), t.addEventListener(l, e, u);
              break t;
            }
            a in t ? t[a] = e : e === !0 ? t.setAttribute(a, "") : Eu(t, a, e);
          }
    }
  }
  function _t(t, l, a) {
    switch (l) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        k("error", t), k("load", t);
        var e = !1, u = !1, n;
        for (n in a)
          if (a.hasOwnProperty(n)) {
            var i = a[n];
            if (i != null)
              switch (n) {
                case "src":
                  e = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(d(137, l));
                default:
                  nt(t, l, n, i, a, null);
              }
          }
        u && nt(t, l, "srcSet", a.srcSet, a, null), e && nt(t, l, "src", a.src, a, null);
        return;
      case "input":
        k("invalid", t);
        var c = n = i = u = null, f = null, h = null;
        for (e in a)
          if (a.hasOwnProperty(e)) {
            var b = a[e];
            if (b != null)
              switch (e) {
                case "name":
                  u = b;
                  break;
                case "type":
                  i = b;
                  break;
                case "checked":
                  f = b;
                  break;
                case "defaultChecked":
                  h = b;
                  break;
                case "value":
                  n = b;
                  break;
                case "defaultValue":
                  c = b;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (b != null)
                    throw Error(d(137, l));
                  break;
                default:
                  nt(t, l, e, b, a, null);
              }
          }
        wf(
          t,
          n,
          c,
          f,
          h,
          i,
          u,
          !1
        ), Au(t);
        return;
      case "select":
        k("invalid", t), e = i = n = null;
        for (u in a)
          if (a.hasOwnProperty(u) && (c = a[u], c != null))
            switch (u) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                e = c;
              default:
                nt(t, l, u, c, a, null);
            }
        l = n, a = i, t.multiple = !!e, l != null ? Xa(t, !!e, l, !1) : a != null && Xa(t, !!e, a, !0);
        return;
      case "textarea":
        k("invalid", t), n = u = e = null;
        for (i in a)
          if (a.hasOwnProperty(i) && (c = a[i], c != null))
            switch (i) {
              case "value":
                e = c;
                break;
              case "defaultValue":
                u = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(d(91));
                break;
              default:
                nt(t, l, i, c, a, null);
            }
        Ef(t, e, u, n), Au(t);
        return;
      case "option":
        for (f in a)
          if (a.hasOwnProperty(f) && (e = a[f], e != null))
            switch (f) {
              case "selected":
                t.selected = e && typeof e != "function" && typeof e != "symbol";
                break;
              default:
                nt(t, l, f, e, a, null);
            }
        return;
      case "dialog":
        k("beforetoggle", t), k("toggle", t), k("cancel", t), k("close", t);
        break;
      case "iframe":
      case "object":
        k("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < nu.length; e++)
          k(nu[e], t);
        break;
      case "image":
        k("error", t), k("load", t);
        break;
      case "details":
        k("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        k("error", t), k("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (h in a)
          if (a.hasOwnProperty(h) && (e = a[h], e != null))
            switch (h) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(d(137, l));
              default:
                nt(t, l, h, e, a, null);
            }
        return;
      default:
        if (Wn(l)) {
          for (b in a)
            a.hasOwnProperty(b) && (e = a[b], e !== void 0 && Rc(
              t,
              l,
              b,
              e,
              a,
              void 0
            ));
          return;
        }
    }
    for (c in a)
      a.hasOwnProperty(c) && (e = a[c], e != null && nt(t, l, c, e, a, null));
  }
  function nv(t, l, a, e) {
    switch (l) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null, n = null, i = null, c = null, f = null, h = null, b = null;
        for (m in a) {
          var w = a[m];
          if (a.hasOwnProperty(m) && w != null)
            switch (m) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = w;
              default:
                e.hasOwnProperty(m) || nt(t, l, m, null, e, w);
            }
        }
        for (var g in e) {
          var m = e[g];
          if (w = a[g], e.hasOwnProperty(g) && (m != null || w != null))
            switch (g) {
              case "type":
                n = m;
                break;
              case "name":
                u = m;
                break;
              case "checked":
                h = m;
                break;
              case "defaultChecked":
                b = m;
                break;
              case "value":
                i = m;
                break;
              case "defaultValue":
                c = m;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (m != null)
                  throw Error(d(137, l));
                break;
              default:
                m !== w && nt(
                  t,
                  l,
                  g,
                  m,
                  e,
                  w
                );
            }
        }
        Kn(
          t,
          i,
          c,
          f,
          h,
          b,
          n,
          u
        );
        return;
      case "select":
        m = i = c = g = null;
        for (n in a)
          if (f = a[n], a.hasOwnProperty(n) && f != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                m = f;
              default:
                e.hasOwnProperty(n) || nt(
                  t,
                  l,
                  n,
                  null,
                  e,
                  f
                );
            }
        for (u in e)
          if (n = e[u], f = a[u], e.hasOwnProperty(u) && (n != null || f != null))
            switch (u) {
              case "value":
                g = n;
                break;
              case "defaultValue":
                c = n;
                break;
              case "multiple":
                i = n;
              default:
                n !== f && nt(
                  t,
                  l,
                  u,
                  n,
                  e,
                  f
                );
            }
        l = c, a = i, e = m, g != null ? Xa(t, !!a, g, !1) : !!e != !!a && (l != null ? Xa(t, !!a, l, !0) : Xa(t, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        m = g = null;
        for (c in a)
          if (u = a[c], a.hasOwnProperty(c) && u != null && !e.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                nt(t, l, c, null, e, u);
            }
        for (i in e)
          if (u = e[i], n = a[i], e.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                g = u;
                break;
              case "defaultValue":
                m = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(d(91));
                break;
              default:
                u !== n && nt(t, l, i, u, e, n);
            }
        xf(t, g, m);
        return;
      case "option":
        for (var B in a)
          if (g = a[B], a.hasOwnProperty(B) && g != null && !e.hasOwnProperty(B))
            switch (B) {
              case "selected":
                t.selected = !1;
                break;
              default:
                nt(
                  t,
                  l,
                  B,
                  null,
                  e,
                  g
                );
            }
        for (f in e)
          if (g = e[f], m = a[f], e.hasOwnProperty(f) && g !== m && (g != null || m != null))
            switch (f) {
              case "selected":
                t.selected = g && typeof g != "function" && typeof g != "symbol";
                break;
              default:
                nt(
                  t,
                  l,
                  f,
                  g,
                  e,
                  m
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var q in a)
          g = a[q], a.hasOwnProperty(q) && g != null && !e.hasOwnProperty(q) && nt(t, l, q, null, e, g);
        for (h in e)
          if (g = e[h], m = a[h], e.hasOwnProperty(h) && g !== m && (g != null || m != null))
            switch (h) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (g != null)
                  throw Error(d(137, l));
                break;
              default:
                nt(
                  t,
                  l,
                  h,
                  g,
                  e,
                  m
                );
            }
        return;
      default:
        if (Wn(l)) {
          for (var it in a)
            g = a[it], a.hasOwnProperty(it) && g !== void 0 && !e.hasOwnProperty(it) && Rc(
              t,
              l,
              it,
              void 0,
              e,
              g
            );
          for (b in e)
            g = e[b], m = a[b], !e.hasOwnProperty(b) || g === m || g === void 0 && m === void 0 || Rc(
              t,
              l,
              b,
              g,
              e,
              m
            );
          return;
        }
    }
    for (var s in a)
      g = a[s], a.hasOwnProperty(s) && g != null && !e.hasOwnProperty(s) && nt(t, l, s, null, e, g);
    for (w in e)
      g = e[w], m = a[w], !e.hasOwnProperty(w) || g === m || g == null && m == null || nt(t, l, w, g, e, m);
  }
  var Hc = null, qc = null;
  function wn(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function As(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function zs(t, l) {
    if (t === 0)
      switch (l) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && l === "foreignObject" ? 0 : t;
  }
  function jc(t, l) {
    return t === "textarea" || t === "noscript" || typeof l.children == "string" || typeof l.children == "number" || typeof l.children == "bigint" || typeof l.dangerouslySetInnerHTML == "object" && l.dangerouslySetInnerHTML !== null && l.dangerouslySetInnerHTML.__html != null;
  }
  var Yc = null;
  function iv() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Yc ? !1 : (Yc = t, !0) : (Yc = null, !1);
  }
  var Ms = typeof setTimeout == "function" ? setTimeout : void 0, cv = typeof clearTimeout == "function" ? clearTimeout : void 0, _s = typeof Promise == "function" ? Promise : void 0, fv = typeof queueMicrotask == "function" ? queueMicrotask : typeof _s < "u" ? function(t) {
    return _s.resolve(null).then(t).catch(rv);
  } : Ms;
  function rv(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function ia(t) {
    return t === "head";
  }
  function Os(t, l) {
    var a = l, e = 0, u = 0;
    do {
      var n = a.nextSibling;
      if (t.removeChild(a), n && n.nodeType === 8)
        if (a = n.data, a === "/$") {
          if (0 < e && 8 > e) {
            a = e;
            var i = t.ownerDocument;
            if (a & 1 && cu(i.documentElement), a & 2 && cu(i.body), a & 4)
              for (a = i.head, cu(a), i = a.firstChild; i; ) {
                var c = i.nextSibling, f = i.nodeName;
                i[xe] || f === "SCRIPT" || f === "STYLE" || f === "LINK" && i.rel.toLowerCase() === "stylesheet" || a.removeChild(i), i = c;
              }
          }
          if (u === 0) {
            t.removeChild(n), gu(l);
            return;
          }
          u--;
        } else
          a === "$" || a === "$?" || a === "$!" ? u++ : e = a.charCodeAt(0) - 48;
      else e = 0;
      a = n;
    } while (a);
    gu(l);
  }
  function Bc(t) {
    var l = t.firstChild;
    for (l && l.nodeType === 10 && (l = l.nextSibling); l; ) {
      var a = l;
      switch (l = l.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Bc(a), Zn(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(a);
    }
  }
  function ov(t, l, a, e) {
    for (; t.nodeType === 1; ) {
      var u = a;
      if (t.nodeName.toLowerCase() !== l.toLowerCase()) {
        if (!e && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (e) {
        if (!t[xe])
          switch (l) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (n = t.getAttribute("rel"), n === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || t.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || t.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (n = t.getAttribute("src"), (n !== (u.src == null ? null : u.src) || t.getAttribute("type") !== (u.type == null ? null : u.type) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (l === "input" && t.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && t.getAttribute("name") === n)
          return t;
      } else return t;
      if (t = ml(t.nextSibling), t === null) break;
    }
    return null;
  }
  function sv(t, l, a) {
    if (l === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !a || (t = ml(t.nextSibling), t === null)) return null;
    return t;
  }
  function Gc(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState === "complete";
  }
  function dv(t, l) {
    var a = t.ownerDocument;
    if (t.data !== "$?" || a.readyState === "complete")
      l();
    else {
      var e = function() {
        l(), a.removeEventListener("DOMContentLoaded", e);
      };
      a.addEventListener("DOMContentLoaded", e), t._reactRetry = e;
    }
  }
  function ml(t) {
    for (; t != null; t = t.nextSibling) {
      var l = t.nodeType;
      if (l === 1 || l === 3) break;
      if (l === 8) {
        if (l = t.data, l === "$" || l === "$!" || l === "$?" || l === "F!" || l === "F")
          break;
        if (l === "/$") return null;
      }
    }
    return t;
  }
  var Xc = null;
  function Ds(t) {
    t = t.previousSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "$" || a === "$!" || a === "$?") {
          if (l === 0) return t;
          l--;
        } else a === "/$" && l++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Us(t, l, a) {
    switch (l = wn(a), t) {
      case "html":
        if (t = l.documentElement, !t) throw Error(d(452));
        return t;
      case "head":
        if (t = l.head, !t) throw Error(d(453));
        return t;
      case "body":
        if (t = l.body, !t) throw Error(d(454));
        return t;
      default:
        throw Error(d(451));
    }
  }
  function cu(t) {
    for (var l = t.attributes; l.length; )
      t.removeAttributeNode(l[0]);
    Zn(t);
  }
  var sl = /* @__PURE__ */ new Map(), Ns = /* @__PURE__ */ new Set();
  function xn(t) {
    return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Xl = z.d;
  z.d = {
    f: vv,
    r: hv,
    D: gv,
    C: mv,
    L: yv,
    m: bv,
    X: Sv,
    S: pv,
    M: wv
  };
  function vv() {
    var t = Xl.f(), l = vn();
    return t || l;
  }
  function hv(t) {
    var l = ja(t);
    l !== null && l.tag === 5 && l.type === "form" ? Fr(l) : Xl.r(t);
  }
  var me = typeof document > "u" ? null : document;
  function Rs(t, l, a) {
    var e = me;
    if (e && typeof l == "string" && l) {
      var u = ul(l);
      u = 'link[rel="' + t + '"][href="' + u + '"]', typeof a == "string" && (u += '[crossorigin="' + a + '"]'), Ns.has(u) || (Ns.add(u), t = { rel: t, crossOrigin: a, href: l }, e.querySelector(u) === null && (l = e.createElement("link"), _t(l, "link", t), xt(l), e.head.appendChild(l)));
    }
  }
  function gv(t) {
    Xl.D(t), Rs("dns-prefetch", t, null);
  }
  function mv(t, l) {
    Xl.C(t, l), Rs("preconnect", t, l);
  }
  function yv(t, l, a) {
    Xl.L(t, l, a);
    var e = me;
    if (e && t && l) {
      var u = 'link[rel="preload"][as="' + ul(l) + '"]';
      l === "image" && a && a.imageSrcSet ? (u += '[imagesrcset="' + ul(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (u += '[imagesizes="' + ul(
        a.imageSizes
      ) + '"]')) : u += '[href="' + ul(t) + '"]';
      var n = u;
      switch (l) {
        case "style":
          n = ye(t);
          break;
        case "script":
          n = be(t);
      }
      sl.has(n) || (t = _(
        {
          rel: "preload",
          href: l === "image" && a && a.imageSrcSet ? void 0 : t,
          as: l
        },
        a
      ), sl.set(n, t), e.querySelector(u) !== null || l === "style" && e.querySelector(fu(n)) || l === "script" && e.querySelector(ru(n)) || (l = e.createElement("link"), _t(l, "link", t), xt(l), e.head.appendChild(l)));
    }
  }
  function bv(t, l) {
    Xl.m(t, l);
    var a = me;
    if (a && t) {
      var e = l && typeof l.as == "string" ? l.as : "script", u = 'link[rel="modulepreload"][as="' + ul(e) + '"][href="' + ul(t) + '"]', n = u;
      switch (e) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = be(t);
      }
      if (!sl.has(n) && (t = _({ rel: "modulepreload", href: t }, l), sl.set(n, t), a.querySelector(u) === null)) {
        switch (e) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(ru(n)))
              return;
        }
        e = a.createElement("link"), _t(e, "link", t), xt(e), a.head.appendChild(e);
      }
    }
  }
  function pv(t, l, a) {
    Xl.S(t, l, a);
    var e = me;
    if (e && t) {
      var u = Ya(e).hoistableStyles, n = ye(t);
      l = l || "default";
      var i = u.get(n);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = e.querySelector(
          fu(n)
        ))
          c.loading = 5;
        else {
          t = _(
            { rel: "stylesheet", href: t, "data-precedence": l },
            a
          ), (a = sl.get(n)) && Cc(t, a);
          var f = i = e.createElement("link");
          xt(f), _t(f, "link", t), f._p = new Promise(function(h, b) {
            f.onload = h, f.onerror = b;
          }), f.addEventListener("load", function() {
            c.loading |= 1;
          }), f.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, En(i, l, e);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: c
        }, u.set(n, i);
      }
    }
  }
  function Sv(t, l) {
    Xl.X(t, l);
    var a = me;
    if (a && t) {
      var e = Ya(a).hoistableScripts, u = be(t), n = e.get(u);
      n || (n = a.querySelector(ru(u)), n || (t = _({ src: t, async: !0 }, l), (l = sl.get(u)) && Qc(t, l), n = a.createElement("script"), xt(n), _t(n, "link", t), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, e.set(u, n));
    }
  }
  function wv(t, l) {
    Xl.M(t, l);
    var a = me;
    if (a && t) {
      var e = Ya(a).hoistableScripts, u = be(t), n = e.get(u);
      n || (n = a.querySelector(ru(u)), n || (t = _({ src: t, async: !0, type: "module" }, l), (l = sl.get(u)) && Qc(t, l), n = a.createElement("script"), xt(n), _t(n, "link", t), a.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, e.set(u, n));
    }
  }
  function Hs(t, l, a, e) {
    var u = (u = G.current) ? xn(u) : null;
    if (!u) throw Error(d(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (l = ye(a.href), a = Ya(
          u
        ).hoistableStyles, e = a.get(l), e || (e = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, a.set(l, e)), e) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          t = ye(a.href);
          var n = Ya(
            u
          ).hoistableStyles, i = n.get(t);
          if (i || (u = u.ownerDocument || u, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(t, i), (n = u.querySelector(
            fu(t)
          )) && !n._p && (i.instance = n, i.state.loading = 5), sl.has(t) || (a = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, sl.set(t, a), n || xv(
            u,
            t,
            a,
            i.state
          ))), l && e === null)
            throw Error(d(528, ""));
          return i;
        }
        if (l && e !== null)
          throw Error(d(529, ""));
        return null;
      case "script":
        return l = a.async, a = a.src, typeof a == "string" && l && typeof l != "function" && typeof l != "symbol" ? (l = be(a), a = Ya(
          u
        ).hoistableScripts, e = a.get(l), e || (e = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, a.set(l, e)), e) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(d(444, t));
    }
  }
  function ye(t) {
    return 'href="' + ul(t) + '"';
  }
  function fu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function qs(t) {
    return _({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function xv(t, l, a, e) {
    t.querySelector('link[rel="preload"][as="style"][' + l + "]") ? e.loading = 1 : (l = t.createElement("link"), e.preload = l, l.addEventListener("load", function() {
      return e.loading |= 1;
    }), l.addEventListener("error", function() {
      return e.loading |= 2;
    }), _t(l, "link", a), xt(l), t.head.appendChild(l));
  }
  function be(t) {
    return '[src="' + ul(t) + '"]';
  }
  function ru(t) {
    return "script[async]" + t;
  }
  function js(t, l, a) {
    if (l.count++, l.instance === null)
      switch (l.type) {
        case "style":
          var e = t.querySelector(
            'style[data-href~="' + ul(a.href) + '"]'
          );
          if (e)
            return l.instance = e, xt(e), e;
          var u = _({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return e = (t.ownerDocument || t).createElement(
            "style"
          ), xt(e), _t(e, "style", u), En(e, a.precedence, t), l.instance = e;
        case "stylesheet":
          u = ye(a.href);
          var n = t.querySelector(
            fu(u)
          );
          if (n)
            return l.state.loading |= 4, l.instance = n, xt(n), n;
          e = qs(a), (u = sl.get(u)) && Cc(e, u), n = (t.ownerDocument || t).createElement("link"), xt(n);
          var i = n;
          return i._p = new Promise(function(c, f) {
            i.onload = c, i.onerror = f;
          }), _t(n, "link", e), l.state.loading |= 4, En(n, a.precedence, t), l.instance = n;
        case "script":
          return n = be(a.src), (u = t.querySelector(
            ru(n)
          )) ? (l.instance = u, xt(u), u) : (e = a, (u = sl.get(n)) && (e = _({}, a), Qc(e, u)), t = t.ownerDocument || t, u = t.createElement("script"), xt(u), _t(u, "link", e), t.head.appendChild(u), l.instance = u);
        case "void":
          return null;
        default:
          throw Error(d(443, l.type));
      }
    else
      l.type === "stylesheet" && (l.state.loading & 4) === 0 && (e = l.instance, l.state.loading |= 4, En(e, a.precedence, t));
    return l.instance;
  }
  function En(t, l, a) {
    for (var e = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = e.length ? e[e.length - 1] : null, n = u, i = 0; i < e.length; i++) {
      var c = e[i];
      if (c.dataset.precedence === l) n = c;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(t, n.nextSibling) : (l = a.nodeType === 9 ? a.head : a, l.insertBefore(t, l.firstChild));
  }
  function Cc(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.title == null && (t.title = l.title);
  }
  function Qc(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.integrity == null && (t.integrity = l.integrity);
  }
  var Tn = null;
  function Ys(t, l, a) {
    if (Tn === null) {
      var e = /* @__PURE__ */ new Map(), u = Tn = /* @__PURE__ */ new Map();
      u.set(a, e);
    } else
      u = Tn, e = u.get(a), e || (e = /* @__PURE__ */ new Map(), u.set(a, e));
    if (e.has(t)) return e;
    for (e.set(t, null), a = a.getElementsByTagName(t), u = 0; u < a.length; u++) {
      var n = a[u];
      if (!(n[xe] || n[Rt] || t === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(l) || "";
        i = t + i;
        var c = e.get(i);
        c ? c.push(n) : e.set(i, [n]);
      }
    }
    return e;
  }
  function Bs(t, l, a) {
    t = t.ownerDocument || t, t.head.insertBefore(
      a,
      l === "title" ? t.querySelector("head > title") : null
    );
  }
  function Ev(t, l, a) {
    if (a === 1 || l.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof l.precedence != "string" || typeof l.href != "string" || l.href === "")
          break;
        return !0;
      case "link":
        if (typeof l.rel != "string" || typeof l.href != "string" || l.href === "" || l.onLoad || l.onError)
          break;
        switch (l.rel) {
          case "stylesheet":
            return t = l.disabled, typeof l.precedence == "string" && t == null;
          default:
            return !0;
        }
      case "script":
        if (l.async && typeof l.async != "function" && typeof l.async != "symbol" && !l.onLoad && !l.onError && l.src && typeof l.src == "string")
          return !0;
    }
    return !1;
  }
  function Gs(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  var ou = null;
  function Tv() {
  }
  function Av(t, l, a) {
    if (ou === null) throw Error(d(475));
    var e = ou;
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var u = ye(a.href), n = t.querySelector(
          fu(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = An.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = n, xt(n);
          return;
        }
        n = t.ownerDocument || t, a = qs(a), (u = sl.get(u)) && Cc(a, u), n = n.createElement("link"), xt(n);
        var i = n;
        i._p = new Promise(function(c, f) {
          i.onload = c, i.onerror = f;
        }), _t(n, "link", a), l.instance = n;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = An.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  function zv() {
    if (ou === null) throw Error(d(475));
    var t = ou;
    return t.stylesheets && t.count === 0 && Zc(t, t.stylesheets), 0 < t.count ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Zc(t, t.stylesheets), t.unsuspend) {
          var e = t.unsuspend;
          t.unsuspend = null, e();
        }
      }, 6e4);
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a);
      };
    } : null;
  }
  function An() {
    if (this.count--, this.count === 0) {
      if (this.stylesheets) Zc(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        this.unsuspend = null, t();
      }
    }
  }
  var zn = null;
  function Zc(t, l) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, zn = /* @__PURE__ */ new Map(), l.forEach(Mv, t), zn = null, An.call(t));
  }
  function Mv(t, l) {
    if (!(l.state.loading & 4)) {
      var a = zn.get(t);
      if (a) var e = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), zn.set(t, a);
        for (var u = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (a.set(i.dataset.precedence, i), e = i);
        }
        e && a.set(null, e);
      }
      u = l.instance, i = u.getAttribute("data-precedence"), n = a.get(i) || e, n === e && a.set(null, u), a.set(i, u), this.count++, e = An.bind(this), u.addEventListener("load", e), u.addEventListener("error", e), n ? n.parentNode.insertBefore(u, n.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(u, t.firstChild)), l.state.loading |= 4;
    }
  }
  var su = {
    $$typeof: Dt,
    Provider: null,
    Consumer: null,
    _currentValue: Y,
    _currentValue2: Y,
    _threadCount: 0
  };
  function _v(t, l, a, e, u, n, i, c) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Gn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Gn(0), this.hiddenUpdates = Gn(null), this.identifierPrefix = e, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Xs(t, l, a, e, u, n, i, c, f, h, b, w) {
    return t = new _v(
      t,
      l,
      a,
      i,
      c,
      f,
      h,
      w
    ), l = 1, n === !0 && (l |= 24), n = Ft(3, null, null, l), t.current = n, n.stateNode = t, l = Ti(), l.refCount++, t.pooledCache = l, l.refCount++, n.memoizedState = {
      element: e,
      isDehydrated: a,
      cache: l
    }, _i(n), t;
  }
  function Cs(t) {
    return t ? (t = Wa, t) : Wa;
  }
  function Qs(t, l, a, e, u, n) {
    u = Cs(u), e.context === null ? e.context = u : e.pendingContext = u, e = Kl(l), e.payload = { element: a }, n = n === void 0 ? null : n, n !== null && (e.callback = n), a = Jl(t, e, l), a !== null && (al(a, t, l), Ce(a, t, l));
  }
  function Zs(t, l) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var a = t.retryLane;
      t.retryLane = a !== 0 && a < l ? a : l;
    }
  }
  function Vc(t, l) {
    Zs(t, l), (t = t.alternate) && Zs(t, l);
  }
  function Vs(t) {
    if (t.tag === 13) {
      var l = Ja(t, 67108864);
      l !== null && al(l, t, 67108864), Vc(t, 67108864);
    }
  }
  var Mn = !0;
  function Ov(t, l, a, e) {
    var u = p.T;
    p.T = null;
    var n = z.p;
    try {
      z.p = 2, Lc(t, l, a, e);
    } finally {
      z.p = n, p.T = u;
    }
  }
  function Dv(t, l, a, e) {
    var u = p.T;
    p.T = null;
    var n = z.p;
    try {
      z.p = 8, Lc(t, l, a, e);
    } finally {
      z.p = n, p.T = u;
    }
  }
  function Lc(t, l, a, e) {
    if (Mn) {
      var u = kc(e);
      if (u === null)
        Nc(
          t,
          l,
          e,
          _n,
          a
        ), ks(t, e);
      else if (Nv(
        u,
        t,
        l,
        a,
        e
      ))
        e.stopPropagation();
      else if (ks(t, e), l & 4 && -1 < Uv.indexOf(t)) {
        for (; u !== null; ) {
          var n = ja(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = ga(n.pendingLanes);
                  if (i !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var f = 1 << 31 - Wt(i);
                      c.entanglements[1] |= f, i &= ~f;
                    }
                    El(n), (at & 6) === 0 && (sn = bl() + 500, uu(0));
                  }
                }
                break;
              case 13:
                c = Ja(n, 2), c !== null && al(c, n, 2), vn(), Vc(n, 2);
            }
          if (n = kc(e), n === null && Nc(
            t,
            l,
            e,
            _n,
            a
          ), n === u) break;
          u = n;
        }
        u !== null && e.stopPropagation();
      } else
        Nc(
          t,
          l,
          e,
          null,
          a
        );
    }
  }
  function kc(t) {
    return t = Fn(t), Kc(t);
  }
  var _n = null;
  function Kc(t) {
    if (_n = null, t = qa(t), t !== null) {
      var l = C(t);
      if (l === null) t = null;
      else {
        var a = l.tag;
        if (a === 13) {
          if (t = lt(l), t !== null) return t;
          t = null;
        } else if (a === 3) {
          if (l.stateNode.current.memoizedState.isDehydrated)
            return l.tag === 3 ? l.stateNode.containerInfo : null;
          t = null;
        } else l !== t && (t = null);
      }
    }
    return _n = t, null;
  }
  function Ls(t) {
    switch (t) {
      case "beforetoggle":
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
      case "toggle":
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
        return 2;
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
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (md()) {
          case ef:
            return 2;
          case uf:
            return 8;
          case pu:
          case yd:
            return 32;
          case nf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Jc = !1, ca = null, fa = null, ra = null, du = /* @__PURE__ */ new Map(), vu = /* @__PURE__ */ new Map(), oa = [], Uv = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function ks(t, l) {
    switch (t) {
      case "focusin":
      case "focusout":
        ca = null;
        break;
      case "dragenter":
      case "dragleave":
        fa = null;
        break;
      case "mouseover":
      case "mouseout":
        ra = null;
        break;
      case "pointerover":
      case "pointerout":
        du.delete(l.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        vu.delete(l.pointerId);
    }
  }
  function hu(t, l, a, e, u, n) {
    return t === null || t.nativeEvent !== n ? (t = {
      blockedOn: l,
      domEventName: a,
      eventSystemFlags: e,
      nativeEvent: n,
      targetContainers: [u]
    }, l !== null && (l = ja(l), l !== null && Vs(l)), t) : (t.eventSystemFlags |= e, l = t.targetContainers, u !== null && l.indexOf(u) === -1 && l.push(u), t);
  }
  function Nv(t, l, a, e, u) {
    switch (l) {
      case "focusin":
        return ca = hu(
          ca,
          t,
          l,
          a,
          e,
          u
        ), !0;
      case "dragenter":
        return fa = hu(
          fa,
          t,
          l,
          a,
          e,
          u
        ), !0;
      case "mouseover":
        return ra = hu(
          ra,
          t,
          l,
          a,
          e,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return du.set(
          n,
          hu(
            du.get(n) || null,
            t,
            l,
            a,
            e,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, vu.set(
          n,
          hu(
            vu.get(n) || null,
            t,
            l,
            a,
            e,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Ks(t) {
    var l = qa(t.target);
    if (l !== null) {
      var a = C(l);
      if (a !== null) {
        if (l = a.tag, l === 13) {
          if (l = lt(a), l !== null) {
            t.blockedOn = l, Ad(t.priority, function() {
              if (a.tag === 13) {
                var e = ll();
                e = Xn(e);
                var u = Ja(a, e);
                u !== null && al(u, a, e), Vc(a, e);
              }
            });
            return;
          }
        } else if (l === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function On(t) {
    if (t.blockedOn !== null) return !1;
    for (var l = t.targetContainers; 0 < l.length; ) {
      var a = kc(t.nativeEvent);
      if (a === null) {
        a = t.nativeEvent;
        var e = new a.constructor(
          a.type,
          a
        );
        $n = e, a.target.dispatchEvent(e), $n = null;
      } else
        return l = ja(a), l !== null && Vs(l), t.blockedOn = a, !1;
      l.shift();
    }
    return !0;
  }
  function Js(t, l, a) {
    On(t) && a.delete(l);
  }
  function Rv() {
    Jc = !1, ca !== null && On(ca) && (ca = null), fa !== null && On(fa) && (fa = null), ra !== null && On(ra) && (ra = null), du.forEach(Js), vu.forEach(Js);
  }
  function Dn(t, l) {
    t.blockedOn === l && (t.blockedOn = null, Jc || (Jc = !0, y.unstable_scheduleCallback(
      y.unstable_NormalPriority,
      Rv
    )));
  }
  var Un = null;
  function Ws(t) {
    Un !== t && (Un = t, y.unstable_scheduleCallback(
      y.unstable_NormalPriority,
      function() {
        Un === t && (Un = null);
        for (var l = 0; l < t.length; l += 3) {
          var a = t[l], e = t[l + 1], u = t[l + 2];
          if (typeof e != "function") {
            if (Kc(e || a) === null)
              continue;
            break;
          }
          var n = ja(a);
          n !== null && (t.splice(l, 3), l -= 3, Ki(
            n,
            {
              pending: !0,
              data: u,
              method: a.method,
              action: e
            },
            e,
            u
          ));
        }
      }
    ));
  }
  function gu(t) {
    function l(f) {
      return Dn(f, t);
    }
    ca !== null && Dn(ca, t), fa !== null && Dn(fa, t), ra !== null && Dn(ra, t), du.forEach(l), vu.forEach(l);
    for (var a = 0; a < oa.length; a++) {
      var e = oa[a];
      e.blockedOn === t && (e.blockedOn = null);
    }
    for (; 0 < oa.length && (a = oa[0], a.blockedOn === null); )
      Ks(a), a.blockedOn === null && oa.shift();
    if (a = (t.ownerDocument || t).$$reactFormReplay, a != null)
      for (e = 0; e < a.length; e += 3) {
        var u = a[e], n = a[e + 1], i = u[Gt] || null;
        if (typeof n == "function")
          i || Ws(a);
        else if (i) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[Gt] || null)
              c = i.formAction;
            else if (Kc(u) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? a[e + 1] = c : (a.splice(e, 3), e -= 3), Ws(a);
        }
      }
  }
  function Wc(t) {
    this._internalRoot = t;
  }
  Nn.prototype.render = Wc.prototype.render = function(t) {
    var l = this._internalRoot;
    if (l === null) throw Error(d(409));
    var a = l.current, e = ll();
    Qs(a, e, t, l, null, null);
  }, Nn.prototype.unmount = Wc.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var l = t.containerInfo;
      Qs(t.current, 2, null, t, null, null), vn(), l[Ha] = null;
    }
  };
  function Nn(t) {
    this._internalRoot = t;
  }
  Nn.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var l = sf();
      t = { blockedOn: null, target: t, priority: l };
      for (var a = 0; a < oa.length && l !== 0 && l < oa[a].priority; a++) ;
      oa.splice(a, 0, t), a === 0 && Ks(t);
    }
  };
  var $s = U.version;
  if ($s !== "19.1.1")
    throw Error(
      d(
        527,
        $s,
        "19.1.1"
      )
    );
  z.findDOMNode = function(t) {
    var l = t._reactInternals;
    if (l === void 0)
      throw typeof t.render == "function" ? Error(d(188)) : (t = Object.keys(t).join(","), Error(d(268, t)));
    return t = D(l), t = t !== null ? x(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Hv = {
    bundleType: 0,
    version: "19.1.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: p,
    reconcilerVersion: "19.1.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Rn = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Rn.isDisabled && Rn.supportsFiber)
      try {
        pe = Rn.inject(
          Hv
        ), Jt = Rn;
      } catch {
      }
  }
  return yu.createRoot = function(t, l) {
    if (!X(t)) throw Error(d(299));
    var a = !1, e = "", u = so, n = vo, i = ho, c = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (e = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (n = l.onCaughtError), l.onRecoverableError !== void 0 && (i = l.onRecoverableError), l.unstable_transitionCallbacks !== void 0 && (c = l.unstable_transitionCallbacks)), l = Xs(
      t,
      1,
      !1,
      null,
      null,
      a,
      e,
      u,
      n,
      i,
      c,
      null
    ), t[Ha] = l.current, Uc(t), new Wc(l);
  }, yu.hydrateRoot = function(t, l, a) {
    if (!X(t)) throw Error(d(299));
    var e = !1, u = "", n = so, i = vo, c = ho, f = null, h = null;
    return a != null && (a.unstable_strictMode === !0 && (e = !0), a.identifierPrefix !== void 0 && (u = a.identifierPrefix), a.onUncaughtError !== void 0 && (n = a.onUncaughtError), a.onCaughtError !== void 0 && (i = a.onCaughtError), a.onRecoverableError !== void 0 && (c = a.onRecoverableError), a.unstable_transitionCallbacks !== void 0 && (f = a.unstable_transitionCallbacks), a.formState !== void 0 && (h = a.formState)), l = Xs(
      t,
      1,
      !0,
      l,
      a ?? null,
      e,
      u,
      n,
      i,
      c,
      f,
      h
    ), l.context = Cs(null), a = l.current, e = ll(), e = Xn(e), u = Kl(e), u.callback = null, Jl(a, u, e), a = e, l.current.lanes = a, we(l, a), El(l), t[Ha] = l.current, Uc(t), new Nn(l);
  }, yu.version = "19.1.1", yu;
}
var id;
function Vv() {
  if (id) return Fc.exports;
  id = 1;
  function y() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y);
      } catch (U) {
        console.error(U);
      }
  }
  return y(), Fc.exports = Zv(), Fc.exports;
}
var Lv = Vv();
const kv = '/*! tailwindcss v4.1.12 | MIT License | https://tailwindcss.com */@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-space-x-reverse:0;--tw-border-style:solid;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-duration:initial}}}@layer theme{:root,:host{--font-sans:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";--font-mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;--color-red-50:oklch(97.1% .013 17.38);--color-red-100:oklch(93.6% .032 17.717);--color-red-200:oklch(88.5% .062 18.334);--color-red-700:oklch(50.5% .213 27.518);--color-red-800:oklch(44.4% .177 26.899);--color-green-500:oklch(72.3% .219 149.579);--color-emerald-500:oklch(69.6% .17 162.48);--color-blue-50:oklch(97% .014 254.604);--color-blue-100:oklch(93.2% .032 255.585);--color-blue-500:oklch(62.3% .214 259.815);--color-blue-600:oklch(54.6% .245 262.881);--color-blue-700:oklch(48.8% .243 264.376);--color-blue-800:oklch(42.4% .199 265.638);--color-indigo-100:oklch(93% .034 272.788);--color-indigo-200:oklch(87% .065 274.039);--color-indigo-500:oklch(58.5% .233 277.117);--color-purple-500:oklch(62.7% .265 303.9);--color-purple-600:oklch(55.8% .288 302.321);--color-purple-700:oklch(49.6% .265 301.924);--color-pink-600:oklch(59.2% .249 .584);--color-slate-50:oklch(98.4% .003 247.858);--color-gray-50:oklch(98.5% .002 247.839);--color-gray-100:oklch(96.7% .003 264.542);--color-gray-200:oklch(92.8% .006 264.531);--color-gray-300:oklch(87.2% .01 258.338);--color-gray-500:oklch(55.1% .027 264.364);--color-gray-700:oklch(37.3% .034 259.733);--color-gray-800:oklch(27.8% .033 256.848);--color-gray-900:oklch(21% .034 264.665);--color-white:#fff;--spacing:.25rem;--container-3xs:16rem;--container-xs:20rem;--container-md:28rem;--container-4xl:56rem;--text-xs:.75rem;--text-xs--line-height:calc(1/.75);--text-sm:.875rem;--text-sm--line-height:calc(1.25/.875);--text-lg:1.125rem;--text-lg--line-height:calc(1.75/1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75/1.25);--text-3xl:1.875rem;--text-3xl--line-height: 1.2 ;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--radius-md:.375rem;--radius-lg:.5rem;--radius-2xl:1rem;--animate-spin:spin 1s linear infinite;--blur-sm:8px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4,0,.2,1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring{outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.visible{visibility:visible}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.inset-0{inset:calc(var(--spacing)*0)}.top-0{top:calc(var(--spacing)*0)}.left-0{left:calc(var(--spacing)*0)}.z-10{z-index:10}.container{width:100%}@media (min-width:40rem){.container{max-width:40rem}}@media (min-width:48rem){.container{max-width:48rem}}@media (min-width:64rem){.container{max-width:64rem}}@media (min-width:80rem){.container{max-width:80rem}}@media (min-width:96rem){.container{max-width:96rem}}.mx-auto{margin-inline:auto}.mt-2{margin-top:calc(var(--spacing)*2)}.mt-4{margin-top:calc(var(--spacing)*4)}.mr-1{margin-right:calc(var(--spacing)*1)}.mr-2{margin-right:calc(var(--spacing)*2)}.mr-3{margin-right:calc(var(--spacing)*3)}.mb-1{margin-bottom:calc(var(--spacing)*1)}.mb-2{margin-bottom:calc(var(--spacing)*2)}.mb-4{margin-bottom:calc(var(--spacing)*4)}.mb-6{margin-bottom:calc(var(--spacing)*6)}.mb-8{margin-bottom:calc(var(--spacing)*8)}.-ml-1{margin-left:calc(var(--spacing)*-1)}.ml-1{margin-left:calc(var(--spacing)*1)}.block{display:block}.contents{display:contents}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-flex{display:inline-flex}.table{display:table}.h-3{height:calc(var(--spacing)*3)}.h-4{height:calc(var(--spacing)*4)}.h-5{height:calc(var(--spacing)*5)}.h-16{height:calc(var(--spacing)*16)}.h-24{height:calc(var(--spacing)*24)}.min-h-screen{min-height:100vh}.w-3{width:calc(var(--spacing)*3)}.w-4{width:calc(var(--spacing)*4)}.w-5{width:calc(var(--spacing)*5)}.w-16{width:calc(var(--spacing)*16)}.w-24{width:calc(var(--spacing)*24)}.w-full{width:100%}.w-md{width:var(--container-md)}.max-w-3xs{max-width:var(--container-3xs)}.max-w-4xl{max-width:var(--container-4xl)}.max-w-md{max-width:var(--container-md)}.max-w-xs{max-width:var(--container-xs)}.flex-1{flex:1}.flex-shrink-0{flex-shrink:0}.transform{transform:var(--tw-rotate-x,)var(--tw-rotate-y,)var(--tw-rotate-z,)var(--tw-skew-x,)var(--tw-skew-y,)}.animate-spin{animation:var(--animate-spin)}.resize{resize:both}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-4{gap:calc(var(--spacing)*4)}.gap-6{gap:calc(var(--spacing)*6)}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*4)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*4)*calc(1 - var(--tw-space-y-reverse)))}:where(.space-x-2>:not(:last-child)){--tw-space-x-reverse:0;margin-inline-start:calc(calc(var(--spacing)*2)*var(--tw-space-x-reverse));margin-inline-end:calc(calc(var(--spacing)*2)*calc(1 - var(--tw-space-x-reverse)))}:where(.space-x-3>:not(:last-child)){--tw-space-x-reverse:0;margin-inline-start:calc(calc(var(--spacing)*3)*var(--tw-space-x-reverse));margin-inline-end:calc(calc(var(--spacing)*3)*calc(1 - var(--tw-space-x-reverse)))}:where(.space-x-4>:not(:last-child)){--tw-space-x-reverse:0;margin-inline-start:calc(calc(var(--spacing)*4)*var(--tw-space-x-reverse));margin-inline-end:calc(calc(var(--spacing)*4)*calc(1 - var(--tw-space-x-reverse)))}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-full{border-radius:3.40282e38px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.border{border-style:var(--tw-border-style);border-width:1px}.border-4{border-style:var(--tw-border-style);border-width:4px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-blue-500{border-color:var(--color-blue-500)}.border-gray-100{border-color:var(--color-gray-100)}.border-gray-200{border-color:var(--color-gray-200)}.border-gray-300{border-color:var(--color-gray-300)}.border-red-200{border-color:var(--color-red-200)}.border-white{border-color:var(--color-white)}.border-white\\/20{border-color:#fff3}@supports (color:color-mix(in lab,red,red)){.border-white\\/20{border-color:color-mix(in oklab,var(--color-white)20%,transparent)}}.border-t-transparent{border-top-color:#0000}.bg-blue-50{background-color:var(--color-blue-50)}.bg-blue-600{background-color:var(--color-blue-600)}.bg-gray-100{background-color:var(--color-gray-100)}.bg-red-50{background-color:var(--color-red-50)}.bg-white{background-color:var(--color-white)}.bg-white\\/80{background-color:#fffc}@supports (color:color-mix(in lab,red,red)){.bg-white\\/80{background-color:color-mix(in oklab,var(--color-white)80%,transparent)}}.bg-white\\/90{background-color:#ffffffe6}@supports (color:color-mix(in lab,red,red)){.bg-white\\/90{background-color:color-mix(in oklab,var(--color-white)90%,transparent)}}.bg-gradient-to-br{--tw-gradient-position:to bottom right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.from-blue-100{--tw-gradient-from:var(--color-blue-100);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.from-blue-500{--tw-gradient-from:var(--color-blue-500);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.from-blue-600{--tw-gradient-from:var(--color-blue-600);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.from-blue-600\\/5{--tw-gradient-from:#155dfc0d}@supports (color:color-mix(in lab,red,red)){.from-blue-600\\/5{--tw-gradient-from:color-mix(in oklab,var(--color-blue-600)5%,transparent)}}.from-blue-600\\/5{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.from-green-500{--tw-gradient-from:var(--color-green-500);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.from-slate-50{--tw-gradient-from:var(--color-slate-50);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.via-blue-50{--tw-gradient-via:var(--color-blue-50);--tw-gradient-via-stops:var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-via)var(--tw-gradient-via-position),var(--tw-gradient-to)var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.via-purple-600{--tw-gradient-via:var(--color-purple-600);--tw-gradient-via-stops:var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-via)var(--tw-gradient-via-position),var(--tw-gradient-to)var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.via-purple-600\\/5{--tw-gradient-via:#9810fa0d}@supports (color:color-mix(in lab,red,red)){.via-purple-600\\/5{--tw-gradient-via:color-mix(in oklab,var(--color-purple-600)5%,transparent)}}.via-purple-600\\/5{--tw-gradient-via-stops:var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-via)var(--tw-gradient-via-position),var(--tw-gradient-to)var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.to-emerald-500{--tw-gradient-to:var(--color-emerald-500);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.to-indigo-100{--tw-gradient-to:var(--color-indigo-100);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.to-indigo-200{--tw-gradient-to:var(--color-indigo-200);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.to-pink-600{--tw-gradient-to:var(--color-pink-600);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.to-pink-600\\/5{--tw-gradient-to:#e300760d}@supports (color:color-mix(in lab,red,red)){.to-pink-600\\/5{--tw-gradient-to:color-mix(in oklab,var(--color-pink-600)5%,transparent)}}.to-pink-600\\/5{--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.to-purple-500{--tw-gradient-to:var(--color-purple-500);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.to-purple-600{--tw-gradient-to:var(--color-purple-600);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.p-4{padding:calc(var(--spacing)*4)}.p-6{padding:calc(var(--spacing)*6)}.p-8{padding:calc(var(--spacing)*8)}.px-3{padding-inline:calc(var(--spacing)*3)}.px-4{padding-inline:calc(var(--spacing)*4)}.px-6{padding-inline:calc(var(--spacing)*6)}.py-2{padding-block:calc(var(--spacing)*2)}.py-3{padding-block:calc(var(--spacing)*3)}.py-4{padding-block:calc(var(--spacing)*4)}.py-12{padding-block:calc(var(--spacing)*12)}.pt-4{padding-top:calc(var(--spacing)*4)}.pt-6{padding-top:calc(var(--spacing)*6)}.pb-8{padding-bottom:calc(var(--spacing)*8)}.text-center{text-align:center}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.break-all{word-break:break-all}.text-blue-600{color:var(--color-blue-600)}.text-blue-700{color:var(--color-blue-700)}.text-gray-500{color:var(--color-gray-500)}.text-gray-700{color:var(--color-gray-700)}.text-gray-800{color:var(--color-gray-800)}.text-gray-900{color:var(--color-gray-900)}.text-red-700{color:var(--color-red-700)}.text-red-800{color:var(--color-red-800)}.text-white{color:var(--color-white)}.lowercase{text-transform:lowercase}.opacity-0{opacity:0}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a),0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-md{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a),0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a),0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.blur{--tw-blur:blur(8px);filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}.backdrop-blur-sm{--tw-backdrop-blur:blur(var(--blur-sm));-webkit-backdrop-filter:var(--tw-backdrop-blur,)var(--tw-backdrop-brightness,)var(--tw-backdrop-contrast,)var(--tw-backdrop-grayscale,)var(--tw-backdrop-hue-rotate,)var(--tw-backdrop-invert,)var(--tw-backdrop-opacity,)var(--tw-backdrop-saturate,)var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,)var(--tw-backdrop-brightness,)var(--tw-backdrop-contrast,)var(--tw-backdrop-grayscale,)var(--tw-backdrop-hue-rotate,)var(--tw-backdrop-invert,)var(--tw-backdrop-opacity,)var(--tw-backdrop-saturate,)var(--tw-backdrop-sepia,)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,visibility,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}@media (hover:hover){.group-hover\\:text-blue-700:is(:where(.group):hover *){color:var(--color-blue-700)}.group-hover\\:opacity-100:is(:where(.group):hover *){opacity:1}.hover\\:scale-\\[1\\.02\\]:hover{scale:1.02}.hover\\:bg-blue-100:hover{background-color:var(--color-blue-100)}.hover\\:bg-blue-700:hover{background-color:var(--color-blue-700)}.hover\\:bg-gray-50:hover{background-color:var(--color-gray-50)}.hover\\:bg-gray-200:hover{background-color:var(--color-gray-200)}.hover\\:bg-red-100:hover{background-color:var(--color-red-100)}.hover\\:from-blue-700:hover{--tw-gradient-from:var(--color-blue-700);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.hover\\:to-purple-700:hover{--tw-gradient-to:var(--color-purple-700);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position),var(--tw-gradient-from)var(--tw-gradient-from-position),var(--tw-gradient-to)var(--tw-gradient-to-position))}.hover\\:text-blue-800:hover{color:var(--color-blue-800)}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-md:hover{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a),0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:shadow-xl:hover{--tw-shadow:0 20px 25px -5px var(--tw-shadow-color,#0000001a),0 8px 10px -6px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}.focus\\:border-blue-500:focus{border-color:var(--color-blue-500)}.focus\\:border-transparent:focus{border-color:#0000}.focus\\:ring-2:focus{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus\\:ring-blue-500:focus{--tw-ring-color:var(--color-blue-500)}.focus\\:ring-indigo-500:focus{--tw-ring-color:var(--color-indigo-500)}.focus\\:ring-offset-2:focus{--tw-ring-offset-width:2px;--tw-ring-offset-shadow:var(--tw-ring-inset,)0 0 0 var(--tw-ring-offset-width)var(--tw-ring-offset-color)}.focus\\:outline-none:focus{--tw-outline-style:none;outline-style:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media (min-width:40rem){.sm\\:max-w-md{max-width:var(--container-md)}}@media (min-width:48rem){.md\\:block{display:block}.md\\:grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:p-8{padding:calc(var(--spacing)*8)}}@media (min-width:64rem){.lg\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}}}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-space-x-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@keyframes spin{to{transform:rotate(360deg)}}';
var Ot = af();
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kv = (y) => y.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Jv = (y) => y.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (U, R, d) => d ? d.toUpperCase() : R.toLowerCase()
), cd = (y) => {
  const U = Jv(y);
  return U.charAt(0).toUpperCase() + U.slice(1);
}, sd = (...y) => y.filter((U, R, d) => !!U && U.trim() !== "" && d.indexOf(U) === R).join(" ").trim(), Wv = (y) => {
  for (const U in y)
    if (U.startsWith("aria-") || U === "role" || U === "title")
      return !0;
};
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var $v = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fv = Ot.forwardRef(
  ({
    color: y = "currentColor",
    size: U = 24,
    strokeWidth: R = 2,
    absoluteStrokeWidth: d,
    className: X = "",
    children: C,
    iconNode: lt,
    ...tt
  }, D) => Ot.createElement(
    "svg",
    {
      ref: D,
      ...$v,
      width: U,
      height: U,
      stroke: y,
      strokeWidth: d ? Number(R) * 24 / Number(U) : R,
      className: sd("lucide", X),
      ...!C && !Wv(tt) && { "aria-hidden": "true" },
      ...tt
    },
    [
      ...lt.map(([x, _]) => Ot.createElement(x, _)),
      ...Array.isArray(C) ? C : [C]
    ]
  )
);
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hn = (y, U) => {
  const R = Ot.forwardRef(
    ({ className: d, ...X }, C) => Ot.createElement(Fv, {
      ref: C,
      iconNode: U,
      className: sd(
        `lucide-${Kv(cd(y))}`,
        `lucide-${y}`,
        d
      ),
      ...X
    })
  );
  return R.displayName = cd(y), R;
};
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Iv = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
], Pv = Hn("external-link", Iv);
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const th = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], lh = Hn("plus", th);
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ah = [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  [
    "path",
    {
      d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
      key: "ohrbg2"
    }
  ]
], eh = Hn("square-pen", ah);
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const uh = [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
], nh = Hn("trash-2", uh);
function ih(y) {
  return URL.canParse(y) && /^https?:$/.test(new URL(y).protocol);
}
const ch = (y) => {
  const U = Ot.useId(), [R, d] = Ot.useState(!1), [X, C] = Ot.useState(y.bookmark.title ?? ""), [lt, tt] = Ot.useState(y.bookmark.url), D = () => {
    d(!1);
  }, x = async () => {
    await y.onUpdate({ title: X || void 0, url: lt }) && d(!1);
  };
  return R ? /* @__PURE__ */ T.jsx(
    "form",
    {
      onSubmit: (_) => {
        _.preventDefault(), x();
      },
      className: "group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden",
      children: /* @__PURE__ */ T.jsxs("div", { className: "relative p-6", children: [
        /* @__PURE__ */ T.jsxs("div", { className: "flex items-center mb-4", children: [
          /* @__PURE__ */ T.jsx("div", { className: "w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3" }),
          /* @__PURE__ */ T.jsx("h3", { className: "text-xl font-semibold text-gray-900", children: "Edit Bookmark" })
        ] }),
        /* @__PURE__ */ T.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ T.jsxs("div", { children: [
            /* @__PURE__ */ T.jsx(
              "label",
              {
                htmlFor: `${U}-title`,
                className: "block text-sm font-medium text-gray-700 mb-2",
                children: "Title"
              }
            ),
            /* @__PURE__ */ T.jsx(
              "input",
              {
                id: `${U}-title`,
                type: "text",
                value: X,
                onChange: (_) => C(_.target.value),
                className: "w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors",
                placeholder: "Enter bookmark title"
              }
            )
          ] }),
          /* @__PURE__ */ T.jsxs("div", { children: [
            /* @__PURE__ */ T.jsx(
              "label",
              {
                htmlFor: `${U}-href`,
                className: "block text-sm font-medium text-gray-700 mb-2",
                children: "URL"
              }
            ),
            /* @__PURE__ */ T.jsx(
              "input",
              {
                id: `${U}-href`,
                type: "url",
                value: lt,
                onChange: (_) => tt(_.target.value),
                className: "w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors",
                placeholder: "Enter bookmark URL",
                required: !0
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ T.jsxs("div", { className: "flex items-center justify-end space-x-3 pt-6 border-t border-gray-100", children: [
          /* @__PURE__ */ T.jsx(
            "button",
            {
              type: "button",
              onClick: D,
              className: "px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-all duration-200",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ T.jsx(
            "button",
            {
              type: "submit",
              className: "px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-all duration-200 hover:shadow-md",
              children: "Save"
            }
          )
        ] })
      ] })
    }
  ) : /* @__PURE__ */ T.jsxs("div", { className: "group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 overflow-hidden", children: [
    /* @__PURE__ */ T.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" }),
    /* @__PURE__ */ T.jsxs("div", { className: "relative p-6", children: [
      /* @__PURE__ */ T.jsx("div", { className: "flex items-start justify-between mb-4", children: /* @__PURE__ */ T.jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ T.jsxs("div", { className: "flex items-center mb-2", children: [
          /* @__PURE__ */ T.jsx("div", { className: "w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3" }),
          /* @__PURE__ */ T.jsx("h3", { className: "text-xl font-semibold text-gray-900 group-hover:text-blue-700 transition-colors", children: y.bookmark.title || y.bookmark.url || "Untitled" })
        ] }),
        ih(y.bookmark.url) ? /* @__PURE__ */ T.jsxs(
          "a",
          {
            href: y.bookmark.url,
            onClick: (_) => {
              y.openLink && (_.preventDefault(), y.openLink(y.bookmark.url));
            },
            className: "inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium hover:underline transition-all duration-200",
            target: "_blank",
            rel: "noopener noreferrer",
            children: [
              /* @__PURE__ */ T.jsx("span", { className: "truncate max-w-xs", children: y.bookmark.url }),
              /* @__PURE__ */ T.jsx(
                Pv,
                {
                  "aria-label": "(Opens in a new tab)",
                  className: "w-4 h-4 ml-1 flex-shrink-0"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ T.jsx("p", { className: "text-gray-500 text-sm break-all", children: y.bookmark.url })
      ] }) }),
      /* @__PURE__ */ T.jsxs("div", { className: "flex items-center justify-between pt-4 border-t border-gray-100", children: [
        /* @__PURE__ */ T.jsx("div", { className: "text-xs text-gray-500 font-medium" }),
        /* @__PURE__ */ T.jsxs("div", { className: "flex space-x-2", children: [
          /* @__PURE__ */ T.jsx(
            "button",
            {
              onClick: () => {
                C(y.bookmark.title ?? ""), tt(y.bookmark.url), d(!0);
              },
              className: "group/btn relative px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-all duration-200 hover:shadow-md",
              children: /* @__PURE__ */ T.jsxs("span", { className: "flex items-center", children: [
                /* @__PURE__ */ T.jsx(eh, { className: "w-4 h-4 mr-1" }),
                "Edit"
              ] })
            }
          ),
          /* @__PURE__ */ T.jsx(
            "button",
            {
              onClick: () => {
                y.onDelete();
              },
              className: "group/btn relative px-4 py-2 text-sm font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-all duration-200 hover:shadow-md",
              children: /* @__PURE__ */ T.jsxs("span", { className: "flex items-center", children: [
                /* @__PURE__ */ T.jsx(nh, { className: "w-4 h-4 mr-1" }),
                "Delete"
              ] })
            }
          )
        ] })
      ] })
    ] })
  ] });
};
function fh(y) {
  const [U, R] = Ot.useState(null), [d, X] = Ot.useState(null), C = Ot.useCallback(async () => {
    try {
      R(await y.list());
    } catch (tt) {
      X(fd(tt));
    }
  }, [y]);
  Ot.useEffect(() => (C(), y.subscribe?.(C)), [y, C]);
  const lt = Ot.useCallback(
    async (tt) => {
      X(null);
      try {
        await tt(y);
      } catch (D) {
        return X(fd(D)), !1;
      }
      return await C(), !0;
    },
    [y, C]
  );
  return { bookmarks: U, error: d, save: lt };
}
function fd(y) {
  return y instanceof Error ? y.message : String(y);
}
const rh = ({ store: y }) => {
  const { bookmarks: U, error: R, save: d } = fh(y), [X, C] = Ot.useState(""), [lt, tt] = Ot.useState(""), [D, x] = Ot.useState(!1), _ = async (K) => {
    if (K.preventDefault(), D)
      return;
    x(!0);
    const W = await d((pt) => pt.add({ title: X, url: lt }));
    x(!1), W && (C(""), tt(""));
  };
  return /* @__PURE__ */ T.jsxs(T.Fragment, { children: [
    /* @__PURE__ */ T.jsxs("div", { className: "mb-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6", children: [
      /* @__PURE__ */ T.jsxs("div", { className: "flex items-center mb-4", children: [
        /* @__PURE__ */ T.jsx("div", { className: "w-3 h-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mr-3" }),
        /* @__PURE__ */ T.jsx("h2", { className: "text-xl font-semibold text-gray-900", children: "Add New Bookmark" })
      ] }),
      /* @__PURE__ */ T.jsxs("form", { onSubmit: _, className: "space-y-4", children: [
        /* @__PURE__ */ T.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ T.jsxs("div", { children: [
            /* @__PURE__ */ T.jsx(
              "label",
              {
                htmlFor: "title",
                className: "block text-sm font-medium text-gray-700 mb-1",
                children: "Title"
              }
            ),
            /* @__PURE__ */ T.jsx(
              "input",
              {
                type: "text",
                id: "title",
                value: X,
                onChange: (K) => C(K.target.value),
                placeholder: "Enter bookmark title",
                className: "w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm",
                required: !0
              }
            )
          ] }),
          /* @__PURE__ */ T.jsxs("div", { children: [
            /* @__PURE__ */ T.jsx(
              "label",
              {
                htmlFor: "url",
                className: "block text-sm font-medium text-gray-700 mb-1",
                children: "URL"
              }
            ),
            /* @__PURE__ */ T.jsx(
              "input",
              {
                type: "url",
                id: "url",
                value: lt,
                onChange: (K) => tt(K.target.value),
                placeholder: "https://example.com",
                className: "w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm",
                required: !0
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ T.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ T.jsxs(
          "button",
          {
            type: "submit",
            disabled: D,
            className: "px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02] flex items-center",
            children: [
              /* @__PURE__ */ T.jsx(lh, { className: "w-5 h-5 mr-2" }),
              "Add Bookmark"
            ]
          }
        ) })
      ] })
    ] }),
    R !== null && /* @__PURE__ */ T.jsxs(
      "p",
      {
        role: "alert",
        className: "mb-8 p-4 rounded-lg border border-red-200 bg-red-50 text-red-800",
        children: [
          "Something went wrong: ",
          R
        ]
      }
    ),
    U === null && R !== null ? null : U === null ? /* @__PURE__ */ T.jsx("div", { className: "bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-8", children: /* @__PURE__ */ T.jsxs("div", { className: "flex flex-col items-center", children: [
      /* @__PURE__ */ T.jsxs("div", { className: "w-16 h-16 mb-4 relative", children: [
        /* @__PURE__ */ T.jsx("div", { className: "w-16 h-16 border-4 border-gray-200 rounded-full" }),
        /* @__PURE__ */ T.jsx("div", { className: "w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin absolute top-0 left-0" })
      ] }),
      /* @__PURE__ */ T.jsx("div", { className: "text-center", children: /* @__PURE__ */ T.jsx("h3", { className: "text-lg font-medium text-gray-900 mb-2", children: "Loading bookmarks..." }) })
    ] }) }) : U.length === 0 ? /* @__PURE__ */ T.jsxs("div", { className: "text-center py-12", children: [
      /* @__PURE__ */ T.jsx("div", { className: "w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center", children: /* @__PURE__ */ T.jsx("span", { className: "text-3xl", children: "📖" }) }),
      /* @__PURE__ */ T.jsx("p", { className: "text-gray-900 font-bold text-lg", children: "No bookmarks found" }),
      /* @__PURE__ */ T.jsx("p", { className: "text-gray-800 text-md mt-2", children: "Start saving your favorite links!" })
    ] }) : /* @__PURE__ */ T.jsx("div", { className: "grid gap-6 md:grid-cols-1 lg:grid-cols-2", children: U.map((K) => /* @__PURE__ */ T.jsx(
      ch,
      {
        bookmark: K,
        openLink: y.openLink,
        onUpdate: (W) => d((pt) => pt.update(K.id, W)),
        onDelete: () => d((W) => W.remove(K.id))
      },
      K.id
    )) })
  ] });
}, oh = (y) => /* @__PURE__ */ T.jsx(T.Fragment, { children: /* @__PURE__ */ T.jsx("div", { className: "min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100", children: y.children }) }), dd = "https://atomicdata.dev/properties/name", vd = "https://atomicdata.dev/property/url", rd = (y) => typeof y == "string" ? y : "";
function od(y) {
  return { [dd]: y.title || y.url, [vd]: y.url };
}
async function sh(y) {
  const { table: U, rowClass: R } = await y.getData();
  if (!U || !R)
    throw new Error("Poddit needs a table for its bookmarks.");
  return {
    async list() {
      return (await y.getRows({ table: U, rowClass: R })).map((X) => ({
        id: X.subject,
        title: rd(X.get(dd)),
        url: rd(X.get(vd))
      })).sort((X, C) => X.title.localeCompare(C.title));
    },
    async add(d) {
      await y.newResource({
        parent: U,
        isA: [R],
        propVals: od(d)
      });
    },
    async update(d, X) {
      const C = await y.getResource(d);
      for (const [lt, tt] of Object.entries(od(X)))
        C.set(lt, tt);
      await C.save();
    },
    async remove(d) {
      await (await y.getResource(d)).destroy();
    },
    subscribe: (d) => y.subscribe(U, d),
    openLink(d) {
      y.ui.openExternal(d).catch(console.error);
    }
  };
}
function dh(y) {
  y.addEventListener("click", (U) => {
    const R = U.target.closest(
      'button[type="submit"]'
    );
    !R?.form || R.disabled || (U.preventDefault(), R.form.reportValidity() && R.form.dispatchEvent(
      new SubmitEvent("submit", { bubbles: !0, cancelable: !0 })
    ));
  });
}
async function vh(y) {
  const U = await sh(y.store), R = document.createElement("style");
  R.textContent = kv, document.head.append(R), dh(y.root), Lv.createRoot(y.root).render(
    /* @__PURE__ */ T.jsx(oh, { children: /* @__PURE__ */ T.jsxs("div", { className: "max-w-4xl mx-auto p-4 md:p-8", children: [
      /* @__PURE__ */ T.jsx("h1", { className: "mb-6 text-xl font-semibold text-gray-900", children: "Poddit" }),
      /* @__PURE__ */ T.jsx(rh, { store: U })
    ] }) })
  );
}
export {
  vh as view
};
