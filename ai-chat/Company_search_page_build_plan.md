# Company search page build plan

---

## 👤 Human

I have a take-home project from FileSure: build a company search page over
the attached list of 600 made-up companies (brief and CSV attached). It's for
CAs, lawyers and business owners, and must work well on phone and laptop.

Requirements:
- Find companies by name, old name or company number, even with spelling mistakes
- Show enough to tell similar companies apart
- Filter by state and status
- When nothing matches, say so and suggest what to try
- Handle empty, wrong and very long input

Following data is what I have checked :
- Only 424 distinct names among 600, so near-twins are common
- 90 companies have an old name; 30 of those are another company's current name
- 10 states, 4 statuses, no blanks except old name, all names end in "Limited"

Proposed approach: one static page (plain HTML, CSS, JavaScript) on GitHub
Pages, with our own ranking: company number, exact name, start of name,
matching words, then spelling mistakes. Ignore "Pvt", "Ltd" and punctuation.
Keep the search and filters in the link.

When a name is one company's current name and another's old name, I want:
[your choice and why]

First tell me any weak points in this approach. Then build a first version,
with a list of test searches I can try myself.

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I'll check the CSV against your numbers first, then stress-test your ranking and build the page.

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

The CSV turned up a few things that affect the ranking, so I'm building around them.

<details>
<summary>💭 Thinking</summary>



</details>

I've built a first version. Open `index.html` from the unzipped folder, or put the folder's files in your GitHub Pages repository. Only the CSV reached me, not the brief, so I worked from your message.

## Weak points in your approach

1. **Ignoring "Pvt" and "Ltd" can merge different companies.** "Bluepeak Infra India Limited" and "Bluepeak Infra India Private Limited" are both in the list, and 53 name groups collide this way once "Private" and "Limited" are dropped. I ignore them to find matches, then rank the form you typed first.
2. **Your ranking doesn't place old names.** An exact old name should beat a partial current name, or a renamed company gets buried.
3. **The old-name clash is bigger than it looks.** It's 30 companies on exact text, but 65 have an old name matching a current one once suffixes are ignored.
4. **"Spelling mistakes last" needs limits.** I allow none in words under 4 letters, one in words of 4–6, and two in longer ones. Every word typed must match, so "India" alone can't pull in unrelated names.
5. **Name and state don't identify a company.** 57 rows share both, and 16 still match after adding status. Each result therefore shows number, date and capital.

## Current name or old name?

You left "[your choice and why]" blank, so this is my suggestion: **show both, current name first, with a warning to check the company number.** The current name is the company's name today, but someone holding an older document may mean the renamed one, so hiding either is risky. Put the reason in your own words, since they may ask you about it.

## Test searches

| Type this | You should see |
|---|---|
| `Harbourly Electricals Private Limited` | Current holder in Rajasthan first, then former-name matches, plus a warning |
| `Everline Foods Pvt. Ltd.` | Quillon Agro India (West Bengal), matched on former name |
| Same, with State set to Delhi | No results, but says 1 match is hidden by filters |
| `Bluepeak Infra India Limited` | The "Limited" company above the "Private Limited" one |
| `bluepek infra` or `blue peak infra` | The three Bluepeak Infra companies |
| `manthn logistcs` | Manthan Logistics companies |
| `100411` | Quillon Agro India, by part of its number |
| `U91543WB1991PTC100141` | Same company, marked as a close number |
| `Bluepeak Zebra` | No match, with advice and Bluepeak suggestions |
| `Pvt Ltd` or `@@@` | A prompt to type part of a name or number |
| Over 100 characters | A note that only the first 100 were searched |

I ran most of these searches through the ranking code, but I haven't tried the page in a browser. Check it on your phone, and confirm that a copied link restores the search and filters.

I assumed an empty box should list all companies A–Z, 25 at a time. `data.js` is generated from your CSV, so it needs regenerating if the CSV changes.

---

## 👤 Human

I have a take-home project from FileSure: build a company search page over
the attached list of 600 made-up companies (brief and CSV attached). It's for
CAs, lawyers and business owners, and must work well on phone and laptop.

Requirements:
- Find companies by name, old name or company number, even with spelling mistakes
- Show enough to tell similar companies apart
- Filter by state and status
- When nothing matches, say so and suggest what to try
- Handle empty, wrong and very long input

Following data is what I have checked :
- Only 424 distinct names among 600, so near-twins are common
- 90 companies have an old name; 30 of those are another company's current name
- 10 states, 4 statuses, no blanks except old name, all names end in "Limited"

Proposed approach: one static page (plain HTML, CSS, JavaScript) on GitHub
Pages, with our own ranking: company number, exact name, start of name,
matching words, then spelling mistakes. Ignore "Pvt", "Ltd" and punctuation.
Keep the search and filters in the link.

When a name is one company's current name and another's old name, I want to
Show both, A first. B carries a label: "Formerly Harbourly Electricals Private Limited". The person can see why it appeared and pick.

First tell me any weak points in this approach. Then build a first version,
with a list of test searches I can try myself.

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I'll read your brief and check the data first, then give you the weak points and build the first version.

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

I've built the first version; download `filesure.zip` for the whole page. I received only the CSV, not the brief, so I worked from your summary. Please attach the brief so I can check against it.

**Weak points, and what I did about each**

- **Ignoring "Pvt" and "Ltd" isn't enough.** You also need to ignore "Private" and "Limited". But then "X Limited" and "X Private Limited" look identical (424 names become 371), so the ending you type breaks the tie.
- **Old names overlap more than your count suggests.** 30 exactly match a current name, but 65 do once endings are ignored.
- **"A first" needed a precise rule.** An exact old name (B) ranks below an exact current name (A), but above longer names such as "A India". Check that this is what you want.
- **Twins need a tie-breaker.** Active companies come first, then alphabetical order and number. Each result shows number, state, status, date and capital, because name, state and status together don't always separate them.
- **Company numbers shouldn't be fuzzy.** A near-miss is a different company, so only the start of a number, or its last six digits, will match.
- **Filters can hide the right answer.** The page says how many matches exist without them and offers to clear them.

**Test searches**

| Type this | You should see |
|---|---|
| `Harbourly Electricals Private Limited` | 7 results: the Private Limited one, then the Limited one, then three "Formerly" matches |
| `harbourly electrcials` | the same 7, despite the typo |
| `Manthan Logistics` | 7 similar companies |
| `blue peak infra` | 3 Bluepeak companies |
| `U16488TG1997PTC100685` or `100685` | one company |
| `zzzz qqq` | advice on what to try |
| `Pvt Ltd` or `!!!` | a request for a name or number |
| 200 pasted characters | a note that only the first 100 were searched |
| `100685` with State set to Delhi | "1 found without" the filters, and a clear button |

I ran the search logic for the first six rows, apart from the alternatives. I haven't tried the page in a browser, so check the layout on your phone and laptop, and that a copied link restores the search and filters.

**To publish:** put `index.html`, `app.js` and `data.js` in a repository and turn on GitHub Pages. I converted the CSV into `data.js`, so the page also opens by double-clicking `index.html`.

---

## 👤 Human

Here is the full brief. Check your weak points against it and tell me if anything changes or if we missed a requirement.
Then list the weak points in order of importance, in simple words. For each one, give an example search from the CSV where it would go wrong, your suggested fix, and whether it's needed for this 3-hour project.
Don't build yet. I want to decide which ones to fix first.

---

## 🤖 Claude

I'll check for the brief file first.

<details>
<summary>💭 Thinking</summary>



</details>

The brief didn't come through, so I'll test the weak points against the current version and the CSV.

<details>
<summary>💭 Thinking</summary>



</details>

**The brief didn't arrive.** The only file I have is `companies.csv`, so I can't yet say whether anything changes or a requirement is missing. Please attach it or paste its text. Meanwhile, here are the weak points in the current version, most important first. I ran each example against the CSV and changed nothing.

1. **A typo in "Private" or "Limited" finds nothing.**
   - Example: `Harbourly Electricals Privte Limited` gives 0 results. `(P) Ltd` does too.
   - Fix: also ignore near-spellings of these words, and "(P)".
   - Needed: **yes**. Spelling mistakes are a stated requirement, and the fix is small.

2. **One extra word hides everything.**
   - Example: `Harbourly Electricals Telangana` gives 0, although a Telangana company formerly had that name.
   - Fix: recognise state names in the search and use them to narrow or re-order results.
   - Needed: **yes**, I think. People are likely to add a state to tell twins apart.

3. **A mistyped company number gets name advice.**
   - Example: `U16488TG1997PTC100658` (last two digits swapped) says to try fewer words or enter the number.
   - Fix: show a number-specific message asking them to check it, or to try the name. Don't guess the company.
   - Needed: **yes**. It's a small fix for wrong input.

4. **Heavily shortened words fail.**
   - Example: `Mnthn Logistics` (two letters missing) gives 0.
   - Fix: allow two mistakes in five-letter words when the other words match well.
   - Needed: **maybe**. Looser matching can bring in wrong companies.

5. **Long forms don't match short names.**
   - Example: `Bluepeak Infrastructure` gives 0; the CSV says "Infra".
   - Fix: treat "Infrastructure" and "Infra" as the same word.
   - Needed: **maybe**. It's cheap if limited to this pair.

6. **Broad searches give long lists.**
   - Example: `Agro` gives 74 results, in an order that's of little help.
   - Fix: suggest adding a word or using the filters.
   - Needed: **no**. Filters and "Show more" already cope.

7. **Part of a number works only from the start, or as the last six digits.**
   - Example: `00685` (five digits) gives 0.
   - Fix: match any run of five or more digits.
   - Needed: **no**, unless the brief asks for partial numbers.

I'd fix 1, 2 and 3 first. Separately from these, open the page on a phone and a laptop before submitting, since I haven't tested it in a browser.

---

## 👤 Human

Here is the full brief.
FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.
Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.
There is one task. It takes about 3 hours. Send everything from the Send your work tab by Friday, 1 January at 11:59 pm India time.
The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:
- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next
 Check your weak points against it and tell me if anything changes or if we missed a requirement.
Then list the weak points in order of importance, in simple words. For each one, give an example search from the CSV where it would go wrong, your suggested fix, and whether it's needed for this 3-hour project.
Don't build yet. I want to decide which ones to fix first.

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

Before answering, I'll run the ways people might mistype names against the current search, so the examples are real failures.

<details>
<summary>💭 Thinking</summary>



</details>

The full brief doesn't change the approach: the first version attempts all four bullets. It does raise the priority of messy typing, since that's the point of the task, and there the current build has clear gaps.

**Against the brief**

- **Deadline:** Friday 1 January, 11:59 pm India time, two days from now.
- **What to send:** the brief points to the "Send your work" tab, which your paste doesn't include. Check it for anything else required.
- **Showing your work:** they assess how you prompt and check AI, so keep this chat and note what you test yourself.

**Weak points, most important first**

The mistyped searches are ones I made up from names in the CSV.

1. **One extra word gives nothing.** `Manthan Logistics Telangana` or `Manthan Logistics Co` finds 0.
   Fix: show "closest matches" that fit most words, clearly labelled. **Needed: yes.**

2. **Spacing differences give nothing.** `Blu Peak` misses Bluepeak, and `Sahyadri Health Care` misses Sahyadriya Healthcare.
   Fix: also compare names with spaces removed, allowing spelling mistakes. **Needed: yes.**

3. **Common short forms and typos of "Limited" give nothing.** `Manthan Logistics (P) Ltd` and `Manthan Logistics Pvt. Limted` find 0.
   Fix: ignore these endings too. **Needed: yes.**

4. **A typo can push the best match down.** `harbourly electrcials` lists the two "India" companies above Harbourly Electricals Limited and Private Limited.
   Fix: put names with fewer extra words first. **Needed: yes.**

5. **"No match" advice is too general.** `U16488TG1997PTC100686` (last digit wrong) is told to check the spelling.
   Fix: give number-specific advice and offer the closest number as "Did you mean". **Needed: yes**, as the brief asks what to try next.

6. **Other word forms give nothing.** `Kaveriya Traders` misses Kaveriya Trading, and `Blue-peak Infrastructure` misses Bluepeak Infra.
   Fix: a short list of equivalents (Traders/Trading, Infrastructure/Infra). **Needed: worth doing** if time allows.

7. **Twins still take careful reading.** `Manthan Logistics` returns two Active private companies in Telangana. Number, date, capital and old name differ.
   Fix: make the incorporation year and old name stand out more. **Needed: optional.**

8. **Initials and middle pieces of numbers don't work.** `ML` and `TG1997PTC100685` find 0.
   Fix: add both kinds of matching. **Needed: no.** The brief doesn't ask, and initials would match many unrelated companies.

I'd fix 1 to 5, then 6. Separately, open the page on your phone and laptop before sending, because I haven't tested it in a browser.

Which numbers should I fix?

---

## 👤 Human

Fix 1 to 5 first, then 6 with a short list only. For 7, just make the year and old name easier to see. Skip 8: it isn't asked for and would add noise.
Looser matching must not show unrelated companies. Gibberish should still say nothing matches, and close or guessed results must be clearly labelled.
After the changes, run your failing examples again, plus a few searches that already worked, and show me before and after. Tell me anything still failing.

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I'll make fixes 1 to 7 (skipping 8), then run the same searches on the old and new versions side by side.

<details>
<summary>💭 Thinking</summary>



</details>

<details>
<summary>💭 Thinking</summary>



</details>

That check caught a problem: `Tata Chemicals India` showed Tarangini Chemicals, an unrelated company. I'm tightening short-word matching and rerunning everything.

<details>
<summary>💭 Thinking</summary>



</details>

Fixes 1 to 7 are in the updated `filesure.zip`. All your failing examples now return results, and the gibberish searches still say nothing matches.

**Previously failing**

| Search | Before | After |
|---|---|---|
| `Manthan Logistics Telangana` | 0 | 7, Telangana first, labelled "Closest match" |
| `Manthan Logistics Co` | 0 | 7, labelled "Close match" |
| `Blu Peak` | 0 | 25, all linked to Bluepeak, labelled |
| `Sahyadri Health Care` | 0 | 3 Sahyadriya Healthcare, labelled |
| `Manthan Logistics (P) Ltd` | 0 | 7 |
| `Manthan Logistics Pvt. Limted` | 0 | 7 |
| `harbourly electrcials` | "India" names first | Limited and Private Limited first |
| `U16488TG1997PTC100686` | 0 | 1, labelled "Did you mean" |
| `Kaveriya Traders` | 0 | 6 Kaveriya Trading, labelled |
| `Blue-peak Infrastructure` | 0 | 3 Bluepeak Infra, labelled |

**Previously working**

| Search | Before and after |
|---|---|
| `Harbourly Electricals Private Limited` | 7, same top three |
| `Manthan Logistics` | 7, same top three |
| `blue peak infra` | 3, same order |
| `100685` | 1, same company |
| `Devgri Chemicals` | 6, now labelled as close |
| `Vasundhara Healthcare` | 5, now lists names without "India" first |

`zzzz qqq`, `asdfgh jkl`, `xqzv Chemicals India`, `Reliance Industries Limited` and `Infosys Software` all return nothing. I also checked that every company's full name finds it near the top and every full number returns exactly one.

`Tata Chemicals India` showed Tarangini Chemicals during testing. I tightened matching for words of four letters or fewer, and it now returns nothing.

**Still failing**

- `Blu Pek` and `Sahyadri Helth Care` find nothing, because they combine a spacing problem with more spelling mistakes. Loosening this further risks unrelated results.
- `Manthan Logistics TN` puts Manthan Logistics India first, reading "TN" as a mistyped "India". State abbreviations aren't understood.
- `MH Manthan` finds nothing, for the same reason.
- `ML` and `TG1997PTC100685` find nothing, as expected since we skipped 8.
- `Manthan Logistics Co` is labelled as a spelling or spacing difference, although the real difference is an extra word.

For 7, the incorporation year now sits in bold under each name, and the old name is bolder. I tested the search logic only, so please check the labels and layout on your phone and laptop.

---

## 👤 Human

```
Two small fixes only:
1. "Manthan Logistics Co" is labelled as a spelling or spacing difference.
   Make the label say what actually differs.
2. Recognise state abbreviations for the 10 states in our list, only as
   whole words, so "Manthan Logistics TN" and "MH Manthan" work.

Don't loosen typo matching further. Rerun all the earlier searches and the
gibberish ones, and tell me if anything changed.
```

---

## 🤖 Claude

<details>
<summary>💭 Thinking</summary>



</details>

I'll make both changes, then compare every earlier search before and after, including the full result order and labels.

<details>
<summary>💭 Thinking</summary>



</details>

Both fixes are in the updated `filesure.zip`. I compared 38 searches, gibberish included, before and after, checking result order and the first result's label. Four changed:

| Search | Before | After |
|---|---|---|
| `Manthan Logistics Co` | 7, "spelling or spacing differs" | 7, "“co” is not part of this name" |
| `MH Manthan` | 0 | 33, Maharashtra first |
| `Manthan Logistics TN` | 7, India name first, read as a typo | 7, labelled "“TN” read as Tamil Nadu" |
| `Manthan TG` | 8, read as a typo | 33, Telangana first |

The other 34 came out the same, and the gibberish searches still say nothing matches. Every company's full name and number still finds it.

- **No Manthan Logistics is in Tamil Nadu.** `Manthan Logistics TN` therefore still shows the seven, each saying which state it is actually in.
- **An abbreviation ranks but doesn't filter.** Companies in other states appear lower down, with a label saying so. Use the State filter to hide them.
- **I also accepted `TS` for Telangana**, since it's commonly used alongside `TG`.

**Still failing:** `U.P. Manthan` (with dots) finds nothing, though `UP` as a whole word is recognised. `Blu Pek`, `Sahyadri Helth Care`, `ML` and `TG1997PTC100685` also still find nothing, as before.

The page still needs your check on a phone and a laptop before you send it, by Friday 11:59 pm India time.

---

