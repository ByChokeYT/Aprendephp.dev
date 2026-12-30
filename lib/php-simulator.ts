export interface PhpParam {
  name: string;
  type?: string;
  defaultExpr?: string;
}

export interface PhpCallable {
  __callable: true;
  params: PhpParam[];
  returnType?: string;
  body?: string;
  expr?: string;
  captured: Record<string, PhpValue>;
}

export interface PhpArrayEntry {
  key: string | number;
  value: PhpValue;
}

export interface PhpArray {
  __array: true;
  entries: PhpArrayEntry[];
}

export type PhpValue = string | number | boolean | null | PhpCallable | PhpArray;

export interface PhpSimulationResult {
  output: string;
  isError: boolean;
  ranEcho: boolean;
}

const MAX_ITERATIONS = 100;
const MAX_CALL_DEPTH = 30;

function isCallable(v: PhpValue): v is PhpCallable {
  return typeof v === "object" && v !== null && "__callable" in v && v.__callable === true;
}

function isArray(v: PhpValue): v is PhpArray {
  return typeof v === "object" && v !== null && "__array" in v && v.__array === true;
}

function makeArray(entries: PhpArrayEntry[] = []): PhpArray {
  return { __array: true, entries };
}

function getArrayValue(arr: PhpArray, key: string | number): PhpValue | undefined {
  const found = arr.entries.find((e) => e.key === key || String(e.key) === String(key));
  return found ? found.value : undefined;
}

function setArrayValue(arr: PhpArray, key: string | number | null, value: PhpValue): void {
  if (key === null) {
    let maxIdx = -1;
    for (const e of arr.entries) {
      if (typeof e.key === "number" && Number.isInteger(e.key) && e.key > maxIdx) {
        maxIdx = e.key;
      }
    }
    arr.entries.push({ key: maxIdx + 1, value });
    return;
  }
  const normalizedKey =
    typeof key === "string" && /^(?:0|[1-9]\d*)$/.test(key) ? Number(key) : key;
  const idx = arr.entries.findIndex((e) => e.key === normalizedKey);
  if (idx !== -1) {
    arr.entries[idx].value = value;
  } else {
    arr.entries.push({ key: normalizedKey, value });
  }
}

function phpToArrayKey(v: PhpValue): string | number {
  if (typeof v === "number") return Math.trunc(v);
  if (typeof v === "boolean") return v ? 1 : 0;
  if (v === null) return "";
  if (isArray(v) || isCallable(v)) return "";
  if (/^(?:0|[1-9]\d*)$/.test(v)) return Number(v);
  return v;
}

function phpCompareSort(a: PhpValue, b: PhpValue): number {
  if (typeof a === "number" && typeof b === "number") {
    return a < b ? -1 : a > b ? 1 : 0;
  }
  const sa = toDisplayString(a);
  const sb = toDisplayString(b);
  if (typeof a === "number" || typeof b === "number") {
    const na = Number(a);
    const nb = Number(b);
    if (Number.isFinite(na) && Number.isFinite(nb)) {
      return na < nb ? -1 : na > nb ? 1 : 0;
    }
  }
  return sa.localeCompare(sb, "es");
}

function stripPhpTagsAndComments(source: string): string {
  const code = source.replace(/^\s*<\?php/i, "").replace(/\?>\s*$/, "");
  let out = "";
  let i = 0;
  let quote: string | null = null;

  while (i < code.length) {
    const ch = code[i];
    const next = code[i + 1];

    if (quote) {
      out += ch;
      if (ch === "\\" && i + 1 < code.length) {
        out += code[i + 1];
        i += 2;
        continue;
      }
      if (ch === quote) quote = null;
      i++;
      continue;
    }

    if (ch === '"' || ch === "'") {
      quote = ch;
      out += ch;
      i++;
      continue;
    }

    if (ch === "/" && next === "/") {
      while (i < code.length && code[i] !== "\n") i++;
      continue;
    }
    if (ch === "#") {
      while (i < code.length && code[i] !== "\n") i++;
      continue;
    }
    if (ch === "/" && next === "*") {
      i += 2;
      while (i < code.length && !(code[i] === "*" && code[i + 1] === "/")) i++;
      i += 2;
      continue;
    }

    out += ch;
    i++;
  }

  return out;
}

function splitTopLevel(input: string, delimiter: string): string[] {
  const parts: string[] = [];
  let current = "";
  let quote: string | null = null;
  let parenDepth = 0;
  let braceDepth = 0;
  let bracketDepth = 0;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (quote) {
      current += ch;
      if (ch === "\\" && i + 1 < input.length) {
        current += input[i + 1];
        i++;
        continue;
      }
      if (ch === quote) quote = null;
      continue;
    }

    if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
      continue;
    }

    if (ch === "(") parenDepth++;
    else if (ch === ")") parenDepth--;
    else if (ch === "{") braceDepth++;
    else if (ch === "}") braceDepth--;
    else if (ch === "[") bracketDepth++;
    else if (ch === "]") bracketDepth--;

    if (
      parenDepth === 0 &&
      braceDepth === 0 &&
      bracketDepth === 0 &&
      input.slice(i, i + delimiter.length) === delimiter
    ) {
      parts.push(current.trim());
      current = "";
      i += delimiter.length - 1;
      continue;
    }

    current += ch;
  }

  if (current.trim().length > 0 || parts.length > 0) {
    parts.push(current.trim());
  }
  return parts;
}

function findMatchingChar(
  text: string,
  startIdx: number,
  openCh: string,
  closeCh: string
): number {
  let depth = 0;
  let quote: string | null = null;

  for (let i = startIdx; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      if (ch === "\\" && i + 1 < text.length) {
        i++;
        continue;
      }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === openCh) depth++;
    else if (ch === closeCh) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function toBool(v: PhpValue): boolean {
  if (typeof v === "boolean") return v;
  if (v === null) return false;
  if (isCallable(v)) return true;
  if (isArray(v)) return v.entries.length > 0;
  if (typeof v === "number") return v !== 0;
  return v !== "" && v !== "0";
}

function toDisplayString(v: PhpValue): string {
  if (v === null) return "";
  if (isCallable(v)) return "[Closure]";
  if (isArray(v)) return "Array";
  if (typeof v === "boolean") return v ? "1" : "";
  return String(v);
}

function toNumber(v: PhpValue): number {
  if (typeof v === "number") return v;
  if (typeof v === "boolean") return v ? 1 : 0;
  if (isArray(v)) return v.entries.length > 0 ? 1 : 0;
  if (v === null || isCallable(v)) return 0;
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

function phpLooseEqual(a: PhpValue, b: PhpValue): boolean {
  if (a === b) return true;
  if (isArray(a) || isArray(b)) return false;
  if (a === null || b === null) return !toBool(a) && !toBool(b);
  if (typeof a === "boolean" || typeof b === "boolean") return toBool(a) === toBool(b);
  if (typeof a === "number" || typeof b === "number") {
    const na = Number(a);
    const nb = Number(b);
    if (Number.isFinite(na) && Number.isFinite(nb)) return na === nb;
  }
  return String(a) === String(b);
}

function parseParams(rawParams: string): PhpParam[] {
  const trimmed = rawParams.trim();
  if (!trimmed) return [];
  const items = splitTopLevel(trimmed, ",").filter(Boolean);
  const params: PhpParam[] = [];

  for (const item of items) {
    const eqParts = splitTopLevel(item, "=");
    const left = eqParts[0].trim();
    const defaultExpr = eqParts.length > 1 ? eqParts.slice(1).join("=").trim() : undefined;
    const m = left.match(/^(?:(\??[a-zA-Z_][a-zA-Z0-9_]*)\s+)?\$([a-zA-Z_][a-zA-Z0-9_]*)$/);
    if (m) {
      params.push({
        type: m[1] || undefined,
        name: m[2],
        defaultExpr,
      });
    }
  }
  return params;
}

function checkTypeMatch(expectedType: string | undefined, value: PhpValue, strict: boolean): string | null {
  if (!expectedType) return null;
  const nullable = expectedType.startsWith("?");
  const base = (nullable ? expectedType.slice(1) : expectedType).toLowerCase();
  if (value === null) {
    return nullable ? null : `TypeError: se esperaba ${expectedType}, se recibió null.`;
  }
  if (base === "mixed") return null;
  if (base === "int") {
    if (typeof value === "number" && Number.isInteger(value)) return null;
    if (!strict && typeof value === "string" && /^-?\d+$/.test(value.trim())) return null;
    return `TypeError (strict_types): se esperaba int, se recibió ${typeof value}.`;
  }
  if (base === "float") {
    if (typeof value === "number") return null;
    if (!strict && typeof value === "string" && /^-?\d+(?:\.\d+)?$/.test(value.trim())) return null;
    return `TypeError (strict_types): se esperaba float, se recibió ${typeof value}.`;
  }
  if (base === "string") {
    if (typeof value === "string") return null;
    if (!strict && (typeof value === "number" || typeof value === "boolean")) return null;
    return `TypeError (strict_types): se esperaba string, se recibió ${typeof value}.`;
  }
  if (base === "bool") {
    if (typeof value === "boolean") return null;
    return `TypeError (strict_types): se esperaba bool, se recibió ${typeof value}.`;
  }
  if (base === "array") {
    if (isArray(value)) return null;
    return `TypeError: se esperaba array, se recibió ${typeof value}.`;
  }
  return null;
}

function coerceIfWeak(expectedType: string | undefined, value: PhpValue, strict: boolean): PhpValue {
  if (!expectedType || strict || value === null) return value;
  const base = expectedType.replace(/^\?/, "").toLowerCase();
  if (base === "int" && typeof value === "string" && /^-?\d+$/.test(value.trim())) {
    return parseInt(value.trim(), 10);
  }
  if (base === "float" && typeof value === "string" && /^-?\d+(?:\.\d+)?$/.test(value.trim())) {
    return parseFloat(value.trim());
  }
  if (base === "string" && typeof value === "number") {
    return String(value);
  }
  return value;
}

function findTopLevelOperator(expr: string, ops: string[]): { index: number; op: string } | null {
  let quote: string | null = null;
  let parenDepth = 0;
  let braceDepth = 0;
  let bracketDepth = 0;

  let match: { index: number; op: string } | null = null;
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (quote) {
      if (ch === "\\" && i + 1 < expr.length) {
        i++;
        continue;
      }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === "(") {
      parenDepth++;
      continue;
    }
    if (ch === ")") {
      parenDepth--;
      continue;
    }
    if (ch === "{") {
      braceDepth++;
      continue;
    }
    if (ch === "}") {
      braceDepth--;
      continue;
    }
    if (ch === "[") {
      bracketDepth++;
      continue;
    }
    if (ch === "]") {
      bracketDepth--;
      continue;
    }
    if (parenDepth !== 0 || braceDepth !== 0 || bracketDepth !== 0) continue;

    for (const op of ops) {
      if (expr.slice(i, i + op.length) === op) {
        if (op === "<" && (expr[i + 1] === "=" || expr[i + 1] === "?")) continue;
        if (op === ">" && (expr[i + 1] === "=" || expr[i - 1] === "=" || expr[i - 1] === "-")) continue;
        if (op === "==" && expr[i + 2] === "=") continue;
        if (op === "!=" && expr[i + 2] === "=") continue;
        if (op === "!" && expr[i + 1] === "=") continue;
        if (op === "+" && expr[i + 1] === "+") continue;
        if (op === "-" && (expr[i + 1] === "-" || expr[i + 1] === ">")) continue;
        if (op === "=" && (expr[i + 1] === ">" || expr[i + 1] === "=")) continue;
        if (op === "." && /^\d/.test(expr[i + 1] ?? "") && /\d$/.test(expr[i - 1] ?? "")) {
          continue;
        }
        match = { index: i, op };
        i += op.length - 1;
        break;
      }
    }
  }
  return match;
}

type ExecSignal =
  | { type: "ok" }
  | { type: "break" }
  | { type: "continue" }
  | { type: "return"; value: PhpValue };

class PhpRuntime {
  globalVars: Record<string, PhpValue> = {};
  vars: Record<string, PhpValue>;
  consts: Record<string, PhpValue> = {};
  functions: Record<string, PhpCallable> = {};
  output = "";
  ranEcho = false;
  iterCount = 0;
  callDepth = 0;
  strictTypes = false;

  constructor() {
    this.vars = this.globalVars;
  }

  private unwrapParens(raw: string): string {
    let s = raw.trim();
    while (s.startsWith("(") && findMatchingChar(s, 0, "(", ")") === s.length - 1) {
      s = s.slice(1, -1).trim();
    }
    return s;
  }

  private callCallable(fn: PhpCallable, rawArgs: string, fnLabel: string): PhpValue {
    if (this.callDepth >= MAX_CALL_DEPTH) {
      throw new Error(`Profundidad máxima de llamadas alcanzada en ${fnLabel}().`);
    }

    const argTokens = rawArgs.trim() ? splitTopLevel(rawArgs, ",").filter(Boolean) : [];
    const bound: Record<string, PhpValue> = { ...fn.captured };

    // Bind passed arguments (positional or named)
    const providedNames = new Set<string>();
    let positionalIdx = 0;

    for (const token of argTokens) {
      const namedMatch = token.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*:\s*([\s\S]+)$/);
      let param: PhpParam | undefined;
      let val: PhpValue;

      if (namedMatch && !/^https?$/i.test(namedMatch[1])) {
        const argName = namedMatch[1];
        param = fn.params.find((p) => p.name === argName);
        if (!param) {
          throw new Error(`Argumento con nombre desconocido '$${argName}' en ${fnLabel}().`);
        }
        val = this.evalExpr(namedMatch[2]);
      } else {
        param = fn.params[positionalIdx];
        positionalIdx++;
        val = this.evalExpr(token);
      }

      if (param) {
        const coerced = coerceIfWeak(param.type, val, this.strictTypes);
        const typeErr = checkTypeMatch(param.type, coerced, this.strictTypes);
        if (typeErr) throw new Error(typeErr);
        bound[param.name] = coerced;
        providedNames.add(param.name);
      }
    }

    // Fill defaults for unprovided parameters
    for (const param of fn.params) {
      if (!providedNames.has(param.name)) {
        if (param.defaultExpr !== undefined) {
          bound[param.name] = this.evalExpr(param.defaultExpr);
        } else {
          throw new Error(`Falta el argumento obligatorio '$${param.name}' en ${fnLabel}().`);
        }
      }
    }

    const prevVars = this.vars;
    this.vars = bound;
    this.callDepth++;

    try {
      let result: PhpValue = null;
      if (fn.expr !== undefined) {
        result = this.evalExpr(fn.expr);
      } else if (fn.body !== undefined) {
        const sig = this.execBlock(fn.body);
        if (sig.type === "return") {
          result = sig.value;
        }
      }

      if (fn.returnType && fn.returnType.toLowerCase() !== "void") {
        const coerced = coerceIfWeak(fn.returnType, result, this.strictTypes);
        const retErr = checkTypeMatch(fn.returnType, coerced, this.strictTypes);
        if (retErr) throw new Error(retErr);
        return coerced;
      }

      return result;
    } finally {
      this.vars = prevVars;
      this.callDepth--;
    }
  }

  private callCallableValues(fn: PhpCallable, args: PhpValue[], fnLabel: string): PhpValue {
    if (this.callDepth >= MAX_CALL_DEPTH) {
      throw new Error(`Profundidad máxima de llamadas alcanzada en ${fnLabel}().`);
    }
    const bound: Record<string, PhpValue> = { ...fn.captured };
    fn.params.forEach((param, idx) => {
      if (idx < args.length) {
        const coerced = coerceIfWeak(param.type, args[idx], this.strictTypes);
        const typeErr = checkTypeMatch(param.type, coerced, this.strictTypes);
        if (typeErr) throw new Error(typeErr);
        bound[param.name] = coerced;
      } else if (param.defaultExpr !== undefined) {
        bound[param.name] = this.evalExpr(param.defaultExpr);
      }
    });

    const prevVars = this.vars;
    this.vars = bound;
    this.callDepth++;

    try {
      let result: PhpValue = null;
      if (fn.expr !== undefined) {
        result = this.evalExpr(fn.expr);
      } else if (fn.body !== undefined) {
        const sig = this.execBlock(fn.body);
        if (sig.type === "return") {
          result = sig.value;
        }
      }
      if (fn.returnType && fn.returnType.toLowerCase() !== "void") {
        const coerced = coerceIfWeak(fn.returnType, result, this.strictTypes);
        const retErr = checkTypeMatch(fn.returnType, coerced, this.strictTypes);
        if (retErr) throw new Error(retErr);
        return coerced;
      }
      return result;
    } finally {
      this.vars = prevVars;
      this.callDepth--;
    }
  }

  private invokeCallback(cbVal: PhpValue, args: PhpValue[], label: string): PhpValue {
    if (isCallable(cbVal)) {
      return this.callCallableValues(cbVal, args, label);
    }
    if (typeof cbVal === "string") {
      const lower = cbVal.toLowerCase();
      if (lower === "strtoupper") return toDisplayString(args[0] ?? "").toUpperCase();
      if (lower === "strtolower") return toDisplayString(args[0] ?? "").toLowerCase();
      if (lower === "strlen") return toDisplayString(args[0] ?? "").length;
      if (lower === "trim") return toDisplayString(args[0] ?? "").trim();
      if (lower === "ucfirst") {
        const s = toDisplayString(args[0] ?? "");
        return s ? s[0].toUpperCase() + s.slice(1) : "";
      }
      if (lower in this.functions) {
        return this.callCallableValues(this.functions[lower], args, cbVal);
      }
    }
    throw new Error(`El callback proporcionado a ${label}() no es invocable.`);
  }

  private parseArrayLiteral(inner: string): PhpArray {
    const arr = makeArray();
    const items = splitTopLevel(inner, ",");
    for (const rawItem of items) {
      const item = rawItem.trim();
      if (!item) continue;
      const arrowParts = splitTopLevel(item, "=>");
      if (arrowParts.length >= 2) {
        const keyVal = this.evalExpr(arrowParts[0]);
        const valExpr = arrowParts.slice(1).join("=>").trim();
        setArrayValue(arr, phpToArrayKey(keyVal), this.evalExpr(valExpr));
      } else {
        setArrayValue(arr, null, this.evalExpr(item));
      }
    }
    return arr;
  }

  evalMatch(raw: string): PhpValue {
    const openParen = raw.indexOf("(");
    const closeParen = findMatchingChar(raw, openParen, "(", ")");
    if (closeParen === -1) return null;
    const subject = this.evalExpr(raw.slice(openParen + 1, closeParen));

    const openBrace = raw.indexOf("{", closeParen);
    const closeBrace = findMatchingChar(raw, openBrace, "{", "}");
    if (openBrace === -1 || closeBrace === -1) return null;

    const body = raw.slice(openBrace + 1, closeBrace).trim();
    const tokens = splitTopLevel(body, ",").filter((a) => a.length > 0);
    let defaultExpr: string | null = null;
    let pendingConds: string[] = [];

    for (const token of tokens) {
      const arrowParts = splitTopLevel(token, "=>");
      if (arrowParts.length < 2) {
        pendingConds.push(token.trim());
        continue;
      }
      const conds = [...pendingConds, arrowParts[0].trim()].filter(Boolean);
      pendingConds = [];
      const resultExpr = arrowParts.slice(1).join("=>").trim();

      if (conds.includes("default")) {
        defaultExpr = resultExpr;
        continue;
      }

      for (const cand of conds) {
        const candVal = this.evalExpr(cand);
        if (candVal === subject) {
          return this.evalExpr(resultExpr);
        }
      }
    }

    return defaultExpr !== null ? this.evalExpr(defaultExpr) : null;
  }

  evalExpr(raw: string): PhpValue {
    const expr = this.unwrapParens(raw);
    if (expr === "") return "";

    // Arrow function: fn($x) => expr
    const arrowMatch = expr.match(/^fn\s*\(/i);
    if (arrowMatch) {
      const openParen = expr.indexOf("(");
      const closeParen = findMatchingChar(expr, openParen, "(", ")");
      if (closeParen === -1) throw new Error("Paréntesis sin cerrar en función flecha fn().");
      const params = parseParams(expr.slice(openParen + 1, closeParen));
      const tail = expr.slice(closeParen + 1);
      const arrowIdx = tail.indexOf("=>");
      if (arrowIdx === -1) throw new Error("Falta '=>' en la función flecha.");
      const retPart = tail.slice(0, arrowIdx).trim();
      const returnType = retPart.startsWith(":") ? retPart.slice(1).trim() : undefined;
      const bodyExpr = tail.slice(arrowIdx + 2).trim();
      return {
        __callable: true,
        params,
        returnType,
        expr: bodyExpr,
        captured: { ...this.vars },
      };
    }

    // Anonymous function / Closure: function($x) use ($y) { ... }
    if (/^function\s*\(/i.test(expr)) {
      const openParen = expr.indexOf("(");
      const closeParen = findMatchingChar(expr, openParen, "(", ")");
      if (closeParen === -1) throw new Error("Paréntesis sin cerrar en función anónima.");
      const params = parseParams(expr.slice(openParen + 1, closeParen));
      let cursor = closeParen + 1;
      const captured: Record<string, PhpValue> = {};

      const afterParams = expr.slice(cursor);
      const useMatch = afterParams.match(/^\s*use\s*\(/i);
      if (useMatch) {
        const useOpen = cursor + useMatch[0].length - 1;
        const useClose = findMatchingChar(expr, useOpen, "(", ")");
        if (useClose === -1) throw new Error("Paréntesis sin cerrar en use(...).");
        const useVars = splitTopLevel(expr.slice(useOpen + 1, useClose), ",");
        for (const uv of useVars) {
          const name = uv.replace(/^\s*\$?/, "").trim();
          if (name && name in this.vars) {
            captured[name] = this.vars[name];
          }
        }
        cursor = useClose + 1;
      }

      const openBrace = expr.indexOf("{", cursor);
      const closeBrace = findMatchingChar(expr, openBrace, "{", "}");
      if (openBrace === -1 || closeBrace === -1) {
        throw new Error("Faltan llaves '{ }' en función anónima.");
      }
      const retSlice = expr.slice(cursor, openBrace).trim();
      const returnType = retSlice.startsWith(":") ? retSlice.slice(1).trim() : undefined;

      return {
        __callable: true,
        params,
        returnType,
        body: expr.slice(openBrace + 1, closeBrace),
        captured,
      };
    }

    if (/^match\s*\(/i.test(expr)) {
      return this.evalMatch(expr);
    }

    // Null coalescing
    const coalesce = findTopLevelOperator(expr, ["??"]);
    if (coalesce) {
      const leftExpr = expr.slice(0, coalesce.index).trim();
      const rightExpr = expr.slice(coalesce.index + 2).trim();
      const leftVal = this.evalExpr(leftExpr);
      return leftVal !== null ? leftVal : this.evalExpr(rightExpr);
    }

    // Ternary ? :
    const qIdx = findTopLevelOperator(expr, ["?"]);
    if (qIdx && expr[qIdx.index + 1] !== "?") {
      const colonParts = splitTopLevel(expr.slice(qIdx.index + 1), ":");
      if (colonParts.length >= 2) {
        const cond = this.evalExpr(expr.slice(0, qIdx.index));
        return toBool(cond)
          ? this.evalExpr(colonParts[0])
          : this.evalExpr(colonParts.slice(1).join(":"));
      }
    }

    // Logical OR
    const orOp = findTopLevelOperator(expr, ["||"]);
    if (orOp) {
      const left = this.evalExpr(expr.slice(0, orOp.index));
      if (toBool(left)) return true;
      return toBool(this.evalExpr(expr.slice(orOp.index + 2)));
    }

    // Logical AND
    const andOp = findTopLevelOperator(expr, ["&&"]);
    if (andOp) {
      const left = this.evalExpr(expr.slice(0, andOp.index));
      if (!toBool(left)) return false;
      return toBool(this.evalExpr(expr.slice(andOp.index + 2)));
    }

    // Comparisons
    const cmpOp = findTopLevelOperator(expr, [
      "===",
      "!==",
      "<=>",
      "==",
      "!=",
      ">=",
      "<=",
      ">",
      "<",
    ]);
    if (cmpOp) {
      const l = this.evalExpr(expr.slice(0, cmpOp.index));
      const r = this.evalExpr(expr.slice(cmpOp.index + cmpOp.op.length));
      switch (cmpOp.op) {
        case "===":
          return l === r;
        case "!==":
          return l !== r;
        case "==":
          return phpLooseEqual(l, r);
        case "!=":
          return !phpLooseEqual(l, r);
        case ">":
          return toNumber(l) > toNumber(r);
        case "<":
          return toNumber(l) < toNumber(r);
        case ">=":
          return toNumber(l) >= toNumber(r);
        case "<=":
          return toNumber(l) <= toNumber(r);
        case "<=>": {
          const nl = toNumber(l);
          const nr = toNumber(r);
          return nl < nr ? -1 : nl > nr ? 1 : 0;
        }
      }
    }

    // String concatenation (.)
    const dotOp = findTopLevelOperator(expr, ["."]);
    if (dotOp) {
      const l = this.evalExpr(expr.slice(0, dotOp.index));
      const r = this.evalExpr(expr.slice(dotOp.index + 1));
      return toDisplayString(l) + toDisplayString(r);
    }

    // Additive (+, -)
    const addOp = findTopLevelOperator(expr, ["+", "-"]);
    if (addOp && addOp.index > 0) {
      const l = this.evalExpr(expr.slice(0, addOp.index));
      const r = this.evalExpr(expr.slice(addOp.index + 1));
      return addOp.op === "+" ? toNumber(l) + toNumber(r) : toNumber(l) - toNumber(r);
    }

    // Multiplicative (*, /, %)
    const mulOp = findTopLevelOperator(expr, ["*", "/", "%"]);
    if (mulOp) {
      const l = this.evalExpr(expr.slice(0, mulOp.index));
      const r = this.evalExpr(expr.slice(mulOp.index + 1));
      if (mulOp.op === "*") return toNumber(l) * toNumber(r);
      if (mulOp.op === "/") return toNumber(r) === 0 ? 0 : toNumber(l) / toNumber(r);
      return toNumber(r) === 0 ? 0 : toNumber(l) % toNumber(r);
    }

    // Unary NOT (!)
    if (expr.startsWith("!")) {
      return !toBool(this.evalExpr(expr.slice(1)));
    }

    // Unary minus
    if (expr.startsWith("-")) {
      return -toNumber(this.evalExpr(expr.slice(1)));
    }

    // Literals
    const lower = expr.toLowerCase();
    if (lower === "true") return true;
    if (lower === "false") return false;
    if (lower === "null") return null;

    if (/^\d+(?:\.\d+)?$/.test(expr)) {
      return Number(expr);
    }

    // Short array literal: [1, 2, 3] or ["a" => 1]
    if (expr.startsWith("[") && findMatchingChar(expr, 0, "[", "]") === expr.length - 1) {
      return this.parseArrayLiteral(expr.slice(1, -1));
    }

    // Long array literal: array(...)
    if (/^array\s*\(/i.test(expr)) {
      const openParen = expr.indexOf("(");
      if (findMatchingChar(expr, openParen, "(", ")") === expr.length - 1) {
        return this.parseArrayLiteral(expr.slice(openParen + 1, -1));
      }
    }

    // Single-quoted string
    if (expr.startsWith("'") && expr.endsWith("'") && expr.length >= 2) {
      return expr.slice(1, -1).replace(/\\'/g, "'").replace(/\\\\/g, "\\");
    }

    // Double-quoted string with interpolation (including {$arr[0]} / {$arr['k']})
    if (expr.startsWith('"') && expr.endsWith('"') && expr.length >= 2) {
      const inner = expr.slice(1, -1);
      return inner
        .replace(/\\n/g, "\n")
        .replace(/\\t/g, "\t")
        .replace(/\\"/g, '"')
        .replace(/\\\\/g, "\\")
        .replace(
          /\{\$([a-zA-Z_][a-zA-Z0-9_]*)\[([^\]]+)\]\}|\{\$([a-zA-Z_][a-zA-Z0-9_]*)\}|\$([a-zA-Z_][a-zA-Z0-9_]*)\[(\d+)\b\]|\$([a-zA-Z_][a-zA-Z0-9_]*)/g,
          (_, arrB, keyB, varB, arrPlain, idxPlain, varPlain) => {
            if (arrB) {
              const container = this.vars[arrB];
              if (container && isArray(container)) {
                const keyVal = this.evalExpr(keyB);
                const found = getArrayValue(container, phpToArrayKey(keyVal));
                return found !== undefined ? toDisplayString(found) : "";
              }
              return "";
            }
            if (arrPlain) {
              const container = this.vars[arrPlain];
              if (container && isArray(container)) {
                const found = getArrayValue(container, Number(idxPlain));
                return found !== undefined ? toDisplayString(found) : "";
              }
              return "";
            }
            const name = varB || varPlain;
            return name in this.vars ? toDisplayString(this.vars[name]) : `$${name}`;
          }
        );
    }

    // Array subscript access: $arr[key] or $arr[k1][k2]
    if (expr.startsWith("$") && expr.endsWith("]")) {
      const baseMatch = expr.match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)\s*\[/);
      if (baseMatch) {
        let cursor = expr.indexOf("[");
        let current: PhpValue = baseMatch[1] in this.vars ? this.vars[baseMatch[1]] : null;
        let valid = true;
        while (cursor < expr.length) {
          if (expr[cursor] !== "[") {
            valid = false;
            break;
          }
          const closeBr = findMatchingChar(expr, cursor, "[", "]");
          if (closeBr === -1) {
            valid = false;
            break;
          }
          const keyExpr = expr.slice(cursor + 1, closeBr).trim();
          const keyVal = this.evalExpr(keyExpr);
          if (isArray(current)) {
            const v = getArrayValue(current, phpToArrayKey(keyVal));
            current = v !== undefined ? v : null;
          } else {
            current = null;
          }
          cursor = closeBr + 1;
          while (cursor < expr.length && /\s/.test(expr[cursor])) cursor++;
        }
        if (valid) return current;
      }
    }

    // Calling a closure/arrow function stored in a variable: $fn(...)
    const varCallMatch = expr.match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/);
    if (varCallMatch) {
      const openParen = expr.indexOf("(");
      const closeParen = findMatchingChar(expr, openParen, "(", ")");
      if (closeParen === expr.length - 1) {
        const name = varCallMatch[1];
        const maybeFn = this.vars[name];
        if (!maybeFn || !isCallable(maybeFn)) {
          throw new Error(`La variable $${name} no contiene una función invocable.`);
        }
        return this.callCallable(maybeFn, expr.slice(openParen + 1, closeParen), `$${name}`);
      }
    }

    // Built-in helpers & array functions
    const fnCallMatch = expr.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/);
    if (fnCallMatch) {
      const openParen = expr.indexOf("(");
      const closeParen = findMatchingChar(expr, openParen, "(", ")");
      if (closeParen === expr.length - 1) {
        const fnName = fnCallMatch[1];
        const rawArgs = expr.slice(openParen + 1, closeParen).trim();
        const lowerName = fnName.toLowerCase();

        if (lowerName === "isset") {
          const arrSub = rawArgs.match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)\s*\[([\s\S]+)\]$/);
          if (arrSub) {
            const target = this.vars[arrSub[1]];
            if (!target || !isArray(target)) return false;
            const val = getArrayValue(target, phpToArrayKey(this.evalExpr(arrSub[2])));
            return val !== undefined && val !== null;
          }
          const v = rawArgs.match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)$/);
          if (v) return v[1] in this.vars && this.vars[v[1]] !== null;
        }
        if (lowerName === "is_null") {
          const v = rawArgs.match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)$/);
          if (v) return !(v[1] in this.vars) || this.vars[v[1]] === null;
        }
        if (lowerName === "empty") {
          const arrSub = rawArgs.match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)\s*\[([\s\S]+)\]$/);
          if (arrSub) {
            const target = this.vars[arrSub[1]];
            if (!target || !isArray(target)) return true;
            const val = getArrayValue(target, phpToArrayKey(this.evalExpr(arrSub[2])));
            return val === undefined || !toBool(val);
          }
          const v = rawArgs.match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)$/);
          if (v) return !(v[1] in this.vars) || !toBool(this.vars[v[1]]);
        }
        if (lowerName === "strtoupper") {
          return toDisplayString(this.evalExpr(rawArgs)).toUpperCase();
        }
        if (lowerName === "strtolower") {
          return toDisplayString(this.evalExpr(rawArgs)).toLowerCase();
        }
        if (lowerName === "trim") {
          return toDisplayString(this.evalExpr(rawArgs)).trim();
        }
        if (lowerName === "strlen") {
          return toDisplayString(this.evalExpr(rawArgs)).length;
        }
        if (lowerName === "round") {
          const args = splitTopLevel(rawArgs, ",");
          const num = toNumber(this.evalExpr(args[0]));
          const dec = args[1] ? toNumber(this.evalExpr(args[1])) : 0;
          const factor = 10 ** dec;
          return Math.round(num * factor) / factor;
        }
        if (lowerName === "count") {
          const val = this.evalExpr(rawArgs);
          return isArray(val) ? val.entries.length : 0;
        }
        if (lowerName === "implode" || lowerName === "join") {
          const args = splitTopLevel(rawArgs, ",");
          if (args.length === 1) {
            const arr = this.evalExpr(args[0]);
            return isArray(arr) ? arr.entries.map((e) => toDisplayString(e.value)).join("") : "";
          }
          const sep = toDisplayString(this.evalExpr(args[0]));
          const arr = this.evalExpr(args[1]);
          return isArray(arr) ? arr.entries.map((e) => toDisplayString(e.value)).join(sep) : "";
        }
        if (lowerName === "explode") {
          const args = splitTopLevel(rawArgs, ",");
          const sep = toDisplayString(this.evalExpr(args[0]));
          const str = toDisplayString(this.evalExpr(args[1]));
          return makeArray(str.split(sep).map((part, idx) => ({ key: idx, value: part })));
        }
        if (lowerName === "in_array") {
          const args = splitTopLevel(rawArgs, ",");
          const needle = this.evalExpr(args[0]);
          const haystack = this.evalExpr(args[1]);
          const strict = args[2] ? toBool(this.evalExpr(args[2])) : false;
          if (!isArray(haystack)) return false;
          return haystack.entries.some((e) =>
            strict ? e.value === needle : phpLooseEqual(e.value, needle)
          );
        }
        if (lowerName === "array_search") {
          const args = splitTopLevel(rawArgs, ",");
          const needle = this.evalExpr(args[0]);
          const haystack = this.evalExpr(args[1]);
          const strict = args[2] ? toBool(this.evalExpr(args[2])) : false;
          if (!isArray(haystack)) return false;
          const found = haystack.entries.find((e) =>
            strict ? e.value === needle : phpLooseEqual(e.value, needle)
          );
          return found ? found.key : false;
        }
        if (lowerName === "array_key_exists") {
          const args = splitTopLevel(rawArgs, ",");
          const key = phpToArrayKey(this.evalExpr(args[0]));
          const arr = this.evalExpr(args[1]);
          if (!isArray(arr)) return false;
          return arr.entries.some((e) => e.key === key);
        }
        if (lowerName === "array_keys") {
          const arr = this.evalExpr(rawArgs);
          if (!isArray(arr)) return makeArray();
          return makeArray(arr.entries.map((e, idx) => ({ key: idx, value: e.key })));
        }
        if (lowerName === "array_values") {
          const arr = this.evalExpr(rawArgs);
          if (!isArray(arr)) return makeArray();
          return makeArray(arr.entries.map((e, idx) => ({ key: idx, value: e.value })));
        }
        if (lowerName === "array_map") {
          const args = splitTopLevel(rawArgs, ",");
          if (args.length < 2) throw new Error("array_map() requiere un callback y un array.");
          const cb = this.evalExpr(args[0]);
          const arr = this.evalExpr(args[1]);
          if (!isArray(arr)) return makeArray();
          return makeArray(
            arr.entries.map((e) => ({
              key: e.key,
              value: this.invokeCallback(cb, [e.value], "array_map"),
            }))
          );
        }
        if (lowerName === "array_filter") {
          const args = splitTopLevel(rawArgs, ",");
          const arr = this.evalExpr(args[0]);
          if (!isArray(arr)) return makeArray();
          if (args.length < 2 || !args[1]) {
            return makeArray(arr.entries.filter((e) => toBool(e.value)));
          }
          const cb = this.evalExpr(args[1]);
          return makeArray(
            arr.entries.filter((e) =>
              toBool(this.invokeCallback(cb, [e.value, e.key], "array_filter"))
            )
          );
        }
        if (lowerName === "array_reduce") {
          const args = splitTopLevel(rawArgs, ",");
          const arr = this.evalExpr(args[0]);
          const cb = this.evalExpr(args[1]);
          let acc: PhpValue = args[2] !== undefined ? this.evalExpr(args[2]) : null;
          if (!isArray(arr)) return acc;
          for (const e of arr.entries) {
            acc = this.invokeCallback(cb, [acc, e.value], "array_reduce");
          }
          return acc;
        }
        if (lowerName === "array_merge") {
          const args = splitTopLevel(rawArgs, ",");
          const out = makeArray();
          for (const a of args) {
            const val = this.evalExpr(a);
            if (!isArray(val)) continue;
            for (const e of val.entries) {
              if (typeof e.key === "number") {
                setArrayValue(out, null, e.value);
              } else {
                setArrayValue(out, e.key, e.value);
              }
            }
          }
          return out;
        }
        if (lowerName === "array_push") {
          const args = splitTopLevel(rawArgs, ",");
          const varMatch = args[0]?.match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)$/);
          if (varMatch && isArray(this.vars[varMatch[1]])) {
            const arr = this.vars[varMatch[1]] as PhpArray;
            for (let k = 1; k < args.length; k++) {
              setArrayValue(arr, null, this.evalExpr(args[k]));
            }
            return arr.entries.length;
          }
          return 0;
        }
        if (lowerName === "sort" || lowerName === "rsort") {
          const v = rawArgs.match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)$/);
          if (!v || !isArray(this.vars[v[1]])) return false;
          const arr = this.vars[v[1]] as PhpArray;
          const values = arr.entries.map((e) => e.value).sort(phpCompareSort);
          if (lowerName === "rsort") values.reverse();
          arr.entries = values.map((val, idx) => ({ key: idx, value: val }));
          return true;
        }
        if (lowerName === "asort" || lowerName === "arsort") {
          const v = rawArgs.match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)$/);
          if (!v || !isArray(this.vars[v[1]])) return false;
          const arr = this.vars[v[1]] as PhpArray;
          arr.entries.sort((a, b) => phpCompareSort(a.value, b.value));
          if (lowerName === "arsort") arr.entries.reverse();
          return true;
        }
        if (lowerName === "ksort" || lowerName === "krsort") {
          const v = rawArgs.match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)$/);
          if (!v || !isArray(this.vars[v[1]])) return false;
          const arr = this.vars[v[1]] as PhpArray;
          arr.entries.sort((a, b) => phpCompareSort(a.key, b.key));
          if (lowerName === "krsort") arr.entries.reverse();
          return true;
        }
        if (lowerName === "array_sum") {
          const val = this.evalExpr(rawArgs);
          if (!isArray(val)) return 0;
          return val.entries.reduce((sum, e) => sum + toNumber(e.value), 0);
        }
        if (lowerName === "print_r") {
          const val = this.evalExpr(rawArgs);
          const rendered = isArray(val)
            ? `Array ( ${val.entries.map((e) => `[${e.key}] => ${toDisplayString(e.value)}`).join(" ")} )`
            : toDisplayString(val);
          this.ranEcho = true;
          this.output += rendered;
          return true;
        }

        const userFn = this.functions[lowerName];
        if (userFn) {
          return this.callCallable(userFn, rawArgs, fnName);
        }
      }
    }

    // Variable lookup
    const varMatch = expr.match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)$/);
    if (varMatch) {
      return varMatch[1] in this.vars ? this.vars[varMatch[1]] : null;
    }

    // Constant lookup
    if (/^[A-Z_][A-Z0-9_]*$/.test(expr) && expr in this.consts) {
      return this.consts[expr];
    }

    return expr;
  }

  private execSingleStatement(stmt: string): ExecSignal {
    const s = stmt.trim();
    if (!s) return { type: "ok" };

    // declare(strict_types=1)
    if (/^declare\s*\(\s*strict_types\s*=\s*1\s*\)$/i.test(s)) {
      this.strictTypes = true;
      return { type: "ok" };
    }

    // global $x, $y
    const globalMatch = s.match(/^global\s+(.+)$/i);
    if (globalMatch) {
      const names = splitTopLevel(globalMatch[1], ",");
      for (const n of names) {
        const clean = n.replace(/^\s*\$/, "").trim();
        if (clean && clean in this.globalVars) {
          this.vars[clean] = this.globalVars[clean];
        }
      }
      return { type: "ok" };
    }

    // return expr
    const returnMatch = s.match(/^return\b(?:\s+([\s\S]+))?$/i);
    if (returnMatch) {
      const val = returnMatch[1] ? this.evalExpr(returnMatch[1]) : null;
      return { type: "return", value: val };
    }

    // echo / print
    const echoMatch = s.match(/^(echo|print)\s+([\s\S]+)$/i);
    if (echoMatch) {
      this.ranEcho = true;
      const args = splitTopLevel(echoMatch[2], ",");
      for (const arg of args) {
        this.output += toDisplayString(this.evalExpr(arg));
      }
      return { type: "ok" };
    }

    // const NAME = expr
    const constMatch = s.match(/^const\s+([A-Z_][A-Z0-9_]*)\s*=\s*([\s\S]+)$/);
    if (constMatch) {
      this.consts[constMatch[1]] = this.evalExpr(constMatch[2]);
      return { type: "ok" };
    }

    // Increment / decrement
    const incMatch = s.match(/^(?:\+\+\$([a-zA-Z_][a-zA-Z0-9_]*)|\$([a-zA-Z_][a-zA-Z0-9_]*)\+\+)$/);
    if (incMatch) {
      const name = incMatch[1] || incMatch[2];
      this.vars[name] = toNumber(this.vars[name] ?? 0) + 1;
      return { type: "ok" };
    }
    const decMatch = s.match(/^(?:--\$([a-zA-Z_][a-zA-Z0-9_]*)|\$([a-zA-Z_][a-zA-Z0-9_]*)--)$/);
    if (decMatch) {
      const name = decMatch[1] || decMatch[2];
      this.vars[name] = toNumber(this.vars[name] ?? 0) - 1;
      return { type: "ok" };
    }

    // Compound assignment: +=, -=, .=
    const compoundMatch = s.match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)\s*(\+=|-=|\.=)\s*([\s\S]+)$/);
    if (compoundMatch) {
      const [, name, op, rhs] = compoundMatch;
      const curr = this.vars[name] ?? (op === ".=" ? "" : 0);
      const val = this.evalExpr(rhs);
      if (op === "+=") this.vars[name] = toNumber(curr) + toNumber(val);
      else if (op === "-=") this.vars[name] = toNumber(curr) - toNumber(val);
      else this.vars[name] = toDisplayString(curr) + toDisplayString(val);
      return { type: "ok" };
    }

    // Array destructuring: [$a, $b] = $arr; or ["k" => $v] = $arr; or list($a, $b) = $arr;
    if (s.startsWith("[") || /^list\s*\(/i.test(s)) {
      const openIdx = s.startsWith("[") ? 0 : s.indexOf("(");
      const openCh = s[openIdx];
      const closeCh = openCh === "[" ? "]" : ")";
      const closeIdx = findMatchingChar(s, openIdx, openCh, closeCh);
      if (closeIdx !== -1) {
        const afterClose = s.slice(closeIdx + 1).trim();
        if (afterClose.startsWith("=")) {
          const rhsExpr = afterClose.slice(1).trim();
          const sourceVal = this.evalExpr(rhsExpr);
          if (!isArray(sourceVal)) {
            throw new Error("La desestructuración requiere un array en el lado derecho.");
          }
          const inner = s.slice(openIdx + 1, closeIdx);
          const targets = splitTopLevel(inner, ",");
          targets.forEach((rawTarget, idx) => {
            const target = rawTarget.trim();
            if (!target) return; // skipped slot like [, $b]
            const arrowParts = splitTopLevel(target, "=>");
            if (arrowParts.length >= 2) {
              const keyVal = phpToArrayKey(this.evalExpr(arrowParts[0]));
              const varMatch = arrowParts.slice(1).join("=>").trim().match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)$/);
              if (varMatch) {
                const v = getArrayValue(sourceVal, keyVal);
                this.vars[varMatch[1]] = v !== undefined ? v : null;
              }
            } else {
              const varMatch = target.match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)$/);
              if (varMatch) {
                const v = getArrayValue(sourceVal, idx);
                this.vars[varMatch[1]] = v !== undefined ? v : null;
              }
            }
          });
          return { type: "ok" };
        }
      }
    }

    // Array element assignment / push: $arr[] = expr; or $arr[key] = expr;
    const arrAssignMatch = s.match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)\s*\[([^\]]*)\]\s*=\s*([\s\S]+)$/);
    if (arrAssignMatch) {
      const [, name, keyRaw, rhs] = arrAssignMatch;
      if (!isArray(this.vars[name])) {
        this.vars[name] = makeArray();
      }
      const arr = this.vars[name] as PhpArray;
      const val = this.evalExpr(rhs);
      if (keyRaw.trim() === "") {
        setArrayValue(arr, null, val);
      } else {
        setArrayValue(arr, phpToArrayKey(this.evalExpr(keyRaw)), val);
      }
      return { type: "ok" };
    }

    // Standard assignment: $x = expr
    const assignMatch = s.match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*([\s\S]+)$/);
    if (assignMatch) {
      const [, name, rhs] = assignMatch;
      this.vars[name] = this.evalExpr(rhs);
      return { type: "ok" };
    }

    // Standalone expression (e.g. calling a void function like saludar("Ana");)
    this.evalExpr(s);
    return { type: "ok" };
  }

  private guardLoop(): void {
    this.iterCount++;
    if (this.iterCount > MAX_ITERATIONS) {
      throw new Error(
        `Bucle detenido por seguridad tras ${MAX_ITERATIONS} iteraciones (revisa tu condición de salida).`
      );
    }
  }

  private readStatementEnd(block: string, start: number): number {
    let quote: string | null = null;
    let braceDepth = 0;
    let parenDepth = 0;
    let bracketDepth = 0;

    for (let i = start; i < block.length; i++) {
      const ch = block[i];
      if (quote) {
        if (ch === "\\" && i + 1 < block.length) {
          i++;
          continue;
        }
        if (ch === quote) quote = null;
        continue;
      }
      if (ch === '"' || ch === "'") {
        quote = ch;
        continue;
      }
      if (ch === "(") parenDepth++;
      else if (ch === ")") parenDepth--;
      else if (ch === "{") braceDepth++;
      else if (ch === "}") braceDepth--;
      else if (ch === "[") bracketDepth++;
      else if (ch === "]") bracketDepth--;
      else if (ch === ";" && braceDepth === 0 && parenDepth === 0 && bracketDepth === 0) {
        return i;
      }
    }
    return -1;
  }

  execBlock(rawBlock: string): ExecSignal {
    const block = rawBlock.trim();
    let i = 0;

    while (i < block.length) {
      while (i < block.length && /\s/.test(block[i])) i++;
      if (i >= block.length) break;

      const rest = block.slice(i);

      // Named function definition: function nombre(...) : tipo { ... }
      const fnDefMatch = rest.match(/^function\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/i);
      if (fnDefMatch) {
        const fnName = fnDefMatch[1].toLowerCase();
        const openParen = block.indexOf("(", i);
        const closeParen = findMatchingChar(block, openParen, "(", ")");
        if (closeParen === -1) throw new Error(`Falta ')' en la función ${fnDefMatch[1]}.`);
        const params = parseParams(block.slice(openParen + 1, closeParen));

        const openBrace = block.indexOf("{", closeParen);
        if (openBrace === -1) throw new Error(`Falta '{' en la función ${fnDefMatch[1]}.`);
        const closeBrace = findMatchingChar(block, openBrace, "{", "}");
        if (closeBrace === -1) throw new Error(`Falta '}' en la función ${fnDefMatch[1]}.`);

        const retSlice = block.slice(closeParen + 1, openBrace).trim();
        const returnType = retSlice.startsWith(":") ? retSlice.slice(1).trim() : undefined;

        this.functions[fnName] = {
          __callable: true,
          params,
          returnType,
          body: block.slice(openBrace + 1, closeBrace),
          captured: {},
        };

        i = closeBrace + 1;
        continue;
      }

      // if / elseif / else
      const ifMatch = rest.match(/^if\s*\(/i);
      if (ifMatch) {
        let cursor = i;
        let executed = false;

        while (true) {
          const slice = block.slice(cursor);
          const branchMatch = slice.match(/^\s*(if|elseif|else)\b/i);
          if (!branchMatch) break;
          const keyword = branchMatch[1].toLowerCase();
          let afterKw = cursor + branchMatch[0].length;
          while (afterKw < block.length && /\s/.test(block[afterKw])) afterKw++;

          let conditionResult = true;
          if (keyword === "if" || keyword === "elseif") {
            if (block[afterKw] !== "(") break;
            const closeCond = findMatchingChar(block, afterKw, "(", ")");
            if (closeCond === -1) throw new Error("Falta paréntesis de cierre en if.");
            const condExpr = block.slice(afterKw + 1, closeCond);
            conditionResult = !executed && toBool(this.evalExpr(condExpr));
            afterKw = closeCond + 1;
            while (afterKw < block.length && /\s/.test(block[afterKw])) afterKw++;
          } else {
            conditionResult = !executed;
          }

          if (block[afterKw] !== "{") {
            throw new Error(`Falta llave de apertura '{' en ${keyword}.`);
          }
          const closeBrace = findMatchingChar(block, afterKw, "{", "}");
          if (closeBrace === -1) throw new Error(`Falta llave de cierre '}' en ${keyword}.`);

          if (conditionResult) {
            executed = true;
            const sig = this.execBlock(block.slice(afterKw + 1, closeBrace));
            if (sig.type !== "ok") return sig;
          }

          cursor = closeBrace + 1;
          const lookAhead = block.slice(cursor).match(/^\s*(elseif|else)\b/i);
          if (!lookAhead) break;
        }

        i = cursor;
        continue;
      }

      // while
      if (/^while\s*\(/i.test(rest)) {
        const openCond = block.indexOf("(", i);
        const closeCond = findMatchingChar(block, openCond, "(", ")");
        if (closeCond === -1) throw new Error("Falta paréntesis de cierre en while.");
        const condExpr = block.slice(openCond + 1, closeCond);
        let openBrace = closeCond + 1;
        while (openBrace < block.length && /\s/.test(block[openBrace])) openBrace++;
        if (block[openBrace] !== "{") throw new Error("Falta llave '{' en while.");
        const closeBrace = findMatchingChar(block, openBrace, "{", "}");
        if (closeBrace === -1) throw new Error("Falta llave '}' en while.");
        const body = block.slice(openBrace + 1, closeBrace);

        while (toBool(this.evalExpr(condExpr))) {
          this.guardLoop();
          const sig = this.execBlock(body);
          if (sig.type === "break") break;
          if (sig.type === "return") return sig;
          if (sig.type === "continue") continue;
        }

        i = closeBrace + 1;
        continue;
      }

      // do { ... } while (cond);
      if (/^do\b/i.test(rest)) {
        let openBrace = i + 2;
        while (openBrace < block.length && /\s/.test(block[openBrace])) openBrace++;
        if (block[openBrace] !== "{") throw new Error("Falta llave '{' en do.");
        const closeBrace = findMatchingChar(block, openBrace, "{", "}");
        if (closeBrace === -1) throw new Error("Falta llave '}' en do.");
        const body = block.slice(openBrace + 1, closeBrace);

        const afterBody = block.slice(closeBrace + 1);
        const whileTail = afterBody.match(/^\s*while\s*\(/i);
        if (!whileTail) throw new Error("Falta while (...) al final de do.");
        const openCond = closeBrace + 1 + whileTail[0].length - 1;
        const closeCond = findMatchingChar(block, openCond, "(", ")");
        if (closeCond === -1) throw new Error("Falta paréntesis en while del bloque do...while.");
        const condExpr = block.slice(openCond + 1, closeCond);

        do {
          this.guardLoop();
          const sig = this.execBlock(body);
          if (sig.type === "break") break;
          if (sig.type === "return") return sig;
          if (sig.type === "continue") continue;
        } while (toBool(this.evalExpr(condExpr)));

        const semiIdx = block.indexOf(";", closeCond + 1);
        i = semiIdx === -1 ? closeCond + 1 : semiIdx + 1;
        continue;
      }

      // for (init; cond; step) { ... }
      if (/^for\s*\(/i.test(rest)) {
        const openParen = block.indexOf("(", i);
        const closeParen = findMatchingChar(block, openParen, "(", ")");
        if (closeParen === -1) throw new Error("Falta paréntesis de cierre en for.");
        const headerParts = splitTopLevel(block.slice(openParen + 1, closeParen), ";");
        if (headerParts.length !== 3) {
          throw new Error("El bucle for necesita 3 partes separadas por punto y coma (;).");
        }
        const [initPart, condPart, stepPart] = headerParts;

        let openBrace = closeParen + 1;
        while (openBrace < block.length && /\s/.test(block[openBrace])) openBrace++;
        if (block[openBrace] !== "{") throw new Error("Falta llave '{' en for.");
        const closeBrace = findMatchingChar(block, openBrace, "{", "}");
        if (closeBrace === -1) throw new Error("Falta llave '}' en for.");
        const body = block.slice(openBrace + 1, closeBrace);

        if (initPart) {
          for (const part of splitTopLevel(initPart, ",")) {
            this.execSingleStatement(part);
          }
        }

        while (!condPart || toBool(this.evalExpr(condPart))) {
          this.guardLoop();
          const sig = this.execBlock(body);
          if (sig.type === "break") break;
          if (sig.type === "return") return sig;
          if (stepPart) {
            for (const part of splitTopLevel(stepPart, ",")) {
              this.execSingleStatement(part);
            }
          }
        }

        i = closeBrace + 1;
        continue;
      }

      // foreach ($arr as $v) { ... } / foreach ($arr as $k => $v) { ... }
      if (/^foreach\s*\(/i.test(rest)) {
        const openParen = block.indexOf("(", i);
        const closeParen = findMatchingChar(block, openParen, "(", ")");
        if (closeParen === -1) throw new Error("Falta paréntesis de cierre en foreach.");
        const header = block.slice(openParen + 1, closeParen).trim();
        const asMatch = header.match(/^([\s\S]+?)\s+as\s+([\s\S]+)$/i);
        if (!asMatch) {
          throw new Error("Sintaxis inválida en foreach. Usa foreach ($array as $valor).");
        }
        const iterable = this.evalExpr(asMatch[1].trim());
        const binding = asMatch[2].trim();
        const kvParts = splitTopLevel(binding, "=>");
        let keyVar: string | null = null;
        let valVar: string | null = null;
        if (kvParts.length >= 2) {
          const km = kvParts[0].trim().match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)$/);
          const vm = kvParts.slice(1).join("=>").trim().match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)$/);
          keyVar = km ? km[1] : null;
          valVar = vm ? vm[1] : null;
        } else {
          const vm = binding.match(/^\$([a-zA-Z_][a-zA-Z0-9_]*)$/);
          valVar = vm ? vm[1] : null;
        }

        let openBrace = closeParen + 1;
        while (openBrace < block.length && /\s/.test(block[openBrace])) openBrace++;
        if (block[openBrace] !== "{") throw new Error("Falta llave '{' en foreach.");
        const closeBrace = findMatchingChar(block, openBrace, "{", "}");
        if (closeBrace === -1) throw new Error("Falta llave '}' en foreach.");
        const body = block.slice(openBrace + 1, closeBrace);

        if (isArray(iterable)) {
          for (const entry of iterable.entries) {
            this.guardLoop();
            if (keyVar) this.vars[keyVar] = entry.key;
            if (valVar) this.vars[valVar] = entry.value;
            const sig = this.execBlock(body);
            if (sig.type === "break") break;
            if (sig.type === "return") return sig;
            if (sig.type === "continue") continue;
          }
        }

        i = closeBrace + 1;
        continue;
      }

      // switch (expr) { case ...: ... break; default: ... }
      if (/^switch\s*\(/i.test(rest)) {
        const openParen = block.indexOf("(", i);
        const closeParen = findMatchingChar(block, openParen, "(", ")");
        if (closeParen === -1) throw new Error("Falta paréntesis de cierre en switch.");
        const subject = this.evalExpr(block.slice(openParen + 1, closeParen));

        let openBrace = closeParen + 1;
        while (openBrace < block.length && /\s/.test(block[openBrace])) openBrace++;
        if (block[openBrace] !== "{") throw new Error("Falta llave '{' en switch.");
        const closeBrace = findMatchingChar(block, openBrace, "{", "}");
        if (closeBrace === -1) throw new Error("Falta llave '}' en switch.");

        const switchBody = block.slice(openBrace + 1, closeBrace);
        const labelRegex = /\b(case\s+(?:"[^"]*"|'[^']*'|[^:]+)|default)\s*:/gi;
        const labels: Array<{ isDefault: boolean; expr: string; start: number; bodyStart: number }> = [];
        let m: RegExpExecArray | null;
        while ((m = labelRegex.exec(switchBody)) !== null) {
          const isDefault = m[1].toLowerCase() === "default";
          labels.push({
            isDefault,
            expr: isDefault ? "" : m[1].replace(/^case\s+/i, "").trim(),
            start: m.index,
            bodyStart: m.index + m[0].length,
          });
        }

        let startIdx = -1;
        for (let k = 0; k < labels.length; k++) {
          if (!labels[k].isDefault && phpLooseEqual(subject, this.evalExpr(labels[k].expr))) {
            startIdx = k;
            break;
          }
        }
        if (startIdx === -1) {
          startIdx = labels.findIndex((l) => l.isDefault);
        }

        if (startIdx !== -1) {
          for (let k = startIdx; k < labels.length; k++) {
            const segEnd = k + 1 < labels.length ? labels[k + 1].start : switchBody.length;
            const sig = this.execBlock(switchBody.slice(labels[k].bodyStart, segEnd));
            if (sig.type === "break") break;
            if (sig.type === "return") return sig;
            if (sig.type === "continue") return { type: "continue" };
          }
        }

        i = closeBrace + 1;
        continue;
      }

      // break / continue
      if (/^break\s*;/i.test(rest)) {
        return { type: "break" };
      }
      if (/^continue\s*;/i.test(rest)) {
        return { type: "continue" };
      }

      // Regular statement terminated with ;
      const semi = this.readStatementEnd(block, i);
      if (semi === -1) {
        throw new Error("Revisa que todas tus instrucciones terminen con punto y coma (;).");
      }
      const stmt = block.slice(i, semi).trim();
      const sig = this.execSingleStatement(stmt);
      if (sig.type !== "ok") return sig;
      i = semi + 1;
    }

    return { type: "ok" };
  }
}

export function simulatePhp(source: string): PhpSimulationResult {
  try {
    const cleaned = stripPhpTagsAndComments(source);
    const runtime = new PhpRuntime();
    runtime.execBlock(cleaned);

    if (!runtime.ranEcho) {
      return {
        output: "Script ejecutado con éxito. Usa 'echo' o 'print' para mostrar resultados.",
        isError: false,
        ranEcho: false,
      };
    }

    return {
      output: runtime.output,
      isError: false,
      ranEcho: true,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Error de sintaxis";
    return {
      output: `Error de sintaxis: ${msg}`,
      isError: true,
      ranEcho: false,
    };
  }
}
