# AI Usage Note

## Tools used

- Codex/GPT-based coding assistance for scaffolding, refactoring, and writing the prototype
- Google Stitch export as the initial visual reference

## Where AI helped

- converting the visual direction into a React component structure
- translating the mocked dashboard into reusable sections with explicit state handling
- drafting documentation notes so assumptions and tradeoffs were recorded alongside the code

## What AI got wrong or incomplete

- the raw Stitch output is a static HTML/Tailwind composition, not a production-ready React structure
- some generated UI patterns leaned too heavily on generic dashboard boxes, so the layout and spacing were tightened to better match the editorial design direction
- the source mockup does not define a realistic frontend contract, so the data model had to be normalized manually

## What was corrected or rejected

- Tailwind utility output was not copied directly into the implementation
- component boundaries were redefined around portal concerns instead of keeping a single generated page blob
- loading, empty, and error states were made explicit because they are part of the evaluation criteria and were only partially represented in the raw prototype
