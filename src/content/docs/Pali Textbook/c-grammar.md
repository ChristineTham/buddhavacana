---
title: "C: Pali Grammar Specification"
sidebar:
  label: "C: Grammar"
  order: 565
description: >
  A concise diagrammatic representation of Pāḷi Grammar
categories: ["palibook"]
tags: ["grammar"]
---

:::tip[Info]
Part of "A Beginner (Non-Linguist) Guide to Learning Pali"
:::

This chapter presents a concise summary of the structure of Pāḷi grammar
and the technical terms used in Kaccāyana. It is structured using EBNF notation and presented as Syntax Diagrams (also known as "Railroad" diagrams).

## The Pāḷi Alphabet or Orthography (saññā)

### Phonemes {2}

Pāḷi is an oral language consisting of sounds, but can be transcribed in written form using a combination of phonemes. Overall, there are 41 phonemes, which are grouped as consonants and vowels. These phonemes can be rendered in various scripts, or using Roman letters.

```mermaid
railroad
title Phonemes (akkharā)
phoneme = choice(nonterminal("33 × consonant (byañjanā)"), nonterminal("8 × vowel (sarā)"));
```

### Vowels {3}-{5}

The vowels can be short (1 mora in length) or long (2 morae). Some vowels can be short or long depending on circumstances.

```mermaid
railroad
title Vowels (sarā)
vowel = choice(
  sequence(nonterminal("short"), special("rassaṁ, light (lahu), one mora (mattā) in length")),
  sequence(nonterminal("long"), special("dīghaṁ, heavy (garu), two mattā in length")),
  sequence(nonterminal("variable"), special("can be long or short"))
);
short = choice(terminal("a"), terminal("i"), terminal("u"));
long = choice(terminal("ā"), terminal("ī"), terminal("ū"));
variable = choice(terminal("e"), terminal("o"));
```

### Consonants {6}-{9}

Consonants can be grouped.

```mermaid
railroad
title Consonants (byañjanā)
consonant = choice(
  nonterminal("25 × grouped (vagga)"),
  nonterminal("7 × ungrouped (avaggā)"),
  nonterminal("1 × niggahita")
);
grouped = choice(
  sequence(nonterminal("5 × ka_group"), special("kavagga, velar (guttural)")),
  sequence(nonterminal("5 × ca_group"), special("cavagga, palatal")),
  sequence(nonterminal("5 × dot_ta_group"), special("ṭavagga, retroflex")),
  sequence(nonterminal("5 × ta_group"), special("tavagga, dental")),
  sequence(nonterminal("5 × pa_group"), special("pavagga, labial"))
);
ka_group = choice(terminal("ka"), terminal("kha"), terminal("ga"), terminal("gha"), terminal("ṅa"));
ca_group = choice(terminal("ca"), terminal("cha"), terminal("ja"), terminal("jha"), terminal("ña"));
dot_ta_group = choice(terminal("ṭa"), terminal("ṭha"), terminal("ḍa"), terminal("ḍha"), terminal("ṇa"));
ta_group = choice(terminal("ta"), terminal("tha"), terminal("da"), terminal("dha"), terminal("na"));
pa_group = choice(terminal("pa"), terminal("pha"), terminal("ba"), terminal("bha"), terminal("ma"));
ungrouped = choice(terminal("ya"), terminal("ra"), terminal("la"), terminal("va"), terminal("sa"), terminal("ha"), terminal("ḷa"));
niggahita = terminal("aṁ");
```

### Voicing

The grouped consonants can be either voiced or unvoiced.

```mermaid
railroad
title Voicing
grouped = choice(
  nonterminal("10 × voiceless (aghosā)"),
  nonterminal("15 × voiced (ghosā)")
);
voiceless = choice(terminal("ka"), terminal("kha"), terminal("ca"), terminal("cha"), terminal("ṭa"), terminal("ṭha"), terminal("ta"), terminal("tha"), terminal("pa"), terminal("pha"));
voiced = choice(terminal("ga"), terminal("gha"), terminal("ṅa"), terminal("ja"), terminal("jha"), terminal("ña"), terminal("ḍa"), terminal("ḍha"), terminal("ṇa"), terminal("da"), terminal("dha"), terminal("na"), terminal("ba"), terminal("bha"), terminal("ma"));
```

## Sentence structure

Pāḷi text consists of sentences which contain one or more words. Words can be nouns, verbs, prefixes and particles. There is no strictly defined word order in sentences, but it is proto-typically subject-object-verb.

```mermaid
railroad
title Sentence Structure
text = zeroOrMore(nonterminal("sentence (vakyā)"));
sentence = oneOrMore(nonterminal("word (padajāti)"));
word_order = sequence(special("subject"), special("object"), special("verb"));
word = choice(
  nonterminal("noun (nāma)"),
  nonterminal("verb (ākhyāta)"),
  nonterminal("prefix (upasagga)"),
  nonterminal("particle (nipāta)")
);
```

## Nouns

```mermaid
railroad
title Noun types
noun = choice(
  nonterminal("substantive (nāmanāma)"),
  nonterminal("adjective (guṇanāma, visesana)"),
  nonterminal("pronoun (sabbanāma)"),
  nonterminal("numeral (saṅkhyā)"),
  nonterminal("complex_noun (vutti)")
);
substantive = choice(
  nonterminal("common (sādhārananāma)"),
  nonterminal("proper (asādhārananāma)")
);
```

Nouns are constructed from a base, the lemma. Kaccāyana refers to the nominal base as the `liṅga`, but this word is also used to refer to the grammatical gender of nouns. `liṅga` technically means defining "characteristic" or "attribute" and hence the term is appropriate for both, as the defining characteristic of a noun is the base together with the gender. Other words that can be used to represent the base are `pāṭipadika` or `sadda`.

A fully formed noun-word is constructed by combining the base with optional prefixes, infixes, affixes and suffixes. The word-ending, the final suffix, expresses the inflection form (the relationship of the noun to other parts of a sentence), multiplicity (singular or plural) and gender (masculine, feminine, or neuter).

```mermaid
railroad
title Noun formation
noun = sequence(
  zeroOrMore(nonterminal("prefix (upasagga)")),
  oneOrMore(nonterminal("root (dhātu)")),
  optional(nonterminal("infix (āgama)")),
  oneOrMore(nonterminal("affixes (paccaya)"))
);
affixes = sequence(
  choice(
    nonterminal("primary_affix (kitapaccaya)"),
    nonterminal("secondary_affix (taddhitapaccaya)")
  ),
  nonterminal("noun_form (vibhatti)")
);
noun_form = sequence(
  nonterminal("gender (liṅga)"),
  nonterminal("multiplicity (vacana)"),
  nonterminal("inflection_form (vibhatti)")
);
gender = choice(
  special("🚹 masculine (pulliṅga)"),
  special("🚺 feminine (itthiliṅga)"),
  special("🚻 neuter (napuṁsakaliṅga)")
);
multiplicity = choice(
  special("⨀ singular (ekavacana)"),
  special("⨂ plural (bahuvacana)")
);
inflection_form = choice(nonterminal("form0"), nonterminal("form1"), nonterminal("form2"), nonterminal("form3"), nonterminal("form4"), nonterminal("form5"), nonterminal("form6"), nonterminal("form7"));
```

### `kāraka` (the roles)

The `kāraka` (roles) represent the relationship between words in a sentence (representing various participants) in the context of an action (verb). Kaccāyana defines seven `kāraka` {271}–{283}, and the calling form (`ālapana`) stands beside them.

There is a strong association between the roles and the inflection forms, but the association is not an equivalence, as a role can be represented by more than one inflection form, and an inflection form can represent more than one role.

```mermaid
railroad
role = choice(
  sequence(nonterminal("ālapana"), special("the calling form, the one spoken to")),
  sequence(nonterminal("kattā"), special("the agent or 'doer' of the action")),
  sequence(nonterminal("kamma"), special("the object or 'deed' of the action")),
  sequence(nonterminal("karaṇa"), special("the means or implement")),
  sequence(nonterminal("sampadāna"), special("the recipient")),
  sequence(nonterminal("apādāna"), special("the source or point of departure")),
  sequence(nonterminal("sāmī"), special("the owner")),
  sequence(nonterminal("okāsa"), special("the place or time of the action"))
);
```

## Verbs

Technically, verbs in Pāḷi are finite verbs, inflected by applying verb endings which represent the perspective and voice of the actor, multiplicity, and the mood/tense of the action.

Infinitives, participles (past, present, future), absolutives and other forms of words considered as verbs in other languages are technically nouns in Pāḷi - they are created by combining a root with an affix (`kita` or `kicca`) and then inflected by adding a noun ending.

```mermaid
railroad
title Verb types
verb = choice(nonterminal("Bhuvadi"), nonterminal("Rudhadi"), nonterminal("Divadi"), nonterminal("Svadi"), nonterminal("Kiyadi"), nonterminal("Gahadi"), nonterminal("Tanadi"), nonterminal("Curadi"));
voice_affixes = choice(nonterminal("Kattupaccaya"), nonterminal("Kammapaccaya"), nonterminal("Bhavapaccaya"), nonterminal("Hetukattupaccaya"), nonterminal("Hetukammapaccaya"));
```

```mermaid
railroad
title Verb formation
verb = sequence(
  zeroOrMore(nonterminal("prefix (upasaggo)")),
  oneOrMore(nonterminal("root (dhātu)")),
  optional(nonterminal("infix (āgamo)")),
  nonterminal("voice_affixes (paccaya)"),
  nonterminal("verb_form (vibhatti)")
);
verb_form = sequence(
  nonterminal("kāraka_relation (kāraka)"),
  nonterminal("person (purisa)"),
  nonterminal("multiplicity (vacana)"),
  choice(nonterminal("tense (kāla)"), nonterminal("mood"))
);
time = choice(nonterminal("past"), nonterminal("present"), nonterminal("future"));
karaka_relation = choice(
  special("Kattukaraka : Active voice"),
  special("Kammakaraka : passive")
);
person = choice(
  nonterminal("third_person (paṭhamapurisa)"),
  nonterminal("second_person (majjhimapurisa)"),
  nonterminal("first_person (uttamapurisa)")
);
multiplicity = choice(
  special("⨀ singular (ekavacanaṁ)"),
  special("⨂ plural (bahuvacanaṁ)")
);
voice = choice(
  special("parassapada : active, action favours non-agent"),
  special("attanopada : reflective, action favours self/object")
);
mood = choice(
  special("pañcamī : a command or a wish"),
  special("sattamī : permission or supposition"),
  special("kālātipatti : Conditional, should have happened except for ...")
);
tense = choice(
  special("vattamānā : Present tense (paccupannakāla)"),
  special("parokkhā : the unwitnessed past"),
  special("hiyyattanī : the past before today"),
  special("ajjatanī : the near past, from today back"),
  special("bhavissantī : Future tense")
);
```

### Complex nouns

Complex nouns include compounds, verbal derivatives (primary) and nominal derivatives (secondary).

Derivatives are nouns formed by combining either a root or a lemma with an affix, and then inflected by applying noun endings.

```mermaid
railroad
complex_noun = choice(
  nonterminal("compound (samāsanāma)"),
  nonterminal("noun_derivative (taddhitanāma)"),
  nonterminal("verb_derivative (kitanāma)")
);
compound = choice(
  special("avyayībhāva : Adverbial"),
  special("kammadhāraya : Appositional"),
  special("digu : Numerical"),
  special("tappurisa : Determinative"),
  special("bahubbīhi : Relative"),
  special("dvandva : Copulative")
);
verb_derivative = sequence(nonterminal("root (dhātu)"), nonterminal("primary_affix"), nonterminal("noun_form"));
noun_derivative = sequence(nonterminal("lemma (liṅga)"), nonterminal("secondary_affix (taddhita)"), nonterminal("noun_form"));
primary_affix = choice(nonterminal("kita"), nonterminal("kicca"), nonterminal("unadi"));
```

## Prefixes

Prefixes can be used as words in a sentence (in which case they are uninflected), or embedded in another word (in which case they act as prepositions and form part of the word).

## Particles

```mermaid
railroad
title Uninflected (avyaya)
uninflected = choice(nonterminal("particle (nipāta)"), nonterminal("prefix (upasagga)"));
particle = choice(nonterminal("conjunction"), nonterminal("preposition"), nonterminal("adverb"), nonterminal("uninflected"));
```

## References

This appendix draws upon information provided in the following sources:

* *Kaccāyana Pāli Vyākaraṇaṁ (Kaccāyana Pāli Grammar)*, Vols I and II, A. Thitzana, Pariyatti Press (2018)
* *Technical Terms and Technique of the Pali and the Sanskrit Grammars*, Mahesh A Deokar, Central Institute of Higher Tibetan Studies (2008)
* *RŪPASIDDHI: A study of some aspects*, Phramaha Sriporn Rachiwong, Department Of Sanskrit And Prakrit Languages, University Of Pune (1995)
* *Pāli Grammar and Grammarians from Buddhaghosa to Vajirabuddhi: A Survey*, O.H. Pind, The Journal of the Pali Text Society, Vol. XXXI (2012), pp. 57–124
* *MĀGADHABHĀSĀ (PĀḶI): A Compendious Grammar on the Language of Pāḷi Buddhism*, A. Bhikkhu, Sāsanārakkha Buddhist Sanctuary (SBS), Revised 2nd Edition (2023)
