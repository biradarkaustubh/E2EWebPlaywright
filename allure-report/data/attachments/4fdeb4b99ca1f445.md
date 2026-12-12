# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DealsPageTest.spec.js >> @e2e @Regression @deals Validate user is on Deals Page
- Location: tests\DealsPageTest.spec.js:5:5

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "/dals"
Received string:    "https://ui.freecrm.com/deals"
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation "Main navigation" [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - img "FreeCRM" [ref=e7]
        - generic [ref=e8]: FreeCRM
      - button "Collapse navigation" [ref=e9] [cursor=pointer]
    - list [ref=e13]:
      - listitem [ref=e14]:
        - link "Home" [ref=e15] [cursor=pointer]:
          - /url: /
      - listitem [ref=e21]:
        - link "Contacts" [ref=e22] [cursor=pointer]:
          - /url: /contacts
      - listitem [ref=e30]:
        - link "Companies" [ref=e31] [cursor=pointer]:
          - /url: /companies
      - listitem [ref=e38]:
        - link "Calendar" [ref=e39] [cursor=pointer]:
          - /url: /calendar
      - listitem [ref=e44]:
        - link "Deals" [active] [ref=e45] [cursor=pointer]:
          - /url: /deals
      - listitem [ref=e51]:
        - link "Tasks" [ref=e52] [cursor=pointer]:
          - /url: /tasks
      - listitem [ref=e58]:
        - link "Cases" [ref=e59] [cursor=pointer]:
          - /url: /cases
      - listitem [ref=e65]:
        - link "Calls" [ref=e66] [cursor=pointer]:
          - /url: /calls
      - listitem [ref=e71]:
        - link "Email" [ref=e72] [cursor=pointer]:
          - /url: /email
      - listitem [ref=e78]:
        - link "Documents" [ref=e79] [cursor=pointer]:
          - /url: /documents
      - listitem [ref=e84]:
        - link "Campaigns" [ref=e85] [cursor=pointer]:
          - /url: /campaigns
      - listitem [ref=e91]:
        - link "Forms" [ref=e92] [cursor=pointer]:
          - /url: /forms
      - listitem [ref=e98]:
        - link "Reports" [ref=e99] [cursor=pointer]:
          - /url: /reports
      - listitem [ref=e103]:
        - link "Products" [ref=e104] [cursor=pointer]:
          - /url: /products
      - listitem [ref=e111]:
        - link "Invoices" [ref=e112] [cursor=pointer]:
          - /url: /invoices
    - link "Settings" [ref=e119] [cursor=pointer]:
      - /url: /settings
  - generic [ref=e125]:
    - banner [ref=e126]:
      - generic "Soft Tech enterprises" [ref=e127]:
        - strong [ref=e128]: Soft Tech enterprises
      - generic [ref=e129]:
        - 'button "Balance: $0.00" [ref=e130] [cursor=pointer]':
          - generic [ref=e131]: "Balance:"
          - generic [ref=e132]: $0.00
        - link "Free account" [ref=e133] [cursor=pointer]:
          - /url: /settings/billing/plan
        - search [ref=e137]:
          - searchbox "Search" [ref=e138]
        - button "Pinned Records" [ref=e140] [cursor=pointer]
        - button "Last accessed" [ref=e144] [cursor=pointer]
        - button "Rubbish Bin" [ref=e149] [cursor=pointer]
        - button "Support" [ref=e153] [cursor=pointer]
        - button "User menu" [ref=e157] [cursor=pointer]:
          - generic [ref=e158]: PP
    - generic [ref=e161]:
      - generic [ref=e162]:
        - generic [ref=e163]:
          - heading "Deals" [level=2] [ref=e164]
          - generic [ref=e165]: 0 records
        - generic [ref=e166]:
          - button [ref=e167] [cursor=pointer]
          - button "Refresh" [ref=e170] [cursor=pointer]
          - button "Export" [ref=e176] [cursor=pointer]
          - button [ref=e181] [cursor=pointer]
          - button [ref=e184] [cursor=pointer]
          - combobox "View" [disabled] [ref=e191]:
            - option "Default view" [selected]
          - button [ref=e192] [cursor=pointer]
      - generic [ref=e197]:
        - table [ref=e198]:
          - rowgroup [ref=e199]:
            - row [ref=e200]:
              - columnheader [ref=e201]:
                - checkbox "Select All" [ref=e202] [cursor=pointer]
              - columnheader "Name" [ref=e203]
              - columnheader [ref=e209]
          - rowgroup [ref=e210]:
            - row [ref=e211]:
              - cell [ref=e212]
              - cell [ref=e213]
              - cell [ref=e215]
            - row [ref=e216]:
              - cell [ref=e217]
              - cell [ref=e218]
              - cell [ref=e220]
            - row [ref=e221]:
              - cell [ref=e222]
              - cell [ref=e223]
              - cell [ref=e225]
            - row [ref=e226]:
              - cell [ref=e227]
              - cell [ref=e228]
              - cell [ref=e230]
            - row [ref=e231]:
              - cell [ref=e232]
              - cell [ref=e233]
              - cell [ref=e235]
            - row [ref=e236]:
              - cell [ref=e237]
              - cell [ref=e238]
              - cell [ref=e240]
            - row [ref=e241]:
              - cell [ref=e242]
              - cell [ref=e243]
              - cell [ref=e245]
            - row [ref=e246]:
              - cell [ref=e247]
              - cell [ref=e248]
              - cell [ref=e250]
        - status "Loading…" [ref=e252]
      - generic [ref=e254]:
        - generic [ref=e255]: No records found
        - generic [ref=e256]:
          - button "Previous" [disabled] [ref=e257]
          - button "1" [ref=e260] [cursor=pointer]
          - button "Next" [disabled] [ref=e261]
```

# Test source

```ts
  1  | import { de } from '@faker-js/faker';
  2  | import {test, expect} from '../fixture/GlobalFixture.js';
  3  | import ExcelReader from '../utils/ExcelReader.js';
  4  | 
  5  | test("@e2e @Regression @deals Validate user is on Deals Page", async ({page, dealsPage}) => {
  6  | 
  7  |     await page.goto("/");
  8  | 
  9  |     await dealsPage.clickOnDealsLink();
> 10 |     await expect(page.url()).toContain("/dals");
     |                              ^ Error: expect(received).toContain(expected) // indexOf
  11 | 
  12 | });
  13 | 
  14 | test("@e2e @Regression @deals Create new Deals", async ({page, dealsPage})=>{
  15 |     
  16 |     await page.goto("/");
  17 | 
  18 |     await dealsPage.clickOnDealsLink();
  19 | 
  20 |     await dealsPage.clickOnCreateButton();
  21 | 
  22 |     const jsonTestData = ExcelReader.readExcel("TestData", "DealsTestData");
  23 | 
  24 |     await dealsPage.enterTitle(jsonTestData[0].title);
  25 | 
  26 |     await dealsPage.enterDescription(jsonTestData[0].description);
  27 | 
  28 |     await dealsPage.selectStageDropdownValue(jsonTestData[0].stage);
  29 | 
  30 |     await dealsPage.enterNext(jsonTestData[0].next);
  31 | 
  32 |     await dealsPage.clickOnSaveButton();
  33 | 
  34 | });
  35 | 
```