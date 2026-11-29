# Business

Cambridge IGCSE Business 0264, for examinations in 2027–2029.

The six unit folders are numbered 1–6. Page addresses, saved-progress keys and word ids remain stable.

## Understanding business activity

`1-understanding-business-activity/words.csv` contains 121 vocabulary entries covering Section 1. Each entry has an original English definition, a practical example and a Simplified Chinese translation. The English and Chinese pages share this file:

- `en/business-activity/`
- `zh/business-activity/`

The five subsections are recorded in `group` and `syllabus`. These tags organise the content; this topic uses the standard vocabulary games and does not add science-style topic selectors. Levels A2, B1 and B2 describe language demands, not predicted IGCSE grades.

The 122 topic entries in the planning inventory become 121 word entries here: shareholder has one stable id and is tagged to both 1.4 and 1.5. The teacher-only `note` column distinguishes syllabus-named concepts from supporting vocabulary. Keep ids stable when revising wording.

Definitions, examples and Chinese translations are original teaching content checked against the scope of Section 1 on pages 11–12 of the official syllabus:
https://www.cambridgeinternational.org/Images/718123-2027-2029-syllabus.pdf

The `similar` column keeps related or potentially overlapping terms out of each other's generated distractors. The `accept` column allows exact equivalent terms, including internal growth / organic growth and business growth / growth / expansion. Section 1 now also has 363 Fill the Gap questions in `gaps.csv`: one definition, one essay-style sentence and one business-context sentence for each of the 121 keywords. Every question has four options and a stable link to its vocabulary entry. Distractors vary between the three contexts; 18 questions include a deliberate word-form contrast. Some source sentences have been adapted to avoid multiple defensible answers. The review copy is `assets/Section-1-Fill-the-Gap-review.csv`, which flags those adaptations and grammar contrasts. The complete source sentence bank remains in `assets/Business-0264-sentence-bank.csv` and `.xlsx`. `errors.csv` also contains the Spot the Error paragraphs described below. `reads.csv` contains the Section 1 Complete the Text activities described below; the remaining Section 1 game CSVs contain headings only.

Validate from the repository root:

```sh
python3 tools/check_content.py content/business/1-understanding-business-activity
```

## People in business

`2-people-in-business/words.csv` contains 154 entries covering Section 2, with original English definitions, business examples and Simplified Chinese translations. Both language versions share the content:

- `en/people-in-business/`
- `zh/people-in-business/`

The four groups cover 2.1 Human resource management, 2.2 Organisation and management, 2.3 Methods of communication and 2.4 Motivating employees. The planning inventory's 155 topic entries become 154 word entries because training is tagged to both 2.1 and 2.4. Language levels A2, B1 and B2 work in the same way as Section 1.

Definitions distinguish redundancy from dismissal, authority from accountability, the different leadership styles, and the three motivation theories. The finance entry here describes the functional area, while Section 1's finance entry describes funding. Promotion here means career advancement.

The `similar` column excludes potentially ambiguous distractors. The `accept` column links equivalent CV/resumé terms and singular/plural responsibility terms. Slash alternatives allow HRM, CV and accented/unaccented resumé spellings in Type it. Proper names are labelled as proper nouns. Legal concepts are general course vocabulary, with no country-specific wage rates or statutory entitlements.

Scope checked against Section 2 on pages 13–15 of the official syllabus linked above.

Section 2 also has 462 Fill the Gap questions in `gaps.csv`: a definition, an essay-style sentence and a business-context sentence for each of its 154 keywords. Every question has four options and a stable vocabulary link. Distractors vary across contexts, exclude accepted equivalent terms, and include 23 occasional word-form contrasts. Where needed, the game copies of sentences have been adapted to distinguish the answer from other plausible business terms; the complete source sentence bank is unchanged. `assets/Section-2-Fill-the-Gap-review.csv` lists every question and option, the completed sentence and flags for adaptations and word-form contrasts. `errors.csv` also contains the Spot the Error paragraphs described below. `reads.csv` contains the Section 2 Complete the Text activities described below; the remaining Section 2 game CSVs contain headings only.

```sh
python3 tools/check_content.py content/business/2-people-in-business
```

## Marketing

`3-marketing/words.csv` contains 148 vocabulary entries covering Section 3, with original English definitions, practical examples and Simplified Chinese translations. The pages share this content:

- `en/marketing/`
- `zh/marketing/`

The ten groups cover 3.1 Marketing and the market, 3.2 Market research, the seven parts of 3.3 (product, price, place, promotion, ecommerce, marketing strategy, and entering overseas markets), and 3.4 Legal controls. Language levels A2, B1 and B2 follow the earlier sections.

Competition has two separate stable ids and labelled senses: market rivalry (3.1) and a promotional contest (3.3.4). Growth means the product-life-cycle stage, place means distribution decisions, and promotion means encouraging purchases. These meanings differ from some uses in earlier sections.

Related or overlapping terms are excluded from generated distractors through `similar`. Exact or commonly equivalent expressions are linked through `accept`: direct to customers / direct selling and customer protection / consumer protection. Slash alternatives support USP, R&D, e-commerce, markup and numerical spellings of four Ps in Type it. All Chinese clues avoid English answer text.

The pricing examples distinguish a mark-up on cost from a profit margin on revenue. Primary/secondary research and data are defined separately, and research accuracy is distinguished from reliability. Legal terms describe general course concepts without asserting country-specific refund rules or remedies.

Scope checked against Section 3 on pages 15–17 of the official syllabus linked above.

Section 3 also has 444 Fill the Gap questions in `gaps.csv`: a definition, an essay-style sentence and a business-context sentence for each of its 148 keywords. Every question has four distinct options and a stable vocabulary link, including separate links for the rivalry and contest senses of competition. Distractors exclude accepted equivalents and overlapping banking, loyalty and distribution terms; 22 questions include a deliberate word-form contrast. Game copies of sentences are adapted where needed to distinguish the intended answer, including samples versus populations, pricing methods, communication media and remedies for faulty products. The full source bank is unchanged. `assets/Section-3-Fill-the-Gap-review.csv` lists every question, all options, the completed sentence and adaptation/grammar-contrast flags. `errors.csv` also contains the Spot the Error paragraphs described below. `reads.csv` contains the Section 3 Complete the Text activities described below; the remaining Section 3 game CSVs contain headings only.

```sh
python3 tools/check_content.py content/business/3-marketing
```

## Operations management

`4-operations-management/words.csv` contains 127 vocabulary entries covering Section 4, each with an original English definition, practical example and Simplified Chinese translation. The English and Chinese pages share the content:

- `en/operations-management/`
- `zh/operations-management/`

Six groups cover 4.1 Production, 4.2 Technology, 4.3 Sustainable production, 4.4 Costs, scale and break-even, 4.5 Quality, and 4.6 Location. The planning inventory's 129 topic entries become 127 entries because automation and productivity each have one id tagged to both 4.1 and 4.2. Language levels A2, B1 and B2 follow the earlier sections.

Definitions distinguish mechanisation from automation, efficiency from productivity, and quality control from quality assurance. Sustainability definitions avoid implying that biodegradable materials break down under every condition or that environmentally friendly products cause no harm.

Worked examples cover labour productivity, total and average costs, contribution per unit, break-even output, margin of safety, capacity utilisation, revenue, profit and loss. Margin of safety uses actual sales volume minus break-even sales volume. Variable cost per unit is distinct from total variable cost. Fixed costs are defined for a given time period and activity range.

Related terms are excluded from generated distractors through `similar`. The `accept` column links equivalent expressions, including average cost / cost per unit / unit cost, revenue / total revenue, break-even output / break-even point, and Kaizen / continuous improvement. Slash alternatives support stock, tertiary sector, JIT, CAM, alternative hyphenation, and British/American spellings in Type it.

Scope checked against Section 4 on pages 17–19 and the formulas on page 23 of the official syllabus linked above.

Section 4 also has 381 Fill the Gap questions in `gaps.csv`: a definition, an essay-style sentence and a business-context sentence for each of its 127 keywords. Every question has four distinct options and a stable vocabulary link. Distractors exclude accepted equivalents and overlapping production, technology, efficiency and quality terms; 19 questions include a deliberate word-form contrast. Game copies of sentences clarify the measured quantity, production method or cost category where needed. Numerical examples distinguish per-unit and total amounts and state relevant assumptions, including materials as the only variable expense and the listed items as the only fixed expenses. The complete source sentence bank is unchanged. `assets/Section-4-Fill-the-Gap-review.csv` lists every question and option, the completed sentence and adaptation/grammar-contrast flags. `errors.csv` also contains the Spot the Error paragraphs described below. `reads.csv` contains the Section 4 Complete the Text activities described below; the remaining Section 4 game CSVs contain headings only.

```sh
python3 tools/check_content.py content/business/4-operations-management
```

## Financial information and decisions

`5-financial-information-and-decisions/words.csv` contains 113 entries covering Section 5, each with an original English definition, practical example and Simplified Chinese translation. The pages share the content:

- `en/financial-information-and-decisions/`
- `zh/financial-information-and-decisions/`

Five groups cover 5.1 Business finance, 5.2 Cash flow forecast, 5.3 Profit and loss, 5.4 Statement of financial position, and 5.5 Analysis of accounts. The inventory's 119 topic entries become 113 entries by sharing working capital, bank loan, cash, overdraft, non-current asset and liquidity across their relevant subsection tags. Language levels A2, B1 and B2 follow the earlier sections.

Definitions distinguish cash from profit, profitability from liquidity, and cost of sales from other expenses. Loans and owners' contributions are not sales revenue. Working capital is not simply money in the bank. Non-current assets are held for long-term use, and only loan amounts due beyond one year belong in non-current liabilities.

The examples use the syllabus formulas: gross profit = revenue minus cost of sales; profit = gross profit minus expenses; working capital = current assets minus current liabilities; ROCE = profit divided by capital employed times 100. The acid test ratio excludes inventory. Interest examples explicitly use simple annual interest, rather than implying that every loan has that charging method.

Related terms are excluded from generated distractors through `similar`. The `accept` column links bank overdraft / overdraft, security / collateral, revenue / total revenue / sales revenue, statement of profit or loss / income statement, statement of financial position / balance sheet, and expenses / operating expense. Slash alternatives allow familiar labels such as stock, debtors, creditors, fixed asset, quick ratio and ROCE in Type it. Contrast phrases from the planning bank are labelled as phrases.

Scope checked against Section 5 on pages 19–21 and formulas on pages 23–24 of the official syllabus linked above.

Section 5 also has 339 Fill the Gap questions in `gaps.csv`: a definition, an essay-style sentence and a business-context sentence for each of its 113 keywords. Every question has four distinct options and a stable vocabulary link. Accepted equivalent terms are excluded from distractors, and 18 questions include a deliberate word-form contrast. Game copies clarify cash versus earnings, the direction of money owed, the company whose accounts are being considered, and the exact financial quantity or ratio being measured. All 26 numerical examples were checked directly from the final sentences, including simple interest, cash balances, profit, equity and financial ratios. The complete source sentence bank is unchanged. `assets/Section-5-Fill-the-Gap-review.csv` lists every question and option, the completed sentence and adaptation/grammar-contrast flags. `errors.csv` also contains the Spot the Error paragraphs described below. `reads.csv` contains the Section 5 Complete the Text activities described below; the remaining Section 5 game CSVs contain headings only.

```sh
python3 tools/check_content.py content/business/5-financial-information-and-decisions
```

## External influences on business activity

`6-external-influences/words.csv` contains 93 entries covering Section 6, each with an original English definition, practical example and Simplified Chinese translation. The pages share the content:

- `en/external-influences/`
- `zh/external-influences/`

Five groups cover 6.1 Economic issues, 6.2 Business and the international economy, 6.3 Business and the environment, 6.4 Business and ethical issues, and 6.5 Pressure groups. The inventory's 94 topic entries become 93 entries because reputation has one id tagged to both 6.3 and 6.4. Language levels A2, B1 and B2 follow the earlier sections.

Definitions distinguish inflation from a price level, tariffs from quotas, imports from exports, and host from home countries. A multinational owns or controls operations abroad rather than merely selling abroad. External costs and benefits affect third parties; they are not simply expenses or earnings of the business itself. Depreciation here means a fall in currency value, not a charge for an asset losing value. Child labour refers to harmful work or interference with education, and a fair wage is an ethical judgement distinct from a legal minimum.

Exchange-rate examples state their price assumptions and explain direction of effects without requiring conversion calculations. Economic examples use conditional language where outcomes depend on other factors. Scope checked against Section 6 on pages 21–22 of the official syllabus linked above.

The `similar` column excludes potentially ambiguous distractors. The `accept` column links environmental legal control / environmental regulation and social responsibility / corporate social responsibility. Slash alternatives support MNC, CSR, FTA and NIC, as well as selected British/American spellings in Type it.

Section 6 also has 279 Fill the Gap questions in `gaps.csv`: a definition, an essay-style sentence and a business-context sentence for each of its 93 keywords. Every question has four distinct options and a stable vocabulary link. Accepted equivalent terms are excluded from distractors, and 15 questions include a deliberate word-form contrast. Game copies clarify national output versus company performance, currency direction and price assumptions, home versus host countries, tariffs versus quotas, and legal requirements versus voluntary commitments. The complete source sentence bank is unchanged. `assets/Section-6-Fill-the-Gap-review.csv` lists every question and option, the completed sentence and adaptation/grammar-contrast flags. `errors.csv` also contains the Spot the Error paragraphs described below. `reads.csv` contains the Section 6 Complete the Text activities described below; the remaining Section 6 game CSVs contain headings only.

```sh
python3 tools/check_content.py content/business/6-external-influences
```

## Vocabulary coverage across the six sections

The six content packs contain 756 entries in total: Section 1 (121), Section 2 (154), Section 3 (148), Section 4 (127), Section 5 (113), Section 6 (93). Terms shared within a pack retain one id with the relevant subsection tags, except where separate senses need separate entries. Terms appearing in different packs remain separate entries for topic-specific progress. This completes the vocabulary packs for the six subject-content sections; it does not imply that every exam skill or question type has been authored.

Fill the Gap is complete across all six sections: 2,268 questions, with three sentence styles for each of the 756 vocabulary entries. `assets/Business-0264-Fill-the-Gap-review.csv` combines all six review files with unit identifiers. Coverage checks confirm that every question matches its review copy and retains its original vocabulary link and level. Grammar Check and Build the Sentence have not been populated by this work.

## Spot the Error

All 756 paragraphs from the six `assets/section-N-paragraphs-two-ideas.csv` banks are now in the corresponding unit's `errors.csv`: Section 1 (121), Section 2 (154), Section 3 (148), Section 4 (127), Section 5 (113) and Section 6 (93). Original titles and A2/B1/B2 language levels are retained.

Each paragraph contains exactly four deliberate grammar errors, giving 3,024 errors in total. Each error uses `[wrong|correct|explanation]` markup; every word is an independent tap target. Markup identifies the smallest grammatical correction: 2,887 errors accept one word, and 137 linked two-word corrections accept either word (or both) as one error. Correct surrounding words are not accepted merely because they provide grammatical context. Error types and positions vary. Correcting all four spans restores the clean source paragraph exactly, including its figures and business relationships. The clean paragraph CSV and XLSX banks are unchanged.

`assets/Business-0264-Spot-the-Error.csv` combines all six game CSVs using the standard `id,level,title,text` format. `assets/Business-0264-Spot-the-Error-review.csv` has one row per error, with the source paragraph id, linked keywords, correction, explanation, and a sentence showing that error in isolation alongside the correct sentence. The review file is for teachers; the games load each unit's `errors.csv`.

## Section 1 Complete the Text

`1-understanding-business-activity/reads.csv` contains 121 Complete the Text activities, one for each Section 1 vocabulary entry, adapted from `assets/section-1-paragraphs-two-ideas.csv`. Each has four gaps and two extra words in the shared word bank, giving 484 gaps and 242 extra-word choices. All 121 primary terms are tested and explicitly linked to their vocabulary entries. The A2/B1/B2 distribution remains 15/86/20, and the agreed completed-paragraph word ranges are retained.

The game copies of 23 paragraphs clarify the intended distinction or remove an answer repeated elsewhere; 12 titles have been adjusted to avoid revealing a gap answer. The clean paragraph CSV/XLSX banks and the other games are unchanged. `assets/Section-1-Complete-the-Text.csv` is a copy of the import file. `assets/Section-1-Complete-the-Text-review.csv` provides completed paragraphs, word counts, ordered answers, explicit vocabulary links, the two extra words with rejection reasons, and every wording adaptation.

## Section 2 Complete the Text

`2-people-in-business/reads.csv` contains 154 Complete the Text activities, one for each Section 2 vocabulary entry, adapted from `assets/section-2-paragraphs-two-ideas.csv`. Each has four gaps and two extra words in the shared word bank, giving 616 gaps and 308 extra-word choices. All 154 primary terms are tested and explicitly linked to their vocabulary entries, including the CV/HRM/resumé alternatives and the three named motivation theorists. The A2/B1/B2 distribution remains 22/93/39, and the agreed completed-paragraph word ranges are retained.

The game copies of 29 paragraphs clarify an intended distinction, remove a repeated answer or preserve the capitalisation of a theorist's name in the bank; 20 titles have been adjusted to avoid revealing a gap answer. The original paragraph CSV/XLSX banks and the other games are unchanged. `assets/Section-2-Complete-the-Text.csv` is a copy of the import file. `assets/Section-2-Complete-the-Text-review.csv` provides completed paragraphs, word counts, ordered answers, explicit vocabulary links, the two extra words with rejection reasons, and every wording adaptation.

## Section 3 Complete the Text

`3-marketing/reads.csv` contains 148 Complete the Text activities, one for each Section 3 vocabulary entry, adapted from `assets/section-3-paragraphs-two-ideas.csv`. Each has four gaps and two extra words in the shared word bank, giving 592 gaps and 296 extra-word choices. All 148 primary terms are tested and explicitly linked to their vocabulary entries, including separate links for the rivalry and contest senses of competition. The A2/B1/B2 distribution remains 14/113/21, and the agreed completed-paragraph word ranges are retained.

The game copies of 44 paragraphs clarify an intended distinction or remove an answer repeated elsewhere; 28 titles have been adjusted to avoid revealing a gap answer. The original paragraph CSV/XLSX banks and the other games are unchanged. `assets/Section-3-Complete-the-Text.csv` is a copy of the import file. `assets/Section-3-Complete-the-Text-review.csv` provides completed paragraphs, word counts, ordered answers, explicit vocabulary links, the two extra words with rejection reasons, and every wording adaptation.

## Section 4 Complete the Text

`4-operations-management/reads.csv` contains 127 Complete the Text activities, one for each Section 4 vocabulary entry, adapted from `assets/section-4-paragraphs-two-ideas.csv`. Each has four gaps and two extra words in the shared word bank, giving 508 gaps and 254 extra-word choices. All 127 primary terms are tested and explicitly linked to their vocabulary entries, including JIT, CAM, the cost measures and the production methods. The A2/B1/B2 distribution remains 6/83/38, and the agreed completed-paragraph word ranges are retained.

The game copies of 39 paragraphs clarify an intended distinction or remove an answer repeated elsewhere; 32 titles have been adjusted to avoid revealing a gap answer. The original paragraph CSV/XLSX banks and the other games are unchanged. `assets/Section-4-Complete-the-Text.csv` is a copy of the import file. `assets/Section-4-Complete-the-Text-review.csv` provides completed paragraphs, word counts, ordered answers, explicit vocabulary links, the two extra words with rejection reasons, and every wording adaptation.

## Section 5 Complete the Text

`5-financial-information-and-decisions/reads.csv` contains 113 Complete the Text activities, one for each Section 5 vocabulary entry, adapted from `assets/section-5-paragraphs-two-ideas.csv`. Each has four gaps and two extra words in the shared word bank, giving 452 gaps and 226 extra-word choices. All 113 primary terms are tested and explicitly linked to their vocabulary entries, including the finance sources, cash-flow measures and accounting ratios. The A2/B1/B2 distribution remains 11/74/28, and the agreed completed-paragraph word ranges are retained.

The game copies of 29 paragraphs clarify an intended distinction or remove an answer repeated elsewhere; 44 titles have been adjusted to avoid revealing a gap answer. The original paragraph CSV/XLSX banks and the other games are unchanged. `assets/Section-5-Complete-the-Text.csv` is a copy of the import file. `assets/Section-5-Complete-the-Text-review.csv` provides completed paragraphs, word counts, ordered answers, explicit vocabulary links, the two extra words with rejection reasons, and every wording adaptation.

## Section 6 Complete the Text

`6-external-influences/reads.csv` contains 93 Complete the Text activities, one for each Section 6 vocabulary entry, adapted from `assets/section-6-paragraphs-two-ideas.csv`. Each has four gaps and two extra words in the shared word bank, giving 372 gaps and 186 extra-word choices. All 93 primary terms are tested and explicitly linked to their vocabulary entries, including the economic, environmental and international-business terms. The A2/B1/B2 distribution remains 6/69/18, and the agreed completed-paragraph word ranges are retained.

The game copies of 33 paragraphs clarify an intended distinction or remove an answer repeated elsewhere; 31 titles have been adjusted to avoid revealing a gap answer. The original paragraph CSV/XLSX banks and the other games are unchanged. `assets/Section-6-Complete-the-Text.csv` is a copy of the import file. `assets/Section-6-Complete-the-Text-review.csv` provides completed paragraphs, word counts, ordered answers, explicit vocabulary links, the two extra words with rejection reasons, and every wording adaptation.

Complete the Text now covers all six Business sections: 756 activities, with 3,024 gaps and 1,512 extra-word choices. Every vocabulary entry is explicitly tested in its own activity. The clean paragraph CSV/XLSX banks remain unchanged.
