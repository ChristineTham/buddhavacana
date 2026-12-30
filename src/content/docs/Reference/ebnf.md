---
title: "Extended Backus-Naur-Form"
sidebar:
  label: "EBNF"
description: >
  Extended Backus–Naur form (EBNF) is a family of metasyntax notations, any of
  which can be used to express a context-free grammar. EBNF is used to make a
  formal description of a formal language such as a computer programming
  language.
---

```mermaid
railroad
title Extended Backus-Naur form (EBNF)
grammar = zeroOrMore(nonterminal("rule"));
rule = sequence(nonterminal("lhs"), terminal("="), nonterminal("rhs"), terminal(";"));
lhs = nonterminal("identifier");
rhs = choice(
  nonterminal("identifier"),
  nonterminal("terminal_symbol"),
  sequence(terminal("["), nonterminal("rhs"), terminal("]"), special("optional")),
  sequence(terminal("{"), nonterminal("rhs"), terminal("}"), special("repetition")),
  sequence(terminal("("), nonterminal("rhs"), terminal(")"), special("group")),
  sequence(nonterminal("rhs"), terminal("|"), nonterminal("rhs"), special("choice")),
  sequence(nonterminal("rhs"), terminal(","), nonterminal("rhs"), special("sequence"))
);
identifier = sequence(nonterminal("letter"), zeroOrMore(choice(nonterminal("letter"), nonterminal("digit"), terminal(" "))));
terminal_symbol = choice(
  sequence(terminal("'"), nonterminal("character"), zeroOrMore(nonterminal("character")), terminal("'")),
  sequence(terminal("\""), nonterminal("character"), zeroOrMore(nonterminal("character")), terminal("\""))
);
character = choice(nonterminal("letter"), nonterminal("digit"), nonterminal("symbol"), terminal(" "));
letter = choice(
  terminal("A"), terminal("B"), terminal("C"), terminal("D"), terminal("E"), terminal("F"), terminal("G"),
  terminal("H"), terminal("I"), terminal("J"), terminal("K"), terminal("L"), terminal("M"), terminal("N"),
  terminal("O"), terminal("P"), terminal("Q"), terminal("R"), terminal("S"), terminal("T"), terminal("U"),
  terminal("V"), terminal("W"), terminal("X"), terminal("Y"), terminal("Z"),
  terminal("a"), terminal("b"), terminal("c"), terminal("d"), terminal("e"), terminal("f"), terminal("g"),
  terminal("h"), terminal("i"), terminal("j"), terminal("k"), terminal("l"), terminal("m"), terminal("n"),
  terminal("o"), terminal("p"), terminal("q"), terminal("r"), terminal("s"), terminal("t"), terminal("u"),
  terminal("v"), terminal("w"), terminal("x"), terminal("y"), terminal("z")
);
digit = choice(terminal("0"), terminal("1"), terminal("2"), terminal("3"), terminal("4"), terminal("5"), terminal("6"), terminal("7"), terminal("8"), terminal("9"));
symbol = choice(
  terminal("["), terminal("]"), terminal("{"), terminal("}"), terminal("("), terminal(")"),
  terminal("<"), terminal(">"), terminal("'"), terminal("\""), terminal("="), terminal("|"),
  terminal("."), terminal(","), terminal(";")
);
```

EBNF Overview
: [Wikipedia](https://en.wikipedia.org/wiki/Extended_Backus–Naur_form)

EBNF 2 Railroad
: [Webpage](https://matthijsgroen.github.io/ebnf2railroad/)

EBNF Parser & Syntax Diagram Renderer
: [Webpage](https://karmin.ch/ebnf/index)

RR - Railroad Diagram Generator
: [Github repo](https://github.com/GuntherRademacher/rr)

PlantUML integration
: [PlantUML](https://plantuml.com/ebnf)
