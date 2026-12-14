import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const code = fs.readFileSync(new URL("../public/js/telefone-br.js", import.meta.url), "utf8");
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(code, sandbox);
const { digitsBR, maskBR, motivoTelefone, mensagemTelefone } = sandbox.tplTelefone;

function ok(raw) {
  assert.equal(motivoTelefone(raw), "", raw);
  assert.equal(digitsBR(raw), "19999990000", raw);
  assert.equal(maskBR(digitsBR(raw)), "(19) 99999-0000", raw);
}

ok("19999990000");
ok("(19) 99999-0000");
ok("19 99999 0000");
ok("19 99999-0000");
ok("+55 19 99999-0000");
ok("+55 (19) 99999-0000");
ok("+5519999990000");
ok("5519999990000");
ok("55 19 99999 0000");
ok("+55 19 9 9999-0000");
ok("019999990000");
ok("0 19 99999-0000");

assert.equal(motivoTelefone("(55) 99999-0000"), "");
assert.equal(digitsBR("+55 55 99999-0000"), "55999990000");
assert.equal(motivoTelefone("+55 55 99999-0000"), "");

assert.equal(motivoTelefone(""), "vazio");
assert.equal(motivoTelefone("   "), "vazio");
assert.equal(motivoTelefone("99999-0000"), "sem_ddd");
assert.equal(motivoTelefone("999990000"), "sem_ddd");
assert.equal(motivoTelefone("33334444"), "incompleto");
assert.equal(motivoTelefone("123"), "incompleto");
assert.equal(motivoTelefone("(19) 3333-4444"), "sem_nove");
assert.equal(motivoTelefone("1199999000"), "sem_nove");
assert.equal(motivoTelefone("(19) 33333-4444"), "sem_nove");
assert.equal(motivoTelefone("(00) 99999-0000"), "ddd");
assert.equal(motivoTelefone("+55 00 99999-0000"), "ddd");

["vazio", "sem_ddd", "incompleto", "sem_nove", "ddd"].forEach(function (codigo) {
  const msg = mensagemTelefone(codigo);
  assert.ok(msg.length > 10, codigo);
  assert.equal(msg.includes("\u2014"), false, codigo);
  assert.equal(msg.includes("\u2013"), false, codigo);
});

console.log("telefone-br: ok");
