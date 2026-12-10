# Five-wire encoders for 22-input symmetric circuits

Prepared for Yusuke Saito with OpenAI Codex · 10 December 2026 · Unrefereed computational note.

In a restricted two-stage architecture, first compute five weighted Boolean wires with 18 AND gates. An independent decoder sees only those wires. Changing the encoder from one with 31 reachable words to one with 30 reachable words raises the number of 22-input symmetric targets achievable with at most 21 total AND gates from **5,485,568 to 6,173,696**. The difference is **688,128** target truth vectors. XOR and NOT gates are free under this cost model. The denominator is all 8,388,608 truth vectors indexed by input weight 0–22, not the number of arbitrary 22-input Boolean functions.

The result compares two explicit encoders with unrestricted Boolean decoders on their five output wires. It **does not solve the [NIST open question](https://csrc.nist.gov/projects/circuit-complexity)** on the unrestricted maximum, establish new bounds relative to every published architecture, or imply that every function outside the count requires 22 gates in general.

[English PDF](paper/main.pdf) · [LaTeX source](paper/main.tex) · [Exact decoder check](verify_decoders.cjs). Run **node verify_decoders.cjs** and **node verify_encoders.cjs** with Node.js 20+. The latter replays both encoders on all 22-bit inputs. The circuits use only half/full adders before the decoder. The two output images differ by one unconstrained word, so every target feasible with the 31-word encoder remains feasible with the 30-word encoder.

[Brandão et al.](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=926913) study multiple circuit architectures and give the unrestricted 21–22 bracket; their aggregate counts do not directly compare. The [informal MF-170 report](https://slopdealer.com/research/papers/mf-170/) evaluates a concrete 31-word compressor; the present calculation reproduces its count and compares a different compressor. No identical comparison was located in a targeted December 2026 search; global priority is not claimed. OpenAI Codex assisted with proof, search, checking and drafting.

Code: [MIT](LICENSE). Manuscript and prose: [CC BY 4.0](LICENSE-docs).

[Explicit 21-AND witness and unrestricted lower bound for that target](WITNESS.md).
